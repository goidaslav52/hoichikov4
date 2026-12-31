// Набор помощников: материалы, текстуры на canvas, сборка геометрии в общие меши
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export function canvas(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h); return c;
}
export function tex(w, h, draw, sx = 1, sy = sx) {
  const t = new T.CanvasTexture(canvas(w, h, draw));
  t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(1 / sx, 1 / sy); t.anisotropy = 4; return t;
}
export function noise(g, w, h, n, a, r, light = true) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = (light && r() > .5) ? `rgba(255,255,255,${a * r()})` : `rgba(0,0,0,${a * r()})`;
    const s = 1 + r() * 3; g.fillRect(r() * w, r() * h, s, s);
  }
}
const lam = (color, o = {}) => new T.MeshLambertMaterial({ color, ...o });

function goldMatcap(stops) {
  const t = new T.CanvasTexture(canvas(256, 256, (g) => {
    g.fillStyle = stops[0]; g.fillRect(0, 0, 256, 256);
    const v = g.createLinearGradient(0, 0, 60, 256);
    v.addColorStop(0, stops[3]); v.addColorStop(.35, stops[2]); v.addColorStop(.6, stops[1]); v.addColorStop(.8, stops[0]); v.addColorStop(1, stops[1]);
    g.fillStyle = v; g.fillRect(0, 0, 256, 256);
    const r = g.createRadialGradient(100, 66, 2, 100, 66, 74);
    r.addColorStop(0, 'rgba(255,255,245,.95)'); r.addColorStop(.3, 'rgba(255,248,220,.35)'); r.addColorStop(1, 'rgba(255,248,220,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  }));
  t.colorSpace = T.SRGBColorSpace; return t;
}

export function makeMaterials() {
  const r = rng(7);
  const M = {};
  M.facade = lam('#f6f4ee');
  M.trim = lam('#fbfaf6');
  M.plinth = lam(0xffffff, { map: tex(256, 128, (g, w, h) => {
    g.fillStyle = '#dcd8cf'; g.fillRect(0, 0, w, h); noise(g, w, h, 900, .05, r);
    g.strokeStyle = 'rgba(90,84,74,.45)'; g.lineWidth = 2;
    g.strokeRect(0, 0, 128, 64); g.strokeRect(128, 0, 128, 64); g.strokeRect(-64, 64, 128, 64); g.strokeRect(64, 64, 128, 64); g.strokeRect(192, 64, 128, 64);
  }, 2, .9) });
  M.stone = lam('#d9d5cb');
  M.roof = lam('#8d918f');
  M.dark = lam('#23211f');
  M.fake = lam('#33414d', { emissive: '#1a2732' });
  M.gold = new T.MeshMatcapMaterial({ matcap: goldMatcap(['#5a3f14', '#a97a2a', '#e0b65a', '#f7e3a4']) });
  M.brass = M.gold;
  M.grass = lam(0xffffff, { map: tex(256, 256, (g, w, h) => {
    g.fillStyle = '#6f9150'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,220,.07)'; g.fillRect(0, 0, w / 2, h);
    noise(g, w, h, 6000, .09, r);
  }, 6) });
  M.gravel = lam(0xffffff, { map: tex(256, 256, (g, w, h) => { g.fillStyle = '#d9cdb6'; g.fillRect(0, 0, w, h); noise(g, w, h, 5000, .16, r); }, 3) });
  M.leaf = lam('#4f7a41'); M.leaf2 = lam('#6b9150'); M.hedge = lam('#3f6a39');
  M.trunk = lam('#6b5644'); M.flower = lam('#c84f4f'); M.flower2 = lam('#e9c651');
  M.water = lam('#7fb0c4', { emissive: '#1c3a46' });
  M.marble = lam(0xffffff, { map: tex(512, 512, (g, w, h) => {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const d = (i + j) % 2; g.fillStyle = d ? '#3d4244' : '#efebe2'; g.fillRect(i * 256, j * 256, 256, 256);
      g.save(); g.beginPath(); g.rect(i * 256, j * 256, 256, 256); g.clip();
      for (let k = 0; k < 9; k++) {
        g.strokeStyle = d ? `rgba(255,255,255,${.05 + r() * .1})` : `rgba(110,104,96,${.06 + r() * .12})`; g.lineWidth = 1 + r() * 3;
        let x = i * 256 + r() * 256, y = j * 256; g.beginPath(); g.moveTo(x, y);
        for (let q = 0; q < 6; q++) { x += (r() - .4) * 70; y += 48; g.lineTo(x, y); } g.stroke();
      }
      g.restore();
    }
  }, 2) });
  M.parquet = lam(0xffffff, { map: tex(512, 512, (g, w, h) => {
    // ёлочка: 8 полос по 64 px
    g.fillStyle = '#7d5532'; g.fillRect(0, 0, w, h);
    const bw = 64, bh = 128, cols = ['#9a6a3f', '#8d5f37', '#a57447', '#845733', '#96673d'];
    for (let c = 0; c < 8; c++) for (let k = -2; k < 18; k++) {
      const up = c % 2 ? 1 : -1, y = k * 32; g.beginPath();
      g.moveTo(c * bw, y + (up > 0 ? 64 : 0)); g.lineTo((c + 1) * bw, y + (up > 0 ? 0 : 64));
      g.lineTo((c + 1) * bw, y + 32 + (up > 0 ? 0 : 64)); g.lineTo(c * bw, y + 32 + (up > 0 ? 64 : 0)); g.closePath();
      g.fillStyle = cols[(((k + 16) % 16) * 3 + c * 2) % 5]; g.fill(); g.strokeStyle = 'rgba(50,28,12,.45)'; g.lineWidth = 1.5; g.stroke();
    }
  }, 1.6) });
  M.wood = lam(0xffffff, { map: tex(256, 256, (g, w, h) => {
    g.fillStyle = '#6b4024'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.strokeStyle = r() > .5 ? `rgba(30,12,4,${.08 + r() * .16})` : `rgba(210,140,80,${.05 + r() * .1})`; g.lineWidth = 1 + r() * 2; const y = r() * h; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + 6 * (r() - .5), 170, y + 8 * (r() - .5), w, y); g.stroke(); }
  }) });
  const damask = (bg, fg) => (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg;
    const leaf = (cx, cy) => {
      for (let k = 0; k < 6; k++) { g.save(); g.translate(cx, cy); g.rotate(k * Math.PI / 3); g.beginPath(); g.ellipse(0, -34, 9, 24, 0, 0, 7); g.fill(); g.restore(); }
      g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
      for (let k = 0; k < 4; k++) { g.save(); g.translate(cx, cy); g.rotate(k * Math.PI / 2 + Math.PI / 4); g.beginPath(); g.arc(0, -74, 5, 0, 7); g.fill(); g.restore(); }
    };
    leaf(128, 128); leaf(0, 0); leaf(256, 0); leaf(0, 256); leaf(256, 256);
  };
  M.wallGallery = lam(0xffffff, { map: tex(256, 256, damask('#2f4d43', '#36574c'), .9) });
  M.wallLibrary = lam(0xffffff, { map: tex(256, 256, damask('#8b3a34', '#94433b'), .9) });
  M.wallBig = lam(0xffffff, { map: tex(256, 256, damask('#41597a', '#4a6486'), .9) });
  M.wallDining = lam(0xffffff, { map: tex(256, 256, damask('#c9a553', '#d2b064'), .9) });
  M.wallCab = lam('#d9cfb9'); M.wallCinema = lam('#4a2226');
  M.carpetDark = lam(0xffffff, { map: tex(128, 128, (g, w, h) => { g.fillStyle = '#3a2a2e'; g.fillRect(0, 0, w, h); noise(g, w, h, 1500, .14, r); }, 1.2) });
  M.wallHall = lam('#ece5d6');
  M.wallUp = lam(0xffffff, { map: tex(256, 256, damask('#5b3b52', '#65435b'), .9) }); M.wallYellow = lam(0xffffff, { map: tex(256, 256, damask('#e3c365', '#ead07c'), .9) });
  M.wallBed = lam('#c9d6df'); M.wallGarden = lam('#e4ead9'); M.curtainBlue = lam('#48688a', { side: T.DoubleSide }); M.copper = lam('#7fa894'); M.beak = lam('#e08a2c'); M.rosePink = lam('#e59ab0'); M.fir = lam('#35583c'); M.spray = new T.MeshBasicMaterial({ color: '#eef8fc' });
  M.carpetBed = lam(0xffffff, { map: tex(128, 128, (g, w, h) => { g.fillStyle = '#b9b3a4'; g.fillRect(0, 0, w, h); noise(g, w, h, 1500, .08, r); }, 1.2) });
  M.tile = lam(0xffffff, { map: tex(256, 256, (g, w, h) => { g.fillStyle = '#dfe3d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#8fa68a'; for (const [x, y] of [[0, 0], [256, 0], [0, 256], [256, 256], [128, 128]]) { g.beginPath(); g.moveTo(x, y - 40); g.lineTo(x + 40, y); g.lineTo(x, y + 40); g.lineTo(x - 40, y); g.fill(); } g.strokeStyle = 'rgba(80,90,70,.35)'; g.lineWidth = 3; g.strokeRect(0, 0, 128, 128); g.strokeRect(128, 128, 128, 128); g.strokeRect(128, 0, 128, 128); g.strokeRect(0, 128, 128, 128); }, 1.2) });
  M.wallOval = lam(0xffffff, { map: tex(128, 16, (g, w, h) => { g.fillStyle = '#eadfc4'; g.fillRect(0, 0, w, h); g.fillStyle = '#e2d5b6'; g.fillRect(0, 0, 64, h); }, .34, 1) });
  M.ceil = lam('#f7f5ef');
  M.sky = new T.MeshBasicMaterial({ color: '#fffdf6' });
  M.bulb = new T.MeshBasicMaterial({ color: '#fff3cf' });
  M.fire = new T.MeshBasicMaterial({ color: '#f08a35' });
  M.red = lam('#9c2f2c'); M.redEdge = lam('#c9a04f');
  M.leather = lam('#5b3524'); M.sofa = lam('#e9e1cf'); M.cushion = lam('#54708f'); M.navy = lam('#2c3f5a');
  M.curtain = lam('#c7a04e', { side: T.DoubleSide }); M.curtainRed = lam('#7c2a28', { side: T.DoubleSide });
  M.paper = lam('#f4efe2'); M.green = lam('#2f6b46'); M.pot = lam('#b9b2a2');
  M.glass = new T.MeshBasicMaterial({ color: '#dff0f8', transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide });
  M.carpetOval = lam(0xffffff, { map: (() => { const t = tex(1024, 1024, (g, w, h) => {
    const c = w / 2; const ring = (rad, col) => { g.fillStyle = col; g.beginPath(); g.arc(c, c, rad, 0, 7); g.fill(); };
    g.fillStyle = '#31475f'; g.fillRect(0, 0, w, h); ring(c, '#31475f'); ring(480, '#c9a65a'); ring(470, '#3b5470'); ring(400, '#c9a65a'); ring(394, '#d9d0b8');
    for (let i = 0; i < 48; i++) { g.save(); g.translate(c, c); g.rotate(i * Math.PI / 24); g.fillStyle = '#cfc4a7'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-13, -394); g.lineTo(13, -394); g.fill(); g.restore(); }
    for (let i = 0; i < 32; i++) { g.save(); g.translate(c, c); g.rotate(i * Math.PI / 16); g.fillStyle = '#d9b869'; g.beginPath(); g.arc(0, -435, 11, 0, 7); g.fill(); g.restore(); }
    ring(120, '#c9a65a'); ring(112, '#3b5470'); 
    for (let i = 0; i < 16; i++) { g.save(); g.translate(c, c); g.rotate(i * Math.PI / 8); g.fillStyle = i % 2 ? '#d9b869' : '#efe6cd'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(0, -100); g.lineTo(14, 0); g.fill(); g.restore(); }
  }, 1); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return t; })() });
  M.rug = lam(0xffffff, { map: (() => { const t = tex(512, 768, (g, w, h) => {
    const b = (m, c) => { g.fillStyle = c; g.fillRect(m, m, w - 2 * m, h - 2 * m); };
    b(0, '#c4a76a'); b(12, '#6e2525'); b(56, '#c4a76a'); b(62, '#2d3b4d'); b(84, '#7f2f2c');
    g.fillStyle = '#c4a76a'; for (let y = 34; y < h; y += 35) { g.fillRect(29, y - 5, 10, 10); g.fillRect(w - 39, y - 5, 10, 10); } for (let x = 64; x < w - 40; x += 35) { g.fillRect(x, 29, 10, 10); g.fillRect(x, h - 39, 10, 10); }
    g.save(); g.translate(w / 2, h / 2); for (const [s, c] of [[1, '#c4a76a'], [.92, '#2d3b4d'], [.6, '#c4a76a'], [.5, '#7f2f2c']]) { g.fillStyle = c; g.beginPath(); g.moveTo(0, -250 * s); g.lineTo(150 * s, 0); g.lineTo(0, 250 * s); g.lineTo(-150 * s, 0); g.fill(); } g.restore();
  }, 1); return t; })() });
  M.globe = lam(0xffffff, { map: tex(512, 256, (g, w, h) => {
    g.fillStyle = '#86a9b0'; g.fillRect(0, 0, w, h); g.fillStyle = '#cdb98a';
    for (let i = 0; i < 9; i++) { let x = r() * w, y = 50 + r() * 150; for (let k = 0; k < 26; k++) { g.beginPath(); g.arc((x + w) % w, y, 6 + r() * 15, 0, 7); g.fill(); x += (r() - .5) * 34; y += (r() - .5) * 22; } }
    g.strokeStyle = 'rgba(60,60,50,.25)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(i * w / 12, 0); g.lineTo(i * w / 12, h); g.stroke(); }
  }, 1) });
  // новые корпуса и подвал
  M.wallBall = lam(0xffffff, { map: tex(256, 256, damask('#efe2c4', '#e4d3a9'), 1.3) }); M.wallBook = lam(0xffffff, { map: tex(256, 256, damask('#2f4a63', '#375570'), .9) }); M.wallNight = lam('#232c55'); M.wallPool = lam('#cfe6ea'); M.wallGym = lam('#e9e0cc'); M.wallGame = lam(0xffffff, { map: tex(256, 256, damask('#3b3062', '#453972'), .9) });
  M.wallTun = lam('#cfc6b2'); M.wallSafe = lam('#7a6a48'); M.wallSit = lam('#4b5c6b'); M.wallClub = lam('#2a1f3d'); M.concrete = lam(0xffffff, { map: tex(256, 256, (g, w, h) => { g.fillStyle = '#b4b1a9'; g.fillRect(0, 0, w, h); noise(g, w, h, 3500, .1, r); g.strokeStyle = 'rgba(70,66,60,.35)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h); }, 3) });
  M.azure = lam(0xffffff, { map: tex(128, 128, (g, w, h) => { g.fillStyle = '#4fb3cf'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; for (const k of [0, 64]) { g.strokeRect(k, 0, 64, 64); g.strokeRect(k, 64, 64, 64); } }, .8) });
  M.pool = lam('#8fdcf0', { transparent: true, opacity: .42, depthWrite: false, side: T.DoubleSide });
  M.rubber = lam('#26262a'); M.carBlack = lam('#17181c', { emissive: '#0a0b0e' }); M.carRed = lam('#c22a22'); M.mirror = new T.MeshMatcapMaterial({ matcap: goldMatcap(['#4a5563', '#93a3b8', '#dfe9f5', '#ffffff']), flatShading: true });
  const neon = c => new T.MeshBasicMaterial({ color: c }); M.neonP = neon('#ff6db4'); M.neonB = neon('#58c8ff'); M.neonG = neon('#86f5a4'); M.neonY = neon('#ffdc5e');
  const screen = (w, h, d) => { const t = tex(w, h, d, 1); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return new T.MeshBasicMaterial({ map: t }); };
  M.screen = screen(256, 192, (g, w, h) => { g.fillStyle = '#0c1830'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5fe0ff'; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 16; i++) g.lineTo(i * 16, 150 - i * 5 - r() * 34); g.stroke(); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffcf5a' : '#6ff0a0'; g.fillRect(18 + i * 28, 178, 16, -10 - r() * 40); } g.fillStyle = '#e8f6ff'; g.font = '700 22px system-ui, sans-serif'; g.fillText('Всё идёт. Куда?', 16, 32); });
  M.screen2 = screen(256, 192, (g, w, h) => { g.fillStyle = '#1a0f2c'; g.fillRect(0, 0, w, h); g.fillStyle = '#86f5a4'; for (let i = 0; i < 9; i++) g.fillRect(20 + i * 25, 26, 12, 12); g.fillStyle = '#ffdc5e'; for (let i = 0; i < 6; i++) g.fillRect(34 + i * 34, 66, 14, 14); g.fillStyle = '#ff6db4'; g.fillRect(112, 160, 34, 12); g.fillRect(124, 148, 10, 12); g.fillStyle = '#fff'; g.font = '700 20px system-ui, sans-serif'; g.fillText('СЧЁТ 000001', 58, 122); });
  M.screenMap = screen(256, 192, (g, w, h) => { g.fillStyle = '#0d2a36'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f7d68'; for (let i = 0; i < 6; i++) { let x = 20 + r() * 216, y = 50 + r() * 110; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(x, y, 5 + r() * 9, 0, 7); g.fill(); x += (r() - .5) * 26; y += (r() - .5) * 18; } } g.strokeStyle = 'rgba(140,230,255,.3)'; g.lineWidth = 1; for (let i = 1; i < 8; i++) { g.strokeRect(i * 32, 0, 0, h); g.strokeRect(0, i * 24, w, 0); } g.fillStyle = '#ff6a5a'; g.beginPath(); g.arc(128, 96, 7, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '700 20px system-ui, sans-serif'; g.fillText('Мы примерно тут', 48, 30); });
  M.stars = new T.MeshBasicMaterial({ map: tex(512, 512, (g, w, h) => { g.fillStyle = '#0b1030'; g.fillRect(0, 0, w, h); for (let i = 0; i < 320; i++) { g.fillStyle = `rgba(255,${230 + r() * 25 | 0},${190 + r() * 65 | 0},${.3 + r() * .7})`; g.beginPath(); g.arc(r() * w, r() * h, .5 + r() * r() * 2.6, 0, 7); g.fill(); } g.fillStyle = 'rgba(150,170,255,.05)'; for (let i = 0; i < 60; i++) { const t = r(); g.beginPath(); g.arc(t * w, h * (.2 + t * .6) + (r() - .5) * 90, 20 + r() * 40, 0, 7); g.fill(); } }, 8) });
  // мягкое затенение в углах
  const ao = tex(8, 64, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, 'rgba(20,14,8,0)'); l.addColorStop(.6, 'rgba(20,14,8,.12)'); l.addColorStop(1, 'rgba(20,14,8,.38)'); g.fillStyle = l; g.fillRect(0, 0, w, h); });
  ao.wrapS = ao.wrapT = T.ClampToEdgeWrapping;
  M.ao = new T.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false, toneMapped: false });
  M.shade = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, map: (() => { const t = tex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 8, 64, 64, 64); q.addColorStop(0, 'rgba(15,10,5,.5)'); q.addColorStop(.6, 'rgba(15,10,5,.28)'); q.addColorStop(1, 'rgba(15,10,5,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }); t.wrapS = t.wrapT = T.ClampToEdgeWrapping; return t; })() });
  return M;
}

// Сборщик: копит геометрию по материалам и в конце отдаёт по одному мешу на материал
export class Builder {
  constructor(M) { this.M = M; this.bins = new Map(); }
  add(mat, geo, x = 0, y = 0, z = 0, ry = 0, sx = 1, sy = 1, sz = 1) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(0, ry, 0)), new T.Vector3(sx, sy, sz)));
    if (!this.bins.has(mat)) this.bins.set(mat, []);
    this.bins.get(mat).push(g);
  }
  box(mat, x, y, z, w, h, d, ry = 0) { this.add(mat, new T.BoxGeometry(w, h, d), x, y, z, ry); }
  // ящик по нижней грани
  slab(mat, x, y0, z, w, h, d, ry = 0) { this.box(mat, x, y0 + h / 2, z, w, h, d, ry); }
  cyl(mat, x, y0, z, r0, r1, h, seg = 16) { this.add(mat, new T.CylinderGeometry(r1, r0, h, seg), x, y0 + h / 2, z); }
  ball(mat, x, y, z, r, seg = 14) { this.add(mat, new T.SphereGeometry(r, seg, Math.max(6, seg * .7 | 0)), x, y, z); }
  // p: 4 точки против часовой стрелки, если смотреть спереди; uv: 4 пары
  quad(mat, p, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], n) {
    const g = new T.BufferGeometry(); const idx = [0, 1, 2, 0, 2, 3];
    const pos = [], t = [], nn = [];
    if (!n) { const a = new T.Vector3(...p[0]), b = new T.Vector3(...p[1]).sub(a), c = new T.Vector3(...p[3]).sub(a); n = b.cross(c).normalize().toArray(); }
    for (const i of idx) { pos.push(...p[i]); t.push(...uv[i]); nn.push(...(Array.isArray(n[0]) ? n[i] : n)); }
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(t, 2));
    if (!this.bins.has(mat)) this.bins.set(mat, []);
    this.bins.get(mat).push(g);
  }
  floor(mat, x0, x1, z0, z1, y, up = true) {
    const uv = [[x0, -z1], [x1, -z1], [x1, -z0], [x0, -z0]], p = [[x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0]];
    up ? this.quad(mat, p, uv) : this.quad(mat, [p[3], p[2], p[1], p[0]], [uv[3], uv[2], uv[1], uv[0]]);
  }
  build(scene, noCast = new Set(), order = new Map()) {
    for (const [mat, list] of this.bins) {
      const m = new T.Mesh(mergeGeometries(list), mat);
      m.castShadow = !noCast.has(mat); m.receiveShadow = !(mat.isMeshBasicMaterial || mat.isMeshMatcapMaterial);
      m.renderOrder = order.get(mat) || 0; m.matrixAutoUpdate = false; scene.add(m);
    }
    this.bins.clear();
  }
}

// новогоднее убранство: только с 15 декабря по 14 января
export const XMAS = (() => { const d = new Date(), m = d.getMonth(), n = d.getDate(); return (m === 11 && n > 14) || (m === 0 && n < 15); })();
