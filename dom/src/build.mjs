// Сборка /dom/: node dom/src/build.mjs (перед этим npm i --no-save three@0.162.0 esbuild)
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const src = path.dirname(fileURLToPath(import.meta.url)), out = path.dirname(src);
const head = `<title>Белый дом — hoichikov4.org</title>
<meta name="description" content="3D-дом с портретами: два этажа, подвал, бальный зал, бассейн, паркур и двор с лабиринтом. Вход с аккаунтом hoichikov4.org.">
<link rel="canonical" href="https://hoichikov4.org/dom/">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<meta property="og:type" content="website">
<meta property="og:site_name" content="hoichikov4.org">
<meta property="og:title" content="Белый дом — hoichikov4.org">
<meta property="og:description" content="3D-дом с портретами, по которому можно ходить.">
<meta property="og:url" content="https://hoichikov4.org/dom/">
<meta property="og:image" content="https://hoichikov4.org/og.png?v=2">`;
const old = fs.existsSync(out + '/index.html') && fs.readFileSync(out + '/index.html', 'utf8').match(/dom\.js\?v=(\d+)/), v = process.argv[2] || (old ? old[1] : 1);
for (const f of fs.readdirSync(out)) if (/^(flags|zahvat)-.*\.webp$/.test(f)) fs.unlinkSync(out + '/' + f); // старый лист флагов
await build({ entryPoints: [src + '/main.js'], outfile: out + '/dom.js', bundle: true, minify: true, format: 'iife', target: 'es2020', charset: 'utf8', legalComments: 'none', loader: { '.webp': 'file' }, assetNames: '[name]-[hash]', publicPath: '/dom', banner: { js: '/* Собрано из dom/src. three.js: MIT, threejs.org */' } });
fs.writeFileSync(out + '/index.html', fs.readFileSync(src + '/page.html', 'utf8').replace('<html lang="ru">', '<html lang="ru" data-site>').replace(/<title>.*?<\/title>/, () => head).replace('<!--PRESET-->', '').replace('<script>/*BUNDLE*/</script>', `<script src="/js/auth.js?v=13"></script>\n<script src="/dom/dom.js?v=${v}"></script>`));
