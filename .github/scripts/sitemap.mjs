// Собирает sitemap.xml: основные страницы сайта + статьи, разделы и участники вики из базы.
// Запускается из .github/workflows/sitemap.yml (Node 18+, встроенный fetch). Ключ — публичный (только чтение).
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const SITE = 'https://hoichikov4.org';
const API = 'https://fqormwsoyczshuoeafxo.supabase.co';
const KEY = process.env.SUPABASE_KEY || 'sb_publishable_144xqWA1DDlACjTIPJYB_A_AMMz7ZQ4';
const OUT = process.argv[2] || 'sitemap.xml';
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
const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const day = d => (d ? new Date(d).toISOString().slice(0, 10) : null);

const urls = [];
const add = (path, o = {}) => urls.push({ loc: SITE + path, ...o });

add('/', { changefreq: 'weekly', priority: '1.0' });
add('/wiki/', { changefreq: 'daily', priority: '0.9' });
add('/forum/', { changefreq: 'daily', priority: '0.8' });
add('/parlament', { changefreq: 'monthly', priority: '0.7' });
add('/editor/', { changefreq: 'monthly', priority: '0.7' });
add('/about/', { changefreq: 'monthly', priority: '0.5' });
add('/contact', { changefreq: 'yearly', priority: '0.4' });
add('/register/', { priority: '0.3' });
add('/wiki/?p=sections', { changefreq: 'weekly', priority: '0.6' });
add('/wiki/?p=templates', { changefreq: 'monthly', priority: '0.3' });
add('/wiki/?p=help', { changefreq: 'monthly', priority: '0.3' });

const [arts, secs, users] = await Promise.all([
    get('wiki_articles?select=id,updated_at,created_at&order=id.asc'),
    get('wiki_sections?select=id,created_at&order=id.asc'),
    rpc('wiki_users').catch(() => [])
]);

let latest = null;
for (const a of arts) {
    const lm = day(a.updated_at || a.created_at);
    if (lm && (!latest || lm > latest)) latest = lm;
    add('/wiki/?a=' + encodeURIComponent(a.id), { lastmod: lm, changefreq: 'weekly', priority: '0.8' });
}
if (latest) urls[1].lastmod = latest;
for (const s of secs) add('/wiki/?s=' + encodeURIComponent(s.id), { changefreq: 'weekly', priority: '0.6' });
for (const u of users) if (u.edits > 0) add('/wiki/?u=' + encodeURIComponent(u.username), { lastmod: day(u.last_edit), changefreq: 'monthly', priority: '0.3' });

const body = urls.map(u => '  <url><loc>' + xml(u.loc) + '</loc>' +
    (u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : '') +
    (u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : '') +
    (u.priority ? `<priority>${u.priority}</priority>` : '') + '</url>').join('\n');
const out = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

if (existsSync(OUT) && readFileSync(OUT, 'utf8') === out) console.log('sitemap.xml не изменился');
else { writeFileSync(OUT, out); console.log(`sitemap.xml: ${urls.length} адресов (статей: ${arts.length}, разделов: ${secs.length})`); }
