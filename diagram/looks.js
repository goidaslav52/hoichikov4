// Дополнение к редактору схем: виды стрелок, виды связей с условными знаками, подложка.
// Подключается перед diagram.js. Работает только с тем, что передал diagram.js: DiagramLooks(() => ({ doc, commit, … })).
//   стрелка и линия от руки: look — вид, c2 — второй цвет для «Перехода», rim — цвет обводки
//   стрелка: mark — значок, mt — его место (0…1), lm: 'plate' | 'halo' — вид подписи, kind и kn — вид связи и его название
//   схема: kinds: [{ id, name, stroke, sw, dash, hA, hB, look, c2, rim, mark, fat }] — нет, пока виды связей не тронули.
//          В аккаунте хранятся только items, поэтому вид связи целиком восстанавливается из стрелки: оформление в ней самой, название в kn
//   блок shape 'legend': условные знаки, rows — снимок видов, которые есть на схеме
// Ничего из этого нет — всё рисуется как раньше.
window.DiagramLooks = function (get) {
'use strict';
const NS = 'http://www.w3.org/2000/svg';
let env;
const E = () => env || (env = get());
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const R = n => Math.round(n * 100) / 100;

const LOOKS = {
    line: 'Обычная', dash: 'Пунктир', dots: 'Точки', taper: 'Клинок', staff: 'Штабная', ribbon: 'Лента', grad: 'Переход', neon: 'Свечение',
    scale: 'Линейка', double: 'Двойная', chevron: 'Шевроны', chain: 'Цепь', teeth: 'Зубцы', wave: 'Волна', bolt: 'Молния', sketch: 'От руки'
};
const NATIVE = { line: 'solid', dash: 'dash', dots: 'dot' }; // эти три — обычная линия со штрихом, поле look им не нужно
const OWN = Object.keys(LOOKS).filter(k => !NATIVE[k]);
const SIZE = { taper: [.35, 1.5], staff: [1.3, 2.5], ribbon: [1.6, 1.6] }, WIDE = Object.keys(SIZE); // половина толщины у начала и у наконечника, в долях sw
const MARKS = { break: 'Разрыв', cross: 'Крест', q: 'Вопрос', ok: 'Галочка' };
const LABELS = { plate: 'Цветная плашка', halo: 'С обводкой' };
const HEADS = ['none', 'arrow', 'open', 'circle', 'diamond', 'bar'];
const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const MUST = ['stroke', 'sw', 'dash', 'hA', 'hB'], MAY = ['look', 'c2', 'rim', 'mark'];
const KINDS = [
    { id: 'union', name: 'Союз', stroke: '#2e7d4f', sw: 3, dash: 'solid', hA: 'arrow', hB: 'arrow' },
    { id: 'war', name: 'Война', stroke: '#b3261e', sw: 4, dash: 'solid', hA: 'arrow', hB: 'arrow' },
    { id: 'depend', name: 'Зависимость', stroke: '#6e6e6e', sw: 2.5, dash: 'solid', hA: 'none', hB: 'circle' },
    { id: 'trade', name: 'Торговля', stroke: '#2557c9', sw: 2.5, dash: 'dash', hA: 'arrow', hB: 'arrow' },
    { id: 'aid', name: 'Помощь', stroke: '#d9a514', sw: 3, dash: 'solid', hA: 'none', hB: 'arrow', look: 'chevron' },
    { id: 'rupture', name: 'Разрыв', stroke: '#6e6e6e', sw: 2.5, dash: 'dash', hA: 'none', hB: 'none', mark: 'break' }
];

// ===================== Проверка данных из файла =====================
const short = v => [...(typeof v === 'string' ? v : '').slice(0, 200)].slice(0, 40).join('').replace(/[\ud800-\udfff]|\0/gu, ''); // половинки эмодзи база не принимает
const has = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
const ID = v => typeof v === 'string' && /^[\w-]{1,40}$/.test(v);
const hex = v => typeof v === 'string' && HEX.test(v);
const num = (v, a, b, d) => v !== null && v !== '' && Number.isFinite(+v) ? clamp(+v, a, b) : d;
function cleanLine(r, edge) {
    const o = {};
    if (OWN.includes(r.look)) o.look = r.look;
    if (hex(r.c2)) o.c2 = r.c2;
    if (hex(r.rim)) o.rim = r.rim;
    if (!edge) return o;
    if (has(MARKS, r.mark)) o.mark = r.mark;
    if (r.mt != null) o.mt = num(r.mt, .05, .95, .5);
    if (has(LABELS, r.lm)) o.lm = r.lm;
    if (ID(r.kind)) { o.kind = r.kind; o.kn = short(r.kn); }
    return o;
}
function cleanKind(r) {
    if (!r || typeof r !== 'object' || !ID(r.id)) return null;
    const o = { id: r.id, name: short(r.name), stroke: hex(r.stroke) || r.stroke === 'auto' ? r.stroke : 'auto', sw: num(r.sw, 1, 16, 2), dash: ['solid', 'dash', 'dot'].includes(r.dash) ? r.dash : 'solid', hA: HEADS.includes(r.hA) ? r.hA : 'none', hB: HEADS.includes(r.hB) ? r.hB : 'arrow' };
    const x = cleanLine(r, true);
    for (const k of ['look', 'c2', 'rim', 'mark']) if (x[k]) o[k] = x[k];
    if (r.fat) o.fat = true;
    return o;
}
function cleanKinds(list) {
    const seen = new Set();
    return (Array.isArray(list) ? list : []).slice(0, 40).map(cleanKind).filter(k => k && !seen.has(k.id) && seen.add(k.id));
}
// Вид связи по стрелке, у которой он стоит
function rebuild(e) { const k = { id: e.kind, name: e.kn || '' }; MUST.forEach(f => { k[f] = e[f]; }); MAY.forEach(f => { if (e[f]) k[f] = e[f]; }); if (e.mode === 'fat') k.fat = true; return k; }
// Поля схемы сверх обычных
function cleanDoc(r, items) {
    let kinds = cleanKinds(r.kinds);
    const lost = new Map();
    let looks = 0;
    items.forEach(i => { if (i.look && ++looks > 800) delete i.look; }); // тысячи сложных линий вешают браузер у того, кто открыл чужую схему
    items.forEach(i => {
        if (!i.kind || lost.has(i.kind) || kinds.some(k => k.id === i.kind)) return;
        if (kinds.length + lost.size < 40) lost.set(i.kind, rebuild(i)); else drop(i); // не больше 40 видов, как и в файле
    });
    if (lost.size) { const base = kinds.length ? kinds : KINDS.map(k => lost.get(k.id) || { ...k }); kinds = [...base, ...[...lost.values()].filter(k => !base.includes(k))]; }
    return kinds.length ? { kinds } : {};
}
const cleanLegend = r => ({ rows: cleanKinds(r.rows) });

// ===================== Ломаная =====================
function poly(pts) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)); return { p: pts, L, len: L[L.length - 1] }; }
function at(P, s) {
    s = clamp(s, 0, P.len);
    let a = 0, b = P.L.length - 1;
    while (b - a > 1) { const m = (a + b) >> 1; if (P.L[m] <= s) a = m; else b = m; }
    const k = P.L[b] > P.L[a] ? (s - P.L[a]) / (P.L[b] - P.L[a]) : 0, A = P.p[a], B = P.p[b];
    return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k };
}
function cut(P, a, b, max = 1000) { const n = clamp(Math.ceil((b - a) / 3), 1, max), o = []; for (let i = 0; i <= n; i++) o.push(at(P, a + (b - a) * i / n)); return poly(o); }
function nrm(P, s) { const e = Math.max(1.5, Math.min(4, P.len * .05)), a = at(P, s - e), b = at(P, s + e), d = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x: -(b.y - a.y) / d, y: (b.x - a.x) / d }; }
const dOf = (pts, close) => 'M' + pts.map(p => R(p.x) + ' ' + R(p.y)).join('L') + (close ? 'Z' : '');
const shift = (P, f) => P.p.map((q, i) => { const n = nrm(P, P.L[i]), k = f(P.len ? P.L[i] / P.len : 0); return { x: q.x + n.x * k, y: q.y + n.y * k }; });
const circ = (c, r) => `M${R(c.x - r)} ${R(c.y)}a${R(r)} ${R(r)} 0 1 0 ${R(2 * r)} 0a${R(r)} ${R(r)} 0 1 0 ${R(-2 * r)} 0Z`;
function smooth(v) { let d = `M${R(v[0].x)} ${R(v[0].y)}`; for (let i = 1; i < v.length - 1; i++) d += `Q${R(v[i].x)} ${R(v[i].y)} ${R((v[i].x + v[i + 1].x) / 2)} ${R((v[i].y + v[i + 1].y) / 2)}`; const l = v[v.length - 1]; return d + `L${R(l.x)} ${R(l.y)}`; }
const rgb = c => { c = c.slice(1); if (c.length < 6) c = [...c].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(c.slice(i, i + 2), 16)); };
const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
function rnd(seed) { let q = 7; for (const c of String(seed)) q = (q * 31 + c.charCodeAt(0)) | 0; return () => { q = (q * 1103515245 + 12345) & 0x7fffffff; return q / 0x7fffffff; }; }

// ===================== Виды стрелок: список контуров { d, fill, stroke, sw, dash, op, soft } =====================
function headPrims(type, P, end, size, col, w) { // end = 1 — конец пути, 0 — начало
    const S = s => end ? P.len - s : s, tip = at(P, S(0));
    const mk = l => { const b = at(P, S(l)), d = Math.hypot(tip.x - b.x, tip.y - b.y) || 1, ux = (tip.x - b.x) / d, uy = (tip.y - b.y) / d; return (f, s) => ({ x: tip.x - ux * f - uy * s, y: tip.y - uy * f + ux * s }); };
    if (type === 'arrow') { const l = size * 1.2, q = mk(l); return { cut: l * .7, pr: [{ d: dOf([q(0, 0), q(l, l * .45), q(l * .76, 0), q(l, -l * .45)], 1), fill: col, stroke: col, sw: w * .2 }] }; }
    if (type === 'open') { const q = mk(size); return { cut: w * .5, pr: [{ d: dOf([q(size, size * .62), q(w * .4, 0), q(size, -size * .62)]), stroke: col, sw: w }] }; }
    if (type === 'circle') { const r = size * .42, k = Math.max(1.5, w * .8), q = mk(r * 2)(r, 0); return { cut: r * 2, pr: [{ d: circ(q, r - k / 2), stroke: col, sw: k }] }; }
    if (type === 'diamond') { const l = size * 1.25, q = mk(l); return { cut: l * .9, pr: [{ d: dOf([q(0, 0), q(l / 2, l * .32), q(l, 0), q(l / 2, -l * .32)], 1), fill: col }] }; }
    if (type === 'bar') { const q = mk(size); return { cut: w * .5, pr: [{ d: dOf([q(w * .5, size * .6), q(w * .5, -size * .6)]), stroke: col, sw: w * 1.15 }] }; }
    return { cut: 0, pr: [] };
}
function prims(e, P, c, gid) {
    const w = e.sw, look = e.look, c2 = e.c2 || '#d9a514', len = P.len, hA = e.hA || 'none', hB = e.hB || 'none', pr = [];
    let grad = null;
    const paint = stops => { const a = P.p[0], b = P.p[P.p.length - 1]; grad = { id: gid, x1: R(a.x), y1: R(a.y), x2: R(b.x + .01), y2: R(b.y + .01), stops }; return `url(#${gid})`; };
    if (WIDE.includes(look)) { // тело и наконечник одним контуром
        const [w0, w1] = SIZE[look].map(k => k * w);
        let half = w1 * 1.75 + 3, hl = half * (look === 'staff' ? 1.55 : 1.8);
        if (hl > len * .6) { half *= len * .6 / hl; hl = len * .6; }
        const fused = hB === 'arrow', H = fused ? null : headPrims(hB, P, 1, Math.min(w1 * 2 + 6, len * .4), c, w), S = headPrims(hA, P, 0, Math.min(w0 * 2 + w * 2 + 4, len * .3), c, w);
        const B = cut(P, S.cut, Math.max(S.cut + .5, len - (fused ? hl * .78 : H.cut)));
        const wd = t => w0 + (w1 - w0) * (look === 'staff' ? Math.sin(t * Math.PI / 2) : t), L = shift(B, t => -wd(t)), Q = shift(B, wd).reverse();
        let mid = [];
        if (fused) { const tip = at(P, len), b = at(P, len - hl), d = Math.hypot(tip.x - b.x, tip.y - b.y) || 1, ux = (tip.x - b.x) / d, uy = (tip.y - b.y) / d; mid = [{ x: b.x + uy * half, y: b.y - ux * half }, tip, { x: b.x - uy * half, y: b.y + ux * half }]; }
        const tail = look === 'ribbon' && hA === 'none' ? [at(B, Math.min(w * 1.6, B.len * .2))] : [], d = dOf([...L, ...mid, ...Q, ...tail], 1);
        if (look === 'taper') pr.push({ d, fill: c, stroke: c, sw: .6 });
        if (look === 'staff') pr.push({ d, fill: paint([[0, c, .12], [.45, c, .85], [1, mix(c, '#000000', .1), 1]]), stroke: mix(c, '#000000', .45), sw: Math.max(1.2, w * .32) });
        if (look === 'ribbon') { pr.push({ d, fill: c, stroke: mix(c, '#000000', .42), sw: Math.max(1.2, w * .3) }); const m = cut(P, S.cut + w * 2.6, len - hl * 1.02); if (len - hl * 1.02 - S.cut - w * 2.6 > 6) pr.push({ d: dOf(m.p), stroke: mix(c, '#ffffff', .55), sw: w * .42 }); }
        pr.push(...S.pr, ...(H ? H.pr : []));
        return { pr, grad };
    }
    const base = Math.min((w * 2.3 + 7) * (look === 'double' ? 1.25 : look === 'scale' ? 1.3 : 1), len * .42), end = headPrims(hB, P, 1, base, look === 'grad' ? c2 : c, w), st = headPrims(hA, P, 0, base, c, w);
    const B = cut(P, st.cut, Math.max(st.cut + 1, len - end.cut)), main = dOf(B.p), one = o => pr.push({ stroke: c, sw: w, ...o });
    if (look === 'scale') { one({ d: main, stroke: mix(c, '#000000', .35), sw: w * 2.1 + 2.4, cap: 'butt' }); one({ d: main, stroke: mix(c, '#ffffff', .82), sw: w * 2.1, cap: 'butt' }); one({ d: main, dash: `${R(w * 2 + 4)} ${R(w * 2 + 4)}`, sw: w * 2.1, cap: 'butt' }); }
    else if (look === 'double') for (const k of [-1, 1]) one({ d: dOf(shift(B, () => k * w * .85)), sw: Math.max(1.2, w * .62), cap: 'butt' });
    else if (look === 'grad') one({ d: main, stroke: paint([[0, c, 1], [1, c2, 1]]), sw: w * 1.15, cap: hA === 'none' ? 'round' : 'butt' });
    else if (look === 'neon') {
        for (const [k, o] of [[5, .12], [3.2, .2], [1.9, .38]]) one({ d: main, sw: w * k, op: o, soft: 1 });
        for (const q of [...end.pr, ...st.pr]) pr.push({ ...q, stroke: c, sw: (q.sw || 0) + w * 1.6, op: .28, soft: 1 });
        one({ d: main });
        pr.push(...end.pr, ...st.pr);
        one({ d: main, stroke: mix(c, '#ffffff', .8), sw: w * .42 });
        return { pr, grad };
    } else if (look === 'chevron') {
        const k = w * 1.15 + 3, n = clamp(Math.floor(B.len / (w * 1.9 + 5)), 1, 2000);
        let d = '';
        for (let i = 0; i < n; i++) { const s = (i + .5) * B.len / n, q = at(B, s), m = nrm(B, s), ux = m.y, uy = -m.x; d += dOf([{ x: q.x - ux * k * .5 + m.x * k, y: q.y - uy * k * .5 + m.y * k }, { x: q.x + ux * k * .5, y: q.y + uy * k * .5 }, { x: q.x - ux * k * .5 - m.x * k, y: q.y - uy * k * .5 - m.y * k }]); }
        one({ d, sw: w * .85 });
    } else if (look === 'chain') {
        const n = clamp(Math.round(B.len / ((w * 2.3 + 7) * .78)), 1, 1000), q = B.len / n, hw = w * .85 + 1.6;
        let d = '', z = '';
        for (let i = 0; i < n; i++) {
            const g = cut(B, Math.max(0, i * q - q * .14), Math.min(B.len, (i + 1) * q + q * .14), Math.max(4, Math.ceil(1000 / n)));
            if (i % 2) z += dOf(g.p); else { const x = t => hw * Math.sqrt(Math.max(0, 1 - Math.abs(2 * t - 1) ** 3.2)); d += dOf([...shift(g, t => x(t)), ...shift(g, t => -x(t)).reverse()], 1); }
        }
        one({ d, sw: Math.max(1.4, w * .55) });
        if (z) one({ d: z, sw: Math.max(1.8, w * .8) });
    } else if (look === 'teeth') {
        const q = w * 2.6 + 7, n = clamp(Math.floor(B.len / q), 1, 1500), z = q * .3;
        let d = '';
        for (let i = 0; i < n; i++) { const s = (i + .5) * B.len / n, m = nrm(B, s), t = at(B, s), k = q * .52 + w * .5; d += dOf([at(B, s - z), { x: t.x - m.x * k, y: t.y - m.y * k }, at(B, s + z)], 1); }
        one({ d: main });
        pr.push({ d, fill: c, stroke: c, sw: .5 });
    } else if (look === 'wave') { const n = Math.max(1, Math.round(B.len / (w * 4 + 12))), A = w * .9 + 2.5; one({ d: dOf(shift(B, t => Math.sin(t * n * 2 * Math.PI) * A * Math.min(1, t * 8, (1 - t) * 8))) }); }
    else if (look === 'bolt') {
        const n = clamp(Math.round(B.len / (w * 3 + 14)), 2, 1000), A = w * 1.1 + 4, v = [at(B, 0)];
        for (let i = 0; i < n; i++) for (const [k, z] of [[.42, 1], [.62, -1]]) { const s = (i + k) * B.len / n, q = at(B, s), m = nrm(B, s); v.push({ x: q.x + m.x * A * z, y: q.y + m.y * A * z }); }
        v.push(at(B, B.len));
        one({ d: dOf(v), join: 'miter', cap: 'butt' });
    } else if (look === 'sketch') {
        const r = rnd(e.id), J = w * .35 + 1.1;
        for (let k = 0; k < 2; k++) {
            const n = clamp(Math.round(B.len / 34), 3, 800), v = [];
            for (let i = 0; i <= n; i++) { const s = i / n * B.len, q = at(B, s), m = nrm(B, s), j = (r() - .5) * 2 * J * (i && i < n ? 1 : .5); v.push({ x: q.x + m.x * j, y: q.y + m.y * j }); }
            one({ d: smooth(v), sw: w * (k ? .45 : .7) });
        }
        for (const q of [...end.pr, ...st.pr]) pr.push(q.fill ? { d: q.d, stroke: q.fill, sw: Math.max(1.2, w * .5), fill: q.fill, fo: .35 } : q);
        return { pr, grad };
    } else one({ d: main });
    pr.push(...end.pr, ...st.pr);
    return { pr, grad };
}
const primEl = p => E().s('path', { d: p.d, fill: p.fill || 'none', 'fill-opacity': p.fo, stroke: p.stroke && p.sw ? p.stroke : null, 'stroke-width': p.stroke && p.sw ? R(p.sw) : null, 'stroke-linecap': p.stroke ? p.cap || 'round' : null, 'stroke-linejoin': p.stroke ? p.join || 'round' : null, 'stroke-dasharray': p.dash, opacity: p.op, 'data-soft': p.soft });
// Рисует тело стрелки, если у неё есть свой вид. false — пусть рисует diagram.js
function body(e, pts, color, ctx, g) {
    if (!OWN.includes(e.look) || e.mode === 'fat') return false;
    const P = poly(pts), { s } = E();
    if (P.len < 4) return false;
    const { pr, grad } = prims(e, P, color, (ctx.pre || 'l-') + e.id + '-g');
    if (grad) g.append(s('defs', {}, s('linearGradient', { id: grad.id, gradientUnits: 'userSpaceOnUse', x1: grad.x1, y1: grad.y1, x2: grad.x2, y2: grad.y2 }, ...grad.stops.map(([o, c, a]) => s('stop', { offset: o, 'stop-color': c, 'stop-opacity': a })))));
    pr.forEach(p => g.append(primEl(p)));
    return true;
}
// Обводка: те же контуры под стрелкой, шире и другим цветом
function rim(e, g) {
    if (!e.rim) return;
    const k = Math.max(3, e.sw * .9), under = [...g.children].filter(q => q.tagName !== 'defs' && !q.hasAttribute('data-soft')).map(q => {
        const c = q.cloneNode(), st = c.getAttribute('stroke');
        if (c.getAttribute('fill') !== 'none') c.setAttribute('fill', e.rim);
        c.setAttribute('stroke', e.rim);
        c.setAttribute('stroke-width', R((st && st !== 'none' ? +c.getAttribute('stroke-width') || 1 : 0) + k));
        c.setAttribute('stroke-linejoin', 'round');
        ['fill-opacity', 'stroke-opacity', 'opacity'].forEach(a => c.removeAttribute(a));
        return c;
    });
    g.prepend(...under);
}
// Тело широкой стрелки для подписи внутри: половина толщины на расстоянии s от начала и длина наконечника
function wide(e, T) {
    if (e.mode === 'fat' || !WIDE.includes(e.look)) return null;
    const [w0, w1] = SIZE[e.look].map(k => k * e.sw), hl = Math.min((w1 * 1.75 + 3) * (e.look === 'staff' ? 1.55 : 1.8), T * .6) * (e.hB === 'arrow' ? 1 : 0);
    return { hl, half: s => { const t = clamp(s / (T - hl || 1), 0, 1); return w0 + (w1 - w0) * (e.look === 'staff' ? Math.sin(t * Math.PI / 2) : t); } };
}
const markPlace = e => e.mt != null ? e.mt : e.text && Math.abs(e.lt - .5) < .2 ? .28 : .5;
function mark(e, pts) {
    const { s } = E(), P = poly(pts), d0 = markPlace(e) * P.len, q = at(P, d0), n = nrm(P, d0), k = Math.min(9 + e.sw * 1.6, 26), g = s('g', {});
    const two = (d, w) => g.append(s('path', { d, fill: 'none', stroke: '#ffffff', 'stroke-width': R(w + 5), 'stroke-linecap': 'square' }), s('path', { d, fill: 'none', stroke: '#e01b24', 'stroke-width': R(w), 'stroke-linecap': 'square' }));
    const L = (f, z) => ({ x: q.x + n.y * f + n.x * z, y: q.y - n.x * f + n.y * z }), O = (x, y) => ({ x: q.x + x * k, y: q.y + y * k });
    if (e.mark === 'break') two(dOf([L(-k * 1.35, k * .3), L(-k * .5, -k * .42), L(k * .1, k * .42), L(k * .55, -k * .36), L(k * 1.35, k * .3)]), k * .36);
    else if (e.mark === 'cross') two(dOf([O(-.7, -.7), O(.7, .7)]) + dOf([O(.7, -.7), O(-.7, .7)]), k * .34);
    else {
        g.append(s('path', { d: circ(q, k), fill: e.mark === 'ok' ? '#2e8b57' : '#c98a00', stroke: '#ffffff', 'stroke-width': 2.5 }));
        if (e.mark === 'ok') g.append(s('path', { d: dOf([O(-.45, 0), O(-.1, .38), O(.5, -.36)]), fill: 'none', stroke: '#ffffff', 'stroke-width': R(k * .26), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        else { const t = s('text', { x: R(q.x), y: R(q.y + k * .52), 'text-anchor': 'middle', 'font-family': 'Arial, Helvetica, sans-serif', 'font-size': R(k * 1.5), 'font-weight': 'bold', fill: '#ffffff' }); t.textContent = '?'; g.append(t); }
    }
    return g;
}
// На сколько стрелка выходит за свою ось: для границ картинки и показа
function reach(e, q) {
    if (OWN.includes(e.look) && e.mode !== 'fat') q = Math.max(q, e.sw * ({ staff: 4.6, ribbon: 3, taper: 2.8, neon: 2.6 }[e.look] || 1.8) + 8);
    if (e.rim) q += Math.max(3, e.sw * .9) / 2;
    if (e.mark) q = Math.max(q, Math.min(9 + e.sw * 1.6, 26) * 1.4 + 4);
    return q;
}

// ===================== Подпись =====================
const flat = e => e.text.replace(/\s*\n\s*/g, ' ');
const labelBox = (e, b) => e.lm === 'plate' ? { ...b, x: b.x - 3, y: b.y - 1, w: b.w + 6, h: b.h + 2 } : b;
function label(e, pts, L, color, ctx) {
    const { s, ink, contrast, drawText } = E(), g = s('g', { 'data-label': 1 }), b = E().labelBox(e, pts, L);
    const plate = e.lm === 'plate', c = ink(e.color, plate ? color : ctx.bg);
    g.append(s('rect', { x: R(b.x), y: R(b.y), width: R(b.w), height: R(b.h), rx: 4, fill: plate ? color : 'transparent', stroke: plate ? contrast(color) : null, 'stroke-opacity': plate ? .45 : null }));
    g.append(drawText(e, b.lines, R(b.x + b.w / 2), b.y + (plate ? 3 : 2), 'middle', c, plate ? null : { stroke: contrast(c), 'stroke-width': R(Math.max(3, e.fs * .24)), 'stroke-linejoin': 'round', 'paint-order': 'stroke' }));
    return g;
}

// ===================== Виды связей =====================
const kinds = () => E().doc().kinds || KINDS;
const own = () => { const d = E().doc(); return d.kinds || (d.kinds = JSON.parse(JSON.stringify(KINDS))); };
const byKind = id => (E().doc().kinds || []).find(k => k.id === id);
const same = (e, k) => (e.mode === 'fat') === !!k.fat && MUST.every(f => k.fat && f !== 'stroke' && f !== 'sw' ? true : e[f] === k[f]) && MAY.every(f => (e[f] || '') === (k[f] || ''));
const edgesOf = id => E().doc().items.filter(i => i.t === 'edge' && i.kind === id);
const drop = e => { delete e.kind; delete e.kn; };
function put(e, k) {
    MUST.forEach(f => { e[f] = k[f]; });
    MAY.forEach(f => { if (k[f]) e[f] = k[f]; else delete e[f]; });
    if (k.fat) e.mode = 'fat'; else if (e.mode === 'fat') e.mode = 'straight';
    e.kind = k.id; e.kn = k.name;
}
function setKind(edges, id) {
    const st = E().edgeStyle;
    if (!id) { edges.forEach(drop); delete st.kind; return E().commit(); }
    const k = own().find(q => q.id === id);
    if (!k) return;
    edges.forEach(e => put(e, k));
    if (!k.fat) { MUST.concat(MAY).forEach(f => { if (k[f]) st[f] = k[f]; else delete st[f]; }); st.kind = k.id; }
    E().commit();
}
// Оформление для новой стрелки: вид связи остаётся, только если он есть в этой схеме и не изменён вручную
function fresh(st) { const k = st.kind && byKind(st.kind); if (st.kind && !(k && same({ mode: st.mode || 'straight', sw: 2, dash: 'solid', hA: 'none', hB: 'arrow', stroke: 'auto', ...st }, k))) delete st.kind; return st; }
// Перед каждым шагом истории: стрелка, которую перекрасили вручную, больше не этого вида; условные знаки пересчитываются
function sync() {
    const d = E().doc();
    d.items.forEach(i => {
        if (!i.kind) return;
        if (!d.kinds) d.kinds = KINDS.filter(k => k.id !== i.kind).map(k => ({ ...k }));
        if (!byKind(i.kind)) d.kinds.push(rebuild(i)); // вставили из другой схемы
        const k = byKind(i.kind);
        if (same(i, k)) i.kn = k.name; else drop(i);
    });
    d.items.forEach(i => { if (i.shape === 'legend') sizeLegend(i, d); });
}
function sizeLegend(n, d) {
    const used = new Set(d.items.filter(i => i.kind && !i.hid).map(i => i.kind)), { textWidth, wrap, LH } = E();
    n.rows = (d.kinds || []).filter(k => used.has(k.id)).map(k => ({ ...k }));
    const t = n.text ? n.fs * LH + 8 : 0, names = n.rows.length ? n.rows.map(k => k.name || 'Без названия') : [EMPTY];
    n.w = Math.ceil(Math.max(textWidth({ ...n, bo: true }, [n.text || '']), textWidth({ ...n, bo: false }, names) + (n.rows.length ? 72 : 0)) + 26);
    n.h = Math.ceil(t + names.length * rowH(n) + 16);
}
const EMPTY = 'Выберите у стрелок вид связи', rowH = n => Math.max(24, n.fs * 1.7);
function drawLegend(n, ctx) {
    const { s, lum, ink, drawText, dashOf, LH } = E(), light = lum(ctx.bg) > .22, g = s('g', { opacity: n.op < 1 ? n.op : null });
    const fill = n.fill === 'auto' ? (light ? '#ffffff' : '#262626') : n.fill, stroke = n.stroke === 'auto' ? (light ? '#4a4a4a' : '#a8a8a8') : n.stroke, bg = fill === 'none' ? ctx.bg : fill, c = ink(n.color, bg);
    g.append(s('rect', { width: n.w, height: n.h, rx: 6, fill: fill === 'none' ? 'transparent' : fill, stroke: stroke === 'none' || !n.sw ? 'none' : stroke, 'stroke-width': n.sw, 'stroke-dasharray': dashOf(n) }));
    if (n.text) g.append(drawText({ ...n, bo: true }, [n.text.replace(/\n/g, ' ')], 13, 8, 'start', c));
    const top = 8 + (n.text ? n.fs * LH + 8 : 0), rows = n.rows || [], H = rowH(n);
    if (!rows.length) g.append(drawText({ ...n, bo: false }, [EMPTY], 13, top + (H - n.fs * LH) / 2, 'start', c, { opacity: .6 }));
    rows.forEach((k, i) => {
        const y = top + H * i;
        g.append(sample(k, 13, y + H / 2, 58, { ...ctx, bg, pre: (ctx.pre || 'l-') + n.id + i }), drawText({ ...n, bo: false }, [k.name || 'Без названия'], 85, y + (H - n.fs * LH) / 2, 'start', c));
    });
    return g;
}
// Образец линии длиной w с серединой по высоте y
function sample(k, x, y, w, ctx) {
    const z = .7, e = { op: 1, lt: .5, ...k, id: 'k' + (k.id || ''), t: 'edge', text: '', mode: k.fat ? 'fat' : 'straight', sw: Math.min(k.sw, k.fat ? 2.5 : WIDE.includes(k.look) ? 4.5 : 6) };
    const g = E().drawLine(e, [{ x: 0, y: 0 }, { x: w / z, y: 0 }], { ...ctx, hit: false });
    g.setAttribute('transform', `translate(${R(x)} ${R(y)}) scale(${z})`);
    return g;
}
function swatch(k, w, hh) {
    const { s, bgColor } = E(), bg = bgColor();
    return s('svg', { viewBox: `0 0 ${w} ${hh}`, width: w, height: hh, 'aria-hidden': 'true' }, sample(k, 5, hh / 2, w - 10, { bg, pre: 'w' + Math.random().toString(36).slice(2, 8) }));
}
function addLegend() {
    const { doc, bounds, newNode, addItem, select, commit, fit } = E(), d = doc();
    let n = d.items.find(i => i.shape === 'legend' && !i.hid);
    if (!n) {
        const L = d.items.filter(i => !i.hid), b = L.length ? bounds(L, true) : { x2: 0, y: 0 };
        n = newNode('legend', Math.round((b.x2 + 30) / 10) * 10, Math.round(b.y / 10) * 10, 200, 60, 'Условные знаки', { fs: 14, al: 'l' });
        addItem(n);
    }
    select([n.id], true); commit(); fit();
}
const count = n => n ? `${n} ${E().plural(n, 'стрелка', 'стрелки', 'стрелок')}` : 'нет на схеме';
function openKinds(focus) {
    const { h, dialog, commit, ib, HEADS: HN, uid } = E(), box = dialog('Виды связей', 800), list = h('div', { class: 'dk-list' });
    const paint = () => {
        list.replaceChildren(...own().map(k => {
            const pv = h('span', { class: 'dk-pv', style: 'background:' + E().bgColor() }, swatch(k, 76, 34));
            const upd = done => { edgesOf(k.id).forEach(e => put(e, k)); const st = E().edgeStyle; if (st.kind === k.id) delete st.kind; pv.replaceChildren(swatch(k, 76, 34)); if (done) commit(); else E().render(); };
            const sel = (label, value, opts, set) => h('select', { 'aria-label': label, title: label, onchange: e => { set(e.target.value); upd(true); } }, ...Object.entries(opts).map(([v, t]) => h('option', { value: v, selected: v === value }, t)));
            return h('div', { class: 'dk-row' }, pv,
                h('input', { class: 'fld', value: k.name, maxLength: 40, 'aria-label': 'Название', 'data-kind': k.id, onchange: e => { k.name = e.target.value.trim(); commit(); } }),
                h('label', { class: 'sw', title: 'Цвет', style: 'background:' + (k.stroke === 'auto' ? '#888' : k.stroke) }, h('input', { type: 'color', 'aria-label': 'Цвет', value: k.stroke.length === 7 ? k.stroke : '#6e6e6e', oninput: e => { k.stroke = e.target.value; e.target.parentNode.style.background = k.stroke; upd(); }, onchange: () => upd(true) })),
                k.fat ? h('span', { class: 'note' }, 'Удар') : sel('Вид линии', lookOf(k), LOOKS, v => setLook(k, v)),
                !k.fat && sel('Начало', k.hA, HN, v => { k.hA = v; }), !k.fat && sel('Конец', k.hB, HN, v => { k.hB = v; }),
                h('input', { class: 'fld dk-n', type: 'number', min: 1, max: 16, step: .5, value: k.sw, title: 'Толщина', 'aria-label': 'Толщина', onchange: e => { k.sw = num(e.target.value, 1, 16, k.sw); e.target.value = k.sw; upd(true); } }),
                h('span', { class: 'note dk-c' }, count(edgesOf(k.id).length)),
                ib('trash', 'Удалить вид. Стрелки останутся как есть', () => { edgesOf(k.id).forEach(drop); const d = E().doc(); d.kinds = d.kinds.filter(q => q !== k); if (!d.kinds.length) delete d.kinds; commit(); if (d.kinds) paint(); else box.parentNode.remove(); }));
        }));
    };
    paint();
    box.append(h('p', { class: 'note', style: 'margin-bottom:10px' }, 'Измените вид, и поменяются все стрелки этого вида. Условные знаки собираются сами из видов, которые есть на схеме.'), list,
        h('div', { class: 'row', style: 'margin-top:12px' }, h('button', { class: 'btn', onclick: () => { own().push({ id: uid(), name: 'Новый вид', stroke: '#8c3b6b', sw: 3, dash: 'solid', hA: 'none', hB: 'arrow' }); commit(); paint(); list.lastChild.querySelector('input').select(); } }, 'Добавить вид'), h('button', { class: 'btn pri', onclick: () => { box.parentNode.remove(); addLegend(); } }, 'Поставить условные знаки')));
    const f = focus && list.querySelector(`[data-kind="${focus}"]`);
    if (f) f.select();
}
function kindFrom(e) {
    const k = { id: E().uid(), name: short(flat(e)) || 'Новый вид' };
    MUST.forEach(f => { k[f] = e[f]; });
    MAY.forEach(f => { if (e[f]) k[f] = e[f]; });
    if (e.mode === 'fat') k.fat = true;
    own().push(k);
    e.kind = k.id; e.kn = k.name;
    E().commit();
    openKinds(k.id);
}

// ===================== Панель свойств =====================
const lookOf = i => i.look || (i.dash === 'dash' ? 'dash' : i.dash === 'dot' ? 'dots' : 'line');
function setLook(i, v) {
    if (NATIVE[v]) { delete i.look; i.dash = NATIVE[v]; return; }
    i.look = v; i.dash = 'solid';
    if (i.mode === 'fat') { i.mode = 'straight'; i.hB = 'arrow'; }
    if (WIDE.includes(v)) { i.sw = Math.max(i.sw, 5); if ((i.hB || 'none') === 'none') i.hB = 'arrow'; } else i.sw = Math.max(i.sw, 2.5);
}
function kindPanel(edges) {
    const { h } = E(), id = edges[0].kind, all = edges.every(e => e.kind === id) ? id : null;
    return [h('h3', {}, 'Вид связи'), h('div', { class: 'dk-chips' },
        ...kinds().map(k => h('button', { class: 'dk-chip' + (all === k.id ? ' on' : ''), title: k.name, 'aria-pressed': all === k.id, onclick: () => setKind(edges, all === k.id ? null : k.id) }, h('span', { style: 'background:' + E().bgColor() }, swatch(k, 38, 20)), k.name || 'Без названия'))),
    h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => openKinds() }, 'Настроить'), edges.length === 1 && !all && h('button', { class: 'btn', title: 'Запомнить оформление этой стрелки как новый вид связи', onclick: () => kindFrom(edges[0]) }, 'Новый из этой'))];
}
function lookPanel(lines, edges) {
    const { h, choice, range, swatches, commit, edgeStyle, penStyle } = E(), F = lines[0], pens = !edges.length, st = pens ? penStyle : edgeStyle, cur = F.mode === 'fat' ? null : lookOf(F);
    const set = (k, v) => { lines.forEach(i => { if (v) i[k] = v; else delete i[k]; }); if (v) st[k] = v; else delete st[k]; };
    const out = [h('h3', {}, 'Вид линии'), h('div', { class: 'dk-looks' }, ...Object.entries(LOOKS).map(([k, n]) => h('button', { class: cur === k ? 'on' : '', title: n, 'aria-label': n, 'aria-pressed': cur === k, style: 'background:' + E().bgColor(), onclick: () => {
        lines.forEach(i => setLook(i, k));
        ['look', 'dash', 'sw', 'hB'].forEach(f => { if (F[f] != null) st[f] = F[f]; else delete st[f]; });
        commit();
    } }, swatch({ ...(NATIVE[k] ? { dash: NATIVE[k] } : { look: k, dash: 'solid' }), id: k, stroke: F.stroke === 'none' ? 'auto' : F.stroke, c2: F.c2, hA: 'none', hB: 'arrow', sw: WIDE.includes(k) ? 4.5 : 3.5 }, 60, 28))))];
    if (cur === 'grad') out.push(h('div', { class: 'row' }, h('label', {}, 'Второй цвет')), swatches(F.c2 || '#d9a514', v => set('c2', v), []));
    out.push(choice('Обводка', F.rim || '', { '': 'Нет', '#ffffff': 'Белая', '#1f1f1f': 'Тёмная', ...(F.rim && !['#ffffff', '#1f1f1f'].includes(F.rim) ? { [F.rim]: 'Своя' } : {}) }, v => set('rim', v)));
    if (!edges.length) return out;
    const e = edges[0], only = (k, v) => edges.forEach(i => { if (v) i[k] = v; else delete i[k]; });
    out.push(choice('Значок', e.mark || '', { '': 'Нет', ...MARKS }, v => only('mark', v)));
    if (e.mark) out.push(range('Место', Math.round(markPlace(e) * 100), 5, 95, 1, v => edges.forEach(i => { i.mt = v / 100; }), v => v + '%'));
    if (edges.some(i => i.text)) out.push(choice('Подпись', e.lm || '', { '': 'Поверх линии', ...LABELS, along: 'По изгибу' }, v => only('lm', v)));
    return out;
}
// Кисть «Перенести стиль»
function copyStyle(from, to) { ['look', 'c2', 'rim', ...(to.t === 'edge' ? ['mark', 'lm', 'kind', 'kn'] : [])].forEach(k => { if (from[k]) to[k] = from[k]; else delete to[k]; }); }

// ===================== Подложка =====================
const isBase = n => n.t === 'node' && n.shape === 'image' && n.lock && !n.hid;
function makeBase(n) {
    const { doc, commit, fit, select, toast } = E(), d = doc();
    const inside = d.items.some(i => i !== n && (i.t === 'node' ? i.x + i.w / 2 > n.x && i.x + i.w / 2 < n.x + n.w && i.y + i.h / 2 > n.y && i.y + i.h / 2 < n.y + n.h : i.t === 'edge' ? i.a.id === n.id || i.b.id === n.id || [i.a, i.b].some(p => p.x > n.x && p.x < n.x + n.w && p.y > n.y && p.y < n.y + n.h) : i.pts[0] > n.x && i.pts[0] < n.x + n.w && i.pts[1] > n.y && i.pts[1] < n.y + n.h));
    const k = 1200 / Math.max(n.w, n.h);
    if (!inside && k > 1) { n.x = Math.round(n.x + n.w / 2 - n.w * k / 2); n.y = Math.round(n.y + n.h / 2 - n.h * k / 2); n.w = Math.round(n.w * k); n.h = Math.round(n.h * k); } // уже нарисованное поверх не разъезжается: такую карту не растягиваем
    n.lock = true; delete n.st; delete n.g;
    d.items = [n, ...d.items.filter(i => i !== n)];
    select([]); commit(); fit();
    toast('Картинка стала подложкой: рисуйте прямо по ней');
}
function basePanel() {
    const { h, doc, commit, select } = E(), L = doc().items.filter(isBase);
    return [h('h3', {}, 'Виды связей'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => openKinds() }, 'Настроить'), h('button', { class: 'btn', onclick: addLegend }, 'Условные знаки')),
        ...(L.length ? [h('h3', {}, 'Подложка'), h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => { L.forEach(n => delete n.lock); select(L.map(n => n.id), true); commit(); } }, 'Открепить подложку'))] : [])];
}

document.head.append(Object.assign(document.createElement('style'), { textContent: `
.dk-chips{display:flex;flex-wrap:wrap;gap:4px}
.dk-chip{display:flex;align-items:center;gap:6px;max-width:100%;height:30px;padding:0 6px 0 4px;border:1px solid var(--line);border-radius:4px;background:var(--panel2);cursor:pointer;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dk-chip span{flex:none;display:flex;border-radius:2px}
.dk-chip:hover{background:var(--hover)}
.dk-chip.on,.dk-looks button.on{outline:2px solid var(--sel);outline-offset:-1px}
.dk-looks{display:grid;grid-template-columns:repeat(auto-fill,minmax(60px,1fr));gap:4px;margin-bottom:8px}
.dk-looks button{height:32px;border:1px solid var(--line);border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;overflow:hidden}
.dk-looks button:hover{border-color:var(--sel)}
.dk-chip:focus-visible,.dk-looks button:focus-visible{outline:2px solid var(--sel);outline-offset:1px}
.dk-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 0;border-top:1px solid var(--line)}
.dk-pv{flex:none;display:flex;border-radius:3px;border:1px solid var(--line)}
.dk-row .fld{flex:1 1 130px;max-width:220px}
.dk-row .dk-n{flex:0 0 58px}
.dk-row select{height:32px;padding:0 5px;border:1px solid var(--line);border-radius:4px;background:var(--panel2);color:var(--ink)}
.dk-c{margin-left:auto}` }));

return { wide, cleanLine, cleanDoc, cleanLegend, cleanKinds, body, rim, mark, reach, label, labelBox, drawLegend, sync, fresh, kindPanel, lookPanel, basePanel, makeBase, copyStyle, openKinds, addLegend, setKind, LOOKS, NS };
};
