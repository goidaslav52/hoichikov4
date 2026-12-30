// Полупрозрачный человечек из палочек с именем над головой
import * as T from 'three';
import { canvas } from './kit.js';
const mat = new T.MeshLambertMaterial({ color: '#4d86d8', transparent: true, opacity: .5, depthWrite: false });
const rod = (l, r) => { const g = new T.CapsuleGeometry(r, l - 2 * r, 3, 8); g.translate(0, -l / 2, 0); return g; };
const G = { head: new T.SphereGeometry(.15, 16, 12), body: rod(.6, .06), limb: rod(.42, .042), arm: rod(.31, .036) };
export function stickman(name, own) { const M = own || mat;
  const g = new T.Group(), hip = new T.Group(); g.add(hip); const put = (geo, to, x, y, z) => { const m = new T.Mesh(geo, M); m.position.set(x, y, z); m.renderOrder = 3; to.add(m); return m; };
  put(G.body, hip, 0, .6, 0); put(G.head, hip, 0, .75, 0);
  const joint = (geo, x, y, l) => { const a = new T.Group(); a.position.set(x, y, 0); hip.add(a); put(geo, a, 0, 0, 0); const b = new T.Group(); b.position.y = -l; a.add(b); put(geo, b, 0, 0, 0); return [a, b]; };
  const legs = [-1, 1].map(k => joint(G.limb, k * .09, 0, .41)), arms = [-1, 1].map(k => joint(G.arm, k * .13, .53, .3));
  // имя рисуем на картинке как простой текст
  const c = canvas(512, 96, (q, w, h) => { q.font = '600 46px system-ui, sans-serif'; const l = Math.min(w - 8, q.measureText(name).width + 44); q.fillStyle = 'rgba(16,18,22,.62)'; q.beginPath(); q.moveTo((w - l) / 2, 10); q.lineTo((w + l) / 2, 10); q.lineTo((w + l) / 2, h - 10); q.lineTo((w - l) / 2, h - 10); q.fill(); q.fillStyle = '#fff'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(name, w / 2, h / 2 + 2, w - 40); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const tag = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false })); tag.scale.set(1.5, 1.5 * 96 / 512, 1); tag.renderOrder = 6; g.add(tag);
  const o = { g, hip, legs, arms, tag, name, dispose() { t.dispose(); tag.material.dispose(); this.hush?.(); } }; pose(o, 0, 0); return o;
}
// sit: высота сиденья или 0; walk: фаза шага; up: высота прыжка
export function pose(o, sit, walk, up = 0) {
  const s = walk ? Math.sin(walk) : 0; o.hip.position.y = sit ? sit + .06 : .83 - Math.abs(s) * .02; o.tag.position.y = o.hip.position.y + 1.16; if (o.bub) o.bub.position.y = o.tag.position.y + .16 + o.bub.scale.y / 2;
  o.legs.forEach(([a, b], i) => { const k = i ? -s : s; a.rotation.x = sit ? 1.5 : k * .55; b.rotation.x = sit ? -1.45 : -Math.max(0, -k) * .7; });
  if (up > 0 && !sit) { const k = Math.min(1, up / .3); o.legs.forEach(([a, b], i) => { a.rotation.x = k * (i ? .75 : .35); b.rotation.x = -k * 1.1; }); }
  o.arms.forEach(([a, b], i) => { const k = i ? s : -s; a.rotation.x = sit ? .5 : k * .45; a.rotation.z = (i ? 1 : -1) * .13; b.rotation.x = sit ? .8 : .22; if (up > 0 && !sit) a.rotation.z = (i ? 1 : -1) * (.13 + Math.min(1, up / .3) * 1.1); });
}
// слова над головой: рисуем как простой текст, через 7 секунд убираем
export function bubble(o, text, dirty) {
  o.hush?.(); const W = 640, F = 44, c = canvas(W, 10, () => {}), g = c.getContext('2d'); g.font = `600 ${F}px system-ui, sans-serif`; const max = W - 56, lines = []; let cur = '';
  const cut = w => { while (g.measureText(w).width > max && w.length > 1) { let n = w.length - 1; while (n > 1 && g.measureText(w.slice(0, n)).width > max) n--; lines.push(w.slice(0, n)); w = w.slice(n); } return w; };
  for (const w of text.split(' ')) { const t = cur ? cur + ' ' + w : w; if (g.measureText(t).width <= max) cur = t; else { if (cur) lines.push(cur); cur = cut(w); } } if (cur) lines.push(cur); if (lines.length > 3) { lines.length = 3; lines[2] = lines[2].slice(0, -1) + '…'; }
  const h = lines.length * F * 1.25 + 40, wide = Math.max(...lines.map(l => g.measureText(l).width)) + 48, d = canvas(W, h, q => { q.fillStyle = 'rgba(250,250,246,.95)'; q.beginPath(); const x = (W - wide) / 2; q.moveTo(x, 6); q.lineTo(x + wide, 6); q.lineTo(x + wide, h - 22); q.lineTo(W / 2 + 14, h - 22); q.lineTo(W / 2, h - 4); q.lineTo(W / 2 - 14, h - 22); q.lineTo(x, h - 22); q.fill(); q.fillStyle = '#17181c'; q.font = `600 ${F}px system-ui, sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; lines.forEach((l, i) => q.fillText(l, W / 2, 16 + F * 1.25 * (i + .5))); });
  const t = new T.CanvasTexture(d); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; const m = new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, fog: false }), b = new T.Sprite(m); b.scale.set(1.9, 1.9 * h / W, 1); b.renderOrder = 7; b.position.y = o.tag.position.y + .16 + b.scale.y / 2; o.g.add(b); o.bub = b;
  const id = setTimeout(() => { o.hush(); dirty(); }, 7000); o.hush = () => { clearTimeout(id); o.g.remove(b); t.dispose(); m.dispose(); o.bub = o.hush = null; }; dirty();
}
