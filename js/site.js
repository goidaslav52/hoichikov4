// Общая шапка и подвал hoichikov4.org — меню меняется здесь, сразу на всех страницах.
// Подключение сразу после <body>:
//   <script src="/js/site.js?v=1" data-page="wiki" data-subtitle="Вики-энциклопедия"></script>
// и <div id="siteFooter"></div> там, где должен быть подвал.
(function () {
    const NAV = [
        { id: 'home', href: '/', label: 'Главная', icon: 'ph-house' },
        { id: 'parlament', href: '/parlament', label: 'Парламент', icon: 'ph-chart-pie-slice' },
        { id: 'wiki', href: '/wiki/', label: 'Вики', icon: 'ph-book-open-text' },
        { id: 'forum', href: '/forum/', label: 'Форум', icon: 'ph-chats-circle' },
        { id: 'contact', href: '/contact', label: 'Связь', icon: 'ph-paper-plane-tilt' }
    ];
    const LINKS = [
        { href: 'https://t.me/+c8AQnJdoYABhYzk6', label: 'Канал', icon: 'ph-megaphone' },
        { href: 'https://t.me/hoichikov4', label: 'Telegram', icon: 'ph-telegram-logo' },
        { href: 'mailto:GOIDA52@hoichikov4.org', label: 'Почта', icon: 'ph-envelope-simple' }
    ];

    const script = document.currentScript;
    const page = (script && script.dataset.page) || '';
    const subtitle = (script && script.dataset.subtitle) || '';
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const ACTIVE = 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30';
    const IDLE = 'bg-slate-800 text-slate-200 hover:bg-slate-700 transition';
    const cur = n => n.id === page ? ' aria-current="page"' : '';

    const desktopLinks = NAV.map(n =>
        `<a href="${n.href}"${cur(n)} class="px-3.5 py-2 text-xs font-semibold rounded-lg ${n.id === page ? ACTIVE : IDLE}">${n.label}</a>`).join('');
    const mobileLinks = NAV.map(n =>
        `<a href="${n.href}"${cur(n)} class="px-3 py-2.5 text-sm font-semibold rounded-xl flex items-center gap-2 ${n.id === page ? ACTIVE : IDLE}"><i class="ph ${n.icon} text-base"></i>${n.label}</a>`).join('');

    const header = `
<header class="bg-slate-900/90 border-b border-slate-800 sticky top-0 z-40 backdrop-blur-md">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
    <a href="/" class="flex items-center gap-3 group min-w-0">
      <div class="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:opacity-90 transition">
        <i class="ph ph-buildings text-white text-xl"></i>
      </div>
      <div class="min-w-0">
        <div class="text-base font-bold text-white leading-tight truncate">hoichikov4.org</div>
        ${subtitle ? `<div class="hidden sm:block text-xs text-slate-400 truncate">${esc(subtitle)}</div>` : ''}
      </div>
    </a>
    <div class="flex items-center gap-2 shrink-0">
      <div id="authSlot"></div>
      <nav class="hidden lg:flex items-center gap-2" aria-label="Разделы сайта">${desktopLinks}</nav>
      <button type="button" id="navToggle" class="lg:hidden w-10 h-10 rounded-lg border border-slate-700 bg-slate-800/60 text-slate-200 hover:bg-slate-800 transition flex items-center justify-center" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobileNav">
        <i class="ph ph-list text-xl"></i>
      </button>
    </div>
  </div>
  <nav id="mobileNav" class="hidden lg:hidden border-t border-slate-800" aria-label="Разделы сайта">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-3 grid grid-cols-2 sm:grid-cols-3 gap-2">${mobileLinks}</div>
  </nav>
</header>`;

    const footer = `
<footer class="border-t border-slate-800 bg-slate-900/60 mt-8">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
    <span>© ${new Date().getFullYear()} hoichikov4.org</span>
    <div class="flex items-center gap-5 flex-wrap justify-center">${LINKS.map(l =>
        `<a href="${l.href}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''} class="hover:text-indigo-300 transition flex items-center gap-1.5"><i class="ph ${l.icon}"></i> ${l.label}</a>`).join('')}</div>
  </div>
</footer>`;

    if (script) script.insertAdjacentHTML('beforebegin', header);
    else document.body.insertAdjacentHTML('afterbegin', header);

    // Мобильное меню
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileNav');
    function setOpen(open) {
        menu.classList.toggle('hidden', !open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
        toggle.querySelector('i').className = 'ph ' + (open ? 'ph-x' : 'ph-list') + ' text-xl';
    }
    toggle.addEventListener('click', () => setOpen(menu.classList.contains('hidden')));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', e => { if (!menu.classList.contains('hidden') && !e.target.closest('header')) setOpen(false); });

    function placeFooter() {
        const slot = document.getElementById('siteFooter');
        if (slot) slot.outerHTML = footer;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', placeFooter);
    else placeFooter();

    // Короткое уведомление внизу экрана: Site.toast('Готово') / Site.toast('Ошибка', true)
    let toastEl, toastTimer;
    window.Site = {
        toast(msg, isError) {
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
    };
})();
