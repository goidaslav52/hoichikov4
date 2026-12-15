// Перенос статей из Википедии в раздел «Из Википедии» вики сайта.
// Запускается из GitHub Actions (.github/workflows/wiki-import.yml) кнопкой Run workflow.
// Входит на сайт аккаунтом-ботом (секреты WIKI_BOT_USER / WIKI_BOT_PASSWORD) и сохраняет статьи
// обычными функциями вики (wiki_save, wiki_section_save) — права проверяет сервер.
// Запуск: node .github/scripts/wiki-import.mjs <job> [дополнительные статьи]
//   job: all | redo | step2 | countries | extra
//   дополнительные статьи: строки «раздел|English title», через перевод строки или «;»
import { readFileSync, appendFileSync } from 'node:fs';
import vm from 'node:vm';
import { DOMParser, parseHTML } from 'linkedom';

const ROOT = new URL('../../', import.meta.url);
const AUTH_JS = readFileSync(new URL('js/auth.js', ROOT), 'utf8');
const SB_URL = AUTH_JS.match(/SUPABASE_URL\s*=\s*'([^']+)'/)[1];
const SB_KEY = AUTH_JS.match(/SUPABASE_KEY\s*=\s*'([^']+)'/)[1];
// Вторая база: сюда пишутся статьи из Википедии (wp_save проверяет вход бота через основную базу)
const WP2_URL = AUTH_JS.match(/WP2_URL\s*=\s*'([^']+)'/)[1];
const WP2_KEY = AUTH_JS.match(/WP2_KEY\s*=\s*'([^']+)'/)[1];
// Третья база: новые статьи пишутся туда, когда вторая дошла до MAX_MB
const WP3_URL = AUTH_JS.match(/WP3_URL\s*=\s*'([^']+)'/)[1];
const WP3_KEY = AUTH_JS.match(/WP3_KEY\s*=\s*'([^']+)'/)[1];
// db: false — основная, true или 2 — вторая, 3 — третья
const dbUrl = db => db === 3 ? WP3_URL : db ? WP2_URL : SB_URL;
const dbKey = db => db === 3 ? WP3_KEY : db ? WP2_KEY : SB_KEY;
let WPT = 2; // куда сейчас пишем статьи
// cleanStyle берём из той же разметки, что и сайт, чтобы стили совпадали с санитайзером
const ctx = { window: {} };
vm.runInNewContext(readFileSync(new URL('wiki/markup.js', ROOT), 'utf8'), ctx);
const { cleanStyle, escHtml } = ctx.window.WikiMarkup;
const UA = 'hoichikov4-wiki-import/1.0 (https://hoichikov4.org; github.com/goidaslav52/hoichikov4)';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ===================== Сайт =====================
let TOKEN = null;
async function rpc(name, params, db2) {
  for (let i = 0; ; i++) {
    const res = await fetch(`${dbUrl(db2)}/rest/v1/rpc/${name}`, { method: 'POST',
      headers: { apikey: dbKey(db2), 'Content-Type': 'application/json' }, body: JSON.stringify(params || {}) });
    const data = await res.json().catch(() => null);
    if (res.ok) return data;
    if (res.status >= 500 && i < 3) { await sleep(3000 * (i + 1)); continue; }
    throw new Error((data && data.message) || `Ошибка сервера (${res.status})`);
  }
}
async function select(path, db2) {
  for (let i = 0; ; i++) {
    const res = await fetch(`${dbUrl(db2)}/rest/v1/${path}`, { headers: { apikey: dbKey(db2) } });
    if (res.ok) return res.json();
    if (i >= 3) throw new Error(`Ошибка загрузки (${res.status}) ${path}`);
    await sleep(3000 * (i + 1));
  }
}
async function selectAll(path, db2, page = 1000) {
  const out = [];
  for (let off = 0; ; off += page) {
    const rows = await select(`${path}&limit=${page}&offset=${off}`, db2);
    out.push(...rows);
    if (rows.length < page) return out;
  }
}
// Статьи из Википедии лежат во второй базе и (перенесённые раньше) в основной; одинаковый адрес — из второй
async function selectAllWp(path, page) {
  const b = (await selectAll(path, 2, page)).concat(await selectAll(path, 3, page)), seen = new Set(b.map(r => r.id));
  return b.concat((await selectAll(path, false, page)).filter(r => !seen.has(r.id)));
}

// ===================== Википедия =====================
const LANGN = { en: 'English', ru: 'Русский', uk: 'Українська' };
const SRCWORD = { en: 'английская', ru: 'русская', uk: 'украинская' };
const DROP_HEAD = /^(references|notes|citations|sources|bibliography|further reading|external links|footnotes|explanatory notes|примечания|литература|ссылки|источники|комментарии|примітки|джерела|посилання|література|коментарі|виноски)$/i;
const RM = ['style','link','script','meta','.mw-editsection','sup.reference','.mw-references-wrap','ol.references','.reflist','.refbegin',
  '.navbox','.navbox-styles','.vertical-navbox','.ambox','.ombox','.tmbox','.hatnote','.dablink','.shortdescription','.mw-empty-elt','.noprint',
  '.sistersitebox','.side-box','.portalbox','.portal','#coordinates','.geo-default','.mw-cite-backlink','.printfooter','.catlinks','.authority-control',
  'table.sidebar','.sidebar','.metadata','.mw-indicators','.navbar','.mbox-small','.box-Update','.mw-collapsible-toggle','.sortkey','.reflist-columns'];

async function api(lang, params) {
  const u = `https://${lang}.wikipedia.org/w/api.php?format=json&formatversion=2&maxlag=5&` + new URLSearchParams(params);
  let last = '';
  for (let i = 0; i < 7; i++) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': UA, 'Api-User-Agent': UA } });
      if (r.ok) { const j = await r.json(); if (!(j.error && j.error.code === 'maxlag')) return j; last = 'maxlag'; }
      else { last = 'HTTP ' + r.status; const ra = +r.headers.get('retry-after'); if (ra) { await sleep(Math.min(ra, 60) * 1000); continue; } }
    } catch (e) { last = e.message; }
    await sleep(3000 * (i + 1));
  }
  throw new Error('Википедия недоступна (' + last + '): ' + lang + ' ' + (params.page || params.action));
}
async function parse(lang, title) {
  const j = await api(lang, { action: 'parse', page: title, prop: 'text|langlinks|displaytitle|revid|categories', redirects: 1, disableeditsection: 1, disabletoc: 1 });
  if (j.error) throw new Error(j.error.info + ' — ' + lang + ':' + title);
  return j.parse;
}
function light(c) {
  let r, g, b, m;
  if ((m = c.match(/^#([0-9a-f]{3})$/i))) [r, g, b] = [...m[1]].map(x => parseInt(x + x, 16));
  else if ((m = c.match(/^#([0-9a-f]{6})/i))) [r, g, b] = [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16));
  else if ((m = c.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i))) [r, g, b] = [m[1], m[2], m[3]].map(Number);
  else return /^(white|ivory|beige|lightyellow|lightgreen|lightblue|lightgray|lightgrey|pink|yellow|silver|gainsboro|whitesmoke|lavender|linen|honeydew|azure|aliceblue|mintcream|seashell|snow|lightcyan|lightpink|khaki|wheat|bisque)$/i.test(c);
  return (0.299 * r + 0.587 * g + 0.114 * b) > 150;
}
const unwrap = el => el.replaceWith(...el.childNodes);
const frag = html => { const { document } = parseHTML('<!doctype html><html><body><div id="r"></div></body></html>'); const r = document.getElementById('r'); r.innerHTML = html; return r; };

function convert(html, lang) {
  const doc = new DOMParser().parseFromString('<!doctype html><html><body>' + html + '</body></html>', 'text/html');
  const root = doc.querySelector('.mw-parser-output') || doc.body;
  root.querySelectorAll(RM.join(',')).forEach(n => n.remove());
  // скрытое в Википедии (display:none) не переносим
  [...root.querySelectorAll('[style]')].forEach(el => { if (/display\s*:\s*none/i.test(el.getAttribute('style'))) el.remove(); });
  // классы Википедии → наши классы wk-* (цветные квадраты, списки без точек, инфобокс)
  [...root.querySelectorAll('[class], ul, td[align], th[align], tr[align]')].forEach(el => {
    const c = ' ' + (el.getAttribute('class') || '') + ' ', has = k => c.includes(' ' + k + ' ');
    const al = (el.getAttribute('align') || '').toLowerCase();
    if (/^(left|right|center)$/.test(al)) el.setAttribute('style', (el.getAttribute('style') || '') + ';text-align:' + al);
    let w = '';
    if (el.tagName === 'TABLE') w = has('infobox') ? 'wk-ibox' : has('wikitable') ? 'wk-table' : 'wk-grid';
    else if (el.tagName === 'SPAN' && (has('legend-color') || has('legend-block'))) w = 'wk-legend';
    else if (el.tagName === 'DIV' && has('legend')) w = 'wk-legend-row';
    else if (el.tagName === 'DIV' && (has('div-col') || has('columns'))) w = 'wk-cols';
    else if (el.tagName === 'UL' && (has('plainlist') || el.closest('.plainlist'))) w = 'wk-plainlist';
    else if (el.tagName === 'UL' && el.closest('.hlist')) w = 'wk-hlist';
    else if (/^T[HD]$/.test(el.tagName)) w = has('infobox-above') ? 'wk-ib-above' : has('infobox-header') || has('infobox-subheader') ? 'wk-ib-head'
      : has('infobox-image') || has('infobox-full-data') ? 'wk-ib-center' : has('infobox-caption') ? 'wk-ib-cap' : has('infobox-label') ? 'wk-ib-label' : '';
    else if (has('infobox-caption')) w = 'wk-ib-cap';
    if (w) el.setAttribute('data-wk', w);
  });
  // разделы со сносками, литературой и ссылками
  [...root.querySelectorAll('h2, h3')].forEach(h => {
    if (!h.isConnected || !DROP_HEAD.test(h.textContent.trim())) return;
    const lvl = +h.tagName[1];
    const start = h.closest('.mw-heading') || h;
    let n = start.nextElementSibling;
    while (n) {
      const hh = /^H[234]$/.test(n.tagName) ? n : [...n.children].find(c => /^H[234]$/.test(c.tagName));
      if ((n.classList.contains('mw-heading') || /^H[234]$/.test(n.tagName)) && hh && +hh.tagName[1] <= lvl) break;
      const nx = n.nextElementSibling; n.remove(); n = nx;
    }
    start.remove();
  });
  root.querySelectorAll('.mw-heading').forEach(unwrap);
  root.querySelectorAll('h5,h6').forEach(h => { const n = doc.createElement('h4'); n.append(...h.childNodes); h.replaceWith(n); });
  // ссылки
  root.querySelectorAll('a').forEach(a => {
    let h = a.getAttribute('href') || '';
    if (/redlink=1|action=edit/.test(h) || a.classList.contains('new')) { unwrap(a); return; }
    if (h.startsWith('/wiki/')) h = `https://${lang}.wikipedia.org` + h;
    else if (h.startsWith('./')) h = `https://${lang}.wikipedia.org/wiki/` + h.slice(2);
    else if (h.startsWith('//')) h = 'https:' + h;
    if (/^https:\/\/[a-z-]+\.wikipedia\.org\/wiki\/(File|Файл):/i.test(h) && a.querySelector('img')) { unwrap(a); return; }
    if (!/^(https?:\/\/|#)/.test(h)) { unwrap(a); return; }
    for (const at of [...a.attributes]) a.removeAttribute(at.name);
    a.setAttribute('href', h);
  });
  // картинки
  root.querySelectorAll('img').forEach(img => {
    let s = img.getAttribute('src') || '';
    if (s.startsWith('//')) s = 'https:' + s;
    if (!/^https:\/\//.test(s)) { img.remove(); return; }
    const w = img.getAttribute('width'), alt = img.getAttribute('alt') || '';
    for (const at of [...img.attributes]) img.removeAttribute(at.name);
    img.setAttribute('src', s); if (/^\d{2,4}$/.test(w || '')) img.setAttribute('width', w); if (alt) img.setAttribute('alt', alt);
  });
  root.querySelectorAll('figure').forEach(f => { const t = f.getAttribute('typeof') || ''; for (const at of [...f.attributes]) f.removeAttribute(at.name);
    f.setAttribute('class', /Thumb|Frame/.test(t) ? 'wk-fig wk-thumb wk-right' : 'wk-fig wk-plain'); });
  // таблицы: wikitable → wk-table (с прокруткой), служебные → wk-grid (без рамок)
  root.querySelectorAll('table').forEach(t => {
    const w = t.getAttribute('data-wk') || 'wk-grid'; t.setAttribute('data-wk', w);
    if (w === 'wk-table' && !t.parentElement.closest('table')) { const d = doc.createElement('div'); d.setAttribute('class', 'wk-scroll'); t.replaceWith(d); d.append(t); }
  });
  // лишние атрибуты; цвета оставляем
  root.querySelectorAll('*').forEach(el => {
    const tag = el.tagName;
    const wk = el.getAttribute('data-wk');
    for (const at of [...el.attributes]) {
      const n = at.name;
      if (tag === 'A' && n === 'href') continue;
      if (tag === 'IMG' && /^(src|width|alt)$/.test(n)) continue;
      if ((tag === 'TD' || tag === 'TH') && /^(colspan|rowspan)$/.test(n) && /^\d{1,2}$/.test(at.value)) continue;
      if (n === 'class' && /^wk-/.test(at.value)) continue;
      if (n === 'style' && /^(TD|TH|TR|SPAN|DIV)$/.test(tag)) {
        let st = cleanStyle(at.value);
        const bg = (st.match(/background-color:([^;]+)/) || [])[1];
        if (bg && !/(^|;)color:/.test(st) && el.textContent.trim() && light(bg)) st += ';color:#202122';
        if (st) { el.setAttribute('style', st); continue; }
      }
      el.removeAttribute(n);
    }
    if (wk) el.setAttribute('class', wk);
  });
  root.querySelectorAll('span:not([style]):not([class])').forEach(unwrap);
  root.querySelectorAll('div:not([class]):not([style])').forEach(unwrap);
  root.querySelectorAll('p').forEach(p => { if (!p.textContent.trim() && !p.querySelector('img')) p.remove(); });
  return root.innerHTML.replace(/<!--[\s\S]*?-->/g, '').replace(/\n\s*\n+/g, '\n').replace(/[ \t]{2,}/g, ' ').trim();
}

const enc = t => t.replace(/ /g, '_').replace(/[%?#"<>\s]/g, c => encodeURIComponent(c));
async function canon(lang, titles) {
  const map = {}; const uniq = [...new Set(titles)];
  for (let i = 0; i < uniq.length; i += 50) {
    const c = uniq.slice(i, i + 50);
    const j = await api(lang, { action: 'query', titles: c.join('|'), redirects: 1 }).catch(() => null);
    if (!j || !j.query) continue;
    const norm = {}; (j.query.normalized || []).forEach(n => norm[n.from] = n.to);
    const red = {}; (j.query.redirects || []).forEach(r => red[r.from] = r.to);
    c.forEach(t => { let x = norm[t] || t; x = red[x] || x; if (x !== t) map[t] = x; });
  }
  return map;
}
// ссылки ведём на настоящие названия статей (без перенаправлений), адреса в юникоде — так статьи короче
async function fixLinks(html, lang) {
  const r = frag(html);
  const re = new RegExp('^(https://' + lang + '\\.wikipedia\\.org/wiki/)([^#?]+)(#.*)?$');
  const as = [...r.querySelectorAll('a[href]')].map(a => [a, a.getAttribute('href').match(re)]).filter(x => x[1]);
  const ts = as.map(([, m]) => { try { return decodeURIComponent(m[2]).replace(/_/g, ' '); } catch (e) { return null; } });
  const map = await canon(lang, ts.filter(t => t && !/^[^ :]+:/.test(t)));
  as.forEach(([a, m], i) => {
    const t = ts[i]; if (!t) return;
    let h = m[3] || ''; try { h = h ? '#' + enc(decodeURIComponent(h.slice(1))) : ''; } catch (e) {}
    a.setAttribute('href', m[1] + enc(map[t] || t) + h);
  });
  return r.innerHTML;
}
// Статья не влезает в 300 000 знаков: убираем картинки, потом самые большие таблицы (со ссылкой на оригинал)
function shrink(html, lang, title) {
  let r = frag(html);
  r.querySelectorAll('figure').forEach(f => f.remove());
  const url = `https://${lang}.wikipedia.org/wiki/` + encodeURIComponent(title.replace(/ /g, '_'));
  const note = { en: 'Large table omitted — see the original article', ru: 'Большая таблица не перенесена — см. оригинал статьи', uk: 'Велику таблицю не перенесено — див. оригінал статті' }[lang];
  const tabs = [...r.querySelectorAll('.wk-scroll')].sort((a, b) => b.outerHTML.length - a.outerHTML.length);
  for (const t of tabs) {
    if (r.innerHTML.length <= 295000) break;
    const p = r.ownerDocument.createElement('p'); p.innerHTML = `<i>${note}: <a href="${url}">${escHtml(title)}</a>.</i>`;
    t.replaceWith(p);
  }
  return r.innerHTML;
}
const plainLen = html => frag(html).textContent.length;
const footer = (lang, p) => {
  const url = `https://${lang}.wikipedia.org/wiki/` + encodeURIComponent(p.title.replace(/ /g, '_'));
  return `<p class="wk-src">Источник: Википедия (${SRCWORD[lang]} версия), статья «<a href="${url}">${escHtml(p.title)}</a>» (<a href="https://${lang}.wikipedia.org/w/index.php?oldid=${p.revid}">версия, с которой сделан перенос</a>). Текст доступен по <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.ru">лицензии CC BY-SA 4.0</a>. При переносе убраны сноски, список источников и навигационные шаблоны.</p>`;
};
const langsLine = (cur, ids) => { const o = Object.entries(ids).filter(([l]) => l !== cur); return o.length ? `<p class="wk-langs">Другие языки: ${o.map(([l, id]) => `<a href="/wiki/?a=${id}">${LANGN[l]}</a>`).join(' · ')}</p>` : ''; };
// Исправления текста после переноса: «язык:английское название» → [[было, стало]]
const FIX = { 'ru:1792 United States presidential election': [['Зелёным цветом', 'Бежевым цветом'], ['зелёным цветом', 'бежевым цветом']] };


// Метки для поиска: тема, страна (раздел), тип, год и видимые категории русской/украинской статьи
let SECT = null;
async function sectionTitles() { if (!SECT) { SECT = {}; (await selectAll('wiki_sections?select=id,title,parent_id')).forEach(r => SECT[r.id] = r); } return SECT; }
async function tagsFor(g, P) {
  const S = await sectionTitles();
  const T = [];
  const add = t => { t = String(t || '').replace(/[_,;]/g, ' ').replace(/\s+/g, ' ').trim(); if (t && t.length <= 80 && !T.some(x => x.toLowerCase() === t.toLowerCase())) T.push(t); };
  // путь разделов: «Выборы», «США»
  const chain = []; for (let id = g.sec, k = 0; id && S[id] && k < 10; id = S[id].parent_id, k++) chain.unshift(S[id].title);
  chain.filter(t => t !== 'Из Википедии').forEach(add);
  if (g.tag) add(g.tag);
  const en = g.en || '';
  if (/referendum/i.test(en)) add('Референдум');
  else if (/European Parliament/i.test(en)) add('Выборы в Европейский парламент');
  else if (/presidential/i.test(en)) add('Президентские выборы');
  else if (/parliamentary|legislative|general election|federal election|Supreme Soviet/i.test(en)) add('Парламентские выборы');
  else if (/local|municipal|mayoral|gubernatorial|regional/i.test(en)) add('Местные выборы');
  if (/revolution/i.test(en)) add('Революция');
  if (/coup/i.test(en)) add('Переворот');
  if (/protest/i.test(en)) add('Протесты');
  const y = en.match(/\b(1[6-9]\d\d|20\d\d)\b/g); if (y) y.forEach(add);
  for (const l of ['ru', 'uk']) if (P[l]) (P[l].categories || []).filter(c => !c.hidden).slice(0, 10).forEach(c => add(c.category));
  return T.slice(0, 20);
}
const tagsLine = T => T.length ? `<p class="wk-tags">Метки: ${T.map(escHtml).join(', ')}</p>` : '';

// g = { sec, en } (+ ua: украинская версия, если она полнее русской)
async function importGroup(g) {
  const out = { key: g.en, saved: [], missing: [], errors: [] };
  const p0 = await parse('en', g.en);
  const ll = {}; (p0.langlinks || []).forEach(l => ll[l.lang] = l.title);
  const P = { en: p0 };
  for (const l of ['ru', 'uk']) {
    if (l === 'uk' && !g.ua) continue;
    if (!ll[l]) { if (l !== 'uk') out.missing.push(l); continue; }
    try { P[l] = await parse(l, ll[l]); } catch (e) { out.errors.push(l + ': ' + e.message); }
  }
  const H = {}; for (const l in P) H[l] = convert(P[l].text, l);
  if (H.uk && H.ru && plainLen(H.uk) <= plainLen(H.ru) * 1.1) { delete H.uk; delete P.uk; }
  const ids = {}; for (const l in P) ids[l] = `wp-${l}-${P[l].pageid}`;
  const tags = tagsLine(await tagsFor(g, P).catch(() => []));
  for (const l in P) {
    try {
      let html = langsLine(l, ids) + await fixLinks(H[l], l) + tags + footer(l, P[l]);
      (FIX[l + ':' + g.en] || []).forEach(([a, b]) => { html = html.split(a).join(b); });
      if (html.length > 295000) html = shrink(html, l, P[l].title);
      if (html.length > 300000) { out.errors.push(l + ': слишком длинная (' + html.length + ')'); continue; }
      await rpc('wp_save', { p_token: TOKEN, p_id: ids[l], p_title: P[l].title, p_sections: [g.sec], p_infobox: null, p_content: html }, WPT);
      out.saved.push(ids[l]);
    } catch (e) { out.errors.push(l + ': ' + e.message); }
  }
  return out;
}

// ===================== Списки =====================
const C = [
 ['rossiya','Россия',['{y} Russian presidential election','{y} Russian legislative election']],
 ['belarus','Беларусь',['{y} Belarusian presidential election','{y} Belarusian parliamentary election']],
 ['germaniya','Германия',['{y} German federal election']],
 ['franciya','Франция',['{y} French presidential election','{y} French legislative election']],
 ['velikobritaniya','Великобритания',['{y} United Kingdom general election']],
 ['polsha','Польша',['{y} Polish presidential election','{y} Polish parliamentary election']],
 ['italiya','Италия',['{y} Italian general election']],
 ['ispaniya','Испания',['{y} Spanish general election']],
 ['moldova','Молдавия',['{y} Moldovan presidential election','{y} Moldovan parliamentary election']],
 ['gruziya','Грузия',['{y} Georgian presidential election','{y} Georgian parliamentary election']],
 ['vengriya','Венгрия',['{y} Hungarian parliamentary election']],
 ['rumyniya','Румыния',['{y} Romanian presidential election','{y} Romanian legislative election']],
 ['niderlandy','Нидерланды',['{y} Dutch general election']],
 ['chehiya','Чехия',['{y} Czech presidential election','{y} Czech parliamentary election']],
 ['slovakiya','Словакия',['{y} Slovak presidential election','{y} Slovak parliamentary election']],
 ['avstriya','Австрия',['{y} Austrian presidential election','{y} Austrian legislative election']],
 ['shveciya','Швеция',['{y} Swedish general election']],
 ['finlyandiya','Финляндия',['{y} Finnish presidential election','{y} Finnish parliamentary election']],
 ['norvegiya','Норвегия',['{y} Norwegian parliamentary election']],
 ['daniya','Дания',['{y} Danish general election']],
 ['belgiya','Бельгия',['{y} Belgian federal election']],
 ['portugaliya','Португалия',['{y} Portuguese presidential election','{y} Portuguese legislative election']],
 ['greciya','Греция',['{y} Greek legislative election']],
 ['irlandiya','Ирландия',['{y} Irish general election']],
 ['shveycariya','Швейцария',['{y} Swiss federal election']],
 ['bolgariya','Болгария',['{y} Bulgarian presidential election','{y} Bulgarian parliamentary election']],
 ['serbiya','Сербия',['{y} Serbian presidential election','{y} Serbian parliamentary election']],
 ['horvatiya','Хорватия',['{y} Croatian presidential election','{y} Croatian parliamentary election']],
 ['litva','Литва',['{y} Lithuanian presidential election','{y} Lithuanian parliamentary election']],
 ['latviya','Латвия',['{y} Latvian parliamentary election']],
 ['estoniya','Эстония',['{y} Estonian parliamentary election']],
 ['turciya','Турция',['{y} Turkish presidential election','{y} Turkish parliamentary election','{y} Turkish general election']],
 ['armeniya','Армения',['{y} Armenian presidential election','{y} Armenian parliamentary election']],
 ['azerbaydzhan','Азербайджан',['{y} Azerbaijani presidential election']],
 ['kazahstan','Казахстан',['{y} Kazakh presidential election']],
 ['izrail','Израиль',['{y} Israeli legislative election']],
 ['kanada','Канада',['{y} Canadian federal election']],
 ['meksika','Мексика',['{y} Mexican general election']],
 ['braziliya','Бразилия',['{y} Brazilian general election']],
 ['argentina','Аргентина',['{y} Argentine general election']],
 ['venesuela','Венесуэла',['{y} Venezuelan presidential election']],
 ['indiya','Индия',['{y} Indian general election']],
 ['yaponiya','Япония',['{y} Japanese general election']],
 ['yuzhnaya-koreya','Южная Корея',['{y} South Korean presidential election']],
 ['tayvan','Тайвань',['{y} Taiwanese presidential election']],
 ['indoneziya','Индонезия',['{y} Indonesian presidential election']],
 ['iran','Иран',['{y} Iranian presidential election']],
 ['avstraliya','Австралия',['{y} Australian federal election']],
 ['yuar','ЮАР',['{y} South African general election']]
];
async function listFor(from, to) {
  const cand = [];
  for (const [id, , pats] of C) for (const p of pats) for (let y = to; y >= from; y--) cand.push({ sec: 'wp-vybory-' + id, en: p.replace('{y}', y) });
  const ok = new Set();
  for (let i = 0; i < cand.length; i += 50) {
    const j = await api('en', { action: 'query', titles: cand.slice(i, i + 50).map(c => c.en).join('|') });
    (j.query.pages || []).forEach(pg => { if (!pg.missing && !pg.invalid) ok.add(pg.title); });
  }
  return cand.filter(c => ok.has(c.en));
}
function step2() {
  const G = [], U = 'wp-vybory-ukraina';
  ['1991 Ukrainian presidential election', '1994 Ukrainian presidential election', '1999 Ukrainian presidential election', '1990 Ukrainian Supreme Soviet election',
   '1994 Ukrainian parliamentary election', '1998 Ukrainian parliamentary election', '1991 Ukrainian independence referendum', '2000 Ukrainian constitutional referendum']
    .forEach(t => G.push({ sec: U, en: t, ua: 1 }));
  [1999, 1994, 1989, 1984, 1979].forEach(y => G.push({ sec: 'wp-vybory-evroparlament', en: y + ' European Parliament election' }));
  for (let y = 1996; y >= 1792; y -= 4) G.push({ sec: 'wp-vybory-ssha', en: y + ' United States presidential election' });
  G.push({ sec: 'wp-vybory-ssha', en: '1788–89 United States presidential election' });
  return G;
}
async function redoList() {
  const rows = (await selectAllWp('wiki_articles?select=id,title,sections,created_at&id=like.wp-en-*&order=created_at.asc'))
    .filter(r => /^wp-vybory-/.test((r.sections || [])[0] || '')).sort((a, b) => a.created_at < b.created_at ? -1 : 1);
  return rows.map(r => ({ sec: r.sections[0], en: r.title, ua: r.sections[0] === 'wp-vybory-ukraina' ? 1 : 0, force: 1 }));
}
async function ensureSections() {
  const have = new Set((await selectAll('wiki_sections?select=id')).map(s => s.id));
  for (const [id, title] of C) if (!have.has('wp-vybory-' + id))
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: 'wp-vybory-' + id, p_parent: 'wp-vybory', p_title: title, p_description: '', p_sort: 5, p_create: true, p_kind: 'articles' });
}
function extraList(s) {
  return String(s || '').split(/[\n;]+/).map(x => x.trim()).filter(Boolean).map(x => {
    const [sec, ...t] = x.split('|'); return { sec: sec.trim(), en: t.join('|').trim(), ua: sec.trim() === 'wp-vybory-ukraina' ? 1 : 0, force: 1 };
  }).filter(g => /^[a-z0-9_-]{1,80}$/.test(g.sec) && g.en);
}


// ===================== Все страны мира: обзор «Elections in …» и последние общенациональные выборы =====================
const WORLD = 'United States|США;Russia|Россия;China|Китай;India|Индия;United Kingdom|Великобритания;France|Франция;Germany|Германия;Japan|Япония;Brazil|Бразилия;Ukraine|Украина;Canada|Канада;Australia|Австралия;Italy|Италия;Spain|Испания;Turkey|Турция;Iran|Иран;Israel|Израиль;Mexico|Мексика;Indonesia|Индонезия;South Korea|Южная Корея;Poland|Польша;Belarus|Беларусь;Kazakhstan|Казахстан;South Africa|ЮАР;Egypt|Египет;Saudi Arabia|Саудовская Аравия;Pakistan|Пакистан;Argentina|Аргентина;Nigeria|Нигерия;Netherlands|Нидерланды;Sweden|Швеция;Norway|Норвегия;Finland|Финляндия;Denmark|Дания;Switzerland|Швейцария;Austria|Австрия;Belgium|Бельгия;Portugal|Португалия;Greece|Греция;Ireland|Ирландия;Czech Republic|Чехия;Slovakia|Словакия;Hungary|Венгрия;Romania|Румыния;Bulgaria|Болгария;Serbia|Сербия;Croatia|Хорватия;Slovenia|Словения;Bosnia and Herzegovina|Босния и Герцеговина;Montenegro|Черногория;North Macedonia|Северная Македония;Albania|Албания;Kosovo|Косово;Moldova|Молдавия;Georgia (country)|Грузия;Armenia|Армения;Azerbaijan|Азербайджан;Lithuania|Литва;Latvia|Латвия;Estonia|Эстония;Iceland|Исландия;Luxembourg|Люксембург;Malta|Мальта;Cyprus|Кипр;Monaco|Монако;Liechtenstein|Лихтенштейн;Andorra|Андорра;San Marino|Сан-Марино;Uzbekistan|Узбекистан;Kyrgyzstan|Киргизия;Tajikistan|Таджикистан;Turkmenistan|Туркмения;Mongolia|Монголия;Taiwan|Тайвань;North Korea|КНДР;Vietnam|Вьетнам;Thailand|Таиланд;Philippines|Филиппины;Malaysia|Малайзия;Singapore|Сингапур;Myanmar|Мьянма;Cambodia|Камбоджа;Laos|Лаос;Bangladesh|Бангладеш;Sri Lanka|Шри-Ланка;Nepal|Непал;Bhutan|Бутан;Maldives|Мальдивы;Afghanistan|Афганистан;Iraq|Ирак;Syria|Сирия;Lebanon|Ливан;Jordan|Иордания;Palestine|Палестина;Kuwait|Кувейт;Bahrain|Бахрейн;Qatar|Катар;United Arab Emirates|ОАЭ;Oman|Оман;Yemen|Йемен;Timor-Leste|Восточный Тимор;Brunei|Бруней;New Zealand|Новая Зеландия;Papua New Guinea|Папуа — Новая Гвинея;Fiji|Фиджи;Samoa|Самоа;Tonga|Тонга;Vanuatu|Вануату;Solomon Islands|Соломоновы Острова;Kiribati|Кирибати;Tuvalu|Тувалу;Nauru|Науру;Palau|Палау;Marshall Islands|Маршалловы Острова;Federated States of Micronesia|Микронезия;Chile|Чили;Colombia|Колумбия;Peru|Перу;Venezuela|Венесуэла;Ecuador|Эквадор;Bolivia|Боливия;Paraguay|Парагвай;Uruguay|Уругвай;Guyana|Гайана;Suriname|Суринам;Cuba|Куба;Haiti|Гаити;Dominican Republic|Доминиканская Республика;Jamaica|Ямайка;Trinidad and Tobago|Тринидад и Тобаго;Bahamas|Багамы;Barbados|Барбадос;Grenada|Гренада;Saint Lucia|Сент-Люсия;Saint Vincent and the Grenadines|Сент-Винсент и Гренадины;Antigua and Barbuda|Антигуа и Барбуда;Dominica|Доминика;Saint Kitts and Nevis|Сент-Китс и Невис;Belize|Белиз;Guatemala|Гватемала;Honduras|Гондурас;El Salvador|Сальвадор;Nicaragua|Никарагуа;Costa Rica|Коста-Рика;Panama|Панама;Ethiopia|Эфиопия;Kenya|Кения;Tanzania|Танзания;Uganda|Уганда;Rwanda|Руанда;Burundi|Бурунди;Democratic Republic of the Congo|ДР Конго;Republic of the Congo|Республика Конго;Angola|Ангола;Zambia|Замбия;Zimbabwe|Зимбабве;Mozambique|Мозамбик;Malawi|Малави;Botswana|Ботсвана;Namibia|Намибия;Lesotho|Лесото;Eswatini|Эсватини;Madagascar|Мадагаскар;Mauritius|Маврикий;Seychelles|Сейшельские Острова;Comoros|Коморы;Morocco|Марокко;Algeria|Алжир;Tunisia|Тунис;Libya|Ливия;Sudan|Судан;South Sudan|Южный Судан;Somalia|Сомали;Djibouti|Джибути;Eritrea|Эритрея;Ghana|Гана;Ivory Coast|Кот-д’Ивуар;Senegal|Сенегал;Mali|Мали;Burkina Faso|Буркина-Фасо;Niger|Нигер;Chad|Чад;Cameroon|Камерун;Central African Republic|ЦАР;Gabon|Габон;Equatorial Guinea|Экваториальная Гвинея;São Tomé and Príncipe|Сан-Томе и Принсипи;Benin|Бенин;Togo|Того;Guinea|Гвинея;Guinea-Bissau|Гвинея-Бисау;Sierra Leone|Сьерра-Леоне;Liberia|Либерия;The Gambia|Гамбия;Cape Verde|Кабо-Верде;Mauritania|Мавритания'.split(';').map(x => x.split('|'));
const TR = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya' };
const SLUG = { 'США': 'ssha', 'Украина': 'ukraina' };
C.forEach(([id, ru]) => SLUG[ru] = id);
const slugOf = ru => SLUG[ru] || ru.toLowerCase().split('').map(ch => TR[ch] !== undefined ? TR[ch] : ch).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
// Проверяет названия (с переадресациями): вход → каноническое название, несуществующие выкидывает
async function resolve(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 50) {
    const part = titles.slice(i, i + 50);
    const j = await api('en', { action: 'query', redirects: 1, titles: part.join('|') });
    const map = {}; part.forEach(t => map[t] = t);
    (j.query.normalized || []).forEach(n => { for (const t in map) if (map[t] === n.from) map[t] = n.to; });
    (j.query.redirects || []).forEach(n => { for (const t in map) if (map[t] === n.from) map[t] = n.to; });
    const ok = new Set((j.query.pages || []).filter(pg => !pg.missing && !pg.invalid).map(pg => pg.title));
    for (const t in map) if (ok.has(map[t])) out[t] = map[t];
  }
  return out;
}
async function linksOf(title) {
  const L = []; let cont = {};
  for (let k = 0; k < 6; k++) {
    const j = await api('en', { action: 'query', prop: 'links', titles: title, plnamespace: 0, pllimit: 'max', ...cont });
    (j.query.pages || []).forEach(pg => (pg.links || []).forEach(l => L.push(l.title)));
    if (!j.continue) break; cont = j.continue;
  }
  return L;
}
async function worldList() {
  const now = new Date().getUTCFullYear();
  const cand = []; WORLD.forEach(([en]) => { cand.push('Elections in ' + en); cand.push('Elections in the ' + en); });
  const R = await resolve(cand);
  const G = [];
  for (const [en, ru] of WORLD) {
    const sec = 'wp-vybory-' + slugOf(ru);
    const ov = R['Elections in ' + en] || R['Elections in the ' + en];
    if (!ov) { console.log('Нет обзора выборов: ' + en); continue; }
    G.push({ sec, en: ov, ctitle: ru, ua: ru === 'Украина' ? 1 : 0 });
    // последние президентские и парламентские (общие) выборы из ссылок обзора
    const best = {};
    for (const t of await linksOf(ov).catch(() => [])) {
      const m = t.match(/^(\d{4}) (.+) election$/); if (!m || +m[1] > now) continue;
      if (/local|municipal|regional|state|provincial|by-|European|primar|Senate|gubernatorial|mayor|council|leadership|recall/i.test(m[2])) continue;
      const kind = /presidential/i.test(m[2]) ? 'p' : /general|parliamentary|legislative|federal|national|assembly|house/i.test(m[2]) ? 'g' : '';
      if (kind && (!best[kind] || +m[1] > best[kind].y)) best[kind] = { y: +m[1], t };
    }
    for (const k of ['p', 'g']) if (best[k]) G.push({ sec, en: best[k].t, ctitle: ru, ua: ru === 'Украина' ? 1 : 0 });
  }
  return G;
}
async function ensureWorldSections(G) {
  const S = await sectionTitles();
  for (const g of G) if (!S[g.sec]) {
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: g.sec, p_parent: 'wp-vybory', p_title: g.ctitle, p_description: '', p_sort: 5, p_create: true, p_kind: 'articles' })
      .catch(e => { if (!/существ|exist|уже есть|duplicate/i.test(e.message)) throw e; });
    S[g.sec] = { title: g.ctitle, parent_id: 'wp-vybory' };
  }
}

// ===================== Темы: механизмы выборов, идеологии, экономические системы =====================
const TOPICS = [
  ['wp-mehanizmy', 'Механизмы выборов', 1.5, [
    ['wp-mehanizmy-sistemy', 'Избирательные системы', ['Electoral system', 'First-past-the-post voting', 'Two-round system', 'Proportional representation', 'Party-list proportional representation',
      'Mixed-member proportional representation', 'Parallel voting', 'Single transferable vote', 'Instant-runoff voting', 'Approval voting', 'Borda count', 'Condorcet method', 'Single non-transferable vote', 'Block voting', 'Mixed electoral system']],
    ['wp-mehanizmy-mesta', 'Распределение мест', ["D'Hondt method", 'Sainte-Laguë method', 'Largest remainder method', 'Hare quota', 'Droop quota', 'Electoral threshold', 'Apportionment (politics)',
      'Gerrymandering', 'Malapportionment', 'United States Electoral College', 'Electoral district', 'Overhang seat']],
    ['wp-mehanizmy-procedura', 'Голосование и подсчёт', ['Secret ballot', 'Ballot', 'Postal voting', 'Electronic voting', 'Compulsory voting', 'Early voting', 'Exit poll', 'Opinion poll', 'Election monitoring',
      'Electoral fraud', 'Vote counting', 'Primary election', 'Referendum', 'Recall election', 'Snap election', 'By-election', 'Voter turnout']],
    ['wp-mehanizmy-pravo', 'Избирательное право', ['Suffrage', 'Universal suffrage', "Women's suffrage", 'Voting age', 'Disenfranchisement', 'Voter registration']],
    ['wp-mehanizmy-teoriya', 'Теория и парадоксы', ["Arrow's impossibility theorem", 'Condorcet paradox', 'Spoiler effect', "Duverger's law", 'Median voter theorem', 'Gibbard–Satterthwaite theorem',
      'Tactical voting', 'Wasted vote', 'Social choice theory', "May's theorem"]]]],
  ['wp-ideologii', 'Идеологии', 4, [
    ['wp-ideologii-levye', 'Левые', ['Marxism', 'Communism', 'Socialism', 'Democratic socialism', 'Social democracy', 'Leninism', 'Marxism–Leninism', 'Stalinism', 'Trotskyism', 'Maoism',
      'Eurocommunism', 'Anarchism', 'Anarcho-syndicalism', 'Syndicalism', 'New Left']],
    ['wp-ideologii-liberalnye', 'Либерализм и консерватизм', ['Liberalism', 'Classical liberalism', 'Social liberalism', 'Neoliberalism', 'Libertarianism', 'Conservatism', 'Liberal conservatism',
      'Traditionalist conservatism', 'Neoconservatism', 'Christian democracy', 'Monarchism', 'Centrism', 'Third Way']],
    ['wp-ideologii-nacii', 'Нации и идентичность', ['Nationalism', 'Civic nationalism', 'Ethnic nationalism', 'Patriotism', 'Russophilia', 'Anglophilia', 'Francophilia', 'Germanophilia', 'Pan-Slavism',
      'Eurasianism', 'Pan-Europeanism', 'Euroscepticism', 'Atlanticism', 'Pan-Arabism', 'Zionism', 'Separatism', 'Federalism', 'Imperialism', 'Colonialism', 'Anti-imperialism']],
    ['wp-ideologii-avtoritarnye', 'Авторитаризм и диктатура', ['Authoritarianism', 'Totalitarianism', 'Fascism', 'Nazism', 'Autocracy', 'Military dictatorship', 'Theocracy', 'Absolute monarchy', 'Personality cult']],
    ['wp-ideologii-drugie', 'Другие течения', ['Populism', 'Right-wing populism', 'Left-wing populism', 'Green politics', 'Environmentalism', 'Feminism', 'Pacifism', 'Technocracy', 'Globalism',
      'Political spectrum', 'Left–right political spectrum', 'Political compass', 'Ideology']],
    ['wp-ideologii-ponyatiya', 'Политические понятия', ['Democracy', 'Liberal democracy', 'Direct democracy', 'Representative democracy', 'Republic', 'Monarchy', 'Constitutional monarchy',
      'Parliamentary system', 'Presidential system', 'Semi-presidential republic', 'Dictatorship', 'Oligarchy', 'Plutocracy', 'Separation of powers', 'Rule of law', 'Human rights', 'Civil liberties',
      'Sovereignty', 'Nation state', 'Federation', 'Confederation', 'Unitary state', 'Political party', 'One-party state', 'Two-party system', 'Multi-party system', 'Coalition government',
      'Opposition (politics)', 'Lobbying', 'Propaganda', 'Civil society', 'Geopolitics', 'Realism (international relations)', 'Balance of power (international relations)', 'Superpower', 'Great power',
      'Communist state', 'Socialist state', 'Social class', 'Class conflict', 'Bourgeoisie', 'Proletariat', 'Dictatorship of the proletariat', 'Vanguardism', 'Revisionism (Marxism)']]]],
  ['wp-ekonomika', 'Экономические системы', 4.5, [
    ['wp-ekonomika-kapitalizm', 'Капитализм', ['Capitalism', 'History of capitalism', 'Criticism of capitalism', 'Free market', 'Laissez-faire', 'Crony capitalism', 'Welfare capitalism',
      'Finance capitalism', 'Industrial capitalism', 'Merchant capitalism', 'Late capitalism', 'Varieties of capitalism', 'Anglo-Saxon model', 'Nordic model', 'Rhine capitalism', 'Anarcho-capitalism',
      'Neoliberalism', 'Capital (economics)', 'Capital accumulation', 'Wage labour', 'Profit (economics)', 'Free trade', 'Private sector', 'Entrepreneurship', 'Joint-stock company', 'Stock exchange',
      'Corporation', 'Industrial Revolution', 'Capitalist mode of production (Marxist theory)', 'Das Kapital', 'The Wealth of Nations', 'The Protestant Ethic and the Spirit of Capitalism',
      'Capitalism, Socialism and Democracy', 'Adam Smith', 'Friedrich Hayek', 'Milton Friedman', 'Ludwig von Mises', 'Joseph Schumpeter', 'Ayn Rand', 'Creative destruction']],
    ['wp-ekonomika-sistemy', 'Системы хозяйства', ['Economic system', 'Capitalism', 'Market economy', 'Planned economy', 'Command economy', 'Mixed economy', 'Socialist economics', 'Market socialism',
      'State capitalism', 'Social market economy', 'Welfare state', 'Laissez-faire', 'Corporatism', 'Mercantilism', 'Feudalism', 'Traditional economy', 'Economy of the Soviet Union', 'New Economic Policy']],
    ['wp-ekonomika-shkoly', 'Экономические школы', ['Keynesian economics', 'Monetarism', 'Austrian school of economics', 'Chicago school of economics', 'Marxian economics', 'Classical economics',
      'Neoclassical economics', 'Supply-side economics', 'Physiocracy', 'Institutional economics', 'Behavioral economics', 'Modern monetary theory']],
    ['wp-ekonomika-ponyatiya', 'Понятия и политика', ['Inflation', 'Hyperinflation', 'Privatization', 'Nationalization', 'Free trade', 'Protectionism', 'Globalization', 'Central bank', 'Progressive tax',
      'Universal basic income', 'Shock therapy (economics)', 'Austerity', 'Great Depression', 'Stagflation', 'Gross domestic product', 'Supply and demand', 'Money', 'Market (economics)',
      'Monopoly', 'Oligopoly', 'Competition (economics)', 'Trade union', 'Labour movement', 'Means of production', 'Private property', 'Collectivization', 'Cooperative', 'Tax', 'Government debt',
      'Unemployment', 'Recession', 'Economic growth', 'Gold standard', 'Bretton Woods system', 'Surplus value', 'Labor theory of value', 'Invisible hand', 'Economic inequality', 'Five-year plans of the Soviet Union']]]]
];
async function topicsList(root) {
  const T = TOPICS.filter(([id]) => !root || id === root);
  const R = await resolve(T.flatMap(([, , , subs]) => subs.flatMap(([, , L]) => L)));
  return T.flatMap(([, , , subs]) => subs.flatMap(([sec, ctitle, L]) => L.filter(t => R[t]).map(t => ({ sec, en: R[t], ctitle }))));
}
async function ensureTopicSections(root) {
  const S = await sectionTitles();
  const mk = async (id, parent, title, sort) => {
    if (S[id]) return;
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: id, p_parent: parent, p_title: title, p_description: '', p_sort: sort, p_create: true, p_kind: 'articles' })
      .catch(e => { if (!/существ|exist|уже есть|duplicate/i.test(e.message)) throw e; });
    S[id] = { title, parent_id: parent };
  };
  for (const [id, title, sort, subs] of TOPICS) {
    if (root && id !== root) continue;
    await mk(id, 'iz-vikipedii', title, sort);
    for (const [i, [sid, stitle]] of subs.entries()) await mk(sid, id, stitle, i);
  }
}

// ===================== Перенос уже загруженных статей из основной базы во вторую =====================
async function migrate() {
  const have = new Set((await selectAll('wiki_articles?select=id&id=like.wp-*', true)).map(r => r.id));
  const ids = (await selectAll('wiki_articles?select=id&id=like.wp-*&order=id.asc')).map(r => r.id).filter(id => !have.has(id))
    .filter((id, i) => i % SHARDS === SHARD);
  console.log(`Перенести из основной базы во вторую: ${ids.length}`);
  let ok = 0; const bad = [];
  for (let i = 0; i < ids.length; i += 20) {
    const rows = await select('wiki_articles?select=id,title,infobox,content,sections,created_at&id=in.(' + ids.slice(i, i + 20).join(',') + ')');
    for (const r of rows) {
      try { await rpc('wp_save', { p_token: TOKEN, p_id: r.id, p_title: r.title, p_sections: r.sections || [], p_infobox: r.infobox, p_content: r.content, p_created_at: r.created_at }, true); ok++; }
      catch (e) { bad.push(r.id + ': ' + e.message); }
    }
    console.log(`[${Math.min(i + 20, ids.length)}/${ids.length}] перенесено ${ok}`);
  }
  const sum = `## Перенос во вторую базу (часть ${SHARD + 1} из ${SHARDS})\n\nПеренесено: ${ok}, ошибок: ${bad.length}\n\n` + bad.map(x => '- ' + x).join('\n') + '\n';
  console.log(sum);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, sum);
}

// ===================== Партии и люди: оценка объёма (ничего не сохраняет) =====================
async function wikidataInfo(titles) {
  const info = {};
  for (let i = 0; i < titles.length; i += 50) {
    const c = titles.slice(i, i + 50);
    const j = await api('en', { action: 'query', titles: c.join('|'), prop: 'pageprops|info|langlinks', ppprop: 'wikibase_item', lllang: 'ru', lllimit: 'max', redirects: 1 });
    const red = {}; (j.query.redirects || []).forEach(r => red[r.to] = r.from);
    (j.query.pages || []).forEach(pg => { if (pg.missing) return; info[pg.title] = { q: pg.pageprops && pg.pageprops.wikibase_item, len: pg.length || 0, ru: !!(pg.langlinks && pg.langlinks.length) }; });
  }
  const qs = Object.values(info).map(x => x.q).filter(Boolean);
  const kind = {};
  for (let i = 0; i < qs.length; i += 50) {
    const u = 'https://www.wikidata.org/w/api.php?format=json&action=wbgetentities&props=claims|descriptions&languages=en&ids=' + qs.slice(i, i + 50).join('|');
    let j = null; for (let k = 0; k < 5 && !j; k++) { try { const r = await fetch(u, { headers: { 'User-Agent': UA } }); if (r.ok) j = await r.json(); } catch (e) {} if (!j) await sleep(3000); }
    if (!j) continue;
    Object.values(j.entities || {}).forEach(e => {
      const p31 = ((e.claims || {}).P31 || []).map(c => c.mainsnak && c.mainsnak.datavalue && c.mainsnak.datavalue.value.id);
      const d = ((e.descriptions || {}).en || {}).value || '';
      kind[e.id] = p31.includes('Q5') ? 'person' : (p31.includes('Q7278') || /political part|electoral alliance|political coalition|party in /i.test(d)) ? 'party' : '';
    });
  }
  for (const t in info) info[t].kind = kind[info[t].q] || '';
  return info;
}
// Собирает людей и партии из инфобоксов и таблиц всех перенесённых статей о выборах
async function collectPeople() {
  const rows = await selectAllWp('wiki_articles?select=id,title,content,sections&id=like.wp-en-*&or=(title.ilike.*election*,title.ilike.*referendum*)', 100);
  const re = /^https:\/\/en\.wikipedia\.org\/wiki\/([^#?]+)/;
  const cnt = {};
  for (const r of rows) {
    const sec = (r.sections || [])[0] || '';
    if (!/^wp-vybory-/.test(sec)) continue;
    const root = frag(r.content || '');
    const seen = new Set();
    root.querySelectorAll('.wk-ibox a[href], .wk-table a[href]').forEach(a => {
      const m = (a.getAttribute('href') || '').match(re); if (!m) return;
      let t; try { t = decodeURIComponent(m[1]).replace(/_/g, ' '); } catch (e) { return; }
      if (/^[^ :]+:/.test(t) || seen.has(t)) return; seen.add(t);
      const c = cnt[t] || (cnt[t] = { n: 0, ib: 0, secs: {} }); c.n++; if (a.closest('.wk-ibox')) c.ib++;
      c.secs[sec] = (c.secs[sec] || 0) + 1;
    });
  }
  return { rows, cnt };
}
async function peopleList() {
  const { cnt } = await collectPeople();
  const info = await wikidataInfo(Object.keys(cnt));
  const S = await sectionTitles();
  const G = [];
  for (const [t, x] of Object.entries(info)) {
    if (x.kind !== 'person' && x.kind !== 'party') continue;
    if (/^Independent (politician|candidate)/i.test(t)) continue;
    const c = cnt[t] || Object.values(cnt)[0]; if (!cnt[t]) continue;
    const src = Object.entries(c.secs).sort((a, b) => b[1] - a[1])[0][0];
    const slug = src.replace(/^wp-vybory-/, '');
    const root = x.kind === 'person' ? 'wp-persony' : 'wp-partii';
    G.push({ en: t, sec: root + '-' + slug, root, ctitle: (S[src] || {}).title || slug, ua: slug === 'ukraina' ? 1 : 0, ib: c.ib, n: c.n });
  }
  G.sort((a, b) => (b.ib > 0) - (a.ib > 0) || b.n - a.n);
  return G;
}
async function ensurePeopleSections(G) {
  const S = await sectionTitles();
  const mk = async (id, parent, title, sort) => {
    if (S[id]) return;
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: id, p_parent: parent, p_title: title, p_description: '', p_sort: sort, p_create: true, p_kind: 'articles' })
      .catch(e => { if (!/существ|exist|уже есть|duplicate/i.test(e.message)) throw e; });
    S[id] = { title, parent_id: parent };
  };
  await mk('wp-partii', 'iz-vikipedii', 'Партии', 2);
  await mk('wp-persony', 'iz-vikipedii', 'Персоны', 3);
  for (const g of G) await mk(g.sec, g.root, g.ctitle, ['ukraina', 'ssha', 'evroparlament'].indexOf(g.sec.replace(/^wp-(persony|partii)-/, '')) >= 0 ? 0 : 5);
}
async function scanPeople() {
  const rows = await selectAllWp('wiki_articles?select=id,title,content&id=like.wp-en-*&or=(title.ilike.*election*,title.ilike.*referendum*)', 100);
  const re = /^https:\/\/en\.wikipedia\.org\/wiki\/([^#?]+)/;
  const cnt = {};
  for (const r of rows) {
    const root = frag(r.content || '');
    const seen = new Set();
    root.querySelectorAll('.wk-ibox a[href], .wk-table a[href]').forEach(a => {
      const m = (a.getAttribute('href') || '').match(re); if (!m) return;
      let t; try { t = decodeURIComponent(m[1]).replace(/_/g, ' '); } catch (e) { return; }
      if (/^[^ :]+:/.test(t) || seen.has(t)) return; seen.add(t);
      const ib = !!a.closest('.wk-ibox');
      const c = cnt[t] || (cnt[t] = { n: 0, ib: 0 }); c.n++; if (ib) c.ib++;
    });
  }
  const titles = Object.keys(cnt);
  console.log(`Статей-выборов: ${rows.length}, разных ссылок в инфобоксах и таблицах: ${titles.length}`);
  const info = await wikidataInfo(titles);
  const pick = (kind, ibOnly) => Object.entries(info).filter(([t, x]) => x.kind === kind && (!ibOnly || (cnt[t] && cnt[t].ib))).map(([t, x]) => ({ t, ...x, n: cnt[t] ? cnt[t].n : 0 }));
  const line = (name, L) => `${name}: ${L.length} шт., с русской версией ${L.filter(x => x.ru).length}, объём английских ~${Math.round(L.reduce((a, x) => a + x.len, 0) / 1e6)} МБ вики-текста`;
  const out = [line('Люди в инфобоксах', pick('person', true)), line('Партии в инфобоксах', pick('party', true)),
    line('Люди всего (инфобоксы+таблицы)', pick('person')), line('Партии всего', pick('party')),
    'Топ людей: ' + pick('person').sort((a, b) => b.n - a.n).slice(0, 15).map(x => x.t + ' ' + x.n).join(', '),
    'Топ партий: ' + pick('party').sort((a, b) => b.n - a.n).slice(0, 15).map(x => x.t + ' ' + x.n).join(', ')];
  const sum = '## Партии и люди: оценка\n\n' + out.map(x => '- ' + x).join('\n') + '\n';
  console.log(sum);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, sum);
}

// ===================== Крупные города: столицы всех стран и города от 1 млн жителей (Викиданные) =====================
async function citiesList() {
  // страны из WORLD → их элементы Викиданных
  const R = await resolve(WORLD.map(([en]) => en));
  const byTitle = {}; WORLD.forEach(([en, ru]) => { if (R[en]) byTitle[R[en]] = ru; });
  const titles = Object.keys(byTitle), qOf = {};
  for (let i = 0; i < titles.length; i += 50) {
    const j = await api('en', { action: 'query', titles: titles.slice(i, i + 50).join('|'), prop: 'pageprops', ppprop: 'wikibase_item' });
    (j.query.pages || []).forEach(pg => { if (pg.pageprops && pg.pageprops.wikibase_item) qOf[pg.pageprops.wikibase_item] = byTitle[pg.title]; });
  }
  const vals = Object.keys(qOf).map(x => 'wd:' + x).join(' ');
  const capRows = await sparql(`SELECT DISTINCT ?country ?article ?cap WHERE {
  hint:Query hint:optimizer "None" .
  VALUES ?country { ${vals} }
  ?country wdt:P36 ?city . BIND(1 AS ?cap)
  ?article schema:about ?city ; schema:isPartOf <https://en.wikipedia.org/> .
}`);
  const bigRows = await sparql(`SELECT DISTINCT ?country ?article ?pop WHERE {
  hint:Query hint:optimizer "None" .
  VALUES ?country { ${vals} }
  ?city wdt:P17 ?country .
  ?city wdt:P1082 ?pop . FILTER(?pop >= 1000000)
  VALUES ?type { wd:Q515 wd:Q1549591 wd:Q1637706 wd:Q200250 wd:Q174844 wd:Q5119 wd:Q1093829 wd:Q748149 wd:Q22865 }
  ?city wdt:P31 ?type .
  ?article schema:about ?city ; schema:isPartOf <https://en.wikipedia.org/> .
}`).catch(e => { console.log('Города-миллионники: ' + e.message); return []; });
  const j = { results: { bindings: capRows.concat(bigRows) } };
  const C = {};
  for (const b of j.results.bindings) {
    const ru = qOf[b.country.value.split('/').pop()]; if (!ru) continue;
    let t; try { t = decodeURIComponent(b.article.value.split('/wiki/')[1]).replace(/_/g, ' '); } catch (e) { continue; }
    const c = C[t] || (C[t] = { en: t, ru, cap: 0, pop: 0 });
    if (b.cap) { c.cap = 1; c.ru = ru; }
    if (b.pop) c.pop = Math.max(c.pop, +b.pop.value || 0);
  }
  const L = Object.values(C).sort((a, b) => b.cap - a.cap || b.pop - a.pop);
  console.log(`Городов: ${L.length}, из них столиц: ${L.filter(c => c.cap).length}`);
  return L.map(c => ({ en: c.en, sec: 'wp-goroda-' + slugOf(c.ru), root: 'wp-goroda', ctitle: c.ru, ua: c.ru === 'Украина' ? 1 : 0, tag: c.cap ? 'Столица' : 'Город-миллионник' }));
}
async function ensureCitySections(G) {
  const S = await sectionTitles();
  const mk = async (id, parent, title, sort) => {
    if (S[id]) return;
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: id, p_parent: parent, p_title: title, p_description: '', p_sort: sort, p_create: true, p_kind: 'articles' })
      .catch(e => { if (!/существ|exist|уже есть|duplicate/i.test(e.message)) throw e; });
    S[id] = { title, parent_id: parent };
  };
  await mk('wp-goroda', 'iz-vikipedii', 'Города', 3.5);
  for (const g of G) await mk(g.sec, 'wp-goroda', g.ctitle, ['ukraina', 'rossiya', 'ssha'].indexOf(g.sec.replace(/^wp-goroda-/, '')) >= 0 ? 0 : 5);
}

// ===================== Ключевые деятели и мыслители (не из выборов) =====================
const LEADERS = 'Karl Marx|Германия;Friedrich Engels|Германия;Vladimir Lenin|Россия;Joseph Stalin|Россия;Leon Trotsky|Россия;Alexander Kerensky|Россия;Nicholas II|Россия;Peter the Great|Россия;Catherine the Great|Россия;Nikita Khrushchev|Россия;Leonid Brezhnev|Россия;Mikhail Gorbachev|Россия;Boris Yeltsin|Россия;Vladimir Putin|Россия;Mao Zedong|Китай;Deng Xiaoping|Китай;Sun Yat-sen|Китай;Xi Jinping|Китай;Chiang Kai-shek|Тайвань;Adolf Hitler|Германия;Otto von Bismarck|Германия;Konrad Adenauer|Германия;Willy Brandt|Германия;Helmut Kohl|Германия;Angela Merkel|Германия;Erich Honecker|Германия;Benito Mussolini|Италия;Winston Churchill|Великобритания;Clement Attlee|Великобритания;Margaret Thatcher|Великобритания;Napoleon|Франция;Charles de Gaulle|Франция;George Washington|США;Thomas Jefferson|США;Abraham Lincoln|США;Woodrow Wilson|США;Franklin D. Roosevelt|США;John F. Kennedy|США;Ronald Reagan|США;Barack Obama|США;Donald Trump|США;Joe Biden|США;Fidel Castro|Куба;Che Guevara|Куба;Ho Chi Minh|Вьетнам;Josip Broz Tito|Сербия;Kim Il Sung|КНДР;Mahatma Gandhi|Индия;Jawaharlal Nehru|Индия;Indira Gandhi|Индия;Gamal Abdel Nasser|Египет;Mustafa Kemal Atatürk|Турция;Recep Tayyip Erdoğan|Турция;Ruhollah Khomeini|Иран;Nelson Mandela|ЮАР;Francisco Franco|Испания;Augusto Pinochet|Чили;Salvador Allende|Чили;Juan Perón|Аргентина;Józef Piłsudski|Польша;Lech Wałęsa|Польша;Symon Petliura|Украина;Nestor Makhno|Украина;Stepan Bandera|Украина;Mykhailo Hrushevsky|Украина;Volodymyr Zelenskyy|Украина;Pol Pot|Камбоджа;Enver Hoxha|Албания;Nicolae Ceaușescu|Румыния;Václav Havel|Чехия;Lee Kuan Yew|Сингапур;Golda Meir|Израиль;David Ben-Gurion|Израиль;Simón Bolívar|Венесуэла;Hugo Chávez|Венесуэла;Saddam Hussein|Ирак;Muammar Gaddafi|Ливия;Kwame Nkrumah|Гана;Patrice Lumumba|ДР Конго;Haile Selassie|Эфиопия;Jomo Kenyatta|Кения;Ferdinand Marcos|Филиппины;Sukarno|Индонезия;Hirohito|Япония;Alexander Lukashenko|Беларусь;Nursultan Nazarbayev|Казахстан'.split(';').map(x => x.split('|'));
const THINKERS = 'Plato|Aristotle|Niccolò Machiavelli|Thomas Hobbes|John Locke|Montesquieu|Jean-Jacques Rousseau|Edmund Burke|Adam Smith|David Ricardo|Thomas Malthus|Georg Wilhelm Friedrich Hegel|Alexis de Tocqueville|John Stuart Mill|Pierre-Joseph Proudhon|Mikhail Bakunin|Peter Kropotkin|Georgi Plekhanov|Karl Kautsky|Eduard Bernstein|Rosa Luxemburg|Antonio Gramsci|Max Weber|John Maynard Keynes|Ludwig von Mises|Friedrich Hayek|Milton Friedman|Karl Popper|Hannah Arendt|Ayn Rand'.split('|');
async function figuresList() {
  const S = await sectionTitles();
  // ссылки из уже перенесённых статей об идеологиях и экономике: кого чаще упоминают
  const topicSecs = Object.keys(S).filter(id => /^wp-(ideologii|ekonomika)(-|$)/.test(id));
  const rows = topicSecs.length ? await selectAllWp('wiki_articles?select=id,content&id=like.wp-en-*&sections=ov.' + encodeURIComponent('{' + topicSecs.join(',') + '}'), 100) : [];
  const re = /href="https:\/\/en\.wikipedia\.org\/wiki\/([^"#?]+)/g, cnt = {};
  for (const r of rows) {
    const seen = new Set();
    for (const m of (r.content || '').matchAll(re)) {
      let t; try { t = decodeURIComponent(m[1]).replace(/_/g, ' '); } catch (e) { continue; }
      if (/^[^ :]+:/.test(t) || seen.has(t)) continue; seen.add(t); cnt[t] = (cnt[t] || 0) + 1;
    }
  }
  const cand = Object.keys(cnt).filter(t => cnt[t] >= 2);
  const info = await wikidataInfo(cand);
  const linked = Object.keys(info).filter(t => info[t].kind === 'person').sort((a, b) => (cnt[b] || 1) - (cnt[a] || 1)).slice(0, 200);
  console.log(`Статей об идеологиях и экономике: ${rows.length}, людей в их ссылках (2+ упоминания): ${linked.length}`);
  const G = [];
  for (const [en, ru] of LEADERS) G.push({ en, sec: 'wp-persony-' + slugOf(ru), root: 'wp-persony', ctitle: ru, ua: ru === 'Украина' ? 1 : 0, tag: 'Политический деятель' });
  for (const en of THINKERS.concat(linked)) G.push({ en, sec: 'wp-persony-mysliteli', root: 'wp-persony', ctitle: 'Мыслители', ua: 0, tag: 'Мыслитель' });
  return G;
}

// ===================== Регионы первого уровня (штаты, области, земли, провинции) у крупных стран =====================
const REGION_COUNTRIES = ['США','Россия','Украина','Китай','Индия','Бразилия','Германия','Франция','Великобритания','Италия','Испания','Польша','Нидерланды','Бельгия','Швеция','Румыния','Чехия','Австрия','Португалия','Греция','Япония','Канада','Австралия','Мексика','Аргентина','Индонезия','Турция','Саудовская Аравия','ЮАР','Южная Корея','Беларусь','Казахстан'];
async function sparql(q) {
  let j = null;
  for (let k = 0; k < 4 && !j; k++) {
    try {
      const r = await fetch('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'User-Agent': UA, Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'query=' + encodeURIComponent(q) });
      if (r.ok) j = await r.json(); else console.log('Викиданные: ' + r.status);
    } catch (e) { console.log('Викиданные: ' + e.message); }
    if (!j) await sleep(10000);
  }
  if (!j) throw new Error('Викиданные не ответили');
  return j.results.bindings;
}
async function countryQs(names) {
  const want = WORLD.filter(([, ru]) => names.includes(ru));
  const R = await resolve(want.map(([en]) => en));
  const byTitle = {}; want.forEach(([en, ru]) => { if (R[en]) byTitle[R[en]] = ru; });
  const titles = Object.keys(byTitle), qOf = {};
  for (let i = 0; i < titles.length; i += 50) {
    const j = await api('en', { action: 'query', titles: titles.slice(i, i + 50).join('|'), prop: 'pageprops', ppprop: 'wikibase_item' });
    (j.query.pages || []).forEach(pg => { if (pg.pageprops && pg.pageprops.wikibase_item) qOf[pg.pageprops.wikibase_item] = byTitle[pg.title]; });
  }
  return qOf;
}
async function regionsList() {
  const qOf = await countryQs(REGION_COUNTRIES);
  const rows = await sparql(`SELECT DISTINCT ?country ?article WHERE {
  hint:Query hint:optimizer "None" .
  VALUES ?country { ${Object.keys(qOf).map(x => 'wd:' + x).join(' ')} }
  ?country wdt:P150 ?reg . FILTER NOT EXISTS { ?reg wdt:P576 [] }
  ?article schema:about ?reg ; schema:isPartOf <https://en.wikipedia.org/> .
}`);
  const G = [], seen = new Set(), per = {};
  for (const b of rows) {
    const ru = qOf[b.country.value.split('/').pop()]; if (!ru) continue;
    let t; try { t = decodeURIComponent(b.article.value.split('/wiki/')[1]).replace(/_/g, ' '); } catch (e) { continue; }
    if (seen.has(t)) continue; seen.add(t); per[ru] = (per[ru] || 0) + 1;
    G.push({ en: t, sec: 'wp-regiony-' + slugOf(ru), root: 'wp-regiony', ctitle: ru, ua: ru === 'Украина' ? 1 : 0, tag: 'Регион', order: REGION_COUNTRIES.indexOf(ru) });
  }
  G.sort((a, b) => a.order - b.order);
  console.log('Регионов: ' + G.length + ' (' + Object.entries(per).map(([k, v]) => k + ' ' + v).join(', ') + ')');
  return G;
}
async function ensureRegionSections(G) {
  const S = await sectionTitles();
  const mk = async (id, parent, title, sort) => {
    if (S[id]) return;
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: id, p_parent: parent, p_title: title, p_description: '', p_sort: sort, p_create: true, p_kind: 'articles' })
      .catch(e => { if (!/существ|exist|уже есть|duplicate/i.test(e.message)) throw e; });
    S[id] = { title, parent_id: parent };
  };
  await mk('wp-regiony', 'iz-vikipedii', 'Регионы', 3.6);
  for (const g of G) await mk(g.sec, 'wp-regiony', g.ctitle, ['ukraina', 'rossiya', 'ssha'].indexOf(g.sec.replace(/^wp-regiony-/, '')) >= 0 ? 0 : 5);
}

// ===================== Шире по теме: государства, история стран, войны, революции, договоры и т.п. =====================
// [раздел, название, класс Викиданных, порог числа языковых версий (важность), метка]
const WIDE = [
  ['wp-istoriya-voiny', 'Войны', 'Q198', 35, 'Война'],
  ['wp-istoriya-revolyucii', 'Революции', 'Q10931', 25, 'Революция'],
  ['wp-istoriya-perevoroty', 'Перевороты', 'Q45382', 15, 'Переворот'],
  ['wp-istoriya-gosudarstva', 'Исторические государства', 'Q3024240', 60, 'Историческое государство'],
  ['wp-istoriya-gosudarstva', 'Исторические государства', 'Q48349', 40, 'Империя'],
  ['wp-organizacii', 'Международные организации', 'Q484652', 60, 'Международная организация'],
  ['wp-istoriya-dogovory', 'Договоры', 'Q131569', 30, 'Договор'],
  ['wp-istoriya-srazheniya', 'Сражения', 'Q178561', 60, 'Сражение'],
  ['wp-gosudarstva-konstitucii', 'Конституции', 'Q7755', 30, 'Конституция'],
  ['wp-ideologii-esche', 'Ещё идеологии и течения', 'Q12909644', 25, 'Идеология'],
  ['wp-ideologii-formy', 'Формы правления', 'Q1307214', 25, 'Форма правления'],
  ['wp-vybory-referendumy', 'Референдумы', 'Q43109', 15, 'Референдум'],
  ['wp-partii-krupnye', 'Крупнейшие партии мира', 'Q7278', 45, 'Партия'],
  ['wp-gosudarstva-parlamenty', 'Парламенты', 'Q11204', 30, 'Парламент'],
  ['wp-istoriya-grazhdanskie', 'Гражданские войны', 'Q8465', 20, 'Гражданская война'],
  ['wp-istoriya-vosstaniya', 'Восстания', 'Q124734', 25, 'Восстание'],
  ['wp-istoriya-protesty', 'Протесты', 'Q273120', 25, 'Протест'],
  ['wp-istoriya-ubiystva', 'Политические убийства', 'Q3882219', 25, 'Политическое убийство'],
  ['wp-istoriya-genocidy', 'Геноциды', 'Q41397', 25, 'Геноцид'],
  ['wp-istoriya-dinastii', 'Династии', 'Q164950', 30, 'Династия'],
  ['wp-organizacii', 'Международные организации', 'Q1127126', 20, 'Военный союз'],
  ['wp-ekonomika-krizisy', 'Экономические кризисы', 'Q290178', 20, 'Экономический кризис'],
  ['wp-ekonomika-valyuty', 'Валюты', 'Q8142', 50, 'Валюта']
];
async function wideList() {
  const G = [];
  // сами государства и их история
  const R = await resolve(WORLD.flatMap(([en]) => [en, 'History of ' + en, 'History of the ' + en]));
  for (const [en, ru] of WORLD) if (R[en]) G.push({ en: R[en], sec: 'wp-gosudarstva-strany', ctitle: 'Страны', root: 'wp-gosudarstva', tag: 'Государство', ua: ru === 'Украина' ? 1 : 0 });
  for (const [en, ru] of WORLD) { const h = R['History of ' + en] || R['History of the ' + en]; if (h) G.push({ en: h, sec: 'wp-istoriya-stran', ctitle: 'История стран', root: 'wp-istoriya', tag: 'История', ua: ru === 'Украина' ? 1 : 0 }); }
  for (const [sec, title, cls, min, tag] of WIDE) {
    const rows = await sparql(`SELECT DISTINCT ?article ?n WHERE {
  hint:Query hint:optimizer "None" .
  ?item wdt:P31 wd:${cls} . ?item wikibase:sitelinks ?n . FILTER(?n >= ${min})
  ?article schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> .
} ORDER BY DESC(?n) LIMIT 700`).catch(e => { console.log(title + ': ' + e.message); return []; });
    let n = 0;
    for (const b of rows) {
      let t; try { t = decodeURIComponent(b.article.value.split('/wiki/')[1]).replace(/_/g, ' '); } catch (e) { continue; }
      G.push({ en: t, sec, ctitle: title, root: sec === 'wp-organizacii' ? 'iz-vikipedii' : sec.split('-').slice(0, 2).join('-'), tag, ua: 0 }); n++;
    }
    console.log(`${title} (${tag}): ${n}`);
  }
  return G;
}
async function ensureWideSections(G) {
  const S = await sectionTitles();
  const mk = async (id, parent, title, sort) => {
    if (S[id]) return;
    await rpc('wiki_section_save', { p_token: TOKEN, p_id: id, p_parent: parent, p_title: title, p_description: '', p_sort: sort, p_create: true, p_kind: 'articles' })
      .catch(e => { if (!/существ|exist|уже есть|duplicate/i.test(e.message)) throw e; });
    S[id] = { title, parent_id: parent };
  };
  await mk('wp-gosudarstva', 'iz-vikipedii', 'Государства', 3.4);
  await mk('wp-istoriya', 'iz-vikipedii', 'История', 3.7);
  const done = new Set();
  for (const g of G) if (!done.has(g.sec)) { done.add(g.sec); await mk(g.sec, g.root, g.ctitle, 5); }
}

// ===================== Запуск =====================
// Несколько параллельных частей (matrix в GitHub Actions): часть SHARD из SHARDS берёт каждую SHARDS-ю статью очереди
const SHARDS = Math.max(1, +process.env.SHARDS || 1), SHARD = Math.min(SHARDS - 1, +process.env.SHARD || 0);
async function main() {
  const job = process.argv[2] || 'all';
  if (job === 'scan') return SHARD === 0 ? scanPeople() : undefined;
  const limit = +((process.argv[3] || '').match(/^\s*(\d+)\s*$/) || [])[1] || 0;
  const user = process.env.WIKI_BOT_USER, pass = process.env.WIKI_BOT_PASSWORD;
  if (!user || !pass) throw new Error('Нет секретов WIKI_BOT_USER и WIKI_BOT_PASSWORD');
  const login = await rpc('wiki_login', { p_username: user, p_password: pass });
  if (!login || !login.token) throw new Error('Не удалось войти: ' + JSON.stringify(login));
  TOKEN = login.token;
  // check3: проверить, что третья база отвечает и принимает запись бота
  if (job === 'check3') {
    if (SHARD !== 0) return;
    console.log('Третья база: статей ' + await rpc('wp_total', {}, 3) + ', размер ' + Math.round(+await rpc('wp_size', {}, 3) / 1048576) + ' МБ');
    await rpc('wp_save', { p_token: TOKEN, p_id: 'wp-xx-0', p_title: 'Проверка', p_sections: ['test'], p_infobox: null, p_content: '<p>test</p>' }, 3);
    console.log('Запись: ' + JSON.stringify(await select('wiki_articles?select=id,title&id=eq.wp-xx-0', 3)));
    await rpc('wp_delete', { p_token: TOKEN, p_id: 'wp-xx-0' }, 3);
    console.log('Удаление: ' + JSON.stringify(await select('wiki_articles?select=id&id=eq.wp-xx-0', 3)) + ' — третья база работает');
    return;
  }
  try {
    // all: сначала копируем уже перенесённое из основной базы во вторую, потом новое
    if (job === 'migrate' || job === 'all') await migrate();
    if (job === 'migrate') return;
    let G = [];
    if (job === 'redo') G.push(...await redoList());
    if (job === 'all' || job === 'step2') G.push(...step2());
    if (job === 'all' || job === 'countries') { await ensureSections().catch(e => console.log('Разделы: ' + e.message)); G.push(...await listFor(2000, new Date().getUTCFullYear())); }
    if (job === 'all' || job === 'world') { const W = await worldList(); await ensureWorldSections(W); G.push(...W); }
    if (job === 'all' || job === 'topics') { await ensureTopicSections(); G.push(...await topicsList()); }
    if (job === 'all' || job === 'people') {
      const P = await peopleList(); console.log(`Людей и партий найдено: ${P.length}, из инфобоксов: ${P.filter(g => g.ib).length}`);
      await ensurePeopleSections(P).catch(e => console.log('Разделы: ' + e.message)); G.push(...(job === 'all' ? P.slice(0, limit || 1500) : P)); }
    if (job === 'figures') { const L = await figuresList(); await ensurePeopleSections(L).catch(e => console.log('Разделы: ' + e.message)); G.push(...L); }
    if (job === 'cities' || job === 'cities+regions' || job === 'hourly') { const L = await citiesList(); await ensureCitySections(L); G.push(...L); }
    if (job === 'regions' || job === 'cities+regions' || job === 'hourly') { const L = await regionsList(); await ensureRegionSections(L); G.push(...L); }
    // раз в час: после городов и регионов — оставшиеся люди и партии из статей о выборах
    if (job === 'hourly') { const P = await peopleList(); await ensurePeopleSections(P).catch(e => console.log('Разделы: ' + e.message)); G.push(...P); }
    // more: сначала всё про капитализм (просьба Степана), потом остальные темы
    if (job === 'more') { await ensureTopicSections(); const T = await topicsList(); const k = g => g.sec === 'wp-ekonomika-kapitalizm' ? 0 : 1; G.push(...T.sort((a, b) => k(a) - k(b))); }
    if (job === 'wide' || job === 'hourly' || job === 'more') { const L = await wideList(); await ensureWideSections(L); G.push(...L); }
    if (job === 'extra') G.push(...extraList(process.argv[3]));
    const seen = new Set(); G = G.filter(g => !seen.has(g.en) && seen.add(g.en));
    const have = new Set((await selectAllWp('wiki_articles?select=id,title&id=like.wp-en-*')).map(r => r.title));
    if (limit && job !== 'all') G = G.filter(g => g.force || !have.has(g.en)).slice(0, limit);
    G = G.filter((g, i) => i % SHARDS === SHARD);
    console.log(`Статей в очереди (часть ${SHARD + 1} из ${SHARDS}): ${G.length}`);
    const log = []; let k = 0;
    // база на бесплатном плане 500 МБ: на 450 МБ останавливаемся
    const MAX_MB = +process.env.MAX_MB || 450; let full = false, lastCheck = 0;
    const tooBig = async () => {
      if (Date.now() - lastCheck < 60000) return full; lastCheck = Date.now();
      try {
        const b = await rpc('wp_size', {}, WPT); full = +b > MAX_MB * 1048576;
        if (full && WPT === 2) { console.log(`Вторая база дошла до ${Math.round(+b / 1048576)} МБ — пишу в третью`); WPT = 3; full = false; lastCheck = 0; }
        else if (full) console.log(`Третья база дошла до ${Math.round(+b / 1048576)} МБ — останавливаюсь`);
      } catch (e) {}
      return full;
    };
    const worker = async () => { while (k < G.length) { if (await tooBig()) break; const i = k++, g = G[i];
      if (!g.force && have.has(g.en)) { log.push({ key: g.en, skip: 1 }); continue; }
      let r; try { r = await importGroup(g); } catch (e) { r = { key: g.en, fatal: e.message }; }
      log.push(r);
      console.log(`[${i + 1}/${G.length}] ${g.en}: ${r.fatal ? 'ОШИБКА ' + r.fatal : (r.saved.join(', ') || '—') + (r.errors.length ? ' | ' + r.errors.join('; ') : '')}`);
    } };
    await Promise.all(Array.from({ length: SHARDS > 1 ? 2 : 4 }, worker));
    // что упало из-за сети — пробуем ещё раз по одной
    const retry = log.filter(r => r.fatal || (r.errors || []).some(e => /недоступна/.test(e)));
    for (const r0 of retry) {
      const g = G.find(x => x.en === r0.key); if (!g) continue;
      await sleep(5000);
      let r; try { r = await importGroup(g); } catch (e) { r = { key: g.en, fatal: e.message }; }
      log.splice(log.indexOf(r0), 1, r);
      console.log(`[повтор] ${g.en}: ${r.fatal ? 'ОШИБКА ' + r.fatal : (r.saved.join(', ') || '—') + (r.errors.length ? ' | ' + r.errors.join('; ') : '')}`);
    }
    const saved = log.reduce((n, r) => n + (r.saved ? r.saved.length : 0), 0);
    const bad = log.filter(r => r.fatal || (r.errors && r.errors.length));
    const sum = `## Перенос из Википедии (${job}, часть ${SHARD + 1} из ${SHARDS})\n\nГрупп: ${G.length}, пропущено (уже есть): ${log.filter(r => r.skip).length}, сохранено страниц: ${saved}, с ошибками: ${bad.length}\n\n` +
      bad.map(r => `- ${r.key}: ${r.fatal || r.errors.join('; ')}`).join('\n') + '\n';
    console.log(sum);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, sum);
  } finally {
    await rpc('wiki_logout', { p_token: TOKEN }).catch(() => {});
  }
}
main().catch(e => { console.error(e.message); process.exit(1); });
