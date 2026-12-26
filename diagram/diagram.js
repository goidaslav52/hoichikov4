// Редактор схем /diagram/. Без сборки. Схемы лежат в IndexedDB браузера; по желанию ещё и в аккаунте (раздел «Аккаунт и галерея»).
// Схема: { v, name, bg, items: [...] } (порядок items = порядок слоёв), картинки отдельно: images = { id: dataURL }.
//   блок:    { id, t:'node', shape, x, y, w, h, text, fill, stroke, sw, dash, color, fs, font, bo, it, al, op, img, flip, tint, fit, stripes, dir, g, lock, hid }, flip — картинка отражена, tint — её цвет
//   флаг:    ещё sr (ширина полос, [1,2,1]), dir:'img' — img во весь флаг, иначе img — герб: as (размер), ax, ay (центр, доли сторон)
//   стрелка: { id, t:'edge', a, b, mode, bend, k, hA, hB, text, lt, stroke, sw, dash, color, fs, bo, it, op }, a/b = { id, side } или { x, y }
//            fa, fb — начало и конец не цепляются к блокам; m: { x, y } — середина стоит на месте, а не едет за концами (вместо bend и k)
//   st у любого элемента: на каком шаге показа появляется (нет — сразу)
//            lm: 'along' — подпись по изгибу. У блока va — текст к верху или низу, fix — размер блока не зависит от текста (tools.js)
//            Виды линий, обводка, значки, виды связей и условные знаки — в looks.js, поля описаны там
//   от руки: { id, t:'pen', pts:[x,y,…], hB, stroke, sw, dash, op }
(function () {
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const $ = id => document.getElementById(id);
const cv = $('cv'), world = $('world'), ui = $('ui'), stage = $('stage'), edit = $('edit'), panel = $('panel');
const toast = (m, err) => window.Site && Site.toast(m, err);
const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-5);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const isTouch = matchMedia('(pointer:coarse)').matches;
const narrow = matchMedia('(max-width:860px)');
const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* недоступно */ } }
};

function s(tag, attrs, ...kids) {
    const el = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] != null) el.setAttribute(k, attrs[k]);
    el.append(...kids.filter(Boolean));
    return el;
}
function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const k in props) {
        if (k.startsWith('on')) el.addEventListener(k.slice(2), props[k]);
        else if (k === 'class') el.className = props[k];
        else if (k === 'style') el.style.cssText = props[k];
        else if (k in el && k !== 'list') el[k] = props[k];
        else el.setAttribute(k, props[k]);
    }
    if (tag === 'button' && !el.getAttribute('type')) el.type = 'button';
    el.append(...kids.filter(x => x != null && x !== false));
    return el;
}
const ph = n => h('i', { class: 'ph ph-' + n });
// Заготовки, шаблоны, выравнивание, фигуры — в tools.js. Ему передаём то, чем он пользуется
const TL = window.DiagramTools(() => ({
    s, h, ph, ib, store, toast, uid, narrow, stage, toolsEl: $('tools'), doc: () => doc, images: () => images, view: () => view, busy: () => !!editing || (drag && drag.type !== 'maybe'), X, Y,
    BLOCKS, COLORS, FONTS, LH, act, byId, selected, select, commit, render, newNode, addItem, setTool, cleanItem, cleanDoc, okImage, fitText, wrap, textWidth, textBox, polyPts, toD, bounds, center, shiftItem, edgeGeom, autoSides, at, fatW, headTrim, ink, contrast, bgColor,
    drawNode, preview, dialog, download, empty, endEdit, newDoc, openTemplates, viewCenter, snapG, db, wait, done, wide: LK.wide, reach: LK.reach, makeBase: LK.makeBase, lum, exportPng, svgText, pngBlob, openShow, saveFile, fileName, plural
}));
// Виды стрелок и связей, условные знаки, подложка — в looks.js
const LK = window.DiagramLooks(() => ({
    s, h, ib, toast, uid, dialog, choice, range, swatches, plural, doc: () => doc, edgeStyle, penStyle, HEADS, LH, select, commit, render, newNode, addItem, wrap, textWidth, bounds, dashOf, lum, ink, contrast, bgColor, drawLine, drawText, labelBox, fit
}));

// ===================== Состояние =====================
const FONTS = { sans: 'Arial, Helvetica, sans-serif', serif: 'Georgia, "Times New Roman", serif', mono: '"Courier New", monospace' };
const SHAPES = { rect: 'Прямоугольник', round: 'Скруглённый', pill: 'Капсула', ellipse: 'Овал', diamond: 'Ромб', hex: 'Шестиугольник', para: 'Параллелограмм', tri: 'Треугольник', star: 'Звезда', shield: 'Щит', banner: 'Лента', text: 'Текст', image: 'Картинка', flag: 'Флаг', frame: 'Рамка', ...window.DiagramTools.SHAPES, legend: 'Условные знаки' };
const BLOCKS = ['rect', 'round', 'pill', 'ellipse', 'diamond', 'hex', 'para', 'tri', 'star', 'shield', 'banner'];
const HEADS = { none: 'Нет', arrow: 'Стрелка', open: 'Галочка', circle: 'Круг', diamond: 'Ромб', bar: 'Черта' };
const COLORS = ['#ffffff', '#c9c9c9', '#6e6e6e', '#1f1f1f', '#2557c9', '#2b8a9e', '#2e7d4f', '#d9a514', '#c8641b', '#b3261e', '#8c3b6b', '#6b4a2f'];
const DASH = { solid: 'Сплошная', dash: 'Пунктир', dot: 'Точки' };

let doc = { v: 1, name: 'Новая схема', bg: '#ffffff', items: [] };
let images = {}, blobs = {}, docId = null, docRev = 0;
let cloud = null, cloudTimer = 0, cloudChain = Promise.resolve();
let sel = new Set(), view = { x: 0, y: 0, z: 1 }, tool = 'select', toolShape = 'round', tab = 'props';
let grid = store.get('diagram_grid') !== '0', drag = null, hover = null, editing = null, guides = [];
let hist = [], redoList = [], snapNow = '';

const byId = id => doc.items.find(i => i.id === id);
const selected = () => doc.items.filter(i => sel.has(i.id));
const isLight = () => document.documentElement.classList.contains('light');
const bgColor = () => doc.bg === 'none' ? (isLight() ? '#ffffff' : '#161616') : doc.bg;
function lum(hex) {
    const c = hex.length < 6 ? hex.slice(1, 4).split('').map(x => x + x) : [hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)];
    const [r, g, b] = c.map(x => { const v = parseInt(x, 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    return .2126 * r + .7152 * g + .0722 * b;
}
const contrast = bg => lum(bg) > .22 ? '#1f1f1f' : '#ffffff';
const ink = (c, bg) => c === 'auto' ? contrast(bg) : c;

function newNode(shape, x, y, w, hh, text, o) {
    return Object.assign({ id: uid(), t: 'node', shape, x, y, w, h: hh, text: text || '', fill: 'auto', stroke: 'auto', sw: 1.5, dash: 'solid', color: 'auto', fs: 16, font: 'sans', bo: false, it: false, al: 'c', op: 1 },
        shape === 'text' ? { fill: 'none', stroke: 'none', auto: true, al: 'l', fs: 20 } : null,
        shape === 'image' ? { fill: 'none', stroke: 'none', fit: 'contain' } : null,
        shape === 'flag' ? { stripes: ['#ffffff'], dir: 'h' } : null,
        shape === 'frame' ? { fill: 'none', dash: 'dash', al: 'l', bo: true } : null, o);
}
const newEdge = (a, b, o) => Object.assign({ id: uid(), t: 'edge', a, b, mode: 'straight', hA: 'none', hB: 'arrow', text: '', lt: .5, stroke: 'auto', sw: 2, dash: 'solid', color: 'auto', fs: 14, font: 'sans', bo: false, it: false, op: 1 }, o);

// Чужой или старый файл: оставляем только известные поля в допустимых пределах
function cleanItem(r) {
    if (!r || typeof r !== 'object') return null;
    const num = (v, a, b, d) => Number.isFinite(+v) && v !== null && v !== '' ? clamp(+v, a, b) : d;
    const one = (v, list, d) => list.includes(v) ? v : d;
    const col = (v, d) => typeof v === 'string' && /^(auto|none|#[0-9a-f]{3}|#[0-9a-f]{6})$/i.test(v) ? v : d;
    const ID = v => typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : null;
    const P = 1e6, id = ID(r.id) || uid();
    const base = { id, stroke: col(r.stroke, 'auto'), sw: num(r.sw, 0, 40, 2), dash: one(r.dash, Object.keys(DASH), 'solid'), op: num(r.op, .05, 1, 1) };
    if (ID(r.g)) base.g = r.g;
    if (r.lock) base.lock = true;
    if (r.hid) base.hid = true;
    if (r.st >= 1) base.st = Math.round(num(r.st, 1, 999, 1));
    const text = { text: String(r.text || '').slice(0, 4000), color: col(r.color, 'auto'), fs: num(r.fs, 6, 200, 16), font: one(r.font, Object.keys(FONTS), 'sans'), bo: !!r.bo, it: !!r.it };
    if (r.t === 'node') {
        const n = Object.assign(base, text, { t: 'node', shape: one(r.shape, Object.keys(SHAPES), 'rect'), x: num(r.x, -P, P, 0), y: num(r.y, -P, P, 0), w: num(r.w, 8, 20000, 120), h: num(r.h, 8, 20000, 60), fill: col(r.fill, 'auto'), al: one(r.al, ['l', 'c', 'r'], 'c') });
        if (ID(r.img)) n.img = r.img;
        if (r.flip) n.flip = true;
        if (/^#/.test(col(r.tint, ''))) n.tint = r.tint;
        if (n.shape === 'image') n.fit = one(r.fit, ['contain', 'cover', 'circle'], 'contain');
        if (n.shape === 'flag') {
            n.stripes = (Array.isArray(r.stripes) ? r.stripes : []).slice(0, 5).map(c => col(c, '#ffffff')).map(c => c[0] === '#' ? c : '#ffffff');
            if (!n.stripes.length) n.stripes = ['#ffffff'];
            n.dir = one(r.dir, ['h', 'v', 'cross', 'img'], 'h');
            if (n.dir === 'cross' && n.stripes.length < 2) n.stripes.push('#2557c9');
            if (Array.isArray(r.sr) && r.sr.length === n.stripes.length) n.sr = r.sr.map(v => num(v, .1, 100, 1));
            if (n.img && n.dir !== 'img') { n.as = num(r.as, .1, 1, .5); n.ax = num(r.ax, 0, 1, .5); n.ay = num(r.ay, 0, 1, .5); }
        }
        if (r.auto) n.auto = true;
        return Object.assign(n, TL.clean(r), n.shape === 'legend' ? LK.cleanLegend(r) : null);
    }
    if (r.t === 'edge') {
        const end = p => {
            if (p && ID(p.id)) { const e = { id: p.id }; if (['l', 'r', 't', 'b'].includes(p.side)) e.side = p.side; return e; }
            return { x: num(p && p.x, -P, P, 0), y: num(p && p.y, -P, P, 0) };
        };
        const e = Object.assign(base, text, { t: 'edge', a: end(r.a), b: end(r.b), mode: one(r.mode, ['straight', 'curve', 'elbow', 'fat'], 'straight'), hA: one(r.hA, Object.keys(HEADS), 'none'), hB: one(r.hB, Object.keys(HEADS), 'arrow'), lt: num(r.lt, .02, .98, .5) });
        if (r.bend && Number.isFinite(+r.bend.t) && Number.isFinite(+r.bend.d)) e.bend = { t: clamp(+r.bend.t, -5, 5), d: clamp(+r.bend.d, -5, 5) };
        if (r.k != null) e.k = num(r.k, -3, 4, .5);
        if (r.fa && !e.a.id) e.fa = true;
        if (r.fb && !e.b.id) e.fb = true;
        if (r.m && Number.isFinite(+r.m.x) && Number.isFinite(+r.m.y)) e.m = { x: num(r.m.x, -P, P, 0), y: num(r.m.y, -P, P, 0) };
        return Object.assign(e, TL.clean(r), LK.cleanLine(r, true));
    }
    if (r.t === 'pen' && Array.isArray(r.pts) && r.pts.length >= 4) {
        const pts = r.pts.slice(0, 8000).map(v => num(v, -P, P, 0));
        if (pts.length % 2) pts.pop();
        return Object.assign(base, { t: 'pen', pts, hB: one(r.hB, Object.keys(HEADS), 'none') }, LK.cleanLine(r));
    }
    return null;
}
function cleanDoc(r) {
    const seen = new Set();
    const items = (Array.isArray(r.items) ? r.items : []).slice(0, 5000).map(cleanItem).filter(i => i && !seen.has(i.id) && seen.add(i.id));
    const nodes = new Set(items.filter(i => i.t === 'node').map(i => i.id));
    return {
        ...LK.cleanDoc(r, items), v: 1, name: String(r.name || 'Без названия').slice(0, 80), bg: /^(none|#[0-9a-f]{3}|#[0-9a-f]{6})$/i.test(r.bg) ? r.bg : '#ffffff',
        items: items.filter(i => i.t !== 'edge' || ((!i.a.id || nodes.has(i.a.id)) && (!i.b.id || nodes.has(i.b.id))))
    };
}
const okImage = d => typeof d === 'string' && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(d);

// ===================== Текст =====================
const mctx = document.createElement('canvas').getContext('2d');
const LH = 1.25;
const fontOf = i => (i.it ? 'italic ' : '') + (i.bo ? 'bold ' : '') + i.fs + 'px ' + FONTS[i.font || 'sans'];
function wrap(i, maxW) {
    mctx.font = fontOf(i);
    const W = t => mctx.measureText(t).width, out = [];
    for (const par of i.text.split('\n')) {
        let line = '';
        for (let word of par.split(/(?<=\s)/)) {
            if (W((line + word).trimEnd()) <= maxW) { line += word; continue; }
            if (line) { out.push(line.trimEnd()); line = ''; }
            while (W(word.trimEnd()) > maxW && word.length > 1) {
                let n = 1;
                while (n < word.length && W(word.slice(0, n + 1)) <= maxW) n++;
                out.push(word.slice(0, n));
                word = word.slice(n);
            }
            line = word;
        }
        out.push(line.trimEnd());
    }
    return out;
}
function textWidth(i, lines) { mctx.font = fontOf(i); return Math.max(0, ...lines.map(l => mctx.measureText(l).width)); }
const captioned = n => n.shape === 'image' || n.shape === 'flag';
// Куда внутри блока помещается текст (координаты относительно блока)
function textBox(n) {
    const { w, h: H } = n, p = 8, own = TL.textBox(n);
    if (own) return own;
    switch (n.shape) {
        case 'text': return { x: 2, y: 0, w: w - 4, h: H };
        case 'legend': return { x: 13, y: 8, w: w - 26, h: n.fs * LH };
        case 'frame': return { x: 10, y: 7, w: w - 20, h: n.fs * LH };
        case 'image': case 'flag': return { x: -40, y: H + 5, w: w + 80, h: n.fs * LH };
        case 'ellipse': return { x: w * .13, y: H * .1, w: w * .74, h: H * .8 };
        case 'diamond': return { x: w * .2, y: H * .2, w: w * .6, h: H * .6 };
        case 'hex': case 'para': return { x: w * .15, y: 5, w: w * .7, h: H - 10 };
        case 'tri': return { x: w * .24, y: H * .42, w: w * .52, h: H * .54 };
        case 'star': return { x: w * .26, y: H * .34, w: w * .48, h: H * .4 };
        case 'shield': return { x: w * .1, y: 6, w: w * .8, h: H * .72 };
        case 'banner': return { x: w * .12, y: 4, w: w * .76, h: H - 8 };
        default: return { x: p, y: 5, w: w - p * 2, h: H - 10 };
    }
}
// Картинка внутри обычного блока стоит сверху, текст под ней
function innerParts(n) {
    const b = textBox(n);
    if (!n.img || captioned(n) || n.shape === 'frame' || n.shape === 'text') return { box: b };
    const th = n.text ? wrap(n, b.w).length * n.fs * LH : 0;
    const ih = Math.max(10, b.h - th - (th ? 4 : 0));
    return { pic: { x: b.x, y: b.y, w: b.w, h: ih }, box: { x: b.x, y: b.y + ih + 4, w: b.w, h: th } };
}
function fitText(n) {
    if (n.t !== 'node') return;
    if (n.shape === 'text') {
        if (n.auto) {
            const L = n.text.split('\n');
            const w = Math.max(24, Math.ceil(textWidth(n, L)) + 6);
            n.x += n.al === 'c' ? (n.w - w) / 2 : n.al === 'r' ? n.w - w : 0;
            n.w = w;
        }
        n.h = Math.max(n.fs * LH, wrap(n, n.w - 4 + .5).length * n.fs * LH);
        return;
    }
    if (captioned(n) || n.shape === 'frame' || n.shape === 'legend') return;
    if (n.fix) return TL.shrink(n);
    if (!n.text) return;
    for (let k = 0; k < 40; k++) {
        const need = wrap(n, textBox(n).w).length * n.fs * LH + (n.img ? 40 : 0);
        if (need <= textBox(n).h + 2) break;
        n.h = Math.ceil(n.h * 1.08 + 4);
    }
}
function drawText(i, lines, x, y, anchor, fill, extra) {
    const t = s('text', Object.assign({ 'font-family': FONTS[i.font || 'sans'], 'font-size': i.fs, 'font-weight': i.bo ? 'bold' : null, 'font-style': i.it ? 'italic' : null, 'text-anchor': anchor, fill }, extra));
    lines.forEach((l, k) => { const ts = s('tspan', { x, y: +(y + i.fs * (LH * k + .97)).toFixed(2) }); ts.textContent = l; t.append(ts); });
    return t;
}

// ===================== Геометрия =====================
function polyPts(n) {
    const w = n.w, H = n.h, own = TL.poly(n);
    if (own) return own;
    switch (n.shape) {
        case 'diamond': return [[w / 2, 0], [w, H / 2], [w / 2, H], [0, H / 2]];
        case 'hex': { const d = Math.min(w * .22, H * .5); return [[d, 0], [w - d, 0], [w, H / 2], [w - d, H], [d, H], [0, H / 2]]; }
        case 'para': { const d = Math.min(w * .18, H * .5); return [[d, 0], [w, 0], [w - d, H], [0, H]]; }
        case 'tri': return [[w / 2, 0], [w, H], [0, H]];
        case 'star': return Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? .46 : 1; return [w / 2 + Math.cos(a) * r * w * .525, H * .553 + Math.sin(a) * r * H * .553]; });
        case 'shield': { const c = [[0, 0], [w, 0]]; for (let k = 0; k <= 10; k++) { const t = k / 10; c.push([w - (w / 2) * t * t, H * .5 + H * .5 * (1 - (1 - t) ** 1.6)]); } for (let k = 9; k >= 0; k--) { const t = k / 10; c.push([(w / 2) * t * t, H * .5 + H * .5 * (1 - (1 - t) ** 1.6)]); } return c; }
        case 'banner': { const d = Math.min(w * .1, H * .5); return [[0, 0], [w, 0], [w - d, H / 2], [w, H], [0, H], [d, H / 2]]; }
        case 'ellipse': return Array.from({ length: 48 }, (_, k) => [w / 2 + Math.cos(k * Math.PI / 24) * w / 2, H / 2 + Math.sin(k * Math.PI / 24) * H / 2]);
        case 'image': if (n.fit === 'circle') { const r = Math.min(w, H) / 2; return Array.from({ length: 48 }, (_, k) => [w / 2 + Math.cos(k * Math.PI / 24) * r, H / 2 + Math.sin(k * Math.PI / 24) * r]); }
    }
    // Подпись под флагом и картинкой: стрелка снизу упирается в неё, а не перечёркивает
    const B = captioned(n) && n.text ? H + 5 + wrap(n, textBox(n).w).length * n.fs * LH : H;
    return [[0, 0], [w, 0], [w, B], [0, B]];
}
const center = n => ({ x: n.x + n.w / 2, y: n.y + n.h / 2 });
// Самая дальняя точка контура блока на луче из (ox,oy)
function boundary(n, ox, oy, dx, dy) {
    const P = polyPts(n), L = Math.hypot(dx, dy) || 1;
    dx /= L; dy /= L;
    let best = -1;
    for (let k = 0; k < P.length; k++) {
        const ax = n.x + P[k][0], ay = n.y + P[k][1], q = P[(k + 1) % P.length], ex = n.x + q[0] - ax, ey = n.y + q[1] - ay;
        const den = dx * ey - dy * ex;
        if (Math.abs(den) < 1e-9) continue;
        const t = ((ax - ox) * ey - (ay - oy) * ex) / den, u = ((ax - ox) * dy - (ay - oy) * dx) / den;
        if (u >= -1e-6 && u <= 1 + 1e-6 && t > best) best = t;
    }
    if (best < 0) return { x: ox, y: oy };
    if (captioned(n) && n.text && dy > 0) { // стрелка обходит подпись под картинкой или флагом
        const t = textBox(n), L = wrap(n, t.w), hw = textWidth(n, L) / 2 + 5, bot = n.y + t.y + L.length * n.fs * LH + 3, cx = n.x + n.w / 2;
        const tb = (bot - oy) / dy, ts = dx ? (cx + Math.sign(dx) * hw - ox) / dx : Infinity, ys = oy + dy * ts;
        if (Math.abs(ox + dx * tb - cx) <= hw) best = Math.max(best, tb);
        else if (ys > n.y + n.h && ys < bot) best = Math.max(best, ts);
    }
    best += (n.stroke === 'none' ? 0 : n.sw / 2) + 1;
    return { x: ox + dx * best, y: oy + dy * best };
}
const SIDE = { l: [-1, 0], r: [1, 0], t: [0, -1], b: [0, 1] };
function anchor(n, side) { const c = center(n), d = SIDE[side]; return boundary(n, c.x, c.y, d[0], d[1]); }
function autoSides(A, B, pa, pb) {
    const ra = A || { x: pa.x, y: pa.y, w: 0, h: 0 }, rb = B || { x: pb.x, y: pb.y, w: 0, h: 0 };
    const gx = Math.max(rb.x - ra.x - ra.w, ra.x - rb.x - rb.w), gy = Math.max(rb.y - ra.y - ra.h, ra.y - rb.y - rb.h);
    if (gx >= gy) return pb.x >= pa.x ? ['r', 'l'] : ['l', 'r'];
    return pb.y >= pa.y ? ['b', 't'] : ['t', 'b'];
}
function roundCorners(P, r) {
    P = P.filter((p, k) => !k || Math.hypot(p.x - P[k - 1].x, p.y - P[k - 1].y) > .5);
    const out = [P[0]];
    for (let k = 1; k < P.length - 1; k++) {
        const a = P[k - 1], c = P[k], b = P[k + 1], la = Math.hypot(a.x - c.x, a.y - c.y), lb = Math.hypot(b.x - c.x, b.y - c.y), q = Math.min(r, la / 2, lb / 2);
        const p1 = { x: c.x + (a.x - c.x) / la * q, y: c.y + (a.y - c.y) / la * q }, p2 = { x: c.x + (b.x - c.x) / lb * q, y: c.y + (b.y - c.y) / lb * q };
        for (let j = 0; j <= 6; j++) { const t = j / 6, m = 1 - t; out.push({ x: m * m * p1.x + 2 * m * t * c.x + t * t * p2.x, y: m * m * p1.y + 2 * m * t * c.y + t * t * p2.y }); }
    }
    if (P.length > 1) out.push(P[P.length - 1]);
    return out;
}
function elbow(pa, da, pb, db, k) {
    if (da[1]) { // вертикальный выход: считаем то же самое с переставленными осями
        const f = p => ({ x: p.y, y: p.x }), r = elbow(f(pa), [da[1], da[0]], f(pb), [db[1], db[0]], k);
        return { pts: r.pts.map(f), mid: r.mid && f(r.mid), axis: r.axis && 'y' };
    }
    const S = 22, A = { x: pa.x + da[0] * S, y: pa.y };
    if (db[0]) {
        if (db[0] === da[0]) { const X = da[0] > 0 ? Math.max(pa.x, pb.x) + S : Math.min(pa.x, pb.x) - S; return { pts: [pa, { x: X, y: pa.y }, { x: X, y: pb.y }, pb] }; }
        if ((pb.x - pa.x) * da[0] > 8) { const X = pa.x + (pb.x - pa.x) * (k == null ? .5 : k); return { pts: [pa, { x: X, y: pa.y }, { x: X, y: pb.y }, pb], mid: { x: X, y: (pa.y + pb.y) / 2 }, axis: 'x' }; }
        const B = { x: pb.x + db[0] * S, y: pb.y }, Y = (pa.y + pb.y) / 2;
        return { pts: [pa, A, { x: A.x, y: Y }, { x: B.x, y: Y }, B, pb] };
    }
    if ((pb.x - pa.x) * da[0] > 0 && (pa.y - pb.y) * db[1] > 0) return { pts: [pa, { x: pb.x, y: pa.y }, pb] };
    const B = { x: pb.x, y: pb.y + db[1] * S };
    return { pts: [pa, A, { x: A.x, y: B.y }, B, pb] };
}
function bendPoint(ca, cb, bend) {
    const dx = cb.x - ca.x, dy = cb.y - ca.y;
    return { x: ca.x + dx * bend.t - dy * bend.d, y: ca.y + dy * bend.t + dx * bend.d };
}
// Сдвиг для нескольких изогнутых или ломаных стрелок между одними блоками, чтобы не ложились друг на друга
function spread(e, A, B) {
    if (!A || !B || e.bend || e.m) return 0;
    const same = doc.items.filter(i => i.t === 'edge' && i.mode === e.mode && !i.bend && !i.m && !i.hid && ((i.a.id === A.id && i.b.id === B.id && i.a.side === e.a.side && i.b.side === e.b.side) || (i.a.id === B.id && i.b.id === A.id && i.a.side === e.b.side && i.b.side === e.a.side)));
    return same.length < 2 ? 0 : (same.indexOf(e) - (same.length - 1) / 2) * Math.min(26, Math.min(A.w, A.h, B.w, B.h) / (same.length + .5));
}
const slide = (p, side, o) => SIDE[side][0] ? { x: p.x, y: p.y + o } : { x: p.x + o, y: p.y };
// Полная линия стрелки: точки, середина для «ручки» изгиба
function edgeGeom(e) {
    const A = e.a.id && byId(e.a.id), B = e.b.id && byId(e.b.id);
    let ca = A ? center(A) : e.a, cb = B ? center(B) : e.b;
    const sa = A && e.a.side && anchor(A, e.a.side), sb = B && e.b.side && anchor(B, e.b.side);
    const from = (N, c, side, tx, ty) => side || (N ? boundary(N, c.x, c.y, tx - c.x, ty - c.y) : { x: c.x, y: c.y });
    if (e.mode === 'elbow') {
        const [x, y] = autoSides(A, B, ca, cb), a = e.a.side || x, b = e.b.side || y;
        const o = spread(e, A, B), p1 = A ? slide(anchor(A, a), a, o) : e.a, p2 = B ? slide(anchor(B, b), b, o) : e.b, ax = SIDE[a][0] ? 'x' : 'y';
        const r = elbow(p1, SIDE[a], p2, SIDE[b], e.m && Math.abs(p2[ax] - p1[ax]) > 4 ? clamp((e.m[ax] - p1[ax]) / (p2[ax] - p1[ax]), -3, 4) : e.k);
        return { pts: roundCorners(r.pts, 9), mid: r.mid, axis: r.axis, ends: [r.pts[0], r.pts[r.pts.length - 1]] };
    }
    if (e.bend || e.m) {
        const M = e.m || bendPoint(sa || ca, sb || cb, e.bend);
        let C = { x: 2 * M.x - (ca.x + cb.x) / 2, y: 2 * M.y - (ca.y + cb.y) / 2 };
        const pa = from(A, ca, sa, C.x, C.y), pb = from(B, cb, sb, C.x, C.y);
        C = { x: 2 * M.x - (pa.x + pb.x) / 2, y: 2 * M.y - (pa.y + pb.y) / 2 };
        const pts = [];
        for (let k = 0; k <= 40; k++) { const t = k / 40, m = 1 - t; pts.push({ x: m * m * pa.x + 2 * m * t * C.x + t * t * pb.x, y: m * m * pa.y + 2 * m * t * C.y + t * t * pb.y }); }
        return { pts, mid: M };
    }
    if (e.mode === 'curve') {
        const [x, y] = autoSides(A, B, ca, cb), a = SIDE[e.a.side || x], b = SIDE[e.b.side || y];
        const o = spread(e, A, B), pa = A ? slide(anchor(A, e.a.side || x), e.a.side || x, o) : e.a, pb = B ? slide(anchor(B, e.b.side || y), e.b.side || y, o) : e.b, L = Math.max(30, Math.hypot(pb.x - pa.x, pb.y - pa.y) * .42);
        const p1 = { x: pa.x + a[0] * L, y: pa.y + a[1] * L }, p2 = { x: pb.x + b[0] * L, y: pb.y + b[1] * L }, pts = [];
        for (let k = 0; k <= 48; k++) { const t = k / 48, m = 1 - t, q = (u, v, w, z) => m * m * m * u + 3 * m * m * t * v + 3 * m * t * t * w + t * t * t * z; pts.push({ x: q(pa.x, p1.x, p2.x, pb.x), y: q(pa.y, p1.y, p2.y, pb.y) }); }
        return { pts, mid: pts[24] };
    }
    if (A && B && !sa && !sb) { // несколько прямых стрелок между одними блоками не накладываем друг на друга
        const same = doc.items.filter(i => i.t === 'edge' && i.mode === e.mode && !i.bend && !i.m && !i.a.side && !i.b.side && ((i.a.id === A.id && i.b.id === B.id) || (i.a.id === B.id && i.b.id === A.id)));
        if (same.length > 1) {
            const f = A.id < B.id ? 1 : -1, L = Math.hypot(cb.x - ca.x, cb.y - ca.y) || 1, gap = Math.min(e.mode === 'fat' ? 40 : 26, Math.min(A.w, A.h, B.w, B.h) / same.length);
            const o = (same.indexOf(e) - (same.length - 1) / 2) * gap * f, nx = -(cb.y - ca.y) / L * o, ny = (cb.x - ca.x) / L * o;
            ca = { x: ca.x + nx, y: ca.y + ny }; cb = { x: cb.x + nx, y: cb.y + ny };
        }
    }
    const ta = sb || cb, tb = sa || ca, pa = from(A, ca, sa, ta.x, ta.y), pb = from(B, cb, sb, tb.x, tb.y);
    return { pts: [pa, pb], mid: { x: (pa.x + pb.x) / 2, y: (pa.y + pb.y) / 2 } };
}
// Изгиб относительно концов, при котором линия пройдёт через точку p
function bendAt(e, p) {
    const end = q => q.id ? (q.side ? anchor(byId(q.id), q.side) : center(byId(q.id))) : q, A = end(e.a), B = end(e.b);
    const dx = B.x - A.x, dy = B.y - A.y, L2 = dx * dx + dy * dy || 1;
    return { t: clamp(((p.x - A.x) * dx + (p.y - A.y) * dy) / L2, -5, 5), d: clamp(((p.y - A.y) * dx - (p.x - A.x) * dy) / L2, -5, 5), L: Math.sqrt(L2) };
}
const elbowAt = (g, p) => { const [a, b] = g.ends, k = g.axis; return k && Math.abs(b[k] - a[k]) > 4 ? (p[k] - a[k]) / (b[k] - a[k]) : null; };
// Отвязать (on) или снова привязать начало 'a', конец 'b' или середину 'm'. Линия при этом не меняется
function freeEnd(e, k, on) {
    const g = edgeGeom(e), mid = g.mid;
    if (k === 'm') {
        if (on && !e.m) { const P = g.pts, L = lengths(P), q = mid || at(P, L, L[L.length - 1] / 2); e.m = { x: f1(q.x), y: f1(q.y) }; delete e.bend; delete e.k; }
        else if (!on && e.m) {
            if (e.mode === 'elbow') { const v = elbowAt(g, e.m); if (v != null) e.k = clamp(v, .04, .96); } else { const { t, d } = bendAt(e, e.m); e.bend = { t, d }; }
            delete e.m;
        }
        return;
    }
    if (!on) { delete e['f' + k]; return; }
    e['f' + k] = true;
    if (!e[k].id) return;
    const q = g.pts[k === 'a' ? 0 : g.pts.length - 1];
    e[k] = { x: f1(q.x), y: f1(q.y) };
    if (e.bend && mid) { const { t, d } = bendAt(e, mid); e.bend = { t, d }; }
}
function lengths(P) { const L = [0]; for (let k = 1; k < P.length; k++) L.push(L[k - 1] + Math.hypot(P[k].x - P[k - 1].x, P[k].y - P[k - 1].y)); return L; }
function at(P, L, d) {
    d = clamp(d, 0, L[L.length - 1]);
    let k = 1;
    while (k < P.length - 1 && L[k] < d) k++;
    const seg = L[k] - L[k - 1] || 1, t = (d - L[k - 1]) / seg;
    return { x: P[k - 1].x + (P[k].x - P[k - 1].x) * t, y: P[k - 1].y + (P[k].y - P[k - 1].y) * t };
}
function cut(P, L, d0, d1) {
    const T = L[L.length - 1];
    if (T - d1 - d0 <= .5) return [at(P, L, T / 2), at(P, L, T / 2 + .1)];
    return [at(P, L, d0), ...P.filter((_, k) => L[k] > d0 && L[k] < T - d1), at(P, L, T - d1)];
}
const f1 = v => +v.toFixed(1);
const toD = P => 'M' + P.map(p => f1(p.x) + ' ' + f1(p.y)).join('L');
const dashOf = i => i.dash === 'dash' ? `${4 + i.sw * 2.5} ${3 + i.sw * 1.8}` : i.dash === 'dot' ? `0.1 ${2 + i.sw * 2}` : null;
const penPts = p => { const o = []; for (let k = 0; k < p.pts.length; k += 2) o.push({ x: p.pts[k], y: p.pts[k + 1] }); return o; };

// ===================== Рисование элементов (общее для экрана и экспорта) =====================
function drawNode(n, ctx) {
    if (n.shape === 'legend') return LK.drawLegend(n, ctx);
    const bg = ctx.bg, g = s('g', { opacity: n.op < 1 ? n.op : null }), W = n.w, H = n.h;
    const fill = n.fill === 'auto' ? (lum(bg) > .22 ? '#ffffff' : '#262626') : n.fill;
    const stroke = n.stroke === 'auto' ? (lum(bg) > .22 ? '#4a4a4a' : '#a8a8a8') : n.stroke;
    const st = { stroke: stroke === 'none' || !n.sw ? 'none' : stroke, 'stroke-width': n.sw, 'stroke-dasharray': dashOf(n), 'stroke-linecap': n.dash === 'dot' ? 'round' : null, 'stroke-linejoin': 'round' };
    let textBg = fill === 'none' ? bg : fill;
    const hol = TL.hollow(n), body = fill !== 'none' ? fill : hol ? 'none' : 'transparent';
    const pic = (r, fit, clip) => {
        const src = ctx.img(n.img);
        if (!src) { g.append(s('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: '#8884', stroke: '#888', 'stroke-dasharray': '4 4' })); return; }
        let filter = null;
        if (n.tint && n.shape !== 'flag') { // светлота картинки остаётся, цвет заменяется, как у юнитов в /editor/
            const id = ctx.pre + 't' + n.id, c = n.tint.length < 6 ? n.tint.slice(1).split('').map(q => q + q) : n.tint.slice(1).match(/../g);
            g.append(s('filter', { id, 'color-interpolation-filters': 'sRGB' }, s('feColorMatrix', { type: 'matrix', values: c.map(q => { const v = parseInt(q, 16) / 255; return [.299, .587, .114].map(z => (z * v * 1.15).toFixed(4)).join(' ') + ` 0 ${(v * .15).toFixed(4)}`; }).join(' ') + ' 0 0 0 1 0' })));
            filter = `url(#${id})`;
        }
        g.append(s('image', { filter, transform: n.flip && n.shape !== 'flag' ? `translate(${2 * r.x + r.w} 0) scale(-1 1)` : null, x: r.x, y: r.y, width: r.w, height: r.h, href: src, preserveAspectRatio: fit === 'contain' ? 'xMidYMid meet' : fit === 'fill' ? 'none' : 'xMidYMid slice', 'clip-path': clip }));
    };
    if (n.shape === 'image') {
        if (fill !== 'none') g.append(s('rect', { width: W, height: H, fill }));
        if (n.fit === 'circle') {
            const cid = ctx.pre + n.id, r = Math.min(W, H) / 2;
            g.append(s('clipPath', { id: cid }, s('circle', { cx: W / 2, cy: H / 2, r })));
            pic({ x: 0, y: 0, w: W, h: H }, 'cover', `url(#${cid})`);
            g.append(s('circle', Object.assign({ cx: W / 2, cy: H / 2, r, fill: 'none' }, st)));
        } else {
            pic({ x: 0, y: 0, w: W, h: H }, n.fit);
            g.append(s('rect', Object.assign({ width: W, height: H, fill: 'none' }, st)));
        }
        textBg = bg;
    } else if (n.shape === 'flag') {
        const c = n.stripes, q = c.length;
        if (n.dir === 'img') pic({ x: 0, y: 0, w: W, h: H }, 'fill');
        else if (n.dir === 'cross') {
            const t = H * .2, vx = W * .32;
            g.append(s('rect', { width: W, height: H, fill: c[0] }), s('path', { d: `M0 ${H / 2}H${W}M${vx} 0V${H}`, stroke: c[1], 'stroke-width': t * 1.3 }));
            if (c[2]) g.append(s('path', { d: `M0 ${H / 2}H${W}M${vx} 0V${H}`, stroke: c[2], 'stroke-width': t * .6 }));
        } else {
            const sr = n.sr || c.map(() => 1), sum = sr.reduce((x, y) => x + y, 0), T = n.dir === 'h' ? H : W;
            let from = 0;
            c.forEach((col, k) => {
                const p = f1(T * from / sum), z = f1(T * sr[k] / sum + (k < q - 1 ? .5 : 0));
                g.append(s('rect', n.dir === 'h' ? { y: p, width: W, height: z, fill: col } : { x: p, width: z, height: H, fill: col }));
                from += sr[k];
            });
        }
        if (n.img && n.dir !== 'img') { const w = W * n.as, hh = H * n.as; pic({ x: f1(W * n.ax - w / 2), y: f1(H * n.ay - hh / 2), w: f1(w), h: f1(hh) }, 'contain'); }
        g.append(s('rect', Object.assign({ width: W, height: H, fill: 'none' }, st)));
        textBg = bg;
    } else if (n.shape === 'frame') {
        g.append(s('rect', Object.assign({ width: W, height: H, rx: 6, fill: fill === 'none' ? (stroke === 'none' ? '#888' : stroke) : fill, 'fill-opacity': fill === 'none' ? .06 : .22, 'pointer-events': 'none' }, st)));
        g.append(s('rect', { width: W, height: H, fill: 'none', stroke: 'transparent', 'stroke-width': 14, 'pointer-events': 'stroke', 'data-hit': 1 }));
        textBg = bg;
    } else if (n.shape === 'text') {
        g.append(s('rect', Object.assign({ x: -4, y: -2, width: W + 8, height: H + 4, rx: 3, fill: fill === 'none' ? 'transparent' : fill }, st)));
    } else if (n.shape === 'rect' || n.shape === 'round' || n.shape === 'pill') {
        g.append(s('rect', Object.assign({ width: W, height: H, rx: n.shape === 'rect' ? null : n.shape === 'round' ? Math.min(12, W / 4, H / 4) : Math.min(W, H) / 2, fill: body }, st)));
    } else if (n.shape === 'ellipse') {
        g.append(s('ellipse', Object.assign({ cx: W / 2, cy: H / 2, rx: W / 2, ry: H / 2, fill: body }, st)));
    } else {
        g.append(s('path', Object.assign({ d: toD(polyPts(n).map(p => ({ x: p[0], y: p[1] }))) + 'Z', fill: body }, st)));
    }
    if (hol) g.append(TL.hit(n));
    const { pic: pr, box } = innerParts(n);
    if (pr) pic(pr, 'contain');
    if (n.text) {
        const L = n.shape === 'frame' ? [n.text.replace(/\n/g, ' ')] : wrap(n, box.w + .5), th = L.length * n.fs * LH;
        const y = captioned(n) || n.shape === 'text' || n.shape === 'frame' ? box.y : box.y + (box.h - th) * TL.va(n);
        const x = n.al === 'l' ? box.x : n.al === 'r' ? box.x + box.w : box.x + box.w / 2;
        g.append(drawText(n, L, f1(x), y, n.al === 'l' ? 'start' : n.al === 'r' ? 'end' : 'middle', ink(n.color, textBg)));
    }
    return g;
}
const headLen = sw => 7 + sw * 2.6;
function drawHead(type, P, L, atEnd, color, sw, bg) {
    if (type === 'none') return null;
    const T = L[L.length - 1], tip = atEnd ? P[P.length - 1] : P[0], len = Math.min(headLen(sw), T * .6), back = at(P, L, atEnd ? T - len : len);
    const d = Math.hypot(tip.x - back.x, tip.y - back.y) || 1, ux = (tip.x - back.x) / d, uy = (tip.y - back.y) / d, w = len * .48;
    const p = (a, b) => ({ x: tip.x - ux * a - uy * b, y: tip.y - uy * a + ux * b });
    if (type === 'arrow') return s('path', { d: toD([tip, p(len, w), p(len * .8, 0), p(len, -w)]) + 'Z', fill: color });
    if (type === 'open') return s('path', { d: toD([p(len, w), tip, p(len, -w)]), fill: 'none', stroke: color, 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    if (type === 'circle') { const c = p(len * .4, 0); return s('circle', { cx: f1(c.x), cy: f1(c.y), r: f1(len * .4), fill: bg, stroke: color, 'stroke-width': Math.min(sw, 4) }); }
    if (type === 'diamond') return s('path', { d: toD([tip, p(len * .6, w * .8), p(len * 1.2, 0), p(len * .6, -w * .8)]) + 'Z', fill: color });
    return s('path', { d: toD([p(sw / 2, w), p(sw / 2, -w)]), stroke: color, 'stroke-width': sw + 1, 'stroke-linecap': 'round' });
}
const headTrim = (type, sw) => ({ none: 0, arrow: headLen(sw) * .75, open: sw / 2, circle: headLen(sw) * .8, diamond: headLen(sw) * .8, bar: sw / 2 })[type];
const fatW = e => 8 + e.sw * 5;
function drawLine(e, P, ctx) {
    const g = s('g', { opacity: e.op < 1 ? e.op : null }), L = lengths(P), T = L[L.length - 1], color = ink(e.stroke === 'none' ? 'auto' : e.stroke, ctx.bg);
    if (LK.body(e, P, color, ctx, g)) { /* свой вид из looks.js */ } else if (e.mode === 'fat') {
        const w = fatW(e), hl = Math.min(w * 1.5, T * .5), N = 28, lft = [], rgt = [];
        for (let k = 0; k <= N; k++) {
            const d = (T - hl) * k / N, p = at(P, L, d), q0 = at(P, L, d - 2), q1 = at(P, L, d + 2), m = Math.hypot(q1.x - q0.x, q1.y - q0.y) || 1;
            const hw = w * (.34 + .16 * k / N), nx = -(q1.y - q0.y) / m * hw, ny = (q1.x - q0.x) / m * hw;
            lft.push({ x: p.x + nx, y: p.y + ny }); rgt.unshift({ x: p.x - nx, y: p.y - ny });
        }
        const tip = P[P.length - 1], b = at(P, L, T - hl), m = Math.hypot(tip.x - b.x, tip.y - b.y) || 1, nx = -(tip.y - b.y) / m * w * .98, ny = (tip.x - b.x) / m * w * .98;
        g.append(s('path', { d: toD([...lft, { x: b.x + nx, y: b.y + ny }, tip, { x: b.x - nx, y: b.y - ny }, ...rgt]) + 'Z', fill: color, stroke: contrast(color), 'stroke-opacity': .55, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }));
    } else {
        const Q = cut(P, L, headTrim(e.hA || 'none', e.sw), headTrim(e.hB || 'none', e.sw));
        g.append(s('path', { d: toD(Q), fill: 'none', stroke: color, 'stroke-width': e.sw, 'stroke-dasharray': dashOf(e), 'stroke-linecap': e.dash === 'dash' ? 'butt' : 'round', 'stroke-linejoin': 'round' }));
        const hA = e.hA && drawHead(e.hA, P, L, false, color, e.sw, ctx.bg), hB = drawHead(e.hB || 'none', P, L, true, color, e.sw, ctx.bg);
        if (hA) g.append(hA);
        if (hB) g.append(hB);
    }
    LK.rim(e, g);
    if (ctx.hit) g.append(s('path', { d: toD(P), fill: 'none', stroke: 'transparent', 'stroke-width': Math.max(e.mode === 'fat' ? fatW(e) : LK.reach(e, 0) * 1.4, e.sw + (isTouch ? 26 : 14)) }));
    if (e.mark) g.append(LK.mark(e, P));
    if (e.t === 'edge' && e.text && (e.lm === 'plate' || e.lm === 'halo')) g.append(LK.label(e, P, L, color, ctx));
    else if (e.t === 'edge' && e.text && e.lm === 'along') g.append(TL.drawAlong(e, P, L, color, ctx, labelBg(at(P, L, T * e.lt), ctx.bg)));
    else if (e.t === 'edge' && e.text) {
        const b = labelBox(e, P, L), t = s('g', { 'data-label': 1 });
        if (e.mode !== 'fat') t.append(s('rect', { x: f1(b.x), y: f1(b.y), width: f1(b.w), height: f1(b.h), rx: 3, fill: labelBg({ x: b.x + b.w / 2, y: b.y + b.h / 2 }, ctx.bg), 'fill-opacity': ctx.clear ? 0 : 1 }));
        else t.append(s('rect', { x: f1(b.x), y: f1(b.y), width: f1(b.w), height: f1(b.h), fill: 'transparent' }));
        const c = e.mode === 'fat' ? ink(e.color, color) : ink(e.color, ctx.bg), halo = e.mode === 'fat' ? color : contrast(c);
        t.append(drawText(e, b.lines, f1(b.x + b.w / 2), b.y + 2, 'middle', c, ctx.clear || e.mode === 'fat' ? { stroke: halo, 'stroke-width': 3, 'stroke-linejoin': 'round', 'paint-order': 'stroke' } : null));
        g.append(t);
    }
    return g;
}
// Цвет под подписью: если она лежит на рамке, смешиваем фон с её заливкой
function labelBg(p, bg) {
    const hex = c => (c.length < 6 ? c.slice(1, 4).split('').map(x => x + x) : [c.slice(1, 3), c.slice(3, 5), c.slice(5, 7)]).map(x => parseInt(x, 16));
    for (const n of doc.items) if (n.shape === 'frame' && !n.hid && p.x > n.x && p.y > n.y && p.x < n.x + n.w && p.y < n.y + n.h) {
        const f = n.fill === 'auto' ? (lum(bg) > .22 ? '#ffffff' : '#262626') : n.fill === 'none' ? (n.stroke === 'none' ? '#888888' : n.stroke === 'auto' ? (lum(bg) > .22 ? '#4a4a4a' : '#a8a8a8') : n.stroke) : n.fill, k = (n.fill === 'none' ? .06 : .22) * n.op, a = hex(bg), b = hex(f);
        bg = '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join('');
    }
    return bg;
}
function labelBox(e, P, L) {
    if (e.lm === 'along') return TL.alongBox(e, P, L);
    const p = at(P, L, L[L.length - 1] * e.lt), lines = wrap(e, 240), w = textWidth(e, lines) + 10, H = lines.length * e.fs * LH + 4;
    return LK.labelBox(e, { x: p.x - w / 2, y: p.y - H / 2, w, h: H, lines });
}
const geomOf = i => i.t === 'pen' ? { pts: penPts(i) } : edgeGeom(i);
function boxOf(i, forExport) {
    if (i.t === 'node') {
        const b = { x: i.x, y: i.y, x2: i.x + i.w, y2: i.y + i.h };
        if (forExport && i.stroke !== 'none') { const q = i.sw / 2; b.x -= q; b.y -= q; b.x2 += q; b.y2 += q; }
        if (forExport && i.text && captioned(i)) { const t = textBox(i), L = wrap(i, t.w), w = textWidth(i, L) / 2; b.y2 = Math.max(b.y2, i.y + t.y + L.length * i.fs * LH); const c = i.x + i.w / 2; b.x = Math.min(b.x, c - w); b.x2 = Math.max(b.x2, c + w); }
        return b;
    }
    const P = geomOf(i).pts, q = forExport ? LK.reach(i, i.mode === 'fat' ? fatW(i) : headLen(i.sw) * .6) : 0;
    const b = { x: Infinity, y: Infinity, x2: -Infinity, y2: -Infinity };
    P.forEach(p => { b.x = Math.min(b.x, p.x - q); b.y = Math.min(b.y, p.y - q); b.x2 = Math.max(b.x2, p.x + q); b.y2 = Math.max(b.y2, p.y + q); });
    if (forExport && i.text) { const l = labelBox(i, P, lengths(P)); b.x = Math.min(b.x, l.x); b.y = Math.min(b.y, l.y); b.x2 = Math.max(b.x2, l.x + l.w); b.y2 = Math.max(b.y2, l.y + l.h); }
    return b;
}
function bounds(list, forExport) {
    const b = { x: Infinity, y: Infinity, x2: -Infinity, y2: -Infinity };
    list.forEach(i => { const q = boxOf(i, forExport); b.x = Math.min(b.x, q.x); b.y = Math.min(b.y, q.y); b.x2 = Math.max(b.x2, q.x2); b.y2 = Math.max(b.y2, q.y2); });
    return b;
}

// ===================== Отрисовка на экране =====================
const cache = new Map();
function blobUrl(id) {
    if (blobs[id]) return blobs[id];
    const d = images[id];
    if (!d) return null;
    const [head, body] = d.split(','), bin = atob(body), arr = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
    return (blobs[id] = URL.createObjectURL(new Blob([arr], { type: head.slice(5, head.indexOf(';')) })));
}
let raf = 0;
const render = () => { if (!raf) raf = requestAnimationFrame(paint); };
function paint() {
    raf = 0;
    const bg = bgColor(), ctx = { bg, img: blobUrl, hit: true, pre: 'c-', clear: doc.bg === 'none' }, alive = new Set();
    cv.style.backgroundColor = doc.bg === 'none' ? '' : doc.bg;
    cv.classList.toggle('checker', doc.bg === 'none');
    world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.z})`);
    let prev = null;
    for (const i of doc.items) {
        if (i.hid) continue;
        alive.add(i.id);
        let key, tr = null, geom;
        if (i.t === 'node') {
            tr = `translate(${f1(i.x)} ${f1(i.y)})`;
            const { x, y, g, ...rest } = i;
            key = bg + JSON.stringify(rest) + (i.img && images[i.img] ? 1 : 0);
        } else {
            geom = geomOf(i);
            const { a, b, pts, g, ...rest } = i;
            key = bg + doc.bg + JSON.stringify(rest) + toD(geom.pts) + (i.t === 'edge' && i.text ? labelBg(at(geom.pts, lengths(geom.pts), lengths(geom.pts).pop() * i.lt), bg) : '');
        }
        let c = cache.get(i.id);
        if (!c || c.key !== key) {
            const el = i.t === 'node' ? drawNode(i, ctx) : drawLine(i, geom.pts, ctx);
            el.setAttribute('data-id', i.id);
            if (i.lock) el.setAttribute('pointer-events', 'none');
            if (c) c.el.replaceWith(el);
            c = { key, el };
            cache.set(i.id, c);
        }
        if (tr && c.tr !== tr) { c.el.setAttribute('transform', tr); c.tr = tr; }
        const next = prev ? prev.nextSibling : world.firstChild;
        if (next !== c.el) world.insertBefore(c.el, next);
        prev = c.el;
    }
    for (const [id, c] of cache) if (!alive.has(id)) { c.el.remove(); cache.delete(id); }
    // Сетка
    const step = 20 * view.z * (view.z < .35 ? 5 : view.z < .8 ? 2 : 1), gp = $('gridP');
    $('gridR').style.display = grid ? '' : 'none';
    gp.setAttribute('width', step); gp.setAttribute('height', step);
    gp.setAttribute('patternTransform', `translate(${view.x} ${view.y})`);
    paintUi();
    $('zoomVal').textContent = Math.round(view.z * 100) + '%';
    if (editing) placeEditor();
}
const X = x => x * view.z + view.x, Y = y => y * view.z + view.y;
const HANDLES = [['nw', 0, 0], ['n', .5, 0], ['ne', 1, 0], ['e', 1, .5], ['se', 1, 1], ['s', .5, 1], ['sw', 0, 1], ['w', 0, .5]];
// Ручка изгиба не должна закрывать подпись, если та стоит на том же месте
function bendShift(e, g) {
    if (!e.text) return 0;
    const b = labelBox(e, g.pts, lengths(g.pts)), m = 12 / view.z;
    return g.mid.x > b.x - m && g.mid.x < b.x + b.w + m && g.mid.y > b.y - m && g.mid.y < b.y + b.h + m ? (b.y + b.h - g.mid.y) * view.z + 13 : 0;
}
function paintUi() {
    const A = '#3b7bf0', out = [], one = sel.size === 1 ? selected()[0] : null, R = isTouch ? 7 : 5;
    const dot = (x, y, attrs, fill) => out.push(s('g', attrs, s('circle', { cx: x, cy: y, r: isTouch ? 18 : 10, fill: 'transparent' }), s('circle', { cx: x, cy: y, r: R, fill: fill || '#fff', stroke: A, 'stroke-width': 1.5 })));
    const box = (n, w) => out.push(s('rect', { x: X(n.x) - 2, y: Y(n.y) - 2, width: n.w * view.z + 4, height: n.h * view.z + 4, fill: 'none', stroke: A, 'stroke-width': w || 1.5, 'pointer-events': 'none' }));
    if (!editing) selected().forEach(i => {
        if (i.hid) return;
        if (i.t === 'node') box(i);
        else if (!one || i.t === 'pen') { const b = boxOf(i, true); out.push(s('rect', { x: X(b.x), y: Y(b.y), width: (b.x2 - b.x) * view.z, height: (b.y2 - b.y) * view.z, fill: 'none', stroke: A, 'stroke-dasharray': '4 3', 'pointer-events': 'none' })); }
    });
    const busy = drag && drag.type !== 'maybe';
    if (hover && !busy && tool !== 'pan') { const n = byId(hover); if (n && !sel.has(n.id) && n.t === 'node' && !n.lock) box(n, 1); }
    if (one && !editing && !one.lock && !one.hid && (!busy || drag.type === 'resize')) {
        if (one.t === 'node' && one.shape !== 'legend') HANDLES.forEach(([k, a, b]) => {
            const big = isTouch ? 110 : 44, ox = isTouch ? (a * 2 - 1) * 12 : 0, oy = isTouch ? (b * 2 - 1) * 12 : 0;
            if ((one.shape === 'text' && a === .5) || ((a === .5 && one.w * view.z < big) || (b === .5 && one.h * view.z < big))) return;
            out.push(s('g', { 'data-h': k, style: `cursor:${{ nw: 'nwse', se: 'nwse', ne: 'nesw', sw: 'nesw', n: 'ns', s: 'ns', e: 'ew', w: 'ew' }[k]}-resize` },
                s('rect', { x: X(one.x + one.w * a) + ox - (isTouch ? 15 : 8), y: Y(one.y + one.h * b) + oy - (isTouch ? 15 : 8), width: isTouch ? 30 : 16, height: isTouch ? 30 : 16, fill: 'transparent' }),
                s('rect', { x: X(one.x + one.w * a) + (a * 2 - 1) * 2 - R + 1, y: Y(one.y + one.h * b) + (b * 2 - 1) * 2 - R + 1, width: R * 2 - 2, height: R * 2 - 2, fill: '#fff', stroke: A, 'stroke-width': 1.5 })));
        });
    }
    if (one && one.t === 'edge' && !one.lock && !one.hid && !editing) {
        const g = edgeGeom(one), P = g.pts;
        dot(X(P[0].x), Y(P[0].y), { 'data-end': 'a', style: 'cursor:move' });
        dot(X(P[P.length - 1].x), Y(P[P.length - 1].y), { 'data-end': 'b', style: 'cursor:move' });
        if (g.mid) dot(X(g.mid.x), Y(g.mid.y) + bendShift(one, g), { 'data-bend': 1, style: 'cursor:grab' }, '#ffd54a');
    }
    // Точки, из которых тянут стрелку
    const src = tool === 'select' && !busy && !editing && (one && one.t === 'node' ? one : hover && byId(hover));
    if (src && src.t === 'node' && !src.lock && src.shape !== 'frame') {
        const o = isTouch ? 38 : 20, c = center(src);
        [['l', X(src.x) - o, Y(c.y)], ['r', X(src.x + src.w) + o, Y(c.y)], ['t', X(c.x), Y(src.y) - o], ['b', X(c.x), Y(src.y + src.h) + o]].forEach(([k, x, y]) => {
            const g = s('g', { 'data-new': src.id, 'data-side': k, style: 'cursor:crosshair' }, s('title', {}), s('circle', { cx: x, cy: y, r: isTouch ? 17 : 11, fill: 'transparent' }), s('circle', { cx: x, cy: y, r: isTouch ? 8 : 6, fill: A }),
                s('path', { d: { l: `M${x + 2} ${y - 2.5}l-3 2.5 3 2.5`, r: `M${x - 2} ${y - 2.5}l3 2.5-3 2.5`, t: `M${x - 2.5} ${y + 2}l2.5-3 2.5 3`, b: `M${x - 2.5} ${y - 2}l2.5 3 2.5-3` }[k], fill: 'none', stroke: '#fff', 'stroke-width': 1.5 }));
            g.firstChild.textContent = 'Потяните, чтобы провести стрелку';
            out.push(g);
        });
    }
    if (drag && drag.target) { const n = byId(drag.target); if (n) box(n, 3); }
    if (drag && drag.type === 'marquee' && drag.b) { const q = drag.b; out.push(s('rect', { x: X(q.x), y: Y(q.y), width: (q.x2 - q.x) * view.z, height: (q.y2 - q.y) * view.z, fill: A, 'fill-opacity': .12, stroke: A })); }
    guides.forEach(g => out.push(s('line', g.x != null ? { x1: X(g.x), x2: X(g.x), y1: Y(g.a), y2: Y(g.b), stroke: '#e0418a' } : { y1: Y(g.y), y2: Y(g.y), x1: X(g.a), x2: X(g.b), stroke: '#e0418a' })));
    ui.replaceChildren(...out);
    TL.drawBar();
}

// ===================== История и сохранение =====================
const snap = () => JSON.stringify({ bg: doc.bg, items: doc.items, kinds: doc.kinds });
function commit(noPanel) {
    LK.sync();
    const now = snap();
    if (now !== snapNow) {
        hist.push(snapNow);
        if (hist.length > 150) hist.shift();
        redoList = [];
        snapNow = now;
        scheduleSave();
    }
    syncTop();
    render();
    if (!noPanel) renderPanel();
}
function travel(from, to) {
    if (!from.length) return;
    endEdit();
    to.push(snapNow);
    snapNow = from.pop();
    const d = JSON.parse(snapNow);
    doc.bg = d.bg; doc.items = d.items;
    if (d.kinds) doc.kinds = d.kinds; else delete doc.kinds;
    sel = new Set([...sel].filter(byId));
    hover = null;
    scheduleSave(); syncTop(); render(); renderPanel();
}
const undo = () => travel(hist, redoList), redo = () => travel(redoList, hist);
function syncTop() {
    $('undoBtn').disabled = !hist.length;
    $('redoBtn').disabled = !redoList.length;
    $('gridBtn').classList.toggle('on', grid);
    $('gridBtn').setAttribute('aria-pressed', grid);
    if (document.activeElement !== $('docName')) $('docName').value = doc.name;
}

let dbp;
const wait = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
function db() {
    return dbp || (dbp = new Promise((ok, no) => {
        const r = indexedDB.open('hoichikov4_diagrams', 1);
        r.onupgradeneeded = () => { r.result.createObjectStore('docs', { keyPath: 'id' }); r.result.createObjectStore('images'); };
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
    }));
}
const done = tx => new Promise((ok, no) => { tx.oncomplete = ok; tx.onerror = tx.onabort = () => no(tx.error); });
let saveTimer = 0, saveChain = Promise.resolve(), dirty = false, savedImgs = new Set();
function scheduleSave() {
    dirty = true;
    $('saved').textContent = 'Сохраняю…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 700);
    if (!cloud) return;
    cloud.dirty = true; cloud.seq++;
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(cloudPush, 4000);
}
function save() {
    clearTimeout(saveTimer);
    if (!dirty) return saveChain;
    dirty = false;
    const id = docId, rec = { id, name: doc.name, updated: Date.now(), data: JSON.parse(JSON.stringify(doc)), cloud: packCloud(cloud) };
    const pics = images, known = savedImgs;
    saveChain = saveChain.then(async () => {
        const d = await db(), tx = d.transaction(['docs', 'images'], 'readwrite'), docs = tx.objectStore('docs'), fin = done(tx);
        const old = await wait(docs.get(id));
        let nid = id;
        // Ту же схему изменили в другой вкладке: не затираем, а сохраняем копией
        if (docId === id && old && old.rev !== docRev) { nid = uid(); rec.id = nid; rec.name = rec.data.name = (rec.name + ' (копия)').slice(0, 80); rec.cloud = undefined; known.clear(); }
        rec.rev = Math.random();
        docs.put(rec);
        const used = new Set(rec.data.items.map(i => i.img).filter(Boolean));
        for (const k of used) if (!known.has(k) && pics[k]) tx.objectStore('images').put(pics[k], nid + '/' + k);
        await fin;
        used.forEach(k => known.add(k));
        if (docId === id) {
            docRev = rec.rev;
            if (nid !== id) { cloud = null; docId = nid; doc.name = rec.name; syncTop(); toast('Схема открыта и в другой вкладке. Эта версия сохранена копией'); }
            store.set('diagram_last', docId);
        }
        status();
    }).catch(e => {
        console.error(e);
        dirty = true;
        $('saved').textContent = 'Не сохранено';
        toast(e && e.name === 'QuotaExceededError' ? 'В браузере кончилось место. Скачайте схему файлом' : 'Браузер не даёт сохранять схемы. Скачайте файл схемы, чтобы не потерять работу', true);
    });
    return saveChain;
}
function setDoc(d, imgs, id, rev, known, cl) {
    endEdit();
    if (cloud && cloud !== cl && cloud.dirty) cloudPush();
    clearTimeout(cloudTimer);
    cloud = cl || null;
    if (/[?&]d=/.test(location.search)) history.replaceState(null, '', location.pathname);
    Object.values(blobs).forEach(u => URL.revokeObjectURL(u));
    doc = d; images = imgs; blobs = {}; docId = id; docRev = rev; savedImgs = known;
    sel.clear(); hist = []; redoList = []; hover = null; snapNow = snap();
    cache.forEach(c => c.el.remove()); cache.clear();
    setTool('select'); syncTop(); renderPanel(); fit(); status();
}
async function openDoc(id) {
    const d = await db(), tx = d.transaction(['docs', 'images']), rec = await wait(tx.objectStore('docs').get(id));
    if (!rec) return false;
    const data = cleanDoc(rec.data), imgs = {}, st = tx.objectStore('images');
    for (const k of new Set(data.items.map(i => i.img).filter(Boolean))) { const v = await wait(st.get(id + '/' + k)); if (okImage(v)) imgs[k] = v; }
    setDoc(data, imgs, id, rec.rev, new Set(Object.keys(imgs)), rec.cloud && newCloud(rec.cloud));
    store.set('diagram_last', id);
    status();
    checkCloud();
    return true;
}
async function newDoc(data, imgs) {
    await save();
    setDoc(data, imgs || {}, uid(), undefined, new Set());
    $('saved').textContent = '';
    if (data.items.length) scheduleSave();
}
const blank = () => ({ v: 1, name: 'Новая схема', bg: isLight() ? '#ffffff' : '#161616', items: [] });

// ===================== Вид =====================
const rect = () => stage.getBoundingClientRect();
function zoomAt(k, cx, cy) {
    const z = clamp(view.z * k, .08, 6), q = z / view.z;
    view.x = cx - (cx - view.x) * q; view.y = cy - (cy - view.y) * q; view.z = z;
    render();
}
const zoomMid = k => { const r = rect(); zoomAt(k, r.width / 2, r.height / 2); };
function fit() {
    const r = rect(), list = doc.items.filter(i => !i.hid);
    if (!list.length || !r.width) { view = { x: r.width / 2, y: r.height / 2, z: 1 }; return render(); }
    const b = bounds(list, true), w = Math.max(40, b.x2 - b.x), H = Math.max(40, b.y2 - b.y), p = r.width < 600 ? 22 : 50;
    view.z = clamp(Math.min((r.width - p * 2) / w, (r.height - p * 2) / H), .08, 1.4);
    view.x = r.width / 2 - (b.x + w / 2) * view.z; view.y = r.height / 2 - (b.y + H / 2) * view.z;
    render();
}
function toWorld(ev) { const r = rect(); return { x: (ev.clientX - r.left - view.x) / view.z, y: (ev.clientY - r.top - view.y) / view.z }; }
const viewCenter = () => { const r = rect(); return { x: (r.width / 2 - view.x) / view.z, y: (r.height / 2 - view.y) / view.z }; };
const G = 10, snapG = v => grid ? Math.round(v / G) * G : Math.round(v);

// ===================== Инструменты =====================
const ico = d => { const e = s('svg', { viewBox: '0 0 24 20' }); e.append(...d.split('|').map(p => s('path', { d: p }))); return e; };
const TOOLS = [
    ['select', 'Выбор', ph('cursor'), 'V'], ['pan', 'Рука', ph('hand'), 'H'], ['arrow', 'Стрелка', ph('arrow-up-right'), 'A'], ['node', 'Блок', ico('M3 4h18v12H3z'), 'R'], ['text', 'Текст', ph('text-t'), 'T'],
    ['image', 'Картинка', ph('image'), 'I'], ['units', 'Юнит', ph('shield-chevron'), ''], ['flag', 'Флаг', ph('flag'), 'F'], ['figs', 'Фигуры', ph('smiley'), ''], ['frame', 'Рамка', ph('selection'), 'G'], ['pen', 'Карандаш', ph('pencil-simple'), 'P'], ['fat', 'Наступление', ico('M3 13C8 12 11 10 14 7l-2-2 9-2-2 9-2-2c-4 4-8 6-14 6z'), 'W']
];
const SHAPE_ICON = { rect: 'M3 4h18v12H3z', round: 'M6 4h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z', pill: 'M8 5h8a5 5 0 0 1 0 10H8A5 5 0 0 1 8 5z', ellipse: 'M12 4c5 0 9 2.700 9 6s-4 6-9 6-9-2.700-9-6 4-6 9-6z', diamond: 'M12 2l9 8-9 8-9-8z', hex: 'M7 3h10l4 7-4 7H7l-4-7z', para: 'M7 4h14l-4 12H3z', tri: 'M12 2l9 15H3z', star: 'M12 1.500l2.500 5.800 6.300.500-4.800 4.100 1.500 6.100L12 14.700 6.500 18 8 11.900 3.200 7.800l6.300-.500z', shield: 'M4 2h16v8c0 4-4 7-8 8-4-1-8-4-8-8z', banner: 'M2 4h20l-3 6 3 6H2l3-6z' };
const HINT = { arrow: 'Потяните от одного блока к другому. Можно и по пустому месту', node: 'Нажмите на полотно или растяните блок нужного размера', text: 'Нажмите туда, где нужен текст', flag: 'Нажмите туда, где нужен флаг', frame: 'Обведите рамкой группу блоков', pen: 'Рисуйте от руки. Наконечник включается в свойствах', fat: 'Потяните: откуда и куда идёт наступление', brush: 'Нажимайте на элементы, которым передать стиль. Закончить: Esc или пустое место' };
$('tools').append(...TOOLS.map(([id, name, icon, key]) => h('button', { class: 'tool', 'data-tool': id, title: name + (key ? ` (${key})` : ''), onclick: e => pickTool(id, e.currentTarget) }, icon, id === 'fat' ? 'Удар' : name)));
function setTool(t) {
    tool = t;
    document.querySelectorAll('.tool').forEach(b => { b.classList.toggle('on', b.dataset.tool === t); b.setAttribute('aria-pressed', b.dataset.tool === t); });
    $('hint').textContent = HINT[t] || (t === 'select' && !doc.items.length ? 'Пустая схема. Нажмите «Блок» или выберите готовую из «Заготовок»' : '');
    cv.style.cursor = t === 'pan' ? 'grab' : t === 'select' ? 'default' : 'crosshair';
    render();
}
function pickTool(id, btn) {
    endEdit();
    if (id === 'image') { imgFor = null; return $('imgFile').click(); }
    if (id === 'units') return openUnits();
    if (id === 'figs') return TL.openFigures(btn);
    if (id === 'node') return menu(btn, TL.blockMenu(BLOCKS.map(k => [null, SHAPES[k], () => { toolShape = k; setTool('node'); }, null, ico(SHAPE_ICON[k])])));
    setTool(id);
}
const DEF = { rect: [160, 70], round: [160, 70], pill: [160, 54], ellipse: [160, 90], diamond: [170, 110], hex: [170, 80], para: [170, 70], tri: [150, 130], star: [160, 150], shield: [120, 140], banner: [220, 60], flag: [120, 80], frame: [320, 220], text: [40, 25] };

// Большая картинка обычно карта: стрелку цепляем только к её краю, иначе по карте нельзя рисовать
const isMap = n => n.shape === 'image' && n.w >= 400 && n.h >= 250;
function topNodeAt(p, not, forEdge) {
    const m = 6 / view.z;
    let spare = null; // внутри пустого контура сначала ищем то, что под ним
    for (let k = doc.items.length - 1; k >= 0; k--) {
        const n = doc.items[k];
        if (n.t !== 'node' || n.hid || n.lock || n.id === not) continue;
        const inn = p.x > n.x - m && p.y > n.y - m && p.x < n.x + n.w + m && p.y < n.y + n.h + m;
        if (!inn) continue;
        if (TL.hollow(n)) { if (!TL.far(n, p, 9 / view.z)) return n; spare = spare || n; continue; }
        if ((n.shape === 'frame' || (forEdge && isMap(n))) && Math.min(p.x - n.x, p.y - n.y, n.x + n.w - p.x, n.y + n.h - p.y) > 9 / view.z) continue;
        return n;
    }
    return forEdge ? spare : null;
}
function withGroup(id) { const i = byId(id); return i && i.g ? doc.items.filter(q => q.g === i.g).map(q => q.id) : [id]; }
function addItem(i) {
    if (i.shape !== 'frame') { doc.items.push(i); return i; }
    let k = doc.items.length - 1; // рамка ложится под блоки, но поверх карты, на которой её рисуют
    while (k >= 0 && !(doc.items[k].t === 'node' && isMap(doc.items[k]) && i.x >= doc.items[k].x && i.y >= doc.items[k].y && i.x <= doc.items[k].x + doc.items[k].w && i.y <= doc.items[k].y + doc.items[k].h)) k--;
    doc.items.splice(k + 1, 0, i);
    return i;
}

// ===================== Мышь и пальцы =====================
const ptrs = new Map();
let pinch = null, lastTap = null, space = false;
cv.addEventListener('mousedown', e => e.preventDefault());
// Правая кнопка: зажать и вести — двигать полотно, просто нажать — меню (его открывает pointerEnd).
// Браузерное меню гасим и на полотне, и там, где кнопку отпустили после перетаскивания.
let rightUp = 0;
document.addEventListener('contextmenu', e => { if (cv.contains(e.target) || performance.now() - rightUp < 400) e.preventDefault(); });
cv.addEventListener('pointerdown', ev => {
    closeMenu();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    endEdit();
    ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* указатель уже отпущен */ }
    if (ptrs.size === 2) { cancelDrag(); const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; return; }
    if (ptrs.size > 2) return;
    const p = toWorld(ev), T = ev.target, base = { sx: ev.clientX, sy: ev.clientY, p, snap: snapNow };
    if (ev.button === 1 || space || tool === 'pan') { drag = { ...base, type: 'pan', vx: view.x, vy: view.y }; cv.style.cursor = 'grabbing'; return; }
    if (ev.button === 2) { const t = T.closest('[data-id]'); drag = { ...base, type: 'maybe', then: 'pan', right: true, hit: t && t.dataset.id, vx: view.x, vy: view.y }; return; }
    const H = T.closest('[data-h]'), E = T.closest('[data-end]'), B = T.closest('[data-bend]'), N = T.closest('[data-new]'), I = T.closest('[data-id]');
    if (tool === 'arrow' || tool === 'fat') { const n = topNodeAt(p, null, true); drag = { ...base, type: 'maybe', then: 'newedge', from: n ? { id: n.id } : { x: snapG(p.x), y: snapG(p.y) }, fat: tool === 'fat' }; return; }
    if (tool === 'pen') { drag = { ...base, type: 'pen', pts: [p.x, p.y] }; return; }
    if (tool === 'brush') { if (I) paintStyle(byId(I.dataset.id)); else setTool('select'); return; }
    if (tool !== 'select') { drag = { ...base, type: 'maybe', then: 'place' }; return; }
    if (N) { drag = { ...base, type: 'maybe', then: 'newedge', from: { id: N.dataset.new }, side: N.dataset.side }; return; }
    const one = selected()[0];
    if (H) { drag = { ...base, type: 'maybe', then: 'resize', k: H.dataset.h, o: { ...one }, tap: one.id }; return; }
    if (E) { drag = { ...base, type: 'maybe', then: 'end', which: E.dataset.end, id: one.id }; return; }
    if (B) { drag = { ...base, type: 'maybe', then: 'bend', id: one.id, tap: one.id }; return; }
    if (I) {
        const id = I.dataset.id, was = sel.has(id);
        if (ev.shiftKey || ev.ctrlKey || ev.metaKey) { const g = withGroup(id); g.forEach(q => was ? sel.delete(q) : sel.add(q)); select([...sel]); if (was) return; }
        else if (!was) select(withGroup(id));
        const it = byId(id);
        if (T.closest('[data-label]')) drag = { ...base, type: 'maybe', then: 'label', id, tap: id };
        else if (it.t === 'edge' && sel.size === 1 && it.a.id && it.b.id) drag = { ...base, type: 'maybe', then: 'bend', id, tap: id };
        else drag = { ...base, type: 'maybe', then: 'move', tap: id };
        return;
    }
    drag = { ...base, type: 'maybe', then: isTouch && ev.pointerType === 'touch' ? 'pan' : 'marquee', vx: view.x, vy: view.y, add: ev.shiftKey ? [...sel] : [], empty: true };
});
function startMove(d, ev) {
    if (ev.altKey) { const m = cloneItems(selected(), 0); doc.items.push(...m); select(m.map(i => i.id), true); }
    const ids = new Set(sel);
    selected().filter(n => n.shape === 'frame').forEach(f => doc.items.forEach(i => {
        if (i.lock || i.id === f.id) return;
        const b = boxOf(i), cx = (b.x + b.x2) / 2, cy = (b.y + b.y2) / 2;
        if (cx > f.x && cx < f.x + f.w && cy > f.y && cy < f.y + f.h) ids.add(i.id);
    }));
    d.list = doc.items.filter(i => ids.has(i.id) && !i.lock).map(i => ({ i, o: JSON.parse(JSON.stringify(i)) }));
    const nodes = d.list.filter(q => q.i.t === 'node').map(q => q.o);
    d.box = nodes.length ? bounds(nodes) : null;
    d.others = doc.items.filter(i => i.t === 'node' && !i.hid && !ids.has(i.id));
}
function snapMove(d, dx, dy, free) {
    guides = [];
    if (!d.box || free) return [dx, dy];
    const b = d.box, tol = 6 / view.z, xs = [b.x, (b.x + b.x2) / 2, b.x2], ys = [b.y, (b.y + b.y2) / 2, b.y2];
    let bx = null, by = null;
    d.others.forEach(n => {
        [n.x, n.x + n.w / 2, n.x + n.w].forEach(v => xs.forEach(q => { const g = v - q - dx; if (Math.abs(g) < tol && (!bx || Math.abs(g) < Math.abs(bx.g))) bx = { g, v, n }; }));
        [n.y, n.y + n.h / 2, n.y + n.h].forEach(v => ys.forEach(q => { const g = v - q - dy; if (Math.abs(g) < tol && (!by || Math.abs(g) < Math.abs(by.g))) by = { g, v, n }; }));
    });
    const rx = bx ? dx + bx.g : snapG(b.x + dx) - b.x, ry = by ? dy + by.g : snapG(b.y + dy) - b.y;
    if (bx) guides.push({ x: bx.v, a: Math.min(b.y + ry, bx.n.y) - 8, b: Math.max(b.y2 + ry, bx.n.y + bx.n.h) + 8 });
    if (by) guides.push({ y: by.v, a: Math.min(b.x + rx, by.n.x) - 8, b: Math.max(b.x2 + rx, by.n.x + by.n.w) + 8 });
    return [rx, ry];
}
function shiftItem(i, o, dx, dy) {
    if (i.t === 'node') { i.x = o.x + dx; i.y = o.y + dy; }
    else if (i.t === 'pen') i.pts = o.pts.map((v, k) => f1(v + (k % 2 ? dy : dx)));
    else {
        ['a', 'b'].forEach(k => { if (!o[k].id) i[k] = { x: o[k].x + dx, y: o[k].y + dy }; });
        if (o.m) i.m = { x: o.m.x + dx, y: o.m.y + dy };
    }
}
cv.addEventListener('pointermove', ev => {
    if (ptrs.has(ev.pointerId)) ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pinch && ptrs.size >= 2) {
        const [a, b] = [...ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), x = (a.x + b.x) / 2, y = (a.y + b.y) / 2, r = rect();
        view.x += x - pinch.x; view.y += y - pinch.y;
        zoomAt(d / (pinch.d || 1), x - r.left, y - r.top);
        pinch = { d, x, y };
        return;
    }
    const p = toWorld(ev);
    if (!drag) {
        if (ev.pointerType === 'touch') return;
        const q = 28 / view.z, cur = hover && byId(hover), n = tool === 'select' || tool === 'arrow' || tool === 'fat' ? topNodeAt(p) : null;
        const keep = !n && cur && cur.t === 'node' && p.x > cur.x - q && p.y > cur.y - q && p.x < cur.x + cur.w + q && p.y < cur.y + cur.h + q;
        const nh = n ? n.id : keep ? hover : null;
        if (nh !== hover) { hover = nh; render(); }
        return;
    }
    const d = drag;
    if (d.type === 'maybe') {
        if (Math.hypot(ev.clientX - d.sx, ev.clientY - d.sy) < (ev.pointerType === 'touch' ? 9 : 4)) return;
        d.type = d.then; d.tap = null;
        if (d.type === 'pan') cv.style.cursor = 'grabbing';
        if (d.type === 'move') startMove(d, ev);
        if (d.type === 'bend') { const m = edgeGeom(byId(d.id)).mid; d.off = m ? { x: m.x - d.p.x, y: m.y - d.p.y } : { x: 0, y: 0 }; }
        if (d.type === 'newedge') { const e = newEdge(d.from, { x: p.x, y: p.y }, d.fat ? { mode: 'fat', stroke: '#b3261e', sw: 4, hB: 'none' } : lastEdgeStyle()); addItem(e); select([e.id], true); d.id = e.id; d.which = 'b'; }
        if (d.type === 'place') { d.own = tool === 'node' && TL.current(); const n = d.own ? TL.build(d.own, p.x, p.y) : newNode(tool === 'node' ? toolShape : tool, d.p.x, d.p.y, 10, 10); if (tool === 'text') n.auto = false; addItem(n); select([n.id], true); d.id = n.id; }
    }
    if (d.type === 'pan') { view.x = d.vx + ev.clientX - d.sx; view.y = d.vy + ev.clientY - d.sy; return render(); }
    if (d.type === 'marquee') {
        d.b = { x: Math.min(d.p.x, p.x), y: Math.min(d.p.y, p.y), x2: Math.max(d.p.x, p.x), y2: Math.max(d.p.y, p.y) };
        const hit = doc.items.filter(i => { if (i.hid || i.lock) return false; const b = boxOf(i); return i.t === 'node' && i.shape !== 'frame' ? b.x < d.b.x2 && b.x2 > d.b.x && b.y < d.b.y2 && b.y2 > d.b.y : b.x >= d.b.x && b.x2 <= d.b.x2 && b.y >= d.b.y && b.y2 <= d.b.y2; });
        sel = new Set([...d.add, ...hit.flatMap(i => withGroup(i.id))]);
    } else if (d.type === 'move') {
        let dx = p.x - d.p.x, dy = p.y - d.p.y;
        if (ev.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }
        [dx, dy] = snapMove(d, dx, dy, ev.ctrlKey || ev.metaKey);
        if (ev.shiftKey) { if (Math.abs(p.x - d.p.x) > Math.abs(p.y - d.p.y)) dy = 0; else dx = 0; }
        d.list.forEach(q => shiftItem(q.i, q.o, dx, dy));
    } else if (d.type === 'resize') resize(d, p, ev);
    else if (d.type === 'place') {
        const n = byId(d.id), x = snapG(d.p.x), y = snapG(d.p.y);
        let x2 = snapG(p.x), y2 = snapG(p.y);
        if (ev.shiftKey) { const q = Math.max(Math.abs(x2 - x), Math.abs(y2 - y)); x2 = x + (x2 < x ? -q : q); y2 = y + (y2 < y ? -q : q); } // Shift: квадрат, ровный круг
        if (d.own) { n.x = snapG(p.x - n.w / 2); n.y = snapG(p.y - n.h / 2); return render(); } // размер заготовки не меняем
        n.x = Math.min(x, x2); n.y = Math.min(y, y2); n.w = Math.max(20, Math.abs(x2 - x)); n.h = Math.max(20, Math.abs(y2 - y));
    } else if (d.type === 'newedge' || d.type === 'end') {
        const e = byId(d.id), other = d.which === 'a' ? e.b : e.a, loose = e['f' + d.which] || ev.ctrlKey || ev.metaKey, n = loose ? null : topNodeAt(p, other.id, true);
        d.target = n ? n.id : null;
        let q = loose ? { x: f1(p.x), y: f1(p.y) } : { x: snapG(p.x), y: snapG(p.y) };
        if (ev.shiftKey && !n) { const o = other.id ? center(byId(other.id)) : other, a = Math.round(Math.atan2(p.y - o.y, p.x - o.x) / (Math.PI / 12)) * Math.PI / 12, L = Math.hypot(p.x - o.x, p.y - o.y); q = { x: o.x + Math.cos(a) * L, y: o.y + Math.sin(a) * L }; }
        e[d.which] = n ? { id: n.id } : q;
    } else if (d.type === 'bend') {
        const e = byId(d.id), g = edgeGeom(e);
        p.x += d.off.x; p.y += d.off.y;
        if (e.m) e.m = { x: f1(p.x), y: f1(p.y) };
        else if (e.mode === 'elbow') { const v = elbowAt(g, p); if (v != null) e.k = clamp(v, .04, .96); }
        else {
            const { t, d: k, L } = bendAt(e, p);
            if (Math.abs(k) * L < 7 / view.z && Math.abs(t - .5) < .3) delete e.bend; else e.bend = { t, d: k };
        }
    } else if (d.type === 'label') {
        const e = byId(d.id), P = edgeGeom(e).pts, L = lengths(P), T = L[L.length - 1];
        let best = 1e9;
        for (let k = 1; k < 50; k++) { const q = at(P, L, T * k / 50), m = Math.hypot(q.x - p.x, q.y - p.y); if (m < best) { best = m; e.lt = k / 50; } }
    } else if (d.type === 'pen') {
        const n = d.pts.length;
        if (Math.hypot(p.x - d.pts[n - 2], p.y - d.pts[n - 1]) * view.z > 2) d.pts.push(f1(p.x), f1(p.y));
        let e = d.id && byId(d.id);
        if (!e) { e = addItem({ id: uid(), t: 'pen', pts: [], hB: 'none', stroke: 'auto', sw: 3, dash: 'solid', op: 1, ...penStyle }); d.id = e.id; }
        e.pts = d.pts.length < 4 ? [...d.pts, p.x + .1, p.y] : d.pts.slice();
    }
    render();
});
let penStyle = {}, edgeStyle = {};
const lastEdgeStyle = () => LK.fresh({ ...edgeStyle });
function resize(d, p, ev) {
    const n = byId(d.o.id), o = d.o, k = d.k, min = 12;
    let x = o.x, y = o.y, x2 = o.x + o.w, y2 = o.y + o.h;
    if (k.includes('w')) x = Math.min(snapG(x + p.x - d.p.x), x2 - min);
    if (k.includes('e')) x2 = Math.max(snapG(x2 + p.x - d.p.x), x + min);
    if (k.includes('n')) y = Math.min(snapG(y + p.y - d.p.y), y2 - min);
    if (k.includes('s')) y2 = Math.max(snapG(y2 + p.y - d.p.y), y + min);
    const keep = captioned(n) !== ev.shiftKey && k.length === 2;
    if (keep) {
        const q = Math.max((x2 - x) / o.w, (y2 - y) / o.h), w = o.w * q, H = o.h * q;
        if (k.includes('w')) x = x2 - w; else x2 = x + w;
        if (k.includes('n')) y = y2 - H; else y2 = y + H;
    }
    n.x = x; n.y = y; n.w = x2 - x; n.h = y2 - y;
    if (n.fix) fitText(n);
    if (n.shape === 'text') {
        if (k.length === 2) { const q = clamp((k.includes('w') ? o.w - (p.x - d.p.x) : o.w + (p.x - d.p.x)) / o.w, .2, 12); n.fs = clamp(Math.round(o.fs * q), 6, 200); if (!o.auto) n.w = o.w * n.fs / o.fs; n.auto = o.auto; fitText(n); n.x = k.includes('w') ? o.x + o.w - n.w : o.x; n.y = k.includes('n') ? o.y + o.h - n.h : o.y; }
        else { n.auto = false; fitText(n); }
    }
}
function cancelDrag() {
    if (drag && drag.type !== 'maybe' && drag.type !== 'pan') { const d = JSON.parse(snapNow); doc.items = d.items; sel = new Set([...sel].filter(byId)); }
    drag = null; guides = [];
    render();
}
function pointerEnd(ev) {
    ptrs.delete(ev.pointerId);
    if (pinch) { if (ptrs.size < 2) pinch = null; return; }
    const d = drag;
    drag = null; guides = [];
    cv.style.cursor = tool === 'pan' ? 'grab' : tool === 'select' ? 'default' : 'crosshair';
    if (!d) return;
    if (ev.type === 'pointercancel') { drag = d; return cancelDrag(); }
    if (d.right) {
        rightUp = performance.now();
        if (d.type === 'maybe') {
            if (d.hit && !sel.has(d.hit)) select(withGroup(d.hit)); else if (!d.hit) select([]);
            return ctxMenu(ev.clientX, ev.clientY);
        }
    }
    if (d.type === 'maybe') {
        if (d.then === 'place') {
            const own = tool === 'node' && TL.current();
            if (own) return finishPlace(addItem(TL.build(own, d.p.x, d.p.y)));
            const shape = tool === 'node' ? toolShape : tool, [w, H] = DEF[shape], n = newNode(shape, snapG(d.p.x - (shape === 'text' ? 0 : w / 2)), snapG(d.p.y - H / 2), w, H);
            addItem(n); finishPlace(n);
            return;
        }
        if (d.then === 'newedge' && tool === 'select') return addLinked(d.from.id, d.side);
        if (d.empty) { if (sel.size && !d.add.length) select([]); }
        const now = performance.now(), dbl = lastTap && now - lastTap.t < 380 && Math.hypot(d.sx - lastTap.x, d.sy - lastTap.y) < 14;
        lastTap = dbl ? null : { t: now, x: d.sx, y: d.sy };
        if (dbl && tool === 'select') {
            if (d.tap) { const i = byId(d.tap); if (i.t !== 'pen') { select([i.id]); startEdit(i); } }
            else if (d.empty) { const own = TL.current(true), [w, H] = DEF.round, n = addItem(own ? TL.build(own, d.p.x, d.p.y) : newNode('round', snapG(d.p.x - w / 2), snapG(d.p.y - H / 2), w, H)); finishPlace(n); }
        } else render();
        return;
    }
    if (d.type === 'pan') return render();
    if (d.type === 'marquee') { select([...sel]); return; }
    if (d.type === 'place') return finishPlace(byId(d.id));
    if (d.type === 'pen') {
        const e = d.id && byId(d.id);
        if (e) { e.pts = simplify(d.pts, 1.2 / view.z); select([e.id], true); }
        return commit();
    }
    if (d.type === 'newedge') {
        const e = byId(d.id), P = edgeGeom(e).pts, L = lengths(P);
        if (L[L.length - 1] < 6) { doc.items = doc.items.filter(i => i !== e); sel.clear(); }
        setTool('select');
    }
    commit();
}
cv.addEventListener('pointerup', pointerEnd);
cv.addEventListener('pointercancel', pointerEnd);
cv.addEventListener('pointerleave', () => { if (!drag && hover) { hover = null; render(); } });
cv.addEventListener('wheel', ev => {
    ev.preventDefault();
    const u = ev.deltaMode === 1 ? 30 : 1, r = rect();
    if (ev.shiftKey) { view.x -= (ev.deltaY || ev.deltaX) * u; return render(); }
    zoomAt(Math.exp(-clamp(ev.deltaY * u, -120, 120) * (ev.ctrlKey ? .008 : .0016)), ev.clientX - r.left, ev.clientY - r.top);
}, { passive: false });
function finishPlace(n) {
    setTool('select');
    select([n.id], true);
    fitText(n);
    if (n.shape === 'flag') { const [w, H] = DEF.flag; if (n.w < 24) { n.w = w; n.h = H; } }
    commit();
    if (n.shape !== 'flag') startEdit(n);
}
// Новый блок рядом, сразу соединённый стрелкой (Tab или нажатие на точку)
function addLinked(id, side = 'r') {
    const n = byId(id);
    if (!n || n.t !== 'node') return;
    const shape = ['image', 'text', 'flag', 'frame'].includes(n.shape) ? 'round' : n.shape, w = shape === n.shape ? n.w : 160, H = shape === n.shape ? n.h : 70;
    const hor = side === 'l' || side === 'r';
    let y = hor ? n.y + n.h / 2 - H / 2 : side === 'b' ? n.y + n.h + 80 : n.y - 80 - H, x = hor ? (side === 'r' ? n.x + n.w + 90 : n.x - 90 - w) : n.x + n.w / 2 - w / 2;
    const busy = () => doc.items.some(i => i.t === 'node' && i.shape !== 'frame' && !i.lock && i.x < x + w && i.x + i.w > x && i.y < y + H + 10 && i.y + i.h > y - 10);
    for (let k = 0; k < 60 && busy(); k++) if (hor) y += H + 24; else x += w + 24;
    const m = newNode(shape, x, y, w, H, '', { fill: n.shape === shape ? n.fill : 'auto', stroke: n.shape === shape ? n.stroke : 'auto', sw: n.sw, dash: n.dash, color: n.color, fs: n.fix || n.fs, font: n.font, bo: n.bo, ...(n.fix ? { fix: n.fix } : null), ...(n.va ? { va: n.va } : null) });
    doc.items.push(m, newEdge({ id: n.id }, { id: m.id }, lastEdgeStyle()));
    finishPlace(m);
}
function simplify(a, eps) {
    const P = []; for (let k = 0; k < a.length; k += 2) P.push([a[k], a[k + 1]]);
    if (P.length < 3) return P.length < 2 ? [a[0], a[1], a[0] + .1, a[1]] : a;
    const keep = new Uint8Array(P.length), st = [[0, P.length - 1]];
    keep[0] = keep[P.length - 1] = 1;
    while (st.length) {
        const [i, j] = st.pop(), dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], L = Math.hypot(dx, dy);
        let m = 0, at = -1;
        for (let k = i + 1; k < j; k++) { const q = L ? Math.abs((P[k][0] - P[i][0]) * dy - (P[k][1] - P[i][1]) * dx) / L : Math.hypot(P[k][0] - P[i][0], P[k][1] - P[i][1]); if (q > m) { m = q; at = k; } }
        if (m > eps) { keep[at] = 1; st.push([i, at], [at, j]); }
    }
    const Q = P.filter((_, k) => keep[k]), out = [Q[0]]; // сглаживание сплайном
    for (let k = 0; k < Q.length - 1; k++) {
        const p0 = Q[k - 1] || Q[k], p1 = Q[k], p2 = Q[k + 1], p3 = Q[k + 2] || p2, n = clamp(Math.round(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 8), 1, 10);
        for (let j = 1; j <= n; j++) { const t = j / n, f = c => .5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t * t + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t * t * t); out.push([f(0), f(1)]); }
    }
    return out.slice(0, 4000).flatMap(p => [f1(p[0]), f1(p[1])]);
}

// ===================== Правка текста на полотне =====================
function startEdit(i) {
    if (i.lock || i.t === 'pen') return;
    editing = { id: i.id };
    edit.value = i.text;
    edit.style.display = 'block';
    placeEditor(); render();
    edit.focus({ preventScroll: true });
    edit.select();
}
function placeEditor() {
    const i = byId(editing.id);
    if (!i) return;
    const z = view.z, fs = i.fs * z;
    let x, y, w, H;
    if (i.t === 'node') {
        const b = innerParts(i).box, th = Math.max(1, i.shape === 'frame' ? 1 : wrap(i, b.w + .5).length) * i.fs * LH;
        w = i.auto ? Math.max(b.w, 60) + i.fs : b.w; H = Math.max(th, i.fs * LH);
        x = X(i.x + b.x); y = Y(i.y + (captioned(i) || i.shape === 'text' || i.shape === 'frame' ? b.y : b.y + (b.h - H) * TL.va(i)));
    } else {
        const P = edgeGeom(i).pts, b = labelBox(i, P, lengths(P));
        w = Math.max(b.w, 120); H = b.h; x = X(b.x + b.w / 2) - w * z / 2; y = Y(b.y);
    }
    const bg = i.t === 'node' && !captioned(i) && i.shape !== 'frame' && i.fill !== 'none' ? (i.fill === 'auto' ? (lum(bgColor()) > .22 ? '#ffffff' : '#262626') : i.fill) : bgColor();
    Object.assign(edit.style, { left: x - 2 + 'px', top: y - 2 + 'px', width: w * z + 4 + 'px', height: H * z + 5 + 'px', font: `${i.it ? 'italic ' : ''}${i.bo ? 'bold ' : ''}${fs}px ${FONTS[i.font || 'sans']}`, lineHeight: LH, color: ink(i.color, bg), background: bg, textAlign: i.t === 'node' ? { l: 'left', c: 'center', r: 'right' }[i.al] : 'center' });
}
edit.addEventListener('input', () => { const i = editing && byId(editing.id); if (!i) return; i.text = edit.value.slice(0, 4000); fitText(i); render(); });
edit.addEventListener('keydown', e => {
    if (!editing) return;
    e.stopPropagation();
    if (e.key === 'Escape' || (e.key === 'Enter' && !e.shiftKey && !isTouch)) { e.preventDefault(); endEdit(); }
    if (e.key === 'Tab') { e.preventDefault(); const id = editing.id; endEdit(); addLinked(id); }
});
edit.addEventListener('blur', () => endEdit());
function endEdit() {
    if (!editing) return;
    const i = byId(editing.id);
    editing = null;
    edit.blur();
    edit.style.display = 'none';
    if (i) { i.text = i.text.replace(/\s+$/, ''); if (i.shape === 'text' && !i.text) { removeItems([i.id]); } }
    commit();
}

// ===================== Действия =====================
function select(ids, noPanel) { sel = new Set(ids); render(); if (!noPanel) renderPanel(); }
function removeItems(ids) {
    const s1 = new Set(ids);
    doc.items = doc.items.filter(i => !s1.has(i.id) && !(i.t === 'edge' && (s1.has(i.a.id) || s1.has(i.b.id))));
    sel = new Set([...sel].filter(byId));
    hover = null;
}
function cloneItems(list, off) {
    const map = {}, gs = {};
    list.forEach(i => { map[i.id] = uid(); });
    return list.map(i => {
        const c = JSON.parse(JSON.stringify(i));
        c.id = map[i.id];
        if (c.g) c.g = gs[c.g] || (gs[c.g] = uid());
        if (c.t === 'edge') {
            const P = byId(i.id) === i ? edgeGeom(i).pts : null;
            ['a', 'b'].forEach(k => {
                if (!c[k].id) c[k] = { x: c[k].x + off, y: c[k].y + off };
                else if (map[c[k].id]) c[k].id = map[c[k].id];
                else { const p = P ? P[k === 'a' ? 0 : P.length - 1] : { x: 0, y: 0 }; c[k] = { x: p.x + off, y: p.y + off }; }
            });
            if (c.m) c.m = { x: c.m.x + off, y: c.m.y + off };
        } else shiftItem(c, i, off, off);
        return c;
    });
}
const act = {
    del() { if (!sel.size) return; removeItems(selected().filter(i => !i.lock).map(i => i.id)); commit(); },
    dup() { const m = cloneItems(selected(), 20); if (!m.length) return; doc.items.push(...m); sel = new Set(m.map(i => i.id)); commit(); },
    front() { doc.items = [...doc.items.filter(i => !sel.has(i.id)), ...selected()]; commit(); },
    back() { doc.items = [...selected(), ...doc.items.filter(i => !sel.has(i.id))]; commit(); },
    up() { const a = doc.items; for (let k = a.length - 2; k >= 0; k--) if (sel.has(a[k].id) && !sel.has(a[k + 1].id)) [a[k], a[k + 1]] = [a[k + 1], a[k]]; commit(); },
    down() { const a = doc.items; for (let k = 1; k < a.length; k++) if (sel.has(a[k].id) && !sel.has(a[k - 1].id)) [a[k], a[k - 1]] = [a[k - 1], a[k]]; commit(); },
    group() { if (sel.size < 2) return; const g = uid(); selected().forEach(i => { i.g = g; }); commit(); },
    ungroup() { selected().forEach(i => { delete i.g; }); commit(); },
    lock() { const on = !selected().every(i => i.lock); selected().forEach(i => { if (on) i.lock = true; else delete i.lock; }); commit(); if (on) toast('Закреплено. Снять можно на вкладке «Слои»'); },
    all() { select(doc.items.filter(i => !i.lock && !i.hid).map(i => i.id)); },
    align(k) {
        const L = selected().filter(i => i.t === 'node' && !i.lock);
        if (L.length < 2) return;
        const b = bounds(L);
        L.forEach(n => { if (k === 'l') n.x = b.x; if (k === 'r') n.x = b.x2 - n.w; if (k === 'cx') n.x = (b.x + b.x2 - n.w) / 2; if (k === 't') n.y = b.y; if (k === 'b') n.y = b.y2 - n.h; if (k === 'cy') n.y = (b.y + b.y2 - n.h) / 2; });
        commit();
    },
    spread(ax) {
        const d = ax === 'x' ? 'w' : 'h', L = selected().filter(i => i.t === 'node' && !i.lock).sort((a, b) => a[ax] - b[ax]);
        if (L.length < 3) return;
        const last = L[L.length - 1], gap = (last[ax] + last[d] - L[0][ax] - L.reduce((q, n) => q + n[d], 0)) / (L.length - 1);
        let p = L[0][ax];
        L.forEach(n => { n[ax] = p; p += n[d] + gap; });
        commit();
    }
};
// Кисть: переносит оформление с одного элемента на другие
let brush = null;
function takeStyle() { brush = JSON.parse(JSON.stringify(selected()[0])); setTool('brush'); }
function paintStyle(i) {
    if (!i || !brush || i.id === brush.id) return;
    const text = ['color', 'fs', 'font', 'bo', 'it'], line = ['stroke', 'sw', 'dash', 'op'];
    const keys = i.t !== brush.t ? ['stroke', 'dash', 'op', ...(i.t !== 'pen' && brush.t !== 'pen' ? ['color', 'font'] : [])] : i.t === 'node' ? ['fill', 'al', ...line, ...text] : i.t === 'edge' ? ['mode', 'hA', 'hB', ...line, ...text] : ['hB', ...line];
    if (i.t === 'node' && i.img && brush.img && brush.tint) keys.push('tint');
    keys.forEach(k => { if (brush[k] != null) i[k] = brush[k]; });
    if (i.fix) i.fix = brush.fix || i.fs;
    if (i.t !== 'node' && i.stroke === 'none') i.stroke = 'auto';
    if (i.t === 'edge' && i.mode === 'elbow') delete i.bend;
    if (i.t !== 'node' && brush.t === i.t) LK.copyStyle(brush, i);
    fitText(i);
    commit();
}
function nudge(dx, dy) { selected().filter(i => !i.lock).forEach(i => shiftItem(i, JSON.parse(JSON.stringify(i)), dx, dy)); commit(); }

const typing = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector('.dlg');
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (closeMenu()) return; const D = document.querySelector('.dlg'); if (D) return D.remove(); }
    if (typing(e)) return;
    const c = e.code, mod = e.ctrlKey || e.metaKey;
    const run = f => { e.preventDefault(); f(); };
    if (mod) {
        if (c === 'KeyZ') return run(e.shiftKey ? redo : undo);
        if (c === 'KeyY') return run(redo);
        if (c === 'KeyD') return run(act.dup);
        if (c === 'KeyA') return run(act.all);
        if (c === 'KeyG') return run(e.shiftKey ? act.ungroup : act.group);
        if (c === 'KeyS') return run(() => { dirty = true; save().then(() => { if (!dirty) toast('Схема сохранена в этом браузере'); }); });
        return;
    }
    if (e.altKey) return;
    const onBtn = e.target.tagName === 'BUTTON' || e.target.tagName === 'A';
    if (c === 'Space' && !onBtn) { space = true; cv.style.cursor = 'grab'; return e.preventDefault(); }
    if (e.key === 'Delete' || e.key === 'Backspace') return run(act.del);
    if (e.key === 'Escape') { cancelDrag(); setTool('select'); return select([]); }
    if (e.key === 'Tab' && !onBtn && sel.size === 1 && selected()[0].t === 'node') return run(() => addLinked([...sel][0]));
    if (e.key === 'Enter' && !onBtn && sel.size === 1) return run(() => startEdit(selected()[0]));
    const A = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (A && sel.size) return run(() => nudge(A[0] * (e.shiftKey ? 10 : 1), A[1] * (e.shiftKey ? 10 : 1)));
    if (c === 'BracketRight') return run(act.up);
    if (c === 'BracketLeft') return run(act.down);
    if (c === 'Digit0') return run(fit);
    if (c === 'Equal' || c === 'NumpadAdd') return run(() => zoomMid(1.2));
    if (c === 'Minus' || c === 'NumpadSubtract') return run(() => zoomMid(1 / 1.2));
    if (c === 'KeyR') return run(() => setTool('node'));
    const t = TOOLS.find(q => q[3] && c === 'Key' + q[3]);
    if (t) run(() => pickTool(t[0]));
});
document.addEventListener('keyup', e => { if (e.code === 'Space' && space) { space = false; setTool(tool); } });
window.addEventListener('blur', () => { space = false; });

// Буфер обмена: элементы схемы, картинки и текст
const MARK = 'hoichikov4-diagram:';
function onCopy(e, cutIt) {
    if (typing(e) || !sel.size) return;
    const list = selected(), pics = {};
    list.forEach(i => { if (i.img && images[i.img]) pics[i.img] = images[i.img]; });
    const plain = cloneItems(list, 0); // свободные концы стрелок уже переведены в точки
    e.clipboardData.setData('text/plain', MARK + JSON.stringify({ items: plain, images: pics }));
    e.preventDefault();
    if (cutIt) act.del();
}
document.addEventListener('copy', e => onCopy(e));
document.addEventListener('cut', e => onCopy(e, true));
document.addEventListener('paste', async e => {
    if (typing(e)) return;
    const files = [...e.clipboardData.files].filter(f => f.type.startsWith('image/'));
    if (files.length) { e.preventDefault(); return addFiles(files); }
    const t = e.clipboardData.getData('text/plain');
    if (!t) return;
    e.preventDefault();
    if (t.startsWith(MARK)) {
        try {
            const r = JSON.parse(t.slice(MARK.length)), d = cleanDoc(r);
            for (const k in r.images || {}) if (/^[\w-]{1,40}$/.test(k) && okImage(r.images[k])) images[k] = images[k] || r.images[k];
            const m = cloneItems(d.items, 0);
            if (!m.length) return;
            const old = doc.items;
            doc.items = [...old, ...m];
            const b = bounds(m), c = viewCenter(), vis = b.x2 > c.x - rect().width / 2 / view.z && b.x < c.x + rect().width / 2 / view.z && b.y2 > c.y - rect().height / 2 / view.z && b.y < c.y + rect().height / 2 / view.z;
            const dx = vis ? 20 : snapG(c.x - (b.x + b.x2) / 2), dy = vis ? 20 : snapG(c.y - (b.y + b.y2) / 2);
            m.forEach(i => shiftItem(i, JSON.parse(JSON.stringify(i)), dx, dy));
            sel = new Set(m.map(i => i.id));
            commit();
        } catch (err) { toast('Не получилось вставить', true); }
        return;
    }
    const c = viewCenter(), n = newNode('text', c.x, c.y, 40, 25, t.trim().slice(0, 4000));
    if (textWidth(n, n.text.split('\n')) > 420) { n.auto = false; n.w = 420; }
    fitText(n); n.x = snapG(c.x - n.w / 2); n.y = snapG(c.y - n.h / 2);
    addItem(n); sel = new Set([n.id]); commit();
});

// ===================== Картинки =====================
const asData = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(f); });
async function readImage(file) {
    const url = URL.createObjectURL(file), MAX = isTouch ? 2400 : 4000;
    try {
        const im = new Image();
        im.src = url;
        await im.decode();
        const W = im.naturalWidth || 600, H = im.naturalHeight || 400, k = Math.min(1, MAX / Math.max(W, H)), c = document.createElement('canvas');
        if (k === 1 && file.size < 6e6 && file.type !== 'image/jpeg') { const same = await asData(file); if (okImage(same)) return { d: same, w: W, h: H }; } // не пережимаем: карты и флаги остаются чёткими. JPEG пережимаем всегда: в снимках бывает место съёмки
        c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        let d = c.toDataURL('image/webp', .94);
        if (!d.startsWith('data:image/webp') && file.type === 'image/jpeg') d = c.toDataURL('image/jpeg', .94);
        return { d, w: c.width, h: c.height };
    } finally { URL.revokeObjectURL(url); }
}
let imgFor = null, imgWhole = false; // блок, внутрь которого выбирают картинку; imgWhole — картинка на весь флаг, а не герб
function setFlagImage(n, id, r) {
    n.img = id;
    if (imgWhole) { n.dir = 'img'; n.h = Math.max(12, Math.round(n.w * r.h / r.w)); delete n.as; delete n.ax; delete n.ay; } else if (n.as == null) Object.assign(n, { as: .5, ax: .5, ay: .5 });
}
async function addFiles(files, pos) {
    const target = imgFor && byId(imgFor), added = [], where = docId;
    imgFor = null;
    let p = pos || viewCenter();
    for (const f of files) {
        try {
            const r = await readImage(f), id = uid();
            if (docId !== where) return;
            images[id] = r.d;
            if (target && target.shape === 'flag') { setFlagImage(target, id, r); break; }
            if (target) { target.img = id; if (target.shape !== 'image') { target.h = Math.max(target.h, 120); fitText(target); } break; }
            const k = Math.min(1, 320 / Math.max(r.w, r.h), 1), n = newNode('image', snapG(p.x - r.w * k / 2), snapG(p.y - r.h * k / 2), r.w * k, r.h * k, '', { img: id });
            addItem(n); added.push(n.id);
            p = { x: p.x + 30, y: p.y + 30 };
        } catch (e) { toast(`Не получилось открыть «${f.name}»`, true); }
    }
    if (added.length) { setTool('select'); sel = new Set(added); }
    commit();
}
$('imgFile').addEventListener('change', e => { const f = [...e.target.files]; e.target.value = ''; if (f.length) addFiles(f); });
stage.addEventListener('dragover', e => e.preventDefault());
stage.addEventListener('drop', e => {
    e.preventDefault();
    const all = [...e.dataTransfer.files], js = all.find(f => /\.json$/i.test(f.name)), im = all.filter(f => f.type.startsWith('image/'));
    if (js) openFile(js); else if (im.length) addFiles(im, toWorld(e)); else if (all.length) toast('Сюда можно перетащить картинку или файл схемы', true);
});
let units, nato, unitSet = store.get('diagram_units') || 'hoi';
// Знаки НАТО: { m: выбранная сторона, z: размер части ('' — без него), c: цвет ('' — по стандарту) }
const natoSet = Object.assign({ m: 'f', z: '', c: '' }, (() => { try { return JSON.parse(store.get('diagram_nato')); } catch (e) { return null; } })());
function natoSvg(u, scale) {
    const [box, body] = u[natoSet.m], fill = natoSet.c || nato.sides[natoSet.m].fill, z = u.land && natoSet.z && nato.sizes[natoSet.z][natoSet.m], [x, y, w, hh] = box;
    const top = z ? Math.min(y, z.top - 3) : y, H = hh + y - top;
    const inner = (natoSet.c && contrast(fill) === '#ffffff' ? body.replaceAll('"black"', '"white"') : body).replaceAll('{c}', fill);
    // знак размера стоит над рамкой: белая обводка, чтобы он читался и на тёмной карте
    const mark = z ? z.svg.replace('stroke-width="4" stroke="black"', 'stroke-width="9" stroke="white" stroke-linecap="square"') + z.svg : '';
    return { w, h: H, src: 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="${NS}" width="${w * scale}" height="${H * scale}" viewBox="${x} ${top} ${w} ${H}">${mark}${inner}</svg>`) };
}
async function openUnits() {
    const box = dialog('Юниты', 760), tabs = h('div', { class: 'row', style: 'margin:0 0 12px' }), body = h('div');
    box.append(tabs, body);
    const load = async (url, had) => had || fetch(url).then(r => { if (!r.ok) throw 0; return r.json(); });
    const place = (src, W, H, name) => {
        const id = uid(), c = viewCenter();
        images[id] = src;
        const n = addItem(newNode('image', snapG(c.x - W / 2), snapG(c.y - H / 2), W, H, name, { img: id, fs: 14 }));
        box.parentNode.remove(); setTool('select'); sel = new Set([n.id]); commit();
    };
    const hoi = () => [h('div', { class: 'units' }, ...units.map(u => h('button', { onclick: async () => {
        const im = new Image(); im.src = u.src; await im.decode();
        place(u.src, 110, 110 * im.naturalHeight / im.naturalWidth, u.name);
    } }, h('img', { src: u.src, alt: '' }), u.name)))];
    const addNato = async u => {
        const v = natoSvg(u, 2.5), im = new Image(), c = document.createElement('canvas'), k = 110 / 158; // 158 — ширина рамки своих: стороны и размеры частей остаются в одном масштабе
        try {
            im.src = v.src; await im.decode();
            c.width = Math.round(v.w * 2.5); c.height = Math.round(v.h * 2.5);
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            place(c.toDataURL('image/png'), v.w * k, v.h * k, u.name); // PNG: SVG внутри схем не принимаем (okImage и сервер)
        } catch (e) { toast('Не получилось поставить значок', true); }
    };
    const natoView = () => {
        const set = o => { Object.assign(natoSet, o); store.set('diagram_nato', JSON.stringify(natoSet)); show(); };
        return [
            h('div', { class: 'row', style: 'margin-top:0' }, h('label', {}, 'Сторона'), ...Object.entries(nato.sides).map(([k, q]) => h('button', { class: 'btn' + (natoSet.m === k ? ' on' : ''), 'aria-pressed': String(natoSet.m === k), onclick: () => set({ m: k }) }, h('i', { style: `width:12px;height:12px;border:1px solid #000;background:${q.fill}` }), q.name))),
            h('div', { class: 'row' }, h('label', {}, 'Размер'), h('select', { class: 'fld', style: 'color:var(--ink)', 'aria-label': 'Размер части', onchange: e => set({ z: e.target.value }) }, h('option', { value: '' }, 'Не показывать'), ...Object.entries(nato.sizes).map(([k, q]) => h('option', { value: k, selected: natoSet.z === k }, q.name)))),
            h('div', { class: 'row' }, h('label', {}, 'Цвет'), h('button', { class: 'btn' + (natoSet.c ? '' : ' on'), onclick: () => set({ c: '' }) }, 'По стандарту'), h('div', { class: 'sws', style: 'flex:1' }, ...COLORS.map(c => h('button', { class: 'sw' + (natoSet.c === c ? ' on' : ''), style: `background:${c}`, title: c, 'aria-label': 'Цвет ' + c, onclick: () => set({ c }) })))),
            ...nato.groups.flatMap(g => [h('h3', {}, g.name), h('div', { class: 'units' }, ...g.units.map(u => h('button', { onclick: () => addNato(u) }, h('img', { src: natoSvg(u, 1).src, alt: '' }), u.name)))])
        ];
    };
    const show = async () => {
        const top = box.scrollTop, now = unitSet, isNato = now === 'nato';
        tabs.replaceChildren(...[['hoi', 'Hearts of Iron IV'], ['nato', 'Знаки НАТО']].map(([k, t]) => h('button', { class: 'btn' + (now === k ? ' on' : ''), 'aria-pressed': String(now === k), onclick: () => { unitSet = k; store.set('diagram_units', k); show(); } }, t)));
        try {
            if (!(isNato ? nato : units)) body.replaceChildren(h('p', { class: 'note' }, 'Загружаю…'));
            if (isNato) nato = await load('/diagram/nato.json?v=2', nato); else units = await load('/diagram/units.json', units);
            if (unitSet !== now) return;
            if (!nato || !nato.sides[natoSet.m]) natoSet.m = 'f';
            if (nato && !nato.sizes[natoSet.z]) natoSet.z = '';
            if (!COLORS.includes(natoSet.c)) natoSet.c = '';
            body.replaceChildren(...(isNato ? natoView() : hoi()));
            box.scrollTop = top;
        } catch (e) { if (unitSet === now) body.replaceChildren(h('p', { class: 'note' }, 'Не получилось загрузить значки. Проверьте интернет и откройте окно ещё раз.')); }
    };
    show();
}

// ===================== Панель свойств =====================
function renderPanel() {
    document.querySelectorAll('.tabs [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    const y = panel.scrollTop;
    panel.replaceChildren(...(tab === 'layers' ? layersPanel() : propsPanel()));
    panel.scrollTop = y;
}
const NAMES = i => (i.text || '').replace(/\s+/g, ' ').slice(0, 40) || (i.t === 'node' ? SHAPES[i.shape] : i.t === 'pen' ? 'Линия от руки' : i.mode === 'fat' ? 'Наступление' : 'Стрелка');
function layersPanel() {
    if (!doc.items.length) return [h('p', { class: 'note' }, 'Здесь будет список всех элементов схемы.')];
    return [...doc.items].reverse().map(i => h('div', { class: 'lay' + (sel.has(i.id) ? ' on' : '') + (i.hid ? ' off' : '') },
        h('button', { class: 'nm', onclick: e => select(e.shiftKey || e.ctrlKey ? [...sel, i.id] : [i.id]) }, NAMES(i)), i.st && h('span', { class: 'val', title: 'Шаг показа' }, String(i.st)),
        h('button', { class: 'ib', title: i.lock ? 'Открепить' : 'Закрепить', 'aria-label': i.lock ? 'Открепить' : 'Закрепить', onclick: () => { if (i.lock) delete i.lock; else i.lock = true; commit(); } }, ph(i.lock ? 'lock-simple' : 'lock-simple-open')),
        h('button', { class: 'ib', title: i.hid ? 'Показать' : 'Скрыть', 'aria-label': i.hid ? 'Показать' : 'Скрыть', onclick: () => { if (i.hid) delete i.hid; else i.hid = true; commit(); } }, ph(i.hid ? 'eye-slash' : 'eye'))));
}
function swatches(value, set, extra) {
    const pick = v => { set(v); commit(); }, any = COLORS.includes(value) || extra.includes(value);
    return h('div', { class: 'sws' },
        extra.includes('auto') && h('button', { class: 'sw' + (value === 'auto' ? ' on' : ''), title: 'Авто: под цвет фона', onclick: () => pick('auto') }, 'авто'),
        extra.includes('none') && h('button', { class: 'sw none' + (value === 'none' ? ' on' : ''), title: 'Без цвета', 'aria-label': 'Без цвета', onclick: () => pick('none') }),
        ...COLORS.map(c => h('button', { class: 'sw' + (value === c ? ' on' : ''), style: 'background:' + c, title: c, 'aria-label': 'Цвет ' + c, onclick: () => pick(c) })),
        h('label', { class: 'sw more' + (!any && value ? ' on' : ''), title: 'Другой цвет' }, h('input', { type: 'color', 'aria-label': 'Другой цвет', value: /^#[0-9a-f]{6}$/i.test(value) ? value : '#2557c9', oninput: e => { set(e.target.value); render(); }, onchange: () => commit() })));
}
function range(label, value, min, max, step, set, fmt, hard = max) { // hard — сколько можно вписать числом, если больше, чем у ползунка
    const num = TL.number(label, value, min, hard, step, set, v => { bar.value = v; }), unit = fmt && fmt(0).replace(/^0/, '');
    const bar = h('input', { type: 'range', min, max, step, value, 'aria-label': label, oninput: e => { set(+e.target.value); num.value = e.target.value; render(); }, onchange: () => commit(true) });
    num.addEventListener('input', () => { if (num.value !== '') bar.value = num.value; });
    return h('div', { class: 'row' }, h('label', {}, label), bar, num, unit && h('span', { class: 'note' }, unit));
}
function choice(label, value, opts, set) {
    return h('div', { class: 'row' }, h('label', {}, label), h('select', { 'aria-label': label, onchange: e => { set(e.target.value); commit(); } }, ...Object.entries(opts).map(([k, n]) => h('option', { value: k, selected: k === value }, n))));
}
const ib = (icon, title, f, on) => h('button', { class: 'btn' + (on ? ' on' : ''), title, 'aria-label': title, onclick: f }, ph(icon));
const FLAG_RATIOS = ['1:1', '3:4', '2:3', '5:8', '3:5', '10:19', '1:2'];
function flagPanel(n) {
    const load = whole => () => { imgFor = n.id; imgWhole = whole; $('imgFile').click(); };
    const nums = v => (v.replace(/,/g, '.').match(/\d+(\.\d+)?/g) || []).map(Number).filter(q => q > 0);
    const field = (label, value, hint, set) => h('input', { class: 'fld', value, title: hint, 'aria-label': label, spellcheck: false, onchange: e => { if (!set(nums(e.target.value))) toast(hint, true); commit(); renderPanel(); } });
    const own = n.dir === 'img', q = n.h / n.w, fits = FLAG_RATIOS.find(r => { const [a, b] = r.split(':'); return Math.abs(a / b - q) < .006; });
    const ratio = v => { n.h = clamp(n.w * v[0] / v[1], 12, 20000); };
    const stripes = f => { f(); delete n.sr; commit(); };
    const out = [h('h3', {}, 'Флаг'),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: load(true) }, ph('upload-simple'), own ? 'Заменить картинку' : 'Загрузить свой флаг'), own && h('button', { class: 'btn', onclick: () => { n.dir = 'h'; delete n.img; commit(); } }, 'Собрать из полос')),
        h('div', { class: 'row' }, h('label', { title: 'Высота к ширине' }, 'Стороны'),
            h('select', { 'aria-label': 'Соотношение сторон', onchange: e => { if (e.target.value) ratio(e.target.value.split(':').map(Number)); commit(); } }, ...[...(fits ? [] : [['', 'Своё']]), ...FLAG_RATIOS.map(r => [r, r])].map(([k, t]) => h('option', { value: k, selected: k === (fits || '') }, t))),
            field('Своё соотношение сторон', fits || '1:' + +(1 / q).toFixed(2), 'Высота и ширина, например 2:3', v => v.length === 2 && v[0] / v[1] >= .05 && v[0] / v[1] <= 20 && (ratio(v), true)))];
    if (own) return out;
    out.push(choice('Рисунок', n.dir, { h: 'Горизонтальный', v: 'Вертикальный', cross: 'Крест' }, v => { n.dir = v; if (v === 'cross' && n.stripes.length < 2) { n.stripes.push('#2557c9'); delete n.sr; } }),
        h('div', { class: 'row' }, h('label', {}, n.stripes.length > 1 ? 'Цвета' : 'Цвет'),
            ...n.stripes.map((c, k) => h('label', { class: 'sw', style: 'background:' + c, title: 'Цвет ' + (k + 1) }, h('input', { type: 'color', value: c, 'aria-label': 'Цвет ' + (k + 1), oninput: e => { n.stripes[k] = e.target.value; e.target.parentNode.style.background = e.target.value; render(); }, onchange: () => commit() }))),
            n.stripes.length < 5 && n.dir !== 'cross' && h('button', { class: 'sw', title: 'Добавить полосу', 'aria-label': 'Добавить полосу', onclick: () => stripes(() => n.stripes.push(['#2557c9', '#d9a514', '#2e7d4f', '#1f1f1f'][n.stripes.length - 1])) }, '+'),
            n.stripes.length > (n.dir === 'cross' ? 2 : 1) && h('button', { class: 'sw', title: 'Убрать полосу', 'aria-label': 'Убрать полосу', onclick: () => stripes(() => n.stripes.pop()) }, '−')));
    if (n.dir !== 'cross' && n.stripes.length > 1) out.push(h('div', { class: 'row' }, h('label', {}, 'Полосы'), field('Ширина полос', (n.sr || n.stripes.map(() => 1)).join(':'), `Ширина полос по порядку, чисел: ${n.stripes.length}. Например ${n.stripes.map((_, k) => k === 1 ? 2 : 1).join(':')}`, v => v.length === n.stripes.length && (n.sr = v.map(x => clamp(x, .1, 100)), true))));
    out.push(h('div', { class: 'row' }, h('label', {}, 'Герб'), h('button', { class: 'btn', onclick: load(false) }, n.img ? 'Заменить' : 'Загрузить'), n.img && h('button', { class: 'btn', onclick: () => { ['img', 'as', 'ax', 'ay'].forEach(k => delete n[k]); commit(); } }, 'Убрать')));
    if (n.img) out.push(...[['as', 'Размер герба', 10], ['ax', 'По ширине', 0], ['ay', 'По высоте', 0]].map(([k, t, min]) => range(t, Math.round(n[k] * 100), min, 100, 1, v => { n[k] = v / 100; }, v => v + '%')));
    return out;
}
function propsPanel() {
    const L = selected();
    if (!L.length) return [
        h('h3', {}, 'Фон схемы'), swatches(doc.bg, v => { doc.bg = v; }, ['none']),
        doc.items.length > 0 && h('h3', {}, 'Показ по шагам'),
        doc.items.length > 0 && h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { autoSteps().forEach((v, i) => { if (v) i.st = v; else delete i.st; }); commit(); toast('Шаги расставлены. Номер меняется в свойствах элемента'); } }, 'Расставить шаги'), doc.items.some(i => i.st) && h('button', { class: 'btn', onclick: () => { doc.items.forEach(i => delete i.st); commit(); } }, 'Сбросить')),
        ...LK.basePanel(),
        h('p', { class: 'note', style: 'margin-top:14px' }, 'Нажмите на элемент, чтобы изменить его. Двойной щелчок по полотну ставит блок, двойной щелчок по блоку или стрелке меняет текст.'),
        h('p', { class: 'note', style: 'margin-top:10px' }, 'Схема сама сохраняется в этом браузере. Чтобы открывать её с других устройств, нажмите «В аккаунт» наверху или скачайте файл схемы.')
    ].filter(Boolean);
    const one = L.length === 1 ? L[0] : null, nodes = L.filter(i => i.t === 'node'), lines = L.filter(i => i.t !== 'node'), edges = L.filter(i => i.t === 'edge'), texts = L.filter(i => i.t !== 'pen');
    const F = L[0], out = [], all = (list, k) => v => list.forEach(i => { i[k] = v; if (k === 'fs' && i.fix) i.fix = v; if (k === 'fs' || k === 'font' || k === 'bo' || k === 'it') fitText(i); });
    out.push(h('div', { class: 'row', style: 'margin-top:0' }, ib('copy', 'Дублировать (Ctrl+D)', act.dup), ib('arrow-line-up', 'На передний план', act.front), ib('arrow-line-down', 'На задний план', act.back), ib(L.every(i => i.lock) ? 'lock-simple' : 'lock-simple-open', 'Закрепить, чтобы не сдвинуть', act.lock, L.every(i => i.lock)), ib('paint-brush', 'Перенести стиль на другие элементы', takeStyle), ib('trash', 'Удалить (Delete)', act.del)));
    if (nodes.length > 1) out.push(h('h3', {}, 'Выровнять'), h('div', { class: 'row' }, ib('align-left', 'По левому краю', () => act.align('l')), ib('align-center-horizontal', 'По центру', () => act.align('cx')), ib('align-right', 'По правому краю', () => act.align('r')), ib('align-top', 'По верху', () => act.align('t')), ib('align-center-vertical', 'По середине', () => act.align('cy')), ib('align-bottom', 'По низу', () => act.align('b')), nodes.length > 2 && ib('dots-three', 'Равные промежутки по горизонтали', () => act.spread('x')), nodes.length > 2 && ib('dots-three-vertical', 'Равные промежутки по вертикали', () => act.spread('y'))));
    if (L.length > 1) out.push(h('div', { class: 'row' }, L.every(i => i.g && i.g === F.g) ? h('button', { class: 'btn', onclick: act.ungroup }, 'Разгруппировать') : h('button', { class: 'btn', onclick: act.group }, 'Сгруппировать')));
    if (one && one.t !== 'pen') out.push(h('h3', {}, one.t === 'edge' ? 'Подпись' : 'Текст'), h('textarea', { class: 'fld', value: one.text, 'aria-label': 'Текст', oninput: e => { one.text = e.target.value.slice(0, 4000); fitText(one); render(); }, onchange: () => commit(true) }));
    if (nodes.length && nodes.every(n => TL.forms().includes(n.shape))) out.push(choice('Форма', nodes[0].shape, Object.fromEntries(TL.forms().map(k => [k, SHAPES[k]])), v => nodes.forEach(n => { n.shape = v; fitText(n); })));
    if (one && one.t === 'node' && !['flag', 'frame', 'text'].includes(one.shape)) {
        out.push(h('div', { class: 'row' }, h('label', {}, 'Картинка'), h('button', { class: 'btn', onclick: () => { imgFor = one.id; $('imgFile').click(); } }, one.img ? 'Заменить' : 'Вставить'), one.img && one.shape !== 'image' && h('button', { class: 'btn', onclick: () => { delete one.img; commit(); } }, 'Убрать')));
        if (one.shape === 'image') out.push(h('button', { class: 'btn', title: 'Растянуть, убрать вниз и закрепить: дальше рисовать по этой картинке, как по карте', onclick: () => LK.makeBase(one) }, 'Сделать подложкой'), choice('Вид', one.fit, { contain: 'Целиком', cover: 'Заполнить', circle: 'Круг' }, v => { one.fit = v; }));
    }
    const pics = nodes.filter(n => n.img && n.shape !== 'flag');
    if (pics.length && pics.length === nodes.length) out.push(h('div', { class: 'row' }, h('label', {}, 'Поворот'), h('button', { class: 'btn' + (pics.every(n => n.flip) ? ' on' : ''), onclick: () => { pics.forEach(n => { if (n.flip) delete n.flip; else n.flip = true; }); commit(); } }, ph('flip-horizontal'), 'Отразить')),
        h('h3', {}, 'Цвет значка или картинки'), swatches(pics[0].tint || 'none', v => pics.forEach(n => { if (v === 'none') delete n.tint; else n.tint = v; }), ['none']));
    if (one && one.shape === 'flag') out.push(...flagPanel(one));
    if (nodes.length) out.push(...TL.sizePanel(nodes));
    if (nodes.length) out.push(h('h3', {}, 'Заливка'), swatches(nodes[0].fill, all(nodes, 'fill'), ['auto', 'none']));
    if (edges.length && edges.length === L.length) out.push(...LK.kindPanel(edges));
    if (edges.length) {
        out.push(h('h3', {}, 'Стрелка'), h('div', { class: 'row' }, ...[['straight', 'line-segment', 'Прямая'], ['curve', 'bezier-curve', 'Изогнутая'], ['elbow', 'steps', 'Ломаная'], ['fat', 'arrow-fat-up', 'Широкая, наступление']].map(([k, ic, t]) => ib(ic, t, () => { edges.forEach(e => { e.mode = k; if (k === 'straight' || k === 'elbow') delete e.bend; if (k === 'straight') delete e.m; if (k === 'fat') { e.sw = Math.max(e.sw, 3); delete e.look; } }); if (k !== 'fat') edgeStyle.mode = k; commit(); }, edges.every(e => e.mode === k))),
            ib('swap', 'Развернуть', () => { edges.forEach(e => { [e.a, e.b] = [e.b, e.a]; if (e.mt != null) e.mt = 1 - e.mt; const { fa, fb } = e; delete e.fa; delete e.fb; if (fb) e.fa = true; if (fa) e.fb = true; e.lt = 1 - e.lt; if (e.bend) e.bend = { t: 1 - e.bend.t, d: -e.bend.d }; if (e.k != null) e.k = 1 - e.k; }); commit(); })));
        if (edges.some(e => e.mode !== 'fat')) out.push(choice('Начало', edges[0].hA, HEADS, v => { all(edges, 'hA')(v); edgeStyle.hA = v; }));
    }
    const thin = lines.filter(e => e.mode !== 'fat');
    if (thin.length) out.push(choice('Конец', thin[0].hB, HEADS, v => { all(thin, 'hB')(v); if (thin[0].t === 'edge') edgeStyle.hB = v; else penStyle.hB = v; }));
    if (one && one.t === 'edge' && one.mode !== 'fat') {
        const S = { '': 'Сама', l: 'Слева', r: 'Справа', t: 'Сверху', b: 'Снизу' };
        [['a', 'Выходит'], ['b', 'Входит']].forEach(([k, n]) => { if (one[k].id) out.push(choice(n, one[k].side || '', S, v => { if (v) one[k].side = v; else delete one[k].side; })); });
    }
    if (edges.length) out.push(h('h3', {}, 'Не привязывать'), h('div', { class: 'row' }, ...[['a', 'начало', e => e.fa], ['b', 'конец', e => e.fb], ['m', 'середину', e => e.m]].map(([k, n, is]) =>
        h('label', { class: 'ck', title: 'Точка стоит там, где её поставили, и ни к чему не цепляется' }, h('input', { type: 'checkbox', checked: edges.every(is), onchange: ev => { edges.forEach(e => freeEnd(e, k, ev.target.checked)); commit(); } }), n))));
    const remember = (k, v) => { if (lines.length && lines.every(i => i.t === 'pen')) penStyle[k] = v; else if (edges.length && edges.every(e => e.mode !== 'fat')) edgeStyle[k] = v; };
    out.push(h('h3', {}, lines.length ? 'Линия' : 'Контур'), swatches(F.stroke, v => { all(L, 'stroke')(v); if (v !== 'none') remember('stroke', v); }, nodes.length ? ['auto', 'none'] : ['auto']));
    out.push(range('Толщина', F.sw, nodes.length ? 0 : 1, 16, .5, v => { all(L, 'sw')(v); remember('sw', v); }, null, 40));
    if (lines.length === L.length) out.push(...LK.lookPanel(lines, edges));
    else if (!L.every(i => i.mode === 'fat')) out.push(choice('Штрих', F.dash, DASH, v => { all(L, 'dash')(v); remember('dash', v); }));
    if (texts.length) {
        const T = texts[0], tg = k => () => { all(texts, k)(!T[k]); commit(); };
        out.push(h('h3', {}, 'Шрифт'), range('Размер', T.fix || T.fs, 8, 96, 1, TL.fontSize(texts, all(texts, 'fs')), null, 200), h('div', { class: 'row' },
            h('select', { 'aria-label': 'Шрифт', onchange: e => { all(texts, 'font')(e.target.value); commit(); } }, ...[['sans', 'Обычный'], ['serif', 'С засечками'], ['mono', 'Печатный']].map(([k, n]) => h('option', { value: k, selected: T.font === k }, n))),
            ib('text-b', 'Жирный', tg('bo'), T.bo), ib('text-italic', 'Курсив', tg('it'), T.it)));
        out.push(swatches(T.color, all(texts, 'color'), ['auto']));
        if (nodes.length) out.push(h('div', { class: 'row' }, ...[['l', 'text-align-left', 'Влево'], ['c', 'text-align-center', 'По центру'], ['r', 'text-align-right', 'Вправо']].map(([k, ic, t]) => ib(ic, t, () => { all(nodes, 'al')(k); commit(); }, nodes[0].al === k))), ...TL.panel(nodes));
    }
    out.push(h('h3', {}, 'Прозрачность'), range('Видимость', Math.round(F.op * 100), 5, 100, 5, v => all(L, 'op')(v / 100), v => v + '%'));
    out.push(h('h3', {}, 'Показ по шагам'), h('div', { class: 'row' }, h('label', {}, 'Шаг'), h('input', { class: 'fld', type: 'number', min: 0, max: 999, value: F.st || '', placeholder: 'сразу', 'aria-label': 'Шаг показа', onchange: e => { const v = clamp(Math.round(+e.target.value) || 0, 0, 999); L.forEach(i => { if (v) i.st = v; else delete i.st; }); commit(); } })));
    return out;
}
document.querySelectorAll('.tabs [data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; renderPanel(); }));
$('propBtn').addEventListener('click', () => $('side').classList.add('open'));
$('sideClose').addEventListener('click', () => $('side').classList.remove('open'));

// ===================== Меню и окна =====================
let menuEl = null;
function closeMenu() { if (!menuEl) return false; menuEl.remove(); menuEl = null; return true; }
function menuAt(x, y, items) {
    closeMenu();
    menuEl = h('div', { class: 'menu', role: 'menu' }, ...items.filter(Boolean).map(i => i === '-' ? h('hr') : h('button', { role: 'menuitem', onclick: () => { closeMenu(); i[2](); } }, i[4] || ph(i[0]), i[1], i[3] && !isTouch && h('kbd', {}, i[3]))));
    document.body.append(menuEl);
    const r = menuEl.getBoundingClientRect();
    menuEl.style.left = clamp(x, 6, innerWidth - r.width - 6) + 'px';
    menuEl.style.top = clamp(y, 6, Math.max(6, innerHeight - r.height - 6)) + 'px';
    if (r.height > innerHeight - 12) Object.assign(menuEl.style, { maxHeight: innerHeight - 12 + 'px', overflowY: 'auto' });
}
function menu(btn, items) { const r = (btn || $('tools')).getBoundingClientRect(), side = btn && btn.classList.contains('tool') && !narrow.matches; menuAt(side ? r.right + 4 : r.left, side ? r.top : r.bottom + 4, items); }
document.addEventListener('pointerdown', e => { if (menuEl && !menuEl.contains(e.target)) closeMenu(); }, true);
function ctxMenu(x, y) {
    if (!sel.size) return menuAt(x, y, [['selection-all', 'Выделить всё', act.all, 'Ctrl+A'], ['corners-out', 'Показать всё', fit, '0']]);
    menuAt(x, y, [['copy', 'Дублировать', act.dup, 'Ctrl+D'], sel.size > 1 && ['link-simple', 'Сгруппировать', act.group, 'Ctrl+G'], selected().some(i => i.g) && ['link-break', 'Разгруппировать', act.ungroup], '-', ['arrow-line-up', 'На передний план', act.front], ['arrow-line-down', 'На задний план', act.back], ['lock-simple', 'Закрепить', act.lock], sel.size === 1 && selected()[0].shape === 'image' && ['map-trifold', 'Сделать подложкой', () => LK.makeBase(selected()[0])], '-', ['download-simple', 'Скачать выделенное (PNG)', () => TL.openDownload(true)], ['trash', 'Удалить', act.del, 'Del']]);
}
function dialog(title, w) {
    const D = h('div', { class: 'dlg', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, onpointerdown: e => { if (e.target === D) D.remove(); } });
    const box = h('div', { class: 'box', style: `--w:${w || 680}px` }, h('div', { class: 'hd' }, h('h2', {}, title), h('button', { class: 'btn ghost', 'aria-label': 'Закрыть', onclick: () => D.remove() }, ph('x'))));
    D.append(box);
    document.querySelectorAll('.dlg').forEach(q => q.remove());
    document.body.append(D);
    return box;
}
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
async function openMine() {
    await save();
    const box = dialog('Мои схемы'), g = h('div', { class: 'cards' }), note = h('p', { class: 'note', style: 'margin-bottom:12px' });
    let d = null, list = [], far = [];
    try { d = await db(); list = (await wait(d.transaction('docs').objectStore('docs').getAll())).filter(r => !r.tpl); } catch (e) { note.append('Браузер не даёт хранить схемы (например, в приватном окне). Сохраняйте их в аккаунт или файлом. '); }
    if (me()) {
        try { far = await rpc('mine'); } catch (e) { note.append(e.message + '. '); }
    } else note.append('Схемы хранятся в этом браузере. ', h('button', { style: 'text-decoration:underline;cursor:pointer', onclick: () => login(openMine) }, 'Войдите'), ', чтобы открывать их с любого устройства.');
    if (!box.isConnected) return;
    const own = r => !!r.cloud && !!me() && r.cloud.owner === me().username, here = new Set(list.filter(own).map(r => r.cloud.id));
    const all = [...list.map(r => ({ r, t: r.updated })), ...far.filter(f => !here.has(f.id)).map(f => ({ f, t: +new Date(f.updated_at) }))].sort((a, b) => b.t - a.t);
    if (!all.length) note.append(' Пока пусто. Нарисуйте что-нибудь, и схема появится здесь.');
    box.append(note, g);
    const card = (pv, name, info, where, label, go, ask, del) => {
        let sure = false;
        g.append(h('div', { class: 'card' }, pv, h('div', { class: 'cp' }, h('b', { title: name }, name), h('span', {}, info, h('br'), where),
            h('div', { class: 'row' }, h('button', { class: 'btn', onclick: go }, label), h('button', { class: 'btn', title: 'Удалить', 'aria-label': 'Удалить схему', onclick: async e => {
                if (!sure) { sure = true; e.currentTarget.textContent = ask; return; }
                try { await del(); } catch (err) { toast(err.message, true); }
                openMine();
            } }, ph('trash'))))));
    };
    all.forEach(({ r, f, t }) => {
        if (f) {
            const go = async () => { box.parentNode.remove(); try { await openCloud(f.id); } catch (e) { toast(e.message, true); } };
            return card(thumbView(f.thumb, '', go), f.title, day(t) + ', ' + count(f.items), f.is_public ? 'В аккаунте, открыта всем' : 'В аккаунте', 'Открыть', go, 'Точно удалить?', () => rpc('delete', { p_id: f.id }));
        }
        const go = async () => { box.parentNode.remove(); if (r.id !== docId) { await save(); await openDoc(r.id); } };
        const pv = h('div', { class: 'pv', onclick: go }), mine = own(r), meta = mine && far.find(q => q.id === r.cloud.id), data = cleanDoc(r.data), pics = [...new Set(data.items.map(i => i.img).filter(Boolean))];
        pv.append(preview(data));
        if (pics.length) (async () => {
            const st = d.transaction('images').objectStore('images'), got = await Promise.all(pics.map(k => wait(st.get(r.id + '/' + k)))), m = {};
            pics.forEach((k, j) => { if (okImage(got[j])) m[k] = got[j]; });
            pv.replaceChildren(preview(data, m));
        })().catch(() => {});
        card(pv, r.name, day(t) + ', ' + count(r.data.items.length), !mine ? 'Только в этом браузере' : (meta ? meta.is_public : r.cloud.pub) ? 'В аккаунте, открыта всем' : 'В аккаунте', r.id === docId ? 'Открыта' : 'Открыть', go, mine ? 'Удалить и из аккаунта?' : 'Точно удалить?', async () => {
            if (mine) { await cloudChain; if (!far.length || meta) await rpc('delete', { p_id: r.cloud.id }); }
            if (r.id === docId) { if (cloud) cloud.gone = true; cloud = null; }
            const tx = d.transaction(['docs', 'images'], 'readwrite');
            tx.objectStore('docs').delete(r.id);
            tx.objectStore('images').delete(IDBKeyRange.bound(r.id + '/', r.id + '/\uffff'));
            await done(tx);
            if (r.id === docId) { dirty = false; clearTimeout(saveTimer); setDoc(blank(), {}, uid(), undefined, new Set()); $('saved').textContent = ''; }
        });
    });
}
function openHelp() {
    const K = [['Двойной щелчок', 'по пустому месту: новый блок, по блоку или стрелке: текст'], ['Синяя точка у блока', 'потяните к другому блоку, чтобы провести стрелку, или нажмите, чтобы добавить соединённый блок'], ['Жёлтая точка', 'изгибает стрелку. Подпись тоже можно двигать вдоль линии'], ['Tab', 'новый соединённый блок'], ['Enter / Shift+Enter', 'закончить текст / новая строка'], ['Колесо мыши', 'масштаб'], ['Правая кнопка мыши', 'зажмите и ведите, чтобы двигать схему. Просто нажатие открывает меню'], ['Пробел или колесо', 'тоже двигают схему, если зажать'], ['Ctrl+Z / Ctrl+Y', 'отменить / повторить'], ['Ctrl+C, Ctrl+V', 'копировать и вставить, в том числе картинку из буфера'], ['Alt при перетаскивании', 'сделать копию'], ['Ctrl при перетаскивании', 'без привязки'], ['Shift', 'выделить несколько, двигать по прямой'], ['Ctrl+G / Ctrl+Shift+G', 'сгруппировать / разгруппировать'], ['[ и ]', 'слой ниже / выше'], ['Панель над выделенным', 'ставит блоки в ряд и столбец, делает их одного размера, выпрямляет стрелки, двигает текст в блоке'], ['В заготовку', 'запоминает размер и вид блока: новые блоки получаются такими же'], ['Вид связи', 'союз, война, торговля: выбирается в свойствах стрелки. Меняете вид, и меняются все такие стрелки. Условные знаки собираются сами'], ['Сделать подложкой', 'кладёт карту вниз и закрепляет, чтобы рисовать по ней'], ['Показ', 'элементы появляются по очереди. Дальше: щелчок, пробел или стрелка. Номер шага задаётся в свойствах'], ['В аккаунт', 'схема откроется с любого устройства и будет сохраняться сама. После этого кнопка «Поделиться» даёт ссылку, галерею и код для вики'], ['На телефоне', 'один палец двигает полотно, два меняют масштаб']];
    dialog('Как пользоваться', 600).append(h('p', { class: 'note', style: 'margin-bottom:12px' }, h('a', { href: '/diagram/guide/', target: '_blank', rel: 'noopener', style: 'text-decoration:underline' }, 'Гайд: 14 схем по шагам с картинками')), h('table', { class: 'keys' }, h('tbody', {}, ...K.map(([a, b]) => h('tr', {}, h('td', {}, a), h('td', {}, b))))));
}

// ===================== Экспорт =====================
// Рисует схему d отдельно от экрана. Функции геометрии читают глобальный doc, поэтому на время подменяем его.
function buildSvg(d, imgs, o) {
    const keep = doc;
    doc = d;
    try {
        const list = d.items.filter(i => !i.hid && (!o.only || o.only.has(i.id)));
        const b = list.length ? bounds(list, true) : { x: 0, y: 0, x2: 200, y2: 120 }, p = o.pad, w = Math.ceil(b.x2 - b.x + p * 2), H = Math.ceil(b.y2 - b.y + p * 2);
        const clear = o.clear || d.bg === 'none', svg = s('svg', { xmlns: NS, width: w, height: H, viewBox: `${f1(b.x - p)} ${f1(b.y - p)} ${w} ${H}` });
        if (!clear) svg.append(s('rect', { x: f1(b.x - p), y: f1(b.y - p), width: w, height: H, fill: d.bg }));
        const ctx = { bg: bgColor(), img: k => imgs[k], pre: 'x' + uid() + '-', clear };
        list.forEach(i => { const el = i.t === 'node' ? drawNode(i, ctx) : drawLine(i, geomOf(i).pts, ctx); if (i.t === 'node') el.setAttribute('transform', `translate(${f1(i.x)} ${f1(i.y)})`); el.querySelectorAll('[data-hit]').forEach(q => q.remove()); svg.append(el); });
        return { svg, w, h: H };
    } finally { doc = keep; }
}
function preview(d, imgs, clear) { const { svg } = buildSvg(d, imgs || {}, { pad: 16, clear }); svg.removeAttribute('width'); svg.removeAttribute('height'); return svg; }
const fileName = ext => (doc.name.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'схема') + ext;
function download(blob, name) { const u = URL.createObjectURL(blob), a = h('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); }
// v — вариант для скачивания { bg, clear, tag } из TL.openDownload; без него — как на экране
const svgText = (onlySel, v) => { const r = buildSvg(v ? { ...doc, bg: v.bg } : doc, images, { pad: 24, clear: !!v && v.clear, only: onlySel ? new Set(sel) : null }); return { ...r, text: new XMLSerializer().serializeToString(r.svg) }; };
async function pngBlob(scale, onlySel, v) {
    const r = svgText(onlySel, v);
    let k = Math.min(scale, 12000 / r.w, 12000 / r.h, Math.sqrt((isTouch ? 16e6 : 6e7) / (r.w * r.h)));
    const url = URL.createObjectURL(new Blob([r.text], { type: 'image/svg+xml' })), im = new Image();
    try {
        im.src = url;
        await im.decode();
        if (r.svg.querySelector('image')) await new Promise(q => setTimeout(q, 250)); // Safari дорисовывает вложенные картинки не сразу
        for (let n = 0; n < 4; n++, k /= 2) {
            const c = document.createElement('canvas');
            c.width = Math.round(r.w * k); c.height = Math.round(r.h * k);
            c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
            const b = await new Promise(q => c.toBlob(q, 'image/png'));
            if (b) return b;
        }
        throw new Error('canvas');
    } finally { URL.revokeObjectURL(url); }
}
const empty = () => { if (doc.items.length) return false; toast('Схема пока пустая', true); return true; };
async function exportPng(scale, onlySel, v) {
    if (empty()) return;
    try { download(await pngBlob(scale, onlySel, v), fileName((v && v.tag ? ` (${v.tag})` : '') + '.png')); } catch (e) { console.error(e); toast('Не получилось сделать PNG. Попробуйте SVG', true); }
}
function saveFile() {
    const used = {};
    doc.items.forEach(i => { if (i.img && images[i.img]) used[i.img] = images[i.img]; });
    download(new Blob([JSON.stringify({ app: 'hoichikov4-diagram', ...doc, images: used })], { type: 'application/json' }), fileName('.json'));
}
async function openFile(f) {
    try {
        const r = JSON.parse(await f.text());
        if (r.app !== 'hoichikov4-diagram' || !Array.isArray(r.items)) throw 0;
        const imgs = {};
        for (const k in r.images || {}) if (/^[\w-]{1,40}$/.test(k) && okImage(r.images[k])) imgs[k] = r.images[k];
        await newDoc(cleanDoc(r), imgs);
    } catch (e) { toast('Это не файл схемы', true); }
}
$('docFile').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) openFile(f); });
$('expBtn').addEventListener('click', () => TL.openDownload());
$('fileBtn').addEventListener('click', e => menu(e.currentTarget, [['file-plus', 'Новая схема', () => newDoc(blank())], ['folder-open', 'Мои схемы', openMine], ['images', 'Галерея схем', openGallery], [synced() ? 'share-network' : 'cloud-arrow-up', synced() ? 'Поделиться' : 'Сохранить в аккаунт', toAccount], '-', ['copy', 'Сделать копию схемы', () => newDoc({ ...JSON.parse(JSON.stringify(doc)), name: (doc.name + ' (копия)').slice(0, 80) }, { ...images })], ['bookmark-simple', 'Сохранить как шаблон', TL.saveTemplate], ['file-arrow-up', 'Открыть файл схемы', () => $('docFile').click()], ['file-arrow-down', 'Скачать файл схемы', () => { if (!empty()) saveFile(); }], ...(narrow.matches ? ['-', ['book-open', 'Гайд', () => window.open('/diagram/guide/', '_blank', 'noopener')], ['question', 'Подсказки', openHelp]] : [])]));
$('tplBtn').addEventListener('click', openTemplates);
$('undoBtn').addEventListener('click', undo);
$('redoBtn').addEventListener('click', redo);
$('zoomIn').addEventListener('click', () => zoomMid(1.25));
$('zoomOut').addEventListener('click', () => zoomMid(.8));
$('zoomVal').addEventListener('click', () => zoomMid(1 / view.z));
$('fitBtn').addEventListener('click', fit);
$('helpBtn').addEventListener('click', openHelp);
$('gridBtn').addEventListener('click', () => { grid = !grid; store.set('diagram_grid', grid ? '1' : '0'); syncTop(); render(); });
$('docName').addEventListener('input', e => { doc.name = e.target.value.slice(0, 80); scheduleSave(); });
$('docName').addEventListener('change', e => { doc.name = e.target.value.trim() || 'Без названия'; scheduleSave(); syncTop(); });
$('docName').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });

// ===================== Аккаунт и галерея =====================
// cloud — связь открытой схемы с аккаунтом: { id, rev, owner, pub, dirty }, хранится в записи схемы в IndexedDB.
// Пока связь есть, каждая правка сама уходит в аккаунт. rev — версия на сервере: по ней видна правка с другого устройства.
const me = () => window.Auth && Auth.me;
const synced = () => !!cloud && !!me() && cloud.owner === me().username;
const linkOf = id => location.origin + '/diagram/?d=' + id;
const newCloud = o => ({ id: null, rev: null, pub: false, dirty: false, seq: 0, ...o });
const packCloud = c => c && c.id ? { id: c.id, rev: c.rev, owner: c.owner, pub: c.pub, dirty: c.dirty } : undefined;
// Половинки эмодзи (от обрезки текста) и нулевой символ база не принимает
const wellFormed = t => t.replace(/[\ud800-\udbff](?![\udc00-\udfff])|(?<![\ud800-\udbff])[\udc00-\udfff]|\u0000/g, '');
async function rpc(name, args) {
    try { return await Auth.rpc('diagram_' + name, { p_token: Auth.token, ...args }); } catch (e) {
        if (e instanceof TypeError) throw new Error('Нет связи с сервером');
        if (/schema cache/i.test(e.message)) throw new Error('Аккаунт и галерея схем ещё не включены на сервере');
        throw e;
    }
}
function status() {
    const on = synced(), b = $('cloudBtn'), t = on ? 'Поделиться' : 'В аккаунт';
    if (!dirty) $('saved').textContent = !on ? 'Сохранено в браузере' : cloud.conflict ? 'Есть другая версия' : cloud.err ? 'В аккаунт не сохранилось' : cloud.dirty ? 'Сохраняю в аккаунт…' : 'Сохранено в аккаунте';
    b.title = on ? 'Галерея, ссылка и вставка в вики' : 'Сохранить в аккаунт';
    b.setAttribute('aria-label', b.title);
    b.replaceChildren(ph(on ? 'share-network' : 'cloud-arrow-up'), h('span', { class: 'lb' }, t));
}
function persistCloud(lid, c) {
    return (saveChain = saveChain.then(async () => {
        const d = await db(), tx = d.transaction('docs', 'readwrite'), st = tx.objectStore('docs'), fin = done(tx), rec = await wait(st.get(lid));
        if (rec) { rec.cloud = packCloud(c); st.put(rec); }
        await fin;
    }).catch(e => console.error(e)));
}
function unlink(c, lid) {
    c.gone = true;
    if (cloud === c) { cloud = null; status(); }
    return persistCloud(lid, null);
}
const loadImg = async src => { const im = new Image(); im.src = src; await im.decode(); return im; };
// Для аккаунта картинки всегда пережимаем: база маленькая, а вместе с пикселями в файле могут прийти место съёмки и другие сведения
async function shrinkImage(d) {
    const im = await loadImg(d), W = im.naturalWidth || 600, H = im.naturalHeight || 400;
    for (const m of [2400, 1800, 1400, 1000, 700, 450]) {
        const k = Math.min(1, m / Math.max(W, H)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        let r = c.toDataURL('image/webp', .82);
        if (!r.startsWith('data:image/webp') && d.startsWith('data:image/jpeg')) r = c.toDataURL('image/jpeg', .82);
        if (r.length <= 650000) return r;
    }
    throw new Error('Картинка слишком большая для аккаунта');
}
async function makeThumb(p) {
    const url = URL.createObjectURL(new Blob([p.text], { type: 'image/svg+xml' }));
    try {
        const im = await loadImg(url), k = Math.min(480 / p.w, 320 / p.h, 2), c = document.createElement('canvas'), g = c.getContext('2d');
        if (p.pics) await new Promise(q => setTimeout(q, 250)); // Safari, как в pngBlob
        c.width = Math.max(1, Math.round(p.w * k)); c.height = Math.max(1, Math.round(p.h * k));
        g.fillStyle = p.bg; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(im, 0, 0, c.width, c.height);
        for (const q of [.8, .5, .25]) {
            let r = c.toDataURL('image/webp', q);
            if (!r.startsWith('data:image/webp')) r = c.toDataURL('image/jpeg', q);
            if (r.length <= 60000) return r;
        }
        return null;
    } finally { URL.revokeObjectURL(url); }
}
// Снимок схемы берём сразу, до первого await: дальше могут открыть другую
function cloudPush(force) {
    clearTimeout(cloudTimer);
    const c = cloud;
    if (!synced() || c.gone || (c.conflict && !force)) return cloudChain;
    c.conflict = false;
    const r = buildSvg(doc, images, { pad: 16 });
    const j = {
        c, force, lid: docId, seq: c.seq, imgs: images, name: wellFormed(doc.name),
        data: { v: 1, bg: doc.bg, items: JSON.parse(JSON.stringify(doc.items)).map(i => i.text ? { ...i, text: wellFormed(i.text) } : i) },
        pic: { text: new XMLSerializer().serializeToString(r.svg), w: r.w, h: r.h, bg: bgColor(), pics: !!r.svg.querySelector('image') }
    };
    status();
    return (cloudChain = cloudChain.then(() => pushJob(j)));
}
async function pushJob(j) {
    const c = j.c;
    if (c.gone) return;
    try {
        const thumb = await makeThumb(j.pic).catch(() => null);
        const r = await rpc('save', { p_id: c.id, p_title: j.name, p_data: j.data, p_thumb: thumb, p_rev: j.force ? null : c.rev });
        if (r.gone) { await unlink(c, j.lid); toast('Схему удалили из аккаунта. Она осталась в этом браузере', true); return; }
        if (r.conflict) { c.conflict = true; if (cloud === c) askConflict(); return; }
        c.id = r.id; c.rev = r.rev;
        await persistCloud(j.lid, c);
        for (const k of r.missing) if (okImage(j.imgs[k])) await rpc('image_put', { p_id: c.id, p_key: k, p_data: await shrinkImage(j.imgs[k]) });
        if (c.seq === j.seq) c.dirty = false;
        c.err = null;
    } catch (e) {
        console.error(e);
        if (!c.err) toast(e.message, true);
        c.err = e.message;
        if (!c.id) { c.gone = true; if (cloud === c) cloud = null; }
    } finally {
        if (!c.gone) await persistCloud(j.lid, c);
        status();
    }
}
async function fetchCloud(id, args) {
    const r = await rpc('get', { p_id: id, ...args });
    if (!r) return null;
    const imgs = {};
    for (const k in r.images || {}) if (/^[\w-]{1,40}$/.test(k) && okImage(r.images[k])) imgs[k] = r.images[k];
    return { ...r, imgs, doc: cleanDoc({ ...r.data, name: r.title }) };
}
// Записать только что загруженное из аккаунта в браузер, не считая это правкой
function keepLocal() { dirty = true; return save(); }
async function takeCloud(c) {
    const r = await fetchCloud(c.id);
    if (cloud !== c || !r) return;
    if (c.dirty && !c.conflict) { c.conflict = true; return askConflict(); }
    c.dirty = false; c.conflict = false; c.err = null; c.rev = r.rev; c.pub = r.is_public;
    setDoc(r.doc, r.imgs, docId, docRev, new Set(), c);
    await keepLocal();
}
let lastCheck = 0;
async function checkCloud() {
    const c = cloud, lid = docId;
    if (!synced() || !c.id || c.conflict) return;
    lastCheck = Date.now();
    try {
        await cloudChain;
        const r = await rpc('head', { p_id: c.id });
        await cloudChain;
        if (cloud !== c || c.gone) return;
        if (!r || !r.mine) { await unlink(c, lid); return toast('Схемы больше нет в аккаунте. Она осталась в этом браузере', true); }
        c.pub = r.is_public;
        if (r.rev <= c.rev) { if (c.dirty) cloudPush(); return status(); }
        if (c.dirty) { c.conflict = true; status(); return askConflict(); }
        await takeCloud(c);
        toast('Открыта свежая версия из аккаунта');
    } catch (e) { console.error(e); }
}
function askConflict() {
    const c = cloud, box = dialog('Схему изменили на другом устройстве', 460), shut = () => box.parentNode.remove();
    status();
    box.append(h('p', { class: 'note' }, 'В аккаунте лежит другая версия этой схемы. Какую оставить?'),
        h('div', { class: 'row' }, h('button', { class: 'btn pri', onclick: async () => {
            shut();
            if (cloud !== c) return;
            try { await localCopy(); await takeCloud(c); toast('Открыта версия из аккаунта. Прежняя сохранена копией в этом браузере'); } catch (e) { toast(e.message, true); }
        } }, 'Из аккаунта, эту сохранить копией')),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { shut(); if (cloud === c) cloudPush(true); } }, 'Эту, заменить версию в аккаунте')));
}
function localCopy() {
    const nid = uid(), data = JSON.parse(JSON.stringify(doc)), pics = images;
    data.name = (data.name + ' (копия)').slice(0, 80);
    return db().then(d => {
        const tx = d.transaction(['docs', 'images'], 'readwrite');
        tx.objectStore('docs').put({ id: nid, name: data.name, updated: Date.now(), data, rev: Math.random() });
        for (const k of new Set(data.items.map(i => i.img))) if (k && pics[k]) tx.objectStore('images').put(pics[k], nid + '/' + k);
        return done(tx);
    });
}

let afterLogin = null;
function login(f) { afterLogin = { f, t: Date.now() }; Auth.openLogin(); }
async function toAccount() {
    if (empty()) return;
    if (!me()) return login(toAccount);
    endEdit();
    if (synced()) return openShare();
    const c = cloud = newCloud({ owner: me().username, dirty: true });
    await save();
    if (cloud !== c) return;
    await cloudPush();
    if (cloud === c && !c.err && !c.conflict) toast('Схема в аккаунте. Дальше она сохраняется сама');
}
const copyText = async (t, ok) => { try { await navigator.clipboard.writeText(t); toast(ok); } catch (e) { toast('Браузер не дал скопировать', true); } };
const copyRow = (label, text, ok) => h('div', { class: 'row' }, h('label', {}, label), h('input', { class: 'fld', readOnly: true, value: text, 'aria-label': label, onfocus: e => e.target.select() }), h('button', { class: 'btn', title: 'Скопировать', 'aria-label': 'Скопировать: ' + label, onclick: () => copyText(text, ok) }, ph('copy')));
const wikiCode = id => `[[diagram:${id}]]`;
function openShare() {
    const c = cloud, lid = docId;
    if (c.conflict) return askConflict();
    if (!c.id) return toast('Схема ещё сохраняется в аккаунт');
    const box = dialog('Поделиться схемой', 520);
    const toggle = async e => {
        e.currentTarget.disabled = true;
        try {
            if (!c.pub) { await cloudPush(); if (c.dirty || c.err || c.gone) throw new Error(c.err || 'Схема ещё не сохранилась, попробуйте ещё раз'); }
            c.pub = await rpc('publish', { p_id: c.id, p_public: !c.pub });
            await persistCloud(lid, c);
        } catch (err) { toast(err.message, true); }
        if (cloud === c && box.isConnected) openShare();
    };
    let sure = false;
    box.append(h('p', { class: 'note', style: 'margin-bottom:10px' }, c.pub ? 'Схему видят все: в галерее, по ссылке и в статьях вики. Ваши правки сразу видны всем.' : 'Схему видите только вы, с любого устройства после входа. Чтобы дать ссылку или вставить её в вики, откройте её всем.'));
    if (c.pub) box.append(copyRow('Ссылка', linkOf(c.id), 'Ссылка скопирована'), copyRow('Для вики', wikiCode(c.id), 'Код скопирован. Вставьте его в текст статьи'));
    box.append(h('div', { class: 'row', style: 'margin-top:12px' },
        h('button', { class: 'btn' + (c.pub ? '' : ' pri'), onclick: toggle }, ph(c.pub ? 'lock-simple' : 'globe'), c.pub ? 'Закрыть от всех' : 'Открыть всем'),
        h('button', { class: 'btn', onclick: async e => {
            if (!sure) { sure = true; e.currentTarget.textContent = 'Точно убрать? В браузере останется'; return; }
            e.currentTarget.disabled = true;
            try { await cloudChain; await rpc('delete', { p_id: c.id }); await unlink(c, lid); box.parentNode.remove(); toast('Схема убрана из аккаунта'); } catch (err) { toast(err.message, true); box.parentNode.remove(); }
        } }, 'Убрать из аккаунта')));
}
async function localOf(id) {
    try {
        const d = await db(), r = (await wait(d.transaction('docs').objectStore('docs').getAll())).find(q => q.cloud && q.cloud.id === id && me() && q.cloud.owner === me().username);
        return r && r.id;
    } catch (e) { return null; }
}
// Своя схема открывается для правки, чужая — для просмотра
async function openCloud(id) {
    const lid = me() && await localOf(id);
    if (lid) { if (lid !== docId) { await save(); await openDoc(lid); } return true; }
    const r = await fetchCloud(id);
    if (!r) { toast('Схема удалена или закрыта автором', true); return false; }
    if (!r.mine) { viewer(r); return true; }
    await save();
    setDoc(r.doc, r.imgs, uid(), undefined, new Set(), newCloud({ id: r.id, rev: r.rev, owner: r.author, pub: r.is_public }));
    await keepLocal();
    return true;
}
function viewer(r) {
    const box = dialog(r.title, 1000), { svg } = buildSvg(r.doc, r.imgs, { pad: 20 }), shut = () => box.parentNode.remove();
    svg.removeAttribute('width'); svg.removeAttribute('height');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', r.title);
    if (r.is_public) history.replaceState(null, '', '?d=' + r.id);
    let sure = false;
    box.append(h('p', { class: 'note', style: 'margin-bottom:10px' }, 'Автор: ', h('a', { href: '/forum/#user-' + encodeURIComponent(r.author), style: 'text-decoration:underline' }, r.author), ', ' + new Date(r.updated_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) + (r.is_public ? '' : '. Схема закрыта')),
        h('div', { class: 'view' }, svg),
        h('div', { class: 'row', style: 'margin-top:12px' },
            h('button', { class: 'btn pri', onclick: async () => { shut(); try { if (r.mine) await openCloud(r.id); else await newDoc(r.doc, r.imgs); } catch (e) { toast(e.message, true); } } }, ph('pencil-simple'), r.mine ? 'Править' : 'Открыть копию в редакторе'),
            r.is_public && h('button', { class: 'btn', onclick: () => copyText(linkOf(r.id), 'Ссылка скопирована') }, ph('link-simple'), 'Ссылка'),
            r.is_public && h('button', { class: 'btn', onclick: () => copyText(wikiCode(r.id), 'Код скопирован. Вставьте его в текст статьи') }, ph('book-open'), 'Код для вики'),
            !r.mine && Auth.isAdmin && h('button', { class: 'btn', onclick: async e => {
                if (!sure) { sure = true; e.currentTarget.textContent = 'Точно удалить у автора?'; return; }
                try { await rpc('delete', { p_id: r.id }); toast('Схема удалена'); openGallery(); } catch (err) { toast(err.message, true); }
            } }, ph('trash'), 'Удалить')));
}
const thumbView = (t, alt, go) => h('div', { class: 'pv', onclick: go }, okImage(t) ? h('img', { src: t, alt, loading: 'lazy' }) : h('i', { class: 'ph ph-flow-arrow', style: 'font-size:28px;color:var(--mute)' }));
const count = n => n + ' ' + plural(n, 'элемент', 'элемента', 'элементов');
const day = t => new Date(t).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
function openGallery() {
    const box = dialog('Галерея схем', 900), g = h('div', { class: 'cards' }), note = h('p', { class: 'note', style: 'margin:10px 0' });
    const more = h('button', { class: 'btn', style: 'display:none', onclick: () => load() }, 'Показать ещё');
    const q = h('input', { class: 'fld', type: 'search', maxLength: 60, placeholder: 'Название или автор', 'aria-label': 'Поиск по галерее', style: 'width:100%', oninput: () => { clearTimeout(timer); timer = setTimeout(() => load(true), 350); } });
    let timer = 0, run = 0, off = 0, seen = new Set();
    async function load(fresh) {
        const my = ++run;
        if (fresh) { off = 0; seen = new Set(); }
        note.textContent = 'Загружаю…'; more.style.display = 'none';
        try {
            const L = await Auth.rpc('diagram_public', { p_search: q.value.trim() || null, p_offset: off, p_limit: 24 });
            if (my !== run) return;
            if (!off) g.replaceChildren();
            off += L.length;
            L.filter(r => !seen.has(r.id) && seen.add(r.id)).forEach(r => {
                const go = async () => { try { const f = await fetchCloud(r.id); if (f) viewer(f); else toast('Автор закрыл или удалил эту схему', true); } catch (e) { toast(e.message, true); } };
                g.append(h('div', { class: 'card' }, thumbView(r.thumb, r.title, go), h('div', { class: 'cp' }, h('b', { title: r.title }, r.title), h('span', {}, r.author + ', ' + count(r.items)), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: go }, 'Посмотреть')))));
            });
            more.style.display = L.length === 24 ? '' : 'none';
            note.textContent = off ? '' : q.value.trim() ? 'Ничего не нашлось.' : 'Пока пусто. Сохраните свою схему в аккаунт и откройте её всем: она появится здесь первой.';
        } catch (e) { if (my === run) note.textContent = /schema cache/i.test(e.message) ? 'Галерея ещё не включена на сервере.' : 'Не получилось загрузить галерею. Проверьте интернет.'; }
    }
    box.append(q, note, g, h('div', { class: 'row', style: 'justify-content:center' }, more));
    load(true);
}
// /diagram/?embed=ID: только картинка схемы, для вставки в вики. Показываем то, что видят все
async function bootEmbed(id) {
    const host = $('embed');
    let r = null, msg = 'Схема удалена или закрыта автором';
    try { r = await fetchCloud(id, { p_token: '' }); } catch (e) { msg = 'Не получилось загрузить схему'; }
    if (!r) { host.append(h('p', { class: 'note' }, msg)); if (parent !== window) parent.postMessage({ diagram: id, w: 640, h: 90 }, location.origin); return; }
    const { svg, w, h: H } = buildSvg(r.doc, r.imgs, { pad: 16 });
    svg.setAttribute('width', '100%'); svg.setAttribute('height', '100%');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', r.title);
    host.append(h('a', { href: linkOf(id), target: '_blank', rel: 'noopener', title: `«${r.title}», автор ${r.author}. Открыть схему` }, svg));
    if (parent !== window) parent.postMessage({ diagram: id, w, h: H }, location.origin);
}
$('cloudBtn').addEventListener('click', toAccount);
$('galBtn').addEventListener('click', openGallery);

// ===================== Показ по шагам и видео =====================
// Порядок, если шаги не расставлены вручную: блоки по направлению схемы, рамки и закреплённый фон сразу
function autoSteps() {
    const m = new Map(), list = doc.items.filter(i => !i.hid), nodes = list.filter(i => i.t === 'node' && i.shape !== 'frame' && i.shape !== 'legend' && !i.lock);
    let n = 0;
    if (nodes.length) {
        const b = bounds(nodes), wide = b.x2 - b.x > (b.y2 - b.y) * 1.8, c = i => { const q = center(i); return wide ? [q.x, q.y] : [q.y, q.x]; };
        nodes.sort((a, z) => { const p = c(a), q = c(z); return Math.abs(p[0] - q[0]) > 12 ? p[0] - q[0] : p[1] - q[1]; }).forEach(i => m.set(i, ++n));
    }
    list.forEach(i => {
        if (m.has(i)) return;
        if (i.t === 'edge' && (i.a.id || i.b.id)) m.set(i, Math.max(0, ...['a', 'b'].map(k => (i[k].id && m.get(byId(i[k].id))) || 0)));
        else m.set(i, i.t === 'node' || i.lock || (i.t === 'edge' && nodes.length) ? 0 : ++n);
    });
    return m;
}
function showSteps() {
    const list = doc.items.filter(i => !i.hid);
    let m;
    if (list.some(i => i.st)) {
        m = new Map(list.map(i => [i, i.st || 0]));
        // стрелка не может появиться раньше блоков, которые соединяет
        list.forEach(i => { if (i.t === 'edge') m.set(i, Math.max(m.get(i), ...['a', 'b'].map(k => (i[k].id && m.get(byId(i[k].id))) || 0))); });
    } else m = autoSteps();
    const used = [...new Set(m.values())].filter(Boolean).sort((a, b) => a - b);
    list.forEach(i => m.set(i, m.get(i) ? used.indexOf(m.get(i)) + 1 : 0));
    return { list, m, total: used.length };
}
// Каждый элемент заранее рисуется в свою картинку, кадр собирается из них
async function showLayers(W, H, foot, bg) {
    const { list, m, total } = showSteps(), b = bounds(list, true), p = Math.min(W, H) * .06, k = Math.min((W - p * 2) / (b.x2 - b.x || 1), (H - foot - p * 2) / (b.y2 - b.y || 1), 3 * Math.max(1, W / 1920));
    const ox = W / 2 - (b.x + b.x2) / 2 * k, oy = (H - foot) / 2 - (b.y + b.y2) / 2 * k, urls = [];
    const raster = async (el, q, wait) => {
        const w = q.x2 - q.x, hh = q.y2 - q.y, svg = s('svg', { xmlns: NS, width: Math.ceil(w * k), height: Math.ceil(hh * k), viewBox: `${q.x} ${q.y} ${w} ${hh}` }, el), u = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' })), im = new Image();
        urls.push(u);
        im.src = u;
        await im.decode();
        if (wait) await new Promise(z => setTimeout(z, 250)); // Safari: вложенные картинки появляются не сразу
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.ceil(w * k)); c.height = Math.max(1, Math.ceil(hh * k));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        return { c, x: q.x * k + ox, y: q.y * k + oy };
    };
    try {
        const layers = await Promise.all(list.map(async i => {
            const ctx = { bg: bg || bgColor(), img: z => images[z], pre: 's' + uid() + '-', clear: !bg && doc.bg === 'none' }, q = boxOf(i, true), step = m.get(i);
            q.x -= 6; q.y -= 6; q.x2 += 6; q.y2 += 6;
            if (i.t === 'node') {
                const el = drawNode(i, ctx);
                el.setAttribute('transform', `translate(${i.x} ${i.y})`);
                return { step, node: true, ...await raster(el, q, !!i.img) };
            }
            const P = geomOf(i).pts, w = LK.reach(i, (i.mode === 'fat' ? fatW(i) * 2.2 : Math.max(i.sw, headLen(i.sw)) * 1.3) / 2) * 2 * k, out = { step, path: P.map(z => [(z.x - q.x) * k, (z.y - q.y) * k]), len: lengths(P).pop() * k, w, ...await raster(drawLine({ ...i, text: '' }, P, ctx), q) };
            if (i.text) { const l = labelBox(i, P, lengths(P)); out.label = await raster(drawLine(i, P, ctx), { x: l.x - 2, y: l.y - 1, x2: l.x + l.w + 2, y2: l.y + l.h + 1 }); }
            return out;
        }));
        return { layers, total };
    } finally { urls.forEach(u => URL.revokeObjectURL(u)); }
}
const T_NODE = 450, T_LINE = 750;
function stepTime(L, n) { const a = L.filter(l => l.step === n); return (a.some(l => l.node) ? T_NODE : 0) + (a.some(l => !l.node) ? T_LINE : 0); }
const maskCv = document.createElement('canvas');
// n — текущий шаг, t — сколько миллисекунд он уже идёт
function showFrame(g, L, n, t, bg) {
    const ease = v => 1 - (1 - clamp(v, 0, 1)) ** 3, late = L.some(l => l.step === n && l.node) ? T_NODE * .8 : 0;
    g.globalAlpha = 1;
    g.fillStyle = bg;
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    for (const l of L) {
        if (l.step > n) continue;
        const q = l.step < n || !n ? 1 : l.node ? ease(t / T_NODE) : clamp((t - late) / T_LINE, 0, 1);
        if (q <= 0) continue;
        if (q >= 1) { g.globalAlpha = 1; g.drawImage(l.c, l.x, l.y); if (l.label) g.drawImage(l.label.c, l.label.x, l.label.y); continue; }
        if (l.node) {
            const z = .9 + .1 * q, w = l.c.width, hh = l.c.height;
            g.globalAlpha = q;
            g.drawImage(l.c, l.x + w * (1 - z) / 2, l.y + hh * (1 - z) / 2, w * z, hh * z);
        } else {
            maskCv.width = l.c.width; maskCv.height = l.c.height;
            const c = maskCv.getContext('2d');
            c.lineWidth = l.w; c.lineJoin = 'round';
            c.setLineDash([l.len * ease(q), l.len * 2 + 10]);
            c.beginPath(); l.path.forEach((p, k) => k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
            c.globalCompositeOperation = 'source-in';
            c.drawImage(l.c, 0, 0);
            g.globalAlpha = 1;
            g.drawImage(maskCv, l.x, l.y);
            if (l.label) { g.globalAlpha = clamp((q - .45) / .4, 0, 1); g.drawImage(l.label.c, l.label.x, l.label.y); }
        }
    }
    g.globalAlpha = 1;
}
let showing = false;
async function openShow(record, v) {
    if (showing || empty()) return;
    if (!doc.items.some(i => !i.hid)) return toast('Все элементы скрыты', true);
    showing = true;
    endEdit(); closeMenu();
    const c = h('canvas'), num = h('span', { class: 'val', style: 'width:auto;min-width:46px;text-align:center' }), auto = h('button', { class: 'btn', title: 'Листать само', 'aria-label': 'Листать само', onclick: () => { play = !play; if (play && n >= total) go(0); sync(); } }), bar = h('div', { class: 'bar' });
    const D = h('div', { class: 'show', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Показ схемы' }, c, bar);
    let n = 0, t0 = 0, play = !!record, alive = true, rec = null, kept = true, L = [], total = 0;
    const bg = v ? v.bg : bgColor(), g = c.getContext('2d'), W = record ? 1920 : Math.round(innerWidth * Math.min(2, devicePixelRatio || 1)), H = record ? 1080 : Math.round(innerHeight * Math.min(2, devicePixelRatio || 1));
    c.width = W; c.height = H;
    D.style.background = bg;
    const go = k => { n = clamp(k, 0, total); t0 = performance.now(); sync(); };
    const sync = () => { num.textContent = `${n} / ${total}`; auto.replaceChildren(ph(play ? 'pause' : 'play')); };
    // Первое нажатие во время анимации доводит шаг до конца, следующее открывает новый
    const next = () => { if (n && performance.now() - t0 < stepTime(L, n)) t0 = -1e9; else if (n < total) go(n + 1); };
    const close = () => {
        if (!alive) return;
        alive = false; showing = false;
        if (rec && rec.state !== 'inactive') { kept = false; rec.stop(); }
        removeEventListener('keydown', key, true);
        document.removeEventListener('fullscreenchange', full);
        if (document.fullscreenElement === D) document.exitFullscreen().catch(() => {});
        D.remove();
    };
    const key = e => {
        e.stopImmediatePropagation();
        if (e.key === 'Escape') { e.preventDefault(); return close(); }
        if (record || e.target.closest('.bar') && (e.key === 'Enter' || e.key === ' ')) return;
        if (['ArrowRight', 'ArrowDown', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
        if (['ArrowLeft', 'ArrowUp', 'Backspace', 'PageUp'].includes(e.key)) { e.preventDefault(); play = false; go(n - 1); t0 = -1e9; }
    };
    let wasFull = false;
    const full = () => { if (document.fullscreenElement === D) wasFull = true; else if (wasFull) close(); };
    addEventListener('keydown', key, true);
    document.addEventListener('fullscreenchange', full);
    document.body.append(D);
    const x = h('button', { class: 'btn', title: 'Закрыть (Esc)', 'aria-label': 'Закрыть', onclick: close }, ph('x'));
    if (record) bar.append(h('span', { class: 'note' }, 'Записываю видео. Не сворачивайте вкладку'), num, x);
    else {
        bar.append(h('button', { class: 'btn', title: 'Назад', 'aria-label': 'Назад', onclick: () => { play = false; go(n - 1); t0 = -1e9; } }, ph('caret-left')), num, h('button', { class: 'btn', title: 'Дальше', 'aria-label': 'Дальше', onclick: next }, ph('caret-right')), auto, x);
        c.addEventListener('click', next);
        if (D.requestFullscreen) D.requestFullscreen().catch(() => {});
    }
    try { ({ layers: L, total } = await showLayers(W, H, record ? 0 : 40 * H / innerHeight, v && v.bg)); } catch (e) { console.error(e); close(); return toast('Не получилось подготовить показ', true); }
    if (!alive) return;
    const chunks = [];
    let endAt = 0;
    if (record) {
        const type = ['video/mp4;codecs=avc1.640028', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(q => MediaRecorder.isTypeSupported(q));
        showFrame(g, L, 0, 0, bg);
        try {
            rec = new MediaRecorder(c.captureStream(30), { mimeType: type, videoBitsPerSecond: 12e6 });
            rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
            rec.onerror = () => { close(); toast('Запись видео прервалась', true); };
            rec.onstop = () => { if (!kept) return; close(); if (chunks.length) { download(new Blob(chunks, { type: type.split(';')[0] }), fileName((v && v.tag ? ` (${v.tag})` : '') + (type.includes('mp4') ? '.mp4' : '.webm'))); toast('Видео готово'); if (v && v.then) setTimeout(v.then, 400); } else toast('Не получилось записать видео', true); };
            rec.start(1000);
        } catch (e) { console.error(e); close(); return toast('Этот браузер не умеет записывать видео', true); }
    }
    go(!record && !L.some(l => !l.step) ? 1 : 0);
    (function tick(now) {
        if (!alive) return;
        const t = performance.now() - t0;
        showFrame(g, L, n, t, bg);
        if (play && t > stepTime(L, n) + (n ? 900 : 500)) {
            if (n < total) go(n + 1);
            else if (!record) { play = false; sync(); }
            else if (!endAt) endAt = performance.now() + 1200;
        }
        if (endAt && performance.now() > endAt && rec.state === 'recording') { endAt = Infinity; rec.stop(); }
        requestAnimationFrame(tick);
    })();
}
$('showBtn').addEventListener('click', () => openShow());

// ===================== Заготовки =====================
const TPL = [
    ['Союзы и войны', 'Кто с кем в союзе и кто воюет', () => {
        const I = [], n = (x, y, name, st, dir) => { const q = newNode('flag', x, y, 120, 76, name, { stripes: st, dir: dir || 'h', fs: 17, bo: true }); I.push(q); return { id: q.id }; };
        I.push(newNode('frame', -60, -70, 250, 440, 'Северный пакт', { stroke: '#2557c9', fs: 18 }), newNode('frame', 520, -70, 250, 440, 'Южная лига', { stroke: '#b3261e', fs: 18 }));
        const a = n(5, 0, 'Империя', ['#1f1f1f', '#d9a514', '#ffffff']), b = n(5, 220, 'Королевство', ['#2557c9', '#ffffff', '#2557c9'], 'v'), c = n(585, 0, 'Республика', ['#b3261e', '#ffffff', '#b3261e']), d = n(585, 220, 'Княжество', ['#2e7d4f', '#d9a514'], 'v'), e = n(295, 370, 'Нейтральное государство', ['#ffffff', '#2b8a9e'], 'cross');
        I.push(newEdge(a, b, { hA: 'arrow', text: 'союз', stroke: '#2e7d4f', sw: 3, a: { ...a, side: 'l' }, b: { ...b, side: 'l' }, bend: { t: .5, d: .16 } }), newEdge(a, c, { mode: 'fat', stroke: '#b3261e', sw: 4, hB: 'none', text: 'война', bo: true }), newEdge(d, b, { text: 'ультиматум', dash: 'dash', stroke: '#c8641b', sw: 2.5, bend: { t: .5, d: .1 } }), newEdge(c, d, { text: 'поставки', stroke: '#6e6e6e', a: { ...c, side: 'r' }, b: { ...d, side: 'r' }, bend: { t: .5, d: -.16 } }), newEdge(e, b, { text: 'торговля', mode: 'curve', dash: 'dot', hA: 'arrow', a: { ...e, side: 'l' }, b: { ...b, side: 'r' } }));
        return I;
    }],
    ['Структура власти', 'Глава, правительство, ведомства', () => {
        const I = [], n = (x, y, t, o) => { const q = newNode('round', x, y, 180, 64, t, o); I.push(q); return { id: q.id }; }, L = (a, b) => I.push(newEdge(a, b, { mode: 'elbow', hB: 'none' }));
        const p = n(260, 0, 'Глава государства', { fill: '#2557c9', stroke: 'none', bo: true, fs: 18 }), g = n(0, 130, 'Правительство', { bo: true }), s1 = n(260, 130, 'Парламент', { bo: true }), c = n(520, 130, 'Верховный суд', { bo: true });
        [g, s1, c].forEach(q => L(p, q));
        ['Министерство обороны', 'Министерство финансов', 'Министерство иностранных дел'].forEach((t, k) => I.push(newEdge({ ...g, side: 'l' }, { ...n(20, 240 + k * 84, t, { fs: 15 }), side: 'l' }, { mode: 'elbow', hB: 'none' })));
        ['Верхняя палата', 'Нижняя палата'].forEach((t, k) => I.push(newEdge({ ...s1, side: 'l' }, { ...n(280, 240 + k * 84, t, { fs: 15 }), side: 'l' }, { mode: 'elbow', hB: 'none' })));
        return I;
    }],
    ['Родословная', 'Династия по поколениям', () => {
        const I = [], n = (x, y, t, o) => { const q = newNode('rect', x, y, 150, 72, t, { fs: 15, font: 'serif', ...o }); I.push(q); return { id: q.id }; }, K = { fill: '#d9a514', stroke: 'none' };
        const a = n(150, 0, 'Основатель\n1801–1862', { ...K, bo: true }), b = n(380, 0, 'Супруга\n1810–1870'), c = n(40, 150, 'Старший сын\n1830–1891', { ...K }), d = n(265, 150, 'Дочь\n1834–1899'), e = n(490, 150, 'Младший сын\n1841–1903'), f = n(40, 300, 'Внук\n1858–1920', { ...K }), g = n(490, 300, 'Внучка\n1870–1941');
        I.push(newEdge(a, b, { text: 'брак', hB: 'none', dash: 'dash', fs: 13 }));
        [[a, c], [a, d], [a, e], [c, f], [e, g]].forEach(([x, y]) => I.push(newEdge({ ...x, side: 'b' }, { ...y, side: 't' }, { mode: 'elbow', hB: 'none' })));
        I.push(newNode('text', 40, 405, 40, 20, 'Золотым отмечены правители', { fs: 14, it: true }));
        return I;
    }],
    ['Хронология', 'События по датам', () => {
        const I = [newEdge({ x: 0, y: 200 }, { x: 900, y: 200 }, { sw: 4 })];
        [['1901', 'Переворот', '#b3261e'], ['1905', 'Первая конституция', '#2557c9'], ['1912', 'Начало войны', '#b3261e'], ['1916', 'Перемирие', '#2e7d4f'], ['1920', 'Новые границы', '#d9a514']].forEach(([y, t, c], k) => {
            const x = 90 + k * 170, up = k % 2 === 0, dot = newNode('ellipse', x - 9, 191, 18, 18, '', { fill: c, stroke: 'none' }), q = newNode('round', x - 80, up ? 50 : 270, 160, 80, y + '\n' + t, { stroke: c, sw: 2.5 });
            I.push(newEdge({ id: dot.id }, { id: q.id }, { hB: 'none', stroke: c }), dot, q);
        });
        return I;
    }],
    ['Причины и следствия', 'Цепочка событий', () => {
        const I = [], n = (sh, x, y, t, o) => { const q = newNode(sh, x, y, sh === 'diamond' ? 190 : 170, sh === 'diamond' ? 120 : 70, t, o); I.push(q); return { id: q.id }; }, E = (a, b, t, o) => I.push(newEdge(a, b, { text: t || '', ...o }));
        const a = n('pill', 0, 25, 'Экономический кризис', { fill: '#1f1f1f', stroke: 'none' }), b = n('round', 250, 25, 'Недовольство в столице'), c = n('diamond', 500, 0, 'Власть идёт на уступки?', { stroke: '#d9a514', sw: 2.5, fs: 15 }), d = n('round', 780, -70, 'Реформы', { fill: '#2e7d4f', stroke: 'none' }), e = n('round', 780, 120, 'Восстание', { fill: '#b3261e', stroke: 'none' });
        E(a, b); E(b, c); E(c, d, 'да', { mode: 'curve' }); E(c, e, 'нет', { mode: 'curve' });
        return I;
    }]
];
let extraTpl; // ещё заготовки, файлами в формате схемы: { name, note, bg, items }
function openTemplates() {
    const box = dialog('Заготовки', 760), g = h('div', { class: 'cards' });
    box.append(h('p', { class: 'note', style: 'margin-bottom:12px' }, 'Заготовка откроется новой схемой. Текст, цвета и флаги можно поменять.'), g);
    g.append(h('button', { class: 'card', onclick: () => { box.parentNode.remove(); newDoc(blank()); } }, h('div', { class: 'pv' }, h('i', { class: 'ph ph-plus', style: 'font-size:28px;color:var(--mute)' })), h('div', { class: 'cp' }, h('b', {}, 'Пустая схема'), h('span', {}, 'Начать с чистого листа'))));
    TL.templates(box);
    const add = (name, note, make) => g.append(h('button', { class: 'card', onclick: () => { box.parentNode.remove(); newDoc(make()); } }, h('div', { class: 'pv' }, preview(make())), h('div', { class: 'cp' }, h('b', {}, name), h('span', {}, note))));
    TPL.forEach(([name, note, f]) => add(name, note, () => { const d = blank(); d.name = name; d.items = f(); d.items.forEach(fitText); return d; }));
    extraTpl = extraTpl || fetch('/diagram/templates.json?v=1').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    extraTpl.then(L => L.forEach(q => add(q.name, q.note, () => ({ ...cleanDoc(q), bg: blank().bg })))).catch(e => { console.error(e); extraTpl = null; });
}

// ===================== Запуск =====================
new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
let first = true;
new ResizeObserver(() => { if (first && rect().width) { first = false; fit(); } else render(); }).observe(stage);
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => {
    if (document.hidden) { save(); if (cloud && cloud.dirty) cloudPush(); } else if (Date.now() - lastCheck > 20000) checkCloud();
});
addEventListener('online', () => { if (cloud && cloud.dirty) cloudPush(); });
addEventListener('beforeunload', e => { if (dirty) { save(); e.preventDefault(); } });
(async () => {
    const q = new URLSearchParams(location.search), num = k => /^\d{1,12}$/.test(q.get(k) || '') ? +q.get(k) : 0, want = num('d');
    if (num('embed')) return bootEmbed(num('embed'));
    setDoc(blank(), {}, uid(), undefined, new Set());
    $('saved').textContent = '';
    const last = store.get('diagram_last');
    let shown = false;
    try { shown = !!last && await openDoc(last); } catch (e) { console.error(e); }
    await Auth.ready;
    Auth.onChange(m => {
        if (cloud || doc.items.length) status();
        if (!m) return;
        checkCloud();
        const a = afterLogin;
        afterLogin = null;
        if (a && Date.now() - a.t < 180000) a.f();
    });
    if (want) try { shown = await openCloud(want) || shown; } catch (e) { toast(e.message, true); }
    if (!shown && !doc.items.length && !document.querySelector('.dlg')) openTemplates();
})();
})();
