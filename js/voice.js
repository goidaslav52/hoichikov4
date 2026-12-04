// Голосовой чат для /chat/: WebRTC «каждый с каждым» (до 8 человек).
// Голос идёт напрямую между браузерами; Supabase (RPC voice_*) хранит, кто в канале,
// и передаёт offer/answer. Соединение предлагает тот, чей логин меньше по алфавиту.
(function () {
    const POLL_MS = 1500;
    const CONNECT_TIMEOUT = 15000;   // столько ждём соединения, потом пробуем заново
    const SPEAK_LEVEL = 0.035;       // порог громкости для «говорит»

    const listeners = [];
    const peers = new Map();         // логин -> { pc, audio, stream, joinedAt, startedAt, tries }
    let state = null;                // { chatId, title, members, muted, deaf, speaking:Set }
    let localStream = null, ice = [], lastSignal = 0, pollTimer = null, polling = false;
    let audioCtx = null, meterTimer = null;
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
        dropMeter(name);
        peers.delete(name);
    }

    function makePeer(name, joinedAt, tries) {
        closePeer(name);
        const pc = new RTCPeerConnection({ iceServers: ice });
        const p = { pc, audio: null, joinedAt, startedAt: Date.now(), tries: tries || 0 };
        peers.set(name, p);
        localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
        pc.ontrack = e => {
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

    async function sendSignal(to, kind, pc) {
        await Auth.rpc('voice_signal', { p_token: Auth.token, p_chat_id: state.chatId, p_to: to, p_kind: kind, p_payload: JSON.stringify({ type: pc.localDescription.type, sdp: pc.localDescription.sdp }) });
    }

    async function offerTo(name, joinedAt, tries) {
        const chatId = state.chatId;
        const p = makePeer(name, joinedAt, tries);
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
        state = { chatId, title, members: r.members || [], muted: false, deaf: false, speaking: new Set() };
        addMeter(me(), localStream);
        meterTimer = setInterval(tickMeters, 150);
        sync();
        emit();
        pollTimer = setTimeout(poll, 300);
    }

    async function leave(silent) {
        if (!state) return;
        const chatId = state.chatId;
        clearTimeout(pollTimer); clearInterval(meterTimer);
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
        join, leave, setMuted, setDeaf, peerState,
        get state() { return state; },
        onChange(fn) { listeners.push(fn); }
    };
})();
