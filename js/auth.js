// Общий вход и регистрация для hoichikov4.org.
// Кнопка «Войти» / имя пользователя рисуется в элементе #authSlot.
(function () {
    const SUPABASE_URL = 'https://fqormwsoyczshuoeafxo.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_144xqWA1DDlACjTIPJYB_A_AMMz7ZQ4';
    const STORAGE_KEY = 'hoichikov4_session';
    const listeners = [];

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

    const Auth = {
        SUPABASE_URL, SUPABASE_KEY, rpc, select,
        token: localStorage.getItem(STORAGE_KEY) || '',
        me: null, // { username, role }
        get isAdmin() { return !!this.me && this.me.role === 'admin'; },
        onChange(fn) { listeners.push(fn); fn(this.me); },
        openLogin(tab) { openModal(tab || 'login'); },
        async logout() {
            const t = Auth.token;
            setSession('', null);
            try { await rpc('wiki_logout', { p_token: t }); } catch (e) { console.error(e); }
        }
    };
    window.Auth = Auth;

    function setSession(token, me) {
        Auth.token = token;
        Auth.me = me;
        if (token) localStorage.setItem(STORAGE_KEY, token); else localStorage.removeItem(STORAGE_KEY);
        renderSlot();
        listeners.forEach(fn => fn(me));
    }

    // ---------- Кнопка в шапке ----------
    function renderSlot() {
        const slot = document.getElementById('authSlot');
        if (!slot) return;
        slot.innerHTML = '';
        const btnCls = 'px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition flex items-center gap-1.5';
        if (!Auth.me) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = btnCls;
            b.innerHTML = '<i class="ph ph-sign-in"></i> Войти';
            b.onclick = () => openModal('login');
            slot.append(b);
            return;
        }
        const wrap = document.createElement('div');
        wrap.className = 'flex items-center gap-1.5';
        const name = document.createElement('span');
        name.className = 'px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800/60 text-slate-200 flex items-center gap-1.5';
        name.innerHTML = `<i class="ph ${Auth.isAdmin ? 'ph-shield-check text-amber-400' : 'ph-user-circle text-indigo-400'}"></i>`;
        name.append(document.createTextNode(Auth.me.username));
        const out = document.createElement('button');
        out.type = 'button';
        out.title = 'Выйти';
        out.className = 'px-2.5 py-2 text-xs rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition';
        out.innerHTML = '<i class="ph ph-sign-out"></i>';
        out.onclick = () => Auth.logout();
        wrap.append(name, out);
        slot.append(wrap);
    }

    // ---------- Окно входа / регистрации ----------
    let modal;
    function buildModal() {
        modal = document.createElement('div');
        modal.className = 'hidden fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4';
        modal.innerHTML = `
        <form class="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
            <div class="grid grid-cols-2 gap-1 bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs font-semibold">
                <button type="button" data-tab="login" class="py-2 rounded-lg transition">Вход</button>
                <button type="button" data-tab="register" class="py-2 rounded-lg transition">Регистрация</button>
            </div>
            <input name="username" type="text" placeholder="Логин" autocomplete="username" required
                class="w-full bg-slate-950 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
            <input name="password" type="password" placeholder="Пароль" autocomplete="current-password" required
                class="w-full bg-slate-950 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
            <input name="password2" type="password" placeholder="Повторите пароль" autocomplete="new-password"
                class="hidden w-full bg-slate-950 border border-slate-700 text-slate-200 placeholder-slate-500 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
            <p data-hint class="hidden text-[11px] text-slate-500">Логин: 3–20 символов (латиница, цифры, _). Пароль: от 6 символов.</p>
            <p data-error class="hidden text-xs text-red-400"></p>
            <div class="flex justify-end gap-2">
                <button type="button" data-cancel class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition">Отмена</button>
                <button type="submit" data-submit class="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition">Войти</button>
            </div>
        </form>`;
        document.body.append(modal);
        const form = modal.querySelector('form');
        modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
        modal.querySelector('[data-cancel]').onclick = closeModal;
        modal.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => setTab(b.dataset.tab));
        form.onsubmit = submit;
    }

    let currentTab = 'login';
    function setTab(tab) {
        currentTab = tab;
        modal.querySelectorAll('[data-tab]').forEach(b => {
            b.className = 'py-2 rounded-lg transition ' + (b.dataset.tab === tab ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white');
        });
        const reg = tab === 'register';
        modal.querySelector('[name=password2]').classList.toggle('hidden', !reg);
        modal.querySelector('[name=password2]').required = reg;
        modal.querySelector('[name=password]').autocomplete = reg ? 'new-password' : 'current-password';
        modal.querySelector('[data-hint]').classList.toggle('hidden', !reg);
        modal.querySelector('[data-submit]').textContent = reg ? 'Создать аккаунт' : 'Войти';
        showError('');
    }

    function showError(msg) {
        const el = modal.querySelector('[data-error]');
        el.textContent = msg;
        el.classList.toggle('hidden', !msg);
    }

    function openModal(tab) {
        if (!modal) buildModal();
        setTab(tab);
        modal.classList.remove('hidden');
        modal.querySelector('[name=username]').focus();
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.querySelector('form').reset();
    }

    async function submit(e) {
        e.preventDefault();
        const f = e.target;
        const btn = f.querySelector('[data-submit]');
        showError('');
        if (currentTab === 'register' && f.password.value !== f.password2.value) {
            showError('Пароли не совпадают');
            return;
        }
        btn.disabled = true;
        try {
            const fn = currentTab === 'register' ? 'account_register' : 'wiki_login';
            const data = await rpc(fn, { p_username: f.username.value, p_password: f.password.value });
            closeModal();
            setSession(data.token, { username: data.username, role: data.role });
        } catch (err) {
            showError(err.message);
        } finally {
            btn.disabled = false;
        }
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
        history.replaceState(null, '', location.pathname);
        Auth.ready.then(() => { if (!Auth.me) openModal('login'); });
    }
})();
