// Собирает css/tw.css: готовые стили Tailwind для всех страниц (вместо скрипта cdn.tailwindcss.com,
// который собирал их в браузере при каждом открытии). Настройки цветов и углов — js/tw.js, один источник.
// Запускается из .github/workflows/css.yml после каждого пуша со страницами или скриптами.
// Руками: npm install --no-save tailwindcss@3.4.17 && node .github/scripts/css.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import vm from 'node:vm';

const require = createRequire(process.env.TW_FROM ? process.env.TW_FROM + '/' : import.meta.url);
const postcss = require('postcss');
const tailwind = require('tailwindcss');

const ctx = { window: {} };
ctx.window.tailwind = {};
ctx.tailwind = ctx.window.tailwind;
vm.runInNewContext(readFileSync('js/tw.js', 'utf8'), ctx);

const config = {
    ...ctx.window.tailwind.config,
    // Дом и редактор фронта Tailwind не используют; wiki/a и wiki/s собраны из wiki/index.html
    content: ['*.html', 'about/*.html', 'admin/*.html', 'author/*.html', 'chat/*.html', 'diagram/index.html', 'diagram/*.js', 'forum/*.html',
        'notifications/*.html', 'register/*.html', 'wiki/index.html', 'wiki/*.js', 'js/*.js']
};
const src = '@tailwind base;@tailwind components;@tailwind utilities;' + readFileSync('css/site.css', 'utf8');
const { root } = await postcss([tailwind(config)]).process(src, { from: undefined });
root.walkComments(c => { if (!/^!/.test(c.text)) c.remove(); });
// Сжатие без потери смысла: только пробелы между правилами
root.walk(n => {
    n.raws.before = ''; n.raws.after = ''; n.raws.semicolon = false;
    if (n.type === 'decl') n.raws.between = ':';
    if (n.type === 'rule') { n.raws.between = ''; n.selector = n.selector.replace(/\s*,\s*/g, ','); }
    if (n.type === 'atrule') n.raws.between = '';
});
const css = root.toString().trim() + '\n';
if (css.length < 20000) throw new Error('css/tw.css получился подозрительно маленьким: ' + css.length);
mkdirSync('css', { recursive: true });
writeFileSync('css/tw.css', css);
console.log('css/tw.css: ' + css.length + ' байт');
