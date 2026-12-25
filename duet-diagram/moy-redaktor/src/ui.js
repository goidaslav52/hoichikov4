/* ================= ИНТЕРФЕЙС ================= */
const $ = s => document.querySelector(s), NS = 'http://www.w3.org/2000/svg';
let D = cleanDoc({}), IMG = {}, urls = {}, sel = new Set(), tool = 'select', view = { x: 0, y: 0, k: 1 }, hist = [], hi = -1, drag = null, guides = [], hot = null, clip = null, editing = null, spaceDown = false, badges = true;
const last = { arrow: {}, box: {} }; // последние выбранные настройки для новых объектов
const cv = $('#cv'), scene = $('#scene'), ui = $('#ui'), stage = $('#stage'), side = $('#side'), ed = $('#ed');
const obj = id => D.objs.find(o => o.id === id), S = () => D.objs.filter(o => sel.has(o.id)), nodes = () => D.objs.filter(o => o.kind !== 'arrow');

/* ---------- Картинки ---------- */
function urlOf(id) { // на экране короткие blob-адреса, в файле и экспорте data URL
  if (urls[id]) return urls[id]; const a = IMG[id]; if (!a) return '';
  try { const [h, b] = a.data.split(/,(.*)/s), mime = h.slice(5).split(';')[0], raw = h.includes(';base64') ? Uint8Array.from(atob(b), c => c.charCodeAt(0)) : new TextEncoder().encode(decodeURIComponent(b)); return urls[id] = URL.createObjectURL(new Blob([raw], { type: mime })); } catch (e) { return a.data; }
}
const dataOf = id => IMG[id] ? IMG[id].data : '';
const readURL = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('image')); i.src = src; });
const addNodes = l => { let i = D.objs.length; while (i && D.objs[i - 1].kind === 'arrow') i--; D.objs.splice(i, 0, ...l); }; // новое ложится под стрелки
async function addImages(files, at) {
  const made = []; let bad = 0; const c = at || toWorld(stage.clientWidth / 2, stage.clientHeight / 2); while (nodes().some(n => Math.abs(n.x + n.w / 2 - c.x) < 14 && Math.abs(n.y + n.h / 2 - c.y) < 14)) { c.x += 30; c.y += 30; } let x = c.x;
  for (const f of files) {
    try {
      let data = await readURL(f); const im = await loadImg(data); let w = im.naturalWidth || 300, h = im.naturalHeight || 200; const big = Math.max(w, h);
      if (big > 4000) { const k = 4000 / big, q = document.createElement('canvas'); q.width = w = Math.round(w * k); q.height = h = Math.round(h * k); q.getContext('2d').drawImage(im, 0, 0, w, h); data = q.toDataURL(f.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', .92); }
      const id = uid(), k = Math.min(1, 240 / Math.max(w, h)); IMG[id] = { data, w, h };
      const n = clean({ ...DEF.image, id: uid(), asset: id, w: w * k, h: h * k }); n.x = x - (made.length ? 0 : n.w / 2); n.y = c.y - n.h / 2; x = n.x + n.w + 40; made.push(n);
    } catch (e) { bad++; }
  }
  if (made.length) { addNodes(made); sel = new Set(made.map(n => n.id)); setTool('select'); commit(); }
  if (bad) toast(bad === 1 && !made.length ? 'Этот файл не открылся как картинка' : `Не открылись как картинки: ${bad}`);
}

/* ---------- Отрисовка ---------- */
const els = new Map();
function morph(a, b) { // меняет только то, что отличается, чтобы картинки не мигали
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b.cloneNode(true)); return; }
  if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
  for (const t of [...a.attributes]) if (!b.hasAttribute(t.name)) a.removeAttribute(t.name);
  for (const t of b.attributes) if (a.getAttribute(t.name) !== t.value) a.setAttribute(t.name, t.value);
  const x = [...a.childNodes], y = [...b.childNodes]; y.forEach((n, i) => x[i] ? morph(x[i], n) : a.append(n.cloneNode(true))); x.slice(y.length).forEach(n => n.remove());
}
function render() {
  const seen = new Set();
  D.objs.forEach((o, i) => {
    let e = els.get(o.id); if (!e) { e = { g: document.createElementNS(NS, 'g'), s: '' }; e.g.dataset.id = o.id; els.set(o.id, e); }
    seen.add(o.id); let s;
    if (o.kind === 'arrow') { const { P } = route(o, D), L = labelSVG(o, P, D), M = markSVG(o, P); s = bodySVG(o, P) + `<path d="${dOf(P.p)}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="${Math.max(16 / view.k, o.width * 3)}" pointer-events="stroke"/>` + (M ? `<g data-part="mark">${M}</g>` : '') + (L ? `<g data-part="label">${L}</g>` : ''); }
    else { s = nodeSVG(o, D, urlOf); const t = `translate(${R(o.x)} ${R(o.y)})`; if (e.t !== t) e.g.setAttribute('transform', e.t = t); }
    if (e.s !== s) { e.s = s; const n = document.createElementNS(NS, 'g'); n.innerHTML = s; n.dataset.id = o.id; if (e.t) n.setAttribute('transform', e.t); const pe = e.g.getAttribute('pointer-events'); if (pe) n.setAttribute('pointer-events', pe); morph(e.g, n); }
    const pe = o.lock ? 'none' : ''; if ((e.g.getAttribute('pointer-events') || '') !== pe) pe ? e.g.setAttribute('pointer-events', pe) : e.g.removeAttribute('pointer-events');
    if (scene.children[i] !== e.g) scene.insertBefore(e.g, scene.children[i] || null);
  });
  for (const [id, e] of els) if (!seen.has(id)) { e.g.remove(); els.delete(id); }
  $('#world').setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`);
  $('#bgc').setAttribute('fill', D.bg); const st = 24 * (view.k < .4 ? 4 : view.k < .8 ? 2 : 1); $('#dots').setAttribute('patternTransform', `translate(${view.x} ${view.y}) scale(${view.k})`); $('#dots').setAttribute('width', st); $('#dots').setAttribute('height', st);
  $('#dots circle').setAttribute('fill', contrast(D.bg)); $('#dots circle').setAttribute('fill-opacity', '.22'); $('#bgd').style.display = D.grid ? '' : 'none';
  $('#empty').hidden = !!D.objs.length; $('#empty').classList.toggle('dk', lum(D.bg) < .5); $('#zv').textContent = Math.round(view.k * 100) + '%';
  drawUI();
}
const toScreen = p => ({ x: p.x * view.k + view.x, y: p.y * view.k + view.y }), toWorld = (x, y) => ({ x: (x - view.x) / view.k, y: (y - view.y) / view.k });
const rectS = (x, y, w, h, m = 0, a = '') => { const p = toScreen({ x, y }); return `<rect x="${R(p.x - m)}" y="${R(p.y - m)}" width="${R(w * view.k + m * 2)}" height="${R(h * view.k + m * 2)}" ${a}/>`; };
const selBox = () => { const b = S().filter(o => o.kind !== 'arrow'); if (!b.length) return null; const x = Math.min(...b.map(o => o.x)), y = Math.min(...b.map(o => o.y)); return { x, y, w: Math.max(...b.map(o => o.x + o.w)) - x, h: Math.max(...b.map(o => o.y + o.h)) - y }; };
const knob = (p, h, t, cur) => `<g data-h="${h}" style="cursor:${cur}"><circle cx="${R(p.x)}" cy="${R(p.y)}" r="14" fill="#000" fill-opacity="0"/>${t === 'sq' ? `<rect x="${R(p.x - 4.5)}" y="${R(p.y - 4.5)}" width="9" height="9" fill="#fff" stroke="#2557c9" stroke-width="1.6"/>` : t === 'plus' ? `<circle cx="${R(p.x)}" cy="${R(p.y)}" r="8" fill="#2557c9"/><path d="M${R(p.x - 4)} ${R(p.y)}h8M${R(p.x)} ${R(p.y - 4)}v8" stroke="#fff" stroke-width="1.7"/>` : `<circle cx="${R(p.x)}" cy="${R(p.y)}" r="${t === 'mid' ? 5.5 : 6.5}" fill="${t === 'mid' ? '#f0c24b' : '#fff'}" stroke="#2557c9" stroke-width="1.8"/>`}</g>`;
const HND = [['nw', 0, 0, 'nwse'], ['n', .5, 0, 'ns'], ['ne', 1, 0, 'nesw'], ['e', 1, .5, 'ew'], ['se', 1, 1, 'nwse'], ['s', .5, 1, 'ns'], ['sw', 0, 1, 'nesw'], ['w', 0, .5, 'ew']];
function drawUI() {
  let s = ''; const A = 'fill="none" stroke="#2557c9" stroke-width="1.5"', list = S(), one = list.length === 1 ? list[0] : null;
  for (const o of list) if (o.kind !== 'arrow') s += rectS(o.x, o.y, o.w, o.h, 3, A); else if (!one) { const { P } = route(o, D); s += `<path d="${dOf(P.p.map(toScreen))}" ${A} stroke-dasharray="4 4"/>`; }
  const moving = drag && drag.moved;
  if (tool === 'select' && !moving) {
    if (one && one.kind !== 'arrow') for (const [h, u, v, c] of HND) s += knob(toScreen({ x: one.x + one.w * u, y: one.y + one.h * v }), h, 'sq', c + '-resize');
    const b = selBox(); if (b && !(one && one.kind === 'arrow')) { const c = one && one.cap !== 'in' ? capBox(one) : null, up = c && one.cap === 'top' ? c.h + 6 : 0, dn = c && one.cap === 'bottom' ? c.h + 6 : 0, d = 26 / view.k; for (const [x, y] of [[b.x + b.w / 2, b.y - up - d], [b.x + b.w + d, b.y + b.h / 2], [b.x + b.w / 2, b.y + b.h + dn + d], [b.x - d, b.y + b.h / 2]]) s += knob(toScreen({ x, y }), 'link', 'plus', 'crosshair'); }
  }
  if (one && one.kind === 'arrow' && tool === 'select') { const r = route(one, D), P = r.P; if (r.h && !(moving && drag.h !== 'mid')) { let m = one.route === 'straight' ? at(P, P.len / 2) : r.h; const g = labelGeo(one, P); if (g && one.lm !== 'along' && Math.abs(m.x - g.x) < g.w / 2 + 6 && Math.abs(m.y - g.y) < g.h / 2 + 6) m = at(P, P.len * .22); s += knob(toScreen(m), 'mid', 'mid', 'move'); } const out = (a, b) => { const p = toScreen(a), q = toScreen(b), d = Math.hypot(p.x - q.x, p.y - q.y) || 1; return { x: p.x + (p.x - q.x) / d * 9, y: p.y + (p.y - q.y) / d * 9 }; }; s += knob(out(P.p[0], at(P, 6)), 'from', 'c', 'grab') + knob(out(P.p[P.p.length - 1], at(P, P.len - 6)), 'to', 'c', 'grab'); }
  if (hot) { const n = obj(hot.id); if (n) { s += rectS(n.x, n.y, n.w, n.h, 4, 'fill="#2557c9" fill-opacity=".1" stroke="#2557c9" stroke-width="2.5"'); for (const [u, v] of ANCH) { const p = toScreen(anchorPt(n, u, v)), on = hot.u === u && hot.v === v; s += `<circle cx="${R(p.x)}" cy="${R(p.y)}" r="${on ? 7 : 4}" fill="${on ? '#2557c9' : '#fff'}" stroke="#2557c9" stroke-width="1.6"/>`; } } }
  for (const g of guides) { const a = toScreen(g.a), b = toScreen(g.b); s += `<path d="M${R(a.x)} ${R(a.y)}L${R(b.x)} ${R(b.y)}" stroke="#e0218a" stroke-width="1"/>`; }
  if (drag && drag.t === 'box') { const { a, b } = drag; s += rectS(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(a.x - b.x), Math.abs(a.y - b.y), 0, 'fill="#2557c9" fill-opacity=".08" stroke="#2557c9"'); }
  if (badges && !moving) for (const o of D.objs) if (o.step) { let p; if (o.kind === 'arrow') { const { P } = route(o, D); p = toScreen(at(P, P.len * .16)); } else p = toScreen({ x: o.x, y: o.y }); s += `<g pointer-events="none"><circle cx="${R(p.x)}" cy="${R(p.y)}" r="9" fill="#1c2128" stroke="#fff" stroke-width="1.5"/><text x="${R(p.x)}" y="${R(p.y + 4)}" font-size="11" font-weight="700" fill="#fff" text-anchor="middle">${o.step}</text></g>`; }
  ui.innerHTML = s;
}

/* ---------- История и автосохранение ---------- */
function commit(panel = true) { const s = JSON.stringify(D); if (hist[hi] !== s) { hist.length = hi + 1; hist.push(s); if (hist.length > 200) hist.shift(); hi = hist.length - 1; autosave(); } render(); if (panel) drawPanel(); btns(); }
function go(d) { closeEd(); if (hi + d < 0 || hi + d >= hist.length) return; hi += d; D = JSON.parse(hist[hi]); sel = new Set([...sel].filter(obj)); $('#name').value = D.name; autosave(); render(); drawPanel(); btns(); }
function btns() { $('#bUndo').disabled = hi <= 0; $('#bRedo').disabled = hi >= hist.length - 1; }
const DB = 'diagramEditor'; let db = null, saveT = 0; const stored = new Set();
const openDB = () => new Promise(ok => { try { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch (e) { ok(null); } });
function autosave() { clearTimeout(saveT); saveT = setTimeout(saveNow, 500); }
function saveNow() { if (!db) return; try { const t = db.transaction('kv', 'readwrite').objectStore('kv'), used = new Set(D.objs.map(o => o.asset).filter(Boolean)); t.put(JSON.stringify(D), 'doc'); for (const id of used) if (!stored.has(id) && IMG[id]) { t.put(IMG[id], 'img:' + id); stored.add(id); } for (const id of [...stored]) if (!used.has(id)) { t.delete('img:' + id); stored.delete(id); } } catch (e) { console.warn(e); } }
async function restore() {
  db = await openDB(); if (!db) return false; const get = k => new Promise(ok => { const r = db.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => ok(r.result); r.onerror = () => ok(); });
  const s = await get('doc'); if (!s) return false; const d = cleanDoc(JSON.parse(s)); if (!d.objs.length) return false;
  for (const o of d.objs) if (o.asset && !IMG[o.asset]) { const a = await get('img:' + o.asset); if (a) { IMG[o.asset] = a; stored.add(o.asset); } }
  setDoc(d); return true;
}
function setDoc(d) { closeEd(); D = d; sel.clear(); hist = []; hi = -1; $('#name').value = D.name; commit(); fit(); }

/* ---------- Файлы ---------- */
function toFile() { const images = {}; for (const o of D.objs) if (o.asset && IMG[o.asset]) images[o.asset] = IMG[o.asset]; return JSON.stringify({ app: 'diagram-editor', v: 1, doc: D, images }); }
function fromFile(text) {
  const f = JSON.parse(text); if (!f || f.app !== 'diagram-editor' || !f.doc) throw new Error('format');
  const imgs = {}; for (const k in f.images || {}) { const a = f.images[k]; if (/^\w{1,24}$/.test(k) && a && /^data:image\//.test(a.data)) imgs[k] = { data: String(a.data), w: +a.w || 100, h: +a.h || 100 }; }
  for (const k in imgs) { delete urls[k]; stored.delete(k); } Object.assign(IMG, imgs); setDoc(cleanDoc(f.doc));
}
const fname = ext => (D.name.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'Диаграмма') + ext;
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
function save() { closeEd(); download(new Blob([toFile()], { type: 'application/json' }), fname('.json')); toast('Диаграмма сохранена в загрузки: ' + fname('.json')); }
async function openFile(f) { try { fromFile(await f.text()); toast('Открыто: ' + D.name); } catch (e) { toast('Это не файл диаграммы. Нужен .json, сохранённый этим редактором.'); } }

/* ---------- Экспорт PNG ---------- */
async function svgCanvas(r) { const u = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' })); try { const im = await loadImg(u); if (im.decode) await im.decode().catch(() => {}); const c = document.createElement('canvas'); c.width = +/width="(\d+)"/.exec(r.svg)[1]; c.height = +/height="(\d+)"/.exec(r.svg)[1]; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c; } finally { URL.revokeObjectURL(u); } }
async function makePNG(o) { const b = docSVG(D, dataOf, { ids: o.ids, pad: o.pad, bg: o.bg, scale: 1 }), k = Math.min(o.scale, 16000 / Math.max(b.w, b.h), Math.sqrt(120e6 / (b.w * b.h))); const c = await svgCanvas(docSVG(D, dataOf, { ids: o.ids, pad: o.pad, bg: o.bg, scale: k })); return new Promise((ok, no) => c.toBlob(x => x ? ok(x) : no(new Error('png')), 'image/png')); }
const ex = { scale: 2, bg: 'doc', pad: 30, only: false };
function exportDlg() {
  if (!D.objs.length) return toast('На холсте пока ничего нет'); closeEd(); const d = $('#dlg'), ids = () => ex.only && sel.size ? new Set(sel) : null;
  const opt = () => ({ scale: ex.scale, pad: ex.pad, ids: ids(), bg: ex.bg === 'doc' ? D.bg : ex.bg === 'white' ? '#ffffff' : '' });
  const draw = () => { const b = docSVG(D, () => '', { ids: ids(), pad: ex.pad, scale: 1 }); d.innerHTML = `<h2>Сохранить картинкой</h2><div class="row"><span>Размер</span><div class="seg">${[1, 2, 3, 4].map(k => `<button data-x="scale:${k}" class="${ex.scale === k ? 'on' : ''}">×${k}</button>`).join('')}</div></div><div class="row"><span>Фон</span><div class="seg">${[['doc', 'Как на холсте'], ['white', 'Белый'], ['none', 'Прозрачный']].map(([k, n]) => `<button data-x="bg:${k}" class="${ex.bg === k ? 'on' : ''}">${n}</button>`).join('')}</div></div>${sel.size ? `<label class="chk"><input type="checkbox" id="xOnly" ${ex.only ? 'checked' : ''}>Только выделенное</label>` : ''}<p>Получится ${Math.round(b.w * ex.scale)} × ${Math.round(b.h * ex.scale)} точек.</p><div class="btns"><button class="pri" data-x="go">Скачать PNG</button><button data-x="copy">Скопировать</button><button data-x="close">Закрыть</button></div>`; };
  draw(); d.showModal(); d.onclick = async e => {
    if (e.target.id === 'xOnly') { ex.only = e.target.checked; return draw(); } const b = e.target.closest('[data-x]'); if (!b) return; const [k, v] = b.dataset.x.split(':');
    if (k === 'scale') { ex.scale = +v; draw(); } else if (k === 'bg') { ex.bg = v; draw(); } else if (k === 'close') d.close();
    else try { if (k === 'go') { download(await makePNG(opt()), fname('.png')); d.close(); toast('Картинка сохранена в загрузки: ' + fname('.png')); } else { await navigator.clipboard.write([new ClipboardItem({ 'image/png': makePNG(opt()) })]); d.close(); toast('Картинка скопирована, вставляй через Ctrl+V'); } } catch (err) { console.warn(err); toast(k === 'go' ? 'Картинку сделать не вышло. Попробуй размер поменьше.' : 'Браузер не дал скопировать. Скачай PNG файлом.'); }
  };
}

/* ---------- Показ по шагам и видео ---------- */
const ease = t => 1 - (1 - clamp(t, 0, 1)) ** 3, ADUR = 1.3;
async function buildShow(W, H) {
  const all = docSVG(D, () => '', { pad: 50, scale: 1 }), fitCam = b => { const k = Math.min(W / b.w, H / b.h); return { k, x: b.x + b.w / 2, y: b.y + b.h / 2 }; }, base = fitCam(all), steps = [...new Set(D.objs.map(o => o.step).filter(Boolean))].sort((a, b) => a - b);
  const K = Math.min(base.k * (D.follow ? 1.7 : 1), 4), parts = [];
  const bmp = async (o, part) => { const r = docSVG(D, dataOf, { ids: new Set([o.id]), pad: 6, scale: K, part }); const area = r.w * r.h * K * K; const rr = area > 30e6 ? docSVG(D, dataOf, { ids: new Set([o.id]), pad: 6, scale: K * Math.sqrt(30e6 / area), part }) : r; return { c: await svgCanvas(rr), x: r.x, y: r.y, w: r.w, h: r.h }; };
  for (const o of D.objs) { const p = { o, i: o.step ? steps.indexOf(o.step) + 1 : 0 }; if (o.kind === 'arrow') { p.P = route(o, D).P; p.body = await bmp(o, 'body'); if (o.text || o.mark !== 'none') p.over = await bmp(o, 'over'); } else p.body = await bmp(o); parts.push(p); }
  const cams = [base]; steps.forEach((s, i) => { if (!D.follow) return cams.push(base); const ids = new Set(); for (const o of D.objs) if (o.step === s) { ids.add(o.id); if (o.kind === 'arrow') for (const e of [o.from, o.to]) if (e.id) ids.add(e.id); } const c = fitCam(docSVG(D, () => '', { ids, pad: 90, scale: 1 })); c.k = Math.min(c.k, base.k * 1.7); cams.push(c); });
  if (D.follow && steps.length) cams.push(base); const tmp = document.createElement('canvas');
  const n = cams.length - 1;
  function frame(ctx, i, t) { // i — номер шага, t — секунды от его начала
    const a = cams[Math.max(0, i - 1)], b = cams[i], q = i ? ease(t / .9) : 1, k = a.k + (b.k - a.k) * q, cx = a.x + (b.x - a.x) * q, cy = a.y + (b.y - a.y) * q;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = D.bg; ctx.fillRect(0, 0, W, H); ctx.setTransform(k, 0, 0, k, W / 2 - cx * k, H / 2 - cy * k);
    const put = (m, al, sc = 1) => { if (al <= 0) return; ctx.globalAlpha = Math.min(1, al); const x = m.x + m.w / 2, y = m.y + m.h / 2; ctx.drawImage(m.c, x - m.w / 2 * sc, y - m.h / 2 * sc, m.w * sc, m.h * sc); };
    const hasNodes = parts.some(p => p.i === i && !p.P);
    for (const p of parts) {
      if (p.i > i) continue; const live = p.i === i && i > 0;
      if (!p.P) { const e = live ? ease(t / .5) : 1; put(p.body, e, .8 + .2 * e); continue; }
      const u = live ? clamp((t - (hasNodes ? .3 : 0)) / .75, 0, 1) : 1, e = u * u * (3 - 2 * u);
      if (e >= 1) put(p.body, 1); else if (e > 0) {
        const m = p.body, z = tmp.getContext('2d'); tmp.width = m.c.width; tmp.height = m.c.height; z.drawImage(m.c, 0, 0); z.globalCompositeOperation = 'destination-in'; z.scale(m.c.width / m.w, m.c.height / m.h); z.translate(-m.x, -m.y); z.lineWidth = p.o.width * 12 + 40; z.lineJoin = 'round'; z.beginPath(); cut(p.P, 0, Math.max(.5, p.P.len * e)).p.forEach((v, j) => j ? z.lineTo(v.x, v.y) : z.moveTo(v.x, v.y)); z.stroke(); put({ ...m, c: tmp }, 1);
      }
      if (p.over) { const v = live ? ease((t - (hasNodes ? .3 : 0) - .55) / .4) : 1; put(p.over, v); }
    }
  }
  return { n, frame };
}
let show = null;
async function openShow() {
  if (!D.objs.length) return toast('На холсте пока ничего нет'); closeEd(); const box = $('#show'), c = box.querySelector('canvas'), r = Math.min(2, devicePixelRatio || 1); c.width = innerWidth * r; c.height = innerHeight * r;
  const sh = await buildShow(c.width, c.height); if (!sh.n) toast('Шагов пока нет: их можно расставить справа, в разделе «Показ по шагам»'); box.hidden = false; try { await box.requestFullscreen(); } catch (e) {}
  if (Math.abs(c.width - innerWidth * r) > 2) { c.width = innerWidth * r; c.height = innerHeight * r; Object.assign(sh, await buildShow(c.width, c.height)); }
  show = { ...sh, i: 0, t0: performance.now() }; const ctx = c.getContext('2d');
  const loop = () => { if (!show) return; show.frame(ctx, show.i, (performance.now() - show.t0) / 1000); box.querySelector('span').textContent = `${show.i} из ${show.n}`; requestAnimationFrame(loop); }; loop();
}
function stepShow(d) { if (!show) return; if (!d) { show = null; $('#show').hidden = true; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); return; } const i = clamp(show.i + d, 0, show.n); if (i === show.i) return; show.i = i; show.t0 = d > 0 ? performance.now() : -1e9; }
function autoSteps() { // каждая стрелка приходит своим шагом вместе с тем, куда ведёт
  const ar = D.objs.filter(o => o.kind === 'arrow'), known = new Set(); for (const o of D.objs) o.step = 0;
  if (!ar.length) { let i = 0; for (const o of nodes()) if (!o.lock && o.shape !== 'frame') o.step = i++; return commit(); }
  const linked = new Set(ar.flatMap(a => [a.from.id, a.to.id]).filter(Boolean)); let i = 0, left = [...ar]; const roots = new Set(ar.map(a => a.from.id).filter(id => id && !ar.some(b => b.to.id === id && b.from.id !== id))); if (!roots.size && ar[0].from.id) roots.add(ar[0].from.id); roots.forEach(r => known.add(r));
  while (left.length) { let k = left.findIndex(a => !a.from.id || known.has(a.from.id)); if (k < 0) k = 0; const a = left.splice(k, 1)[0]; i++; a.step = i; for (const e of [a.from, a.to]) if (e.id && !known.has(e.id)) { known.add(e.id); const n = obj(e.id); if (n && !n.lock) n.step = i; } }
  commit(); toast(`Готово, шагов: ${i}`);
}
const recMime = () => ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
async function record(onP, stop) {
  const mime = recMime(); if (!mime) throw new Error('rec'); const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const ctx = c.getContext('2d'), sh = await buildShow(1920, 1080), one = ADUR + D.pause, total = 1 + sh.n * one + 1.5; sh.frame(ctx, 0, 9);
  const st = c.captureStream(30), rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 12e6 }), ch = []; rec.ondataavailable = e => e.data.size && ch.push(e.data); const done = new Promise(ok => rec.onstop = ok); rec.start(500); const t0 = performance.now();
  await new Promise(ok => { const f = () => { const t = (performance.now() - t0) / 1000; if (t >= total || stop.v) return ok(); const i = t < 1 ? 0 : Math.min(sh.n, 1 + Math.floor((t - 1) / one)); sh.frame(ctx, i, i ? t - 1 - (i - 1) * one : 9); onP(t / total); setTimeout(f, 24); }; f(); });
  rec.stop(); await done; st.getTracks().forEach(t => t.stop()); return stop.v ? null : { blob: new Blob(ch, { type: mime.split(';')[0] }), ext: mime.includes('mp4') ? '.mp4' : '.webm' };
}
async function recordDlg() {
  if (!D.objs.length) return toast('На холсте пока ничего нет'); const d = $('#dlg'), stop = { v: false }; d.onclick = e => { if (e.target.dataset.x) stop.v = true; }; d.oncancel = () => { stop.v = true; };
  d.innerHTML = `<h2>Записываю видео</h2><p>1920 × 1080. Запись идёт столько же, сколько сам показ. Не сворачивай вкладку.</p><progress max="1" value="0"></progress><div class="btns"><button data-x="1">Отменить</button></div>`; d.showModal(); const p = d.querySelector('progress');
  try { const r = await record(v => p.value = v, stop); if (r) { download(r.blob, fname(r.ext)); toast('Видео сохранено в загрузки: ' + fname(r.ext)); } } catch (e) { console.warn(e); toast('Этот браузер не умеет записывать видео. Открой редактор в Chrome.'); } d.oncancel = null; if (d.open) d.close();
}

/* ---------- Правая панель ---------- */
const PAL = ['#26323d', '#ffffff', '#c8202f', '#d9682b', '#f0c24b', '#2e8b57', '#1b8a8f', '#2557c9', '#2b4a8b', '#7a4fb5', '#7d1d2b', '#8a939e'];
const colorRow = (n, k, v, auto) => `<div class="row"><span>${n}</span><div class="col">${auto ? `<button class="auto ${v === auto[0] ? 'on' : ''}" data-set="${k}" data-v="${auto[0]}">${auto[1]}</button>` : ''}${PAL.map(c => `<button data-set="${k}" data-v="${c}" class="${v === c ? 'on' : ''}" style="background:${c}" aria-label="${n} ${c}"></button>`).join('')}<input type="color" data-k="${k}" value="${HEX.test(v) ? v : '#26323d'}" aria-label="${n}: свой цвет"></div></div>`;
const rng = (n, k, v, a, b, st = 1) => `<label class="row"><span>${n}</span><span class="rng"><input type="range" data-k="${k}" data-n min="${a}" max="${b}" step="${st}" value="${v}"><b>${R(v)}</b></span></label>`;
const seg = (n, k, v, o) => `<div class="row"><span>${n}</span><div class="seg">${o.map(([a, b]) => `<button data-set="${k}" data-v="${a}" class="${v === a ? 'on' : ''}">${b}</button>`).join('')}</div></div>`;
const chk = (n, k, v) => `<label class="chk"><input type="checkbox" data-k="${k}" ${v ? 'checked' : ''}>${n}</label>`;
const fontRow = o => `<label class="row"><span>Шрифт</span><select data-k="font">${Object.entries(FONTS).map(([k, f]) => `<option value="${k}" ${o.font === k ? 'selected' : ''}>${f[0]}</option>`).join('')}</select></label>`;
const act = l => `<div class="btns">${l.map(([a, n]) => `<button data-act="${a}">${n}</button>`).join('')}</div>`;
function swatch(o) { const a = { ...DEF.arrow, ...o, id: 'sw' + o.id, text: '', mark: 'none', from: { x: 6, y: o.y || 25 }, to: { x: o.x2 || 78, y: (o.y || 25) - (o.up ?? 9) } }; return `<svg viewBox="0 0 ${o.vw || 84} ${o.vh || 36}" preserveAspectRatio="xMidYMid meet">${bodySVG(a, route(a, { objs: [] }).P)}</svg>`; }
function arrowPanel(a, isNew) {
  const dk = lum(a.color) > .7 ? 'dk' : '';
  return `<h2>${isNew ? 'Новая стрелка' : sel.size > 1 ? 'Стрелки' : 'Стрелка'}</h2>${isNew ? '<p>Потяни от объекта к объекту. Можно и просто по холсту.</p>' : `<textarea data-k="text" placeholder="Подпись на стрелке" aria-label="Подпись">${esc(a.text)}</textarea>`}
  <div class="sty">${STYLES.map(([k, n]) => `<button data-set="style" data-v="${k}" class="${dk} ${a.style === k ? 'on' : ''}">${swatch({ id: k, style: k, color: a.color, color2: a.color2, width: ['staff', 'ribbon', 'taper'].includes(k) ? 3.4 : k === 'scale' ? 2 : 2.6, hs: .85, he: a.he === 'none' ? 'none' : 'swept' })}${n}</button>`).join('')}</div>
  ${seg('Форма', 'route', a.route, [['straight', 'Прямая'], ['curve', 'Дуга'], ['elbow', 'Углом']])}
  ${colorRow('Цвет', 'color', a.color)}${a.style === 'grad' ? colorRow('В какой цвет', 'color2', a.color2) : ''}
  ${rng('Толщина', 'width', a.width, 1, 24, .5)}
  ${[['В конце', 'he'], ['В начале', 'hb']].map(([n, k]) => `<div style="margin:9px 0"><span style="color:var(--mute);font-size:13px">${n}</span><div class="hd">${HEADS.map(([h, t]) => `<button data-set="${k}" data-v="${h}" class="${dk} ${a[k] === h ? 'on' : ''}" title="${t}" aria-label="${n}: ${t}">${swatch({ id: k + h, style: 'line', width: 2, color: a.color, he: h, route: 'straight', x2: 25, y: 14, up: 0, vw: 30, vh: 28 })}</button>`).join('')}</div></div>`).join('')}
  ${rng('Наконечник', 'hs', a.hs, .5, 2.5, .1)}
  ${colorRow('Обводка', 'casing', a.casing, ['none', 'Нет'])}
  ${rng('Отступ', 'gap', a.gap, 0, 40)}
  ${seg('Значок', 'mark', a.mark, MARKS)}
  ${isNew ? '' : `<h2>Подпись</h2>${seg('Вид', 'lm', a.lm, [['plate', 'Плашка'], ['halo', 'Обводка'], ['along', 'Вдоль']])}${rng('Размер', 'size', a.size, 9, 60)}${a.lm === 'plate' ? colorRow('Плашка', 'plate', a.plate, ['auto', 'Как стрелка']) : ''}${colorRow('Текст', 'tcolor', a.tcolor, ['auto', 'Авто'])}${fontRow(a)}${chk('Жирный', 'bold', a.bold)}${a.lx || a.ly ? act([['lab0', 'Вернуть подпись на линию']]) : ''}${stepRow(a)}${act([['flip', 'Развернуть'], ['same', 'Такой вид всем стрелкам'], ['dup', 'Дублировать'], ['front', 'Выше'], ['back', 'Ниже'], ['del', 'Удалить']])}`}`;
}
const stepRow = o => `<h2>Показ</h2><label class="row"><span>Шаг</span><span><input type="number" data-k="step" data-n min="0" max="99" value="${o.step}"> <span style="color:var(--mute);font-size:13px">0 — виден сразу</span></span></label>`;
function nodePanel(n) {
  const im = n.kind === 'image', T = { frame: 'Рамка', note: 'Листок', none: 'Текст' }[n.shape];
  return `<h2>${im ? 'Картинка' : T || 'Блок'}${sel.size > 1 ? ` и ещё ${sel.size - 1}` : ''}</h2><textarea data-k="text" placeholder="${im ? 'Подпись под картинкой' : n.shape === 'note' ? 'Заголовок, ниже строки' : 'Текст'}" aria-label="Текст">${esc(n.text)}</textarea>
  ${im ? seg('Обрезка', 'shape', n.shape, [['rect', 'Нет'], ['round', 'Углы'], ['ellipse', 'Круг'], ['hex', 'Соты'], ['diamond', 'Ромб']]) + seg('Подпись', 'cap', n.cap, [['bottom', 'Снизу'], ['top', 'Сверху'], ['in', 'Внутри']]) : T ? '' : seg('Форма', 'shape', n.shape, [['rect', 'Прямая'], ['round', 'Углы'], ['ellipse', 'Овал'], ['hex', 'Соты'], ['diamond', 'Ромб']])}
  ${im || n.shape === 'none' ? '' : colorRow('Заливка', 'fill', n.fill)}
  ${n.shape === 'none' ? '' : colorRow('Контур', 'stroke', n.stroke) + rng('Контур, px', 'sw', n.sw, 0, 16, .5)}
  ${n.shape === 'none' ? '' : chk('Красная рамка: выделить важное', 'hl', n.hl) + (n.shape === 'frame' ? '' : chk('Тень', 'shadow', n.shadow))}
  ${rng('Текст, px', 'size', n.size, 8, 90)}${colorRow('Цвет текста', 'color', n.color, ['auto', 'Авто'])}${fontRow(n)}${n.shape === 'note' ? '' : chk('Жирный', 'bold', n.bold)}
  ${im ? act([['orig', 'Исходный размер'], ['base', 'Сделать подложкой'], ['swap', 'Заменить картинку']]) : ''}${stepRow(n)}${act([['dup', 'Дублировать'], ['front', 'Выше'], ['back', 'Ниже'], ['lock', 'Закрепить'], ['del', 'Удалить']])}`;
}
function drawPanel() {
  const l = S(), a = l.filter(o => o.kind === 'arrow'), n = l.filter(o => o.kind !== 'arrow'), top = side.scrollTop; let h = '';
  if (!l.length && tool === 'arrow') h = arrowPanel({ ...DEF.arrow, ...last.arrow }, true);
  else if (!l.length) {
    const lk = D.objs.filter(o => o.lock).length, st = new Set(D.objs.map(o => o.step).filter(Boolean)).size;
    h = `<h2>Холст</h2>${`<div class="row"><span>Фон</span><div class="col">${['#eef0f3', '#ffffff', '#e8dcc3', '#d6e4ea', '#22272f', '#0b0d10', '#1f3a4d', '#24402f'].map(c => `<button data-bg="${c}" class="${D.bg === c ? 'on' : ''}" style="background:${c}" aria-label="Фон ${c}"></button>`).join('')}<input type="color" id="bgp" value="${D.bg}" aria-label="Свой цвет фона"></div></div>`}
    <label class="chk"><input type="checkbox" id="gr" ${D.grid ? 'checked' : ''}>Точки на холсте (в картинку не попадают)</label>${lk ? act([['unlock', `Открепить закреплённое: ${lk}`]]) : ''}
    <h2>Показ по шагам</h2><p>Объекты появляются по очереди, стрелки прочерчиваются. ${st ? `Сейчас шагов: ${st}.` : 'Шагов пока нет.'}</p>${act([['auto', 'Расставить шаги'], ['show', 'Показать'], ['rec', 'Записать видео']])}
    <label class="chk"><input type="checkbox" id="fo" ${D.follow ? 'checked' : ''}>Камера приближается к новому</label><label class="chk"><input type="checkbox" id="bd" ${badges ? 'checked' : ''}>Номера шагов на холсте</label><label class="row"><span>Пауза, с</span><input type="number" id="pz" min="0.2" max="10" step="0.2" value="${D.pause}"></label>
    <h2>Управление</h2><dl><dt>Колесо</dt><dd>масштаб</dd><dt>Пробел, правая кнопка</dt><dd>двигать холст</dd><dt>Синий плюс</dt><dd>тянуть стрелку</dd><dt>Двойной щелчок</dt><dd>подписать</dd><dt>Жёлтая точка</dt><dd>изогнуть стрелку</dd><dt>Shift</dt><dd>выделить несколько</dd><dt>Ctrl+D</dt><dd>дублировать</dd><dt>V A B T</dt><dd>выбор, стрелка, блок, текст</dd></dl>`;
  } else { if (n.length) h += nodePanel(n[0]); if (n.length > 1) h += `<h2>Выровнять</h2>${act([['al:x0', 'Слева'], ['al:xc', 'По центру'], ['al:x1', 'Справа'], ['al:y0', 'Сверху'], ['al:yc', 'По середине'], ['al:y1', 'Снизу'], ['al:sz', 'Один размер'], ...(n.length > 2 ? [['al:dx', 'Ровно в ряд'], ['al:dy', 'Ровно в столбец']] : [])])}<p>Синий плюс у группы протянет стрелки сразу от всех.</p>`; if (a.length) h += arrowPanel(a[0]); }
  side.innerHTML = h; side.scrollTop = top;
}
function setProp(k, v, scope) { // применяет к выделенным объектам того же рода, что и раздел панели
  const arrowKeys = !sel.size && tool === 'arrow'; if (arrowKeys) { last.arrow[k] = v; return; }
  for (const o of S()) {
    if (!(k in DEF[o.kind]) || (scope && (scope === 'arrow') !== (o.kind === 'arrow'))) continue;
    if (k === 'shape' && (o.shape === 'frame' || o.shape === 'note' || o.shape === 'none')) continue; o[k] = v;
    if (o.kind === 'arrow' && !['text', 'step', 'lt', 'lx', 'ly', 'mark'].includes(k)) last.arrow[k] = v; if (o.kind === 'box' && ['round', 'rect', 'ellipse', 'hex', 'diamond'].includes(o.shape) && ['shape', 'fill', 'stroke', 'sw', 'size', 'font', 'bold', 'color', 'shadow'].includes(k)) last.box[k] = v;
    if (k === 'shape' && o.kind === 'image' && v === 'ellipse') { const m = Math.min(o.w, o.h); o.x += (o.w - m) / 2; o.y += (o.h - m) / 2; o.w = o.h = m; } if (o.kind === 'box' && ['text', 'size', 'font', 'bold'].includes(k)) fitBox(o);
  }
}
function fitBox(n) {
  const lh = n.size * 1.22;
  if (n.shape === 'none') { if (!n.fw) { const w = Math.max(20, ...n.text.split('\n').map(l => measure(l, n.size, n.font, n.bold))) + 12; n.x += (n.w - w) / 2; n.w = w; } n.h = wrap(n.text, n.w - 8, n.size, n.font, n.bold).length * lh + 8; }
  else if (n.shape === 'note') { const x = n.size * .9; let h = n.size * 3.6; for (const it of n.text.split('\n').slice(1)) h += it.trim() ? wrap(it, n.w - x * 2 - 12, n.size * .9, n.font, false).length * n.size * 1.1 + n.size * .6 : n.size * .7; n.h = Math.max(n.h, h + n.size * .4); }
  else if (n.shape !== 'frame') { const h = wrap(n.text, Math.max(20, n.w - 20), n.size, n.font, n.bold).length * lh + 18; if (n.h < h) { n.y -= (h - n.h) / 2; n.h = h; } }
}
// раздел панели определяем по ближайшему заголовку, чтобы цвет стрелки не красил блоки
const scopeOf = el => { if (!S().some(o => o.kind === 'arrow')) return 'node'; if (!S().some(o => o.kind !== 'arrow')) return 'arrow'; let h = null; for (const q of side.querySelectorAll('h2')) if (q.compareDocumentPosition(el) & 4 && /^Стрелк/.test(q.textContent)) h = q; return h ? 'arrow' : 'node'; };
side.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; const t = e.target; setProp(k, t.type === 'checkbox' ? t.checked : 'n' in t.dataset ? clamp(+t.value || 0, +t.min, +t.max) : t.value, scopeOf(t)); const b = t.parentNode.querySelector('b'); if (b && t.type === 'range') b.textContent = t.value; render(); });
side.addEventListener('change', e => {
  const t = e.target; if (t.id === 'gr') D.grid = t.checked; else if (t.id === 'fo') D.follow = t.checked; else if (t.id === 'bd') badges = t.checked; else if (t.id === 'pz') D.pause = clamp(+t.value || 1, .2, 10); else if (t.id === 'bgp') D.bg = t.value; else if (!t.dataset.k) return; commit(t.tagName !== 'TEXTAREA' && t.type !== 'range' && t.type !== 'number');
});
side.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.set) { setProp(b.dataset.set, b.dataset.v, scopeOf(b)); commit(); } else if (b.dataset.bg) { D.bg = b.dataset.bg; commit(); } else if (b.dataset.act) action(b.dataset.act); });

/* ---------- Действия ---------- */
function removeSel() { const ids = new Set(sel); const boxes = {}; for (const o of D.objs) if (o.kind === 'arrow' && !ids.has(o.id)) boxes[o.id] = 1; D.objs = D.objs.filter(o => !ids.has(o.id) && !(o.kind === 'arrow' && (ids.has(o.from.id) || ids.has(o.to.id)))); sel.clear(); commit(); }
function copySel() { const l = S(); if (!l.length) return false; clip = JSON.parse(JSON.stringify(l)); return true; }
function pasteClip(dx = 28, dy = 28) { if (!clip) return; const map = {}, l = JSON.parse(JSON.stringify(clip)); for (const o of l) { const id = uid(); map[o.id] = id; o.id = id; } for (const o of l) if (o.kind === 'arrow') { for (const k of ['from', 'to']) { const e = o[k]; if (e.id && map[e.id]) e.id = map[e.id]; else if (e.id && !obj(e.id)) o[k] = { x: 0, y: 0 }; else if (!e.id) { e.x += dx; e.y += dy; } } if (o.from.id && o.to.id && !Object.values(map).includes(o.from.id)) o.bn += .12; } else { o.x += dx; o.y += dy; } D.objs.push(...l); sel = new Set(l.map(o => o.id)); clip = l; commit(); }
function order(front) { const l = S(), rest = D.objs.filter(o => !sel.has(o.id)); D.objs = front ? [...rest, ...l] : [...l, ...rest]; commit(); }
let swapFor = null;
function action(a) {
  const l = S(), n = l.filter(o => o.kind !== 'arrow');
  if (a === 'del') removeSel(); else if (a === 'dup') { if (copySel()) pasteClip(); } else if (a === 'front') order(true); else if (a === 'back') order(false);
  else if (a === 'lock') { l.forEach(o => o.lock = true); sel.clear(); commit(); toast('Закреплено. Открепить можно справа, когда ничего не выделено.'); } else if (a === 'unlock') { D.objs.forEach(o => o.lock = false); commit(); }
  else if (a === 'flip') { for (const o of l) if (o.kind === 'arrow') { [o.from, o.to] = [o.to, o.from]; o.bn = -o.bn; o.bt = 1 - o.bt; o.ef = 1 - o.ef; } commit(); }
  else if (a === 'lab0') { l.forEach(o => { o.lx = 0; o.ly = 0; }); commit(); }
  else if (a === 'same') { const s = l.find(o => o.kind === 'arrow'); for (const o of D.objs) if (o.kind === 'arrow') for (const k of ['style', 'width', 'color', 'color2', 'hb', 'he', 'hs', 'gap', 'casing', 'lm', 'size', 'font', 'bold', 'tcolor', 'plate']) o[k] = s[k]; commit(); }
  else if (a === 'orig') { for (const o of n) if (IMG[o.asset]) { o.w = IMG[o.asset].w; o.h = IMG[o.asset].h; } commit(); }
  else if (a === 'base') { for (const o of n) if (IMG[o.asset]) { const i = IMG[o.asset], k = Math.max(1, 1200 / Math.max(i.w, i.h)); o.w = i.w * k; o.h = i.h * k; o.lock = true; o.shape = 'rect'; } D.objs = [...n, ...D.objs.filter(o => !n.includes(o))]; sel.clear(); commit(); fit(); toast('Картинка теперь подложка: стрелки и блоки рисуются поверх неё'); }
  else if (a === 'swap') { swapFor = n[0].id; $('#fImg').click(); } else if (a === 'auto') autoSteps(); else if (a === 'show') openShow(); else if (a === 'rec') recordDlg(); else if (a.startsWith('al:')) align(a.slice(3), n);
}
function align(m, n) {
  const b = selBox(); if (m === 'sz') { for (const o of n) { o.x += (o.w - n[0].w) / 2; o.y += (o.h - n[0].h) / 2; o.w = n[0].w; o.h = n[0].h; } }
  else if (m[0] === 'd') { const X = m[1], W = X === 'x' ? 'w' : 'h', s = [...n].sort((p, q) => p[X] - q[X]), sum = s.reduce((t, o) => t + o[W], 0), g = Math.max(12, (b[W] - sum) / (s.length - 1)); let c = b[X]; for (const o of s) { o[X] = c; c += o[W] + g; } }
  else { const X = m[0], W = X === 'x' ? 'w' : 'h'; for (const o of n) o[X] = m[1] === '0' ? b[X] : m[1] === '1' ? b[X] + b[W] - o[W] : b[X] + (b[W] - o[W]) / 2; } commit();
}

/* ---------- Правка текста прямо на холсте ---------- */
function openEd(o) { closeEd(); editing = o.id; sel = new Set([o.id]); let c, w; if (o.kind === 'arrow') { const { P } = route(o, D), q = at(P, o.lt * P.len); c = toScreen({ x: q.x + o.lx, y: q.y + o.ly }); w = 190; } else { const b = o.kind === 'image' ? capBox({ ...o, text: o.text || ' ' }) : null; c = toScreen(b ? { x: b.x + b.w / 2, y: b.y + b.h / 2 } : { x: o.x + o.w / 2, y: o.y + (o.shape === 'frame' ? o.size : o.h / 2) }); w = Math.max(170, o.w * view.k); } const fs = clamp(o.size * view.k, 13, 34), rows = Math.max(o.shape === 'note' ? 5 : 1, o.text.split('\n').length); ed.hidden = false; ed.value = o.text; const h = rows * fs * 1.22 + 14; ed.style.cssText = `left:${clamp(c.x - w / 2, 4, Math.max(4, stage.clientWidth - w - 4))}px;top:${clamp(c.y - h / 2, 4, Math.max(4, stage.clientHeight - h - 4))}px;width:${w}px;height:${h}px;font-size:${fs}px;font-weight:${o.bold ? 700 : 400}`; render(); drawPanel(); ed.focus(); ed.select(); }
function closeEd(cancel) { if (!editing) return; const o = obj(editing); editing = null; ed.hidden = true; if (o && !cancel) { o.text = ed.value.replace(/\s+$/, ''); if (o.kind === 'box') { fitBox(o); if (o.shape === 'none' && !o.text) { D.objs = D.objs.filter(q => q !== o); sel.delete(o.id); } } commit(); } }
ed.addEventListener('blur', () => closeEd()); ed.addEventListener('input', () => { ed.style.height = 'auto'; ed.style.height = ed.scrollHeight + 4 + 'px'; });
ed.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') { closeEd(true); render(); } else if (e.key === 'Enter' && !e.shiftKey && !(obj(editing) || {}).shape?.includes('note')) { e.preventDefault(); closeEd(); } });

/* ---------- Мышь и касания ---------- */
const TOOLS = [['select', 'Выбор', 'M5 3l14 8-6 2-3 6z', 'V'], ['hand', 'Холст', 'M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3', 'H'], ['image', 'Картинка', 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.5 9.5h.01', 'I'], ['arrow', 'Стрелка', 'M4 19C6 11 11 7 19 6M14 3l5 3-4 5', 'A'], ['box', 'Блок', 'M4 7h16v10H4z', 'B'], ['text', 'Текст', 'M5 6h14M12 6v13M9 19h6', 'T'], ['frame', 'Рамка', 'M4 4h16v16H4zM8 8h8', 'F'], ['note', 'Листок', 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4', 'N']];
$('#rail').innerHTML = TOOLS.map(([k, n, d, q]) => `<button data-t="${k}" title="${n} (${q})"><svg class="i" viewBox="0 0 24 24"><path d="${d}"/></svg>${n}</button>`).join('');
function setTool(t) { if (t === 'image') return $('#fImg').click(); tool = t; if (t !== 'select') sel.clear(); document.querySelectorAll('#rail button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); cv.setAttribute('class', t === 'hand' || spaceDown ? 'pan' : t === 'select' ? '' : 'cross'); render(); drawPanel(); }
$('#rail').onclick = e => { const b = e.target.closest('button'); if (b) { closeEd(); setTool(b.dataset.t); } };
const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
function anchorAt(p, skip) { // к чему прицепить конец стрелки
  for (let i = D.objs.length - 1; i >= 0; i--) { const n = D.objs[i]; if (n.kind === 'arrow' || n.lock || n.id === skip) continue; const m = 12 / view.k; if (p.x < n.x - m || p.x > n.x + n.w + m || p.y < n.y - m || p.y > n.y + n.h + m) continue;
    let best = null, bd = 15 / view.k; for (const [u, v] of ANCH) { const q = anchorPt(n, u, v), d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = { id: n.id, u, v }; } } if (best) return best;
    if (n.shape === 'frame') { if (p.y < n.y + n.size * 1.8 && p.y > n.y - m) return { id: n.id }; continue; } if (inside(n, p.x, p.y, m)) return { id: n.id }; } return null;
}
function newArrow(from, to) { const a = clean({ ...DEF.arrow, ...last.arrow, id: uid(), from, to, text: '', mark: 'none' }); D.objs.push(a); return a; }
const ptrs = new Map(); let pinch = null;
cv.addEventListener('pointerdown', e => {
  closeEd(); $('#menu').hidden = true; if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); const s = pos(e), p = toWorld(s.x, s.y); ptrs.set(e.pointerId, s); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  if (ptrs.size === 2) { if (drag && drag.made) D.objs = D.objs.filter(o => !drag.made.includes(o)); drag = null; hot = null; const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), m: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, v: { ...view } }; return; }
  const h = e.target.closest('[data-h]'), g = e.target.closest('[data-id]'), o = g && obj(g.dataset.id), part = e.target.closest('[data-part]');
  if (e.button === 1 || e.button === 2 || spaceDown || tool === 'hand') { drag = { t: 'pan', s, v: { ...view }, btn: e.button, e }; return; } if (e.button) return;
  if (h && tool === 'select') {
    const k = h.dataset.h, one = S()[0];
    if (k === 'link') { const l = S().filter(q => q.kind !== 'arrow'); drag = { t: 'end', k: 'to', s, made: l.map(n => newArrow({ id: n.id }, { x: p.x, y: p.y })) }; drag.list = drag.made; return; }
    if (k === 'from' || k === 'to') { drag = { t: 'end', k, s, list: [one] }; return; } if (k === 'mid') { drag = { t: 'bend', o: one, h: 'mid', s, rel: 1 }; return; }
    drag = { t: 'size', k, s, p, o: one, b: { x: one.x, y: one.y, w: one.w, h: one.h, size: one.size } }; return;
  }
  if (tool === 'arrow') { const a = anchorAt(p); const m = newArrow(a || { x: p.x, y: p.y }, { x: p.x, y: p.y }); drag = { t: 'end', k: 'to', s, list: [m], made: [m] }; return; }
  if (['box', 'text', 'frame', 'note'].includes(tool)) { drag = { t: 'make', a: p, s, kind: tool }; return; }
  if (o) {
    if (e.shiftKey || e.ctrlKey) { sel.has(o.id) ? sel.delete(o.id) : sel.add(o.id); render(); drawPanel(); return; }
    const was = sel.has(o.id); if (!was) { sel = new Set([o.id]); render(); drawPanel(); }
    if (part) { drag = { t: part.dataset.part, o, s, p }; return; }
    if (o.kind === 'arrow' && (o.from.id || o.to.id) && sel.size === 1) { drag = o.route === 'straight' ? { t: 'none', s, o } : { t: 'bend', o, s, h: 'mid', rel: 1 }; return; }
    const ids = new Set(sel); for (const f of S()) if (f.shape === 'frame') for (const n of nodes()) if (!n.lock && n.x >= f.x && n.y >= f.y && n.x + n.w <= f.x + f.w && n.y + n.h <= f.y + f.h) ids.add(n.id);
    drag = { t: 'move', s, p, was, o, l: D.objs.filter(q => ids.has(q.id)).map(q => ({ o: q, x: q.x, y: q.y, f: { ...q.from }, t: { ...q.to } })) }; return;
  }
  if (!e.shiftKey && sel.size) { sel.clear(); render(); drawPanel(); } drag = e.pointerType === 'touch' ? { t: 'pan', s, v: { ...view }, btn: 0 } : { t: 'box', a: p, b: p, s, keep: new Set(sel) };
});
function snapMove(l, dx, dy, off) {
  guides = []; const ns = l.filter(q => q.o.kind !== 'arrow'); if (off || !ns.length) return [dx, dy]; const x0 = Math.min(...ns.map(q => q.x)) + dx, y0 = Math.min(...ns.map(q => q.y)) + dy, x1 = Math.max(...ns.map(q => q.x + q.o.w)) + dx, y1 = Math.max(...ns.map(q => q.y + q.o.h)) + dy, ids = new Set(ns.map(q => q.o.id)), T = 6 / view.k; let bx = null, by = null;
  for (const n of nodes()) { if (ids.has(n.id) || n.lock) continue; for (const a of [n.x, n.x + n.w / 2, n.x + n.w]) for (const b of [x0, (x0 + x1) / 2, x1]) if (Math.abs(a - b) < (bx ? Math.abs(bx.d) : T)) bx = { d: a - b, a, n }; for (const a of [n.y, n.y + n.h / 2, n.y + n.h]) for (const b of [y0, (y0 + y1) / 2, y1]) if (Math.abs(a - b) < (by ? Math.abs(by.d) : T)) by = { d: a - b, a, n }; }
  const ax = bx ? bx.d : 0, ay = by ? by.d : 0; if (bx) guides.push({ a: { x: bx.a, y: Math.min(y0 + ay, bx.n.y) - 10 }, b: { x: bx.a, y: Math.max(y1 + ay, bx.n.y + bx.n.h) + 10 } }); if (by) guides.push({ a: { x: Math.min(x0 + ax, by.n.x) - 10, y: by.a }, b: { x: Math.max(x1 + ax, by.n.x + by.n.w) + 10, y: by.a } }); return [dx + ax, dy + ay];
}
const nearest = (P, p) => { let b = 0, d = 1e9; for (let i = 0; i <= 200; i++) { const q = at(P, P.len * i / 200), e = Math.hypot(q.x - p.x, q.y - p.y); if (e < d) { d = e; b = i / 200; } } return { t: b, d }; };
cv.addEventListener('pointermove', e => {
  const s = pos(e); if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, s);
  if (pinch && ptrs.size === 2) { const [a, b] = [...ptrs.values()], m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, k = clamp(pinch.v.k * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, .05, 8), w = { x: (pinch.m.x - pinch.v.x) / pinch.v.k, y: (pinch.m.y - pinch.v.y) / pinch.v.k }; view = { k, x: m.x - w.x * k, y: m.y - w.y * k }; return render(); }
  if (!drag) { if (tool === 'arrow') { const h = anchorAt(toWorld(s.x, s.y)); if (JSON.stringify(h) !== JSON.stringify(hot)) { hot = h; drawUI(); } } return; }
  if (!drag.moved && Math.hypot(s.x - drag.s.x, s.y - drag.s.y) < 4) return; drag.moved = true; const p = toWorld(s.x, s.y), g = drag;
  if (g.t === 'pan') { view = { ...g.v, x: g.v.x + s.x - g.s.x, y: g.v.y + s.y - g.s.y }; }
  else if (g.t === 'move') { let dx = p.x - g.p.x, dy = p.y - g.p.y; if (e.shiftKey) Math.abs(dx) > Math.abs(dy) ? dy = 0 : dx = 0; [dx, dy] = snapMove(g.l, dx, dy, e.altKey); for (const q of g.l) { if (q.o.kind === 'arrow') { for (const [k, v] of [['from', q.f], ['to', q.t]]) if (!v.id) q.o[k] = { x: v.x + dx, y: v.y + dy }; } else { q.o.x = q.x + dx; q.o.y = q.y + dy; } } }
  else if (g.t === 'end') { hot = e.altKey ? null : anchorAt(p); for (const a of g.list) { const other = a[g.k === 'to' ? 'from' : 'to']; a[g.k] = hot && !(hot.id === other.id && g.made) ? { ...hot } : { x: p.x, y: p.y }; } }
  else if (g.t === 'bend') { const a = g.o; if (a.route === 'straight') { a.route = 'curve'; a.bn = 0; a.bt = .5; last.arrow.route = 'curve'; } const r = route(a, D); if (g.rel && !g.off) g.off = r.h ? { x: r.h.x - p.x, y: r.h.y - p.y } : { x: 0, y: 0 }; const q = g.rel ? { x: p.x + g.off.x, y: p.y + g.off.y } : p, dx = r.q.x - r.p.x, dy = r.q.y - r.p.y, L = dx * dx + dy * dy || 1; if (a.route === 'curve') { a.bt = clamp(((q.x - r.p.x) * dx + (q.y - r.p.y) * dy) / L, .1, .9); a.bn = clamp((-(q.x - r.p.x) * dy + (q.y - r.p.y) * dx) / L, -3, 3); if (Math.abs(a.bn) * Math.sqrt(L) < 6 / view.k) a.bn = 0; } else if (r.axis) { const X = r.axis === 'h' ? 'x' : 'y', W = r.axis === 'h' ? 'w' : 'h', sg = Math.sign(r.q[X] - r.p[X]) || 1; let e1 = r.p[X] + (r.A && a.from.u == null ? sg * r.A[W] / 2 : 0), e2 = r.q[X] - (r.B && a.to.u == null ? sg * r.B[W] / 2 : 0); if ((e2 - e1) * sg < 0) { e1 = r.p[X]; e2 = r.q[X]; } if (Math.abs(e2 - e1) > 1) a.ef = clamp((q[X] - e1) / (e2 - e1), -3, 4); } }
  else if (g.t === 'label') { const { P } = route(g.o, D), c = g.c || (g.c = (() => { const q = at(P, g.o.lt * P.len); return { x: q.x + g.o.lx - g.p.x, y: q.y + g.o.ly - g.p.y }; })()), q = { x: p.x + c.x, y: p.y + c.y }, n = nearest(P, q), z = at(P, n.t * P.len); g.o.lt = n.t; const free = g.o.lm !== 'along' && n.d > 14 / view.k; g.o.lx = free ? q.x - z.x : 0; g.o.ly = free ? q.y - z.y : 0; }
  else if (g.t === 'mark') { g.o.mt = clamp(nearest(route(g.o, D).P, p).t, .05, .95); }
  else if (g.t === 'size') { const { b, o, k } = g; let dx = p.x - g.p.x, dy = p.y - g.p.y, x = b.x, y = b.y, w = b.w, h = b.h; if (k.includes('e')) w += dx; if (k.includes('w')) w -= dx; if (k.includes('s')) h += dy; if (k.includes('n')) h -= dy; w = Math.max(12, w); h = Math.max(12, h); const keep = k.length === 2 && (o.kind === 'image' || o.shape === 'none' ? !e.shiftKey : e.shiftKey); if (keep) { const z = Math.max(w / b.w, h / b.h); w = b.w * z; h = b.h * z; } if (k.includes('w')) x = b.x + b.w - w; if (k.includes('n')) y = b.y + b.h - h; Object.assign(o, { x, y, w, h }); if (o.shape === 'none') { if (keep) o.size = clamp(b.size * w / b.w, 6, 200); else { o.fw = true; fitBox(o); } } }
  else if (g.t === 'box') { g.b = p; const x0 = Math.min(g.a.x, p.x), x1 = Math.max(g.a.x, p.x), y0 = Math.min(g.a.y, p.y), y1 = Math.max(g.a.y, p.y); sel = new Set(g.keep); for (const o of D.objs) { if (o.lock) continue; const q = o.kind === 'arrow' ? (P => { const xs = P.p.map(v => v.x), ys = P.p.map(v => v.y); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; })(route(o, D).P) : [o.x, o.y, o.x + o.w, o.y + o.h]; if (q[0] >= x0 && q[1] >= y0 && q[2] <= x1 && q[3] <= y1) sel.add(o.id); } }
  else if (g.t === 'make') { drag = { ...g, t: 'box', a: g.a, b: p, keep: new Set(), make: g.kind }; }
  if (drag.make) sel.clear(); render();
});
function up(e) {
  ptrs.delete(e.pointerId); if (pinch) { if (!ptrs.size) pinch = null; return; } const g = drag; drag = null; guides = []; hot = null; if (!g) return; const s = pos(e), p = toWorld(s.x, s.y);
  if (g.t === 'pan') { if (g.btn === 2 && !g.moved) openMenu(g.e, s); return render(); }
  if (g.t === 'end') { if (g.made && !g.moved) { D.objs = D.objs.filter(o => !g.made.includes(o)); return render(); } if (g.made) { const ds = D.objs.filter(o => o.kind === 'arrow' && !g.made.includes(o)); for (const a of g.made) { if (a.route === 'curve' && a.to.id) { const k = ds.filter(o => o.from.id === a.from.id && o.to.id === a.to.id).length; if (k) a.bn = -.12 - k * .16; } } if (g.made.length > 1) g.made.forEach(a => { if (a.route === 'curve') a.route = 'straight'; }); setTool('select'); sel = new Set(g.made.map(a => a.id)); } return commit(); }
  if (g.make || g.t === 'make') { const k = g.make || g.kind, b = g.b || g.a, big = g.moved && Math.abs(b.x - g.a.x) > 12, dw = { box: 170, text: 120, frame: 280, note: 230 }[k], dh = { box: 70, text: 32, frame: 340, note: 210 }[k], w = big ? Math.abs(b.x - g.a.x) : dw, h = big ? Math.max(20, Math.abs(b.y - g.a.y)) : dh; const n = clean({ ...DEF.box, ...(k === 'box' ? last.box : {}), id: uid(), x: big ? Math.min(g.a.x, b.x) : g.a.x - dw / 2, y: big ? Math.min(g.a.y, b.y) : g.a.y - dh / 2, w, h, ...(k === 'text' ? { shape: 'none', size: 22, fw: big } : k === 'frame' ? { shape: 'frame', fill: '#8a939e', sw: 1.5 } : k === 'note' ? { shape: 'note', fill: '#f6edd6', shadow: true, size: 17 } : {}) }); if (k === 'frame') { const i = D.objs.findIndex(o => !o.lock); D.objs.splice(i < 0 ? D.objs.length : i, 0, n); } else addNodes([n]); setTool('select'); sel = new Set([n.id]); commit(); return openEd(n); }
  if (g.t === 'box') { render(); return drawPanel(); }
  if (g.moved) return commit(); if (g.t === 'move' && g.was && sel.size > 1 && !e.shiftKey) { sel = new Set([g.o.id]); render(); drawPanel(); }
}
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', e => { ptrs.delete(e.pointerId); pinch = null; if (drag) { drag = null; hot = null; guides = []; if (hist[hi]) D = JSON.parse(hist[hi]); render(); } });
cv.addEventListener('dblclick', e => { const t = document.elementFromPoint(e.clientX, e.clientY), g = t && t.closest('[data-id]'), o = g && obj(g.dataset.id); if (o && tool === 'select') openEd(o); });
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('wheel', e => { e.preventDefault(); if (e.shiftKey) { view.x -= e.deltaY || e.deltaX; return render(); } const s = pos(e); zoomAt(s, Math.exp(-clamp(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * (e.ctrlKey ? .006 : .0016))); }, { passive: false });
function zoomAt(s, f) { const k = clamp(view.k * f, .05, 8), w = toWorld(s.x, s.y); view = { k, x: s.x - w.x * k, y: s.y - w.y * k }; render(); }
function fit() { const W = stage.clientWidth, H = stage.clientHeight; if (!D.objs.length || !W) { view = { x: W / 2, y: H / 2, k: 1 }; return render(); } const b = docSVG(D, () => '', { pad: 40, scale: 1 }), k = clamp(Math.min(W / b.w, H / b.h), .05, 1.5); view = { k, x: (W - b.w * k) / 2 - b.x * k, y: (H - b.h * k) / 2 - b.y * k }; render(); }
$('#zoom').onclick = e => { const z = e.target.dataset.z, c = { x: stage.clientWidth / 2, y: stage.clientHeight / 2 }; if (z === 'fit') fit(); else if (z === '1') zoomAt(c, 1 / view.k); else if (z) zoomAt(c, z === '+' ? 1.25 : .8); };
function openMenu(e, s) { const g = e.target.closest && e.target.closest('[data-id]'); if (g && !sel.has(g.dataset.id)) { sel = new Set([g.dataset.id]); render(); drawPanel(); } const m = $('#menu'), l = g ? [['edit', 'Подписать'], ['dup', 'Дублировать'], ['front', 'На передний план'], ['back', 'На задний план'], ['lock', 'Закрепить'], ['del', 'Удалить']] : [['paste', 'Вставить скопированное'], ['all', 'Выделить всё'], ['unlock', 'Открепить закреплённое']]; m.innerHTML = l.map(([a, n]) => `<button data-a="${a}">${n}</button>`).join(''); m.hidden = false; m.style.left = Math.min(s.x, stage.clientWidth - 210) + 'px'; m.style.top = Math.min(s.y, stage.clientHeight - l.length * 33 - 12) + 'px'; m.onclick = q => { const a = q.target.dataset.a; if (!a) return; m.hidden = true; if (a === 'edit') openEd(S()[0]); else if (a === 'paste') pasteClip(); else if (a === 'all') selAll(); else action(a); }; }
const selAll = () => { sel = new Set(D.objs.filter(o => !o.lock).map(o => o.id)); setTool2(); }, setTool2 = () => { const k = new Set(sel); setTool('select'); sel = k; render(); drawPanel(); };

/* ---------- Клавиши, буфер, перетаскивание ---------- */
const typing = t => t && (/^(TEXTAREA|SELECT)$/.test(t.tagName) || (t.tagName === 'INPUT' && !/range|checkbox|color/.test(t.type)));
addEventListener('keydown', e => {
  if (show) { const k = e.key; if (k === 'Escape') stepShow(0); else if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(k)) stepShow(1); else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) stepShow(-1); e.preventDefault(); return; }
  if ($('#dlg').open) return; const c = e.ctrlKey || e.metaKey, k = e.code; if (k === 'F5' && !c) { e.preventDefault(); return openShow(); } if (c && k === 'KeyS') { e.preventDefault(); return save(); } if (c && k === 'KeyO') { e.preventDefault(); return $('#fOpen').click(); } if (typing(e.target)) return;
  if (c) { if (k === 'KeyZ') { e.preventDefault(); go(e.shiftKey ? 1 : -1); } else if (k === 'KeyY') { e.preventDefault(); go(1); } else if (k === 'KeyA') { e.preventDefault(); selAll(); } else if (k === 'KeyD') { e.preventDefault(); action('dup'); } return; }
  if (e.altKey) return; if (k === 'Space') { e.preventDefault(); if (!spaceDown) { spaceDown = true; cv.setAttribute('class', 'pan'); } return; }
  if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); if (sel.size) removeSel(); } else if (k === 'Escape') { $('#menu').hidden = true; sel.clear(); setTool('select'); }
  else if (k.startsWith('Arrow') && sel.size) { e.preventDefault(); const d = e.shiftKey ? 10 : 1, x = k === 'ArrowLeft' ? -d : k === 'ArrowRight' ? d : 0, y = k === 'ArrowUp' ? -d : k === 'ArrowDown' ? d : 0; for (const o of S()) if (o.kind !== 'arrow') { o.x += x; o.y += y; } else for (const q of [o.from, o.to]) if (!q.id) { q.x += x; q.y += y; } commit(false); }
  else if (k === 'Enter' && sel.size === 1) { e.preventDefault(); openEd(S()[0]); } else if (k === 'Digit1' || k === 'Numpad1') fit(); else if (k === 'BracketRight') action('front'); else if (k === 'BracketLeft') action('back');
  else { const t = { KeyV: 'select', KeyH: 'hand', KeyI: 'image', KeyA: 'arrow', KeyB: 'box', KeyT: 'text', KeyF: 'frame', KeyN: 'note' }[k]; if (t) setTool(t); }
});
addEventListener('keyup', e => { if (e.code === 'Space') { spaceDown = false; cv.setAttribute('class', tool === 'hand' ? 'pan' : tool === 'select' ? '' : 'cross'); } });
const TOKEN = 'diagram-editor-objects';
for (const t of ['copy', 'cut']) document.addEventListener(t, e => { if (typing(e.target) || typing(document.activeElement) || !copySel()) return; e.preventDefault(); e.clipboardData.setData('text/plain', TOKEN); if (t === 'cut') removeSel(); });
document.addEventListener('paste', e => {
  if (typing(e.target) || typing(document.activeElement)) return; const f = [...(e.clipboardData ? e.clipboardData.files : [])].filter(q => q.type.startsWith('image/')); if (f.length) { e.preventDefault(); return addImages(f); } const t = e.clipboardData ? e.clipboardData.getData('text/plain') : ''; if (t === TOKEN) { e.preventDefault(); return pasteClip(); }
  if (t.trim()) { e.preventDefault(); const c = toWorld(stage.clientWidth / 2, stage.clientHeight / 2), n = clean({ ...DEF.box, id: uid(), shape: 'none', size: 22, text: t.trim().slice(0, 2000), x: c.x - 60, y: c.y - 16, w: 120, h: 32 }); fitBox(n); if (n.w > 460) { n.fw = true; n.w = 460; fitBox(n); } addNodes([n]); sel = new Set([n.id]); commit(); }
});
let dn = 0; stage.addEventListener('dragenter', e => { e.preventDefault(); dn++; $('#drop').hidden = false; }); stage.addEventListener('dragleave', () => { if (--dn <= 0) { dn = 0; $('#drop').hidden = true; } }); for (const t of ['dragover', 'drop']) addEventListener(t, e => e.preventDefault());
stage.addEventListener('drop', e => { dn = 0; $('#drop').hidden = true; const f = [...e.dataTransfer.files], j = f.find(q => /\.json$/i.test(q.name)); if (j) return openFile(j); const s = pos(e); if (f.length) addImages(f, toWorld(s.x, s.y)); });

/* ---------- Кнопки ---------- */
let tt = 0; function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 3600); }
$('#fImg').onchange = async e => { const f = [...e.target.files]; e.target.value = ''; if (!f.length) return; if (swapFor) { const n = obj(swapFor); swapFor = null; const k = D.objs.length; const keep = new Set(sel); await addImages([f[0]]); if (D.objs.length > k && n) { const m = obj([...sel][0]), a = IMG[m.asset]; n.asset = m.asset; D.objs = D.objs.filter(q => q !== m); if (n.shape !== 'ellipse') n.h = n.w * a.h / a.w; sel = keep; commit(); } return; } addImages(f); };
$('#fImg').addEventListener('cancel', () => swapFor = null); $('#fOpen').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) openFile(f); };
$('#bUndo').onclick = () => go(-1); $('#bRedo').onclick = () => go(1); $('#bOpen').onclick = () => $('#fOpen').click(); $('#bSave').onclick = save; $('#bPng').onclick = exportDlg; $('#bShow').onclick = openShow; $('#eImg').onclick = () => $('#fImg').click(); $('#eDemo').onclick = demo;
function demo() { const d = demoDoc(); Object.assign(IMG, d.assets); setDoc(d.doc); }
$('#bNew').onclick = () => { closeEd(); if (!D.objs.length) return; const d = $('#dlg'); d.innerHTML = '<h2>Начать новую диаграмму?</h2><p>Нынешняя исчезнет с холста. Чтобы вернуться к ней, сначала сохрани её файлом.</p><div class="btns"><button class="pri" data-x="save">Сохранить и начать</button><button data-x="drop">Начать без сохранения</button><button data-x="close">Отмена</button></div>'; d.onclick = e => { const x = e.target.dataset.x; if (!x) return; if (x === 'save') save(); d.close(); if (x !== 'close') setDoc(cleanDoc({ bg: D.bg })); }; d.showModal(); };
$('#name').oninput = e => { D.name = e.target.value; }; $('#name').onchange = () => commit(false); $('#name').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
$('#show').onclick = e => { const b = e.target.closest('[data-s]'); stepShow(b ? +b.dataset.s : 1); }; document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && show) stepShow(0); });
addEventListener('resize', render); addEventListener('pagehide', saveNow);
document.querySelector('#rail [data-t=select]').classList.add('on'); $('#name').value = D.name; view = { x: stage.clientWidth / 2, y: stage.clientHeight / 2, k: 1 }; commit();
restore().then(ok => { if (ok) toast('Открыта последняя диаграмма'); });
