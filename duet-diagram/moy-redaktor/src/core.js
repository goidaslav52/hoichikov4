/*CORE — геометрия и отрисовка, без интерфейса. Эти же функции рисуют холст, образцы в панели и экспорт.*/
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const R = n => Math.round(n * 100) / 100;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rgb = h => { h = h.slice(1); if (h.length < 6) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a, b, k) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const lum = h => { const [r, g, b] = rgb(h); return (r * .299 + g * .587 + b * .114) / 255; };
const contrast = h => lum(h) > .56 ? '#17212b' : '#ffffff';

const FONTS = { ui: ['Обычный', '"Segoe UI",Roboto,Arial,sans-serif'], serif: ['С засечками', 'Georgia,"Times New Roman",serif'], cond: ['Плакатный', 'Impact,"Arial Narrow",sans-serif'], hand: ['Рукописный', '"Segoe Print","Comic Sans MS",cursive'], mono: ['Машинка', '"Courier New",monospace'] };
const mctx = typeof document !== 'undefined' ? document.createElement('canvas').getContext('2d') : null;
function measure(t, size, font, bold) {
  if (!mctx) return t.length * size * .56;
  mctx.font = `${bold ? 700 : 400} ${size}px ${FONTS[font][1]}`; return mctx.measureText(t).width;
}
function wrap(text, maxW, size, font, bold) {
  const out = [];
  for (const line of String(text).split('\n')) {
    let cur = '';
    for (const w of line.split(' ')) {
      const n = cur ? cur + ' ' + w : w;
      if (cur && measure(n, size, font, bold) > maxW) { out.push(cur); cur = w; } else cur = n;
    }
    out.push(cur);
  }
  return out;
}
function textSVG(lines, x, y, o) { // o: size, font, bold, color, halo
  const lh = o.size * 1.22, y0 = y - (lines.length - 1) * lh / 2 + o.size * .35;
  const halo = o.halo ? ` stroke="${o.halo}" stroke-width="${R(o.size * .26)}" stroke-linejoin="round" paint-order="stroke"` : '';
  return `<text text-anchor="${o.left ? 'start' : 'middle'}" font-family="${esc(FONTS[o.font][1])}" font-size="${R(o.size)}" font-weight="${o.bold ? 700 : 400}" fill="${o.color}"${halo}>` +
    lines.map((l, i) => `<tspan x="${R(x)}" y="${R(y0 + i * lh)}">${esc(l) || ' '}</tspan>`).join('') + '</text>';
}

/* ---------- Блоки и картинки ---------- */
function shapeD(s, w, h) {
  const r = s === 'round' ? Math.min(12, w / 4, h / 4) : 0;
  if (s === 'ellipse') return `M0 ${R(h / 2)}A${R(w / 2)} ${R(h / 2)} 0 1 1 ${R(w)} ${R(h / 2)}A${R(w / 2)} ${R(h / 2)} 0 1 1 0 ${R(h / 2)}Z`;
  if (s === 'diamond') return `M${R(w / 2)} 0L${R(w)} ${R(h / 2)}L${R(w / 2)} ${R(h)}L0 ${R(h / 2)}Z`;
  if (s === 'hex') { const k = Math.min(w * .22, h * .5); return `M${R(k)} 0H${R(w - k)}L${R(w)} ${R(h / 2)}L${R(w - k)} ${R(h)}H${R(k)}L0 ${R(h / 2)}Z`; }
  if (r) return `M${R(r)} 0H${R(w - r)}Q${R(w)} 0 ${R(w)} ${R(r)}V${R(h - r)}Q${R(w)} ${R(h)} ${R(w - r)} ${R(h)}H${R(r)}Q0 ${R(h)} 0 ${R(h - r)}V${R(r)}Q0 0 ${R(r)} 0Z`;
  return `M0 0H${R(w)}V${R(h)}H0Z`;
}
function capBox(n) { // прямоугольник подписи картинки, в координатах холста
  if (n.kind !== 'image' || !n.text) return null;
  const ls = wrap(n.text, Math.max(n.w * 1.5, 120), n.size, n.font, n.bold), tw = Math.max(...ls.map(l => measure(l, n.size, n.font, n.bold))), th = ls.length * n.size * 1.22;
  const y = n.cap === 'top' ? n.y - th - 6 : n.cap === 'in' ? n.y + n.h - th - 10 : n.y + n.h + 6;
  return { x: n.x + n.w / 2 - tw / 2, y, w: tw, h: th, ls };
}
function inside(n, x, y, g = 0) {
  if (n.hl) g += 8;
  const c = n.cap === 'in' ? null : capBox(n), cy = n.y + n.h / 2;
  if (c && x > c.x - g && x < c.x + c.w + g && (n.cap === 'top' ? y > c.y - g && y < cy : y > cy && y < c.y + c.h + g)) return true;
  const dx = Math.abs(x - n.x - n.w / 2), dy = Math.abs(y - n.y - n.h / 2), a = n.w / 2 + g, b = n.h / 2 + g;
  if (dx > a || dy > b) return false;
  if (n.shape === 'ellipse') return (dx / a) ** 2 + (dy / b) ** 2 < 1;
  if (n.shape === 'diamond') return dx / a + dy / b < 1;
  if (n.shape === 'hex') { const k = Math.min(n.w * .22, n.h * .5); return dx < a - k * dy / b; }
  return true;
}
function anchorPt(n, u, v) {
  let x = u - .5, y = v - .5;
  if (n.shape === 'ellipse' && x && y) { x *= .7071; y *= .7071; }
  if ((n.shape === 'diamond') && x && y) { x *= .5; y *= .5; }
  if (n.shape === 'hex' && x && y) { x = Math.sign(x) * (.5 - Math.min(n.w * .22, n.h * .5) / n.w); }
  return { x: n.x + n.w * (.5 + x), y: n.y + n.h * (.5 + y) };
}
const ANCH = [[.5, 0], [1, 0], [1, .5], [1, 1], [.5, 1], [0, 1], [0, .5], [0, 0]];
function nodeSVG(n, D, href) { // содержимое в координатах самого блока
  const d = shapeD(n.shape, n.w, n.h), id = 'n' + n.id; let s = '', defs = '';
  const sh = n.shadow ? ` filter="url(#f${id})"` : '';
  if (n.shadow) defs += `<filter id="f${id}" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#000000" flood-opacity="0.4"/></filter>`;
  if (n.kind === 'image') {
    const clip = n.shape !== 'rect';
    if (clip) defs += `<clipPath id="c${id}"><path d="${d}"/></clipPath>`;
    s += `<g${sh}><g${clip ? ` clip-path="url(#c${id})"` : ''}><image href="${esc(href(n.asset))}" width="${R(n.w)}" height="${R(n.h)}" preserveAspectRatio="xMidYMid slice"/></g></g>`;
    if (n.sw > 0) s += `<path d="${d}" fill="none" stroke="${n.stroke}" stroke-width="${n.sw}" stroke-linejoin="round"/>`;
    const c = capBox(n);
    if (c) {
      const col = n.color === 'auto' ? (n.cap === 'in' ? '#ffffff' : contrast(D.bg)) : n.color;
      s += textSVG(c.ls, n.w / 2, c.y - n.y + c.h / 2, { ...n, color: col, halo: contrast(col) });
    }
  } else {
    if (n.shape === 'frame') {
      const col = n.color === 'auto' ? contrast(D.bg) : n.color;
      s += `<path d="${d}" fill="${n.fill}" fill-opacity="0.28" pointer-events="none"/><path d="${d}" fill="none" stroke="${n.stroke}" stroke-width="${Math.max(n.sw, .01)}" pointer-events="stroke"/><path d="${d}" fill="none" stroke="#000000" stroke-opacity="0" stroke-width="14" pointer-events="stroke"/>`;
      if (n.text) s += textSVG(wrap(n.text, Math.max(20, n.w - 16), n.size, n.font, n.bold), n.w / 2, n.size * 1.05 + 4 + (wrap(n.text, Math.max(20, n.w - 16), n.size, n.font, n.bold).length - 1) * n.size * .61, { ...n, color: col, halo: '' });
      return s + hlSVG(n);
    }
    if (n.shape === 'note') {
      const col = n.color === 'auto' ? contrast(n.fill) : n.color, [title, ...items] = n.text.split('\n'), T = n.size * 1.2, x = n.size * .9; let y = n.size * 1.6;
      s += `<path d="${d}" fill="${n.fill}" stroke="${n.sw > 0 ? n.stroke : 'none'}" stroke-width="${n.sw}"${sh}/>` + textSVG([title], x, y, { ...n, size: T, bold: true, color: col, left: 1 });
      y += T * .95; s += `<path d="M${R(x)} ${R(y)}H${R(n.w - x)}" stroke="${col}" stroke-width="1.2" stroke-opacity="0.6"/>`; y += n.size * .55;
      items.forEach((it, i) => { if (!it.trim()) { y += n.size * .7; return; } const ls = wrap(it, n.w - x * 2 - 12, n.size * .9, n.font, false), hh = ls.length * n.size * .9 * 1.22; s += `<path d="M${R(x + 1.5)} ${R(y + 2)}V${R(y + hh - 1)}" stroke="${['#e0a100', '#c8202f', '#2557c9', '#2e8b57', '#7a4fb5'][i % 5]}" stroke-width="3"/>` + textSVG(ls, x + 12, y + hh / 2, { ...n, size: n.size * .9, bold: false, color: col, left: 1 }); y += hh + n.size * .6; });
      return (defs ? `<defs>${defs}</defs>` : '') + s + hlSVG(n);
    }
    if (n.shape !== 'none') s += `<path d="${d}" fill="${n.fill}" stroke="${n.sw > 0 ? n.stroke : 'none'}" stroke-width="${n.sw}" stroke-linejoin="round"${sh}/>`;
    else s += `<path d="${d}" fill="#000000" fill-opacity="0"/>`;
    if (n.text) {
      const pad = n.shape === 'none' ? 4 : n.shape === 'diamond' ? n.w * .22 : n.shape === 'ellipse' ? n.w * .12 : 10;
      const col = n.color === 'auto' ? contrast(n.shape === 'none' ? D.bg : n.fill) : n.color;
      s += textSVG(wrap(n.text, Math.max(20, n.w - pad * 2), n.size, n.font, n.bold), n.w / 2, n.h / 2, { ...n, color: col, halo: n.shape === 'none' ? contrast(col) : '' });
    }
  }
  return (defs ? `<defs>${defs}</defs>` : '') + s + hlSVG(n);
}
function hlSVG(n) { // яркая рамка вокруг важного
  if (!n.hl) return ''; const g = 6 + n.sw / 2;
  return `<path transform="translate(${-g} ${-g})" d="${shapeD(n.shape, n.w + g * 2, n.h + g * 2)}" fill="none" stroke="#e01b24" stroke-width="4" stroke-linejoin="round" pointer-events="none"/>`;
}

/* ---------- Ломаная из точек ---------- */
function poly(pts) { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)); return { p: pts, L, len: L[L.length - 1] }; }
function at(P, s) {
  s = clamp(s, 0, P.len); let a = 0, b = P.L.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; P.L[m] <= s ? a = m : b = m; }
  const k = P.L[b] > P.L[a] ? (s - P.L[a]) / (P.L[b] - P.L[a]) : 0, A = P.p[a], B = P.p[b];
  return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k };
}
function cut(P, a, b, step = 3) { const n = Math.max(1, Math.ceil((b - a) / step)), o = []; for (let i = 0; i <= n; i++) o.push(at(P, a + (b - a) * i / n)); return poly(o); }
function nrm(P, s) { const e = Math.max(1.5, Math.min(4, P.len * .05)), a = at(P, s - e), b = at(P, s + e), d = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x: -(b.y - a.y) / d, y: (b.x - a.x) / d }; }
const dOf = (pts, close) => 'M' + pts.map(p => R(p.x) + ' ' + R(p.y)).join('L') + (close ? 'Z' : '');
const shift = (P, f) => P.p.map((q, i) => { const n = nrm(P, P.L[i]), k = f(P.len ? P.L[i] / P.len : 0, P.L[i]); return { x: q.x + n.x * k, y: q.y + n.y * k }; });

/* ---------- Путь стрелки между двумя концами ---------- */
function roundCorners(v, r) {
  const o = [v[0]];
  for (let i = 1; i < v.length - 1; i++) {
    const a = v[i - 1], b = v[i], c = v[i + 1], d1 = Math.hypot(a.x - b.x, a.y - b.y), d2 = Math.hypot(c.x - b.x, c.y - b.y), k = Math.min(r, d1 / 2, d2 / 2);
    if (k < .5) { o.push(b); continue; }
    const p = { x: b.x + (a.x - b.x) / d1 * k, y: b.y + (a.y - b.y) / d1 * k }, q = { x: b.x + (c.x - b.x) / d2 * k, y: b.y + (c.y - b.y) / d2 * k };
    for (let j = 0; j <= 10; j++) { const t = j / 10, m = 1 - t; o.push({ x: m * m * p.x + 2 * m * t * b.x + t * t * q.x, y: m * m * p.y + 2 * m * t * b.y + t * t * q.y }); }
  }
  o.push(v[v.length - 1]); return o;
}
const cen = n => ({ x: n.x + n.w / 2, y: n.y + n.h / 2 });
function route(a, D) {
  const node = e => e.id ? D.objs.find(o => o.id === e.id) : null, A = node(a.from), B = node(a.to);
  const pt = (e, n) => n ? (e.u == null ? cen(n) : anchorPt(n, e.u, e.v)) : { x: e.x || 0, y: e.y || 0 };
  let p = pt(a.from, A), q = pt(a.to, B); const autoA = A && a.from.u == null, autoB = B && a.to.u == null;
  let pts, h, axis = '';
  if (A && A === B) { // петля на самого себя
    const r = Math.max(46, Math.min(A.w, A.h) * .5), s = { x: A.x + A.w * .72, y: A.y }, e = { x: A.x + A.w, y: A.y + A.h * .28 }, c1 = { x: s.x, y: s.y - r * 1.5 }, c2 = { x: e.x + r * 1.5, y: e.y };
    pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, m = 1 - t; pts.push({ x: m ** 3 * s.x + 3 * m * m * t * c1.x + 3 * m * t * t * c2.x + t ** 3 * e.x, y: m ** 3 * s.y + 3 * m * m * t * c1.y + 3 * m * t * t * c2.y + t ** 3 * e.y }); }
    const P = poly(pts), g = Math.min(a.gap, P.len * .2); return { P: cut(P, g, P.len - g), h: null, p: s, q: e };
  }
  if (a.route !== 'curve' && autoA && autoB) { // несколько стрелок между одной парой расходятся
    const same = D.objs.filter(o => o.kind === 'arrow' && o.route !== 'curve' && o.from.u == null && o.to.u == null && ((o.from.id === A.id && o.to.id === B.id) || (o.from.id === B.id && o.to.id === A.id)));
    if (same.length > 1) {
      const wmax = Math.max(...same.map(o => o.width)), k = (same.indexOf(a) - (same.length - 1) / 2) * (16 + wmax * 3), f = A.id < B.id ? 1 : -1, d = Math.hypot(q.x - p.x, q.y - p.y) || 1;
      let nx = -(q.y - p.y) / d * f, ny = (q.x - p.x) / d * f;
      if (a.route === 'elbow') { const hz = Math.abs(q.x - p.x) >= Math.abs(q.y - p.y); nx = hz ? 0 : f; ny = hz ? f : 0; }
      p = { x: p.x + nx * k, y: p.y + ny * k }; q = { x: q.x + nx * k, y: q.y + ny * k };
    }
  }
  const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy) || 1;
  if (a.route === 'curve') {
    h = { x: p.x + dx * a.bt - dy * a.bn, y: p.y + dy * a.bt + dx * a.bn };
    const c = { x: 2 * h.x - (p.x + q.x) / 2, y: 2 * h.y - (p.y + q.y) / 2 };
    pts = []; const n = Math.max(24, Math.ceil(len / 4)); for (let i = 0; i <= n; i++) { const t = i / n, m = 1 - t; pts.push({ x: m * m * p.x + 2 * m * t * c.x + t * t * q.x, y: m * m * p.y + 2 * m * t * c.y + t * t * q.y }); }
  } else if (a.route === 'elbow') {
    const side = e => e.u == null ? '' : (e.v === .5 ? 'h' : e.u === .5 ? 'v' : ''), dom = Math.abs(dx) >= Math.abs(dy) ? 'h' : 'v', s1 = side(a.from) || side(a.to) || dom, s2 = side(a.to) || (side(a.from) ? s1 : dom);
    const r = Math.max(12, a.width * 2.2);
    if (s1 !== s2) pts = roundCorners([p, s1 === 'h' ? { x: q.x, y: p.y } : { x: p.x, y: q.y }, q], r);
    else {
      axis = s1; const X = axis === 'h' ? 'x' : 'y', W = axis === 'h' ? 'w' : 'h', sg = Math.sign(q[X] - p[X]) || 1;
      let e1 = p[X] + (autoA ? sg * A[W] / 2 : 0), e2 = q[X] - (autoB ? sg * B[W] / 2 : 0); if ((e2 - e1) * sg < 0) { e1 = p[X]; e2 = q[X]; }
      let m = e1 + (e2 - e1) * a.ef;
      if (A && a.from.u != null && a.from.v === .5 && axis === 'h') m = a.from.u ? Math.max(m, p.x + 24) : Math.min(m, p.x - 24);
      if (A && a.from.u != null && a.from.u === .5 && axis === 'v') m = a.from.v ? Math.max(m, p.y + 24) : Math.min(m, p.y - 24);
      pts = roundCorners(axis === 'h' ? [p, { x: m, y: p.y }, { x: m, y: q.y }, q] : [p, { x: p.x, y: m }, { x: q.x, y: m }, q], r);
      h = axis === 'h' ? { x: m, y: (p.y + q.y) / 2 } : { x: (p.x + q.x) / 2, y: m };
    }
  } else { pts = [p, q]; h = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; }
  const full = poly(pts); let s = 0, e = full.len; const st = 1.5;
  if (autoA) while (s < e && inside(A, ...Object.values(at(full, s)))) s += st;
  if (autoB) while (e > s && inside(B, ...Object.values(at(full, e)))) e -= st;
  if (e - s < 6) { s = 0; e = full.len; }
  const g = Math.min(a.gap, (e - s) * .3); if (A) s += g; if (B) e -= g;
  return { P: cut(full, s, e), h, axis, p, q, A, B };
}

/* ---------- Виды стрелок ---------- */
const STYLES = [['line', 'Линия'], ['taper', 'Клинок'], ['staff', 'Штабная'], ['ribbon', 'Лента'], ['grad', 'Переход'], ['neon', 'Свечение'], ['dash', 'Пунктир'], ['dots', 'Точки'], ['scale', 'Линейка'], ['double', 'Двойная'], ['chevron', 'Шевроны'], ['chain', 'Цепь'], ['teeth', 'Зубцы'], ['wave', 'Волна'], ['bolt', 'Молния'], ['sketch', 'От руки']];
const HEADS = [['none', 'Нет'], ['tri', 'Треугольник'], ['swept', 'Остриё'], ['open', 'Галочка'], ['dot', 'Круг'], ['ring', 'Кольцо'], ['diamond', 'Ромб'], ['bar', 'Черта']];
function rnd(seed) { let h = 7; for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) | 0; return () => { h = (h * 1103515245 + 12345) & 0x7fffffff; return h / 0x7fffffff; }; }
function headPrims(type, P, end, size, col, w) { // конец пути: end=1 конец, 0 начало
  const S = s => end ? P.len - s : s, tip = at(P, S(0));
  const mk = l => { const b = at(P, S(l)), d = Math.hypot(tip.x - b.x, tip.y - b.y) || 1, ux = (tip.x - b.x) / d, uy = (tip.y - b.y) / d; return (f, s) => ({ x: tip.x - ux * f - uy * s, y: tip.y - uy * f + ux * s }); };
  if (type === 'tri') { const q = mk(size); return { cut: size * .92, pr: [{ d: dOf([q(0, 0), q(size, size * .52), q(size, -size * .52)], 1), fill: col, stroke: col, sw: w * .3 }] }; }
  if (type === 'swept') { const l = size * 1.3, q = mk(l); return { cut: l * .7, pr: [{ d: dOf([q(0, 0), q(l, l * .42), q(l * .72, 0), q(l, -l * .42)], 1), fill: col, stroke: col, sw: w * .2 }] }; }
  if (type === 'open') { const q = mk(size); return { cut: w * .5, pr: [{ d: dOf([q(size, size * .62), q(w * .4, 0), q(size, -size * .62)]), stroke: col, sw: w }] }; }
  if (type === 'dot') { const r = size * .42, q = mk(r * 2)(r, 0); return { cut: r, pr: [{ d: circ(q, r), fill: col }] }; }
  if (type === 'ring') { const r = size * .42, k = Math.max(1.5, w * .8), q = mk(r * 2)(r, 0); return { cut: r * 2, pr: [{ d: circ(q, r - k / 2), stroke: col, sw: k }] }; }
  if (type === 'diamond') { const l = size * 1.25, q = mk(l); return { cut: l * .9, pr: [{ d: dOf([q(0, 0), q(l / 2, l * .32), q(l, 0), q(l / 2, -l * .32)], 1), fill: col }] }; }
  if (type === 'bar') { const q = mk(size); return { cut: w * .5, pr: [{ d: dOf([q(w * .5, size * .6), q(w * .5, -size * .6)]), stroke: col, sw: w * 1.15 }] }; }
  return { cut: 0, pr: [] };
}
const circ = (c, r) => `M${R(c.x - r)} ${R(c.y)}a${R(r)} ${R(r)} 0 1 0 ${R(2 * r)} 0a${R(r)} ${R(r)} 0 1 0 ${R(-2 * r)} 0Z`;
function arrowPrims(a, P) {
  const w = a.width, c = a.color, c2 = a.color2, len = P.len, pr = []; let defs = '';
  const f = len > 0 ? P.p[0] : { x: 0, y: 0 }, l = P.p[P.p.length - 1], gid = 'g' + a.id;
  const grad = (stops) => { defs = `<linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${R(f.x)}" y1="${R(f.y)}" x2="${R(l.x + .01)}" y2="${R(l.y + .01)}">${stops}</linearGradient>`; return `url(#${gid})`; };
  // Широкие стрелки: тело и наконечник одним контуром
  if (a.style === 'taper' || a.style === 'staff' || a.style === 'ribbon') {
    const [w0, w1] = { taper: [.35, 1.5], staff: [1.3, 2.5], ribbon: [1.6, 1.6] }[a.style].map(k => k * w);
    let half = (w1 * 1.75 + 3) * a.hs, hl = half * (a.style === 'staff' ? 1.55 : 1.8); if (hl > len * .6) { half *= len * .6 / hl; hl = len * .6; }
    const fused = a.he === 'tri' || a.he === 'swept', H = fused ? null : headPrims(a.he, P, 1, Math.min((w1 * 2 + 6) * a.hs, len * .4), c, w);
    const S = headPrims(a.hb, P, 0, Math.min((w0 * 2 + w * 2 + 4) * a.hs, len * .3), c, w), B = cut(P, S.cut, len - (fused ? hl * (a.he === 'swept' ? .78 : 1) : H.cut));
    const wd = t => w0 + (w1 - w0) * (a.style === 'staff' ? Math.sin(t * Math.PI / 2) : t), L = shift(B, t => -wd(t)), Rr = shift(B, wd).reverse(); let mid = [];
    if (fused) { const tip = at(P, len), b = at(P, len - hl), d = Math.hypot(tip.x - b.x, tip.y - b.y) || 1, ux = (tip.x - b.x) / d, uy = (tip.y - b.y) / d; mid = [{ x: b.x + uy * half, y: b.y - ux * half }, tip, { x: b.x - uy * half, y: b.y + ux * half }]; }
    const tail = a.style === 'ribbon' && a.hb === 'none' ? [at(B, Math.min(w * 1.6, B.len * .2))] : [], d = dOf([...L, ...mid, ...Rr, ...tail], 1);
    if (a.style === 'taper') pr.push({ d, fill: c, stroke: c, sw: .6 });
    if (a.style === 'staff') { const dk = mix(c, '#000000', .45); pr.push({ d, fill: grad(`<stop offset="0" stop-color="${c}" stop-opacity="0.12"/><stop offset="0.45" stop-color="${c}" stop-opacity="0.85"/><stop offset="1" stop-color="${mix(c, '#000000', .1)}"/>`), stroke: dk, sw: Math.max(1.2, w * .32) }); }
    if (a.style === 'ribbon') { pr.push({ d, fill: c, stroke: mix(c, '#000000', .42), sw: Math.max(1.2, w * .3) }); const m = cut(P, S.cut + w * 2.6, len - hl * 1.02); if (m.len > 6) pr.push({ d: dOf(m.p), stroke: mix(c, '#ffffff', .55), sw: w * .42, cap: 'round' }); }
    pr.push(...S.pr, ...(H ? H.pr : [])); return { pr, defs };
  }
  const base = Math.min((w * 2.3 + 7) * a.hs * (a.style === 'double' ? 1.25 : a.style === 'scale' ? 1.3 : 1), len * .42), E = headPrims(a.he, P, 1, base, a.style === 'grad' ? c2 : c, w), S = headPrims(a.hb, P, 0, base, c, w);
  const B = cut(P, S.cut, Math.max(S.cut + 1, len - E.cut)), main = dOf(B.p), one = o => pr.push({ stroke: c, sw: w, cap: 'round', ...o });
  switch (a.style) {
    case 'dash': one({ d: main, dash: `${R(w * 2.6 + 3)} ${R(w * 1.4 + 3)}`, cap: 'butt' }); break;
    case 'dots': one({ d: main, dash: `0.01 ${R(w * 1.9 + 2)}`, sw: w * 1.25 }); break;
    case 'scale': one({ d: main, stroke: mix(c, '#000000', .35), sw: w * 2.1 + 2.4, cap: 'butt' }); one({ d: main, stroke: mix(c, '#ffffff', .82), sw: w * 2.1, cap: 'butt' }); one({ d: main, dash: `${R(w * 2 + 4)} ${R(w * 2 + 4)}`, sw: w * 2.1, cap: 'butt' }); break;
    case 'double': for (const k of [-1, 1]) one({ d: dOf(shift(B, () => k * w * .85)), sw: Math.max(1.2, w * .62), cap: 'butt' }); break;
    case 'grad': one({ d: main, stroke: grad(`<stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c2}"/>`), sw: w * 1.15, cap: a.hb === 'none' ? 'round' : 'butt' }); break;
    case 'neon':
      for (const [k, o] of [[5, .12], [3.2, .2], [1.9, .38]]) one({ d: main, sw: w * k, op: o, soft: 1 });
      for (const h of [...E.pr, ...S.pr]) pr.push({ ...h, stroke: c, sw: (h.sw || 0) + w * 1.6, op: .28, soft: 1 });
      one({ d: main }); pr.push(...E.pr, ...S.pr); one({ d: main, stroke: mix(c, '#ffffff', .8), sw: w * .42 }); return { pr, defs };
    case 'chevron': {
      const st = w * 1.9 + 5, k = w * 1.15 + 3, n = Math.max(1, Math.floor(B.len / st)); let d = '';
      for (let i = 0; i < n; i++) { const s = (i + .5) * B.len / n, q = at(B, s), m = nrm(B, s), ux = m.y, uy = -m.x; d += dOf([{ x: q.x - ux * k * .5 + m.x * k, y: q.y - uy * k * .5 + m.y * k }, { x: q.x + ux * k * .5, y: q.y + uy * k * .5 }, { x: q.x - ux * k * .5 - m.x * k, y: q.y - uy * k * .5 - m.y * k }]); }
      one({ d, sw: w * .85 }); break;
    }
    case 'chain': {
      const L = w * 2.3 + 7, n = Math.max(1, Math.round(B.len / (L * .78))), st = B.len / n, hw = w * .85 + 1.6; let d = '', e = '';
      for (let i = 0; i < n; i++) {
        const s0 = Math.max(0, i * st - st * .14), s1 = Math.min(B.len, (i + 1) * st + st * .14), g = cut(B, s0, s1);
        if (i % 2) e += dOf(g.p); else { const x = t => hw * Math.sqrt(Math.max(0, 1 - Math.abs(2 * t - 1) ** 3.2)); d += dOf([...shift(g, t => x(t)), ...shift(g, t => -x(t)).reverse()], 1); }
      }
      one({ d, sw: Math.max(1.4, w * .55) }); if (e) one({ d: e, sw: Math.max(1.8, w * .8) }); break;
    }
    case 'teeth': {
      const st = w * 2.6 + 7, n = Math.max(1, Math.floor(B.len / st)), z = st * .3; let d = '';
      for (let i = 0; i < n; i++) { const s = (i + .5) * B.len / n, p = at(B, s - z), q = at(B, s + z), m = nrm(B, s), t = at(B, s); d += dOf([p, { x: t.x - m.x * (st * .52 + w * .5), y: t.y - m.y * (st * .52 + w * .5) }, q], 1); }
      one({ d: main }); pr.push({ d, fill: c, stroke: c, sw: .5 }); break;
    }
    case 'wave': { const n = Math.max(1, Math.round(B.len / (w * 4 + 12))), A = w * .9 + 2.5; one({ d: dOf(shift(B, t => Math.sin(t * n * 2 * Math.PI) * A * Math.min(1, t * 8, (1 - t) * 8))) }); break; }
    case 'bolt': {
      const n = Math.max(2, Math.round(B.len / (w * 3 + 14))), A = w * 1.1 + 4, v = [at(B, 0)];
      for (let i = 0; i < n; i++) for (const [k, z] of [[.42, 1], [.62, -1]]) { const s = (i + k) * B.len / n, q = at(B, s), m = nrm(B, s); v.push({ x: q.x + m.x * A * z, y: q.y + m.y * A * z }); }
      v.push(at(B, B.len)); one({ d: dOf(v), join: 'miter', cap: 'butt' }); break;
    }
    case 'sketch': {
      const r = rnd(a.id), J = w * .35 + 1.1;
      for (let k = 0; k < 2; k++) { const n = Math.max(3, Math.round(B.len / 34)), v = []; for (let i = 0; i <= n; i++) { const s = clamp(i / n * B.len, 0, B.len), q = at(B, s), m = nrm(B, s), j = (r() - .5) * 2 * J * (i && i < n ? 1 : .5); v.push({ x: q.x + m.x * j, y: q.y + m.y * j }); } one({ d: smooth(v), sw: w * (k ? .45 : .7) }); }
      for (const h of [...E.pr, ...S.pr]) { if (h.fill && a.hs) pr.push({ d: h.d, stroke: h.fill, sw: Math.max(1.2, w * .5), fill: h.fill, fo: .35 }); else pr.push(h); } return { pr, defs };
    }
    default: one({ d: main });
  }
  pr.push(...E.pr, ...S.pr); return { pr, defs };
}
function smooth(v) { let d = `M${R(v[0].x)} ${R(v[0].y)}`; for (let i = 1; i < v.length - 1; i++) d += `Q${R(v[i].x)} ${R(v[i].y)} ${R((v[i].x + v[i + 1].x) / 2)} ${R((v[i].y + v[i + 1].y) / 2)}`; const l = v[v.length - 1]; return d + `L${R(l.x)} ${R(l.y)}`; }
function primSVG(p, over, extra) {
  const has = p.fill, fill = has ? (over || p.fill) : 'none', st = over || p.stroke, sw = (p.sw || 0) + (extra || 0);
  return `<path d="${p.d}" fill="${fill}"${p.fo && !over ? ` fill-opacity="${p.fo}"` : ''}${st && sw ? ` stroke="${st}" stroke-width="${R(sw)}" stroke-linecap="${over && !p.dash ? 'round' : p.cap || 'round'}" stroke-linejoin="${p.join || 'round'}"` : ''}${p.dash ? ` stroke-dasharray="${p.dash}"` : ''}${p.op && !over ? ` opacity="${p.op}"` : ''}/>`;
}
function bodySVG(a, P) {
  if (P.len < 2) return '';
  const { pr, defs } = arrowPrims(a, P); let s = defs ? `<defs>${defs}</defs>` : '';
  if (a.casing !== 'none') s += pr.filter(p => !p.soft).map(p => primSVG(p, a.casing, Math.max(3, a.width * .9))).join('');
  return s + pr.map(p => primSVG(p)).join('');
}
function labelGeo(a, P) {
  if (!a.text) return null;
  const q = at(P, a.lt * P.len), ls = a.text.split('\n'), tw = Math.max(...ls.map(l => measure(l, a.size, a.font, a.bold))), th = ls.length * a.size * 1.22;
  const pad = a.lm === 'plate' ? [a.size * .55, a.size * .28] : [3, 1];
  return { x: q.x + a.lx, y: q.y + a.ly, w: tw + pad[0] * 2, h: th + pad[1] * 2, ls };
}
function labelSVG(a, P, D) {
  const g = labelGeo(a, P); if (!g) return '';
  if (a.lm === 'along') {
    const rev = P.p[P.p.length - 1].x < P.p[0].x, pts = rev ? [...P.p].reverse() : P.p, col = a.tcolor === 'auto' ? contrast(D.bg) : a.tcolor, wide = { staff: 2.5, ribbon: 1.6, taper: 1.5 }[a.style] || 1;
    const off = -(a.width * wide + a.size * .32 + 3) , pp = { p: pts, ...poly(pts) }, dd = dOf(shift(pp, () => off));
    return `<path id="t${a.id}" d="${dd}" fill="none"/><text font-family="${esc(FONTS[a.font][1])}" font-size="${a.size}" font-weight="${a.bold ? 700 : 400}" fill="${col}" stroke="${contrast(col)}" stroke-width="${R(a.size * .26)}" stroke-linejoin="round" paint-order="stroke" text-anchor="middle"><textPath href="#t${a.id}" startOffset="${R((rev ? 1 - a.lt : a.lt) * 100)}%">${esc(a.text.replace(/\n/g, ' '))}</textPath></text>`;
  }
  const plate = a.lm === 'plate', pc = a.plate === 'auto' ? a.color : a.plate, col = a.tcolor === 'auto' ? contrast(plate ? pc : D.bg) : a.tcolor;
  return (plate ? `<rect x="${R(g.x - g.w / 2)}" y="${R(g.y - g.h / 2)}" width="${R(g.w)}" height="${R(g.h)}" rx="${R(Math.min(g.h / 2, a.size * .28))}" fill="${pc}" stroke="${a.plate === 'auto' ? contrast(pc) : a.color}" stroke-width="1.4"${a.plate === 'auto' ? ' stroke-opacity="0.35"' : ''}/>` : '') +
    textSVG(g.ls, g.x, g.y, { ...a, color: col, halo: plate ? '' : contrast(col) });
}

const MARKS = [['none', 'Нет'], ['break', 'Разрыв'], ['cross', 'Крест'], ['q', 'Вопрос'], ['ok', 'Галочка']];
function markSVG(a, P) { // значок поверх линии
  if (a.mark === 'none') return ''; const q = at(P, a.mt * P.len), m = nrm(P, a.mt * P.len), k = 9 + a.width * 1.6, two = (d, c, w) => `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${R(w + 5)}" stroke-linejoin="miter" stroke-linecap="square"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${R(w)}" stroke-linejoin="miter" stroke-linecap="butt"/>`;
  const L = (f, s) => ({ x: q.x + m.x * f + m.y * s, y: q.y + m.y * f - m.x * s });
  if (a.mark === 'break') return two(dOf([L(-k * 1.35, k * .3), L(-k * .5, -k * .42), L(k * .1, k * .42), L(k * .55, -k * .36), L(k * 1.35, k * .3)]), '#e01b24', k * .36);
  if (a.mark === 'cross') return two(dOf([{ x: q.x - k * .7, y: q.y - k * .7 }, { x: q.x + k * .7, y: q.y + k * .7 }]) + dOf([{ x: q.x + k * .7, y: q.y - k * .7 }, { x: q.x - k * .7, y: q.y + k * .7 }]), '#e01b24', k * .34);
  const c = a.mark === 'ok' ? '#2e8b57' : '#e0a100';
  return `<path d="${circ(q, k)}" fill="${c}" stroke="#ffffff" stroke-width="2.5"/>` + (a.mark === 'ok' ? `<path d="${dOf([{ x: q.x - k * .45, y: q.y }, { x: q.x - k * .1, y: q.y + k * .38 }, { x: q.x + k * .5, y: q.y - k * .36 }])}" fill="none" stroke="#ffffff" stroke-width="${R(k * .26)}" stroke-linecap="round" stroke-linejoin="round"/>` : textSVG(['?'], q.x, q.y, { size: k * 1.5, font: 'ui', bold: true, color: '#ffffff' }));
}
/* ---------- Документ ---------- */
const DEF = {
  arrow: { kind: 'arrow', from: { x: 0, y: 0 }, to: { x: 0, y: 0 }, route: 'curve', bt: .5, bn: -.12, ef: .5, style: 'line', width: 3, color: '#26323d', color2: '#d7263d', hb: 'none', he: 'swept', hs: 1, gap: 7, casing: 'none', text: '', lt: .5, lx: 0, ly: 0, lm: 'plate', size: 17, font: 'ui', bold: true, tcolor: 'auto', plate: 'auto', mark: 'none', mt: .72, step: 0, lock: false },
  image: { kind: 'image', x: 0, y: 0, w: 160, h: 107, asset: '', shape: 'rect', stroke: '#17212b', sw: 0, shadow: false, text: '', cap: 'bottom', size: 18, font: 'ui', bold: true, color: 'auto', hl: false, step: 0, lock: false },
  box: { kind: 'box', x: 0, y: 0, w: 170, h: 70, shape: 'round', fill: '#2b4a8b', stroke: '#17212b', sw: 0, shadow: false, text: '', size: 18, font: 'ui', bold: true, color: 'auto', hl: false, fw: false, step: 0, lock: false }
};
const ENUM = { route: ['straight', 'curve', 'elbow'], style: STYLES.map(s => s[0]), hb: HEADS.map(s => s[0]), he: HEADS.map(s => s[0]), lm: ['plate', 'halo', 'along'], font: Object.keys(FONTS), shape: ['rect', 'round', 'ellipse', 'diamond', 'hex', 'none', 'frame', 'note'], mark: ['none', 'break', 'cross', 'q', 'ok'], cap: ['bottom', 'top', 'in'] };
const uid = () => Math.random().toString(36).slice(2, 9);
const HEX = /^#[0-9a-f]{6}$/i;
function clean(o) { // всё, что приходит из файла, приводится к известным полям
  const d = DEF[o && o.kind]; if (!d) return null; const r = { id: /^\w{1,24}$/.test(o.id) ? o.id : uid() };
  for (const k in d) {
    const v = o[k], t = d[k];
    if (k === 'from' || k === 'to') { const e = v || {}; r[k] = /^\w{1,24}$/.test(e.id || '') ? (Number.isFinite(e.u) && Number.isFinite(e.v) ? { id: e.id, u: clamp(e.u, 0, 1), v: clamp(e.v, 0, 1) } : { id: e.id }) : { x: +e.x || 0, y: +e.y || 0 }; }
    else if (ENUM[k]) r[k] = ENUM[k].includes(v) ? v : t;
    else if (typeof t === 'number') r[k] = Number.isFinite(v) ? v : t;
    else if (typeof t === 'boolean') r[k] = v === undefined ? t : !!v;
    else if (HEX.test(t) || t === 'auto' || k === 'casing') r[k] = HEX.test(v) || (v === 'auto' && t === 'auto') || (v === 'none' && k === 'casing') ? v : t;
    else r[k] = typeof v === 'string' ? v : t;
  }
  if ('w' in r) { r.w = clamp(r.w, 8, 20000); r.h = clamp(r.h, 8, 20000); } if (r.width) r.width = clamp(r.width, 1, 60); r.size = clamp(r.size, 6, 200); r.step = clamp(Math.round(r.step), 0, 99);
  return r;
}
function cleanDoc(d) {
  const objs = (Array.isArray(d.objs) ? d.objs : []).map(clean).filter(Boolean), ids = new Set(); for (const o of objs) { if (ids.has(o.id)) o.id = uid(); ids.add(o.id); }
  for (const o of objs) if (o.kind === 'arrow') for (const k of ['from', 'to']) if (o[k].id && !ids.has(o[k].id)) o[k] = { x: 0, y: 0 };
  return { v: 1, name: String(d.name || 'Диаграмма').slice(0, 80), bg: HEX.test(d.bg) ? d.bg : '#eef0f3', grid: d.grid !== false, follow: !!d.follow, pause: clamp(+d.pause || 1, .2, 10), objs };
}
function bboxOf(o, D) {
  if (o.kind !== 'arrow') { let b = [o.x, o.y, o.x + o.w, o.y + o.h]; const c = capBox(o), s = o.sw / 2 + (o.hl ? 9 : 0) + (o.shadow ? 16 : 0); b = [b[0] - s, b[1] - s, b[2] + s, b[3] + s]; if (c) b = [Math.min(b[0], c.x - 4), Math.min(b[1], c.y - 3), Math.max(b[2], c.x + c.w + 4), Math.max(b[3], c.y + c.h + 3)]; return b; }
  const { P } = route(o, D), k = o.width * ({ staff: 5, ribbon: 3.6, taper: 3.3, neon: 2.8 }[o.style] || 2) * Math.max(1, o.hs) + (o.mark === 'none' ? 8 : 26), xs = P.p.map(p => p.x), ys = P.p.map(p => p.y), b = [Math.min(...xs) - k, Math.min(...ys) - k, Math.max(...xs) + k, Math.max(...ys) + k];
  const g = labelGeo(o, P); if (g) { const e = o.lm === 'along' ? o.size * 1.6 + o.width * 2.5 : 0, q = o.lm === 'along' ? 0 : 1; if (q) { b[0] = Math.min(b[0], g.x - g.w / 2 - 2); b[1] = Math.min(b[1], g.y - g.h / 2 - 2); b[2] = Math.max(b[2], g.x + g.w / 2 + 2); b[3] = Math.max(b[3], g.y + g.h / 2 + 2); } else { b[0] -= e; b[1] -= e; b[2] += e; b[3] += e; } }
  return b;
}
function objSVG(o, D, href) { if (o.kind !== 'arrow') return nodeSVG(o, D, href); const { P } = route(o, D); return bodySVG(o, P) + markSVG(o, P) + labelSVG(o, P, D); }
function partSVG(o, D, part) { const { P } = route(o, D); return part === 'body' ? bodySVG(o, P) : markSVG(o, P) + labelSVG(o, P, D); }
function docSVG(D, href, opt) { // opt: ids, pad, bg, scale
  const list = D.objs.filter(o => !opt.ids || opt.ids.has(o.id)); let b = null;
  for (const o of list) { const q = bboxOf(o, D); b = b ? [Math.min(b[0], q[0]), Math.min(b[1], q[1]), Math.max(b[2], q[2]), Math.max(b[3], q[3])] : q; }
  if (!b) b = [0, 0, 100, 100]; const x = Math.floor(b[0] - opt.pad), y = Math.floor(b[1] - opt.pad), w = Math.ceil(b[2] + opt.pad) - x, h = Math.ceil(b[3] + opt.pad) - y;
  const body = list.map(o => o.kind === 'arrow' ? `<g>${opt.part ? partSVG(o, D, opt.part) : objSVG(o, D, href)}</g>` : `<g transform="translate(${R(o.x)} ${R(o.y)})">${objSVG(o, D, href)}</g>`).join('');
  return { x, y, w, h, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * opt.scale)}" height="${Math.round(h * opt.scale)}" viewBox="${x} ${y} ${w} ${h}">${opt.bg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${opt.bg}"/>` : ''}${body}</svg>` };
}

/* ---------- Пример ---------- */
function demoDoc() {
  const F = (c, x) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"><rect width="300" height="200" fill="${c}"/>${x}</svg>`);
  const assets = {
    demoa: { data: F('#bcd3e6', '<circle cx="222" cy="58" r="26" fill="#fdf3d0"/><path d="M0 200L92 82L150 152L198 104L300 200Z" fill="#4c7396"/><path d="M92 82L64 118L88 112L102 124L122 118Z" fill="#fff"/>'), w: 300, h: 200 },
    demob: { data: F('#e9b872', '<circle cx="150" cy="78" r="34" fill="#5a3825"/><path d="M78 200Q80 126 150 126T222 200Z" fill="#5a3825"/>'), w: 300, h: 200 }
  };
  const B = (id, x, y, text, fill, m) => ({ ...DEF.box, id, x, y, text, fill, w: 150, h: 58, ...m }), A = (id, f, t, m) => ({ ...DEF.arrow, id, from: { id: f }, to: { id: t }, ...m });
  return { assets, doc: cleanDoc({ name: 'Пример', objs: [
    { ...DEF.box, id: 'fr', shape: 'frame', x: 20, y: 40, w: 200, h: 420, text: 'Колонка', fill: '#b9c6d3', stroke: '#26323d', sw: 1.5 },
    B('b1', 45, 100, 'Блок 1', '#2e8b57'), B('b2', 45, 188, 'Блок 2', '#7d1d2b'), B('b3', 45, 276, 'Блок 3', '#2b4a8b'), B('b4', 45, 364, 'Блок 4', '#f0c24b'),
    { ...DEF.image, id: 'i1', x: 400, y: 170, w: 150, h: 100, asset: 'demoa', text: 'Картинка 1', shape: 'round' }, { ...DEF.image, id: 'i2', x: 760, y: 60, w: 120, h: 120, asset: 'demob', text: 'Картинка 2', shape: 'ellipse', stroke: '#c8202f', sw: 5 },
    B('b5', 745, 300, 'Блок 5', '#d9682b', { hl: true }), { ...DEF.box, id: 'nt', shape: 'note', x: 960, y: 90, w: 220, h: 220, fill: '#f6edd6', shadow: true, sw: 0, size: 17, text: 'Листок\nпервая строка\nвторая строка\nтретья строка' },
    A('a1', 'b1', 'i1', { route: 'straight', step: 1 }), A('a2', 'b2', 'i1', { route: 'straight', step: 1 }), A('a3', 'b3', 'i1', { route: 'straight', step: 1 }),
    A('a4', 'i1', 'i2', { style: 'dash', color: '#2e8b57', text: 'Связь', bn: -.16, step: 2 }), A('a5', 'b5', 'i2', { style: 'line', width: 4, color: '#c8202f', casing: '#ffffff', mark: 'break', mt: .5, bn: .14, step: 3 }),
    A('a6', 'b4', 'b5', { style: 'taper', color: '#2557c9', width: 5, text: 'Подпись стрелки', bn: .14, step: 4 })
  ] }) };
}
/*END CORE*/
