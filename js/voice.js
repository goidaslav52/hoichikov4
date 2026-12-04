// Голосовой чат для /chat/: WebRTC «каждый с каждым» (до 8 человек).
// Голос идёт напрямую между браузерами; Supabase (RPC voice_*) хранит, кто в канале,
// и передаёт offer/answer. Соединение предлагает тот, чей логин меньше по алфавиту.
// Демонстрация экрана: в каждом соединении заранее есть видеоканал, экран подставляется
// в него через replaceTrack (без повторного offer/answer); кто показывает — сообщают
// друг другу по каналу данных «meta».
(function () {
    const POLL_MS = 1500;
    const CONNECT_TIMEOUT = 15000;   // столько ждём соединения, потом пробуем заново
    const SPEAK_LEVEL = 0.035;       // порог громкости для «говорит»

    const listeners = [];
    const peers = new Map();         // логин -> { pc, audio, stream, joinedAt, startedAt, tries }
    let state = null;                // { chatId, title, members, muted, deaf, speaking:Set }
    let localStream = null, ice = [], lastSignal = 0, pollTimer = null, polling = false;
    let audioCtx = null, meterTimer = null;
    let screenStream = null;         // мой экран, если показываю
    let prevOthers = null;           // кто был в канале в прошлый раз (для звуков входа/выхода)
    let aloneSince = 0, ringbackTimer = null;
    const meters = new Map();        // логин -> AnalyserNode

    const me = () => Auth.me && Auth.me.username;
    const emit = () => listeners.forEach(fn => { try { fn(state); } catch (e) { console.error(e); } });

    // ---------- Громкость: кто говорит ----------
    function addMeter(name, stream) {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
            const src = audioCtx.createMediaStreamSource(stream);
            const an = audioCtx.createAnalyser();
            an.fftSize = 512;
            src.connect(an);
            meters.set(name, { an, src, buf: new Float32Array(an.fftSize) });
        } catch (e) { /* без индикатора */ }
    }
    function dropMeter(name) {
        const m = meters.get(name);
        if (m) { try { m.src.disconnect(); } catch (e) { } meters.delete(name); }
    }
    function tickMeters() {
        if (!state) return;
        const now = new Set();
        meters.forEach((m, name) => {
            if (name === me() && state.muted) return;
            m.an.getFloatTimeDomainData(m.buf);
            let s = 0; for (const v of m.buf) s += v * v;
            if (Math.sqrt(s / m.buf.length) > SPEAK_LEVEL) now.add(name);
        });
        const was = state.speaking;
        if (now.size !== was.size || [...now].some(n => !was.has(n))) { state.speaking = now; emit(); }
    }

    // ---------- Звуки ----------
    function ctx() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        } catch (e) { audioCtx = null; }
        return audioCtx;
    }
    const SOUNDS = {
        join: [[523, 0, .12], [784, .1, .18]],            // кто-то зашёл / я подключился
        leave: [[784, 0, .12], [523, .1, .2]],            // кто-то вышел / я вышел
        screen: [[880, 0, .08], [1175, .08, .08], [1568, .16, .14]],
        ringback: [[440, 0, .9], [480, 0, .9]]            // «гудок», пока жду собеседника
    };
    function sound(name, vol) {
        const c = ctx();
        if (!c || (state && state.deaf)) return;
        const t0 = c.currentTime + 0.02;
        SOUNDS[name].forEach(([f, dt, len]) => {
            const o = c.createOscillator(), g = c.createGain();
            o.type = 'sine'; o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, t0 + dt);
            g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + dt + 0.02);
            g.gain.setValueAtTime(vol || 0.12, t0 + dt + Math.max(0.03, len - 0.06));
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + len);
            o.connect(g).connect(c.destination);
            o.start(t0 + dt); o.stop(t0 + dt + len + 0.05);
        });
    }
    // Пока в канале никого, кроме меня, — гудки (не дольше 30 секунд)
    function updateRingback() {
        const alone = state && state.members.every(m => m.username === me());
        if (alone && !aloneSince) aloneSince = Date.now();
        if (!alone) aloneSince = 0;
        const want = alone && Date.now() - aloneSince < 30000;
        if (want && !ringbackTimer) { sound('ringback', 0.06); ringbackTimer = setInterval(() => sound('ringback', 0.06), 3000); }
        if (!want && ringbackTimer) { clearInterval(ringbackTimer); ringbackTimer = null; }
    }
    function membersSounds() {
        const now = new Set(state.members.map(m => m.username).filter(n => n !== me()));
        if (prevOthers) {
            if ([...now].some(n => !prevOthers.has(n))) sound('join');
            else if ([...prevOthers].some(n => !now.has(n))) sound('leave');
        }
        prevOthers = now;
    }

    // ---------- WebRTC ----------
    function waitIce(pc) {
        // Без «trickle»: ждём сбора кандидатов и отправляем одно описание
        if (pc.iceGatheringState === 'complete') return Promise.resolve();
        return new Promise(res => {
            const done = () => { pc.removeEventListener('icegatheringstatechange', check); clearTimeout(t); res(); };
            const check = () => { if (pc.iceGatheringState === 'complete') done(); };
            const t = setTimeout(done, 3500);
            pc.addEventListener('icegatheringstatechange', check);
        });
    }

    function closePeer(name) {
        const p = peers.get(name);
        if (!p) return;
        try { p.pc.close(); } catch (e) { }
        if (p.audio) { p.audio.srcObject = null; p.audio.remove(); }
        if (p.meta) try { p.meta.close(); } catch (e) { }
        dropMeter(name);
        peers.delete(name);
    }

    function makePeer(name, joinedAt, tries, offerer) {
        closePeer(name);
        const pc = new RTCPeerConnection({ iceServers: ice });
        const p = { pc, audio: null, joinedAt, startedAt: Date.now(), tries: tries || 0, video: null, videoStream: null, remoteScreen: false };
        peers.set(name, p);
        localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
        // Канал данных с заранее известным id — его не нужно отдельно согласовывать
        p.meta = pc.createDataChannel('meta', { negotiated: true, id: 0 });
        p.meta.onopen = () => sendMeta(p);
        p.meta.onmessage = e => {
            try { const d = JSON.parse(e.data); if ('screen' in d) { p.remoteScreen = !!d.screen; emit(); } } catch (er) { }
        };
        if (offerer) attachVideo(p, pc.addTransceiver('video', { direction: 'sendrecv' }));
        pc.ontrack = e => {
            if (e.track.kind === 'video') {
                p.videoStream = new MediaStream([e.track]);
                emit();
                return;
            }
            const stream = e.streams[0] || new MediaStream([e.track]);
            if (!p.audio) {
                p.audio = document.createElement('audio');
                p.audio.autoplay = true; p.audio.setAttribute('playsinline', '');
                p.audio.style.display = 'none';
                document.body.append(p.audio);
            }
            p.audio.srcObject = stream;
            p.audio.muted = !!(state && state.deaf);
            p.audio.play().catch(() => {});
            dropMeter(name); addMeter(name, stream);
        };
        pc.onconnectionstatechange = () => emit();
        return p;
    }

    function attachVideo(p, tr) {
        p.video = tr;
        if (screenStream) {
            const t = screenStream.getVideoTracks()[0];
            tr.sender.replaceTrack(t).catch(() => {});
            limitBitrate(tr.sender);
        }
    }
    function limitBitrate(sender) {
        try {
            const prm = sender.getParameters();
            if (!prm.encodings || !prm.encodings.length) prm.encodings = [{}];
            prm.encodings[0].maxBitrate = 1500000;
            sender.setParameters(prm).catch(() => {});
        } catch (e) { }
    }
    function sendMeta(p) {
        if (p.meta && p.meta.readyState === 'open') try { p.meta.send(JSON.stringify({ screen: !!screenStream })); } catch (e) { }
    }

    async function sendSignal(to, kind, pc) {
        await Auth.rpc('voice_signal', { p_token: Auth.token, p_chat_id: state.chatId, p_to: to, p_kind: kind, p_payload: JSON.stringify({ type: pc.localDescription.type, sdp: pc.localDescription.sdp }) });
    }

    async function offerTo(name, joinedAt, tries) {
        const chatId = state.chatId;
        const p = makePeer(name, joinedAt, tries, true);
        try {
            await p.pc.setLocalDescription(await p.pc.createOffer());
            await waitIce(p.pc);
            if (!state || state.chatId !== chatId || peers.get(name) !== p) return;
            await sendSignal(name, 'offer', p.pc);
        } catch (e) { console.warn('voice offer', e); }
    }

    async function onSignal(s) {
        if (!state) return;
        const desc = JSON.parse(s.payload);
        const member = state.members.find(m => m.username === s.from);
        if (s.kind === 'offer') {
            const p = makePeer(s.from, member && member.joined_at);
            await p.pc.setRemoteDescription(desc);
            const tr = p.pc.getTransceivers().find(t => t.receiver.track && t.receiver.track.kind === 'video');
            if (tr) { tr.direction = 'sendrecv'; attachVideo(p, tr); }
            await p.pc.setLocalDescription(await p.pc.createAnswer());
            await waitIce(p.pc);
            if (peers.get(s.from) !== p) return;
            await sendSignal(s.from, 'answer', p.pc);
        } else if (s.kind === 'answer') {
            const p = peers.get(s.from);
            if (p && p.pc.signalingState === 'have-local-offer') await p.pc.setRemoteDescription(desc);
        }
    }

    // Сверяем соединения со списком участников
    function sync() {
        if (!state) return;
        const my = me();
        const names = new Set(state.members.map(m => m.username));
        peers.forEach((p, name) => { if (!names.has(name)) closePeer(name); });
        state.members.forEach(m => {
            if (m.username === my) return;
            const p = peers.get(m.username);
            const iOffer = my < m.username;
            if (p && p.joinedAt && m.joined_at && p.joinedAt !== m.joined_at) {
                // Собеседник перезашёл (например, обновил страницу) — соединение устарело
                closePeer(m.username);
                if (iOffer) offerTo(m.username, m.joined_at);
                return;
            }
            if (!p) { if (iOffer) offerTo(m.username, m.joined_at); return; }
            if (p.joinedAt == null) p.joinedAt = m.joined_at;
            const st = p.pc.connectionState;
            const stuck = st !== 'connected' && Date.now() - p.startedAt > CONNECT_TIMEOUT * Math.min(4, 1 + p.tries);
            if (iOffer && (st === 'failed' || stuck)) offerTo(m.username, m.joined_at, p.tries + 1);
        });
    }

    async function poll() {
        if (!state || polling) return;
        polling = true;
        const chatId = state.chatId;
        try {
            const r = await Auth.rpc('voice_poll', { p_token: Auth.token, p_chat_id: chatId, p_after: lastSignal, p_muted: state.muted });
            if (!state || state.chatId !== chatId) return;
            state.members = r.members || [];
            for (const s of r.signals || []) {
                lastSignal = Math.max(lastSignal, s.id);
                try { await onSignal(s); } catch (e) { console.warn('voice signal', e); }
            }
            membersSounds();
            updateRingback();
            sync();
            emit();
        } catch (e) {
            if (state && /доступа|максимум|Войдите/.test(e.message)) { Site.toast(e.message, true); leave(true); }
        } finally {
            polling = false;
            if (state && state.chatId === chatId) pollTimer = setTimeout(poll, POLL_MS);
        }
    }

    // ---------- Публичное ----------
    async function join(chatId, title) {
        if (state && state.chatId === chatId) return;
        if (state) await leave();
        if (!navigator.mediaDevices || !window.RTCPeerConnection) throw new Error('Браузер не поддерживает голосовой чат');
        try {
            localStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false });
        } catch (e) {
            throw new Error(e && e.name === 'NotAllowedError' ? 'Нет доступа к микрофону — разрешите его в настройках браузера' : 'Не удалось включить микрофон');
        }
        let r;
        try { r = await Auth.rpc('voice_join', { p_token: Auth.token, p_chat_id: chatId }); }
        catch (e) { localStream.getTracks().forEach(t => t.stop()); localStream = null; throw e; }
        ice = Array.isArray(r.ice) ? r.ice : [];
        lastSignal = 0;
        state = { chatId, title, members: r.members || [], muted: false, deaf: false, sharing: false, speaking: new Set() };
        addMeter(me(), localStream);
        meterTimer = setInterval(tickMeters, 150);
        prevOthers = null; aloneSince = 0;
        sound('join');
        membersSounds();
        updateRingback();
        if (window.Site && Site.stopRing) Site.stopRing();
        sync();
        emit();
        pollTimer = setTimeout(poll, 300);
    }

    async function leave(silent) {
        if (!state) return;
        const chatId = state.chatId;
        clearTimeout(pollTimer); clearInterval(meterTimer);
        clearInterval(ringbackTimer); ringbackTimer = null;
        stopScreen(true);
        sound('leave');
        [...peers.keys()].forEach(closePeer);
        dropMeter(me());
        if (localStream) localStream.getTracks().forEach(t => t.stop());
        localStream = null;
        state = null;
        emit();
        if (!silent) await Auth.rpc('voice_leave', { p_token: Auth.token, p_chat_id: chatId }).catch(() => {});
    }

    function setMuted(v) {
        if (!state) return;
        state.muted = v;
        if (localStream) localStream.getAudioTracks().forEach(t => { t.enabled = !v; });
        emit();
    }
    function setDeaf(v) {
        if (!state) return;
        state.deaf = v;
        peers.forEach(p => { if (p.audio) p.audio.muted = v; });
        if (v && !state.muted) setMuted(true); else emit();
    }
    // ---------- Демонстрация экрана ----------
    const canShare = () => !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);
    async function startScreen() {
        if (!state || screenStream) return;
        if (!canShare()) throw new Error('Этот браузер не умеет показывать экран');
        let st;
        try { st = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 15, max: 30 } }, audio: false }); }
        catch (e) { if (e && e.name === 'NotAllowedError') return; throw new Error('Не удалось начать демонстрацию экрана'); }
        if (!state) { st.getTracks().forEach(t => t.stop()); return; }
        screenStream = st;
        const track = st.getVideoTracks()[0];
        try { track.contentHint = 'detail'; } catch (e) { }
        track.onended = () => stopScreen();   // нажали «Остановить» в панели браузера
        state.sharing = true;
        peers.forEach(p => {
            if (p.video) { p.video.sender.replaceTrack(track).catch(() => {}); limitBitrate(p.video.sender); }
            sendMeta(p);
        });
        sound('screen');
        emit();
    }
    function stopScreen(quiet) {
        if (!screenStream) return;
        screenStream.getTracks().forEach(t => t.stop());
        screenStream = null;
        peers.forEach(p => { if (p.video) p.video.sender.replaceTrack(null).catch(() => {}); sendMeta(p); });
        if (state) state.sharing = false;
        if (!quiet) emit();
    }
    // Кто сейчас показывает экран: [{ username, stream }] (мой — с mine: true)
    function screens() {
        const out = [];
        if (screenStream) out.push({ username: me(), stream: screenStream, mine: true });
        peers.forEach((p, name) => { if (p.remoteScreen && p.videoStream) out.push({ username: name, stream: p.videoStream }); });
        return out;
    }

    function peerState(name) {
        const p = peers.get(name);
        return p ? p.pc.connectionState : null;
    }

    // Закрыли вкладку — сразу выходим (иначе сервер уберёт нас через ~15 секунд)
    addEventListener('pagehide', () => {
        if (!state) return;
        try {
            fetch(`${Auth.SUPABASE_URL}/rest/v1/rpc/voice_leave`, {
                method: 'POST', keepalive: true,
                headers: { apikey: Auth.SUPABASE_KEY, 'Content-Type': 'application/json' },
                body: JSON.stringify({ p_token: Auth.token, p_chat_id: state.chatId })
            });
        } catch (e) { }
    });
    addEventListener('beforeunload', e => { if (state) { e.preventDefault(); e.returnValue = ''; } });

    window.Voice = {
        join, leave, setMuted, setDeaf, peerState, startScreen, stopScreen, screens, canShare,
        get state() { return state; },
        onChange(fn) { listeners.push(fn); }
    };
})();
