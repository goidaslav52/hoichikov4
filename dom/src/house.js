// Дом: план, стены, мебель, двор, столкновения
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Builder, rng, tex, XMAS } from './kit.js';
import { museum } from './museum.js';

export const F = .9;          // высота пола над землёй
const H = 4.6;                // высота залов
const UP = 1.1;                // на столько выше стал главный корпус
export const F2 = F + 5.1;    // пол второго этажа
const H2 = 4;                 // высота залов наверху
const TOP = F + 8.2 + UP;     // верх стен снаружи
export const FB = -3.8;       // пол подвала
const HB = 3.6;
const SKYH = 9.1;             // высота залов в два этажа
const TER = F + 5.22;         // пол террас на крышах крыльев
export const ROOMS = {
  hall: { name: 'Парадный холл', x0: -4.75, x1: 4.75, z0: 0, z1: 8, at: [0, 6.6, 0] },
  gallery: { name: 'Галерея', x0: -15, x1: -5.25, z0: -8, z1: 8, at: [-7, 5.4, .95] },
  library: { name: 'Библиотека', x0: 5.25, x1: 15, z0: -8, z1: 8, at: [7.4, 4.6, -.35] },
  oval: { name: 'Овальный кабинет', cx: 0, cz: -6.5, a: 4.7, b: 6, at: [0, -1.5, 0] },
  big: { name: 'Большой зал', x0: -30, x1: -16, z0: -8, z1: 1, at: [-17.3, -4.8, 1.45] },
  cab: { name: 'Зал заседаний', x0: -30, x1: -16, z0: 1.5, z1: 8, at: [-17, 6.6, 1.25] },
  dining: { name: 'Столовая', x0: 16, x1: 30, z0: -1.75, z1: 8, at: [17.2, .3, -1.95] },
  cinema: { name: 'Кинозал', x0: 16, x1: 30, z0: -8, z1: -2.25, at: [17, -5.1, -1.57] },
  stairs: { name: 'Лестница', x0: -15, x1: -6.6, z0: -17, z1: -9, at: [-13.8, -9.6, 0], both: 1 },
  garden: { name: 'Зимний сад', x0: 6.6, x1: 15, z0: -17, z1: -9, at: [13.4, -9.7, .35] },
  ugal: { name: 'Верхняя галерея', x0: -15, x1: -5.25, z0: -8, z1: 8, lv: 1, at: [-7.6, -6.9, 2.75] },
  uhall: { name: 'Верхний холл', x0: -4.75, x1: 4.75, z0: 0, z1: 8, lv: 1, at: [0, 1, 3.14] },
  ubed: { name: 'Спальня', x0: 5.25, x1: 15, z0: -8, z1: 8, lv: 1, at: [6.2, 4, -1.1] },
  uoval: { name: 'Жёлтая гостиная', cx: 0, cz: -6.5, a: 4.7, b: 6, lv: 1, at: [0, -1.5, 0] },
  balcony: { name: 'Балкон', lv: 1, at: [0, 9.6, 3.14] },
  // западный и восточный корпуса, террасы над крыльями, подвал
  ball: { name: 'Бальный зал', x0: -56, x1: -31, z0: -5, z1: 8, at: [-32.4, -2.5, 1.57] },
  book: { name: 'Зал книги', x0: -56, x1: -40, z0: -18, z1: -5.5, at: [-41.2, -7, 1.15] },
  wst: { name: 'Западная лестница', x0: -39.5, x1: -31, z0: -18, z1: -5.5, at: [-35.25, -6.4, 0], both: 1 },
  pool: { name: 'Бассейн', x0: 31, x1: 56, z0: -5, z1: 8, at: [32.3, .7, -1.57] },
  gym: { name: 'Паркур-зал', x0: 40, x1: 56, z0: -18, z1: -5.5, at: [41, -7, -1.1] },
  est: { name: 'Восточная лестница', x0: 31, x1: 39.5, z0: -18, z1: -5.5, at: [35.25, -6.4, 0], both: 1 },
  obs: { name: 'Звёздный зал', x0: -56, x1: -40, z0: -18, z1: -5.5, lv: 1, at: [-41.2, -7, 1.15] },
  game: { name: 'Игровая', x0: 31, x1: 56, z0: -5, z1: 8, lv: 1, at: [35.25, -3.8, -2.4] },
  terw: { name: 'Западная терраса', x0: -30.5, x1: -15.5, z0: -8.5, z1: 8.5, lv: 1, at: [-29.4, -7, -2.2] },
  tere: { name: 'Восточная терраса', x0: 15.5, x1: 30.5, z0: -8.5, z1: 8.5, lv: 1, at: [29.4, -7, 2.2] },
  tun: { name: 'Подземный ход', x0: -30.5, x1: 30.5, z0: -18, z1: -15, lv: -1, at: [-29.6, -16.6, -1.57] },
  safe: { name: 'Сокровищница', x0: -30, x1: -15.75, z0: -14.5, z1: -3, lv: -1, at: [-23, -13.6, 3.14] },
  sit: { name: 'Штаб', x0: -15.25, x1: -.25, z0: -14.5, z1: -3, lv: -1, at: [-7.5, -13.6, 3.14] },
  club: { name: 'Диско-клуб', x0: .25, x1: 15.25, z0: -14.5, z1: -3, lv: -1, at: [8, -13.6, 3.14] },
  mhall: { name: 'Музей Автора', x0: -9, x1: 9, z0: -31, z1: -18.5, lv: -1, at: [0, -19.4, 0] },
  mmod: { name: 'Зал мода', x0: -24.5, x1: -9.5, z0: -31, z1: -18.5, lv: -1, at: [-10.6, -19.9, 1.1] },
  mroad: { name: 'Зал дорог', x0: 9.5, x1: 24.5, z0: -31, z1: -18.5, lv: -1, at: [11.2, -20.3, -.95] },
  mtv: { name: 'Комната мистера Т', x0: -33.5, x1: -25, z0: -31, z1: -18.5, lv: -1, at: [-28.2, -21.2, .9] },
  gar: { name: 'Гараж', x0: 15.75, x1: 30, z0: -14.5, z1: -3, lv: -1, at: [23, -13.6, 3.14] },
};
export const YARD = { name: 'Двор', at: [0, 30, 0] };
// места во дворе для большой карты
export const SPOTS = { gate: { name: 'Ворота', at: [0, 68, 0] }, maze: { name: 'Лабиринт', at: [-40, -26.5, 0] }, pond: { name: 'Пруд', at: [27, -37, -1.2] }, rotunda: { name: 'Беседка', at: [0, -41, 0] } };
const EST = { x0: -72, x1: 72, z0: -72, z1: 74 }; // ограда
const inOval = (x, z) => (x / 4.7) ** 2 + ((z + 6.5) / 6) ** 2 < 1.04 && z < -.3;
// лестницы: марш вверх вдоль западной стены (до xa), площадка за z1, марш вдоль восточной (от xb), верхняя площадка до z0.
// down: посередине между ними марш в подвал
const ST = { id: 'stairs', x0: -15, x1: -6.6, xa: -12.6, xb: -9, zn: -17, zs: -9, z0: -10.6, z1: -15, h: 2.55 };
const SW = { id: 'wst', x0: -39.5, x1: -31, xa: -37.1, xb: -33.4, zn: -18, zs: -5.5, z0: -8.6, z1: -15.6, h: 2.55, down: 1 }, SE = { ...SW, id: 'est', x0: 31, x1: 39.5, xa: 33.4, xb: 37.1 };
const STAIR = { stairs: ST, wst: SW, est: SE }; export const isStairs = id => !!STAIR[id];
export const upperAt = (id, y, z) => +(y > F2 && z > STAIR[id].z0 - .2); // картина на стене лестницы: с какого этажа на неё смотреть
const BASIN = { x0: 36, x1: 52.5, z0: -2.6, z1: 5.6, d: 1.35 }; export const inPool = (x, z, lv) => !lv && x > BASIN.x0 && x < BASIN.x1 && z > BASIN.z0 && z < BASIN.z1;
export function roomAt(x, z, lv = 0) {
  if (lv < 0) return z < -18.25 ? (x < -24.75 ? 'mtv' : x < -9.25 ? 'mmod' : x < 9.25 ? 'mhall' : 'mroad') : x < -30.75 ? 'wst' : x > 30.75 ? 'est' : z < -14.75 ? 'tun' : x < -15.5 ? 'safe' : x < 0 ? 'sit' : x < 15.5 ? 'club' : 'gar';
  { const a = Math.abs(x); if (a >= 30.5 && a < 56.25 && z > -18.25 && z < 8.25) return z < -5.25 ? (a < 39.75 ? (x < 0 ? 'wst' : 'est') : x < 0 ? (lv ? 'obs' : 'book') : 'gym') : x < 0 ? 'ball' : lv ? 'game' : 'pool'; if (lv && a > 15.25 && a < 30.75 && Math.abs(z) < 8.6) return x < 0 ? 'terw' : 'tere'; }
  if (z < -8.3 && z > -17.3) { if (x > -15.3 && x < -6.3) return 'stairs'; if (!lv && x > 6.3 && x < 15.3) return 'garden'; }
  if (inOval(x, z)) return lv ? 'uoval' : 'oval';
  if (lv) return z > 8.3 && z < 11.2 && Math.abs(x) < 5.7 ? 'balcony' : x < -5 ? 'ugal' : x > 5 ? 'ubed' : 'uhall';
  if (Math.abs(x) < 30.5 && Math.abs(z) < 8.3) return x < -15.5 ? (z < 1.25 ? 'big' : 'cab') : x > 15.5 ? (z < -2 ? 'cinema' : 'dining') : x < -5 ? 'gallery' : x > 5 ? 'library' : 'hall';
  return 'yard';
}
export function groundAt(x, z, lv = 0) {
  const q = roomAt(x, z, lv);
  const t = STAIR[q]; if (t) {
    if (z <= t.z1) return lv < 0 ? FB : F + t.h; if (z >= t.z0) return lv > 0 ? F2 : F; const k = (t.z0 - z) / (t.z0 - t.z1);
    if (x < t.xa) return F + t.h * k; if (x > t.xb) return F + t.h * (2 - k); return t.down ? F + (FB - F) * k : F;
  }
  if (lv < 0) return FB; if (q === 'terw' || q === 'tere') return TER; if (q === 'ball' && x < -51.5) return F + .4;
  if (inPool(x, z, lv)) return F - BASIN.d * Math.min(1, (x - BASIN.x0) / 4, (BASIN.x1 - x) / .5 + .4);
  if (q !== 'yard') return lv ? F2 : F;
  if (Math.abs(x) < 6 && z >= 8 && z <= 12.5) return F;
  if (Math.abs(x) < 4 && z > 12.5 && z < 15.3) return F * (1 - (z - 12.5) / 2.8);
  if (Math.hypot(x, z + 48) < 4.1) return .3;
  return 0;
}
// есть ли под ногами второй этаж: за краем террасы и балкона падаем во двор
export const onUpper = (x, z) => { const a = Math.abs(x); return z > 8.3 ? (z <= 11 && a <= 5.5) || (z <= 8.55 && a < 30.75) : a <= 15.4 && z > -8.3 || a >= 15.2 && a <= 30.75 && z >= -8.55 || a > 30.5 && a < 56.25 && z > -18.25 && z < 8.25 || x > -15.3 && x < -6.3 && z > -17.3 || Math.abs(x) < 6 && z > -13; };
// на каком этаже посетитель: меняется только на маршах
export function levelAt(x, z, lv) { const t = STAIR[roomAt(x, z, lv)]; if (!t) return lv; if (z >= t.z0) return lv < 0 ? 0 : lv; return z <= t.z1 ? lv : x > t.xb ? 1 : x < t.xa || !t.down ? 0 : -1; }

// ---------- стены, на которые можно вешать ----------
export const walls = [];
class FlatWall {
  constructor(id, room, A, B, h, fy = F, lv = 0) {
    this.fy = fy; this.lv = lv; this.id = id; this.room = room; this.A = A; this.H = h; const dx = B[0] - A[0], dz = B[1] - A[1];
    this.L = Math.hypot(dx, dz); this.d = [dx / this.L, dz / this.L]; this.n = [-this.d[1], this.d[0]]; this.open = []; this.block = [];
  }
  at(u) { return { x: this.A[0] + this.d[0] * u, z: this.A[1] + this.d[1] * u, nx: this.n[0], nz: this.n[1] }; }
  uOf(x, z) { return (x - this.A[0]) * this.d[0] + (z - this.A[1]) * this.d[1]; }
  hits(o, d) {
    const den = d.x * this.n[0] + d.z * this.n[1]; if (Math.abs(den) < 1e-6) return [];
    const t = ((this.A[0] - o.x) * this.n[0] + (this.A[1] - o.z) * this.n[1]) / den; if (t < 1e-3) return [];
    return [{ t, u: this.uOf(o.x + d.x * t, o.z + d.z * t), front: den < 0 }];
  }
  sag() { return 0; }
}
class OvalWall {
  constructor(id, room, cx, cz, a, b, h, fy = F, lv = 0) {
    Object.assign(this, { id, room, cx, cz, a, b, H: h, fy, lv, open: [], block: [] });
    this.N = 720; this.tab = [0]; let p = this.pt(0);
    for (let i = 1; i <= this.N; i++) { const q = this.pt(i / this.N * 2 * Math.PI); this.tab.push(this.tab[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])); p = q; }
    this.L = this.tab[this.N];
  }
  pt(t) { return [this.cx - this.a * Math.sin(t), this.cz + this.b * Math.cos(t)]; }
  at(u) {
    u = Math.max(0, Math.min(this.L, u)); let lo = 0, hi = this.N; while (hi - lo > 1) { const m = (lo + hi) >> 1; this.tab[m] <= u ? lo = m : hi = m; }
    const k = (u - this.tab[lo]) / (this.tab[hi] - this.tab[lo]); const [x, z] = this.pt((lo + k) / this.N * 2 * Math.PI);
    let nx = -(x - this.cx) / this.a ** 2, nz = -(z - this.cz) / this.b ** 2; const l = Math.hypot(nx, nz); return { x, z, nx: nx / l, nz: nz / l };
  }
  uOf(x, z) { let t = Math.atan2(-(x - this.cx) / this.a, (z - this.cz) / this.b); if (t < 0) t += 2 * Math.PI; const f = t / (2 * Math.PI) * this.N, i = Math.min(this.N - 1, f | 0); return this.tab[i] + (this.tab[i + 1] - this.tab[i]) * (f - i); }
  hits(o, d) {
    const ox = (o.x - this.cx) / this.a, oz = (o.z - this.cz) / this.b, dx = d.x / this.a, dz = d.z / this.b;
    const A = dx * dx + dz * dz, B = ox * dx + oz * dz, C = ox * ox + oz * oz - 1, D = B * B - A * C; if (D < 0 || A < 1e-9) return [];
    return [(-B - Math.sqrt(D)) / A, (-B + Math.sqrt(D)) / A].map((t, i) => ({ t, u: this.uOf(o.x + d.x * t, o.z + d.z * t), front: i === 1 })).filter(h => h.t > 1e-3);
  }
  sag(w, u = 0) { const p = this.at(u); let m = 0; for (let i = -6; i <= 6; i++) { const q = this.at(u + i / 6 * (w / 2 + .03)); m = Math.max(m, (q.x - p.x) * p.nx + (q.z - p.z) * p.nz); } return m + .012; }
}
export const wallById = id => walls.find(w => w.id === id);

// ---------- столкновения ----------
let lvl = 0; // этаж, на котором сейчас строим
const segs = [], circ = [], bx = [], circles = { push: (c, h = Infinity) => circ.push([...c, lvl, h]) }, boxes = { push: (b, h = Infinity) => bx.push([...b, lvl, h]) };
const seg = (x0, z0, x1, z1) => segs.push([x0, z0, x1, z1, lvl]);
// перила: y0 и y1 высота пола под их концами, верх на метр выше. Кромка без перил: h = 0. В прыжке их можно перелететь
const bar = (x0, z0, x1, z1, y0, y1 = y0, h = 1) => segs.push([x0, z0, x1, z1, lvl, y0 + h, y1 + h]);
// h у препятствия: высота, на которой на нём стоят. Кто поднялся выше (feet), тот проходит над ним. Без h не перепрыгнуть
const STEP = .06;
export function topAt(x, z, lv = 0, ext = .3) { // верх мебели под ногами, 0: пол
  let t = 0; for (const [cx, cz, r, L, h] of circ) if (h < Infinity && h > t && (L === lv || (L === 2 && lv >= 0)) && Math.hypot(x - cx, z - cz) < r + ext) t = h;
  for (const [x0, x1, z0, z1, L, h] of bx) if (h < Infinity && h > t && (L === lv || (L === 2 && lv >= 0)) && x > x0 - ext && x < x1 + ext && z > z0 - ext && z < z1 + ext) t = h; return t;
}
export function supAt(x, z, lv, feet, ext = .3) { // то же, но только то, на что ноги уже поднялись
  let t = 0; for (const [cx, cz, r, L, h] of circ) if (h <= feet + STEP && h > t && (L === lv || (L === 2 && lv >= 0)) && Math.hypot(x - cx, z - cz) < r + ext) t = h;
  for (const [x0, x1, z0, z1, L, h] of bx) if (h <= feet + STEP && h > t && (L === lv || (L === 2 && lv >= 0)) && x > x0 - ext && x < x1 + ext && z > z0 - ext && z < z1 + ext) t = h; return t;
}
export const TRAMP = [47.2, -8.6, 1.7, .5]; // батут: x, z, радиус, высота
export const onTramp = (x, z, lv, h) => !lv && Math.abs(h - TRAMP[3]) < .1 && Math.hypot(x - TRAMP[0], z - TRAMP[1]) < TRAMP[2] + .3;
export const capAt = room => ['gym', 'ball', 'terw', 'tere', 'yard'].includes(room) || isStairs(room) ? 6.4 : 1.3; // выше в прыжке не подняться: люстры и косяки
export function collide(p, lv = 0, feet = 0, R = .32) {
  const abs = groundAt(p.x, p.z, lv) + feet;
  for (let it = 0; it < 3; it++) {
    for (const [ax, az, bx, bz, L, ta, tb] of segs) {
      if (L === 2 ? lv < 0 : L !== lv) continue; if (p.x < Math.min(ax, bx) - R || p.x > Math.max(ax, bx) + R || p.z < Math.min(az, bz) - R || p.z > Math.max(az, bz) + R) continue;
      const dx = bx - ax, dz = bz - az; let t = ((p.x - ax) * dx + (p.z - az) * dz) / (dx * dx + dz * dz); t = Math.max(0, Math.min(1, t)); if (ta !== undefined && abs > ta + (tb - ta) * t - STEP) continue;
      const qx = p.x - ax - dx * t, qz = p.z - az - dz * t, l = Math.hypot(qx, qz); if (l < R && l > 1e-6) { p.x += qx / l * (R - l); p.z += qz / l * (R - l); }
    }
    for (const [cx, cz, r, L, h] of circ) { if ((L === 2 ? lv < 0 : L !== lv) || h <= feet + STEP) continue; const dx = p.x - cx, dz = p.z - cz, l = Math.hypot(dx, dz) || 1e-4; if (l < r + R) { p.x = cx + dx / l * (r + R); p.z = cz + dz / l * (r + R); } }
    for (const [x0, x1, z0, z1, L, h] of bx) {
      if ((L === 2 ? lv < 0 : L !== lv) || h <= feet + STEP) continue;
      const a = p.x - (x0 - R), b = (x1 + R) - p.x, c = p.z - (z0 - R), d = (z1 + R) - p.z;
      if (a > 0 && b > 0 && c > 0 && d > 0) { const m = Math.min(a, b, c, d); if (m === a) p.x = x0 - R; else if (m === b) p.x = x1 + R; else if (m === c) p.z = z0 - R; else p.z = z1 + R; }
    }
  }
  p.x = Math.max(EST.x0 + .7, Math.min(EST.x1 - .7, p.x)); p.z = Math.max(EST.z0 + .7, Math.min(EST.z1 - .7, p.z));
}

// камера за спиной: свободна ли точка (стены, мебель, пол, потолок, верх дверного проёма). was: комната на шаг ближе к человеку
function capY(q, x, z, y, lv) {
  if (q === 'yard' || q === 'balcony') return Math.abs(x) < 6.2 && z > 8.4 && z < 12.9 ? (y < F2 - .2 && Math.abs(x) < 5.6 && z < 11.1 ? F2 - .26 : F + 7.15 + UP) : 99;
  if (q === 'terw' || q === 'tere') return 99; const t = STAIR[q];
  if (t) return lv < 0 ? (z <= t.z1 ? F + t.h - .32 : F + SKYH) : !lv && z >= t.z0 ? F2 - .28 : F + SKYH;
  return lv < 0 ? FB + HB : lv ? F2 + H2 : F + (q === 'gym' || q === 'ball' ? SKYH : H);
}
export function clear(x, y, z, lv, was, R = .2) {
  const q = roomAt(x, z, lv), g = groundAt(x, z, lv); if (y < g + R || y > capY(q, x, z, y, lv) - R || (was !== q && y > (lv < 0 ? FB : lv ? F2 : F) + 2.8 && !(was === 'yard' && q === 'balcony'))) return false;
  for (const [ax, az, bx, bz, L, ta, tb] of segs) {
    if (L === 2 ? lv < 0 : L !== lv) continue; if (x < Math.min(ax, bx) - R || x > Math.max(ax, bx) + R || z < Math.min(az, bz) - R || z > Math.max(az, bz) + R) continue;
    const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); if (Math.hypot(x - ax - dx * t, z - az - dz * t) < R && !(y > ta + (tb - ta) * t + .1)) return false;
  }
  for (const [cx, cz, r, L, h] of circ) if ((L === 2 ? lv >= 0 : L === lv) && y < g + h + .1 && Math.hypot(x - cx, z - cz) < r + R) return false;
  for (const [x0, x1, z0, z1, L, h] of bx) if ((L === 2 ? lv >= 0 : L === lv) && y < g + h + .1 && x > x0 - R && x < x1 + R && z > z0 - R && z < z1 + R) return false;
  return true;
}

// места, куда можно сесть: yaw куда смотрит сидящий (null: куда смотрел), h высота сиденья, out точка, куда встаёт
export const seats = [];
const seat = (x, z, yaw, h, out) => { const o = out || [x - Math.sin(yaw || 0) * .85, z - Math.cos(yaw || 0) * .85]; seats.push({ x, z, yaw, h, out: o, lv: lvl }); };
// где стоят лампы: одновременно горят пять ближайших к посетителю
export const LAMPS = [[-48, 1.5, 26, 0, F + 5], [-37, 1.5, 24, 0, F + 5], [-48, -11.7, 11, 0], [-35.25, -12, 16, 2], [35.25, -12, 16, 2], [-48, -11.7, 5, 1], [38, 1.5, 10, 0], [49, 1.5, 10, 0], [44.5, -12, 22, 0, F + 5.5], [52, -12, 18, 0, F + 5.5], [38, 1.5, 9, 1], [49, 1.5, 9, 1],
  [-26, -16.5, 7, -1], [-15.5, -16.5, 7, -1], [-5, -16.5, 7, -1], [5, -16.5, 7, -1], [15.5, -16.5, 7, -1], [26, -16.5, 7, -1], [-23, -9, 14, -1], [-7.5, -8.5, 10, -1], [8, -8.5, 6, -1], [23, -8.5, 12, -1], [-4.5, -24.75, 9, -1], [4.5, -24.75, 9, -1], [-20.8, -24.75, 9, -1], [-13.2, -24.75, 9, -1], [13.6, -24.75, 9, -1], [20.6, -24.75, 9, -1], [-29.25, -24.75, 9, -1], [-35.25, -16.8, 8, -1], [35.25, -16.8, 8, -1],
  [-10.8, -13, 16, 2], [10.8, -13, 9, 0], [-10.1, -3.4, 9, 1], [-10.1, 3.4, 9, 1], [0, 4, 7, 1], [0, -5.4, 7, 1], [10.1, 0, 11, 1], [0, 4, 8], [0, -5.4, 7], [10.1, 0, 13], [-10.1, -3.4, 10], [-10.1, 3.4, 10], [-19.6, -3.5, 8], [-26.4, -3.5, 8], [-23, 4.75, 9], [19.6, 3.1, 8], [26.4, 3.1, 8], [23, -5.1, 4]];
// какие части дома рисовать, стоя в этой комнате: остальных отсюда не видно. ext (фасады) рисуется всегда
const ZONE = { hall: 'low', oval: 'low', gallery: 'low', library: 'low', big: 'w', cab: 'w', dining: 'e', cinema: 'e', stairs: 'st', garden: 'gd', ugal: 'up', uhall: 'up', ubed: 'up', uoval: 'up', ball: 'pw', book: 'pw', wst: 'sw', obs: 'ob', pool: 'pe', gym: 'pe', est: 'se', game: 'gm', terw: 'ter', tere: 'ter', tun: 'dn', safe: 'dn', sit: 'dn', club: 'dn', gar: 'dn', mhall: 'mu', mmod: 'mm', mroad: 'mr', mtv: 'mt' };
const SEES = { yard: 'low w e st gd up front rear pw pe sw se ob gm ter', ball: 'pw sw w front low', book: 'pw sw rear', wst: 'sw pw ob ter dn w front', obs: 'ob sw rear ter', pool: 'pe se e front low', gym: 'pe se rear', est: 'se pe gm ter dn e front', game: 'gm se front', terw: 'ter up sw front rear', tere: 'ter up se front rear', tun: 'dn sw se mu sit', safe: 'dn sw', sit: 'dn sit mu', mhall: 'mu mm mr mt dn', mmod: 'mm mu mt mr', mtv: 'mt mm mu mr', mroad: 'mr mu mm mt', club: 'dn sit mu', gar: 'dn se', balcony: 'up front low', hall: 'low w e front rear', oval: 'low rear gd', gallery: 'low w st front pw', library: 'low e gd front pe', big: 'w low front pw sw', cab: 'w low front pw sw', dining: 'e low front pe se', cinema: 'e low pe', garden: 'gd low rear', stairs: 'st low up rear front', ugal: 'up st front ter rear', uhall: 'up front rear', ubed: 'up front ter', uoval: 'up rear' };
export const zoneOf = room => ZONE[room]; export const seesFrom = room => SEES[room].split(' ');

// ---------- построение ----------
export function buildHouse(scene, M) {
  let Y = F, Q = H; // пол и высота этажа, который сейчас строим
  const Z_ = {}; for (const k of ['ext', 'low', 'w', 'e', 'st', 'gd', 'up', 'front', 'rear', 'pw', 'pe', 'sw', 'se', 'ob', 'gm', 'ter', 'dn', 'mu', 'mm', 'mr', 'mt']) Z_[k] = new Builder(M);
  let B = Z_.low; const west = Z_.w, east = Z_.e, r = rng(21), WTOP = F + 5.2;
  const floor2 = on => { Y = on ? F2 : F; Q = on ? H2 : H; lvl = on ? 1 : 0; };
  const cellar = on => { Y = on ? FB : F; Q = on ? HB : H; lvl = on ? -1 : 0; };

  // поверхность стены с вырезанными проёмами
  function surface(mat, wall, y0, y1, open, off = 0, flip = false, u0 = 0, u1 = wall.L, vBase = y0) {
    const us = new Set([u0, u1]), vs = new Set([y0, y1]);
    if (wall instanceof OvalWall) for (let i = 0; i <= 96; i++) { const u = i / 96 * wall.L; if (u > u0 && u < u1) us.add(u); }
    for (const o of open) { for (const u of [o.u0, o.u1]) if (u > u0 && u < u1) us.add(u); for (const v of [o.v0, o.v1]) if (v > y0 && v < y1) vs.add(v); }
    const U = [...us].sort((a, b) => a - b), V = [...vs].sort((a, b) => a - b);
    for (let i = 0; i + 1 < U.length; i++) for (let j = 0; j + 1 < V.length; j++) {
      const um = (U[i] + U[i + 1]) / 2, vm = (V[j] + V[j + 1]) / 2;
      if (U[i + 1] - U[i] < 1e-5 || open.some(o => um > o.u0 && um < o.u1 && vm > o.v0 && vm < o.v1)) continue;
      const a = wall.at(U[i]), b = wall.at(U[i + 1]), s = flip ? -1 : 1;
      const P = (q, v) => [q.x + q.nx * off, v, q.z + q.nz * off], n = q => [q.nx * s, 0, q.nz * s];
      let p = [P(a, V[j]), P(b, V[j]), P(b, V[j + 1]), P(a, V[j + 1])], uv = [[U[i], V[j] - vBase], [U[i + 1], V[j] - vBase], [U[i + 1], V[j + 1] - vBase], [U[i], V[j + 1] - vBase]], nn = [n(a), n(b), n(b), n(a)];
      if (flip) { p = [p[1], p[0], p[3], p[2]]; uv = [uv[1], uv[0], uv[3], uv[2]]; nn = [nn[1], nn[0], nn[3], nn[2]]; }
      B.quad(mat, p, uv, nn);
    }
  }
  // полоса (карниз, плинтус) вдоль стены
  function strip(mat, wall, v, h, d, gaps = [], base = Y) {
    const cuts = wall instanceof OvalWall ? 72 : 1;
    let parts = [[0, wall.L]];
    for (const g of gaps) parts = parts.flatMap(([a, b]) => g.u1 <= a || g.u0 >= b ? [[a, b]] : [[a, g.u0], [g.u1, b]].filter(q => q[1] - q[0] > .02));
    for (const [a, b] of parts) {
      const n = Math.max(1, Math.round(cuts * (b - a) / wall.L));
      for (let i = 0; i < n; i++) {
        const p = wall.at(a + (b - a) * i / n), q = wall.at(a + (b - a) * (i + 1) / n), l = Math.hypot(q.x - p.x, q.z - p.z);
        const nx = -(q.z - p.z) / l, nz = (q.x - p.x) / l;
        B.box(mat, (p.x + q.x) / 2 + nx * (d / 2 - .01), base + v + h / 2, (p.z + q.z) / 2 + nz * (d / 2 - .01), l + (cuts > 1 ? .02 : 0), h, d, Math.atan2(nx, nz));
      }
    }
  }
  const aoUV = [[0, 1], [1, 1], [1, 0], [0, 0]]; // у пола темнее (v=0 внизу текстуры)
  function finishWall(w, mat, wains = M.trim) {
    surface(mat, w, Y, Y + Q, w.open.map(o => ({ ...o, v0: o.v0 + Y, v1: o.v1 + Y })));
    const doors = w.open.filter(o => o.v0 < .1), low = w.open.filter(o => o.v0 < .95);
    const pad = o => ({ u0: o.u0 - .14, u1: o.u1 + .14 });
    strip(M.trim, w, 0, .2, .05, doors.map(pad)); strip(M.trim, w, .92, .07, .05, low.map(pad)); strip(wains, w, .2, .72, .02, low.map(pad));
    strip(M.trim, w, Q - .24, .24, .14); strip(M.trim, w, Q - .34, .11, .07);
    // тень под карнизом
    const N = w instanceof OvalWall ? 48 : 1;
    for (let i = 0; i < N; i++) {
      const a = w.at(w.L * i / N), b = w.at(w.L * (i + 1) / N), e = .03, y1 = Y + Q - .34, y0 = y1 - .9;
      B.quad(M.ao, [[a.x + a.nx * e, y0, a.z + a.nz * e], [b.x + b.nx * e, y0, b.z + b.nz * e], [b.x + b.nx * e, y1, b.z + b.nz * e], [a.x + a.nx * e, y1, a.z + a.nz * e]], [[0, 1], [1, 1], [1, .15], [0, .15]], [a.nx, 0, a.nz]);
      const f = .85, yy = Y + .012;
      B.quad(M.ao, [[a.x, yy, a.z], [a.x + a.nx * f, yy, a.z + a.nz * f], [b.x + b.nx * f, yy, b.z + b.nz * f], [b.x, yy, b.z]], [[0, 0], [0, 1], [1, 1], [1, 0]], [0, 1, 0]);
    }
  }
  // рама проёма: один ящик на каждую сторону закрывает толщину стены и даёт наличник
  function portal(x, z, ry, w, v0, v1, depth, mat = M.trim) {
    const c = Math.cos(ry), s = Math.sin(ry), at = dx => [x + dx * c, z - dx * s];
    for (const k of [-1, 1]) { const [px, pz] = at(k * (w / 2 + .07)); B.box(mat, px, Y + (v0 + v1) / 2, pz, .14, v1 - v0, depth, ry); }
    B.box(mat, x, Y + v1 + .09, z, w + .28, .18, depth, ry); B.box(mat, x, Y + v1 + .21, z, w + .44, .07, depth + .1, ry);
    if (v0 > .05) B.box(mat, x, Y + v0 - .05, z, w + .36, .1, depth + .12, ry);
  }
  function sash(x, z, ry, w, v0, v1, nx = 2, ny = 4) {
    const c = Math.cos(ry), s = Math.sin(ry);
    B.add(M.glass, new T.PlaneGeometry(w, v1 - v0), x, Y + (v0 + v1) / 2, z, ry);
    for (let i = 0; i <= nx; i++) { const dx = -w / 2 + w * i / nx; B.box(M.trim, x + dx * c, Y + (v0 + v1) / 2, z - dx * s, i % nx ? .035 : .08, v1 - v0, .05, ry); }
    for (let j = 0; j <= ny; j++) B.box(M.trim, x, Y + v0 + (v1 - v0) * j / ny, z, w, j % ny ? .035 : .08, .05, ry);
  }
  function curtains(x, z, ry, w, v1, mat, side = 1) {
    const c = Math.cos(ry), s = Math.sin(ry);
    for (const k of [-1, 1]) {
      const g = new T.PlaneGeometry(.42, v1 + .15, 14, 5), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const px = p.getX(i), t = p.getY(i) / (v1 + .15) + .5, pinch = 1 - .45 * Math.exp(-(((t - .38) / .16) ** 2)); p.setZ(i, Math.sin(px * 44) * .035); p.setX(i, k * .21 + (px - k * .21) * pinch); }
      g.computeVertexNormals(); const dx = k * (w / 2 + .1); B.add(mat, g, x + dx * c, Y + (v1 + .15) / 2 + .02, z - dx * s, ry);
    }
    B.box(mat, x, Y + v1 + .14, z, w + .8, .34, .16, ry); B.box(M.gold, x, Y + v1 + .33, z, w + .86, .05, .2, ry);
  }
  function fakeWindow(x, y, z, ry, w, h, ped = true) {
    const c = Math.cos(ry), s = Math.sin(ry), at = (dx, dn) => [x + dx * c + dn * s, z - dx * s + dn * c];
    const b = (m, dx, dy, dn, bw, bh, bd) => { const [px, pz] = at(dx, dn); B.box(m, px, y + dy, pz, bw, bh, bd, ry); };
    b(M.fake, 0, h / 2, 0, w, h, .06); for (const k of [-1, 0, 1]) b(M.trim, k * w / 2, h / 2, .03, k ? .12 : .04, h, .1); for (let j = 0; j <= 4; j++) b(M.trim, 0, h * j / 4, .03, w, j % 4 ? .04 : .12, .1);
    b(M.trim, 0, -.1, .08, w + .4, .12, .26); if (ped) { b(M.trim, 0, h + .16, .06, w + .4, .16, .22); b(M.trim, 0, h + .27, .1, w + .6, .07, .34); }
  }

  const sill = (x0, x1, z0, z1, y, low = 0) => { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; B.slab(M.stone, cx, y - .3, cz, w, .3, d); B.slab(M.stone, cx, y - .34 - low, cz, w + .5, .33, d + .5); };
  // ---- комнаты ----
  const DOOR = { v0: 0, v1: 3 }, WIN = { v0: .8, v1: 3.5 };
  function rect(id, wins) {
    const q = ROOMS[id], s = {
      n: new FlatWall(id + '-n', id, [q.x0, q.z0], [q.x1, q.z0], Q, Y, q.both ? 2 : lvl), s: new FlatWall(id + '-s', id, [q.x1, q.z1], [q.x0, q.z1], Q, Y, q.both ? 2 : lvl),
      w: new FlatWall(id + '-w', id, [q.x0, q.z1], [q.x0, q.z0], Q, Y, q.both ? 2 : lvl), e: new FlatWall(id + '-e', id, [q.x1, q.z0], [q.x1, q.z1], Q, Y, q.both ? 2 : lvl) };
    for (const [side, c, w, k] of wins) { const W = s[side], u = 'ns'.includes(side) ? W.uOf(c, W.A[1]) : W.uOf(W.A[0], c); W.open.push({ u0: u - w / 2, u1: u + w / 2, ...k }); }
    walls.push(...Object.values(s)); return s;
  }
  const hall = rect('hall', [['s', 0, 2, { v0: 0, v1: 3.1 }], ['s', -3.3, 1.1, WIN], ['s', 3.3, 1.1, WIN], ['w', 4, 1.9, DOOR], ['e', 4, 1.9, DOOR], ['n', 0, 1.9, DOOR]]);
  const gal = rect('gallery', [['s', -12.3, 1.4, WIN], ['s', -7.9, 1.4, WIN], ['e', 4, 1.9, DOOR], ['w', -4.8, 1.9, DOOR], ['n', -13.85, 1.5, DOOR]]);
  const lib = rect('library', [['s', 12.3, 1.4, WIN], ['s', 7.9, 1.4, WIN], ['w', 4, 1.9, DOOR], ['e', .05, 1.9, DOOR], ['n', 13.4, 1.5, DOOR]]);
  const O = ROOMS.oval, oval = new OvalWall('oval', 'oval', O.cx, O.cz, O.a, O.b, Q); walls.push(oval);
  const mid = oval.L / 2, OW = { v0: .35, v1: 3.6 };
  oval.open.push({ u0: 0, u1: .96, ...DOOR }, { u0: oval.L - .96, u1: oval.L, ...DOOR });
  const ovalWins = [mid - 2.35, mid, mid + 2.35]; for (const u of ovalWins) oval.open.push({ u0: u - .62, u1: u + .62, ...OW });

  const big = rect('big', [['w', -2.5, 1.9, DOOR], ['e', -4.8, 1.9, DOOR], ['s', -23, 1.9, DOOR]]), cab = rect('cab', [['n', -23, 1.9, DOOR], ...[-19, -23, -27].map(x => ['s', x, 1.4, WIN])]);
  const din = rect('dining', [['e', .7, 1.9, DOOR], ['w', .05, 1.9, DOOR], ['n', 18.6, 1.9, DOOR], ...[19, 23, 27].map(x => ['s', x, 1.4, WIN])]), cin = rect('cinema', [['s', 18.6, 1.9, DOOR]]);
  B = west; for (const w of Object.values(big)) finishWall(w, M.wallBig); for (const w of Object.values(cab)) finishWall(w, M.wallCab, M.wood);
  B = east; for (const w of Object.values(din)) finishWall(w, M.wallDining); for (const w of Object.values(cin)) finishWall(w, M.wallCinema, M.wood);
  B = Z_.low;
  for (const w of Object.values(hall)) finishWall(w, M.wallHall);
  for (const w of Object.values(gal)) finishWall(w, M.wallGallery);
  for (const w of Object.values(lib)) finishWall(w, M.wallLibrary, M.wood);
  finishWall(oval, M.wallOval);
  // лестница, зимний сад и второй этаж
  B = Z_.st; Q = 9.1; const st = rect('stairs', [['s', -13.85, 1.5, DOOR], ['s', -7.7, 1.5, { v0: 5.1, v1: 8.1 }], ['n', -10.8, 2.2, { v0: 3.7, v1: 7.9 }]]); for (const w of Object.values(st)) finishWall(w, M.wallHall); Q = H;
  B = Z_.gd; const GW = { v0: .5, v1: 4 }, gd = rect('garden', [['s', 13.4, 1.5, DOOR], ...[8.3, 10.8, 13.3].map(x => ['n', x, 1.8, GW]), ...[-11.2, -14.7].flatMap(z => [['e', z, 2, GW], ['w', z, 2, GW]])]); for (const w of Object.values(gd)) finishWall(w, M.wallGarden);
  floor2(true); B = Z_.up; const W2 = { v0: .8, v1: 3 };
  const uh = rect('uhall', [['s', 0, 1.6, DOOR], ['s', -3.3, 1.1, W2], ['s', 3.3, 1.1, W2], ['w', 4, 1.9, DOOR], ['e', 4, 1.9, DOOR], ['n', 0, 1.9, DOOR]]), ug = rect('ugal', [['w', -6, 1.5, DOOR], ['s', -12.3, 1.3, W2], ['s', -7.9, 1.3, W2], ['e', 4, 1.9, DOOR], ['n', -7.7, 1.5, DOOR]]), bed = rect('ubed', [['e', 2, 1.5, DOOR], ['s', 12.3, 1.3, W2], ['s', 7.9, 1.3, W2], ['w', 4, 1.9, DOOR]]);
  const uoval = new OvalWall('uoval', 'uoval', O.cx, O.cz, O.a, O.b, Q, Y, 1); walls.push(uoval); uoval.open.push({ u0: 0, u1: .96, ...DOOR }, { u0: oval.L - .96, u1: oval.L, ...DOOR }); for (const u of ovalWins) uoval.open.push({ u0: u - .62, u1: u + .62, v0: .5, v1: 3 });
  for (const w of Object.values(uh)) finishWall(w, M.wallHall); for (const w of Object.values(ug)) finishWall(w, M.wallUp); for (const w of Object.values(bed)) finishWall(w, M.wallBed); finishWall(uoval, M.wallYellow);
  floor2(false);
  // ---- западный и восточный корпуса, подвал: стены ----
  const TALL = { v0: .8, v1: 7.4 }, UD = { v0: 5.1, v1: 8.1 }, LAND = { v0: 3.7, v1: 7.9 }, HIGH = { v0: 3.6, v1: 7.4 }, VIT = { v0: .5, v1: 4 };
  const WX = [-53, -48.5, -44, -39.5, -35], EX = WX.map(x => -x), W3 = (side, cs, w, k) => cs.map(c => [side, c, w, k]);
  Q = SKYH;
  const ball = rect('ball', [['e', -2.5, 1.9, DOOR], ['n', -35.25, 1.9, DOOR], ['n', -46.5, 1.9, DOOR], ...W3('s', WX, 1.7, TALL), ...W3('w', [-2, 5], 1.7, TALL)]);
  const gym = rect('gym', [['w', -7, 1.6, DOOR], ['s', 53, 1.9, DOOR], ...W3('n', [44, 52], 1.7, HIGH), ...W3('e', [-14.5, -9.5], 1.7, HIGH)]);
  const wst = rect('wst', [['s', -35.25, 1.9, DOOR], ['w', -7, 1.6, DOOR], ['w', -7, 1.6, UD], ['e', -7, 1.6, UD], ['n', -35.25, 2.2, LAND]]), est = rect('est', [['s', 35.25, 1.9, DOOR], ['e', -7, 1.6, DOOR], ['s', 35.25, 1.9, UD], ['w', -7, 1.6, UD], ['n', 35.25, 2.2, LAND]]);
  Q = H;
  const book = rect('book', [['e', -7, 1.6, DOOR], ['s', -46.5, 1.9, DOOR], ...W3('n', [-52, -44], 1.4, WIN), ...W3('w', [-14.5, -9.5], 1.4, WIN)]);
  const pool = rect('pool', [['w', .7, 1.9, DOOR], ['n', 35.25, 1.9, DOOR], ['n', 53, 1.9, DOOR], ...W3('s', EX, 2.2, VIT), ...W3('e', [-2, 5], 2.2, VIT)]);
  floor2(true);
  const obs = rect('obs', [['e', -7, 1.6, DOOR]]), game = rect('game', [['n', 35.25, 1.9, DOOR], ...W3('s', EX, 1.4, W2), ...W3('e', [-2, 5], 1.4, W2)]);
  cellar(true); const ROOMSD = { safe: -23, sit: -7.5, club: 8, gar: 23 };
  const tun = rect('tun', [['w', -16.8, 1.9, DOOR], ['e', -16.8, 1.9, DOOR], ...W3('s', Object.values(ROOMSD), 1.9, DOOR), ['n', 0, 1.9, DOOR]]), safe = rect('safe', [['n', -23, 1.9, DOOR]]), mhall = rect('mhall', [['s', 0, 1.9, DOOR], ['w', -19.9, 1.9, DOOR], ['e', -19.9, 1.9, DOOR]]), mmod = rect('mmod', [['e', -19.9, 1.9, DOOR], ['w', -20, 1.9, DOOR]]), mroad = rect('mroad', [['w', -19.9, 1.9, DOOR]]), mtv = rect('mtv', [['e', -20, 1.9, DOOR]]), sit = rect('sit', [['n', -7.5, 1.9, DOOR], ['e', -9, 1.9, DOOR]]), club = rect('club', [['n', 8, 1.9, DOOR], ['w', -9, 1.9, DOOR], ['e', -9, 1.9, DOOR]]), gar = rect('gar', [['n', 23, 1.9, DOOR], ['w', -9, 1.9, DOOR]]);
  const fin = (o, z, mat, w) => { B = z; for (const W of Object.values(o)) finishWall(W, mat, w); };
  fin(tun, Z_.dn, M.wallTun); fin(safe, Z_.dn, M.wallSafe, M.wood); fin(sit, Z_.dn, M.wallSit, M.wood); fin(club, Z_.dn, M.wallClub, M.dark); fin(gar, Z_.dn, M.concrete); fin(mhall, Z_.mu, M.wallHall); fin(mmod, Z_.mm, M.wallSit, M.wood); fin(mroad, Z_.mr, M.wallGarden, M.wood); fin(mtv, Z_.mt, M.wallClub, M.dark); cellar(false);
  Q = SKYH; fin(ball, Z_.pw, M.wallBall); fin(gym, Z_.pe, M.wallGym, M.wood); fin(wst, Z_.sw, M.wallHall); fin(est, Z_.se, M.wallHall); Q = H; fin(book, Z_.pw, M.wallBook, M.wood); fin(pool, Z_.pe, M.wallPool); floor2(true); fin(obs, Z_.ob, M.wallNight, M.navy); fin(game, Z_.gm, M.wallGame, M.wood);
  floor2(false); B = Z_.low;
  for (const w of walls) { // место, занятое портьерами и наличниками
    for (const o of w.open) w.block.push({ u0: o.u0 - (o.v0 > .1 && w.room !== 'hall' ? .5 : .3), u1: o.u1 + (o.v0 > .1 && w.room !== 'hall' ? .5 : .3), v0: o.v0 - .2, v1: o.v1 + .45 });
    // столкновения: стена с просветами только для дверей
    for (lvl of w.lv === 2 ? [0, 1] : [w.lv]) { const n = w instanceof OvalWall ? 48 : 1, dd = w.open.filter(o => w.lv === 2 && lvl ? o.v0 === 5.1 : o.v0 < .1); let cuts = [0, w.L, ...dd.flatMap(o => [o.u0, o.u1])]; for (let i = 1; i < n; i++) cuts.push(w.L * i / n);
    cuts = cuts.sort((a, b) => a - b); for (let i = 0; i + 1 < cuts.length; i++) { const m = (cuts[i] + cuts[i + 1]) / 2; if (cuts[i + 1] - cuts[i] < .001 || dd.some(o => m > o.u0 && m < o.u1)) continue; const a = w.at(cuts[i]), b = w.at(cuts[i + 1]); seg(a.x, a.z, b.x, b.z); } }
  }
  lvl = 0;
  // проёмы
  portal(0, 8.25, 0, 2, 0, 3.1, .6); portal(-5, 4, Math.PI / 2, 1.9, 0, 3, .6); portal(5, 4, Math.PI / 2, 1.9, 0, 3, .6); portal(0, -.31, 0, 1.9, 0, 3, .82);
  portal(-15.5, -4.8, Math.PI / 2, 1.9, 0, 3, 1.1); portal(15.5, .05, Math.PI / 2, 1.9, 0, 3, 1.1); portal(-23, 1.25, 0, 1.9, 0, 3, .6); portal(18.6, -2, 0, 1.9, 0, 3, .6);
  portal(-13.85, -8.5, 0, 1.5, 0, 3, 1.1); portal(13.4, -8.5, 0, 1.5, 0, 3, 1.1); for (const [x, L] of [[-13.85, 0], [13.4, 0], [-7.7, 1]]) for (const k of [-.75, .75]) { lvl = L; seg(x + k, -8, x + k, -9); } lvl = 0;
  for (const k of [-1, 1]) { seg(k, 8, k, 8.5); seg(k * 5.25, 3.05, k * 4.75, 3.05); seg(k * 5.25, 4.95, k * 4.75, 4.95); seg(k * .95, 0, k * .95, -.65); seg(-15, -4.8 + k * .95, -16, -4.8 + k * .95); seg(15, .05 + k * .95, 16, .05 + k * .95); seg(-23 + k * .95, 1, -23 + k * .95, 1.5); seg(18.6 + k * .95, -1.75, 18.6 + k * .95, -2.25); }
  for (const [x0, x1, z0, z1] of [[-1, 1, 8, 8.5], [-5.25, -4.75, 3.05, 4.95], [4.75, 5.25, 3.05, 4.95], [-.95, .95, -.66, 0], [-16, -15, -5.75, -3.85], [15, 16, -.9, 1], [-23.95, -22.05, 1, 1.5], [17.65, 19.55, -2.25, -1.75], [-14.6, -13.1, -9, -8], [12.65, 14.15, -9, -8]]) sill(x0, x1, z0, z1, Y);
  for (const [x, w] of [[-3.3, 1.1], [3.3, 1.1], [-12.3, 1.4], [-7.9, 1.4], [12.3, 1.4], [7.9, 1.4], ...[-27, -23, -19, 19, 23, 27].map(x => [x, 1.4])]) {
    portal(x, 8.25, 0, w, WIN.v0, WIN.v1, .58); sash(x, 8.3, 0, w, WIN.v0, WIN.v1);
    if (Math.abs(x) > 5) curtains(x, 7.86, 0, w, WIN.v1, x < -15 ? M.curtainRed : x < 0 || x > 15 ? M.curtain : M.curtainRed);
  }
  for (const u of ovalWins) { const p = oval.at(u), ry = Math.atan2(p.nx, p.nz); portal(p.x - p.nx * .22, p.z - p.nz * .22, ry, 1.24, OW.v0, OW.v1, .56); sash(p.x - p.nx * .24, p.z - p.nz * .24, ry, 1.24, OW.v0, OW.v1); curtains(p.x + p.nx * .16, p.z + p.nz * .16, ry, 1.24, OW.v1, M.curtain); }
  { // проёмы второго этажа, лестницы и сада
    B = Z_.up; floor2(true); portal(0, 8.25, 0, 1.6, 0, 3, .6); portal(-5, 4, Math.PI / 2, 1.9, 0, 3, .6); portal(5, 4, Math.PI / 2, 1.9, 0, 3, .6); portal(0, -.31, 0, 1.9, 0, 3, .82); portal(-7.7, -8.5, 0, 1.5, 0, 3, 1.1);
    for (const [x0, x1, z0, z1] of [[-.8, .8, 8, 8.5], [-5.25, -4.75, 3.05, 4.95], [4.75, 5.25, 3.05, 4.95], [-.95, .95, -.66, 0], [-8.45, -6.95, -9, -8]]) sill(x0, x1, z0, z1, Y);
    for (const k of [-1, 1]) { seg(k * .8, 8, k * .8, 8.5); seg(k * 5.25, 3.05, k * 4.75, 3.05); seg(k * 5.25, 4.95, k * 4.75, 4.95); seg(k * .95, 0, k * .95, -.65); }
    for (const [x, w] of [[-3.3, 1.1], [3.3, 1.1], [-12.3, 1.3], [-7.9, 1.3], [12.3, 1.3], [7.9, 1.3]]) { portal(x, 8.25, 0, w, .8, 3, .58); sash(x, 8.3, 0, w, .8, 3, 2, 3); if (Math.abs(x) > 5) curtains(x, 7.86, 0, w, 3, x < 0 ? M.curtain : M.curtainBlue); }
    for (const u of ovalWins) { const p = uoval.at(u), ry = Math.atan2(p.nx, p.nz); portal(p.x - p.nx * .22, p.z - p.nz * .22, ry, 1.24, .5, 3, .56); sash(p.x - p.nx * .24, p.z - p.nz * .24, ry, 1.24, .5, 3, 2, 3); curtains(p.x + p.nx * .16, p.z + p.nz * .16, ry, 1.24, 3, M.curtain); }
    floor2(false); B = Z_.st; portal(-10.8, -17.25, 0, 2.2, 3.7, 7.9, .58); sash(-10.8, -17.3, 0, 2.2, 3.7, 7.9, 3, 5);
    B = Z_.gd; for (const x of [8.3, 10.8, 13.3]) { portal(x, -17.25, 0, 1.8, .5, 4, .58); sash(x, -17.3, 0, 1.8, .5, 4, 2, 4); } for (const z of [-11.2, -14.7]) for (const x of [6.35, 15.25]) { portal(x, z, Math.PI / 2, 2, .5, 4, .58); sash(x, z, Math.PI / 2, 2, .5, 4, 2, 4); } B = Z_.low;
  }
  { // проёмы корпусов и подвала. door: середина толщины стены, ось (x: стена вдоль x, z: вдоль z), ширина, толщина, этаж
    const door = (z_, x, z, axis, w, t, lv = 0, y = Y) => {
      B = z_; const y0 = Y; Y = y; lvl = lv; const k = axis === 'x'; portal(x, z, k ? 0 : Math.PI / 2, w, y === F2 + .06 ? -.065 : 0, 3, t + .1); const low = y === F2 + .06 ? .06 : 0; k ? sill(x - w / 2, x + w / 2, z - t / 2, z + t / 2, Y, low) : sill(x - t / 2, x + t / 2, z - w / 2, z + w / 2, Y, low);
      for (const q of [-w / 2, w / 2]) k ? seg(x + q, z - t / 2, x + q, z + t / 2) : seg(x - t / 2, z + q, x + t / 2, z + q); Y = y0; lvl = 0; };
    door(Z_.pw, -30.5, -2.5, 'z', 1.9, 1); door(Z_.pe, 30.5, .7, 'z', 1.9, 1); door(Z_.sw, -35.25, -5.25, 'x', 1.9, .5); door(Z_.se, 35.25, -5.25, 'x', 1.9, .5); door(Z_.sw, -39.75, -7, 'z', 1.6, .5); door(Z_.se, 39.75, -7, 'z', 1.6, .5); door(Z_.pw, -46.5, -5.25, 'x', 1.9, .5); door(Z_.pe, 53, -5.25, 'x', 1.9, .5);
    door(Z_.sw, -39.75, -7, 'z', 1.6, .5, 1, F2); door(Z_.se, 35.25, -5.25, 'x', 1.9, .5, 1, F2); door(Z_.sw, -30.75, -7, 'z', 1.6, .5, 1, F2 + .06); door(Z_.se, 30.75, -7, 'z', 1.6, .5, 1, F2 + .06); door(Z_.up, -15.25, -6, 'z', 1.5, .5, 1, F2 + .06); door(Z_.up, 15.25, 2, 'z', 1.5, .5, 1, F2 + .06);
    for (const x of Object.values(ROOMSD)) door(Z_.dn, x, -14.75, 'x', 1.9, .5, -1, FB); door(Z_.dn, -30.75, -16.8, 'z', 1.9, .5, -1, FB); door(Z_.dn, 30.75, -16.8, 'z', 1.9, .5, -1, FB); door(Z_.dn, 0, -9, 'z', 1.9, .5, -1, FB); door(Z_.mu, 0, -18.25, 'x', 1.9, .5, -1, FB); door(Z_.mu, -9.25, -19.9, 'z', 1.9, .5, -1, FB); door(Z_.mu, 9.25, -19.9, 'z', 1.9, .5, -1, FB); door(Z_.mm, -24.75, -20, 'z', 1.9, .5, -1, FB); door(Z_.dn, 15.5, -9, 'z', 1.9, .5, -1, FB);
    // окна: сторона корпуса, место, ширина, от и до, шторы
    const win = (z_, side, c, w, k, nx, ny, cur, y = F) => { B = z_; const y0 = Y; Y = y; const W = side === 's' || side === 'n', a = side === 's' ? 8.25 : side === 'n' ? -18.25 : side === 'w' ? -56.25 : 56.25, o = side === 's' || side === 'e' ? .05 : -.05, ry = W ? 0 : Math.PI / 2;
      W ? portal(c, a, ry, w, k.v0, k.v1, .58) : portal(a, c, ry, w, k.v0, k.v1, .58); W ? sash(c, a + o, ry, w, k.v0, k.v1, nx, ny) : sash(a + o, c, ry, w, k.v0, k.v1, nx, ny); if (cur) W ? curtains(c, a - Math.sign(o) * .39, ry, w, k.v1, cur) : curtains(a - Math.sign(o) * .39, c, ry, w, k.v1, cur); Y = y0; };
    for (const x of WX) win(Z_.pw, 's', x, 1.7, TALL, 2, 7, M.curtainRed); for (const z of [-2, 5]) win(Z_.pw, 'w', z, 1.7, TALL, 2, 7, M.curtainRed); for (const x of [-52, -44]) win(Z_.pw, 'n', x, 1.4, WIN, 2, 4, M.curtain); for (const z of [-14.5, -9.5]) win(Z_.pw, 'w', z, 1.4, WIN, 2, 4, M.curtain);
    for (const x of EX) { win(Z_.pe, 's', x, 2.2, VIT, 3, 3); win(Z_.gm, 's', x, 1.4, W2, 2, 3, M.curtainBlue, F2); } for (const z of [-2, 5]) { win(Z_.pe, 'e', z, 2.2, VIT, 3, 3); win(Z_.gm, 'e', z, 1.4, W2, 2, 3, M.curtainBlue, F2); }
    for (const x of [44, 52]) win(Z_.pe, 'n', x, 1.7, HIGH, 2, 4); for (const z of [-14.5, -9.5]) win(Z_.pe, 'e', z, 1.7, HIGH, 2, 4); win(Z_.sw, 'n', -35.25, 2.2, LAND, 3, 5); win(Z_.se, 'n', 35.25, 2.2, LAND, 3, 5);
    // полы и потолки
    const fl = (z_, id, mat, y, h, top = M.ceil) => { const q = ROOMS[id]; B = z_; if (mat) B.floor(mat, q.x0, q.x1, q.z0, q.z1, y); if (h) B.floor(top, q.x0, q.x1, q.z0, q.z1, y + h, false); };
    fl(Z_.pw, 'ball', M.parquet, F, SKYH); fl(Z_.pw, 'book', M.parquet, F, H); fl(Z_.pe, 'gym', M.parquet, F, SKYH); fl(Z_.pe, 'pool', null, F, H); fl(Z_.ob, 'obs', M.carpetDark, F2, H2, M.stars); fl(Z_.gm, 'game', M.parquet, F2, H2); fl(Z_.sw, 'wst', null, F, SKYH); fl(Z_.se, 'est', null, F, SKYH);
    fl(Z_.dn, 'tun', M.marble, FB, HB); fl(Z_.dn, 'safe', M.stone, FB, HB); fl(Z_.dn, 'sit', M.carpetDark, FB, HB); fl(Z_.dn, 'club', M.dark, FB, HB, M.dark); fl(Z_.dn, 'gar', M.concrete, FB, HB, M.concrete); fl(Z_.mu, 'mhall', M.parquet, FB, HB); fl(Z_.mm, 'mmod', M.carpetDark, FB, HB); fl(Z_.mr, 'mroad', M.stone, FB, HB); fl(Z_.mt, 'mtv', M.dark, FB, HB, M.dark);
    { const q = ROOMS.pool, b = BASIN; B = Z_.pe; for (const [x0, x1, z0, z1] of [[q.x0, b.x0, q.z0, q.z1], [b.x1, q.x1, q.z0, q.z1], [b.x0, b.x1, q.z0, b.z0], [b.x0, b.x1, b.z1, q.z1]]) B.floor(M.tile, x0, x1, z0, z1, F);
      const d = F - b.d, xs = b.x0 + 4; B.quad(M.azure, [[b.x0, F, b.z1], [xs, d, b.z1], [xs, d, b.z0], [b.x0, F, b.z0]], [[0, 0], [4, 0], [4, 8], [0, 8]]); B.floor(M.azure, xs, b.x1, b.z0, b.z1, d);
      for (const [A, C] of [[[b.x0, b.z0], [b.x1, b.z0]], [[b.x1, b.z0], [b.x1, b.z1]], [[b.x1, b.z1], [b.x0, b.z1]]]) surface(M.azure, new FlatWall('x', 'x', A, C, 1), d, F, []);
      for (const z of [b.z0 - .15, b.z1 + .15]) B.slab(M.trim, (b.x0 + b.x1) / 2, F, z, b.x1 - b.x0 + .6, .03, .3); B.slab(M.trim, b.x1 + .15, F, 1.5, .3, .03, b.z1 - b.z0); for (const z of [-.5, 1.5, 3.5]) B.floor(M.navy, xs, b.x1, z - .1, z + .1, d + .01); B.floor(M.pool, b.x0 + .3, b.x1, b.z0, b.z1, F - .12); }
  }
  B = Z_.low; // дальше снова прежний первый этаж
  // лестницы корпусов: два марша вверх, между ними марш в подвал
  function stairwell(t, z_, side) {
    B = z_; const n = 15, dz = (t.z0 - t.z1) / n, dh = t.h / n, w = t.xa - t.x0, xw = t.x0 + w / 2, xe = t.x1 - w / 2, cx = (t.x0 + t.x1) / 2, m = t.xb - t.xa;
    for (let i = 0; i < n; i++) { const z = t.z0 - dz * (i + .5), h1 = dh * (i + 1), h2 = t.h + dh * (n - i), dd = dz + .001; B.slab(M.trim, xw, F, z, w, h1, dd); B.slab(M.red, xw, F + h1, z, 1.5, .012, dd); B.slab(M.trim, xe, F, z, w, h2, dd); B.slab(M.red, xe, F + h2, z, 1.5, .012, dd); }
    const N = 26, ez = (t.z0 - t.z1) / N, eh = (F - FB) / N; for (let i = 0; i < N; i++) { const z = t.z0 - ez * (i + .5), y = F - eh * (i + 1); B.slab(M.stone, cx, y - .3, z, m, .3, ez + .001); B.slab(M.red, cx, y, z, 1.7, .012, ez + .001); }
    B.slab(M.stone, cx, F - .5, t.z0 + .06, m, .494, .12); B.floor(M.marble, t.x0, t.x1, t.z0, t.zs, F); B.box(M.trim, cx, F + t.h - .16, (t.zn + t.z1) / 2, t.x1 - t.x0, .3, t.z1 - t.zn); B.floor(M.stone, t.x0, t.x1, t.zn, t.z1, F + t.h); B.box(M.trim, cx, F2 - .13, (t.z0 + t.zs) / 2, t.x1 - t.x0, .24, t.zs - t.z0); B.floor(M.stone, t.x0, t.x1, t.z0, t.zs, F2);
    // подвальная часть: пол и стены до уровня первого этажа
    B.floor(M.marble, t.x0, t.x1, t.zn, t.z1, FB); const P = (A, C, op = []) => surface(M.wallTun, new FlatWall('x', 'x', A, C, 1), FB, F, op), D = [{ u0: 0, u1: 0, v0: FB, v1: FB + 3 }];
    const du = (z, z0) => { D[0].u0 = Math.abs(z - z0) - .95; D[0].u1 = D[0].u0 + 1.9; return D; };
    P([t.x0, t.zn], [t.x1, t.zn]); P([t.x0, t.z1], [t.x0, t.zn], side > 0 ? du(-16.8, t.z1) : []); P([t.x1, t.zn], [t.x1, t.z1], side < 0 ? du(-16.8, t.zn) : []); P([t.xa, t.z1], [t.x0, t.z1]); P([t.x1, t.z1], [t.xb, t.z1]); P([t.xa, t.z0], [t.xa, t.z1]); P([t.xb, t.z1], [t.xb, t.z0]);
    const h = F + t.h; rail([t.xa, F, t.z0], [t.xa, h, t.z1]); rail([t.xa, h, t.z1], [t.xb, h, t.z1]); rail([t.xb, h, t.z1], [t.xb, F2, t.z0]); rail([t.xb, F2, t.z0], [t.x0, F2, t.z0]);
    lvl = 2; bar(t.xa, t.z0, t.xa, t.z1, F, h); bar(t.xb, t.z0, t.xb, t.z1, F2, h); bar(t.xa, t.z1, t.xb, t.z1, h); lvl = 0; seg(t.xb, t.z0, t.x1, t.z0); lvl = 1; bar(t.x0, t.z0, t.xb, t.z0, F2);
    lvl = -1; seg(t.xa, t.z0, t.xa, t.z1); seg(t.xb, t.z0, t.xb, t.z1); seg(t.x0, t.z1, t.xa, t.z1); seg(t.xb, t.z1, t.x1, t.z1); seg(t.x0, t.zn, t.x1, t.zn); for (const x of [t.x0, t.x1]) if ((x === t.x0) === (side > 0)) { seg(x, t.zn, x, -17.75); seg(x, -15.85, x, t.z1); } else seg(x, t.zn, x, t.z1); lvl = 0;
    const W = side < 0 ? wst : est, no = (w, a, b, v0, v1) => { const p = w === W.n || w === W.s ? [w.uOf(a, w.A[1]), w.uOf(b, w.A[1])] : [w.uOf(w.A[0], a), w.uOf(w.A[0], b)]; w.block.push({ u0: Math.min(...p), u1: Math.max(...p), v0, v1 }); };
    no(W.n, t.x0, t.x1, 0, t.h + .06); for (let i = 0; i < n; i++) { const z = t.z0 - dz * i; no(W.w, z, z - dz, 0, dh * (i + 1) + .06); no(W.e, z, z - dz, 0, t.h + dh * (n - i) + .06); } for (const w of [W.w, W.e]) { no(w, t.zn, t.z1, 0, t.h + .06); no(w, t.z0, t.zs, 4.8, 5.2); } no(W.s, t.x0, t.x1, 4.8, 5.2);
  }
  // створки входной двери
  for (const k of [-1, 1]) { B.slab(M.wood, k * 1.02, Y, 7.45, .07, 3.05, .95); B.ball(M.gold, k * .95, Y + 1.1, 7.1, .05, 8); }

  // полы и потолки
  const R = ROOMS;
  B.floor(M.marble, R.hall.x0, R.hall.x1, 0, 8, Y); B.floor(M.parquet, R.gallery.x0, R.gallery.x1, -8, 8, Y); B.floor(M.parquet, R.library.x0, R.library.x1, -8, 8, Y);
  B = west; for (const id of ['big', 'cab']) B.floor(M.parquet, R[id].x0, R[id].x1, R[id].z0, R[id].z1, Y); B = east; B.floor(M.parquet, 16, 30, -1.75, 8, Y); B.floor(M.carpetDark, 16, 30, -8, -2.25, Y);
  for (const id of ['big', 'cab', 'dining', 'cinema']) { B = id === 'big' || id === 'cab' ? west : east; B.floor(M.ceil, R[id].x0, R[id].x1, R[id].z0, R[id].z1, Y + Q, false); } B = Z_.low;
  for (const id of ['hall', 'gallery', 'library']) B.floor(M.ceil, R[id].x0, R[id].x1, R[id].z0, R[id].z1, Y + Q, false);
  floor2(true); B = Z_.up; for (const [id, m] of [['uhall', M.parquet], ['ugal', M.parquet], ['ubed', M.carpetBed]]) { B.floor(m, R[id].x0, R[id].x1, R[id].z0, R[id].z1, Y); B.floor(M.ceil, R[id].x0, R[id].x1, R[id].z0, R[id].z1, Y + Q, false); } floor2(false);
  B = Z_.st; B.floor(M.marble, -15, -6.6, -17, -9, F); B.floor(M.ceil, -15, -6.6, -17, -9, F + 9.1, false); B = Z_.gd; B.floor(M.tile, 6.6, 15, -17, -9, F); B.floor(M.ceil, 6.6, 15, -17, -9, F + H, false); B.floor(M.sky, 7.8, 13.8, -15.8, -10.2, F + H - .05, false); for (let i = 0; i <= 6; i++) B.box(M.trim, 7.8 + i, F + H - .07, -13, .07, .1, 5.7); for (const z of [-15.8, -13, -10.2]) B.box(M.trim, 10.8, F + H - .07, z, 6.1, .1, .07); B = Z_.low;
  const disc = (mat, y, k, up, uvw) => { const g = new T.CircleGeometry(1, 64); if (uvw) { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * O.a * k, p.getY(i) * O.b * k); } g.scale(O.a * k, O.b * k, 1); g.rotateX(up ? -Math.PI / 2 : Math.PI / 2); B.add(mat, g, O.cx, y, O.cz); };
  disc(M.parquet, Y, 1, true, true); disc(M.ceil, Y + Q, 1, false); disc(M.carpetOval, Y + .015, .74, true);
  { const g = new T.TorusGeometry(1, .02, 6, 64); g.scale(O.a * .62, O.b * .62, 2); g.rotateX(Math.PI / 2); B.add(M.trim, g, O.cx, Y + Q - .02, O.cz); }

  floor2(true); B = Z_.up; disc(M.parquet, Y, 1, true, true); disc(M.ceil, Y + Q, 1, false); disc(M.carpetOval, Y + .015, .62, true); floor2(false); B = Z_.low;

  // дорожка в холле
  B.slab(M.redEdge, 0, Y, 4, 1.8, .012, 7.7); B.slab(M.red, 0, Y, 4, 1.62, .02, 7.7);
  // люстры
  const lamp = (x, z, s = 1) => {
    const d = lvl === 1 ? .85 : 1.5 * Math.min(1, s), y = Y + Q - d; B.cyl(M.gold, x, y, z, .02, .02, d, 6); // наверху люстры выше: там прыгают со столов B.cyl(M.gold, x, Y + Q - .06, z, .16, .2, .06, 16); B.ball(M.gold, x, y, z, .11 * s, 12);
    for (const [rad, n, dy] of [[.62 * s, 10, -.08], [.36 * s, 6, .28]]) {
      const g = new T.TorusGeometry(rad, .022, 6, 36); g.rotateX(Math.PI / 2); B.add(M.gold, g, x, y + dy, z);
      for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, px = x + Math.cos(a) * rad, pz = z + Math.sin(a) * rad; B.cyl(M.trim, px, y + dy, pz, .02, .02, .12, 6); B.ball(M.bulb, px, y + dy + .16, pz, .042, 8); if (i % 2 === 0) B.box(M.gold, x + Math.cos(a) * rad / 2, y + dy, z + Math.sin(a) * rad / 2, rad, .016, .016, -a); }
    }
  };
  lamp(0, 4); lamp(0, -5.2); lamp(10.1, 1);
  // световой потолок галереи
  B.floor(M.sky, -11.7, -8.55, -5.6, 5.6, Y + Q - .05, false);
  for (let i = 0; i <= 7; i++) B.box(M.trim, -10.125, Y + Q - .07, -5.6 + 11.2 * i / 7, 3.3, .1, i % 7 ? .06 : .16); for (const x of [-11.7, -10.125, -8.55]) B.box(M.trim, x, Y + Q - .07, 0, x === -10.125 ? .06 : .16, .1, 11.3);

  // ---- мебель ----
  const rb = (mat, x, y0, z, w, h, d, ry = 0, rad = .05) => B.add(mat, new RoundedBoxGeometry(w, h, d, 2, rad), x, y0 + h / 2, z, ry);
  const shadow = (x, z, w, d, ry = 0) => { const g = new T.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); B.add(M.shade, g, x, Y + .028, z, ry); };
  const solid = (x, z, w, d, h) => boxes.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2], h);
  const legs = (mat, x, z, w, d, h, t = .06) => { for (const i of [-1, 1]) for (const j of [-1, 1]) B.slab(mat, x + i * (w / 2 - t / 2), Y, z + j * (d / 2 - t / 2), t, h, t); };
  // вещь у самой стены: портрет и табличку за неё не вешаем (rad: радиус вещи, top: её высота)
  const nearWall = (x, z, rad, top) => { for (const w of walls) { if (w.fy !== Y || w instanceof OvalWall) continue; const u = w.uOf(x, z), d = (x - w.A[0]) * w.n[0] + (z - w.A[1]) * w.n[1]; if (d > 0 && d < rad + .14 && u > -rad && u < w.L + rad) w.block.push({ u0: u - rad, u1: u + rad, v0: 0, v1: top }); } };
  // банкетки в галерее
  for (const z of [-3.6, 1]) { shadow(-10.1, z, 1.3, 2.7); rb(M.leather, -10.1, Y + .36, z, .72, .14, 2); legs(M.wood, -10.1, z, .64, 1.9, .37); solid(-10.1, z, .7, 2, .5); for (const k of [-.5, .5]) seat(-10.1, z + k, null, .5, [-11.1, z + k]); }
  // консоли в холле
  for (const k of [-1, 1]) {
    const x = k * 4.42, z = 1.5; shadow(x, z, 1, 1.9); B.slab(M.stone, x, Y + .82, z, .5, .05, 1.35); B.slab(M.gold, x, Y + .74, z, .42, .08, 1.25); legs(M.gold, x, z, .42, 1.25, .76, .05); solid(x, z, .5, 1.35); nearWall(x, z, .34, 1.62); nearWall(x, z, .74, .9);
    B.cyl(M.trim, x, Y + .87, z, .08, .15, .3, 14); for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = r() * .24; B.ball(i % 3 ? M.leaf2 : M.flower, x + Math.cos(a) * q, Y + 1.24 + r() * .26, z + Math.sin(a) * q, .05 + r() * .035, 6); }
  }
  // кадки
  const plant = (x, z) => { shadow(x, z, 1, 1); B.cyl(M.pot, x, Y, z, .2, .28, .46, 14); for (let i = 0; i < 16; i++) { const a = i * 2.4, q = .1 + r() * .34; B.ball(i % 2 ? M.leaf : M.leaf2, x + Math.cos(a) * q, Y + .75 + r() * .95, z + Math.sin(a) * q, .17 + r() * .09, 7); } circles.push([x, z, .32]); nearWall(x, z, .71, 1.96); };
  plant(-14.4, 7.3); plant(-5.85, -7.4); plant(4.2, 7.3); plant(-4.2, 7.3);
  // кабинет: стол, кресло, диваны, столик
  {
    const z = -9.6; shadow(0, z, 2.9, 1.9); B.slab(M.wood, 0, Y + .74, z, 2.15, .07, 1.12); for (const k of [-1, 1]) { B.slab(M.wood, k * .76, Y, z, .56, .74, 1); for (const j of [0, 1, 2]) { if (k > 0 && j === 2) continue; B.slab(M.wood, k * .76, Y + .08 + j * .21, z - .5, .46, .18, .04); B.ball(M.gold, k * .76, Y + .17 + j * .21, z - .53, .02, 6); } } B.slab(M.wood, 0, Y + .08, z + .42, 1, .66, .06);
    for (const x of [-.72, 0, .72]) B.slab(M.gold, x, Y + .14, z + (x ? .505 : .455), x ? .4 : .7, .46, .012), B.slab(M.wood, x, Y + .16, z + (x ? .51 : .46), x ? .36 : .66, .42, .014); solid(0, z, 2.15, 1.12, .81);
    B.slab(M.leather, 0, Y + .81, z - .05, .8, .008, .5); B.slab(M.paper, .06, Y + .82, z - .06, .24, .006, .32, .1); B.slab(M.navy, -.72, Y + .81, z, .2, .05, .28, .2); B.slab(M.red, -.72, Y + .86, z, .18, .04, .26, .05); B.cyl(M.gold, .8, Y + .81, z + .1, .09, .02, .3, 12); B.cyl(M.green, .8, Y + 1.1, z + .1, .19, .1, .16, 16);
    shadow(0, z - 1.15, 1.2, 1.2); rb(M.leather, 0, Y + .42, z - 1.1, .66, .14, .62); rb(M.leather, 0, Y + .5, z - 1.42, .64, .85, .14); for (const k of [-1, 1]) rb(M.leather, k * .34, Y + .5, z - 1.1, .09, .24, .5, 0, .03); B.cyl(M.dark, 0, Y + .06, z - 1.1, .05, .05, .38, 8); B.cyl(M.dark, 0, Y, z - 1.1, .32, .28, .06, 10); circles.push([0, z - 1.1, .38]); seat(0, z - 1.05, Math.PI, .56, [.95, z - 1.25]);
    for (const k of [-1, 1]) { const x = k * 1.75, z2 = -5.6; shadow(x, z2, 1.5, 2.9); rb(M.sofa, x, Y + .1, z2, .92, .34, 2.15); rb(M.sofa, x + k * .36, Y + .3, z2, .24, .56, 2.15); for (const j of [-1, 1]) { rb(M.sofa, x, Y + .2, z2 + j * 1, .9, .44, .2); rb(M.sofa, x - k * .06, Y + .4, z2 + j * .46, .64, .14, .88); rb(M.cushion, x + k * .14, Y + .52, z2 + j * .7, .14, .36, .36); } solid(x, z2, .95, 2.2, .54); for (const j of [-.46, .46]) seat(x - k * .08, z2 + j, k * Math.PI / 2, .54, [x - k * .82, z2 + j]); }
    shadow(0, -5.6, 1.4, 1.9); B.slab(M.wood, 0, Y + .4, -5.6, .85, .05, 1.35); legs(M.wood, 0, -5.6, .78, 1.26, .4); B.cyl(M.trim, 0, Y + .45, -5.6, .14, .2, .08, 16); for (let i = 0; i < 9; i++) B.ball(M.flower2, (r() - .5) * .26, Y + .56 + r() * .05, -5.6 + (r() - .5) * .26, .055, 7); solid(0, -5.6, .85, 1.35, .45);
  }
  // стул: спинка со стороны +z, сидящий смотрит в сторону yaw = a; back: вставать назад, если впереди стол
  const chair = (x, z, a, mat, back = true) => {
    const c = Math.cos(a), s = Math.sin(a), b = (m, dx, y, dz, w, h, d) => B.slab(m, x + dx * c + dz * s, Y + y, z - dx * s + dz * c, w, h, d, a);
    b(mat, 0, .42, 0, .48, .07, .46); b(M.wood, 0, .38, 0, .5, .05, .48); b(mat, 0, .56, .215, .4, .46, .05); for (const i of [-1, 1]) { b(M.wood, i * .22, 0, .22, .045, 1.08, .045); b(M.wood, i * .22, 0, -.2, .045, .4, .045); } b(M.wood, 0, 1.04, .22, .5, .07, .05);
    circles.push([x, z, .24], .49); const q = back ? 1 : -1; seat(x, z, a, .49, [x + s * .8 * q, z + c * .8 * q]);
  };
  B = west;
  { // большой зал: ковёр, рояль, банкетки, вазы
    lamp(-19.6, -3.5, 1.15); lamp(-26.4, -3.5, 1.15); const g = new T.PlaneGeometry(6.4, 9.6); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 2); B.add(M.rug, g, -23, Y + .014, -3.5);
    for (const x of [-20.4, -25.6]) { shadow(x, -3.5, 1.3, 2.7); rb(M.cushion, x, Y + .36, -3.5, .72, .14, 2); legs(M.gold, x, -3.5, .64, 1.9, .37); solid(x, -3.5, .7, 2, .5); for (const k of [-.5, .5]) seat(x, -3.5 + k, null, .5, [x + (x < -23 ? .95 : -.95), -3.5 + k]); }
    const px = -28, pz = -6.1, sh = new T.Shape(); sh.moveTo(-.75, .75); sh.lineTo(.75, .75); sh.lineTo(.75, -.1); sh.bezierCurveTo(.75, -.7, .15, -.55, .05, -1.1); sh.bezierCurveTo(-.05, -1.45, -.75, -1.4, -.75, -.9); sh.closePath();
    const body = new T.ExtrudeGeometry(sh, { depth: .28, bevelEnabled: false, curveSegments: 10 }); body.rotateX(Math.PI / 2); B.add(M.dark, body, px, Y + 1, pz, 0); shadow(px, pz, 2.4, 3); for (const [x, z] of [[-.62, .6], [.62, .6], [-.4, -1]]) B.cyl(M.dark, px + x, Y, pz + z, .04, .06, .74, 8);
    B.slab(M.dark, px, Y + .78, pz + .86, 1.5, .1, .26); B.slab(M.paper, px, Y + .88, pz + .87, 1.3, .015, .2); for (let i = 0; i < 24; i++) if (![2, 6, 9, 13, 16, 20].includes(i)) B.slab(M.dark, px - .62 + i * .054, Y + .892, pz + .82, .022, .014, .11); B.slab(M.paper, px, Y + 1.02, pz + .45, .5, .3, .02);
    B.slab(M.leather, px, Y + .44, pz + 1.5, .8, .08, .36); legs(M.dark, px, pz + 1.5, .74, .3, .44, .05); solid(px, pz - .15, 1.55, 2.2); circles.push([px, pz + 1.5, .26], .5); seat(px, pz + 1.5, 0, .5, [px, pz + 2.35]);
    plant(-29.4, .4); plant(-16.6, .4); plant(-16.6, -7.4);
  }
  { // зал заседаний
    lamp(-23, 4.75, 1.1); const cx = -23, cz = 4.75; shadow(cx, cz, 8.4, 3.2); const t = new T.CylinderGeometry(1, 1, .08, 40); t.scale(3.6, 1, .95); B.add(M.wood, t, cx, Y + .76, cz); const e = new T.CylinderGeometry(1, 1, .03, 40); e.scale(3.45, 1, .82); B.add(M.leather, e, cx, Y + .805, cz); for (const k of [-1.9, 0, 1.9]) B.slab(M.wood, cx + k, Y, cz, .5, .72, .7);
    for (const [k, w] of [[-3, .5], [-2, .72], [-1, .85], [0, .88], [1, .85], [2, .72], [3, .5]]) boxes.push([cx + k - .5, cx + k + .5, cz - w, cz + w], .82);
    for (const k of [-2.4, -1.2, 0, 1.2, 2.4]) for (const j of [-1, 1]) { chair(cx + k, cz + j * (1.28 - Math.abs(k) * .09), j > 0 ? 0 : Math.PI, M.leather); B.slab(M.paper, cx + k, Y + .82, cz + j * .5, .22, .006, .3); } chair(cx - 4.05, cz, -Math.PI / 2, M.red); chair(cx + 4.05, cz, Math.PI / 2, M.red);
    for (const k of [-1.7, 1.7]) { B.cyl(M.gold, cx + k, Y + .82, cz, .09, .02, .3, 12); B.cyl(M.green, cx + k, Y + 1.1, cz, .19, .1, .16, 14); } plant(-29.4, 7.3); plant(-16.6, 2.1);
  }
  B = east;
  { // столовая
    lamp(19.6, 3.1); lamp(26.4, 3.1); const cx = 23, cz = 3.4; const g = new T.PlaneGeometry(4.6, 10.6); g.rotateX(-Math.PI / 2); g.rotateY(Math.PI / 2); B.add(M.rug, g, cx, Y + .014, cz); shadow(cx, cz, 9, 2.6); B.slab(M.trim, cx, Y + .3, cz, 7.4, .44, 1.36); B.slab(M.trim, cx, Y + .74, cz, 7.5, .04, 1.46); legs(M.wood, cx, cz, 7.1, 1.1, .4, .1); solid(cx, cz, 7.5, 1.46, .78);
    for (const k of [-3, -1.8, -.6, .6, 1.8, 3]) for (const j of [-1, 1]) { chair(cx + k, cz + j * 1.12, j > 0 ? 0 : Math.PI, M.curtainRed); B.cyl(M.paper, cx + k, Y + .78, cz + j * .5, .12, .14, .015, 16); B.cyl(M.gold, cx + k + .2, Y + .78, cz + j * .3, .035, .045, .13, 8); } chair(cx - 4.15, cz, -Math.PI / 2, M.curtainRed); chair(cx + 4.15, cz, Math.PI / 2, M.curtainRed);
    for (const k of [-2.4, 0, 2.4]) { B.cyl(M.gold, cx + k, Y + .78, cz, .08, .025, .34, 10); for (const a of [-.14, 0, .14]) { B.cyl(M.trim, cx + k + a, Y + 1.12, cz, .014, .014, .16, 6); B.ball(M.bulb, cx + k + a, Y + 1.3, cz, .024, 6); } B.box(M.gold, cx + k, Y + 1.12, cz, .32, .02, .03); if (k) for (let i = 0; i < 8; i++) B.ball(i % 2 ? M.flower2 : M.leaf2, cx + k - 1.2 * Math.sign(k) + (r() - .5) * .3, Y + .88 + r() * .1, cz + (r() - .5) * .3, .07, 6); }
    plant(29.4, 7.3); plant(16.6, 7.3); plant(29.4, -1.1);
  }
  { // кинозал: экран на восточной стене, три ряда кресел
    cin.e.block.push({ u0: cin.e.L / 2 - 2.4, u1: cin.e.L / 2 + 2.4, v0: 1, v1: 4.05 }); const w = cin.e, U = w.L / 2, a = w.at(U - 2.35), b = w.at(U + 2.35), q = p => [p.x + p.nx * .006, p.z + p.nz * .006], [ax, az] = q(a), [bx, bz] = q(b); B.quad(M.paper, [[ax, Y + 1.05, az], [bx, Y + 1.05, bz], [bx, Y + 4, bz], [ax, Y + 4, az]]);
    for (const x of [20.6, 22.9, 25.2]) for (const k of [-1.65, -.55, .55, 1.65]) { const z = -5.12 + k; B.slab(M.red, x, Y + .16, z, .66, .3, .74); B.slab(M.red, x - .32, Y + .3, z, .16, .8, .74); for (const j of [-1, 1]) B.slab(M.dark, x - .02, Y + .1, z + j * .46, .7, .56, .12); seat(x + .02, z, -Math.PI / 2, .48, [x + .85, z]); }
    for (const x of [20.6, 22.9, 25.2]) { solid(x - .05, -5.12, .85, 4.5, .48); shadow(x, -5.12, 1.6, 5.4); } for (const x of [19, 27.4]) for (const z of [-7.9, -2.35]) { const j = z < -5 ? 1 : -1; if (x < 20 && j < 0) continue; B.box(M.gold, x, Y + 2.5, z + j * .06, .16, .34, .1); { const W = j > 0 ? cin.n : cin.s, u = W.uOf(x, W.A[1]); W.block.push({ u0: u - .12, u1: u + .12, v0: 2.28, v1: 2.86 }); } B.ball(M.bulb, x, Y + 2.76, z + j * .12, .07, 10); }
  }
  B = Z_.low;
  // библиотека: шкафы, камин, стол, кресла, глобус
  const books = []; let books3d;
  const cols = ['#6d2a26', '#274336', '#2b3b58', '#7a5a2c', '#3c2a22', '#8b7a5a', '#4b2f49', '#a08a5c', '#5a2020', '#1f3a40'];
  function bookcase(x, z, w, ry) { // ry: куда смотрит
    const c = Math.cos(ry), s = Math.sin(ry), at = (dx, dn) => [x + dx * c + dn * s, z - dx * s + dn * c], D = .4, HH = 3.25;
    const b = (m, dx, y, dn, bw, bh, bd) => { const [px, pz] = at(dx, dn); B.slab(m, px, Y + y, pz, bw, bh, bd, ry); };
    b(M.wood, 0, 0, .03, w, HH, .05); for (const k of [-1, 1]) b(M.wood, k * (w / 2 - .03), 0, D / 2, .07, HH, D); b(M.wood, 0, HH, D / 2, w + .1, .12, D + .1); b(M.wood, 0, 0, D / 2, w, .5, D + .04);
    for (let j = 0; j < 7; j++) {
      const y = .52 + j * .39; b(M.wood, 0, y - .02, D / 2, w - .1, .03, D - .02); let u = -w / 2 + .09;
      while (u < w / 2 - .11) { const t = .028 + r() * .034, h = .22 + r() * .1; if (r() < .05) { u += .09; continue; } const [px, pz] = at(u + t / 2, D - .13); books.push([px, Y + y + .012 + h / 2, pz, t * .94, h, .2, ry, cols[r() * cols.length | 0]]); u += t; }
    }
    const [q0, q1] = [at(-w / 2, 0), at(w / 2, D + .03)]; boxes.push([Math.min(q0[0], q1[0]), Math.max(q0[0], q1[0]), Math.min(q0[1], q1[1]), Math.max(q0[1], q1[1])]);
  }
  for (const z of [-6.35, -3.15, 3.25, 6.1]) bookcase(15, z, z > 6 ? 2.45 : 3.15, -Math.PI / 2);
  for (const z of [-4.75, 4.85]) B.slab(M.wood, 14.84, Y, z, .34, 3.3, .09); // щели между шкафами
  lib.e.block.push({ u0: 0, u1: lib.e.L, v0: 0, v1: 3.5 });
  bookcase(6.95, -8, 2.9, 0); { const u = lib.n.uOf(6.95, -8); lib.n.block.push({ u0: u - 1.6, u1: u + 1.6, v0: 0, v1: 3.5 }); } bookcase(11.88, -8, .95, 0); { const u = lib.n.uOf(11.88, -8); lib.n.block.push({ u0: u - .55, u1: u + .55, v0: 0, v1: 3.5 }); }
  { // камин
    const x = 10, z = -8; for (const k of [-1, 1]) B.slab(M.trim, x + k * .82, Y, z + .2, .34, 1.2, .4); B.slab(M.trim, x, Y + 1.02, z + .2, 1.98, .24, .4); B.slab(M.stone, x, Y + 1.26, z + .24, 2.2, .07, .52); B.slab(M.dark, x, Y, z + .03, 1.32, 1.04, .05); B.slab(M.stone, x, Y, z + .5, 2.1, .04, 1);
    for (const [dx, a] of [[-.12, .3], [.14, -.25], [0, .05]]) { const g = new T.CylinderGeometry(.055, .055, .7, 8); g.rotateZ(Math.PI / 2); B.add(M.trunk, g, x + dx, Y + .1 + Math.abs(a) * .3, z + .2, a); } for (let i = 0; i < 7; i++) B.add(M.fire, new T.ConeGeometry(.05 + r() * .05, .2 + r() * .22, 6), x + (r() - .5) * .5, Y + .3, z + .18);
    B.cyl(M.gold, x - .85, Y + 1.33, z + .25, .06, .02, .26, 10); B.cyl(M.trim, x - .85, Y + 1.59, z + .25, .018, .018, .16, 6); B.cyl(M.gold, x + .85, Y + 1.33, z + .25, .06, .02, .26, 10); B.cyl(M.trim, x + .85, Y + 1.59, z + .25, .018, .018, .16, 6);
    boxes.push([x - 1.1, x + 1.1, z, z + .55]); const u = lib.n.uOf(x, z); lib.n.block.push({ u0: u - 1.15, u1: u + 1.15, v0: 0, v1: 1.5 });
  }
  { const g = new T.PlaneGeometry(4.2, 6.2); g.rotateX(-Math.PI / 2); B.add(M.rug, g, 10.1, Y + .014, -2.2);
    for (const k of [-1, 1]) { const x = 10.1 + k * 1.35, z = -4.6, a = -k * .5; shadow(x, z, 1.5, 1.5); const c = Math.cos(a), s = Math.sin(a), at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c]; const p = (dx, dz, y, w, h, d) => { const [q, e] = at(dx, dz); rb(M.leather, q, Y + y, e, w, h, d, a, .06); };
      p(0, 0, .14, .8, .3, .8); p(0, .36, .3, .8, .75, .18); p(-.36, 0, .3, .16, .36, .78); p(.36, 0, .3, .16, .36, .78); circles.push([x, z, .5], .46); seat(x, z, a, .46); }
    shadow(10.1, -.6, 2.8, 1.8); B.slab(M.wood, 10.1, Y + .73, -.6, 2.1, .06, 1.05); legs(M.wood, 10.1, -.6, 1.95, .92, .73, .09); solid(10.1, -.6, 2.1, 1.05, .79);
    B.slab(M.navy, 9.6, Y + .79, -.6, .26, .06, .34, .3); B.slab(M.red, 9.62, Y + .85, -.6, .24, .05, .32, .1); B.slab(M.paper, 10.2, Y + .79, -.55, .42, .02, .3, -.1); B.cyl(M.gold, 10.9, Y + .79, -.6, .09, .02, .3, 12); B.cyl(M.green, 10.9, Y + 1.08, -.6, .19, .1, .16, 16);
    B.cyl(M.wood, 7.4, Y, -4.9, .26, .05, .5, 12); { const t = new T.TorusGeometry(.42, .025, 6, 32); t.rotateX(Math.PI / 2); B.add(M.wood, t, 7.4, Y + .86, -4.9); } for (const k of [0, 1, 2]) B.cyl(M.wood, 7.4 + Math.cos(k * 2.09) * .4, Y, -4.9 + Math.sin(k * 2.09) * .4, .02, .02, .86, 6); B.ball(M.globe, 7.4, Y + .88, -4.9, .36, 26); shadow(7.4, -4.9, 1.3, 1.3); circles.push([7.4, -4.9, .44]); }
  const shelf = books => { const im = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshLambertMaterial(), books.length), m = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), c = new T.Color();
    books.forEach((b, i) => { e.set(0, b[6], 0); m.compose(new T.Vector3(b[0], b[1], b[2]), q.setFromEuler(e), new T.Vector3(b[3], b[4], b[5])); im.setMatrixAt(i, m); im.setColorAt(i, c.set(b[7])); }); im.computeBoundingSphere(); return im; }; books3d = shelf(books); books.length = 0;

  // ---- верх: лестница, сад, залы ----
  const tb = (x, z, w, d, h = .72, mat = M.wood) => { shadow(x, z, w + .6, d + .6); B.slab(mat, x, Y + h - .05, z, w, .05, d); legs(mat, x, z, w - .1, d - .1, h - .05); solid(x, z, w, d, h); };
  const vase = (x, y, z, a = M.flower, b = M.flower2) => { B.cyl(M.trim, x, y, z, .07, .11, .24, 12); for (let i = 0; i < 14; i++) { const t = r() * 6.28, q = r() * .17; B.ball(i % 3 ? (i % 2 ? a : b) : M.leaf2, x + Math.cos(t) * q, y + .32 + r() * .18, z + Math.sin(t) * q, .045 + r() * .025, 6); } };
  // диван: садятся на обе половины; yaw куда смотрит сидящий
  const couch = (x, z, a, w, mat, cu = M.cushion) => { const c = Math.cos(a), s = Math.sin(a), p = (m, dx, dz, y, ww, h, d, q = .05) => rb(m, x + dx * c + dz * s, Y + y, z - dx * s + dz * c, ww, h, d, a, q); shadow(x, z, w + .7, 1.6, a); p(mat, 0, 0, .1, w, .34, .9); p(mat, 0, .36, .3, w, .56, .22); for (const k of [-1, 1]) { p(mat, k * (w / 2 - .08), 0, .2, .2, .44, .9); p(mat, k * w * .23, -.05, .4, w * .42, .14, .62); p(cu, k * w * .34, .16, .52, .34, .34, .13); }
    const hw = Math.abs(c) * w / 2 + Math.abs(s) * .45, hd = Math.abs(s) * w / 2 + Math.abs(c) * .45; solid(x, z, hw * 2, hd * 2, .54); for (const k of [-1, 1]) { const sx = x + k * w * .23 * c, sz = z - k * w * .23 * s; seat(sx, sz, a, .54, [sx - s * .95, sz - c * .95]); } };
  const armchair = (x, z, a, mat) => { const c = Math.cos(a), s = Math.sin(a), p = (dx, dz, y, w, h, d) => rb(mat, x + dx * c + dz * s, Y + y, z - dx * s + dz * c, w, h, d, a, .06); shadow(x, z, 1.5, 1.5); p(0, 0, .14, .8, .3, .8); p(0, .36, .3, .8, .75, .18); p(-.36, 0, .3, .16, .36, .78); p(.36, 0, .3, .16, .36, .78); circles.push([x, z, .5], .46); seat(x, z, a, .46); };
  const rugAt = (x, z, w, d) => { const g = new T.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); B.add(M.rug, g, x, Y + .014, z); };
  const rail = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], q = Math.hypot(dx, dz), l = Math.hypot(q, dy); for (const [h, t, m] of [[1, .09, M.wood], [.12, .05, M.trim]]) { const g = new T.BoxGeometry(l + .05, h > .5 ? .07 : .05, t); g.rotateZ(Math.atan2(dy, q)); g.rotateY(Math.atan2(-dz, dx)); B.add(m, g, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + h, (a[2] + b[2]) / 2); }
    const n = Math.round(q / .24); for (let i = 1; i < n; i++) { const t = i / n; B.box(M.trim, a[0] + dx * t, a[1] + dy * t + .55, a[2] + dz * t, .035, .9, .035); } for (const p of [a, b]) { B.slab(M.trim, p[0], p[1], p[2], .13, 1.08, .13); B.ball(M.gold, p[0], p[1] + 1.15, p[2], .075, 10); } };
  { // лестница
    B = Z_.st; const n = 15, dz = (ST.z0 - ST.z1) / n, dh = ST.h / n, w = 2.4;
    for (let i = 0; i < n; i++) { const z = ST.z0 - dz * (i + .5), h1 = dh * (i + 1), h2 = ST.h + dh * (n - i), dd = dz + .001; B.slab(M.trim, -13.8, F, z, w, h1, dd); B.slab(M.red, -13.8, F + h1, z, 1.5, .012, dd); B.slab(M.trim, -7.8, F, z, w, h2 - dh * 0, dd); B.slab(M.red, -7.8, F + h2, z, 1.5, .012, dd); }
    B.slab(M.trim, -10.8, F, -16, 8.4, ST.h - .02, 2); B.floor(M.stone, -15, -6.6, -17, -15, F + ST.h); B.box(M.trim, -10.8, F2 - .13, -9.8, 8.4, .24, 1.6); B.floor(M.stone, -15, -6.6, -10.6, -9, F2);
    { // стены за ступенями и площадками портретам не подходят
      const no = (W, a, b, v0, v1) => { const p = W === st.n || W === st.s ? [W.uOf(a, W.A[1]), W.uOf(b, W.A[1])] : [W.uOf(W.A[0], a), W.uOf(W.A[0], b)]; W.block.push({ u0: Math.min(...p), u1: Math.max(...p), v0, v1 }); };
      no(st.n, -15, -6.6, 0, ST.h + .06); for (let i = 0; i < n; i++) { const z = ST.z0 - dz * i; no(st.w, z, z - dz, 0, dh * (i + 1) + .06); no(st.e, z, z - dz, 0, ST.h + dh * (n - i) + .06); } for (const W of [st.w, st.e]) { no(W, -17, -15, 0, ST.h + .06); no(W, -10.65, -9, 4.8, 5.2); } no(st.s, -15, -6.6, 4.8, 5.2); no(st.w, -10.7, -10.5, 4.8, 6.3); }
    const h = F + ST.h; rail([-12.6, F, -10.6], [-12.6, h, -15]); rail([-12.6, h, -15], [-9, h, -15]); rail([-9, h, -15], [-9, F2, -10.6]); rail([-9, F2, -10.6], [-15, F2, -10.6]);
    lvl = 2; bar(-12.6, -10.6, -12.6, -15, F, h); bar(-9, -10.6, -9, -15, F2, h); bar(-12.6, -15, -9, -15, h); lvl = 0; seg(-9, -10.6, -6.6, -10.6); lvl = 1; bar(-15, -10.6, -9, -10.6, F2); lvl = 0;
    shadow(-10.8, -14, 1.6, 1.6); B.slab(M.stone, -10.8, F, -14.2, .8, .9, .8); vase(-10.8, F + .9, -14.2); solid(-10.8, -14.2, .8, .8); { const y = Y; Y = F2 - .1; lamp(-10.8, -13, 1.35); Y = y; }
  }
  { // зимний сад
    B = Z_.gd; const pal = (x, z, s) => { shadow(x, z, 1.5, 1.5); B.cyl(M.pot, x, Y, z, .32, .42, .55, 14); B.cyl(M.trunk, x, Y + .5, z, .07, .05, 1.7 * s, 7); for (let i = 0; i < 11; i++) { const a = i * 2.4, g = new T.ConeGeometry(.16, 1.25, 4); g.scale(1, 1, .25); g.translate(0, .62, 0); g.rotateX(1.05 + (i % 3) * .28); B.add(i % 2 ? M.leaf : M.leaf2, g, x, Y + .5 + 1.7 * s, z, a); } circles.push([x, z, .45]); nearWall(x, z, 1.3, 3); };
    pal(7.5, -16.2, 1); pal(14.1, -16.2, 1.1); pal(7.5, -9.9, .9); pal(7.4, -13, .8); pal(14.2, -13, .9);
    B.cyl(M.stone, 10.8, Y, -13, 1.25, 1.25, .45, 28); B.cyl(M.water, 10.8, Y + .36, -13, 1.08, 1.08, .12, 28); B.cyl(M.stone, 10.8, Y + .4, -13, .16, .12, .75, 12); B.cyl(M.stone, 10.8, Y + 1.1, -13, .15, .5, .12, 18); B.cyl(M.water, 10.8, Y + 1.19, -13, .45, .45, .05, 18); circles.push([10.8, -13, 1.25]);
    for (const [x, z, a] of [[10.8, -16.1, Math.PI], [10.6, -9.85, 0]]) { B.slab(M.wood, x, Y + .4, z, 1.7, .07, .46); for (const k of [-.7, .7]) B.slab(M.dark, x + k, Y, z, .07, .4, .4); solid(x, z, 1.7, .46, .48); for (const k of [-.42, .42]) seat(x + k, z, a, .48); }
    for (const [x, z] of [[9.2, -16.4], [12.5, -16.4], [14.4, -14.9], [14.4, -11.3], [7.2, -11.4], [7.2, -14.7]]) { B.cyl(M.pot, x, Y, z, .16, .22, .3, 10); for (let i = 0; i < 9; i++) { const a = i * 2.4, q = .05 + r() * .2; B.ball(i % 3 ? M.leaf2 : i % 2 ? M.flower : M.flower2, x + Math.cos(a) * q, Y + .4 + r() * .28, z + Math.sin(a) * q, .09 + r() * .05, 6); } circles.push([x, z, .25]); }
  }
  floor2(true); B = Z_.up;
  { // верхний холл: диван, круглый стол, банкетки
    lamp(0, 4, .95); rugAt(0, 4, 3.4, 5.4); shadow(0, 4, 1.7, 1.7); B.cyl(M.wood, 0, Y + .7, 4, .62, .62, .05, 28); B.cyl(M.wood, 0, Y, 4, .3, .07, .7, 12); circles.push([0, 4, .62], .75); vase(0, Y + .75, 4, M.flower2, M.flower); couch(-3.95, 1.45, -Math.PI / 2, 2, M.navy); couch(3.95, 1.45, Math.PI / 2, 2, M.navy); plant(4.25, 7.4); plant(-4.25, 7.4);
  }
  { // верхняя галерея
    lamp(-10.1, -3.6, .95); lamp(-10.1, 3.6, .95); for (const z of [-2.6, 1.6]) { shadow(-10.1, z, 1.3, 2.7); rb(M.curtainRed, -10.1, Y + .36, z, .72, .14, 2); legs(M.gold, -10.1, z, .64, 1.9, .37); solid(-10.1, z, .7, 2, .5); for (const k of [-.5, .5]) seat(-10.1, z + k, null, .5, [-11.1, z + k]); }
    plant(-14.4, 7.3); plant(-14.4, -7.3); plant(-5.9, 7.3); plant(-9.5, -7.4);
  }
  { // спальня: кровать с пологом, камин не нужен, стол у окна
    lamp(10.1, 0, .95); rugAt(9.6, -1.2, 5, 7); const x = 13.5, z = -4; shadow(x, z, 3.6, 3.2); B.slab(M.wood, x, Y, z, 2.5, .34, 2.1); rb(M.sofa, x, Y + .32, z, 2.42, .3, 2.02, 0, .08); rb(M.curtainBlue, x - .45, Y + .36, z, 1.5, .3, 2.08, 0, .07); for (const k of [-.5, .5]) rb(M.paper, x + .85, Y + .6, z + k, .5, .16, .8, 0, .07); B.slab(M.wood, x + 1.28, Y, z, .1, 1.35, 2.1);
    for (const i of [-1.2, 1.24]) for (const j of [-1.02, 1.02]) B.slab(M.wood, x + i, Y, z + j, .08, 2.5, .08); B.slab(M.curtainBlue, x, Y + 2.46, z, 2.62, .1, 2.22); for (const j of [-1.08, 1.08]) B.slab(M.gold, x, Y + 2.4, z + j, 2.6, .06, .04); B.slab(M.gold, x - 1.3, Y + 2.4, z, .04, .06, 2.2); solid(x, z, 2.6, 2.2); seat(x - .5, z, Math.PI / 2, .62, [x - 1.75, z]);
    bed.e.block.push({ u0: bed.e.uOf(15, z - 1.2), u1: bed.e.uOf(15, z + 1.2), v0: 0, v1: 2.7 });
    for (const j of [-1.65, 1.65]) { tb(14.6, z + j, .55, .55, .6); B.cyl(M.gold, 14.6, Y + .6, z + j, .08, .02, .28, 10); B.cyl(M.paper, 14.6, Y + .86, z + j, .16, .1, .2, 14); }
    tb(10.1, 6.7, 1.7, .75, .74); B.slab(M.paper, 10.1, Y + .74, 6.6, .3, .008, .22, .2); B.cyl(M.gold, 10.75, Y + .74, 6.8, .08, .02, .26, 10); B.cyl(M.green, 10.75, Y + .98, 6.8, .17, .09, .15, 14); chair(10.1, 5.95, Math.PI, M.curtainBlue); armchair(7, -5.6, -2.4, M.cushion); armchair(7, -2.9, -.75, M.cushion); tb(6.2, -4.2, .6, .6, .5); { const ub_ = bed.n, u = ub_.uOf(9.8, -8); B.slab(M.wood, 9.8, Y, -7.7, 2.2, 2.4, .6); for (const k of [-.55, .55]) { B.slab(M.trim, 9.8 + k, Y + .1, -7.39, 1, 2.15, .03); B.ball(M.gold, 9.8 + k * .12, Y + 1.2, -7.35, .035, 8); } boxes.push([8.7, 10.9, -8, -7.38]); ub_.block.push({ u0: u - 1.2, u1: u + 1.2, v0: 0, v1: 2.5 }); }
    plant(14.4, 7.3); plant(5.95, 7.3);
  }
  { // жёлтая гостиная
    lamp(0, -6, .95); couch(-2.6, -6.6, -Math.PI / 2, 2.1, M.curtain, M.paper); couch(2.6, -6.6, Math.PI / 2, 2.1, M.curtain, M.paper); shadow(0, -6.6, 1.7, 1.7); B.cyl(M.trim, 0, Y + .46, -6.6, .6, .6, .04, 28); B.cyl(M.gold, 0, Y, -6.6, .26, .06, .46, 12); circles.push([0, -6.6, .6], .5); vase(0, Y + .5, -6.6, M.flower2, M.paper); armchair(-1.25, -9.7, Math.PI + .45, M.sofa); armchair(1.25, -9.7, Math.PI - .45, M.sofa);
  }
  floor2(false); B = Z_.low;
  // ---- фасады ----
  B = Z_.ext;
  const X = 15.5, Z = 8.5, ZB = -8.5, xb = 4.86;
  const ext = (A, C, wins = [], top = TOP) => { const w = new FlatWall('x', 'x', A, C, 1); const op = wins.map(([c, ww, v0, v1]) => { const u = Math.abs(w.d[0]) > .5 ? w.uOf(c, A[1]) : w.uOf(A[0], c); return { u0: u - ww / 2, u1: u + ww / 2, v0: v0 + F, v1: v1 + F }; }); surface(M.plinth, w, 0, F, op); surface(M.facade, w, F, top, op);
    strip(M.trim, w, F - .06, .14, .1, op.filter(o => o.v0 <= F + .01), 0); if (top === TOP) strip(M.trim, w, F + 4.55, .16, .1, [], 0); strip(M.trim, w, top - .75, .2, .16, [], 0); strip(M.trim, w, top - .3, .16, .42, [], 0); strip(M.trim, w, top - .14, .16, .62, [], 0);
    for (let u = .3; u < w.L; u += .52) { const p = w.at(u); B.box(M.trim, p.x + p.nx * .2, top - .39, p.z + p.nz * .2, .2, .16, .26, Math.atan2(p.nx, p.nz)); } return w; };
  const fw = [[0, 2, 0, 3.1], ...[-12.3, -7.9, 7.9, 12.3].map(x => [x, 1.4, WIN.v0, WIN.v1]), [-3.3, 1.1, WIN.v0, WIN.v1], [3.3, 1.1, WIN.v0, WIN.v1], [0, 1.6, 5.1, 8.1], ...[-12.3, -7.9, 7.9, 12.3].map(x => [x, 1.3, 5.9, 8.1]), [-3.3, 1.1, 5.9, 8.1], [3.3, 1.1, 5.9, 8.1]];
  ext([-X, Z], [X, Z], fw); ext([X, Z], [X, ZB], [[.05, 1.9, 0, 3], [2, 1.5, 5.1, 8.1]]); ext([-X, ZB], [-X, Z], [[-4.8, 1.9, 0, 3], [-6, 1.5, 5.1, 8.1]]);
  // крылья
  for (const k of [-1, 1]) { const E = k * 30.5, w = [19, 23, 27].map(x => [k * x, 1.4, WIN.v0, WIN.v1]); k > 0 ? ext([X, Z], [E, Z], w, WTOP) : ext([E, Z], [-X, Z], w, WTOP); k > 0 ? ext([E, ZB], [X, ZB], [], WTOP) : ext([-X, ZB], [E, ZB], [], WTOP);
    B.floor(M.roof, Math.min(k * X, E), Math.max(k * X, E), ZB, Z, WTOP + .02); for (const z of [Z - .15, ZB + .15]) { B.box(M.trim, k * 23, WTOP + .1, z, 15, .2, .3); B.box(M.trim, k * 23, WTOP + .98, z, 15, .1, .34); for (let i = 0; i <= 30; i++) i % 6 ? B.cyl(M.trim, k * (15.6 + i * .493), WTOP + .2, z, .07, .05, .74, 6) : B.slab(M.trim, k * (15.6 + i * .493), WTOP + .2, z, .3, .74, .3); }
    for (const x of [19, 23, 27]) fakeWindow(k * x, F + WIN.v0, ZB - .02, Math.PI, 1.4, 2.7); seg(k * X, Z, E, Z); seg(E, ZB, k * X, ZB);
    B.slab(M.hedge, k * 23, 0, 9.4, 12.4, .7, .9); boxes.push(k > 0 ? [16.8, 29.2, 8.5, 9.9] : [-29.2, -16.8, 8.5, 9.9], .7); } ext([X, ZB], [xb, ZB], [[13.4, 1.5, 0, 3]]); ext([-xb, ZB], [-X, ZB], [[-13.85, 1.5, 0, 3], [-7.7, 1.5, 5.1, 8.1]]);
  // лестничный корпус и зимний сад
  { const ZR = -17.5; ext([-X, ZR], [-X, ZB]); ext([-6.1, ZR], [-X, ZR], [[-10.8, 2.2, 3.7, 7.9]]); ext([-6.1, ZB], [-6.1, ZR]); B.floor(M.roof, -X, -6.1, ZR, ZB, TOP + .02);
    const gz = [-11.2, -14.7].map(z => [z, 2, .5, 4]); ext([X, ZR], [6.1, ZR], [8.3, 10.8, 13.3].map(x => [x, 1.8, .5, 4]), WTOP); ext([X, ZB], [X, ZR], gz, WTOP); ext([6.1, ZR], [6.1, ZB], gz, WTOP); B.floor(M.roof, 6.1, X, ZR, ZB, WTOP + .02); B.box(M.trim, 10.8, WTOP + .3, ZR + .15, 9.4, .5, .24); for (const x of [6.25, X - .15]) B.box(M.trim, x, WTOP + .3, -13, .24, .5, 9);
    lvl = 0; seg(-X, ZR, -X, ZB); seg(-X, ZR, -6.1, ZR); seg(-6.1, ZR, -6.1, ZB); seg(6.1, ZR, 6.1, ZB); seg(6.1, ZR, X, ZR); seg(X, ZR, X, ZB); for (const z of [-9.5, -15.6]) fakeWindow(-6.08, F + 1, z, Math.PI / 2, 1.1, 2.4); for (const z of [-10.5, -13, -15.5]) fakeWindow(-X - .02, F + 5.9, z, -Math.PI / 2, 1.1, 2.1); }
  // полукруглый выступ сзади
  let ua = 0, ub = 0; for (let u = 0; u < oval.L; u += .02) { const p = oval.at(u); if (p.z - p.nz * .45 < ZB) { if (!ua) ua = u; ub = u; } }
  { const op = [...oval.open.filter(o => o.v0 > .1).map(o => ({ ...o, v0: o.v0 + F, v1: o.v1 + F })), ...uoval.open.filter(o => o.v0 > .1).map(o => ({ ...o, v0: o.v0 + F2, v1: o.v1 + F2 }))]; surface(M.plinth, oval, 0, F, op, -.45, true, ua, ub); surface(M.facade, oval, F, TOP, op, -.45, true, ua, ub);
    const n = 28; for (let i = 0; i < n; i++) { const a = oval.at(ua + (ub - ua) * i / n), b = oval.at(ua + (ub - ua) * (i + 1) / n), P = q => [q.x - q.nx * .45, q.z - q.nz * .45], p = P(a), q = P(b), l = Math.hypot(q[0] - p[0], q[1] - p[1]) + .1, ox = -(a.nx + b.nx) / 2, oz = -(a.nz + b.nz) / 2, ry = Math.atan2(ox, oz), cx = (p[0] + q[0]) / 2, cz = (p[1] + q[1]) / 2; for (const [y, h, d] of [[F - .06, .14, .1], [F + 4.55, .16, .1], [TOP - .75, .2, .16], [TOP - .3, .16, .42], [TOP - .14, .16, .62]]) B.box(M.trim, cx + ox * d / 2, y + h / 2, cz + oz * d / 2, l + d * .12, h, d, ry); B.box(M.trim, cx - ox * .1, TOP + .94, cz - oz * .1, l, .14, .3, ry); B.box(M.trim, cx - ox * .1, TOP + .1, cz - oz * .1, l, .2, .3, ry); for (const k of [-.25, .25]) B.cyl(M.trim, cx - ox * .1 + oz * k * l, TOP + .2, cz - oz * .1 - ox * k * l, .06, .06, .68, 6); if (i) seg(p[0], p[1], q[0], q[1]); }
    const g = new T.CircleGeometry(1, 48); g.scale(O.a + .4, O.b + .4, 1); g.rotateX(-Math.PI / 2); B.add(M.roof, g, O.cx, TOP + .02, O.cz); }
  for (const x of [7.9, 12.3]) fakeWindow(x, F + 5.95, ZB - .02, Math.PI, 1.3, 2.1);
  for (const z of [-6, -2, 2, 6]) for (const k of [-1, 1]) { if (z === (k < 0 ? -6 : 2)) continue; fakeWindow(k * (X + .02), F + 6, z, k * Math.PI / 2, 1.3, 2.1); }
  // крыша, балюстрада, трубы
  B.floor(M.roof, -X, X, ZB, Z, TOP + .02);
  { const g = new T.CylinderGeometry(.62, 1, 1.5, 4, 1); g.rotateY(Math.PI / 4); g.scale(1.414, 1, 1.414); B.add(M.roof, g, 0, TOP + .75, 0, 0, 12.6, 1, 6.2); }
  const bal = (x0, z0, x1, z1, step = .36) => { const l = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; B.box(M.trim, cx, TOP + .1, cz, l, .2, .34, ry); B.box(M.trim, cx, TOP + .94, cz, l + .1, .14, .34, ry); const n = Math.round(l / step); for (let i = 0; i <= n; i++) { const t = i / n, px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t; i % 8 === 0 ? B.slab(M.trim, px, TOP + .2, pz, .4, .7, .4) : B.cyl(M.trim, px, TOP + .2, pz, .075, .055, .68, 6); } };
  const e = .15; bal(-X + e, Z - e, -5.9, Z - e); bal(5.9, Z - e, X - e, Z - e); bal(-X + e, -17.5 + e, -6.1 - e, -17.5 + e); bal(-6.1 - e, -17.5 + e, -6.1 - e, ZB + e); bal(-X + e, -17.5 + e, -X + e, ZB + e); bal(xb, ZB + e, X - e, ZB + e); bal(-X + e, ZB + e, -X + e, Z - e); bal(X - e, ZB + e, X - e, Z - e);
  for (const x of [-10.5, 10.5]) for (const z of [-3, 3]) { B.slab(M.facade, x, TOP + .6, z, 1.5, 2.3, .8); B.slab(M.trim, x, TOP + 2.9, z, 1.7, .15, 1); }
  // фасады западного и восточного корпусов
  for (const k of [-1, 1]) {
    const a = k * 30.5, b = k * 56.5, L = Math.min(a, b), R2 = Math.max(a, b), xs = k < 0 ? WX : EX, low = k < 0 ? TALL : VIT, back = k < 0 ? [-52, -44].map(x => [x, 1.4, .8, 3.5]) : [44, 52].map(x => [x, 1.7, 3.6, 7.4]), side = [[-2, k < 0 ? 1.7 : 2.2, low.v0, low.v1], [5, k < 0 ? 1.7 : 2.2, low.v0, low.v1], ...[-14.5, -9.5].map(z => k < 0 ? [z, 1.4, .8, 3.5] : [z, 1.7, 3.6, 7.4]), ...(k > 0 ? [[-2, 1.4, 5.9, 8.1], [5, 1.4, 5.9, 8.1]] : [])];
    ext([L, Z], [R2, Z], [...xs.map(x => [x, k < 0 ? 1.7 : 2.2, low.v0, low.v1]), ...(k > 0 ? xs.map(x => [x, 1.4, 5.9, 8.1]) : [])]);
    const inner = [[k < 0 ? -2.5 : .7, 1.9, 0, 3], [-7, 1.6, 5.16, 8.1]]; k < 0 ? ext([R2, Z], [R2, -18.5], inner) : ext([L, -18.5], [L, Z], inner); k < 0 ? ext([L, -18.5], [L, Z], side) : ext([R2, Z], [R2, -18.5], side); ext([R2, -18.5], [L, -18.5], [...back, [k * 35.25, 2.2, 3.7, 7.9]]);
    if (k < 0) { for (const x of [-52, -44]) fakeWindow(x, F + 5.95, -18.52, Math.PI, 1.3, 2.1); for (const z of [-14.5, -9.5]) fakeWindow(-56.52, F + 5.95, z, -Math.PI / 2, 1.3, 2.1); }
    B.floor(M.roof, L, R2, -18.5, Z, TOP + .02); bal(L, Z - .15, R2, Z - .15, .8); bal(L, -18.35, R2, -18.35, .8); bal(L + .15, -18.5, L + .15, Z, .8); bal(R2 - .15, -18.5, R2 - .15, Z, .8);
    for (const x of [30.95, 41.9, 46.2, 56.05]) { B.slab(M.trim, k * x, F, Z + .08, .8, 7.3 + UP, .2); B.slab(M.trim, k * x, F + 7 + UP, Z + .1, 1, .3, .3); }
    { const g = new T.CylinderGeometry(.6, 1, 1.4, 4, 1); g.rotateY(Math.PI / 4); g.scale(1.414, 1, 1.414); B.add(M.roof, g, k * 43.5, TOP + .7, 1.5, 0, 10, 1, 5); }
    { const cx = k * 48, cz = -11.7; B.cyl(M.trim, cx, TOP, cz, 4.6, 4.5, 1, 32); const d = new T.SphereGeometry(4.3, 28, 9, 0, 6.2832, 0, Math.PI / 2); d.scale(1, .72, 1); B.add(M.copper, d, cx, TOP + 1, cz); B.ball(M.gold, cx, TOP + 4.3, cz, .3, 10); }
    // столкновения снаружи: земля и терраса
    seg(a, Z, b, Z); seg(b, Z, b, -18.5); seg(b, -18.5, a, -18.5); seg(a, -18.5, a, ZB);
    lvl = 1; for (const [z0, z1] of [[-8.5, -7.8], [-6.2, 8.5]]) seg(a, z0, a, z1); const dz = k < 0 ? -6 : 2; seg(k * X, -8.5, k * X, dz - .75); seg(k * X, dz + .75, k * X, 8.5); for (const z of [-8.15, 8.15]) bar(k * X, z, a, z, TER); lvl = 0;
    B.slab(M.hedge, k * 43.5, 0, 9.4, 24, .7, .9); boxes.push(k > 0 ? [31.5, 55.5, 8.5, 9.9] : [-55.5, -31.5, 8.5, 9.9], .7);
  }
  // портик
  B.box(M.plinth, 0, F / 2 - .02, 10.5, 12, F - .04, 4); B.floor(M.stone, -6, 6, 8.5, 12.5, F);
  for (let i = 0; i < 6; i++) B.slab(M.stone, 0, 0, 12.5 + (i + 1) * .467 / 2, 8, F - (i + 1) * .15 + .15 - .0, (i + 1) * .467);
  for (const k of [-1, 1]) { B.slab(M.plinth, k * 4.35, 0, 13.6, .7, F + .02, 2.6); B.slab(M.trim, k * 4.35, F, 13.6, .85, .1, 2.75); B.cyl(M.pot, k * 4.35, F + .1, 14.4, .2, .36, .5, 14); B.ball(M.hedge, k * 4.35, F + .85, 14.4, .42, 12); }
  const prof = [[0, 0], [.6, 0], [.6, .12], [.56, .16], [.56, .26], [.5, .32], [.46, .36], [.455, .4], [.45, 1.8], [.425, 4], [.38, 6.45 + UP], [.42, 6.5 + UP], [.42, 6.56 + UP], [.39, 6.6 + UP], [.4, 6.7 + UP], [.55, 6.95 + UP], [0, 6.95 + UP]].map(p => new T.Vector2(...p));
  const column = (x, z) => { B.add(M.trim, new T.LatheGeometry(prof, 22), x, F + .12, z); B.slab(M.trim, x, F, z, 1.3, .13, 1.3); B.slab(M.trim, x, F + 7.05 + UP, z, 1.12, .15, 1.12); for (const k of [-1, 1]) { const g = new T.TorusGeometry(.11, .055, 6, 14); B.add(M.trim, g, x + k * .46, F + 6.93 + UP, z + .42); } circles.push([x, z, .55]); };
  for (const x of [-4.95, -1.65, 1.65, 4.95]) column(x, 11.7);
  for (const x of [-4.95, 4.95]) { B.slab(M.trim, x, F, 8.62, .9, 7.2 + UP, .26); B.slab(M.trim, x, F + 6.9 + UP, 8.65, 1.1, .3, .36); }
  B.box(M.trim, 0, F + 7.6 + UP, 10.45, 11.3, .8, 3.9); B.box(M.trim, 0, F + 8.06 + UP, 10.5, 11.9, .16, 4.3); B.box(M.trim, 0, F + 8.2 + UP, 10.5, 12.3, .14, 4.6); for (let x = -5.7; x <= 5.71; x += .52) B.box(M.trim, x, F + 7.93 + UP, 12.5, .2, .13, .3);
  { const y = F + 8.27 + UP, tri = (w, h, d, z, m) => { const s = new T.Shape(); s.moveTo(-w, 0); s.lineTo(w, 0); s.lineTo(0, h); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); B.add(m, g, 0, y, z); }; tri(5.6, 1.95, 3.8, 8.5, M.facade);
    const a = Math.atan2(2.15, 6.15), l = Math.hypot(2.15, 6.15) + .12; for (const k of [-1, 1]) { const g = new T.BoxGeometry(l, .2, 4.6 + .0); g.rotateZ(-k * a); B.add(M.trim, g, k * 3.07, y + 1.13, 10.5); const g2 = new T.BoxGeometry(l * .97, .12, .3); g2.rotateZ(-k * a); B.add(M.trim, g2, k * 2.95, y + .96, 12.38); }
    { const g = new T.CylinderGeometry(.55, .55, .12, 28); g.rotateX(Math.PI / 2); B.add(M.trim, g, 0, y + .82, 12.32); const g2 = new T.CylinderGeometry(.42, .42, .06, 28); g2.rotateX(Math.PI / 2); B.add(M.fake, g2, 0, y + .82, 12.37); } }
  { const g = new T.CylinderGeometry(.13, .22, .5, 6); B.cyl(M.dark, 0, F + 4.65, 10.2, .012, .012, .25, 5); B.add(M.bulb, g, 0, F + 4.35, 10.2); B.box(M.dark, 0, F + 4.63, 10.2, .36, .06, .36); B.box(M.dark, 0, F + 4.08, 10.2, .24, .05, .24); }
  { // балкон
    B.box(M.trim, 0, F2 - .12, 9.75, 11, .24, 2.5); B.floor(M.stone, -5.5, 5.5, 8.5, 11, F2 + .005); for (const [x0, z0, x1, z1] of [[-5.4, 10.9, 5.4, 10.9], [-5.4, 8.6, -5.4, 10.9], [5.4, 8.6, 5.4, 10.9]]) { const l = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0); B.box(M.trim, (x0 + x1) / 2, F2 + 1, (z0 + z1) / 2, l + .1, .08, .12, ry); B.box(M.trim, (x0 + x1) / 2, F2 + .1, (z0 + z1) / 2, l, .06, .08, ry); const n = Math.round(l / .26); for (let i = 0; i <= n; i++) B.box(M.trim, x0 + (x1 - x0) * i / n, F2 + .5, z0 + (z1 - z0) * i / n, .035, .95, .035); }
    lvl = 1; bar(-5.4, 10.9, 5.4, 10.9, F2); bar(-5.4, 8.5, -5.4, 10.9, F2); bar(5.4, 8.5, 5.4, 10.9, F2); seg(-5.4, 8.5, -.8, 8.5); seg(.8, 8.5, 5.4, 8.5); Y = F2; chair(-3, 9.3, Math.PI, M.navy, false); chair(3, 9.3, Math.PI, M.navy, false); Y = F; lvl = 0; }
  // столкновения снаружи
  seg(-X, Z, -1, Z); seg(1, Z, X, Z); seg(-6.1, ZB, -xb, ZB); seg(xb, ZB, 6.1, ZB); for (const k of [-1, 1]) { bar(k * 6, 8.5, k * 6, 12.5, F, F, 0); bar(k * 6, 12.5, k * 4, 12.5, F, F, 0); seg(k * 4, 12.5, k * 4, 15); boxes.push(k > 0 ? [4, 4.7, 12.4, 14.9] : [-4.7, -4, 12.4, 14.9]); }

  // ---- двор ----
  const at = z => { B = z >= 0 ? Z_.front : Z_.rear; }, G = M.gravel;
  B = Z_.ext; { const sh = new T.Shape(Array.from({ length: 48 }, (_, i) => new T.Vector2(Math.cos(i * Math.PI / 24) * 300, Math.sin(i * Math.PI / 24) * 300))); for (const [x0, x1, z0, z1] of [[SW.x0, SW.x1, -18, SW.z0], [SE.x0, SE.x1, -18, SE.z0], [BASIN.x0, BASIN.x1, BASIN.z0, BASIN.z1]]) sh.holes.push(new T.Path([[x0, -z0], [x1, -z0], [x1, -z1], [x0, -z1]].map(p => new T.Vector2(...p)))); const g = new T.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i), p.getZ(i)); B.add(M.grass, g, 0, 0, 0); }
  const disc2 = (mat, x, z, a, b, y) => { const g = new T.CircleGeometry(1, 40), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * a, p.getY(i) * b); g.scale(a, b, 1); g.rotateX(-Math.PI / 2); B.add(mat, g, x, y, z); };
  at(1); B.floor(G, -2.8, 2.8, 15, 74, .02); B.floor(G, -62.5, 62.5, 15.6, 19, .025); disc2(G, 0, 50, 9.5, 9.5, .03); for (const k of [-1, 1]) { B.floor(G, k * 61 - 1.5, k * 61 + 1.5, 0, 16, .02); B.floor(G, k > 0 ? 2.8 : -26, k > 0 ? 26 : -2.8, 37, 39, .02); }
  at(-1); for (const k of [-1, 1]) B.floor(G, k * 61 - 1.5, k * 61 + 1.5, -26, 0, .02); B.floor(G, -62.5, 62.5, -28, -25, .022); B.floor(G, -1.5, 1.5, -45, -28, .02); B.floor(G, -41.5, -38.5, -33, -28, .02); B.floor(G, 25.5, 28.5, -38, -28, .02);
  const post = (x, z) => { at(z); B.cyl(M.dark, x, 0, z, .12, .05, 2.6, 8); B.add(M.bulb, new T.CylinderGeometry(.17, .11, .36, 6), x, 2.82, z); B.cyl(M.dark, x, 3, z, .22, .02, .16, 6); circles.push([x, z, .15]); };
  for (const k of [-1, 1]) for (const z of [19.6, 32.6, 42, 58, 66]) post(k * (z > 40 && z < 60 ? 10.4 : 3.4), z); for (const [x, z] of [[-33, -23], [33, -23], [-58.6, -22], [58.6, -22], [-58.6, 12], [58.6, 12], [-3, -36], [3, -36], [-43, -29], [30, -31]]) post(x, z);
  // скамьи: yaw куда смотрит сидящий
  const bench = (x, z, a) => { at(z); const c = Math.cos(a), s = Math.sin(a), b = (m, dx, y, dz, w, h, d) => B.slab(m, x + dx * c + dz * s, y, z - dx * s + dz * c, w, h, d, a); for (const j of [-.14, .02, .18]) b(M.wood, 0, .42, j, 1.9, .05, .13); for (const j of [.55, .74]) b(M.wood, 0, j, .27, 1.9, .13, .04); for (const k of [-.8, .8]) { b(M.dark, k, 0, 0, .07, .42, .46); b(M.dark, k, .4, .3, .06, .5, .04); }
    const w = Math.abs(c) * 1.9 + Math.abs(s) * .6, d = Math.abs(s) * 1.9 + Math.abs(c) * .6; solid(x, z, w, d, .5); for (const k of [-.45, .45]) seat(x + k * c, z - k * s, a, .5); };
  for (const k of [-1, 1]) { bench(k * 8.2, 45.2, k > 0 ? 2.1 : -2.1); bench(k * 8.2, 54.8, k > 0 ? 1.05 : -1.05); bench(k * 4, 64, k * Math.PI / 2); }
  const fount = (x, z, s) => { at(z); B.cyl(M.stone, x, 0, z, 2.7 * s, 2.7 * s, .5, 32); B.cyl(M.water, x, .38, z, 2.45 * s, 2.45 * s, .15, 32); B.cyl(M.stone, x, .5, z, .3 * s, .22 * s, .9 * s, 14); B.cyl(M.stone, x, .45 + .9 * s, z, .35 * s, 1 * s, .22, 24); B.cyl(M.water, x, .6 + .9 * s, z, .92 * s, .92 * s, .09, 24); circles.push([x, z, 2.7 * s]); };
  for (const k of [-1, 1]) { fount(k * 11.5, 26, 1); B.cyl(M.stone, k * 11.5, 1.55, 26, .13, .1, .6, 10); B.ball(M.stone, k * 11.5, 2.25, 26, .16, 10); }
  fount(0, 50, 1.7); B.cyl(M.stone, 0, 2, 50, .3, .2, 1, 12); B.cyl(M.stone, 0, 2.9, 50, .25, .95, .18, 22); B.cyl(M.water, 0, 3.02, 50, .87, .87, .08, 22); B.ball(M.gold, 0, 3.3, 50, .3, 14);
  { const jet = (x, y, z, a, R0, h) => { for (let i = 0; i < 9; i++) { const t = i / 8; B.ball(M.spray, x + Math.cos(a) * R0 * t, y + h * 4 * t * (1 - t), z + Math.sin(a) * R0 * t, .05 + t * .03, 5); } }; for (let i = 0; i < 10; i++) jet(0, 2.2, 50, i * .628, 3.4, 1.3); for (const k of [-1, 1]) for (let i = 0; i < 6; i++) jet(k * 11.5, 1.6, 26, i * 1.047, 1.8, .8); }
  for (const k of [-1, 1]) {
    B.slab(M.hedge, k * 3.4, 0, 26, .6, .55, 12); boxes.push(k > 0 ? [3.1, 3.7, 20, 32] : [-3.7, -3.1, 20, 32], .55); B.slab(M.hedge, k * 10.2, 0, 9.4, 7.6, .7, .9); boxes.push(k > 0 ? [6.4, 14, 8.5, 9.9] : [-14, -6.4, 8.5, 9.9], .7);
    for (let i = 0; i < 22; i++) B.ball(i % 2 ? M.flower : M.flower2, k * (6.7 + i * .33), .2 + r() * .1, 10.15 + r() * .22, .13, 6);
  }
  { // розарий справа перед домом
    const cx = 32, cz = 38; at(1); B.floor(G, cx - 7, cx + 7, cz - 7, cz + 7, .024); for (const i of [-1, 1]) for (const j of [-1, 1]) { const x = cx + i * 3.7, z = cz + j * 3.7; B.slab(M.hedge, x, 0, z, 4.6, .32, 4.6); solid(x, z, 4.6, 4.6, .32); for (let n = 0; n < 42; n++) B.ball(n % 3 ? ((i + j) ? M.flower : n % 2 ? M.rosePink : M.paper) : M.leaf2, x + (r() - .5) * 4.1, .38 + r() * .22, z + (r() - .5) * 4.1, .14 + r() * .06, 5); }
    B.cyl(M.stone, cx, 0, cz, .5, .34, .95, 14); B.cyl(M.gold, cx, .95, cz, .42, .42, .03, 20); B.box(M.dark, cx, 1.1, cz, .02, .28, .34); circles.push([cx, cz, .5]); for (const k of [-1, 1]) bench(cx, cz + k * 7.6, k > 0 ? 0 : Math.PI);
  }
  { // большие шахматы слева перед домом
    const cx = -32, cz = 38, q = 1.5, y = .04; at(1); B.slab(M.stone, cx, 0, cz, 13, .03, 13); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) B.floor((i + j) % 2 ? M.dark : M.trim, cx + (i - 4) * q, cx + (i - 3) * q, cz + (j - 4) * q, cz + (j - 3) * q, y);
    const pawn = new T.LatheGeometry([[0, 0], [.42, 0], [.42, .1], [.2, .25], [.14, .75], [.24, .8], [.12, .88], [.27, 1.05], [.2, 1.28], [0, 1.36]].map(p => new T.Vector2(...p)), 10), big = [1.35, 1.2, 1.25, 1.55, 1.7, 1.25, 1.2, 1.35];
    for (let i = 0; i < 8; i++) for (const [j, m] of [[0, M.dark], [1, M.dark], [6, M.paper], [7, M.paper]]) { const x = cx + (i - 3.5) * q, z = cz + (j - 3.5) * q, s = j % 7 ? 1 : big[i]; if (i === 3 && j === 6) { B.add(m, pawn, x, y, z - 2 * q); circles.push([x, z - 2 * q, .4]); continue; } B.add(m, pawn, x, y, z, 0, 1, s, 1); if (!(j % 7)) { if (i === 4) { B.box(M.gold, x, y + 1.36 * s + .14, z, .08, .34, .08); B.box(M.gold, x, y + 1.36 * s + .17, z, .24, .08, .08); } else if (i === 3) B.ball(M.gold, x, y + 1.36 * s + .06, z, .12, 8); else if (i === 0 || i === 7) B.cyl(m, x, y + 1.36 * s - .16, z, .24, .28, .24, 8); } circles.push([x, z, .42]); }
    bench(cx + 7.6, cz, Math.PI / 2); bench(cx - 7.6, cz, -Math.PI / 2);
  }
  { // беседка
    at(-1); B.cyl(M.stone, 0, 0, -48, 4.3, 4.1, .3, 36); for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4, x = Math.cos(a) * 3.5, z = -48 + Math.sin(a) * 3.5; B.cyl(M.trim, x, .3, z, .2, .16, 3, 12); B.slab(M.trim, x, .3, z, .5, .14, .5); B.slab(M.trim, x, 3.2, z, .46, .12, .46); circles.push([x, z, .24]); } { const g = new T.CylinderGeometry(4, 4, .4, 36); B.add(M.trim, g, 0, 3.5, -48); const d = new T.SphereGeometry(3.8, 28, 9, 0, 6.2832, 0, Math.PI / 2); d.scale(1, .62, 1); B.add(M.copper, d, 0, 3.68, -48); } B.ball(M.gold, 0, 6.2, -48, .22, 12);
    Y = .3; for (const k of [-1, 1]) { const x = k * 1.9; B.slab(M.stone, x, .72, -48, .5, .08, 1.9); for (const j of [-.7, .7]) B.slab(M.stone, x, .3, -48 + j, .4, .42, .2); solid(x, -48, .5, 1.9, .5); for (const j of [-.45, .45]) seat(x, -48 + j, k * Math.PI / 2, .5); } Y = F;
  }
  const duck = (x, y, z, a, s, m = M.paper) => { const c = Math.cos(a), q = Math.sin(a), b = (mm, f, h, rad, sx = 1, sy = 1, sz = 1) => { const g = new T.SphereGeometry(rad, 10, 7); g.scale(sx, sy, sz); B.add(mm, g, x + f * q * s, y + h * s, z + f * c * s, a, s, s, s); }; b(m, 0, .16, .24, .8, .7, 1.25); b(m, -.3, .24, .1, .8, .6, 1.3); b(m, .22, .42, .13); b(M.beak, .37, .4, .06, 1, .5, 1.4); if (m !== M.gold) for (const k of [-1, 1]) B.ball(M.dark, x + (.3 * q + k * .08 * c) * s, y + .46 * s, z + (.3 * c - k * .08 * q) * s, .022 * s, 5); };
  { // пруд с утками
    at(-1); const cx = 34, cz = -47; disc2(M.stone, cx, cz, 13.6, 9.1, .03); disc2(M.water, cx, cz, 13, 8.5, .06); const n = 26, P = i => { const a = i / n * 6.2832; return [cx + Math.cos(a) * 13.4, cz + Math.sin(a) * 8.9]; }; for (let i = 0; i < n; i++) { const a = P(i), b = P(i + 1); bar(...a, ...b, 0, 0, .55); for (let j = 0; j < 2; j++) { const t = (j + r() * .8) / 2; B.add(M.stone, new T.IcosahedronGeometry(.28 + r() * .25, 0), a[0] + (b[0] - a[0]) * t, .08, a[1] + (b[1] - a[1]) * t, r() * 6); } }
    for (const [x, z, a, s] of [[29, -44, .6, 1], [30.4, -45, .8, .6], [30.9, -45.9, .7, .6], [31.5, -46.6, .9, .6], [38, -49, 3.4, 1.1], [41, -45, 4.6, 1], [34, -51, 1.8, 1]]) duck(x, .08, z, a, s * 1.5, s < .8 ? M.flower2 : M.paper);
    for (let i = 0; i < 9; i++) { const a = r() * 6.28, q = .35 + r() * .5; B.cyl(M.leaf2, cx + Math.cos(a) * 11 * q, .07, cz + Math.sin(a) * 7 * q, .4, .4, .015, 10); if (i % 3 === 0) B.ball(M.rosePink, cx + Math.cos(a) * 11 * q, .16, cz + Math.sin(a) * 7 * q, .13, 7); } for (let i = 0; i < 22; i++) { const a = 2.2 + r() * 2.4, x = cx - Math.cos(a) * 12.2, z = cz + Math.sin(a) * 7.9; B.cyl(M.leaf, x, 0, z, .03, .01, 1 + r() * .7, 4); }
    bench(27, -36, 0); bench(23.4, -38.2, .5);
  }
  { // лабиринт из изгороди, в середине золотая утка
    at(-1); const N = 7, q = 3.4, x0 = -40 - N * q / 2, z0 = -32 - N * q, seen = Array(N * N).fill(false), wV = Array.from({ length: N }, () => Array(N + 1).fill(true)), wH = Array.from({ length: N + 1 }, () => Array(N).fill(true)); B.floor(G, x0, x0 + N * q, z0, z0 + N * q, .018);
    const go = (c, d) => { seen[d * N + c] = true; const m = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(v => [r(), v]).sort((a, b) => a[0] - b[0]); for (const [, [i, j]] of m) { const C = c + i, D = d + j; if (C < 0 || D < 0 || C >= N || D >= N || seen[D * N + C]) continue; if (i) wV[d][Math.max(c, C)] = false; else wH[Math.max(d, D)][c] = false; go(C, D); } }; go(3, 3); wH[N][3] = false; for (const [d, c] of [[1, 2], [4, 5], [5, 2]]) wV[d][c] = false;
    const hw = (x, z, w, d) => { B.slab(M.hedge, x, 0, z, w, 2.05, d); solid(x, z, w, d); };
    for (let d = 0; d < N; d++) for (let c = 0; c <= N;c++) if (wV[d][c]) hw(x0 + c * q, z0 + (d + .5) * q, .7, q + .7); for (let d = 0; d <= N; d++) for (let c = 0; c < N; c++) if (wH[d][c]) hw(x0 + (c + .5) * q, z0 + d * q, q - .7, .7);
    const mx = -40, mz = z0 + 3.5 * q; B.slab(M.stone, mx, 0, mz, .8, .75, .8); duck(mx, .75, mz, .3, 1.7, M.gold); solid(mx, mz, .8, .8);
  }
  // ограда и ворота
  { const pil = (x, z, s = 1) => { at(z); B.slab(M.plinth, x, 0, z, .8 * s, 2.5 * s, .8 * s); B.slab(M.trim, x, 2.5 * s, z, 1 * s, .16, 1 * s); B.ball(M.trim, x, 2.5 * s + .4, z, .3 * s, 10); }, run = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 9), ry = Math.atan2(-(bz - az), bx - ax); for (let i = 0; i < n; i++) { const X0 = ax + (bx - ax) * i / n, Z0 = az + (bz - az) * i / n, X1 = ax + (bx - ax) * (i + 1) / n, Z1 = az + (bz - az) * (i + 1) / n, cx = (X0 + X1) / 2, cz = (Z0 + Z1) / 2; pil(X0, Z0); at(cz); B.slab(M.plinth, cx, 0, cz, l / n, .45, .4, ry); for (const y of [.6, 1.95]) B.box(M.dark, cx, y, cz, l / n, .06, .05, ry); for (let k = 1; k < 16; k++) { const t = k / 16; B.cyl(M.dark, X0 + (X1 - X0) * t, .45, Z0 + (Z1 - Z0) * t, .025, .02, 1.75, 4); } } };
    const { x0, x1, z0, z1 } = EST; run(-3.6, z1, x0, z1); run(x0, z1, x0, z0); run(x0, z0, x1, z0); run(x1, z0, x1, z1); run(x1, z1, 3.6, z1); for (const k of [-1, 1]) { pil(k * 3.6, z1, 1.35); at(1); B.add(M.bulb, new T.SphereGeometry(.3, 12, 8), k * 3.6, 4.05, z1); for (const y of [.35, 2.1]) B.box(M.dark, k * 1.6, y, z1, 3.05, .08, .08); for (let i = 0; i <= 12; i++) { const x = k * (.08 + i * .255); B.cyl(M.dark, x, .15, z1, .03, .025, 2.5 + .75 * (1 - i / 12), 5); B.ball(M.gold, x, 2.72 + .75 * (1 - i / 12), z1, .055, 6); } } }
  // деревья
  const tree = (x, z, s) => { at(z); B.cyl(M.trunk, x, 0, z, .24 * s, .15 * s, 2.6 * s, 7); const m = r() > .5 ? M.leaf : M.leaf2; for (let i = 0; i < 4; i++) { const a = i * 2.1 + r(), q = i ? 1.05 * s : 0, g = new T.IcosahedronGeometry((i ? 1.3 : 1.7) * s, 1); B.add(m, g, x + Math.cos(a) * q, (3.4 + (i ? r() * 1.4 : 1.1)) * s, z + Math.sin(a) * q, r() * 6); } circles.push([x, z, .3 * s]); };
  const fir = (x, z, s) => { at(z); B.cyl(M.trunk, x, 0, z, .2 * s, .16 * s, 1 * s, 6); for (let i = 0; i < 4; i++) B.add(M.fir, new T.ConeGeometry((1.7 - i * .36) * s, 1.9 * s, 9), x, (1.6 + i * 1.12) * s, z, r()); circles.push([x, z, .3 * s]); };
  const busy = [[-65, 65, -29, 21], [-6, 6, 14, 74], [-11, 11, 39, 61], [-42, -22, 28, 48], [22, 42, 27, 49], [-16, 16, 21, 31], [-44, 39, -30, -23], [-6, 6, -55, -20], [-54, -26, -58, -28], [18, 50, -58, -34], [-28, 28, 35, 41]], put = [];
  for (let i = 0; i < 900 && put.length < 62; i++) { const x = EST.x0 + 4 + r() * 136, z = EST.z0 + 4 + r() * 138; if (busy.some(b => x > b[0] - 2 && x < b[1] + 2 && z > b[2] - 2 && z < b[3] + 2) || put.some(p => Math.hypot(p[0] - x, p[1] - z) < 6)) continue; put.push([x, z]); (r() > .72 ? fir : tree)(x, z, 1.15 + r() * .6); }
  for (let i = 0; i < 76; i++) { const a = i / 76 * 6.283, d = 1 / Math.max(Math.abs(Math.cos(a)) / 72, Math.abs(Math.sin(a)) / 73) + 9 + r() * 12, z = 1 + Math.sin(a) * d; at(z); B.add(r() > .5 ? M.leaf : M.hedge, new T.IcosahedronGeometry(5 + r() * 3.4, 1), Math.cos(a) * d, 2.4 + r() * 2, z, r() * 6); }
  // ---------- обстановка новых залов ----------
  Y = F; Q = H; lvl = 0; const extra = [], books3w = (() => {
    const q = rng(77), C = Math.cos, S = Math.sin, pick = a => a[q() * a.length | 0];
    stairwell(SW, Z_.sw, -1); stairwell(SE, Z_.se, 1);
    // надпись на стене или табличка
    const sign = (text, x, y, z, ry, w, h, bg = '#1d1a16', fg = '#f0d58a', font = '700 {s}px Georgia, serif', block) => { const W = 1024, HH = Math.round(1024 * h / w), t = tex(W, HH, g => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, HH); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(20, 20, W - 40, HH - 40); } const ln = text.split('\n'); let s = HH / ln.length * .56; g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; for (; s > 12; s -= 3) { g.font = font.replace('{s}', s | 0); if (ln.every(l => g.measureText(l).width < W - 110)) break; } ln.forEach((l, i) => g.fillText(l, W / 2, HH / 2 + (i - (ln.length - 1) / 2) * s * 1.3)); }, 1); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; const m = new T.MeshLambertMaterial({ map: t }); B.add(m, new T.PlaneGeometry(w, h), x + S(ry) * .03, y, z + C(ry) * .03, ry); if (block) { const u = block.uOf(x, z); block.block.push({ u0: u - w / 2 - .1, u1: u + w / 2 + .1, v0: y - Y - h / 2 - .1, v1: y - Y + h / 2 + .1 }); } };
    const bench2 = (x, z, a, mat = M.leather, w = 2) => { const c = Math.abs(C(a)), s = Math.abs(S(a)); shadow(x, z, w * c + 1.2 * s, w * s + 1.2 * c); rb(mat, x, Y + .36, z, w * c + .7 * s, .14, w * s + .7 * c); legs(M.gold, x, z, (w - .1) * c + .64 * s, (w - .1) * s + .64 * c, .37); solid(x, z, w * c + .7 * s, w * s + .7 * c, .5); for (const k of [-.5, .5]) seat(x + k * C(a), z - k * S(a), a, .5); };
    const zone = (z_, y, h, l) => { B = z_; Y = y; Q = h; lvl = l; };

    // бальный зал
    zone(Z_.pw, F, SKYH, 0); lamp(-46, 1.5, 2.4); lamp(-37, 1.5, 1.9);
    { const cx = -42.5, cz = 1.5; B.floor(M.redEdge, cx - 6.2, cx + 6.2, cz - 4.3, cz + 4.3, Y + .008); B.floor(M.marble, cx - 6, cx + 6, cz - 4.1, cz + 4.1, Y + .014);
      for (const x of [-52.6, -46.3, -37.4, -32.6]) for (const z of [-4, 7]) { if (z < 0 && x === -46.3) continue; B.slab(M.trim, x, Y, z, .95, .2, .95); B.cyl(M.trim, x, Y + .2, z, .36, .31, 7.9, 18); B.slab(M.gold, x, Y + 8.05, z, .8, .12, .8); B.slab(M.trim, x, Y + 8.17, z, .95, .93, .95); circles.push([x, z, .46]); nearWall(x, z, .5, SKYH); }
      // сцена с троном
      B.slab(M.wood, -53.75, Y, 1.5, 4.5, .4, 12.96); B.slab(M.red, -53.7, Y + .4, 1.5, 4.2, .012, 1.7); B.slab(M.gold, -51.5, Y + .3, 1.5, .05, .1, 12.96); const y = Y + .4, x = -54.9, z = 1.5;
      B.slab(M.gold, x, y, z, 1.1, .3, 1.2); rb(M.curtainRed, x + .05, y + .3, z, .9, .18, .95); rb(M.curtainRed, x - .42, y + .45, z, .16, 1.5, .95); B.slab(M.gold, x - .54, y, z, .12, 2.35, 1.2); for (const k of [-1, 1]) { B.slab(M.gold, x + .02, y + .3, z + k * .54, .95, .42, .13); B.ball(M.gold, x + .5, y + .78, z + k * .54, .1, 8); B.ball(M.gold, x - .54, y + 2.42, z + k * .5, .11, 8); } for (let i = 0; i < 5; i++) B.add(M.gold, new T.ConeGeometry(.09, .32, 6), x - .54, y + 2.5, z + (i - 2) * .2); boxes.push([x - .6, x + .5, z - .6, z + .6], .48); seats.push({ x: x + .08, z, yaw: -Math.PI / 2, h: .48, out: [x + 1.1, z], lv: 0 }); ball.w.block.push({ u0: 5, u1: 8, v0: 0, v1: 3.2 });
      for (const k of [-1, 1]) { B.cyl(M.pot, -54.6, y, z + k * 2.2, .24, .3, .5, 12); for (let i = 0; i < 12; i++) B.ball(i % 3 ? M.leaf : M.flower2, -54.6 + (q() - .5) * .6, y + .7 + q() * .8, z + k * 2.2 + (q() - .5) * .6, .16, 6); circles.push([-54.6, z + k * 2.2, .34]); }
      // колонки и пульт оркестра
      for (const k of [-1, 1]) { B.slab(M.dark, -53.2, y, z + k * 5.4, .8, 1.5, .7); for (const [h, rr] of [[.45, .27], [1.05, .19]]) { const g = new T.CylinderGeometry(rr, rr, .04, 16); g.rotateZ(Math.PI / 2); B.add(M.stone, g, -52.79, y + h, z + k * 5.4); } solid(-53.2, z + k * 5.4, .8, .7); }
      for (const xx of [-49.4, -43, -40.3, -34.8]) bench2(xx, 6.9, 0, M.curtainRed); bench2(-41.8, -4.2, Math.PI, M.curtainRed); }
    // зал книги
    zone(Z_.pw, F, H, 0); lamp(-48, -11.7, 1.4); rugAt(-48, -11.7, 6, 7);
    for (const [x, z, w, ry] of [[-40, -10.4, 3.3, -Math.PI / 2], [-40, -14.6, 3.6, -Math.PI / 2], [-48, -18, 5.4, 0], [-54.2, -5.5, 2.6, Math.PI], [-50.4, -5.5, 3.6, Math.PI], [-42.6, -5.5, 3.4, Math.PI]]) { bookcase(x, z, w, ry); const W = ry === 0 ? book.n : ry === Math.PI ? book.s : book.e, u = W.uOf(x, z); W.block.push({ u0: u - w / 2 - .1, u1: u + w / 2 + .1, v0: 0, v1: 3.5 }); }
    { // пюпитр с большой книгой
      const x = BOOK.x, z = BOOK.z - .95; B.cyl(M.stone, x, Y, z, 1.15, 1.05, .16, 28); B.cyl(M.wood, x, Y + .16, z, .34, .2, .74, 16); B.cyl(M.gold, x, Y + .86, z, .26, .3, .05, 16); circles.push([x, z, .62]);
      const tilt = (mat, geo, dx, dy, dz) => { geo.translate(dx, dy, dz); geo.rotateX(.42); B.add(mat, geo, x, Y + 1.05, z); }; tilt(M.wood, new T.BoxGeometry(1.5, .05, 1), 0, 0, 0); tilt(M.curtainRed, new T.BoxGeometry(1.36, .03, .9), 0, .04, 0);
      for (const k of [-1, 1]) { tilt(M.paper, new T.BoxGeometry(.62, .09, .82), k * .325, .1, 0); for (let i = 0; i < 9; i++) tilt(M.leather, new T.BoxGeometry(.44 - (i % 3) * .06, .004, .016), k * .325, .148, -.3 + i * .075); } tilt(M.gold, new T.BoxGeometry(.05, .012, 1), .02, .152, .06);
      for (const k of [-1, 1]) { B.cyl(M.gold, x + k * 1.5, Y, z, .2, .03, 1.25, 12); B.cyl(M.trim, x + k * 1.5, Y + 1.25, z, .035, .035, .2, 8); B.ball(M.bulb, x + k * 1.5, Y + 1.5, z, .05, 8); circles.push([x + k * 1.5, z, .2]); } }
    sign('«Сегодня — это раньше, чем завтра»', -56, Y + 2.35, -12, Math.PI / 2, 2.6, 1.2, '#2a2016', '#f0d58a', 'italic 700 {s}px Georgia, serif', book.w);
    armchair(-52.4, -9, -2.2, M.leather); armchair(-52.4, -14.4, -.95, M.leather); armchair(-43.4, -14.4, .95, M.leather); plant(-55.4, -17.3); plant(-40.7, -17.3);
    // звёздный зал
    zone(Z_.ob, F2, H2, 1);
    { const x = -51.5, z = -11.7; for (let i = 0; i < 3; i++) { const g = new T.CylinderGeometry(.035, .05, 1.35, 8); g.rotateZ(.38); B.add(M.wood, g, x + C(i * 2.094) * .28, Y + .62, z - S(i * 2.094) * .28, i * 2.094); } const g = new T.CylinderGeometry(.14, .19, 1.9, 18); g.rotateX(Math.PI / 2 - .55); B.add(M.gold, g, x, Y + 1.55, z); const g2 = new T.CylinderGeometry(.21, .21, .16, 18); g2.rotateX(Math.PI / 2 - .55); B.add(M.dark, g2, x, Y + 2.03, z - .8); circles.push([x, z, .7]); shadow(x, z, 2, 2); }
    { const cx = -46, cz = -12, pl = [[0, .5, M.neonY], [1.1, .1, M.stone], [1.6, .16, M.beak], [2.2, .17, M.globe], [2.8, .13, M.red], [3.6, .36, M.wood], [4.5, .3, M.redEdge]]; B.cyl(M.dark, cx, Y + 2.9, cz, .012, .012, 1.1, 5); pl.forEach(([d, rad, m], i) => { const a = i * 2.3, px = cx + C(a) * d, pz = cz + S(a) * d; B.ball(m, px, Y + 2.75, pz, rad, 18); if (i) { const t = new T.TorusGeometry(d, .008, 4, 56); t.rotateX(Math.PI / 2); B.add(M.gold, t, cx, Y + 2.75, cz); } if (i === 6) { const t = new T.TorusGeometry(.5, .05, 3, 32); t.rotateX(Math.PI / 2 - .4); B.add(M.paper, t, px, Y + 2.75, pz); } }); }
    for (const [x, z, m] of [[-47.5, -9, M.cushion], [-45.6, -9.4, M.curtainRed], [-43.8, -10.4, M.curtain], [-48.8, -14.6, M.sofa], [-46.6, -15.2, M.cushion], [-44.4, -14.8, M.rosePink]]) { shadow(x, z, 1.5, 1.5); const g = new T.SphereGeometry(.58, 16, 10); g.scale(1, .62, 1); B.add(m, g, x, Y + .3, z); circles.push([x, z, .5], .46); seat(x, z, null, .46, [x, z + .95]); }
    sign('Звёзды сегодня бесплатно', -56, Y + 2.2, -11.7, Math.PI / 2, 3.4, .7, '#10152c', '#ffe9a8', undefined, obs.w); plant(-55.4, -6.3); plant(-55.4, -17.3); plant(-40.6, -17.3);

    // бассейн
    zone(Z_.pe, F, H, 0); lamp(38.5, -3.8); lamp(49, 6.9);
    for (const x of [38, 41.2, 44.4, 47.6]) { const z = -3.9; shadow(x, z, 1, 2.2); B.slab(M.wood, x, Y + .22, z, .72, .07, 1.9); rb(M.paper, x, Y + .29, z + .15, .66, .1, 1.5); { const g = new T.BoxGeometry(.66, .1, .75); g.translate(0, 0, -.36); g.rotateX(.75); B.add(M.paper, g, x, Y + .36, z - .5); } legs(M.wood, x, z, .7, 1.8, .22); solid(x, z, .72, 1.9, .4); seat(x, z + .1, Math.PI, .4, [x, z + 1.35]); }
    for (const [x, z, m] of [[42, 3.6, M.flower], [48.5, -.8, M.flower2], [50.3, 4, M.rosePink]]) { const g = new T.TorusGeometry(.45, .16, 10, 24); g.rotateX(Math.PI / 2); B.add(m, g, x, Y - .06, z); }
    duck(46.4, Y - .22, 1.6, -.9, 3.1, M.flower2); circles.push([46.4, 1.6, 1.05]);
    for (const [x, z] of [[55.2, -4.2], [55.2, 7.2], [32, 7.2], [32, -4.2]]) plant(x, z); { const x = 54.2, z = 1.5; B.slab(M.stone, x, Y, z, 1.6, .42, .7); B.slab(M.navy, x - .3, Y + .42, z, 2.2, .06, .55); solid(x, z, 1.6, .7, .48); }
    sign('Не бегать. Прыгать можно', 45, Y + 2.35, -5, 0, 3.4, .75, '#0f4a63', '#f2fbff', '700 {s}px system-ui, sans-serif', pool.n);
    // паркур-зал: ящики выше и выше, наверху утка
    zone(Z_.pe, F, SKYH, 0); lamp(44.5, -11.7, 1.9); const steps = [[42, -9.6, 1.7, .7], [41.5, -12.3, 1.6, 1.4], [41.6, -15.4, 1.7, 2.1], [44.6, -16.6, 1.5, 2.8], [48, -16.8, 1.4, 3.5], [51.2, -16.6, 1.4, 4.2], [54.2, -16.2, 2.4, 4.9]], sc = [M.red, M.flower2, M.leaf2, M.cushion, M.beak, M.rosePink, M.gold];
    steps.forEach(([x, z, w, h], i) => { shadow(x, z, w + .9, w + .9); B.slab(i % 2 ? M.wood : M.stone, x, Y, z, w, h - .12, w); B.slab(sc[i], x, Y + h - .12, z, w + .06, .12, w + .06); solid(x, z, w, w, h); nearWall(x, z, w * .75, h + 2); }); duck(54.6, Y + 4.9, -16.7, -2.4, 1.7, M.gold); circles.push([54.6, -16.7, .4]);
    { const [x, z, R0, h] = TRAMP; shadow(x, z, 4.6, 4.6); B.cyl(M.rubber, x, Y + h - .06, z, R0 - .16, R0 - .16, .05, 32); { const t = new T.TorusGeometry(R0, .11, 8, 36); t.rotateX(Math.PI / 2); B.add(M.curtainBlue, t, x, Y + h - .04, z); } for (let i = 0; i < 8; i++) { const a = i * .785; B.cyl(M.stone, x + C(a) * R0, Y, z + S(a) * R0, .035, .035, h - .06, 6); } circles.push([x, z, R0], h); }
    { const x = 55.9, z = -7; B.slab(M.trim, x - .06, Y + 2.7, z, .08, 1.1, 1.6); const t = new T.TorusGeometry(.26, .022, 6, 22); t.rotateX(Math.PI / 2); B.add(M.beak, t, x - .42, Y + 2.95, z); B.ball(M.beak, 54.6, Y + .13, -6.6, .13, 12); gym.e.block.push({ u0: gym.e.uOf(56, z) - 1, u1: gym.e.uOf(56, z) + 1, v0: 2, v1: 4.2 }); }
    { B.cyl(M.dark, 50.4, Y + 1.9, -12, .015, .015, 7.2, 5); B.cyl(M.leather, 50.4, Y + .75, -12, .22, .22, 1.2, 16); circles.push([50.4, -12, .26]); shadow(50.4, -12, 1, 1); } bench2(53.6, -10.9, -Math.PI / 2, M.navy);
    sign('Утка наверху. Допрыгни', 56, Y + 5.4, -12, -Math.PI / 2, 2.6, .62, '#7c2a28', '#ffe9a8', undefined, gym.e); B.floor(M.navy, 40.4, 55.6, -17.6, -5.9, Y + .01);
    // игровая
    zone(Z_.gm, F2, H2, 1); rugAt(49.5, 2, 5, 3.6); rugAt(38.8, 3.2, 4.6, 3.4); lamp(38, 1.5, .95); lamp(49, 1.5, .95);
    [[41.2, M.neonP], [42.5, M.neonB], [43.8, M.neonG], [45.1, M.neonY], [46.4, M.neonP]].forEach(([x, m], i) => { const z = -4.5; shadow(x, z, 1.3, 1.3); B.slab(M.dark, x, Y, z, .82, .95, .8); B.slab(M.dark, x, Y + .95, z - .22, .82, 1.05, .36); B.slab(m, x, Y + 1.72, z - .02, .78, .22, .05); { const g = new T.PlaneGeometry(.62, .5); g.rotateX(-.25); B.add(i % 2 ? M.screen2 : M.screen, g, x, Y + 1.35, z + .02); } B.ball(M.red, x - .18, Y + 1.06, z + .2, .045, 8); B.cyl(M.trim, x - .18, Y + .95, z + .2, .012, .012, .1, 5); for (const k of [.02, .14, .26]) B.ball(m, x + k, Y + .97, z + .22, .03, 6); solid(x, z, .84, .84); nearWall(x, z, .6, 2.1); });
    { const x = 49.5, z = 2; shadow(x, z, 3.6, 2.4); B.slab(M.wood, x, Y + .62, z, 2.7, .2, 1.5); B.slab(M.green, x, Y + .8, z, 2.46, .03, 1.26); legs(M.wood, x, z, 2.5, 1.3, .62, .14); for (let i = 0; i < 9; i++) B.ball(pick([M.red, M.flower2, M.navy, M.paper, M.beak]), x + .3 + (i % 3) * .1 + (i / 3 | 0) * .02, Y + .87, z - .1 + (i / 3 | 0) * .1, .04, 8); B.ball(M.paper, x - .7, Y + .87, z, .04, 8); solid(x, z, 2.7, 1.5, .84); }
    { const x = 38.8, z = 3.2; shadow(x, z, 3.6, 2.4); B.slab(M.navy, x, Y + .7, z, 2.7, .05, 1.5); legs(M.dark, x, z, 2.5, 1.3, .7); B.slab(M.paper, x, Y + .752, z, 2.7, .004, .03); B.slab(M.trim, x, Y + .75, z, .02, .16, 1.6); B.ball(M.paper, x + .6, Y + .78, z + .2, .03, 8); for (const k of [-1, 1]) B.cyl(k > 0 ? M.red : M.dark, x + k * 1.1, Y + .755, z + k * .3, .09, .09, .015, 14); solid(x, z, 2.7, 1.5, .76); }
    couch(53.4, 1.5, -Math.PI / 2, 2.4, M.navy, M.curtain); couch(51.6, 6.6, 0, 2.2, M.navy, M.curtain); { const x = 55.95; B.slab(M.dark, x - .06, Y + 1.15, 1.5, .08, 1.3, 2.3); const g = new T.PlaneGeometry(2.16, 1.16); B.add(M.screen, g, x - .11, Y + 1.8, 1.5, -Math.PI / 2); game.e.block.push({ u0: 5, u1: 8, v0: 0, v1: 2.7 }); }
    sign('Рекорд: 1 из 1', 50.5, Y + 2.3, -5, 0, 2.4, .6, '#221a3a', '#ff9ccc', '700 {s}px system-ui, sans-serif', game.n); plant(55.3, 7.3); plant(31.8, 7.3); plant(55.3, -4.3);

    // лестницы: растения и таблички
    for (const [z_, t, W, a, b] of [[Z_.sw, SW, wst, 'Книга и звёзды: налево', 'Вниз: подвал'], [Z_.se, SE, est, 'Паркур: направо', 'Вниз: подвал']]) { zone(z_, F, SKYH, 0); const cx = (t.x0 + t.x1) / 2; { const q0 = Q; Y = F2 - .1; Q = H; lamp(cx, -12, 1.35); Y = F; Q = q0; } sign(b, cx, F + 1.75, t.z1 + .17, 0, 2.4, .5, '#23211f', '#f4efe2', '700 {s}px system-ui, sans-serif'); sign(a, t.x0 + 2.05, F + 2.35, t.zs, Math.PI, 2.2, .5, '#23211f', '#f4efe2', '700 {s}px system-ui, sans-serif', W.s); }

    // террасы
    for (const k of [-1, 1]) { zone(Z_.ter, TER, H2, 1); B.slab(M.stone, k * 23, TER - .3, 0, 15, .304, 16.4);
      for (const x of [19.5, 26.5]) for (const z of [-3.2, 4]) { const X2 = k * x; B.cyl(M.dark, X2, Y, z, .3, .3, .05, 14); B.cyl(M.dark, X2, Y, z, .04, .04, 2.5, 6); B.cyl(M.trim, X2, Y + .7, z, .62, .62, .04, 22); { const g = new T.ConeGeometry(1.7, .6, 8, 1, true); B.add(z > 0 ? M.curtainRed : M.curtain, g, X2, Y + 2.55, z); } circles.push([X2, z, .6], .75); for (const [dx, a] of [[1.05, Math.PI / 2], [-1.05, -Math.PI / 2]]) chair(X2 + dx, z, a, M.navy); }
      for (const x of [17.4, 23, 28.6]) for (const z of [-7.6, 7.6]) { if (z < 0 && x > 28) continue; B.slab(M.stone, k * x, Y, z, 2.6, .5, .6); for (let i = 0; i < 9; i++) B.ball(pick([M.leaf, M.leaf2, M.flower, M.flower2, M.rosePink]), k * x + (i - 4) * .28, Y + .6 + q() * .12, z + (q() - .5) * .3, .18, 6); solid(k * x, z, 2.6, .6, .62); } }

    // подвал: ход
    zone(Z_.dn, FB, HB, -1); for (let i = 0; i < 9; i++) { const x = -28 + i * 7; B.slab(M.bulb, x, Y + Q - .06, -16.5, 1.6, .05, .22); } B.slab(M.redEdge, 0, Y, -16.5, 60, .012, 1.1); B.slab(M.red, 0, Y, -16.5, 60, .02, .95);
    const D2 = { safe: 'Сокровищница', sit: 'Штаб', club: 'Диско-клуб', gar: 'Гараж' }; for (const id in D2) { const x = ROOMSD[id], W = tun.s; sign(D2[id], x + 2.4, Y + 2.15, -15, Math.PI, 1.9, .45, '#23211f', '#f4efe2', '700 {s}px system-ui, sans-serif', W); }
    sign('Подземный ход: 61 метр без единого поворота', 9.6, Y + 2.1, -18, 0, 5.4, .65, '#3b2f22', '#f0d58a', undefined, tun.n); for (const x of [-15.5, 15.5]) bench2(x, -17.5, Math.PI, M.leather); for (const x of [-29.7, 29.7]) plant(x, -15.5);
    // сокровищница
    { lamp(-23, -9, .8); const heap = (x, z, R0, h) => { shadow(x, z, R0 * 2.6, R0 * 2.6); B.add(M.gold, new T.ConeGeometry(R0, h, 18), x, Y + h / 2, z); for (let i = 0; i < 70; i++) { const a = q() * 6.28, d = Math.sqrt(q()) * R0 * 1.15, y = Math.max(0, h * (1 - d / R0)); const g = new T.CylinderGeometry(.07, .07, .02, 8); g.rotateX(q() * 1.2); B.add(M.gold, g, x + C(a) * d, Y + y + .03, z + S(a) * d, q() * 6); } circles.push([x, z, R0 * .82]); }; heap(-28, -5.2, 1.5, 1.3); heap(-17.9, -5.1, 1.3, 1.1); heap(-28.3, -12, 1.1, .9);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 5 - i; j++) for (let k = 0; k < 2; k++) B.slab(M.gold, -23 + (j - (4 - i) / 2) * .62, Y + i * .19, -3.9 + (k - .5) * .34, .54, .17, .28); solid(-23, -3.9, 3.1, .75, .57); nearWall(-23, -3.9, 1.6, .7);
      // сундук: полый ящик, крышка на петлях сзади, внутри горка золота. ry: куда смотрит перёд
      const chest = (x, z, ry) => { const W = 1.1, D = .7, H = .5, R1 = D / 2, put = (m, g, px, py, pz) => { g.translate(px, py, pz); B.add(m, g, x, Y, z, ry); }, bx3 = (m, px, py, pz, w, h, d) => put(m, new T.BoxGeometry(w, h, d), px, py + h / 2, pz);
        shadow(x, z, 1.8, 1.8); bx3(M.wood, 0, 0, 0, W, .06, D); for (const k of [-1, 1]) { bx3(M.wood, 0, 0, k * (D / 2 - .025), W, H, .05); bx3(M.wood, k * (W / 2 - .025), 0, 0, .05, H, D - .1); bx3(M.gold, 0, H - .05, k * (D / 2 + .004), W + .03, .055, .02); bx3(M.gold, k * (W / 2 + .004), H - .05, 0, .02, .055, D); for (const u of [-.4, 0, .4]) bx3(M.gold, u, 0, k * (D / 2 + .004), .06, H, .014); }
        bx3(M.gold, 0, H - .2, D / 2 + .012, .16, .16, .03);
        const lid = (m, g, px) => { g.rotateY(Math.PI / 2); g.translate(px, 0, R1); g.rotateX(-1.95); put(m, g, 0, H, -D / 2); }, arc = (ro, ri, l, px, m) => { const p = new T.Shape(); p.absarc(0, 0, ro, 0, Math.PI, false); if (ri) p.absarc(0, 0, ri, Math.PI, 0, true); p.closePath(); lid(m, new T.ExtrudeGeometry(p, { depth: l, bevelEnabled: false, curveSegments: 14 }), px); };
        arc(R1, R1 - .045, W, -W / 2, M.wood); for (const u of [-W / 2, W / 2 - .045]) arc(R1 - .01, 0, .045, u, M.wood); for (const u of [-.43, -.03, .37]) arc(R1 + .012, R1 - .002, .06, u, M.gold);
        { const g = new T.SphereGeometry(.5, 20, 6, 0, 6.2832, 0, Math.PI / 2); g.scale(.98, .42, .58); put(M.gold, g, 0, .36, 0); } for (let i = 0; i < 46; i++) { const a = q() * 6.28, d = Math.sqrt(q()) * .92, u = C(a) * d * .47, v = S(a) * d * .27, y = .36 + .21 * Math.sqrt(1 - d * d); if (i % 5) { const g = new T.CylinderGeometry(.055, .055, .016, 10); g.rotateX((q() - .5) * 1.4); g.rotateZ((q() - .5) * 1.4); put(M.gold, g, u, y + .015, v); } else { const g = new T.IcosahedronGeometry(.045, 0); put(pick([M.red, M.neonB, M.neonG, M.neonP]), g, u, y + .035, v); } }
        for (let i = 0; i < 9; i++) { const g = new T.CylinderGeometry(.06, .06, .016, 10); put(M.gold, g, (q() - .5) * 1.5, .01, .55 + q() * .35); } const t = Math.abs(C(ry)) > .7; solid(x, z, t ? W : D, t ? D : W); };
      chest(-17.6, -12.4, -Math.PI / 2); chest(-20.2, -4.2, Math.PI);
      B.cyl(M.stone, -23, Y, -9, .7, .6, .16, 20); B.cyl(M.navy, -23, Y + .16, -9, .42, .36, .9, 18); duck(-23, Y + 1.06, -9, Math.PI, 1.3, M.gold); circles.push([-23, -9, .7]); sign('Утку руками не трогать.\nОна тоже вас не трогает', -23, Y + 2.35, -3, Math.PI, 3.2, .95, '#2a2016', '#f0d58a', undefined, safe.s); }
    // штаб и музей: в museum.js
    // диско-клуб
    { const x0 = 3.8, z0 = -11.8, cols = [M.neonP, M.neonB, M.neonG, M.neonY]; B.slab(M.gold, 8, Y, -8.7, 8.5, .02, 6.3); for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) B.floor((i + j) % 2 ? cols[((i + j + 1) / 2 + j) % 4] : M.rubber, x0 + i * 1.2 + .04, x0 + (i + 1) * 1.2 - .04, z0 + j * 1.24 + .04, z0 + (j + 1) * 1.24 - .04, Y + .03);
      B.cyl(M.dark, 8, Y + 3.05, -8.7, .012, .012, .55, 5); const g = new T.IcosahedronGeometry(.42, 2); B.add(M.mirror, g, 8, Y + 2.75, -8.7); for (let i = 0; i < 22; i++) { const a = q() * 6.28; B.ball(pick(cols), 8 + C(a) * (1 + q() * 6), Y + 3.55, -8.7 + S(a) * (1 + q() * 4.4), .06, 6); }
      for (const [x, m] of [[1.6, M.neonP], [14, M.neonB]]) for (const z of [-3.5]) { B.slab(M.dark, x, Y, z, 1, 1.9, .8); for (const [h, rr] of [[.5, .34], [1.3, .26]]) { const c = new T.CylinderGeometry(rr, rr, .04, 18); c.rotateX(Math.PI / 2); B.add(M.stone, c, x, Y + h, z - .41); const t = new T.TorusGeometry(rr, .025, 6, 24); B.add(m, t, x, Y + h, z - .43); } solid(x, z, 1, .8); nearWall(x, z, .7, 2.1); }
      B.slab(M.dark, 8, Y, -4.1, 2.6, 1, .8); B.slab(M.neonP, 8, Y + .3, -4.52, 2.3, .06, .02); B.slab(M.neonB, 8, Y + .6, -4.52, 2.3, .06, .02); for (const k of [-.7, .7]) { B.cyl(M.rubber, 8 + k, Y + 1, -4.1, .3, .3, .03, 22); B.cyl(M.red, 8 + k, Y + 1.03, -4.1, .09, .09, .006, 12); } B.slab(M.stone, 8, Y + 1, -4.1, .4, .06, .5); solid(8, -4.1, 2.6, .8, 1.03); for (const y of [.25, 2.75]) for (const [x, z, w, d] of [[8, -14.47, 14.9, .04], [8, -3.03, 14.9, .04]]) for (const p of y < 1 ? [[x - 4.4, w / 2 - 1.6], [x + 4.4, w / 2 - 1.6]] : [[x, w]]) B.slab(y < 1 ? M.neonB : M.neonP, p[0], Y + y, z, p[1], .05, d);
      couch(1.2, -12.6, -Math.PI / 2, 2, M.curtainBlue, M.rosePink); couch(14.4, -12.6, Math.PI / 2, 2, M.curtainBlue, M.rosePink); sign('Танцуют все, кто нашёл вход', 8, Y + 2.1, -3, Math.PI, 3.4, .7, '#120b1e', '#ff8fd0', '700 {s}px system-ui, sans-serif', club.s); }
    // гараж
    { for (const z of [-11.5, -8.7, -5.9]) B.slab(M.bulb, 23, Y + Q - .06, z, 6, .05, .16); const wheel = (x, z, rr = .36) => { const g = new T.CylinderGeometry(rr, rr, .24, 20); g.rotateX(Math.PI / 2); B.add(M.rubber, g, x, Y + rr, z); const h = new T.CylinderGeometry(rr * .55, rr * .55, .26, 12); h.rotateX(Math.PI / 2); B.add(M.stone, h, x, Y + rr, z); };
      { // длинный лимузин вдоль дальней стены
        const x = 22.6, z = -4.6; shadow(x, z, 9.6, 3.2); rb(M.carBlack, x, Y + .3, z, 8.2, .62, 1.9, 0, .16); rb(M.carBlack, x + .5, Y + .88, z, 5.6, .62, 1.7, 0, .18); for (const k of [-1, 1]) { for (let i = 0; i < 5; i++) B.slab(M.fake, x - 1.75 + i * 1.08, Y + 1, z + k * .853, .94, .36, .02); for (const d of [-2.9, 2.9]) wheel(x + d, z + k * .86); B.slab(M.gold, x, Y + .62, z + k * .955, 7.6, .04, .015); for (const j of [-.62, .62]) B.ball(k < 0 ? M.bulb : M.red, x + k * 4.06, Y + .66, z + j, .11, 10); } solid(x, z, 8.3, 1.95); }
      { // красный кабриолет, в него можно сесть
        const x = 19.6, z = -10.6; shadow(x, z, 5, 3); rb(M.carRed, x, Y + .28, z, 4.1, .42, 1.8, 0, .14); rb(M.carRed, x - 1.35, Y + .55, z, 1.4, .24, 1.7, 0, .1); rb(M.carRed, x + 1.6, Y + .55, z, .9, .26, 1.7, 0, .1); for (const k of [-1, 1]) { rb(M.carRed, x + .2, Y + .55, z + k * .82, 2.2, .24, .14, 0, .05); for (const d of [-1.3, 1.3]) wheel(x + d, z + k * .82, .34); for (const [d, m] of [[-2.04, M.bulb], [2.04, M.beak]]) B.ball(m, x + d, Y + .56, z + k * .6, .1, 10); } for (const j of [-.42, .42]) { rb(M.sofa, x + .35, Y + .42, z + j, .55, .16, .62); rb(M.sofa, x + .68, Y + .5, z + j, .16, .62, .62); seat(x + .32, z + j, Math.PI / 2, .56, [x + .3, z + (j < 0 ? -1.35 : 1.35)]); } { const g = new T.PlaneGeometry(1.5, .42); g.rotateX(-.5); B.add(M.glass, g, x - .55, Y + 1, z, -Math.PI / 2); const t = new T.TorusGeometry(.17, .02, 6, 20); t.rotateY(Math.PI / 2); B.add(M.dark, t, x - .22, Y + .86, z + .42); } solid(x, z, 4.15, 1.85, .79); }
      { const x = 28.4, z = -13.6; B.slab(M.wood, x, Y + .8, z, 2.6, .08, .7); legs(M.dark, x, z, 2.5, .6, .8, .08); for (let i = 0; i < 6; i++) B.slab(pick([M.red, M.navy, M.flower2, M.stone]), x - 1 + i * .4, Y + .88, z + (q() - .5) * .2, .24, .08 + q() * .2, .16); solid(x, z, 2.6, .7, .9); nearWall(x, z, 1.35, 1.3); for (const [x2, n] of [[29.4, 3], [28.6, 2]]) for (let i = 0; i < n; i++) { const t = new T.TorusGeometry(.26, .12, 8, 20); t.rotateX(Math.PI / 2); B.add(M.rubber, t, x2, Y + .13 + i * .24, -7.6); } circles.push([29.4, -7.6, .4], .74); circles.push([28.6, -7.6, .4], .5); }
      sign('Лимузин длиннее,\nчем дорога до магазина', 30, Y + 2.1, -10.4, -Math.PI / 2, 2.9, .9, '#23211f', '#f4efe2', '700 {s}px system-ui, sans-serif', gar.e); B.floor(M.flower2, 24.6, 24.7, -13.4, -7.6, Y + .012); }
    if (XMAS) { // ёлки: в Бальном зале и во дворе. Огоньки и шары одним куском с остальным залом
      const tree = (x, y, z, k) => { B.cyl(M.wood, x, y, z, .16 * k, .13 * k, .5 * k, 9); for (let i = 0; i < 5; i++) { const r0 = (1.35 - i * .24) * k; B.cyl(M.leaf, x, y + (.4 + i * .62) * k, z, r0, r0 * .3, .95 * k, 14); } const cs = [M.red, M.beak, M.neonB, M.neonP, M.flower2]; for (let i = 0; i < 46; i++) { const t = i / 46, a = i * 2.4, r0 = (1.3 * (1 - t) + .1) * k; B.ball(cs[i % 5], x + C(a) * r0, y + (.62 + t * 2.75) * k, z + S(a) * r0, (.045 + (i % 3) * .012) * k, 7); } { const g = new T.OctahedronGeometry(.17 * k); g.scale(1, 1.4, .5); B.add(M.bulb, g, x, y + 3.98 * k, z); } for (let i = 0; i < 6; i++) { const a = i * 1.05 + .4, r0 = (1.15 + (i % 2) * .3) * k, w = (.3 + (i % 3) * .08) * k, px = x + C(a) * r0, pz = z + S(a) * r0, h0 = w * .8; B.slab([M.red, M.navy, M.green][i % 3], px, y, pz, w, h0, w, a); B.slab(M.gold, px, y, pz, w * 1.02, h0 * 1.01, w * .18, a); } };
      zone(Z_.pw, F, SKYH, 0); shadow(-43.5, 1.5, 4.2, 4.2); tree(-43.5, F, 1.5, 1.18); circles.push([-43.5, 1.5, 1.45]); lvl = 0; B = Z_.front; tree(8.5, 0, 20, 1.5); circles.push([8.5, 20, 1.7]); }
    museum({ M, zone: (z, y, h, l) => zone(Z_[z], y, h, l), get B() { return B; }, FB, HB, F, H, sit, tun, mhall, mmod, mroad, mtv, hall, lamp, plant, sign, shadow, solid, circles, armchair, rugAt, duck, bench2, couch, zones: extra });
    zone(Z_.low, F, H, 0); return shelf(books);
  })();
  const zones = {}; for (const k in Z_) { zones[k] = new T.Group(); scene.add(zones[k]); Z_[k].build(zones[k], new Set([M.glass, M.ao, M.shade, M.grass, M.gravel, M.sky, M.bulb, M.pool]), new Map([[M.ao, 1], [M.shade, 1], [M.pool, 4], [M.glass, 5]])); } for (const [k, m] of extra) zones[k].add(m);
  { // книги и ящик относятся к нижнему этажу
    zones.low.add(books3d); zones.pw.add(books3w); const g = new Builder(M); g.slab(M.wood, 0, 0, 0, .46, .18, .04); g.slab(M.wood, 0, .01, .2, .42, .02, .4); for (const k of [-.2, .2]) g.slab(M.wood, k, .01, .2, .02, .14, .4); g.ball(M.gold, 0, .09, -.03, .02, 6); g.box(M.gold, .12, .09, -.022, .03, .05, .01); g.slab(M.paper, 0, .035, .16, .26, .008, .3); const d = new T.Group(); g.build(d); d.position.set(.76, F + .5, -10.1); zones.low.add(d); zones.drawer = d; }
  return zones;
}
export const LIFT = [{ x: 3.9, z: 6.55, lv: 0, room: 'hall', to: [-6, -20, 0, -1], text: 'В музей' }, { x: -6, z: -19.4, lv: -1, room: 'mhall', to: [3.4, 6.55, 1.57, 0], text: 'В холл' }]; // лифт: где стоять и куда приедет
// что можно открыть с места: адреса только проверенные, со страницы самого профиля или видео
export const WATCH = [{ room: 'mroad', x: 9.5, z: -25.2, r: 2.6, url: 'https://www.tiktok.com/@rp_mir_afina', text: 'Открыть ТикТок' }, { room: 'mroad', x: 23.6, z: -21.2, r: 1.5, url: 'https://www.tiktok.com/@rp_mir_afina', text: 'Смотреть в ТикТоке, часть' }, { room: 'mmod', x: -12.3, z: -20, r: 2.1, film: '/dom/video/zahvat-2.mp4', title: 'Захват карты', text: 'Смотреть эдит' }];
export const BOOK = { x: -48, z: -10.75 }; // где стоять, чтобы открыть книгу
export const DESK = { x: .76, z: -10.5 }; // где стоять, чтобы открыть ящик
