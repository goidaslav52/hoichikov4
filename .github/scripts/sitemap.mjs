// Собирает sitemap.xml (основные страницы сайта + статьи, разделы и участники вики из базы)
// и готовые страницы своих статей вики wiki/a/<id>/index.html: текст статьи сразу в HTML,
// чтобы поисковики видели его без JavaScript. Статьи «wp-…» (копии Википедии) не собираются: они закрыты от индексации.
// Запускается из .github/workflows/sitemap.yml (Node 20, linkedom). Ключ — публичный (только чтение).
import { writeFileSync, readFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

const SITE = 'https://hoichikov4.org';
const API = 'https://fqormwsoyczshuoeafxo.supabase.co';
const KEY = process.env.SUPABASE_KEY || 'sb_publishable_144xqWA1DDlACjTIPJYB_A_AMMz7ZQ4';
const OUT = process.argv[2] || 'sitemap.xml';
const ROOT = dirname(OUT) === '.' ? '.' : dirname(OUT);
const PAGES = join(ROOT, 'wiki', 'a');
const H = { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' };

async function get(path) {
    const r = await fetch(`${API}/rest/v1/${path}`, { headers: H });
    if (!r.ok) throw new Error(`${path}: HTTP ${r.status} ${await r.text()}`);
    return r.json();
}
async function rpc(name, args = {}) {
    const r = await fetch(`${API}/rest/v1/rpc/${name}`, { method: 'POST', headers: H, body: JSON.stringify(args) });
    if (!r.ok) throw new Error(`${name}: HTTP ${r.status} ${await r.text()}`);
    return r.json();
}
// Постранично: сервер отдаёт не больше 1000 строк за раз
async function getAll(path) {
    const out = [];
    for (let off = 0; ; off += 1000) {
        const rows = await get(path + (path.includes('?') ? '&' : '?') + 'limit=1000&offset=' + off);
        out.push(...rows);
        if (rows.length < 1000) return out;
    }
}
const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const day = d => (d ? new Date(d).toISOString().slice(0, 10) : null);

const urls = [];
const add = (path, o = {}) => urls.push({ loc: SITE + path, ...o });

add('/', { changefreq: 'weekly', priority: '1.0' });
add('/wiki/', { changefreq: 'daily', priority: '0.9' });
add('/forum/', { changefreq: 'daily', priority: '0.8' });
add('/parlament', { changefreq: 'monthly', priority: '0.7' });
add('/editor/', { changefreq: 'monthly', priority: '0.7' });
add('/diagram/', { changefreq: 'monthly', priority: '0.7' });
add('/diagram/guide/', { changefreq: 'monthly', priority: '0.5' });
add('/ekonomika/', { changefreq: 'daily', priority: '0.7' });
add('/dom/', { changefreq: 'monthly', priority: '0.6' });
add('/about/', { changefreq: 'monthly', priority: '0.5' });
add('/contact', { changefreq: 'yearly', priority: '0.4' });
add('/register/', { priority: '0.3' });
add('/wiki/?p=sections', { changefreq: 'weekly', priority: '0.6' });
add('/wiki/?p=templates', { changefreq: 'monthly', priority: '0.3' });
add('/wiki/?p=help', { changefreq: 'monthly', priority: '0.3' });

const [allArts, secs, users] = await Promise.all([
    getAll('wiki_articles?select=id,title,content,infobox,sections,created_at,updated_at&order=id.asc'),
    getAll('wiki_sections?select=id,title,description,parent_id,sort,created_at&order=sort.asc,title.asc'),
    rpc('wiki_users').catch(() => [])
]);
const REDIR_RE = /^\s*(?:<p>)?\s*#?\s*(?:ПЕРЕНАПРАВЛЕНИЕ|ПЕРЕНАПР|REDIRECT)\s*:?\s*\[\[/i;
// Свои статьи без перенаправлений
const arts = allArts.filter(a => !/^wp-/.test(a.id) && !REDIR_RE.test(a.content || ''));

let latest = null;
for (const a of arts) {
    const lm = day(a.updated_at || a.created_at);
    if (lm && (!latest || lm > latest)) latest = lm;
    add('/wiki/a/' + encodeURIComponent(a.id) + '/', { lastmod: lm, changefreq: 'weekly', priority: '0.8' });
}
if (latest) urls[1].lastmod = latest;
// Разделы «Из Википедии» — списки закрытых от индексации копий, в карту сайта не идут
const ownSec = s => /^[a-z0-9_-]{1,80}$/.test(s.id) && !/^(wp-|iz-vikipedii$)/.test(s.id);
for (const s of secs) if (ownSec(s)) add('/wiki/s/' + encodeURIComponent(s.id) + '/', { changefreq: 'weekly', priority: '0.6' });
// Без технического участника, который переносил статьи из Википедии
for (const u of users) if (u.edits > 0 && u.username !== 'WIKI_BOT_USER') add('/wiki/?u=' + encodeURIComponent(u.username), { lastmod: day(u.last_edit), changefreq: 'monthly', priority: '0.3' });

// ===================== Готовые страницы статей =====================
// Очистка HTML — тем же wiki/markup.js, что и на сайте
const { window } = parseHTML('<!doctype html><html><head></head><body></body></html>');
const ctx = {
    window, document: window.document, Node: window.Node, NodeFilter: window.NodeFilter, URL, console,
    DOMParser: class { parseFromString(h, t) { return new window.DOMParser().parseFromString('<!doctype html><html><head></head>' + (/^<body/i.test(h) ? h : '<body>' + h + '</body>') + '</html>', t); } }
};
vm.createContext(ctx);
vm.runInContext(readFileSync(join(ROOT, 'wiki', 'markup.js'), 'utf8'), ctx);
const M = ctx.window.WikiMarkup;

const byId = new Map(allArts.map(a => [a.id, a]));
const byTitle = new Map();
for (const a of allArts) if (a.title && !byTitle.has(a.title.toLowerCase())) byTitle.set(a.title.toLowerCase(), a.id);
const secTitle = new Map(secs.map(s => [s.id, s.title]));
const findArt = t => {
    t = String(t || '').trim();
    if (!t) return null;
    if (byId.has(t)) return t;
    return byTitle.get(t.toLowerCase()) || (byId.has(M.slug(t)) ? M.slug(t) : null);
};
const artHref = id => /^wp-/.test(id) ? '/wiki/?a=' + encodeURIComponent(id) : '/wiki/a/' + encodeURIComponent(id) + '/';
const ent = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// [[Статья|текст]] → ссылка (как renderLinks в wiki.js, без вставок видео и схем)
function renderBody(html) {
    const doc = new window.DOMParser().parseFromString('<!doctype html><html><head></head><body>' + M.sanitize(html || '') + '</body></html>', 'text/html');
    const walk = node => {
        [...node.childNodes].forEach(n => {
            if (n.nodeType === 1) { if (!/^(PRE|CODE)$/.test(n.tagName)) walk(n); return; }
            if (n.nodeType !== 3 || !n.nodeValue.includes('[[')) return;
            const text = n.nodeValue;
            let out = '', last = 0;
            text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, rawT, label, off) => {
                out += ent(text.slice(last, off));
                last = off + m.length;
                const t = rawT.trim();
                if (/^(parl|youtube|diagram):/i.test(t)) { if (label) out += ent(label.trim()); return m; }
                const shown = ent((label || t).trim());
                const id = findArt(t.replace(/#.*$/, ''));
                out += id ? `<a href="${ent(artHref(id))}">${shown}</a>` : shown;
                return m;
            });
            out += ent(text.slice(last));
            const span = doc.createElement('span');
            span.innerHTML = out;
            n.replaceWith(...span.childNodes);
        });
    };
    walk(doc.body);
    return doc.body;
}
function introOf(body) {
    const b = body.cloneNode(true);
    b.querySelectorAll('sup, table, figure, .wk-gallery, pre, .wk-tags').forEach(x => x.remove());
    // Вступление — всё до первого заголовка (бывает и без <p>); если его нет, первый содержательный абзац
    let lead = '';
    for (const n of b.childNodes) {
        if (n.nodeType === 1 && /^(H[1-6])$/.test(n.tagName)) break;
        if (lead.length > 30 && n.nodeType === 1 && /^(P|UL|OL|DIV)$/.test(n.tagName)) break;
        lead += ' ' + n.textContent.trim();
        lead = lead.trim();
    }
    const p = lead.length > 30 ? { textContent: lead } : [...b.querySelectorAll('p')].find(x => x.textContent.trim().length > 30) || b;
    // Знаки ударения (U+0301) мешают поиску по словам: в описании их не оставляем
    let d = p.textContent.replace(/\u0301/g, '').replace(/\s+/g, ' ').trim();
    if (d.length > 200) d = d.slice(0, 200).replace(/\s+\S*$/, '') + '…';
    return d;
}
function imageOf(a, body) {
    const m = JSON.stringify(a.infobox || {}).match(/https:\/\/[^"\s]+?\.(?:png|jpe?g|webp|gif|svg)/i);
    if (m) return m[0];
    const img = body.querySelector('img[src^="https://"]');
    return img ? img.getAttribute('src') : null;
}

const TPL = readFileSync(join(ROOT, 'wiki', 'index.html'), 'utf8');
const MAIN_RE = /<main id="wxPage"[^>]*>[\s\S]*?<\/main>/;
if (!MAIN_RE.test(TPL) || !/<title>[^<]*<\/title>/.test(TPL)) throw new Error('wiki/index.html: не найден <title> или <main id="wxPage">');
const setMeta = (html, attr, key, val) => {
    const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*">`);
    const tag = `<meta ${attr}="${key}" content="${ent(val)}">`;
    return re.test(html) ? html.replace(re, tag) : html.replace('</head>', `    ${tag}\n</head>`);
};

const AUTHOR_TITLE = 'Степан Ткаченко (Ткаченко Степан Владимирович) — hoichikov4.org';
// Профили автора, которые уже указаны на сайте
const AUTHOR_SAME_AS = ['https://t.me/hoichikov4', 'https://www.tiktok.com/@rp_mir_afina'];

rmSync(PAGES, { recursive: true, force: true });
let built = 0;
for (const a of arts) {
    if (!/^[a-z0-9_-]{1,80}$/.test(a.id)) continue;
    const body = renderBody(a.content);
    const secNames = (a.sections || []).filter(x => secTitle.has(x));
    const desc = introOf(body) || `${a.title} — статья Вики hoichikov4.org${secNames.length ? ' (' + secNames.map(x => secTitle.get(x)).join(', ') + ')' : ''}.`;
    const url = SITE + '/wiki/a/' + a.id + '/';
    const isAuthor = a.id === 'avtor';
    const title = isAuthor ? AUTHOR_TITLE : `${a.title} — Вики hoichikov4.org`;
    const image = imageOf(a, body);
    const ld = {
        '@context': 'https://schema.org', '@type': 'Article', headline: a.title.slice(0, 110), description: desc.slice(0, 300),
        mainEntityOfPage: url, url, inLanguage: 'ru',
        datePublished: a.created_at || undefined, dateModified: a.updated_at || a.created_at || undefined,
        image: image || undefined, articleSection: secNames.length ? secNames.map(x => secTitle.get(x)) : undefined,
        publisher: { '@type': 'Organization', name: 'hoichikov4.org', url: SITE + '/' },
        about: isAuthor ? { '@id': url + '#person' } : undefined
    };
    // Статья «Автор»: страница профиля и человек — чтобы Google связал её с запросом по имени и фамилии
    const ldOut = isAuthor ? {
        '@context': 'https://schema.org',
        '@graph': [
            { ...ld, '@context': undefined },
            { '@type': 'ProfilePage', '@id': url + '#profile', url, name: AUTHOR_TITLE, inLanguage: 'ru', dateModified: ld.dateModified, mainEntity: { '@id': url + '#person' } },
            {
                '@type': 'Person', '@id': url + '#person', name: 'Степан Ткаченко',
                alternateName: ['Ткаченко Степан Владимирович', 'Степан Владимирович Ткаченко', 'Ткаченко Степан', 'Степан Володимирович Ткаченко', 'Stepan Tkachenko', 'Goidaslav52', 'hoichikov4'],
                givenName: 'Степан', additionalName: 'Владимирович', familyName: 'Ткаченко',
                birthDate: '2011', birthPlace: { '@type': 'Place', name: 'Донецк' }, homeLocation: { '@type': 'Place', name: 'Киев, Украина' },
                url, image: image || undefined, sameAs: AUTHOR_SAME_AS
            }
        ]
    } : ld;
    let h = TPL.replace(/<title>[^<]*<\/title>/, `<title>${ent(title)}</title>`);
    h = setMeta(h, 'name', 'description', desc);
    h = setMeta(h, 'name', 'robots', 'index, follow');
    h = setMeta(h, 'property', 'og:type', 'article');
    h = setMeta(h, 'property', 'og:title', title);
    h = setMeta(h, 'property', 'og:description', desc);
    h = setMeta(h, 'property', 'og:url', url);
    // Картинка для ссылки в мессенджере: карточка og/<id>.jpg (рисует og.py); у автора — его портрет
    const card = isAuthor && image ? image : SITE + '/og/' + a.id + '.jpg';
    h = setMeta(h, 'property', 'og:image', card);
    h = h.replace('</head>', `    <link rel="canonical" href="${ent(url)}">\n    <script type="application/ld+json">${JSON.stringify(ldOut).replace(/</g, '\\u003c')}</script>\n</head>`);
    const cats = secNames.length
        ? '<div class="wx-catlinks">Разделы: ' + secNames.map(x => `<a href="/wiki/s/${encodeURIComponent(x)}/">${ent(secTitle.get(x))}</a>`).join(' · ') + '</div>' : '';
    const main = `<main id="wxPage" class="wx-page" tabindex="-1">
            <article>
            <h1 class="wx-h1 wx-nt">${ent(a.title)}</h1>${isAuthor ? '<p class="wx-from">Степан Ткаченко — автор сайта hoichikov4.org</p>' : ''}<div class="wx-from">Материал из Вики hoichikov4.org</div>
            <div class="wx-body">${body.innerHTML}</div>${cats}
            ${a.updated_at ? `<div class="wx-lastmod">Последняя правка: ${day(a.updated_at)}</div>` : ''}
            </article>
        </main>`;
    h = h.replace(MAIN_RE, () => main);
    const dir = join(PAGES, a.id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), h);
    built++;
}
console.log(`Готовых страниц статей: ${built}`);

// ===================== Готовые страницы разделов =====================
// /wiki/s/<id>/: название, описание и список статей раздела в HTML, без JavaScript
const SPAGES = join(ROOT, 'wiki', 's');
rmSync(SPAGES, { recursive: true, force: true });
const plain = html => { const b = renderBody(html); return b.textContent.replace(/\u0301/g, '').replace(/\s+/g, ' ').trim(); };
let sbuilt = 0;
for (const sec of secs.filter(ownSec)) {
    const url = SITE + '/wiki/s/' + sec.id + '/';
    const list = arts.filter(a => (a.sections || []).includes(sec.id)).sort((x, y) => x.title.localeCompare(y.title, 'ru'));
    const subs = secs.filter(x => x.parent_id === sec.id && ownSec(x));
    const parent = secs.find(x => x.id === sec.parent_id && ownSec(x));
    let desc = sec.description ? plain(M.wikiToHtml(sec.description)) : '';
    if (!desc) desc = `Раздел «${sec.title}» Вики hoichikov4.org: ${list.length} ст.${subs.length ? ', подразделы: ' + subs.map(x => x.title).join(', ') : ''}.`;
    if (desc.length > 200) desc = desc.slice(0, 200).replace(/\s+\S*$/, '') + '…';
    const title = `${sec.title} — раздел Вики hoichikov4.org`;
    const ld = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: sec.title, description: desc, url, inLanguage: 'ru',
        hasPart: list.slice(0, 100).map(a => ({ '@type': 'Article', name: a.title, url: SITE + '/wiki/a/' + a.id + '/' })) };
    let h = TPL.replace(/<title>[^<]*<\/title>/, `<title>${ent(title)}</title>`);
    h = setMeta(h, 'name', 'description', desc);
    h = setMeta(h, 'name', 'robots', 'index, follow');
    h = setMeta(h, 'property', 'og:type', 'website');
    h = setMeta(h, 'property', 'og:title', title);
    h = setMeta(h, 'property', 'og:description', desc);
    h = setMeta(h, 'property', 'og:url', url);
    h = h.replace('</head>', `    <link rel="canonical" href="${ent(url)}">\n    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>\n</head>`);
    const main = `<main id="wxPage" class="wx-page" tabindex="-1">
            <h1 class="wx-h1">${ent(sec.title)}</h1>
            ${parent ? `<div class="wx-from">Раздел в «<a href="/wiki/s/${parent.id}/">${ent(parent.title)}</a>»</div>` : '<div class="wx-from">Раздел Вики hoichikov4.org</div>'}
            ${sec.description ? `<div class="wx-body">${renderBody(M.wikiToHtml(sec.description)).innerHTML}</div>` : ''}
            ${subs.length ? '<h2>Подразделы</h2><ul>' + subs.map(x => `<li><a href="/wiki/s/${x.id}/">${ent(x.title)}</a></li>`).join('') + '</ul>' : ''}
            ${list.length ? '<h2>Статьи</h2><ul>' + list.map(a => `<li><a href="/wiki/a/${a.id}/">${ent(a.title)}</a></li>`).join('') + '</ul>' : ''}
        </main>`;
    h = h.replace(MAIN_RE, () => main);
    mkdirSync(join(SPAGES, sec.id), { recursive: true });
    writeFileSync(join(SPAGES, sec.id, 'index.html'), h);
    sbuilt++;
}
console.log(`Готовых страниц разделов: ${sbuilt}`);

const body = urls.map(u => '  <url><loc>' + xml(u.loc) + '</loc>' +
    (u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : '') +
    (u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : '') +
    (u.priority ? `<priority>${u.priority}</priority>` : '') + '</url>').join('\n');
const out = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

if (existsSync(OUT) && readFileSync(OUT, 'utf8') === out) console.log('sitemap.xml не изменился');
else { writeFileSync(OUT, out); console.log(`sitemap.xml: ${urls.length} адресов (статей: ${arts.length}, разделов: ${secs.length})`); }
