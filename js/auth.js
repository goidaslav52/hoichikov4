// Общий вход, регистрация и меню аккаунта для hoichikov4.org.
// Кнопка «Войти» / меню пользователя рисуется в #authSlot (его создаёт js/site.js).
(function () {
    const SUPABASE_URL = 'https://fqormwsoyczshuoeafxo.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_144xqWA1DDlACjTIPJYB_A_AMMz7ZQ4';
    // Вторая база: статьи, перенесённые из Википедии (адрес wp-…), только чтение
    const WP2_URL = 'https://gbcisbwtygpferoxrxvl.supabase.co';
    const WP2_KEY = 'sb_publishable_0otwgIs9eBCeI-wJF9MXpQ_bycLofuR';
    // Третья база: туда пишутся новые статьи из Википедии, когда вторая заполнилась
    const WP3_URL = 'https://krlvvyhjsdixprkkoyzb.supabase.co';
    const WP3_KEY = 'sb_publishable_jhEcl4qo2O1R0eoPfEwq5w_hYyajBDl';
    const WPS = [[WP2_URL, WP2_KEY], [WP3_URL, WP3_KEY]];
    // ПЕРЕКЛЮЧАТЕЛЬ: true — статьи, перенесённые из Википедии (адреса wp-…, раздел «Из Википедии»), скрыты на всём сайте.
    // Данные в базах не трогаются. Чтобы вернуть всё как было, поставить false (и поднять ?v= у auth.js на страницах).
    const WP_HIDDEN = true;
    const STORAGE_KEY = 'hoichikov4_session';
    const ROLE_LABEL = { admin: 'Администратор', editor: 'Редактор', user: 'Участник', banned: 'Заблокирован' };
    const ROLE_ICON = { admin: 'ph-shield-check text-amber-400', editor: 'ph-pencil-simple-line text-emerald-400' };
    const INPUT = 'w-full bg-slate-950 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none';
    const listeners = [];

    const store = {
        get() { try { return localStorage.getItem(STORAGE_KEY) || ''; } catch (e) { return ''; } },
        set(v) { try { v ? localStorage.setItem(STORAGE_KEY, v) : localStorage.removeItem(STORAGE_KEY); } catch (e) { /* хранилище недоступно */ } }
    };

    async function rpc(name, params) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${name}`, {
            method: 'POST',
            headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(params || {})
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) throw new Error((data && data.message) || `Ошибка сервера (${res.status})`);
        return data;
    }

    async function select(path) {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: { apikey: SUPABASE_KEY } });
        if (!res.ok) throw new Error(`Ошибка загрузки (${res.status})`);
        return res.json();
    }

    // select2/rpc2 читают сразу вторую и третью базы (у каждой статьи один адрес, она лежит только в одной из них)
    async function select2(path) {
        if (WP_HIDDEN) return [];
        const parts = await Promise.all(WPS.map(([url, key], i) => fetch(`${url}/rest/v1/${path}`, { headers: { apikey: key } })
            .then(res => { if (!res.ok) throw new Error(`Ошибка загрузки (${res.status})`); return res.json(); })
            .catch(e => { if (i === 0) throw e; return []; })));
        return [].concat(...parts);
    }
    async function rpc2(name, params) {
        if (WP_HIDDEN) return name === 'wp_counts' ? {} : 0;
        const parts = await Promise.all(WPS.map(async ([url, key], i) => {
            try {
                const res = await fetch(`${url}/rest/v1/rpc/${name}`, {
                    method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify(params || {})
                });
                const data = await res.json().catch(() => null);
                if (!res.ok) throw new Error((data && data.message) || `Ошибка сервера (${res.status})`);
                return data;
            } catch (e) { if (i === 0) throw e; return null; }
        }));
        // числа (wp_total) складываем, объекты (wp_counts) складываем по ключам
        return parts.slice(1).reduce((acc, d) => {
            if (d == null) return acc;
            if (typeof acc === 'number' || typeof d === 'number') return (+acc || 0) + (+d || 0);
            if (acc && typeof acc === 'object' && typeof d === 'object' && !Array.isArray(d)) {
                const out = Object.assign({}, acc);
                for (const k in d) out[k] = (+out[k] || 0) + (+d[k] || 0);
                return out;
            }
            return acc;
        }, parts[0]);
    }
    // Статьи из Википедии: читаем вторую базу и основную (там ещё лежат перенесённые раньше),
    // одинаковый адрес берём из второй
    // Сервер отдаёт не больше 1000 строк за раз: без своего limit читаем страницами
    async function paged(fn, path) {
        if (/[?&]limit=/.test(path)) return fn(path);
        const out = [];
        for (let off = 0; off < 100000; off += 1000) {
            const rows = await fn(path + (path.includes('?') ? '&' : '?') + 'limit=1000&offset=' + off);
            out.push(...rows);
            if (rows.length < 1000) break;
        }
        return out;
    }
    async function selectWp(path) {
        if (WP_HIDDEN) return [];
        const [b, a] = await Promise.all([paged(select2, path).catch(() => []), paged(select, path).catch(() => [])]);
        if (!b.length) return a;
        if (!('id' in b[0])) return b;
        // страницы могут пересечься, если порядок не строгий: одинаковый адрес берём один раз
        const seen = new Set(), out = [];
        b.concat(a).forEach(r => { if (!seen.has(r.id)) { seen.add(r.id); out.push(r); } });
        return out;
    }
    // Поиск по статьям из Википедии: во второй базе по названию и меткам, в основной — по тексту.
    // Возвращает [{ id, title }]
    async function findWp(needle, limit) {
        if (WP_HIDDEN) return [];
        const v = String(needle || '').replace(/["\\*%,()]/g, ' ').trim();
        if (v.length < 2) return [];
        const pat = encodeURIComponent('"*' + v + '*"');
        const [b, a] = await Promise.all([
            select2('wiki_articles?select=id,title&search=ilike.' + pat + '&limit=' + (limit || 20)).catch(() => []),
            select('wiki_articles?select=id,title&id=like.wp-*&content=ilike.' + pat + '&limit=' + (limit || 20)).catch(() => [])
        ]);
        const seen = new Set();
        return b.concat(a).filter(r => !seen.has(r.id) && seen.add(r.id));
    }

    function toast(msg, isError) {
        if (window.Site && Site.toast) Site.toast(msg, isError); else alert(msg);
    }

    const Auth = {
        SUPABASE_URL, SUPABASE_KEY, WP2_URL, WP2_KEY, WP3_URL, WP3_KEY, WP_HIDDEN, ROLE_LABEL, rpc, rpc2, select, select2, selectWp, findWp,
        token: store.get(),
        me: null, // { username, role }
        get isAdmin() { return !!this.me && this.me.role === 'admin'; },
        // Главный администратор (права проверяет сервер, здесь — только для интерфейса)
        OWNER: 'goidaslav52',
        isOwnerName(name) { return String(name || '').toLowerCase() === this.OWNER; },
        get isOwner() { return this.isAdmin && this.isOwnerName(this.me.username); },
        get canEdit() { return !!this.me && (this.me.role === 'admin' || this.me.role === 'editor'); },
        onChange(fn) { listeners.push(fn); fn(this.me); },
        openLogin(tab) { openModal(tab || 'login'); },
        openChangePassword() { openPasswordModal(); },
        async logout() {
            const t = Auth.token;
            setSession('', null);
            toast('Вы вышли из аккаунта');
            try { await rpc('wiki_logout', { p_token: t }); } catch (e) { console.error(e); }
        }
    };
    window.Auth = Auth;

    function setSession(token, me) {
        Auth.token = token;
        Auth.me = me;
        store.set(token);
        renderSlot();
        listeners.forEach(fn => fn(me));
    }

    function node(tag, cls, text) {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    // ---------- Кнопка и меню в шапке ----------
    let menuEl = null, menuBtn = null;
    function closeMenu() {
        if (!menuEl) return;
        menuEl.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
    }
    document.addEventListener('click', e => { if (menuEl && !e.target.closest('#authSlot')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

    function renderSlot() {
        const slot = document.getElementById('authSlot');
        if (!slot) return;
        slot.innerHTML = '';
        menuEl = menuBtn = null;
        if (!Auth.me) {
            const b = node('button', 'h-10 px-3.5 text-xs font-semibold rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition flex items-center gap-1.5 whitespace-nowrap');
            b.type = 'button';
            b.innerHTML = '<i class="ph ph-sign-in text-base"></i> Войти';
            b.onclick = () => openModal('login');
            slot.append(b);
            return;
        }
        const wrap = node('div', 'relative');
        menuBtn = node('button', 'h-10 px-2.5 sm:px-3 text-xs font-semibold rounded-lg bg-slate-800/70 border border-slate-700/70 text-slate-200 hover:bg-slate-800 transition flex items-center gap-1.5');
        menuBtn.type = 'button';
        menuBtn.title = Auth.me.username;
        menuBtn.setAttribute('aria-haspopup', 'menu');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.append(node('i', 'ph text-lg ' + (ROLE_ICON[Auth.me.role] || 'ph-user-circle text-indigo-400')));
        menuBtn.append(node('span', 'hidden sm:inline max-w-[9rem] lg:max-w-[5rem] xl:max-w-[9rem] truncate', Auth.me.username));
        menuBtn.append(node('i', 'ph ph-caret-down text-slate-400'));

        menuEl = node('div', 'hidden absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1.5 z-50');
        menuEl.setAttribute('role', 'menu');
        const head = node('div', 'px-3.5 py-2 border-b border-slate-800 mb-1');
        head.append(node('div', 'text-sm font-semibold text-white truncate', Auth.me.username));
        head.append(node('div', 'text-[11px] text-slate-400', Auth.isOwner ? 'Главный администратор' : (ROLE_LABEL[Auth.me.role] || Auth.me.role)));
        menuEl.append(head);
        const item = (icon, label, action) => {
            const isLink = typeof action === 'string';
            const el = node(isLink ? 'a' : 'button', 'w-full text-left px-3.5 py-2 text-sm text-slate-200 hover:bg-slate-800 transition flex items-center gap-2.5');
            el.setAttribute('role', 'menuitem');
            if (isLink) el.href = action; else { el.type = 'button'; el.onclick = () => { closeMenu(); action(); }; }
            el.append(node('i', 'ph ' + icon + ' text-base text-slate-400'), document.createTextNode(label));
            return el;
        };
        menuEl.append(item('ph-user', 'Мой профиль', '/forum/#user-' + encodeURIComponent(Auth.me.username)));
        menuEl.append(item('ph-gear-six', 'Настройки профиля', '/forum/#settings'));
        menuEl.append(item('ph-chats-teardrop', 'Сообщения', '/chat/'));
        menuEl.append(item('ph-bell', 'Уведомления', '/notifications/'));
        if (Auth.isAdmin) menuEl.append(item('ph-gauge', 'Админ-панель', '/admin/'));
        menuEl.append(item('ph-key', 'Сменить пароль', openPasswordModal));
        menuEl.append(item('ph-sign-out', 'Выйти', () => Auth.logout()));

        menuBtn.onclick = () => {
            const open = menuEl.classList.contains('hidden');
            menuEl.classList.toggle('hidden', !open);
            menuBtn.setAttribute('aria-expanded', String(open));
        };
        wrap.append(menuBtn, menuEl);
        slot.append(wrap);
    }

    // ---------- Общая заготовка окна ----------
    function makeDialog(inner) {
        const d = node('div', 'hidden fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4');
        d.innerHTML = `<form class="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">${inner}</form>`;
        document.body.append(d);
        d.addEventListener('mousedown', e => { if (e.target === d) hideDialog(d); });
        d.querySelector('[data-cancel]').onclick = () => hideDialog(d);
        return d;
    }
    function hideDialog(d) {
        d.classList.add('hidden');
        d.querySelector('form').reset();
    }
    function showDialogError(d, msg) {
        const el = d.querySelector('[data-error]');
        el.textContent = msg || '';
        el.classList.toggle('hidden', !msg);
    }
    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        [modal, pwModal].forEach(d => { if (d && !d.classList.contains('hidden')) hideDialog(d); });
    });

    // ---------- Окно входа / регистрации ----------
    let modal;
    let currentTab = 'login';
    function buildModal() {
        modal = makeDialog(`
            <div class="grid grid-cols-2 gap-1 bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs font-semibold">
                <button type="button" data-tab="login" class="py-2 rounded-lg transition">Вход</button>
                <button type="button" data-tab="register" class="py-2 rounded-lg transition">Регистрация</button>
            </div>
            <input name="username" type="text" placeholder="Логин" autocomplete="username" required maxlength="20" autocapitalize="off" spellcheck="false" class="${INPUT}">
            <input name="password" type="password" placeholder="Пароль" autocomplete="current-password" required maxlength="72" class="${INPUT}">
            <input name="password2" type="password" placeholder="Повторите пароль" autocomplete="new-password" maxlength="72" class="hidden ${INPUT}">
            <p data-hint class="hidden text-[11px] text-slate-500">Логин: 3–20 символов (латиница, цифры, _). Пароль: от 6 символов и не совпадает с логином.</p>
            <p data-error class="hidden text-xs text-red-400"></p>
            <div class="flex justify-end gap-2">
                <button type="button" data-cancel class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition">Отмена</button>
                <button type="submit" data-submit class="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-bold rounded-xl transition">Войти</button>
            </div>`);
        modal.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => setTab(b.dataset.tab));
        modal.querySelector('form').onsubmit = submitLogin;
    }

    function setTab(tab) {
        currentTab = tab;
        modal.querySelectorAll('[data-tab]').forEach(b => {
            b.className = 'py-2 rounded-lg transition ' + (b.dataset.tab === tab ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white');
        });
        const reg = tab === 'register';
        const p2 = modal.querySelector('[name=password2]');
        p2.classList.toggle('hidden', !reg);
        p2.required = reg;
        modal.querySelector('[name=password]').autocomplete = reg ? 'new-password' : 'current-password';
        modal.querySelector('[data-hint]').classList.toggle('hidden', !reg);
        modal.querySelector('[data-submit]').textContent = reg ? 'Создать аккаунт' : 'Войти';
        showDialogError(modal, '');
    }

    function openModal(tab) {
        if (!modal) buildModal();
        setTab(tab);
        modal.classList.remove('hidden');
        modal.querySelector('[name=username]').focus();
    }

    async function submitLogin(e) {
        e.preventDefault();
        const f = e.target;
        const btn = f.querySelector('[data-submit]');
        showDialogError(modal, '');
        if (currentTab === 'register' && f.password.value !== f.password2.value) {
            showDialogError(modal, 'Пароли не совпадают');
            return;
        }
        btn.disabled = true;
        try {
            const fn = currentTab === 'register' ? 'account_register' : 'wiki_login';
            const data = await rpc(fn, { p_username: f.username.value, p_password: f.password.value });
            const wasRegister = currentTab === 'register';
            hideDialog(modal);
            setSession(data.token, { username: data.username, role: data.role });
            toast(wasRegister ? `Аккаунт ${data.username} создан` : `Вы вошли как ${data.username}`);
        } catch (err) {
            showDialogError(modal, err.message);
        } finally {
            btn.disabled = false;
        }
    }

    // ---------- Смена пароля ----------
    let pwModal;
    function openPasswordModal() {
        if (!Auth.me) { openModal('login'); return; }
        if (!pwModal) {
            pwModal = makeDialog(`
                <h2 class="text-lg font-bold text-white flex items-center gap-2"><i class="ph ph-key text-indigo-400"></i> Смена пароля</h2>
                <input name="old" type="password" placeholder="Текущий пароль" autocomplete="current-password" required maxlength="72" class="${INPUT}">
                <input name="new1" type="password" placeholder="Новый пароль (лучше от 10 символов)" autocomplete="new-password" required minlength="6" maxlength="72" class="${INPUT}">
                <input name="new2" type="password" placeholder="Повторите новый пароль" autocomplete="new-password" required maxlength="72" class="${INPUT}">
                <p class="text-[11px] text-slate-500">После смены пароля на других устройствах нужно будет войти заново.</p>
                <p data-error class="hidden text-xs text-red-400"></p>
                <div class="flex justify-end gap-2">
                    <button type="button" data-cancel class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition">Отмена</button>
                    <button type="submit" data-submit class="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-bold rounded-xl transition">Сменить</button>
                </div>`);
            pwModal.querySelector('form').onsubmit = async e => {
                e.preventDefault();
                const f = e.target;
                showDialogError(pwModal, '');
                if (f.new1.value !== f.new2.value) { showDialogError(pwModal, 'Новые пароли не совпадают'); return; }
                if (f.new1.value.length < 6) { showDialogError(pwModal, 'Новый пароль должен быть не короче 6 символов'); return; }
                const btn = f.querySelector('[data-submit]');
                btn.disabled = true;
                try {
                    await rpc('account_change_password', { p_token: Auth.token, p_old: f.old.value, p_new: f.new1.value });
                    hideDialog(pwModal);
                    toast('Пароль изменён');
                } catch (err) {
                    showDialogError(pwModal, err.message);
                } finally {
                    btn.disabled = false;
                }
            };
        }
        showDialogError(pwModal, '');
        pwModal.classList.remove('hidden');
        pwModal.querySelector('[name=old]').focus();
    }

    // ---------- Старт ----------
    Auth.ready = (async () => {
        renderSlot();
        if (!Auth.token) return;
        try {
            const me = await rpc('wiki_me', { p_token: Auth.token });
            if (me) setSession(Auth.token, me); else setSession('', null);
        } catch (e) { console.error(e); }
    })();

    if (location.hash === '#login') {
        history.replaceState(null, '', location.pathname + location.search);
        Auth.ready.then(() => { if (!Auth.me) openModal('login'); });
    }
})();
