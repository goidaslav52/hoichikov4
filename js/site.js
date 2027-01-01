// Общая шапка и подвал hoichikov4.org — меню меняется здесь, сразу на всех страницах.
// Подключение сразу после <body>:
//   <script src="/js/site.js?v=2" data-page="wiki" data-subtitle="Вики-энциклопедия"></script>
// и <div id="siteFooter"></div> там, где должен быть подвал.
// Здесь же: поиск по сайту, уведомления (колокольчик + push), светлая тема, предупреждение «сайт обновился».
(function () {
    const NAV = [
        { id: 'home', href: '/', label: 'Главная', icon: 'ph-house', mobile: true },
        { id: 'wiki', href: '/wiki/', label: 'Вики', icon: 'ph-book-open-text' },
        // tool: на компьютере эти страницы собраны в меню «Инструменты»
        { id: 'parlament', href: '/parlament', label: 'Парламент', icon: 'ph-chart-pie-slice', tool: 'Диаграммы парламента до 5000 мест' },
        { id: 'diagram', href: '/diagram/', label: 'Схемы', icon: 'ph-flow-arrow', tool: 'Союзы, структура власти, родословные' },
        { id: 'editor', href: '/editor/', label: 'Фронт', icon: 'ph-map-trifold', tool: 'Анимированные военные карты и видео' },
        { id: 'dom', href: '/dom/', label: 'Белый дом', icon: 'ph-buildings' },
        { id: 'ekonomika', href: '/ekonomika/', label: 'Экономика', icon: 'ph-coins' },
        { id: 'forum', href: '/forum/', label: 'Форум', icon: 'ph-chats-circle' },
        { id: 'about', href: '/about/', label: 'О сайте', icon: 'ph-info' },
        { id: 'author', href: '/wiki/a/avtor/', label: 'Автор', icon: 'ph-user-circle' },
        { id: 'contact', href: '/contact', label: 'Связь', icon: 'ph-paper-plane-tilt' }
    ];
    const LINKS = [
        { href: 'https://t.me/+c8AQnJdoYABhYzk6', label: 'Канал', icon: 'ph-megaphone' },
        { href: 'https://t.me/hoichikov4', label: 'Telegram', icon: 'ph-telegram-logo' },
        { href: 'mailto:GOIDA52@hoichikov4.org', label: 'Почта', icon: 'ph-envelope-simple' }
    ];

    // Встроенная страница (схема парламента в вики): без шапки, уведомлений и проверок
    if (document.documentElement.classList.contains('embed')) {
        window.Site = { toast() {}, openSearch() {}, fuzzy: null, enablePush() {}, timeAgo: String };
        return;
    }

    const script = document.currentScript;
    const page = (script && script.dataset.page) || '';
    const subtitle = (script && script.dataset.subtitle) || '';
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const ls = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* недоступно */ } }
    };

    // ---------- Светлая тема ----------
    // Страницы свёрстаны в тёмных цветах; светлая тема перекрашивает основные классы.
    const LIGHT_CSS = `
html.light{color-scheme:light}
html.light body{background:#f4f4f4!important;color:#111111}
html.light .bg-slate-950{background-color:#f4f4f4!important}
html.light .bg-slate-950\\/50,html.light .bg-slate-950\\/60{background-color:#f0f0f0!important}
html.light .bg-slate-950\\/85{background-color:rgba(0,0,0,.5)!important}
html.light .bg-slate-900,html.light .bg-slate-900\\/90,html.light .bg-slate-900\\/60,html.light .bg-slate-900\\/50,html.light .bg-slate-900\\/40{background-color:#fff!important}
html.light .bg-slate-850{background-color:#f0f0f0!important}
html.light .bg-slate-800,html.light .bg-slate-800\\/80,html.light .bg-slate-800\\/70,html.light .bg-slate-800\\/60{background-color:#e3e3e3!important}
html.light .hover\\:bg-slate-700:hover,html.light .hover\\:bg-slate-800:hover{background-color:#d0d0d0!important}
html.light .hover\\:bg-slate-800\\/50:hover,html.light .hover\\:bg-slate-800\\/70:hover{background-color:#f0f0f0!important}
html.light .text-white:not([class*="bg-indigo-6"]):not([class*="bg-indigo-7"]):not([class*="bg-red-6"]):not([class*="bg-gradient"]):not([class*="bg-emerald-6"]):not([class*="bg-emerald-7"]):not([class*="bg-sky-6"]):not([class*="bg-sky-7"]):not([class*="bg-rose-7"]):not([class*="bg-amber-7"]):not([class*="bg-teal-7"]){color:#111111!important}
html.light .text-slate-100,html.light .text-slate-200{color:#1f1f1f!important}
html.light .text-slate-300{color:#333333!important}
html.light .text-slate-400{color:#4a4a4a!important}
html.light .text-slate-500{color:#666666!important}
html.light .text-slate-600{color:#6b6b6b!important}
html.light .hover\\:text-white:hover,html.light .hover\\:text-slate-200:hover{color:#111111!important}
html.light .border-slate-700,html.light .border-slate-700\\/70{border-color:#d0d0d0!important}
html.light .border-slate-800{border-color:#e3e3e3!important}
html.light .divide-slate-800>*+*,html.light .divide-slate-800\\/80>*+*{border-color:#e3e3e3!important}
html.light .text-indigo-300,html.light .text-indigo-400{color:#1d47a8!important}
html.light .text-amber-200,html.light .text-amber-300,html.light .text-amber-400{color:#b45309!important}
html.light .text-emerald-300,html.light .text-emerald-400{color:#047857!important}
html.light .text-red-200,html.light .text-red-300,html.light .text-red-400{color:#b91c1c!important}
html.light .text-sky-300{color:#0369a1!important}
html.light .bg-indigo-950,html.light .bg-indigo-950\\/80,html.light .bg-indigo-950\\/90{background-color:#dbe7fe!important}
html.light .border-indigo-800,html.light .border-indigo-800\\/60,html.light .border-indigo-800\\/80,html.light .border-indigo-900\\/60{border-color:#bfd4fe!important}
html.light .bg-red-950\\/20,html.light .bg-red-950\\/40,html.light .bg-red-950\\/50,html.light .bg-red-950\\/60{background-color:#fee2e2!important}
html.light [class*="bg-amber-950"],html.light [class*="bg-amber-900"]{background-color:#fdf0d5!important}
html.light .shadow-xl,html.light .shadow-2xl{--tw-shadow-color:rgba(0,0,0,.08)}
html.light .wiki-content,html.light .wiki-content p,html.light .wiki-content li{color:#1f1f1f!important}
html.light .wiki-content h2,html.light .wiki-content h3{color:#111111!important;border-color:#e3e3e3!important}
html.light .wiki-content blockquote{background:#f0f0f0!important;color:#333333!important}
html.light ::-webkit-scrollbar-track{background:#e3e3e3}
html.light ::-webkit-scrollbar-thumb{background:#999999}
html.light input,html.light textarea,html.light select{color:#111111}
`;
    const styleEl = document.createElement('style');
    styleEl.textContent = LIGHT_CSS + `
.site-badge{min-width:1.1rem;height:1.1rem}
@keyframes site-pop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.site-pop{animation:site-pop .15s ease-out}
/* Мобильное меню: раскрытие по кривой Безье с лёгким перелётом */
@media (max-width:1023.98px){
#mobileNav{display:grid;grid-template-rows:0fr;border-top-color:transparent;visibility:hidden;
  transition:grid-template-rows .5s cubic-bezier(.2,.9,.3,1.15),border-color .3s ease,visibility 0s linear .5s}
#mobileNav>.mn-clip{overflow:hidden;min-height:0}
#mobileNav.open{grid-template-rows:1fr;border-top-color:rgb(38 38 38);visibility:visible;
  transition:grid-template-rows .5s cubic-bezier(.2,.9,.3,1.15),border-color .3s ease,visibility 0s}
#mobileNav .mn-item{opacity:0;transform:translateY(-10px) scale(.96);
  transition:opacity .2s ease,transform .45s cubic-bezier(.2,.9,.3,1.3)}
#mobileNav.open .mn-item{opacity:1;transform:none;transition-delay:calc(var(--i,0) * 35ms + 60ms)}
#navToggle i{transition:transform .45s cubic-bezier(.2,.9,.3,1.4)}
#navToggle[aria-expanded="true"] i{transform:rotate(90deg)}
}
html.light #mobileNav.open{border-top-color:#dcdcdc}
@media (prefers-reduced-motion:reduce){#mobileNav,#mobileNav .mn-item,#navToggle i{transition:none!important}}`;
    document.head.append(styleEl);
    const applyTheme = t => {
        document.documentElement.classList.toggle('light', t === 'light');
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = t === 'light' ? '#f4f4f4' : '#0c0c0c';
    };
    applyTheme(ls.get('hoichikov4_theme') || 'dark');

    // Манифест: сайт можно установить как приложение (нужно для уведомлений на iPhone)
    if (!document.querySelector('link[rel="manifest"]')) {
        const l = document.createElement('link');
        l.rel = 'manifest';
        l.href = '/manifest.webmanifest';
        document.head.append(l);
        const m = document.createElement('meta');
        m.name = 'apple-mobile-web-app-capable';
        m.content = 'yes';
        document.head.append(m);
    }

    // ---------- Шапка ----------
    const ACTIVE = 'bg-indigo-600 text-white';
    const IDLE = 'bg-slate-800 text-slate-200 hover:bg-slate-700 transition';
    const cur = n => n.id === page ? ' aria-current="page"' : '';
    const ICON_BTN = 'w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-slate-800 transition flex items-center justify-center';

    const TOOLS = NAV.filter(n => n.tool);
    const onTool = TOOLS.some(n => n.id === page);
    const toolsMenu = `<div class="relative" id="toolsSlot">
<button type="button" id="toolsBtn" aria-haspopup="true" aria-expanded="false" aria-controls="toolsMenu" class="px-1.5 xl:px-2.5 2xl:px-3.5 py-2 text-xs font-semibold rounded-lg flex items-center gap-1 ${onTool ? ACTIVE : IDLE}">Инструменты <i class="ph ph-caret-down"></i></button>
<div id="toolsMenu" class="site-pop hidden absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1.5 z-50">${TOOLS.map(n =>
        `<a href="${n.href}"${cur(n)} class="flex items-start gap-3 px-3.5 py-2.5 hover:bg-slate-800 transition"><i class="ph ${n.icon} text-indigo-400 text-lg mt-0.5"></i><span><span class="block text-sm font-semibold text-slate-100">${n.label}</span><span class="block text-xs text-slate-400">${n.tool}</span></span></a>`).join('')}</div></div>`;
    const desktopLinks = NAV.filter(n => !n.mobile).map(n => n.tool ? (n === TOOLS[0] ? toolsMenu : '') :
        `<a href="${n.href}"${cur(n)} class="px-1.5 xl:px-2.5 2xl:px-3.5 py-2 text-xs font-semibold rounded-lg ${n.id === page ? ACTIVE : IDLE}">${n.label}</a>`).join('');
    const mobileLinks = NAV.map(n =>
        `<a href="${n.href}"${cur(n)} style="--i:${NAV.indexOf(n)}" class="mn-item px-3 py-2.5 text-sm font-semibold rounded-xl flex items-center gap-2 ${n.id === page ? ACTIVE : IDLE}"><i class="ph ${n.icon} text-base"></i>${n.label}</a>`).join('');

    const header = `
<a href="#main" id="siteSkip" class="site-skip">К содержанию</a>
<header class="bg-slate-900/90 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md">
  <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-3">
    <a href="/" class="flex items-center gap-3 group min-w-0" aria-label="hoichikov4.org, на главную">
      <div class="w-10 h-10 shrink-0 rounded bg-indigo-600 flex items-center justify-center group-hover:opacity-90 transition">
        <i class="ph ph-buildings text-xl" style="color:#fff"></i>
      </div>
      <div class="min-w-0 hidden min-[400px]:block lg:hidden xl:block">
        <div class="text-base font-bold text-white leading-tight truncate">hoichikov4.org</div>
        ${subtitle ? `<div class="hidden sm:block text-xs text-slate-400 truncate">${esc(subtitle)}</div>` : ''}
      </div>
    </a>
    <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
      <button type="button" id="siteSearchBtn" class="${ICON_BTN}" aria-label="Поиск по сайту" title="Поиск (Ctrl+K)"><i class="ph ph-magnifying-glass text-lg"></i></button>
      <button type="button" id="siteThemeBtn" class="hidden sm:flex ${ICON_BTN}" aria-label="Сменить тему" title="Светлая / тёмная тема"><i class="ph ph-sun text-lg"></i></button>
      <a id="chatBtn" href="/chat/" class="hidden ${ICON_BTN} relative${page === 'chat' ? ' !bg-indigo-600 !border-indigo-500' : ''}" aria-label="Чаты" title="Личные сообщения и группы">
        <i class="ph ph-chats-teardrop text-lg"></i>
        <span data-badge class="site-badge hidden absolute -top-1 -right-1 px-1 rounded-full bg-indigo-500 text-white text-[10px] font-bold flex items-center justify-center"></span>
      </a>
      <div id="notifSlot" class="relative hidden"></div>
      <div id="authSlot"></div>
      <nav class="hidden lg:flex items-center gap-1 2xl:gap-2" aria-label="Разделы сайта">${desktopLinks}</nav>
      <button type="button" id="navToggle" class="lg:hidden ${ICON_BTN}" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobileNav">
        <i class="ph ph-list text-xl"></i>
      </button>
    </div>
  </div>
  <nav id="mobileNav" class="lg:hidden border-t border-slate-800" aria-label="Разделы сайта"><div class="mn-clip">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">${mobileLinks}
      <button type="button" id="siteThemeBtnMobile" style="--i:${NAV.length}" class="mn-item sm:hidden px-3 py-2.5 text-sm font-semibold rounded-xl flex items-center gap-2 ${IDLE}"><i class="ph ph-sun text-base"></i><span>Тема</span></button>
    </div>
  </div></nav>
  <div id="siteUpdateBar" class="hidden bg-indigo-600 text-white text-xs sm:text-sm">
    <div class="max-w-7xl mx-auto px-4 py-2 flex items-center justify-center gap-3 flex-wrap">
      <span><i class="ph ph-arrows-clockwise"></i> Сайт обновился — обновите страницу, чтобы увидеть новую версию.</span>
      <button type="button" id="siteUpdateBtn" class="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 font-semibold transition">Обновить</button>
    </div>
  </div>
</header>`;

    const footer = `
<footer class="border-t border-slate-800 bg-slate-900/60 mt-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
    <span>© ${new Date().getFullYear()} hoichikov4.org · <a href="/wiki/a/avtor/" class="hover:text-indigo-300 transition">Автор</a></span>
    <div class="flex items-center gap-5 flex-wrap justify-center">${LINKS.map(l =>
        `<a href="${l.href}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''} class="hover:text-indigo-300 transition flex items-center gap-1.5"><i class="ph ${l.icon}"></i> ${l.label}</a>`).join('')}</div>
  </div>
</footer>`;

    if (script) script.insertAdjacentHTML('beforebegin', header);
    else document.body.insertAdjacentHTML('afterbegin', header);
    const $ = id => document.getElementById(id);

    // «К содержанию» для тех, кто ходит по странице с клавиатуры
    $('siteSkip').addEventListener('click', e => {
        const m = document.querySelector('main');
        if (!m) return;
        e.preventDefault();
        if (!m.hasAttribute('tabindex')) m.tabIndex = -1;
        m.focus();
        m.scrollIntoView();
    });

    // Меню «Инструменты»
    const toolsBtn = $('toolsBtn'), toolsEl = $('toolsMenu');
    function setTools(open) {
        toolsEl.classList.toggle('hidden', !open);
        toolsBtn.setAttribute('aria-expanded', String(open));
    }
    toolsBtn.addEventListener('click', () => setTools(toolsEl.classList.contains('hidden')));
    document.addEventListener('click', e => { if (!e.target.closest('#toolsSlot')) setTools(false); });
    $('toolsSlot').addEventListener('focusout', e => { if (e.relatedTarget && !e.relatedTarget.closest('#toolsSlot')) setTools(false); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !toolsEl.classList.contains('hidden')) { setTools(false); toolsBtn.focus(); }
    });

    // Страницы сайта загружаются заранее, пока палец или мышь на ссылке: переход почти мгновенный
    if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
        const r = document.createElement('script');
        r.type = 'speculationrules';
        r.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: '/admin/*' } }, { not: { href_matches: '/dom/*' } }] }, eagerness: 'moderate' }] });
        document.head.append(r);
    }

    // Мобильное меню
    const toggle = $('navToggle');
    const menu = $('mobileNav');
    function setOpen(open) {
        menu.classList.toggle('open', open);
        menu.inert = !open;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        toggle.querySelector('i').className = 'ph ' + (open ? 'ph-x' : 'ph-list') + ' text-xl';
    }
    menu.inert = true;
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', e => { if (menu.classList.contains('open') && !e.target.closest('header')) setOpen(false); });

    // Тема
    function syncThemeIcons() {
        const light = document.documentElement.classList.contains('light');
        ['siteThemeBtn', 'siteThemeBtnMobile'].forEach(id => {
            const i = $(id) && $(id).querySelector('i');
            if (i) i.className = 'ph ' + (light ? 'ph-moon' : 'ph-sun') + (id === 'siteThemeBtn' ? ' text-lg' : ' text-base');
        });
    }
    function switchTheme() {
        const next = document.documentElement.classList.contains('light') ? 'dark' : 'light';
        ls.set('hoichikov4_theme', next);
        applyTheme(next);
        syncThemeIcons();
    }
    $('siteThemeBtn').addEventListener('click', switchTheme);
    $('siteThemeBtnMobile').addEventListener('click', switchTheme);
    syncThemeIcons();

    function placeFooter() {
        const slot = $('siteFooter');
        if (slot) slot.outerHTML = footer;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFooter);
    else placeFooter();

    // Без браузерных подсказок «что вводили раньше» в полях сайта.
    // Поля входа и регистрации не трогаем: у них свой autocomplete (username / password) для менеджера паролей.
    const NO_AC = 'input:not([type]), input[type=text], input[type=search], input[type=url], input[type=number], input[type=email], input[type=tel], textarea';
    function noAutocomplete(root) {
        if (!root || root.nodeType !== 1) return;
        const list = root.matches(NO_AC) ? [root] : root.querySelectorAll(NO_AC);
        list.forEach(el => { if (!el.hasAttribute('autocomplete')) el.setAttribute('autocomplete', 'off'); });
    }
    new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(noAutocomplete)))
        .observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('focusin', e => noAutocomplete(e.target), true);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => noAutocomplete(document.body));
    else noAutocomplete(document.body);

    // Короткое уведомление внизу экрана: Site.toast('Готово') / Site.toast('Ошибка', true)
    let toastEl, toastTimer;
    function toast(msg, isError) {
        if (!toastEl) {
            toastEl = document.createElement('div');
            toastEl.setAttribute('role', 'status');
            document.body.append(toastEl);
        }
        toastEl.className = 'fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] max-w-[90vw] px-4 py-3 rounded-xl shadow-2xl text-sm font-medium text-white border transition-opacity duration-300 ' +
            (isError ? 'bg-red-600 border-red-400/40' : 'bg-indigo-600 border-indigo-400/40');
        toastEl.textContent = msg;
        toastEl.style.opacity = '1';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toastEl.style.opacity = '0'; }, 3500);
    }

    function timeAgo(iso) {
        const s = (Date.now() - new Date(iso)) / 1000;
        if (s < 60) return 'только что';
        if (s < 3600) return Math.floor(s / 60) + ' мин назад';
        if (s < 86400) return Math.floor(s / 3600) + ' ч назад';
        if (s < 86400 * 7) return Math.floor(s / 86400) + ' дн назад';
        return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
    }

    // ---------- «Сайт обновился» ----------
    // Браузер может показывать страницу из кэша до 10 минут. Сравниваем время изменения страницы на сервере
    // с тем, что открыто, и предлагаем обновить.
    const docTime = Date.parse(document.lastModified);
    const docPath = location.pathname; // вики меняет адрес без перезагрузки: сверяем ту страницу, что открыли
    let updateShown = false;
    async function checkUpdate() {
        if (updateShown || document.hidden || !navigator.onLine) return;
        try {
            const r = await fetch(docPath, { method: 'HEAD', cache: 'no-store' });
            const lm = Date.parse(r.headers.get('last-modified') || '');
            if (lm && docTime && lm - docTime > 5000) {
                updateShown = true;
                $('siteUpdateBar').classList.remove('hidden');
            }
        } catch (e) { /* нет сети */ }
    }
    $('siteUpdateBtn').addEventListener('click', () => location.reload());
    if (location.hostname.endsWith('hoichikov4.org')) {
        setTimeout(checkUpdate, 4000);
        setInterval(checkUpdate, 3 * 60 * 1000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });
    }

    // ---------- Поиск по сайту ----------
    let searchData = null, searchModal = null, wpTimer = 0;
    function plain(html) { return new DOMParser().parseFromString(String(html || ''), 'text/html').body.textContent || ''; }
    async function loadSearchData() {
        if (searchData) return searchData;
        const A = window.Auth;
        // Статьи из Википедии («wp-…») большие — ищем по ним только по названию
        const [own, wp, topics, users] = await Promise.all([
            A.select('wiki_articles?select=id,title,category,content,created_at&id=not.like.wp-*').catch(() => []),
            // статьи из Википедии (их тысячи) не скачиваем, а ищем на сервере по названию и меткам
            Promise.resolve([]),
            A.select('forum_topics?select=id,title,author,category&order=last_post_at.desc&limit=500').catch(() => []),
            A.rpc('users_list').catch(() => [])
        ]);
        searchData = {
            arts: own.concat(wp).filter(a => !/^\s*(?:<p>)?\s*#?\s*(?:ПЕРЕНАПР|REDIRECT)/i.test(a.content || '')).map(a => {
                // Ударения мешают найти слово, [[ссылки]] показываем текстом
                const text = plain(a.content).replace(/\u0301/g, '').replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (m, id, t) => t || id);
                return { id: a.id, title: a.title, category: a.category, created_at: a.created_at, text, low: text.toLowerCase().replace(/ё/g, 'е') };
            }),
            topics, users, wpHits: {}
        };
        return searchData;
    }
    // ---------- Сравнение с учётом опечаток ----------
    const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/\u0301/g, '').normalize('NFC').replace(/ё/g, 'е').replace(/[«»"“”„]/g, '').trim();
    const LAT = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`", CYR = 'йцукенгшщзхъфывапролджэячсмитьбюё';
    const relayout = t => [...t].map(c => { const i = LAT.indexOf(c); return i < 0 ? c : CYR[i]; }).join('').replace(/ё/g, 'е');
    // Расстояние правок не больше max (перестановка соседних букв считается за одну)
    function dist(a, b, max) {
        if (Math.abs(a.length - b.length) > max) return 9;
        let p2 = null, p = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const r = [i];
            for (let j = 1; j <= b.length; j++) {
                r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
                if (p2 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], p2[j - 2] + 1);
            }
            p2 = p;
            p = r;
        }
        return p[b.length];
    }
    // Насколько название подходит к запросу: 100 — точно, 0 — не подходит. id — адрес латиницей
    function scoreTitle(q, title, id) {
        const t = norm(title);
        if (t === q) return 100;
        if (t.startsWith(q)) return 80;
        const words = t.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
        const qs = q.split(/\s+/).filter(Boolean);
        if (qs.every(x => words.some(w => w.startsWith(x)))) return 60;
        if (qs.every(x => t.includes(x))) return 40;
        if (id && q.length > 2 && String(id).startsWith(q.replace(/\s+/g, '-'))) return 40;
        if (q.length >= 4 && dist(q, t, q.length >= 7 ? 2 : 1) <= (q.length >= 7 ? 2 : 1)) return 35;
        if (qs.every(x => words.some(w => {
            const max = x.length >= 7 ? 2 : x.length >= 4 ? 1 : 0;
            return max && (dist(x, w, max) <= max || (w.length > x.length && dist(x, w.slice(0, x.length), 1) <= 1));
        }))) return 20;
        return 0;
    }
    function fuzzy(query, title, id) {
        const q = norm(query);
        if (!q) return 0;
        return scoreTitle(q, title, id) || (/[a-z]/.test(q) && !/[а-я]/.test(q) ? scoreTitle(relayout(q), title, '') * 0.9 : 0);
    }

    // Страницы сайта, которые находятся поиском по названию и смыслу
    const PLACES = [
        ['/wiki/', 'Вики', 'энциклопедия статьи страны', 'ph-book-open-text'],
        ['/wiki/?p=sections', 'Все разделы вики', 'категории список', 'ph-tree-structure'],
        ['/wiki/?p=random', 'Случайная статья', 'наугад', 'ph-shuffle'],
        ['/parlament', 'Генератор парламента', 'диаграмма выборы партии места', 'ph-chart-pie-slice'],
        ['/diagram/', 'Редактор схем', 'диаграмма союзы стрелки родословная структура', 'ph-flow-arrow'],
        ['/diagram/guide/', 'Гайд по редактору схем', 'инструкция помощь', 'ph-info'],
        ['/editor/', 'Редактор фронта', 'карта война анимация видео юниты', 'ph-map-trifold'],
        ['/ekonomika/', 'Экономика стран', 'карта ввп бюджет население армия бот', 'ph-coins'],
        ['/dom/', 'Белый дом', '3d игра музей портреты', 'ph-buildings'],
        ['/forum/', 'Форум', 'обсуждения темы', 'ph-chats-circle'],
        ['/chat/', 'Чаты', 'сообщения голосовой', 'ph-chats-teardrop'],
        ['/register/', 'Регистрация', 'аккаунт создать войти', 'ph-user-circle'],
        ['/about/', 'О сайте', '', 'ph-info'],
        ['/wiki/a/avtor/', 'Автор', '', 'ph-user-circle'],
        ['/contact', 'Связь', 'почта телеграм контакты', 'ph-paper-plane-tilt']
    ];
    // Адрес статьи: у собранных страниц в мессенджере есть превью (новые собираются в течение 6 часов)
    // Статья дня: порядок проверки статей на сегодня. Один и тот же на главной и в вики, меняется в полночь.
    // Берётся первая подходящая (есть что почитать, не перенаправление). Статью об авторе сюда не берём
    function dayOrder(ids) {
        const list = ids.filter(id => id !== 'avtor').sort();
        let h = 0;
        for (const ch of new Date().toLocaleDateString('sv-SE')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; // ГГГГ-ММ-ДД
        const k = list.length ? h % list.length : 0;
        return [...list.slice(k), ...list.slice(0, k)];
    }
    const artHref = a => /^wp-/.test(a.id) || !a.created_at || Date.now() - new Date(a.created_at) < 7 * 3600000 ? '/wiki/?a=' + encodeURIComponent(a.id) : '/wiki/a/' + encodeURIComponent(a.id) + '/';

    // Подсветка найденных слов: текст всегда экранируется по кускам
    function mark(text, words) {
        const src = String(text), low = src.toLowerCase().replace(/ё/g, 'е');
        if (low.length !== src.length) return esc(src);
        const hit = new Array(src.length).fill(false);
        words.forEach(w => { if (w) for (let k = low.indexOf(w); k >= 0; k = low.indexOf(w, k + w.length)) hit.fill(true, k, k + w.length); });
        let out = '';
        for (let i = 0; i < src.length;) {
            let j = i;
            while (j < src.length && hit[j] === hit[i]) j++;
            out += hit[i] ? '<mark class="site-hit">' + esc(src.slice(i, j)) + '</mark>' : esc(src.slice(i, j));
            i = j;
        }
        return out;
    }
    function snippet(text, i, len) {
        const start = Math.max(0, i - 40);
        return (start ? '…' : '') + text.slice(start, i + len + 70).replace(/\s+/g, ' ') + '…';
    }
    let searchFrom = null, sel = 0;
    function openSearch() {
        if (!searchModal) {
            searchModal = document.createElement('div');
            searchModal.className = 'fixed inset-0 z-[90] bg-slate-950/85 backdrop-blur-sm p-3 sm:p-10 hidden';
            searchModal.innerHTML = `
<div class="site-pop max-w-2xl mx-auto bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden" role="dialog" aria-modal="true" aria-label="Поиск по сайту">
  <div class="flex items-center gap-2 px-4 border-b border-slate-800">
    <i class="ph ph-magnifying-glass text-slate-400 text-lg"></i>
    <input id="siteSearchInput" type="search" placeholder="Страна, статья, инструмент, участник…" autocomplete="off" enterkeyhint="search"
      role="combobox" aria-expanded="true" aria-controls="siteSearchResults" aria-label="Поиск по сайту"
      class="flex-1 min-w-0 bg-transparent text-slate-100 placeholder-slate-500 py-4 text-base outline-none">
    <button type="button" id="siteSearchClose" class="text-slate-400 hover:text-white p-2 -mr-2" aria-label="Закрыть"><i class="ph ph-x text-lg"></i></button>
  </div>
  <div id="siteSearchResults" role="listbox" aria-label="Результаты" class="max-h-[65vh] overflow-y-auto p-2 text-sm"></div>
  <div class="hidden sm:flex gap-4 px-4 py-2 border-t border-slate-800 text-[11px] text-slate-400"><span>↑ ↓ — выбрать</span><span>Enter — открыть</span><span>Esc — закрыть</span></div>
</div>`;
            document.body.append(searchModal);
            searchModal.addEventListener('click', e => { if (e.target === searchModal) closeSearch(); });
            $('siteSearchClose').onclick = closeSearch;
            $('siteSearchInput').addEventListener('input', () => { sel = 0; renderSearch(); });
            searchModal.addEventListener('keydown', e => {
                const items = [...$('siteSearchResults').querySelectorAll('a')];
                if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length) {
                    e.preventDefault();
                    sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
                    paintSel(true);
                } else if (e.key === 'Enter' && e.target.id === 'siteSearchInput') {
                    if (items[sel]) { e.preventDefault(); items[sel].click(); }
                } else if (e.key === 'Tab') {
                    // Клавиша Tab не уводит за окно поиска
                    const f = [...searchModal.querySelectorAll('input, button, a')];
                    const first = f[0], last = f[f.length - 1];
                    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
                }
            });
        }
        searchFrom = document.activeElement;
        searchModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        $('siteSearchInput').value = '';
        $('siteSearchInput').focus();
        sel = 0;
        renderSearch();
        loadSearchData().then(renderSearch).catch(() => {});
    }
    function closeSearch() {
        if (!searchModal || searchModal.classList.contains('hidden')) return;
        searchModal.classList.add('hidden');
        document.body.style.overflow = '';
        if (searchFrom && document.contains(searchFrom)) searchFrom.focus({ preventScroll: true });
    }
    function paintSel(scroll) {
        const items = [...$('siteSearchResults').querySelectorAll('a')];
        if (sel >= items.length) sel = 0;
        items.forEach((a, i) => {
            a.id = 'siteSr' + i;
            a.setAttribute('aria-selected', String(i === sel));
        });
        const a = items[sel];
        if (a) { $('siteSearchInput').setAttribute('aria-activedescendant', a.id); if (scroll) a.scrollIntoView({ block: 'nearest' }); }
        else $('siteSearchInput').removeAttribute('aria-activedescendant');
    }
    function renderSearch() {
        const box = $('siteSearchResults');
        const raw = $('siteSearchInput').value.trim();
        const item = (href, icon, title, sub, words) =>
            `<a href="${esc(href)}" role="option" class="site-sr flex items-start gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-800"><i class="ph ${icon} text-indigo-400 text-lg mt-0.5"></i><span class="min-w-0"><span class="block font-semibold text-slate-100 truncate">${mark(title, words || [])}</span>${sub ? `<span class="block text-xs text-slate-400 truncate">${mark(sub, words || [])}</span>` : ''}</span></a>`;
        const group = (name, html) => html ? `<div class="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">${name}</div>${html}` : '';
        const done = html => {
            box.innerHTML = html;
            box.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { searchFrom = null; closeSearch(); }));
            paintSel(false);
        };
        if (!raw) {
            const quick = ['/wiki/', '/wiki/?p=random', '/parlament', '/diagram/', '/editor/', '/ekonomika/', '/dom/', '/forum/'];
            done(group('Куда пойти', PLACES.filter(p => quick.includes(p[0])).map(p => item(p[0], p[3], p[1], '')).join('')));
            return;
        }
        const nq = norm(raw);
        // Английская раскладка: «rbhkfylbz» → «кирландия»
        const alt = /[a-z]/.test(nq) && !/[а-я]/.test(nq) ? relayout(nq) : '';
        const forms = alt ? [nq, alt] : [nq];
        const words = [...new Set(forms.join(' ').split(/\s+/).filter(w => w.length > 1))];
        const places = PLACES.map(p => [p, Math.max(fuzzy(raw, p[1]), forms.some(f => f.length > 2 && norm(p[2]).split(' ').some(w => w.startsWith(f))) ? 30 : 0)])
            .filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]).slice(0, 4).map(x => x[0]);
        const placesHtml = group('Страницы сайта', places.map(p => item(p[0], p[3], p[1], '', words)).join(''));
        if (!searchData) { done(placesHtml + '<div class="p-4 text-xs text-slate-500">Ищу в статьях…</div>'); return; }
        const arts = searchData.arts.map(a => {
            let score = fuzzy(raw, a.title, a.id), snip = a.category || '';
            if (score < 40) for (const f of forms) {
                const fw = f.split(/\s+/);
                if (!fw.every(w => a.low.includes(w))) continue;
                const whole = a.low.indexOf(f);
                score = Math.max(score, whole >= 0 ? 15 : 10);
                snip = snippet(a.text, whole >= 0 ? whole : a.low.indexOf(fw[0]), f.length);
                break;
            }
            if (!score && (searchData.wpHits[nq] || []).includes(a.id)) { score = 5; snip = 'Найдено в тексте статьи'; }
            return score ? { a, score, snip } : null;
        }).filter(Boolean).sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title, 'ru')).slice(0, 8);
        // Текст статей из Википедии не загружен — ищем в нём (и в метках) на сервере, с задержкой
        if (nq.length >= 2 && !searchData.wpHits[nq] && !window.Auth.WP_HIDDEN) {
            clearTimeout(wpTimer);
            wpTimer = setTimeout(() => {
                window.Auth.findWp(raw, 20)
                    .then(rows => {
                        const have = new Set(searchData.arts.map(a => a.id));
                        rows.forEach(r => { if (!have.has(r.id)) searchData.arts.push({ id: r.id, title: r.title, category: 'Из Википедии', text: '', low: '' }); });
                        searchData.wpHits[nq] = rows.map(r => r.id);
                        if (norm($('siteSearchInput').value) === nq) renderSearch();
                    })
                    .catch(() => { searchData.wpHits[nq] = []; });
            }, 350);
        }
        const best = (list, title) => list.map(x => [x, fuzzy(raw, title(x))]).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]).map(x => x[0]);
        const topics = best(searchData.topics, t => t.title).slice(0, 6);
        const users = best(searchData.users, u => u.username).slice(0, 6);
        const artsHtml = arts.map(x => item(artHref(x.a), 'ph-book-open-text', x.a.title, x.snip, words)).join('');
        // Страница сайта выше статей, только если её назвали прямо
        const placeFirst = places.length && fuzzy(raw, places[0][1]) >= 60 && !(arts[0] && arts[0].score >= 80);
        const none = !arts.length && !places.length && !topics.length && !users.length;
        done((placeFirst ? placesHtml : '') +
            (none ? '<div class="px-3 py-4 text-sm text-slate-400">Ничего не нашлось. Попробуйте одно слово из названия.</div>' : '') +
            group('Статьи вики', artsHtml) +
            group('Темы форума', topics.map(t => item('/forum/#topic-' + t.id, 'ph-chat-text', t.title, t.author, words)).join('')) +
            group('Участники', users.map(u => item('/forum/#user-' + encodeURIComponent(u.username), 'ph-user', u.username, (u.posts || 0) + ' сообщ.', words)).join('')) +
            (placeFirst ? '' : placesHtml) +
            group('Ещё', item('/wiki/?p=search&q=' + encodeURIComponent(raw), 'ph-magnifying-glass', 'Искать «' + raw + '» во всей вики', 'по названиям, тексту и меткам')));
    }
    $('siteSearchBtn').addEventListener('click', openSearch);
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
        else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && page !== 'diagram' && !e.target.closest('input, textarea, select, [contenteditable]')) { e.preventDefault(); openSearch(); }
        else if (e.key === 'Escape') closeSearch();
    });

    // ---------- Уведомления ----------
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const standalone = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const pushSupported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    let notifBtn, notifMenu, notifCount = 0, notifTimer = null;

    function b64ToU8(b64) {
        const pad = '='.repeat((4 - b64.length % 4) % 4);
        const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
        return Uint8Array.from(raw, c => c.charCodeAt(0));
    }
    async function currentSub() {
        if (!pushSupported) return null;
        const reg = await navigator.serviceWorker.getRegistration('/');
        return reg ? reg.pushManager.getSubscription() : null;
    }
    // Push включён по умолчанию: выключенным он бывает, только если человек сам нажал «Выключить»
    const PUSH_OFF_KEY = 'hoichikov4_push_off';
    const PUSH_ASKED_KEY = 'hoichikov4_push_asked';
    async function enablePush(silent) {
        const A = window.Auth;
        if (silent !== true) ls.set(PUSH_OFF_KEY, '0');
        if (!pushSupported) {
            if (silent === true) return;
            toast(isIOS && !standalone ? 'На iPhone: «Поделиться» → «На экран Домой», затем откройте сайт с иконки и включите уведомления там'
                : 'Этот браузер не поддерживает уведомления', true);
            return;
        }
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') { if (silent === true) return; toast('Уведомления запрещены — разрешите их в настройках браузера для этого сайта', true); return; }
        try {
            const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
            await navigator.serviceWorker.ready;
            const key = await A.rpc('push_public_key');
            if (!key) throw new Error('Сервер уведомлений ещё не готов');
            let sub = await reg.pushManager.getSubscription();
            if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(key) });
            const j = sub.toJSON();
            await A.rpc('push_subscribe', { p_token: A.token, p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth });
            if (silent !== true) toast('Уведомления включены на этом устройстве');
        } catch (e) {
            if (silent !== true) toast('Не удалось включить уведомления: ' + e.message, true);
        }
        renderNotifMenu();
    }
    async function disablePush() {
        ls.set(PUSH_OFF_KEY, '1');
        try {
            const sub = await currentSub();
            if (sub) {
                await window.Auth.rpc('push_unsubscribe', { p_endpoint: sub.endpoint }).catch(() => {});
                await sub.unsubscribe();
            }
            toast('Уведомления на этом устройстве выключены');
        } catch (e) { toast(e.message, true); }
        renderNotifMenu();
    }

    const NOTIF_ICON = { reply: 'ph-arrow-bend-up-left', comment: 'ph-chat-circle', mention: 'ph-at', votes: 'ph-arrow-fat-up', suggestion: 'ph-book-open-text',
        message: 'ph-chats-teardrop', voice: 'ph-phone-call', chat: 'ph-users-three', topic: 'ph-chat-text', wiki: 'ph-key', wiki_talk: 'ph-chats-circle' };
    const NOTIF_TITLE = { reply: 'Новый ответ', comment: 'Новый комментарий', mention: 'Вас упомянули', votes: 'Ваше сообщение оценили',
        suggestion: 'Правка в вики', wiki: 'Права в вики', wiki_talk: 'Обсуждение в вики', message: 'Новое сообщение', voice: 'Голосовой чат', chat: 'Чаты', topic: 'Новое в обсуждении' };

    // ---------- Сигнал о новом: звук, всплывашка, мигающая вкладка ----------
    const SOUND_KEY = 'hoichikov4_notif_sound';
    const soundOn = () => ls.get(SOUND_KEY) !== '0';
    let audioCtx = null, blinkTimer = null, blinkBase = '', popBox = null;

    // Браузер разрешает звук только после первого нажатия на странице
    function unlockAudio() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();
        } catch (e) { audioCtx = null; }
    }
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, unlockAudio, { passive: true }));

    // Короткий «дзынь»; для голосового чата — двойной, как звонок
    function beep(kind) {
        if (!soundOn() || !audioCtx || audioCtx.state !== 'running') return;
        const notes = kind === 'voice' ? [[660, 0], [880, 0.18], [660, 0.55], [880, 0.73]] : [[880, 0], [1175, 0.12]];
        const t0 = audioCtx.currentTime;
        notes.forEach(([f, dt]) => {
            const o = audioCtx.createOscillator(), g = audioCtx.createGain();
            o.type = 'sine';
            o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, t0 + dt);
            g.gain.exponentialRampToValueAtTime(0.2, t0 + dt + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.17);
            o.connect(g).connect(audioCtx.destination);
            o.start(t0 + dt);
            o.stop(t0 + dt + 0.2);
        });
    }

    // Входящий голосовой: звонок повторяется, пока не нажали на всплывашку, не зашли в голосовой
    // или не прошло ~25 секунд
    let ringTimer = null, ringLeft = 0;
    function ring() {
        stopRing();
        if (!soundOn()) return;
        ringLeft = 10;
        const once = () => { if (ringLeft-- <= 0) return stopRing(); beep('voice'); };
        once();
        ringTimer = setInterval(once, 2500);
    }
    function stopRing() { clearInterval(ringTimer); ringTimer = null; }

    // Пока вкладка в фоне — заголовок мигает текстом уведомления
    function startBlink(text) {
        stopBlink();
        blinkBase = document.title;
        let on = false;
        blinkTimer = setInterval(() => { on = !on; document.title = on ? '🔔 ' + text.slice(0, 60) : blinkBase; }, 1200);
    }
    function stopBlink() {
        if (!blinkTimer) return;
        clearInterval(blinkTimer);
        blinkTimer = null;
        document.title = blinkBase;
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) stopBlink(); });

    // Всплывашка в углу (вкладка открыта)
    function showPop(n) {
        if (!popBox) {
            popBox = document.createElement('div');
            popBox.className = 'fixed top-20 right-3 z-[115] flex flex-col gap-2 w-[min(22rem,calc(100vw-1.5rem))]';
            popBox.setAttribute('aria-live', 'polite');
            document.body.append(popBox);
        }
        while (popBox.children.length >= 3) popBox.firstChild.remove();
        const a = document.createElement('a');
        a.href = n.url || '#';
        a.className = 'flex gap-3 items-start p-3 rounded-xl bg-slate-900 border shadow-2xl hover:bg-slate-800 transition-opacity duration-300 '
            + (n.kind === 'voice' ? 'border-emerald-500/60' : 'border-slate-700');
        a.innerHTML = `<i class="ph ${NOTIF_ICON[n.kind] || 'ph-bell'} ${n.kind === 'voice' ? 'text-emerald-400' : 'text-indigo-400'} text-xl shrink-0 mt-0.5"></i>
<span class="min-w-0 flex-1"><span class="block text-[11px] font-bold uppercase tracking-wide text-slate-500">${esc(NOTIF_TITLE[n.kind] || 'Уведомление')}</span><span data-t class="block text-sm text-slate-100 leading-snug break-words"></span></span>
<button type="button" class="text-slate-500 hover:text-white p-1 -m-1" aria-label="Закрыть"><i class="ph ph-x"></i></button>`;
        a.querySelector('[data-t]').textContent = n.text;
        const close = () => { if (n.kind === 'voice') stopRing(); a.style.opacity = '0'; setTimeout(() => a.remove(), 300); };
        a.querySelector('button').onclick = e => { e.preventDefault(); e.stopPropagation(); close(); };
        a.addEventListener('click', () => {
            const A = window.Auth;
            A.rpc('notif_read', { p_token: A.token, p_id: n.id }).then(refreshCount).catch(() => {});
            close();
        });
        popBox.append(a);
        setTimeout(close, n.kind === 'voice' ? 20000 : 7000);
    }

    // Системное уведомление, когда вкладка в фоне, а push на этом устройстве не включён
    async function systemNotify(n) {
        if (!window.Notification || Notification.permission !== 'granted') return;
        const opt = { body: n.text, icon: '/apple-touch-icon.png', tag: n.kind + ':' + (n.url || n.id), renotify: true, data: { url: n.url || '/' } };
        const title = NOTIF_TITLE[n.kind] || 'hoichikov4.org';
        try {
            const reg = pushSupported ? await navigator.serviceWorker.getRegistration('/') : null;
            if (reg) return reg.showNotification(title, opt);
            const w = new Notification(title, opt);
            w.onclick = () => { focus(); location.href = n.url || '/'; w.close(); };
        } catch (e) { /* не вышло — есть звук и мигание */ }
    }

    async function alertNew(items) {
        items = items.filter(n => Date.now() - new Date(n.created_at) < 10 * 60000);
        // Открытый сейчас чат и так на экране (кроме звонка в голосовой — о нём звоним всегда)
        if (page === 'chat' && !document.hidden) items = items.filter(n => n.kind === 'voice' || n.url !== '/chat/' + location.hash);
        if (!items.length) return;
        const kind = items.some(n => n.kind === 'voice') ? 'voice' : 'message';
        // Уже в голосовом этого чата — звонить незачем
        const V = window.Voice && window.Voice.state;
        if (kind === 'voice' && V && items.every(n => n.kind !== 'voice' || n.url === '/chat/#' + V.chatId)) items = items.filter(n => n.kind !== 'voice');
        if (!items.length) return;
        const play = () => kind === 'voice' ? ring() : beep(kind);
        if (!document.hidden) {
            play();
            items.slice(-3).forEach(showPop);
            return;
        }
        startBlink(items[items.length - 1].text);
        // Если push включён, телефон/компьютер и так покажет уведомление со звуком
        const sub = await currentSub().catch(() => null);
        if (sub && Notification.permission === 'granted') return;
        play();
        items.slice(-3).forEach(systemNotify);
    }

    function setBadge(n) {
        notifCount = n;
        const b = notifBtn && notifBtn.querySelector('[data-badge]');
        if (!b) return;
        b.textContent = n > 99 ? '99+' : String(n);
        b.classList.toggle('hidden', !n);
        let t = (blinkTimer ? blinkBase : document.title).replace(/^\(\d+\+?\) /, '');
        if (n) t = `(${n > 99 ? '99+' : n}) ` + t;
        if (blinkTimer) blinkBase = t; else document.title = t;
    }

    // Какие уведомления этот браузер уже видел — чтобы не звенеть повторно (и в соседних вкладках)
    const seenKey = () => 'hoichikov4_notif_seen:' + (window.Auth.me ? window.Auth.me.username : '');
    let sinceSupported = true;
    async function refreshCount() {
        const A = window.Auth;
        if (!A || !A.me) return;
        try {
            if (sinceSupported) {
                const seenRaw = ls.get(seenKey());
                const seen = Number(seenRaw) || 0;
                const r = await A.rpc('notif_since', { p_token: A.token, p_after: seen });
                setBadge(r.unread);
                if (seenRaw === null) {
                    ls.set(seenKey(), String(r.max_id)); // первый вход на этом устройстве — за старое не звеним
                } else {
                    const fresh = (r.items || []).filter(n => n.id > (Number(ls.get(seenKey())) || 0));
                    if (r.max_id > seen) ls.set(seenKey(), String(r.max_id));
                    alertNew(fresh);
                }
            } else {
                setBadge(await A.rpc('notif_unread', { p_token: A.token }));
            }
        } catch (e) {
            // В базе ещё нет v14 — работаем по-старому
            if (sinceSupported && /notif_since|schema cache/i.test(e.message)) { sinceSupported = false; return refreshCount(); }
        }
        refreshChats();
    }

    // Непрочитанные сообщения в чатах — счётчик на значке чатов
    async function refreshChats() {
        const A = window.Auth, btn = $('chatBtn');
        if (!A || !A.me || !btn) return;
        try {
            const n = await A.rpc('chat_unread_total', { p_token: A.token });
            const b = btn.querySelector('[data-badge]');
            b.textContent = n > 99 ? '99+' : String(n);
            b.classList.toggle('hidden', !n);
        } catch (e) { /* позже */ }
    }

    async function renderNotifMenu() {
        const A = window.Auth;
        if (!notifMenu || !A.me) return;
        notifMenu.innerHTML = `
<div class="flex items-center justify-between px-4 py-3 border-b border-slate-800">
  <span class="text-sm font-bold text-white">Уведомления</span>
  <span class="flex items-center gap-3">
    <button type="button" data-readall class="text-xs text-indigo-400 hover:underline">Прочитать все</button>
    <a href="/notifications/" class="text-xs text-slate-400 hover:text-white" title="Все уведомления"><i class="ph ph-arrows-out-simple"></i> Все</a>
  </span>
</div>
<div data-list class="max-h-[60vh] overflow-y-auto"><div class="p-4 text-xs text-slate-500">Загрузка...</div></div>
<div data-push class="border-t border-slate-800 px-4 py-3 text-xs text-slate-400"></div>
<div class="border-t border-slate-800 px-4 py-2.5 text-xs text-slate-400 flex items-center justify-between gap-2">
  <span><i class="ph ph-speaker-high"></i> Звук и всплывающие уведомления на сайте</span>
  <button type="button" data-sound class="shrink-0 px-2.5 py-1 rounded-lg border border-slate-700 hover:bg-slate-800 font-semibold"></button>
</div>`;
        const soundBtn = notifMenu.querySelector('[data-sound]');
        const paintSound = () => { soundBtn.textContent = soundOn() ? 'Звук вкл' : 'Звук выкл'; soundBtn.classList.toggle('text-emerald-400', soundOn()); };
        paintSound();
        soundBtn.onclick = e => {
            e.stopPropagation();
            ls.set(SOUND_KEY, soundOn() ? '0' : '1');
            paintSound();
            if (soundOn()) { unlockAudio(); beep('message'); }
        };
        notifMenu.querySelector('[data-readall]').onclick = async () => {
            await A.rpc('notif_read', { p_token: A.token, p_id: null }).catch(() => {});
            setBadge(0);
            notifMenu.querySelectorAll('[data-unread]').forEach(d => d.remove());
        };
        // Push
        const pushBox = notifMenu.querySelector('[data-push]');
        const sub = await currentSub().catch(() => null);
        const on = !!sub && window.Notification && Notification.permission === 'granted';
        pushBox.innerHTML = on
            ? `<div class="flex items-center justify-between gap-2"><span class="text-emerald-400"><i class="ph ph-bell-ringing"></i> Уведомления на этом устройстве включены</span><button type="button" data-pushoff class="text-slate-400 hover:text-red-400">Выключить</button></div>`
            : `<div class="flex items-center justify-between gap-2"><span>Получать уведомления на телефон или компьютер, даже когда сайт закрыт</span><button type="button" data-pushon class="shrink-0 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold">Включить</button></div>
               ${isIOS && !standalone ? '<div class="mt-2 text-[11px] text-slate-500">iPhone: сначала «Поделиться» → «На экран Домой» и откройте сайт с иконки.</div>' : ''}`;
        const offBtn = pushBox.querySelector('[data-pushoff]');
        const onBtn = pushBox.querySelector('[data-pushon]');
        if (offBtn) offBtn.onclick = disablePush;
        if (onBtn) onBtn.onclick = enablePush;
        // Список
        const list = notifMenu.querySelector('[data-list]');
        let items = [];
        try { items = await A.rpc('notif_list', { p_token: A.token }); } catch (e) {
            list.innerHTML = '<div class="p-4 text-xs text-red-400">Не удалось загрузить уведомления</div>';
            return;
        }
        if (!items.length) { list.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Пока ничего нет. Здесь появятся сообщения из чатов, звонки в голосовой чат, ответы, упоминания и оценки.</div>'; return; }
        list.innerHTML = '';
        items.forEach(n => {
            const a = document.createElement('a');
            a.href = n.url || '#';
            a.className = 'flex gap-3 px-4 py-3 border-b border-slate-800/80 hover:bg-slate-800/70 transition ' + (n.read ? '' : 'bg-indigo-500/[0.06]');
            a.innerHTML = `<i class="ph ${NOTIF_ICON[n.kind] || 'ph-bell'} ${n.kind === 'voice' ? 'text-emerald-400' : 'text-indigo-400'} text-lg mt-0.5 shrink-0"></i>
<span class="min-w-0 flex-1"><span class="block text-xs text-slate-200 leading-snug break-words"></span><span class="block text-[11px] text-slate-500 mt-0.5">${timeAgo(n.created_at)}</span></span>
${n.read ? '' : '<span data-unread class="w-2 h-2 rounded-full bg-indigo-400 mt-1.5 shrink-0"></span>'}`;
            a.querySelector('.text-xs').textContent = n.text;
            a.addEventListener('click', () => {
                if (!n.read) { A.rpc('notif_read', { p_token: A.token, p_id: n.id }).catch(() => {}); setBadge(Math.max(0, notifCount - 1)); }
                closeNotif();
            });
            list.append(a);
        });
    }

    // После входа: разрешение уже дано — подписываем молча; ещё не спрашивали — показываем плашку
    // (браузер разрешает спросить только по нажатию кнопки, поэтому само окно разрешения — по кнопке)
    let pushBanner = null;
    function pushByDefault() {
        if (!pushSupported || ls.get(PUSH_OFF_KEY) === '1') return;
        if (Notification.permission === 'granted') { enablePush(true); return; }
        if (Notification.permission !== 'default' || pushBanner) return;
        const asked = Number(ls.get(PUSH_ASKED_KEY)) || 0;
        if (Date.now() - asked < 3 * 86400000) return; // «Позже» — снова спросим через 3 дня
        pushBanner = document.createElement('div');
        pushBanner.className = 'site-pop fixed bottom-4 left-1/2 -translate-x-1/2 z-[110] w-[min(28rem,calc(100vw-1.5rem))] bg-slate-900 border border-indigo-500/50 rounded-2xl shadow-2xl p-4 flex gap-3 items-start';
        pushBanner.innerHTML = `<i class="ph ph-bell-ringing text-2xl text-indigo-400 shrink-0"></i>
<div class="min-w-0 flex-1">
  <div class="text-sm font-bold text-white">Включить уведомления?</div>
  <div class="text-xs text-slate-400 mt-0.5">Сообщения, голосовой чат и ответы на форуме — даже когда сайт закрыт.</div>
  <div class="flex gap-2 mt-3">
    <button type="button" data-yes class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold">Включить</button>
    <button type="button" data-no class="px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm">Позже</button>
  </div>
</div>`;
        const close = () => { if (pushBanner) pushBanner.remove(); pushBanner = null; };
        pushBanner.querySelector('[data-yes]').onclick = () => { close(); enablePush(); };
        pushBanner.querySelector('[data-no]').onclick = () => { ls.set(PUSH_ASKED_KEY, String(Date.now())); close(); };
        document.body.append(pushBanner);
    }

    function openNotif() {
        notifMenu.classList.remove('hidden');
        notifBtn.setAttribute('aria-expanded', 'true');
        renderNotifMenu();
    }
    function closeNotif() {
        if (!notifMenu) return;
        notifMenu.classList.add('hidden');
        notifBtn.setAttribute('aria-expanded', 'false');
    }

    function setupNotifications() {
        const A = window.Auth;
        if (!A) return;
        const slot = $('notifSlot');
        slot.innerHTML = `
<button type="button" class="${ICON_BTN} relative" aria-label="Уведомления" aria-haspopup="menu" aria-expanded="false">
  <i class="ph ph-bell text-lg"></i>
  <span data-badge class="site-badge hidden absolute -top-1 -right-1 px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center"></span>
</button>
<div class="site-pop hidden absolute right-0 mt-2 w-[min(22rem,calc(100vw-1.5rem))] bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden" role="menu"></div>`;
        notifBtn = slot.querySelector('button');
        notifMenu = slot.querySelector('[role=menu]');
        notifBtn.onclick = e => { e.stopPropagation(); notifMenu.classList.contains('hidden') ? openNotif() : closeNotif(); };
        document.addEventListener('click', e => { if (!e.target.closest('#notifSlot')) closeNotif(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNotif(); });

        let lastUser = null;
        A.onChange(async me => {
            slot.classList.toggle('hidden', !me);
            $('chatBtn').classList.toggle('hidden', !me);
            clearInterval(notifTimer);
            if (!me) {
                setBadge(0);
                if (pushBanner) { pushBanner.remove(); pushBanner = null; }
                // Вышел — это устройство больше не получает уведомления прошлого аккаунта
                if (lastUser) { const sub = await currentSub().catch(() => null); if (sub) A.rpc('push_unsubscribe', { p_endpoint: sub.endpoint }).catch(() => {}); }
                lastUser = null;
                return;
            }
            if (lastUser !== me.username) {
                lastUser = me.username;
                // Устройство уже подписано — привязываем подписку к текущему аккаунту
                const sub = await currentSub().catch(() => null);
                if (sub && Notification.permission === 'granted') {
                    const j = sub.toJSON();
                    A.rpc('push_subscribe', { p_token: A.token, p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth }).catch(() => {});
                } else {
                    pushByDefault();
                }
            }
            refreshCount();
            notifTimer = setInterval(refreshCount, 20000);
        });
        document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshCount(); });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupNotifications);
    else setTimeout(setupNotifications, 0);

    window.Site = {
        toast, openSearch, fuzzy, artHref, dayOrder, enablePush, stopRing, disablePush, currentSub, timeAgo, refreshChats, refreshNotifications: refreshCount,
        NOTIF_ICON, NOTIF_TITLE, soundOn, setSound(on) { ls.set(SOUND_KEY, on ? '1' : '0'); if (on) { unlockAudio(); beep('message'); } }
    };
})();
