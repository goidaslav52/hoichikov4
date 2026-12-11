// Общие настройки Tailwind для всех страниц: строгая чёрно-белая палитра с синим акцентом,
// почти прямые углы, без цветных свечений. Подключается сразу после cdn.tailwindcss.com.
(function () {
    // «slate» — нейтральный серый без синевы (фон, панели, текст)
    const gray = {
        50: '#f7f7f7', 100: '#ededed', 200: '#dcdcdc', 300: '#c2c2c2', 400: '#9c9c9c', 500: '#737373',
        600: '#525252', 700: '#3a3a3a', 800: '#262626', 850: '#1c1c1c', 900: '#161616', 950: '#0c0c0c'
    };
    // «indigo», «violet», «purple» — обычный синий
    const blue = {
        50: '#eff5ff', 100: '#dbe7fe', 200: '#bfd4fe', 300: '#93b6fb', 400: '#6292f5', 500: '#3b6fe6',
        600: '#2557c9', 700: '#1d47a8', 800: '#1d3c86', 900: '#1c3469', 950: '#121f40'
    };
    const shadow = '0 1px 2px 0 rgb(0 0 0 / 0.25)';
    window.tailwind = window.tailwind || {};
    tailwind.config = {
        darkMode: 'class',
        theme: {
            extend: {
                colors: { slate: gray, indigo: blue, violet: blue, purple: blue, fuchsia: blue }
            },
            borderRadius: {
                none: '0', sm: '2px', DEFAULT: '3px', md: '3px', lg: '4px', xl: '4px', '2xl': '5px', '3xl': '6px', full: '9999px'
            },
            boxShadow: {
                sm: shadow, DEFAULT: shadow, md: shadow, lg: shadow,
                xl: '0 2px 6px 0 rgb(0 0 0 / 0.25)', '2xl': '0 4px 14px 0 rgb(0 0 0 / 0.3)',
                inner: 'inset 0 1px 2px 0 rgb(0 0 0 / 0.2)', none: 'none'
            },
            // Без цветных теней-свечений (shadow-indigo-600/30 и т.п.)
            boxShadowColor: { black: '#000' }
        }
    };
})();
