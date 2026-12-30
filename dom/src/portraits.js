// Портреты: рамы, картинки, подписи, поиск места на стене
import * as T from 'three';
import { canvas, rng } from './kit.js';
import { walls, wallById } from './house.js';

export const RATIOS = { '4:5': .8, '1:1': 1 };
export const FRAMES = [
  { id: 'gold', name: 'Золото', sw: 'linear-gradient(135deg,#f7e3a4,#a97a2a 60%,#5a3f14)', prof: [[0, .015], [.018, .03], [.03, .026], [.075, .07], [.095, .074], [.105, .06], [.13, .05], [.14, 0]] },
  { id: 'wood', name: 'Дерево', sw: '#6b4024', prof: [[0, .02], [.012, .032], [.016, .03], [.07, .05], [.085, .04], [.09, 0]] },
  { id: 'white', name: 'Белая', sw: '#fbfaf6', prof: [[0, .02], [.015, .035], [.08, .045], [.09, .035], [.092, 0]] },
  { id: 'black', name: 'Чёрная', sw: '#1c1b1a', prof: [[0, .03], [.004, .04], [.032, .04], [.035, 0]] },
  { id: 'none', name: 'Без рамы', sw: 'transparent', prof: [[0, .035], [.001, .035], [.002, 0]] },
];
// у стены внизу панель с рейкой (house.js, finishWall): до RAIL метров от пола выступает до PROUD
const RAIL = 1.005, PROUD = .046, GAP = .05, PLATE = 224 / 1024;
export const border = id => { const p = (FRAMES.find(f => f.id === id) || FRAMES[0]).prof; return p[p.length - 1][0]; };

function frameGeo(w, h, prof, lift = 0) { // lift: насколько рама отодвинута от стены, боковины доводим до стены
  if (lift) prof = [...prof, [prof[prof.length - 1][0], -lift]];
  const pos = [], nor = [], uv = [], C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (let s = 0; s < 4; s++) {
    const a = C[s], b = C[(s + 1) % 4], out = [[0, -1], [1, 0], [0, 1], [-1, 0]][s];
    for (let i = 0; i + 1 < prof.length; i++) {
      const [o0, d0] = prof[i], [o1, d1] = prof[i + 1], P = (c, o, d) => [c[0] * (w / 2 + o), c[1] * (h / 2 + o), d];
      const q = [P(a, o1, d1), P(b, o1, d1), P(b, o0, d0), P(a, o0, d0)], l = Math.hypot(o1 - o0, d1 - d0) || 1, nx = -(d1 - d0) / l, nz = (o1 - o0) / l, n = [out[0] * nx, out[1] * nx, nz], L = s % 2 ? h : w;
      const t = [[0, o1 * 3], [L, o1 * 3], [L, o0 * 3], [0, o0 * 3]];
      for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(...q[k]); nor.push(...n); uv.push(...t[k]); }
    }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); return g;
}

// Заглушка: безликий силуэт на живописном фоне
const PH = {};
function placeholder(k) {
  if (PH[k]) return PH[k];
  const pal = [['#6d7f7a', '#36454a'], ['#94785a', '#4a3a30'], ['#6f7690', '#343a4e'], ['#8a6a66', '#46302f']][k % 4], r = rng(40 + k);
  const c = canvas(512, 640, (g, w, h) => {
    const q = g.createRadialGradient(w * .4, h * .34, 30, w / 2, h / 2, h * .72); q.addColorStop(0, pal[0]); q.addColorStop(1, pal[1]); g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${r() > .5 ? '255,255,255' : '0,0,0'},${r() * .05})`; g.lineWidth = 8 + r() * 22; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 130, y + (r() - .5) * 130); g.stroke(); }
    const lit = (a, b, x0, x1) => { const l = g.createLinearGradient(x0, 0, x1, 0); l.addColorStop(0, a); l.addColorStop(1, b); return l; };
    g.fillStyle = lit('#4f565e', '#2d3238', 60, 450); g.beginPath(); g.moveTo(34, h); g.bezierCurveTo(44, 500, 110, 466, 196, 440); g.lineTo(316, 440); g.bezierCurveTo(402, 466, 468, 500, 478, h); g.fill();
    g.fillStyle = '#ece7dc'; g.beginPath(); g.moveTo(200, 436); g.lineTo(312, 436); g.lineTo(256, 566); g.fill(); g.fillStyle = '#5d6b7c'; g.beginPath(); g.moveTo(244, 452); g.lineTo(268, 452); g.lineTo(276, 540); g.lineTo(256, 566); g.lineTo(236, 540); g.fill();
    g.fillStyle = lit('#3f464d', '#262a2f', 160, 350); for (const k of [-1, 1]) { g.beginPath(); g.moveTo(256 + k * 58, 432); g.lineTo(256 + k * 92, 470); g.lineTo(256 + k * 66, 492); g.lineTo(256 + k * 2, 572); g.fill(); }
    g.fillStyle = lit('#c9bfae', '#8f8677', 206, 306); g.fillRect(212, 356, 88, 66); g.beginPath(); g.ellipse(256, 420, 44, 26, 0, 0, 7); g.fill();
    g.fillStyle = lit('#e0d7c8', '#a89f90', 170, 345); g.beginPath(); g.moveTo(172, 236); g.bezierCurveTo(170, 130, 342, 130, 340, 236); g.bezierCurveTo(340, 320, 304, 392, 256, 392); g.bezierCurveTo(208, 392, 172, 320, 172, 236); g.fill();
    g.font = '600 25px system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText('место для портрета', 256, 610);
  });
  return PH[k] = c;
}

const plane = new T.PlaneGeometry(1, 1), cube = new T.BoxGeometry(1, 1, 1);
export class Portrait {
  constructor(data, M, texSide) {
    this.d = data; this.M = M; this.side = texSide; this.g = new T.Group(); this.src = null;
    this.pic = new T.Mesh(plane, new T.MeshBasicMaterial({ toneMapped: false })); this.shadow = new T.Mesh(plane, M.shade); this.shadow.renderOrder = 2;
    this.fr = new T.Mesh(new T.BufferGeometry(), M.gold); this.back = new T.Mesh(plane, M.dark);
    this.plate = new T.Mesh(plane, new T.MeshBasicMaterial({ toneMapped: false })); this.block = new T.Mesh(cube, M.gold); this.onFrame = false; this.lift = 0; this.sel = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ color: '#4c86ff', toneMapped: false })); this.sel.visible = false;
    this.g.add(this.shadow, this.back, this.pic, this.fr, this.block, this.plate, this.sel); this.crop = [0, 0]; this.setImage(null); this.refresh();
  }
  get grid() { const n = this.d.fr || 0; return n > 1 ? [8, Math.ceil(n / 8)] : [1, 1]; } // живой портрет: кадры сеткой по 8 в ряд
  get ir() { return this.src ? this.src.width / this.grid[0] / (this.src.height / this.grid[1]) : .8; }
  frame(s) { const n = this.d.fr, i = Math.floor(s * 8) % n; if (i === this.fi) return false; this.fi = i; this.cell(i); return true; }
  cell(i) { const [a, b] = this.grid, t = this.pic.material.map; t.offset.set((i % a + this.crop[0]) / a, 1 - ((i / a | 0) + 1 - this.crop[1]) / b); }
  get ratio() { return this.d.ar === 'orig' ? Math.max(.4, Math.min(2.5, this.ir)) : RATIOS[this.d.ar] || .8; }
  get w() { return this.d.w; }
  get h() { return this.d.w / this.ratio; }
  get b() { return border(this.d.frame); }
  setImage(img) { // img: canvas, уже уменьшенный
    if (this.pic.material.map) this.pic.material.map.dispose();
    this.src = img; const wait = this.d.img && !img, alt = () => wait ? (PH.wait ||= canvas(8, 10, (g, w, h) => { g.fillStyle = '#4a4640'; g.fillRect(0, 0, w, h); })) : placeholder(this.d.ph || 0); let c = img || alt();
    const k = Math.min(1, (this.d.fr ? 1280 : this.side) * (this.d.w > 2.4 ? 1.25 : 1) / Math.max(c.width, c.height));
    if (k < 1) c = canvas(Math.round(c.width * k), Math.round(c.height * k), (g, w, h) => { g.imageSmoothingQuality = 'high'; g.drawImage(img || alt(), 0, 0, w, h); });
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; this.pic.material.map = t; this.pic.material.needsUpdate = true;
  }
  refresh() {
    const { w, h, d, b } = this, f = FRAMES.find(x => x.id === d.frame) || FRAMES[0], M = this.M;
    this.pic.scale.set(w, h, 1); this.pic.position.z = f.prof[0][1] - .004; this.back.scale.set(w + b, h + b, 1); this.back.position.z = .004;
    this.lift = d.v - h / 2 - b < RAIL ? PROUD : 0; const key = [w, h, d.frame, this.lift].join(); if (key !== this.key) {
      this.key = key; this.fr.geometry.dispose(); this.fr.geometry = frameGeo(w, h, f.prof, this.lift); this.fr.material = { gold: M.gold, wood: M.wood, white: M.trim, black: M.dark, none: M.paper }[f.id];
      this.sel.geometry.dispose(); this.sel.geometry = frameGeo(w + 2 * b + .02, h + 2 * b + .02, [[0, .012], [0, .05], [.022, .05], [.022, .012]]);
    }
    this.shadow.scale.set((w + 2 * b) * 1.42, (h + 2 * b) * 1.36, 1); this.shadow.position.set(0, -.07, .001 - this.lift);
    const t = this.pic.material.map, r = this.ratio, ir = this.ir, s = d.shift ?? .5; t.repeat.set(1, 1); t.offset.set(0, 0);
    if (ir > r + .001) { t.repeat.x = r / ir; t.offset.x = (1 - r / ir) * s; } else if (ir < r - .001) { t.repeat.y = ir / r; t.offset.y = (1 - ir / r) * (1 - s); } if (this.d.fr && this.src) { const [a, b] = this.grid; this.crop = [t.offset.x, t.offset.y]; t.repeat.x /= a; t.repeat.y /= b; t.generateMipmaps = false; t.minFilter = T.LinearFilter; this.fi = -1; this.cell(0); }
    this.label(); this.place();
  }
  get cropped() { return this.src && Math.abs(this.ir - this.ratio) > .01 ? (this.ir > this.ratio ? 'x' : 'y') : ''; }
  label() {
    const { title, sub } = this.d, k = (title || '') + '\n' + (sub || ''); this.plate.visible = this.block.visible = !!(title || sub); Portrait.ver++; if (k === this.lk) return; this.lk = k; const m = this.plate.material; if (m.map) m.map.dispose(); if (!this.plate.visible) return;
    const c = canvas(1024, 224, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, w, h); q.addColorStop(0, '#e8cc84'); q.addColorStop(.5, '#d2ad58'); q.addColorStop(1, '#c1984a'); g.fillStyle = q; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,54,14,.55)'; g.lineWidth = 6; g.strokeRect(13, 13, w - 26, h - 26);
      g.fillStyle = '#33240c'; g.textAlign = 'center'; g.textBaseline = 'middle';
      const line = (s, y, size, wt) => { if (!s) return; do { g.font = `${wt} ${size}px Georgia, 'Times New Roman', serif`; size -= 2; } while (g.measureText(s).width > w - 90 && size > 22); g.fillText(s, w / 2, y, w - 70); };
      g.font = "700 78px Georgia, 'Times New Roman', serif"; const ws = (title || '').split(' ');
      if (!sub && ws.length > 1 && g.measureText(title).width > w - 90) { // длинную строку делим пополам, чтобы читалась
        let k = 1, bd = 1e9; for (let i = 1; i < ws.length; i++) { const d = Math.abs(ws.slice(0, i).join(' ').length - ws.slice(i).join(' ').length); if (d < bd) { bd = d; k = i; } } line(ws.slice(0, k).join(' '), 74, 72, 700); line(ws.slice(k).join(' '), 154, 72, 700);
      } else { line(title, sub ? 84 : 114, 78, 700); line(sub, title ? 160 : 114, 50, 400); }
    });
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; m.map = t; m.needsUpdate = true;
  }
  place() {
    const W = wallById(this.d.wall); if (!W) return; if ((this.d.v - this.h / 2 - this.b < RAIL) !== !!this.lift) return this.refresh();
    const p = W.at(this.d.u), o = W.sag(this.w + 2 * this.b, this.d.u) + .004 + this.lift; Portrait.ver++;
    this.g.position.set(p.x + p.nx * o, W.fy + this.d.v, p.z + p.nz * o); this.g.rotation.y = Math.atan2(p.nx, p.nz);
    this.setPlate();
  }
  get pw() { return this.w > 2.4 ? Math.min(1.1, this.w * .26) : Math.min(.62, Math.max(.3, this.w * .56)); }
  // Табличка висит под рамой. Рейку панели обходит спереди, а если снизу пол, мебель или соседняя рама, переезжает на низ самой рамы
  setPlate() {
    const pw = this.pw, ph = pw * PLATE, low = this.h / 2 + this.b, f = FRAMES.find(x => x.id === this.d.frame) || FRAMES[0]; this.plate.scale.set(pw, ph, 1); let y, z, back = -.004 - this.lift;
    if (this.onFrame) { y = -low + Math.max(ph, this.b) / 2; z = Math.max(...f.prof.map(q => q[1])) + .012; back = 0; }
    else { y = -low - GAP - ph / 2; z = this.d.v + y - ph / 2 < RAIL ? PROUD - this.lift + .012 : .012; }
    this.plate.position.set(0, y, z); this.block.scale.set(pw, ph, z - back - .001); this.block.position.set(0, y, (z + back - .001) / 2);
  }
  // общая проверка всех табличек: вызывается, когда что-то на стенах изменилось
  static ver = 0;
  static plates(all) {
    for (const p of all) {
      if (!p.plate.visible) continue; const W = wallById(p.d.wall), pw = p.pw / 2 + .01, v1 = p.d.v - p.h / 2 - p.b - GAP, v0 = v1 - p.pw * PLATE, u = p.d.u, hit = (a, b, c, d) => u + pw > a && u - pw < b && v1 > c && v0 < d;
      const on = v0 < .22 || W.block.some(o => hit(o.u0, o.u1, o.v0, o.v1)) || all.some(q => q !== p && q.d.wall === p.d.wall && hit(q.d.u - q.w / 2 - q.b, q.d.u + q.w / 2 + q.b, q.d.v - q.h / 2 - q.b, q.d.v + q.h / 2 + q.b));
      if (on !== p.onFrame) { p.onFrame = on; p.setPlate(); }
    }
  }
  // пересечение луча с прямоугольником портрета
  hit(o, d) {
    const n = new T.Vector3(0, 0, 1).applyAxisAngle(new T.Vector3(0, 1, 0), this.g.rotation.y), den = d.dot(n); if (den > -1e-5) return null;
    const c = this.g.position.clone().addScaledVector(n, .04), t = c.clone().sub(o).dot(n) / den; if (t < 0) return null;
    const p = o.clone().addScaledVector(d, t).sub(c), x = p.x * n.z - p.z * n.x, m = .02; return Math.abs(x) < this.w / 2 + this.b + m && Math.abs(p.y) < this.h / 2 + this.b + m ? { t, x, y: p.y } : null;
  }
  dispose() { this.pic.material.map?.dispose(); this.plate.material.map?.dispose(); this.fr.geometry.dispose(); this.sel.geometry.dispose(); }
}

// Первая стена на пути луча (проёмы пропускают)
export function castWalls(o, d) {
  let best = null;
  for (const w of walls) for (const h of w.hits(o, d)) {
    const v = o.y - w.fy + d.y * h.t; if (h.u < 0 || h.u > w.L || v < 0 || v > w.H || (best && h.t >= best.t) || w.open.some(q => h.u > q.u0 && h.u < q.u1 && v > q.v0 && v < q.v1)) continue;
    best = { wall: w, u: h.u, v, t: h.t, front: h.front };
  }
  return best;
}
// Ближайшее к (u,v) место, где портрет не задевает окна, двери, мебель и соседей
export function fit(p, wall, u, v, all) {
  const hw = p.w / 2 + p.b, hh = p.h / 2 + p.b, vMin = hh + .12, vMax = wall.H - hh - .4, G = .06; if (vMin > vMax) return null;
  const oval = /oval$/.test(wall.id), uMin = oval ? hw : hw + .1, uMax = wall.L - uMin; if (uMin > uMax) return null;
  const cl = (x, a, b) => Math.max(a, Math.min(b, x)); u = cl(u, uMin, uMax); v = cl(v, vMin, vMax);
  const obs = [...wall.block, ...all.filter(q => q !== p && q.d.wall === wall.id).map(q => { const a = q.w / 2 + q.b + G, b = q.h / 2 + q.b + G, pl = q.plate.visible && !q.onFrame ? GAP + q.pw * PLATE : 0; return { u0: q.d.u - a, u1: q.d.u + a, v0: q.d.v - b - pl, v1: q.d.v + b }; })];
  const ok = (a, b) => a >= uMin - 1e-6 && a <= uMax + 1e-6 && b >= vMin - 1e-6 && b <= vMax + 1e-6 && !obs.some(o => a + hw > o.u0 + 1e-4 && a - hw < o.u1 - 1e-4 && b + hh > o.v0 + 1e-4 && b - hh < o.v1 - 1e-4);
  if (ok(u, v)) return { u, v };
  const us = [u, uMin, uMax], vs = [v, vMin, vMax]; for (const o of obs) { us.push(o.u0 - hw, o.u1 + hw); vs.push(o.v0 - hh, o.v1 + hh); }
  let best = null, bd = 1e9; for (const a of us) for (const b of vs) { const q = Math.hypot(a - u, (b - v) * 1.3); if (q < bd && ok(a, b)) { bd = q; best = { u: a, v: b }; } }
  return best;
}
// Свободное место в зале поближе к точке, куда смотрит посетитель
export function freeSpot(p, room, near, all) {
  let best = null, bd = 1e9; for (const w of walls) if (w.room === room) for (let u = .4; u < w.L; u += .35) { const v0 = Math.max(2, near.y - w.fy), f = fit(p, w, u, v0, all); if (!f || Math.abs(f.v - v0) > .7) continue; const q = w.at(f.u), l = Math.hypot(q.x - near.x, q.z - near.z); if (l < bd - .01) { bd = l; best = { wall: w.id, ...f }; } }
  return best;
}
// Начальная развеска: пустые рамы
export const defaults = () => [
  ['hall-n', 2.05, 2.1, 1.15], ['hall-n', 7.45, 2.1, 1.15], ['hall-w', 6.5, 2.35, .9], ['hall-e', 1.5, 2.35, .9],
  ['gallery-w', 2.15, 2.1, 1.05], ['gallery-w', 4.6, 2.1, 1.25], ['gallery-w', 8, 2.2, 1.5], ['gallery-w', 10.6, 2.1, 1.05],
  ['gallery-n', 3.4, 2.1, 1.2], ['gallery-n', 6.4, 2.1, 1.2], ['gallery-e', 3.4, 2.1, 1.05], ['gallery-e', 6.8, 2.1, 1.05],
  ['library-n', 4.75, 2.42, .95], ['library-w', 7.2, 2.1, 1.05], ['library-w', 11.5, 2.1, 1.05],
  ['oval', 7.6, 2.1, 1.15], ['oval', -7.6, 2.1, 1.15],
  ['big-n', 4, 2.2, 1.5], ['big-n', 7, 2.3, 1.8], ['big-n', 10, 2.2, 1.5], ['big-w', 7, 2.2, 1.6], ['cab-w', 3.25, 2.2, 1.5], ['dining-n', 8, 2.2, 1.4], ['dining-e', 4.9, 2.2, 1.6],
].map(([wall, u, v, w], i) => ({ id: 'p' + i, wall, u: u < 0 ? wallById(wall).L + u : u, v, w, ar: '4:5', frame: 'gold', title: '', sub: '', shift: .5, ph: i % 4, img: false }));
