import * as T from 'three';
import { makeMaterials, canvas } from './kit.js';
import { wakeSheets, onRepaint, ANIM } from './museum.js';
import { F, F2, FB, ROOMS, YARD, SPOTS, DESK, BOOK, LIFT, WATCH, LAMPS, TRAMP, onTramp, capAt, inPool, isStairs, upperAt, buildHouse, collide, topAt, supAt, groundAt, levelAt, onUpper, clear, roomAt, seats, walls, wallById, zoneOf, seesFrom } from './house.js';
import { stickman, pose, bubble } from './people.js';
import { initTalk } from './talk.js';
import { initBook } from './book.js';
import { initVideo } from './video.js';
import { initGame } from './game.js';
import { snd } from './sound.js';
import { noGL } from './nogl.js';
import { Portrait, FRAMES, castWalls, fit, freeSpot, defaults } from './portraits.js';

const $ = id => document.getElementById(id), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const touch = matchMedia('(pointer: coarse)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv = $('view');
// SITE: страница на сайте. Дом открыт только вошедшим, портреты меняют администраторы (права проверяет сервер, supabase/v27.sql)
const SITE = document.documentElement.hasAttribute('data-site'); let canEdit = !SITE, rev = 0, unsaved = false; const onServer = new Set();
const weak = touch && (navigator.deviceMemory || 8) <= 3; // слабый телефон: меньше чёткость и без сглаживания
let renderer;
try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: !weak, powerPreference: 'high-performance' }); }
catch (e) { $('nogl').hidden = false; noGL(); throw e; }
renderer.toneMapping = T.NoToneMapping;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true;
let pr = Math.min(devicePixelRatio || 1, weak ? 1.15 : touch ? 1.6 : 2);

const scene = new T.Scene(), cam = new T.PerspectiveCamera(64, 1, .08, 420); cam.rotation.order = 'YXZ';
let sky; { const c = canvas(16, 512, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#5f97cf'); l.addColorStop(.34, '#9cc4e6'); l.addColorStop(.5, '#e2eef4'); l.addColorStop(1, '#cfe0cf'); g.fillStyle = l; g.fillRect(0, 0, w, h); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; sky = new T.Mesh(new T.SphereGeometry(390, 24, 16), new T.MeshBasicMaterial({ map: t, side: T.BackSide, fog: false, toneMapped: false, depthWrite: false })); sky.renderOrder = -1; scene.add(sky); }
scene.fog = new T.Fog('#dbe9ee', 60, 260);

const M = makeMaterials(); for (const k of ['facade', 'roof', 'ceil', 'plinth']) M[k].shadowSide = T.DoubleSide; const zones = buildHouse(scene, M);
const hemi = new T.HemisphereLight('#ffffff', '#e9e3d8', 2.1), DIM = { club: .75, obs: 1, safe: 1.5, tun: 1.6, sit: 1.6, gar: 1.7, mhall: 1.9, mmod: 1.7, mroad: 1.9, mtv: 1.1 }; scene.add(hemi);
const sun = new T.DirectionalLight('#fff7ea', 1.7); sun.position.set(29, 49, 54); sun.castShadow = true; sun.shadow.mapSize.set(weak ? 1024 : touch ? 2048 : 3072, weak ? 1024 : touch ? 2048 : 3072);
Object.assign(sun.shadow.camera, { left: -68, right: 68, top: 46, bottom: -46, near: 1, far: 195 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .035; scene.add(sun);
const lamps = Array.from({ length: 5 }, () => { const l = new T.PointLight('#ffe6bd', 1, 11, 1.7); scene.add(l); return l; });
// лампы и невидимое крыло подбираем по месту посетителя: так число ламп постоянное, а телефону меньше работы
let platesAt = -1, seeNow = []; const camAt = { x: 0, z: 0, lv: 0 }; function view() {
  if (platesAt !== Portrait.ver) { Portrait.plates(list); platesAt = Portrait.ver; }
  const room = roomAt(me.x, me.z, me.lv); let see = seesFrom(room); if (back > 0) { const q = roomAt(camAt.x, camAt.z, camAt.lv); if (q !== room) see = [...new Set([...see, ...seesFrom(q)])]; }
  LAMPS.map((q, i) => [Math.hypot(q[0] - me.x, q[1] - me.z) + ((q[3] === 2 && me.lv >= 0) || (q[3] || 0) === me.lv ? 0 : 60), i]).sort((a, b) => a[0] - b[0]).slice(0, 5).map(q => q[1]).sort((a, b) => a - b).forEach((i, n) => { const [x, z, p, l, y] = LAMPS[i]; lamps[n].position.set(x, y || (l === 2 ? F2 + .6 : l < 0 ? FB + 2.7 : l ? F2 + 2.6 : F + 2.9), z); lamps[n].intensity = p; });
  const all = renderer.shadowMap.needsUpdate, far = room === 'yard'; for (const k in zones) if (k !== 'drawer') zones[k].visible = all || (k === 'ext' ? see.some(q => q !== 'dn') : see.includes(k)); hemi.intensity = DIM[room] || 2.1; wakeSheets(see, room, me.x); seeNow = see;
  for (const p of list) p.g.visible = see.includes(zoneOf(wallById(p.d.wall).room)) && !(far && Math.hypot(p.g.position.x - me.x, p.g.position.z - me.z) > 24); for (const o of others.values()) o.g.visible = seen(o, see);
}

// ---------- хранение ----------
const store = (() => {
  let db = null; const open = new Promise(res => { if (SITE) return res(false); try { const r = indexedDB.open('hoichikov4_dom', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { db = r.result; res(true); }; r.onerror = () => res(false); r.onblocked = () => res(false); } catch { res(false); } });
  const run = (mode, fn) => open.then(ok => ok ? new Promise((res, rej) => { const t = db.transaction('kv', mode), q = fn(t.objectStore('kv')); t.oncomplete = () => res(q.result); t.onerror = t.onabort = () => rej(t.error); }) : undefined);
  return { ok: open, get: k => run('readonly', s => s.get(k)), set: (k, v) => run('readwrite', s => s.put(v, k)), del: k => run('readwrite', s => s.delete(k)) };
})();
const list = [], images = new Map(); let saveT = 0, persist = true;
const layout = () => list.map(p => ({ ...p.d }));
function saveFail() { if (persist) { persist = false; toast('Браузер не даёт сохранить расстановку. Сохраните её в файл: кнопка «Файл».', 7000); } }
function save() { if (SITE) { unsaved = true; $('pubBtn').hidden = !canEdit; return; } clearTimeout(saveT); saveT = setTimeout(async () => { if (!await store.ok) return saveFail(); try { await store.set('layout', layout()); } catch { saveFail(); } }, 350); }
const saveImg = (id, url) => { images.set(id, url); if (!SITE) store.set('img:' + id, url).catch(saveFail); };

// ---------- картинки ----------
const loadImage = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('img')); i.src = src; });
function shrink(img, side) {
  const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, k = Math.min(1, side / Math.max(w, h));
  return canvas(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)), (g, W, H) => { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, W, H); });
}
async function readFile(file) { // сжимаем до 1280 точек по длинной стороне, пропорции сохраняются
  const url = URL.createObjectURL(file); try { const c = shrink(await loadImage(url), 1280); return { c, url: c.toDataURL('image/jpeg', .86) }; } finally { URL.revokeObjectURL(url); }
}

// ---------- портреты ----------
const WMAX = 4.6, sharp = d => d.w > 2.4 ? 1600 : 1280; // большим полотнам картинка почётче
const SIDE = touch ? 800 : 1280; let sel = null, edit = false;
function addPortrait(d) { const p = new Portrait(d, M, SIDE); list.push(p); scene.add(p.g); p.g.traverse(o => { o.castShadow = false; }); dirty(); return p; }
function removePortrait(p) { list.splice(list.indexOf(p), 1); scene.remove(p.g); p.dispose(); Portrait.ver++; if (sel === p) select(null); dirty(); }
const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const str = (s, n) => typeof s === 'string' ? s.slice(0, n) : '', num = (x, a, b, d) => Number.isFinite(x) ? clamp(x, a, b) : d;
function cleanItem(q) { // данные из файла проверяем: чужой файл не должен ничего сломать
  const w = q && wallById(q.wall); if (!w) return null;
  return { id: uid(), k: typeof q.k === 'string' && /^[a-z0-9]{6,40}$/.test(q.k) ? q.k : undefined, wall: w.id, u: num(q.u, 0, w.L, 1), v: num(q.v, 0, w.H, 1.9), w: num(q.w, .4, WMAX, 1), ar: ['4:5', '1:1', 'orig'].includes(q.ar) ? q.ar : '4:5', frame: FRAMES.some(f => f.id === q.frame) ? q.frame : 'gold', title: str(q.title, 60), sub: str(q.sub, 80), shift: num(q.shift, 0, 1, .5), ph: num(q.ph, 0, 3, 0) | 0, img: !!q.img, fr: num(q.fr, 0, 64, 0) | 0 || undefined };
}
function reseat(p) { const w = wallById(p.d.wall), f = fit(p, w, p.d.u, p.d.v, list); if (f) Object.assign(p.d, f); p.refresh(); return !!f; }

async function useFiles(files, target, spot) {
  if (!canEdit) return;
  files = [...files].filter(f => !f.type || f.type.startsWith('image/')); if (!files.length) return toast('Это не картинка. Подойдут JPG, PNG и WebP.');
  setEdit(true); let last = null, bad = 0, full = 0;
  for (const f of files) {
    let r; try { r = await readFile(f); } catch { bad++; continue; }
    let p = target; target = null;
    if (!p && spot) { const d = { id: uid(), wall: spot.wall.id, u: spot.u, v: spot.v, w: 1.05, ar: '4:5', frame: 'gold', title: '', sub: '', shift: .5, ph: 0, img: false }; p = addPortrait(d); const s = fit(p, spot.wall, spot.u, spot.v, list); if (s) Object.assign(d, s); else { removePortrait(p); p = null; } spot = null; }
    if (!p) { // сначала пустые рамы рядом, потом свободная стена
      const room = roomAt(me.x, me.z, me.lv), near = lookPoint(), empty = list.filter(q => !q.d.img).map(q => ({ q, s: q.g.position.distanceTo(near) + (wallById(q.d.wall).room === room ? 0 : 100) })).sort((a, b) => a.s - b.s)[0];
      if (empty && (empty.s < 100 || !ROOMS[room])) p = empty.q; else {
        p = addPortrait({ id: uid(), wall: 'gallery-w', u: 1, v: 1.8, w: 1.05, ar: '4:5', frame: 'gold', title: '', sub: '', shift: .5, ph: 0, img: false }); let s = null;
        for (const q of [room, 'gallery', 'hall', 'oval', 'library', 'ugal', 'uhall', 'big']) if (ROOMS[q] && (s = freeSpot(p, q, near, list))) break;
        if (!s) { removePortrait(p); full++; continue; } Object.assign(p.d, s);
      }
    }
    p.d.img = true; p.d.fr = undefined; p.d.k = uid(); p.setImage(r.c); p.d.shift = p.ir < p.ratio ? .2 : .5; p.refresh(); saveImg(p.d.id, r.url); last = p; dirty();
  }
  save(); if (last) { select(last); if (!onScreen(last)) focus(last); }
  if (bad) toast(bad === files.length ? 'Картинка не открылась. Попробуйте JPG или PNG.' : `Не открылось файлов: ${bad}. Попробуйте JPG или PNG.`);
  else if (full) toast('На стенах больше нет места. Уменьшите или уберите часть портретов.');
}

// ---------- посетитель ----------
const me = { x: 0, z: 30, y: 0, lv: 0, yaw: 0, pitch: .04 }, keys = new Set(), joy = { x: 0, y: 0 }; let fly = null, need = true;
const dirty = () => { need = true; };
const dir = () => new T.Vector3(0, 0, -1).applyEuler(cam.rotation);
function lookPoint() { const h = castWalls(cam.position, dir()); return h ? cam.position.clone().addScaledVector(dir(), h.t) : cam.position.clone(); }
function onScreen(p) { const v = p.g.position.clone().project(cam); return v.z < 1 && Math.abs(v.x) < .8 && v.y > -.75 && v.y < .8 && p.g.position.distanceTo(cam.position) < 9 && castWalls(cam.position, p.g.position.clone().sub(cam.position).normalize())?.wall.id === p.d.wall; }
const turn = (a, b) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return d; };
function goto(x, z, yaw, pitch = 0, lv = me.lv, ms = 900) {
  seat = null;
  const far = lv !== me.lv || Math.hypot(x - me.x, z - me.z) > 12 || roomAt(x, z, lv) !== roomAt(me.x, me.z, me.lv) || isStairs(roomAt(x, z, lv));
  if (calm || far) { Object.assign(me, { x, z, yaw, pitch, lv, y: groundAt(x, z, lv) }); fly = null; if (far && !calm) { cv.classList.remove('fade'); void cv.offsetWidth; cv.classList.add('fade'); } } else fly = { t: 0, ms, a: { ...me }, x, z, dyaw: turn(me.yaw, yaw), pitch }; dirty();
}
function focus(p) {
  const wl = wallById(p.d.wall).lv, lv = wl === 2 ? upperAt(wallById(p.d.wall).room, p.g.position.y, p.g.position.z) : wl, n = p.g.rotation.y, tan = Math.tan(cam.fov * Math.PI / 360), hh = p.h + 2 * p.b + .5, ww = p.w + 2 * p.b + .3, free = panelShift() ? .5 : .66;
  let dist = clamp(Math.max(hh / (2 * tan * free), ww / (2 * tan * cam.aspect * .8)), 1.1, 5.5), q = { x: 0, z: 0 };
  for (; ; dist -= .25) { q.x = p.g.position.x + Math.sin(n) * dist; q.z = p.g.position.z + Math.cos(n) * dist; if (dist < 1.1 || roomAt(q.x, q.z, lv) === wallById(p.d.wall).room) { const c = { ...q }; collide(c, lv); if (dist < 1.1 || Math.hypot(c.x - q.x, c.z - q.z) < .05) break; } }
  collide(q, lv); goto(q.x, q.z, Math.atan2(q.x - p.g.position.x, q.z - p.g.position.z), Math.atan2(p.g.position.y - groundAt(q.x, q.z, lv) - EYE, Math.hypot(q.x - p.g.position.x, q.z - p.g.position.z)), lv);
}
const place = id => id === 'yard' ? YARD : ROOMS[id] || SPOTS[id];
function teleport(id) { const q = place(id), [x, z, yaw] = q.at; goto(x, z, yaw, ROOMS[id] ? .03 : .04, q.lv || 0); hideHint(); }

// ---------- сесть и встать ----------
const EYE = 1.62; let eye = EYE, seat = null, sitTo = null, seatWas = null;
function near() { // ближайшее свободное место перед посетителем
  if (edit || fly) return null; const room = roomAt(me.x, me.z, me.lv); let best = null, bd = 1.5;
  for (const s of seats) { const dx = s.x - me.x, dz = s.z - me.z, l = Math.hypot(dx, dz); if (l >= bd || s.lv !== me.lv || roomAt(s.x, s.z, s.lv) !== room || taken(s)) continue; if (l > .5 && (-Math.sin(me.yaw) * dx - Math.cos(me.yaw) * dz) / l < .25) continue; bd = l; best = s; } return best;
}
const glide = (x, z, yaw, pitch, ms, extra) => { if (calm) { Object.assign(me, { x, z, yaw, pitch }); fly = null; } else fly = { t: 0, ms, a: { ...me }, x, z, dyaw: turn(me.yaw, yaw), pitch, ...extra }; dirty(); };
function sit(s) { if (edit) return; seat = s; hideHint(); glide(s.x, s.z, s.yaw ?? me.yaw, Math.max(-.25, Math.min(.12, me.pitch)), 650); }
function stand() { if (!seat) return; const o = { x: seat.out[0], z: seat.out[1] }; collide(o, me.lv); seat = null; glide(o.x, o.z, me.yaw, me.pitch, 380, { hold: true }); }
const sitOrStand = () => { if (seat) stand(); else { const s = near(); if (s) sit(s); } };

// ---------- прыжок: стены и перила держат всегда, а низкую мебель можно перелететь или встать на неё ----------
// hop: высота ног над полом. На стуле или столе она равна его высоте
const JUMP = 4.6, GRAV = 9, AIR = 4.2, SPRING = 7.6;
let hop = 0, vy = 0, jumps = 0;
const under = () => seat || fly ? 0 : supAt(me.x, me.z, me.lv, hop);
// шаг: в воздухе держим настоящую высоту, поэтому за перилами падаем до того пола, который внизу
function step(dx, dz) {
  const fx = me.x, fz = me.z, g0 = groundAt(fx, fz, me.lv), air = !!vy || hop > under() + .01; me.x += dx; me.z += dz; collide(me, me.lv, hop);
  let lv = levelAt(me.x, me.z, me.lv); if (lv === 1 && !onUpper(me.x, me.z)) lv = 0;
  const g1 = groundAt(me.x, me.z, lv), d = g0 - g1; // d > 0: пол ушёл вниз
  if (d < -.62 && hop + d < -STEPUP || (!lv && hop > 3 && onBalcony(me.x, me.z) && !onBalcony(fx, fz))) { me.x = fx; me.z = fz; return; }
  me.lv = lv; if (air || d > .3) { const all = me.y + hop; hop = Math.max(0, hop + d); me.y = all - hop; if (lv === 0 && d > 3) collide(me, 0, hop); }
}
const STEPUP = .06, onBalcony = (x, z) => Math.abs(x) < 5.6 && z > 8.3 && z < 11.1;
function jump() { if (gated || edit) return; if (seat) return stand(); if (fly || vy || hop > under() + .01) return; hideHint(); { const tr = onTramp(me.x, me.z, me.lv, hop); vy = tr ? SPRING : JUMP; game.on('jump', tr); } jumps = (jumps + 1) % 8; netAt = Math.min(netAt, Math.max(Date.now(), netLast + 900)); dirty(); }

// ---------- вид со стороны: камера за спиной своего человечка, у стен и мебели подъезжает ближе ----------
const FAR = 2.7, selfMat = new T.MeshLambertMaterial({ color: '#4d86d8', transparent: true }), self = stickman(' ', selfMat); self.tag.visible = self.g.visible = false; scene.add(self.g); let third = false, back = 0, selfAt = [0, 0]; try { third = localStorage.getItem('hoichikov4_dom_view') === '3'; } catch {}
onRepaint(() => dirty());
function setThird(v) { third = v; $('cam').setAttribute('aria-pressed', v); $('cam').lastElementChild.textContent = v ? 'Вид из глаз' : 'Вид со стороны'; try { localStorage.setItem('hoichikov4_dom_view', v ? '3' : '1'); } catch {} dirty(); }
function follow(dt) { // где стоит камера; true: ещё отъезжает
  const x = me.x, z = me.z, y = me.y + eye + hop, on = third && !edit && !gated, sn = Math.sin(me.yaw) * Math.cos(me.pitch), cs = Math.cos(me.yaw) * Math.cos(me.pitch), up = -Math.sin(me.pitch); let want = 0;
  if (on) { let lv = me.lv, was = roomAt(x, z, lv); for (let d = .15; d <= FAR; d += .15) { const px = x + sn * d, pz = z + cs * d; lv = levelAt(px, pz, lv); if (lv === 1 && !onUpper(px, pz)) lv = 0; if (!clear(px, y + up * d + .1 * d, pz, lv, was)) break; was = roomAt(px, pz, lv); want = d; camAt.lv = lv; } }
  back = want < back || calm ? want : Math.min(want, back + (want - back) * Math.min(1, dt * 7) + .002); camAt.x = x + sn * back; camAt.z = z + cs * back;
  cam.position.set(camAt.x, y + (up + .1) * back, camAt.z); cam.rotation.set(me.pitch, me.yaw, 0); cam.updateMatrixWorld();
  self.g.visible = back > .75; { const o = Math.min(1, .35 + (back - .75) * .9), t = o < 1; selfMat.opacity = o; if (selfMat.transparent !== t) { selfMat.transparent = t; selfMat.needsUpdate = true; } } /* у самой стены камера вплотную: человечек просвечивает, чтобы не закрывать вид */ const st = Math.hypot(x - selfAt[0], z - selfAt[1]), was = self.walk; selfAt = [x, z]; self.walk = st > .002 && st < 1 ? (was || 0) + st * 3.4 : 0;
  if (self.g.visible) { self.g.position.set(x, me.y + hop, z); self.g.rotation.y = me.yaw; pose(self, seat ? seat.h : 0, self.walk, vy ? Math.max(.01, hop - under()) : 0); } return want - back > .003 || (self.g.visible && !!self.walk);
}

// ---------- чувствительность взгляда ----------
const LOOK0 = { x: 1, y: 1, flip: false }, look = { ...LOOK0 };
try { const q = JSON.parse(localStorage.getItem('hoichikov4_dom_look') || 'null'); if (q) Object.assign(look, { x: num(q.x, .3, 3, 1), y: num(q.y, .3, 3, 1), flip: !!q.flip }); } catch {}
function turnBy(dx, dy, kx, ky) { const f = look.flip ? -1 : 1; me.yaw += dx * kx * look.x * f; me.pitch = clamp(me.pitch + dy * ky * look.y * f, -1.35, 1.35); dirty(); }

// ---------- кадр ----------
let W = 0, HH = 0;
const panelShift = () => sel && edit && innerWidth < 760 ? $('panel').offsetHeight : 0;
function resize() {
  W = innerWidth; HH = innerHeight; renderer.setPixelRatio(pr); renderer.setSize(W, HH, false); cam.aspect = W / HH; cam.fov = W < HH ? 78 : 62;
  const s = panelShift(); s ? cam.setViewOffset(W, HH, 0, s / 2, W, HH) : cam.clearViewOffset(); cam.updateProjectionMatrix(); dirty();
}
let last = 0, slow = 0, cnt = 0;
function tick(t) {
  requestAnimationFrame(tick); const raw = t - last, dt = Math.min(.05, raw / 1000); last = t;
  if (fly) { fly.t = Math.min(1, fly.t + dt * 1000 / fly.ms); const k = fly.t < .5 ? 2 * fly.t ** 2 : 1 - (2 - 2 * fly.t) ** 2 / 2, a = fly.a; me.x = a.x + (fly.x - a.x) * k; me.z = a.z + (fly.z - a.z) * k; me.yaw = a.yaw + fly.dyaw * k; me.pitch = a.pitch + (fly.pitch - a.pitch) * k; me.y = groundAt(me.x, me.z, me.lv); if (fly.t >= 1) fly = null; need = true; }
  let mx = joy.x, my = joy.y; const K = (...c) => c.some(x => keys.has(x)); if (K('KeyW', 'ArrowUp')) my += 1; if (K('KeyS', 'ArrowDown')) my -= 1; if (K('KeyD')) mx += 1; if (K('KeyA')) mx -= 1; if (K('ArrowLeft')) { me.yaw += dt * 1.9; need = true; } if (K('ArrowRight')) { me.yaw -= dt * 1.9; need = true; }
  const l = Math.hypot(mx, my); if (l > .05 && seat) stand(); if (l > .05 && !fly?.hold) {
    fly = null; hideHint(); const s = (inPool(me.x, me.z, me.lv) && hop < .3 ? 2 : K('ShiftLeft', 'ShiftRight') ? 7.5 : roomAt(me.x, me.z, me.lv) === 'yard' ? 5.4 : hop > 0 && hop > under() + .01 ? AIR : 3.2) * dt / Math.max(1, l), sn = Math.sin(me.yaw), cs = Math.cos(me.yaw), dx = (mx * cs - my * sn) * s, dz = (-mx * sn - my * cs) * s, n = Math.ceil(Math.hypot(dx, dz) / .12);
    for (let i = 0; i < n; i++) step(dx / n, dz / n); need = true;
  }
  const gy = groundAt(me.x, me.z, me.lv); if (Math.abs(gy - me.y) > .002) { me.y += (gy - me.y) * Math.min(1, dt * 12); need = true; } else me.y = gy;
  const e1 = seat ? seat.h + .74 : EYE; if (Math.abs(e1 - eye) > .002) { eye += (e1 - eye) * (calm ? 1 : Math.min(1, dt * 8)); need = true; }
  if (vy || hop > 0) { const s = under(); if (vy || hop > s) { const h0 = hop; hop += vy * dt - GRAV * dt * dt / 2; vy -= GRAV * dt; const TOP = capAt(roomAt(me.x, me.z, me.lv)); if (hop > TOP && vy > 0) { hop = Math.max(TOP, h0); vy = 0; } need = true; } if (hop <= s && vy <= 0) { if (hop !== s) need = true; hop = s; vy = 0; } }
  if (moving(t)) need = true; if (people(dt)) need = true; if (game.frame(t, dt, { hop, seat, fly: !!fly, off: gated || edit })) need = true; if (slide(dt)) need = true;
  if (!need) { slow = cnt = 0; return; } need = follow(dt); view(); sky.position.copy(cam.position); renderer.render(scene, cam); hud();
  // если устройство не успевает, понижаем чёткость
  if (raw < 200) { slow += raw; if (++cnt === 45) { if (slow / cnt > 27 && pr > .8) { pr = Math.max(.8, pr * .8); resize(); } slow = cnt = 0; } }
}

// ---------- указатель ----------
const ray = new T.Raycaster(), ptr = new Map(); let drag = null, pinch = null;
const locked = () => document.pointerLockElement === cv;
function pick(x, y) { ray.setFromCamera(new T.Vector2(x / W * 2 - 1, 1 - y / HH * 2), cam); const { origin: o, direction: d } = ray.ray, wall = castWalls(o, d); let best = null; for (const p of list) { const h = p.g.visible && p.hit(o, d); if (h && (!best || h.t < best.t) && (!wall || h.t < wall.t + .05)) best = { p, ...h }; } return { wall: wall && wall.front ? wall : null, hit: best }; }
cv.addEventListener('pointerdown', e => {
  if (locked()) { const h = pick(W / 2, HH / 2).hit; if (h && h.t < 9) focus(h.p); return; }
  if (e.button) return; closeMenus(); document.activeElement?.blur?.(); try { cv.setPointerCapture(e.pointerId); } catch {} ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); fly = null;
  if (ptr.size === 2 && edit && sel) { const [a, b] = [...ptr.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), w: sel.d.w }; drag = null; return; }
  if (ptr.size > 1) return; const h = pick(e.clientX, e.clientY).hit; drag = { x: e.clientX, y: e.clientY, move: false, hit: h, grab: null };
  if (edit && h && (h.p === sel || !touch)) { if (h.p !== sel) select(h.p); drag.grab = { x: h.x, y: h.y }; }
});
cv.addEventListener('pointermove', e => {
  if (locked()) { turnBy(-e.movementX, -e.movementY, .0022, .0022); return; }
  const q = ptr.get(e.pointerId); if (!q) { if (!touch) { const h = pick(e.clientX, e.clientY).hit; cv.style.cursor = h ? (edit ? 'grab' : 'pointer') : ''; } return; }
  const dx = e.clientX - q.x, dy = e.clientY - q.y; q.x = e.clientX; q.y = e.clientY;
  if (pinch) { const [a, b] = [...ptr.values()]; if (a && b) setWidth(pinch.w * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d); return; }
  if (!drag) return; if (!drag.move && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return; if (!drag.move) { drag.move = true; hideHint(); }
  if (drag.grab) { moveTo(e.clientX, e.clientY); cv.style.cursor = 'grabbing'; }
  else if (touch) turnBy(dx, dy, .0052, .0026); else turnBy(dx, dy, .0036, .0036);
});
function up(e) {
  if (!ptr.delete(e.pointerId)) return; if (pinch) { if (ptr.size < 2) { pinch = null; drag = null; save(); } return; }
  const d = drag; drag = null; cv.style.cursor = ''; if (!d || e.type === 'pointercancel') { if (d?.grab) save(); return; }
  if (d.move) { if (d.grab) save(); return; }
  if (edit) { if (d.hit) { if (d.hit.p === sel && touch) focus(sel); select(d.hit.p); } else select(null); }
  else if (d.hit && d.hit.t < 14) focus(d.hit.p);
  else if (!touch && cv.requestPointerLock) { try { cv.requestPointerLock()?.catch?.(() => {}); } catch {} }
}
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
document.addEventListener('pointerlockchange', () => { $('cross').hidden = !locked(); if (locked()) hideHint(); });
function moveTo(x, y) {
  const w = pick(x, y).wall; if (!w || !sel) return; const W2 = w.wall; let u = w.u - drag.grab.x, v = w.v - drag.grab.y;
  const lv = list.filter(q => q !== sel && q.d.wall === W2.id).map(q => q.d.v), s = lv.find(a => Math.abs(a - v) < .07); if (s !== undefined) v = s; // ровняем по высоте соседей
  const f = fit(sel, W2, u, v, list); if (!f) return; Object.assign(sel.d, { wall: W2.id, ...f }); sel.place(); dirty();
}
cv.addEventListener('wheel', e => { e.preventDefault(); if (edit && sel) setWidth(sel.d.w * (e.deltaY < 0 ? 1.05 : .952)); }, { passive: false });
function setWidth(w) { if (!sel) return; const old = { ...sel.d }; sel.d.w = clamp(Math.round(w * 100) / 100, .4, WMAX); if (!reseat(sel) || Math.hypot(sel.d.u - old.u, sel.d.v - old.v) > .8) { sel.d = Object.assign(sel.d, old); sel.refresh(); } $('size').value = sel.d.w; sizeText(); save(); dirty(); }

// джойстик
{ const j = $('joy'), k = $('knob'); let id = null; const mv = e => { const r = j.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy.x = Math.abs(x) < .12 ? 0 : x; joy.y = Math.abs(y) < .12 ? 0 : -y; k.style.transform = `translate(${x * R * .6}px,${y * R * .6}px)`; };
  j.addEventListener('pointerdown', e => { id = e.pointerId; try { j.setPointerCapture(id); } catch {} mv(e); e.preventDefault(); }); j.addEventListener('pointermove', e => { if (e.pointerId === id) mv(e); });
  const end = e => { if (e.pointerId !== id) return; id = null; joy.x = joy.y = 0; k.style.transform = ''; }; j.addEventListener('pointerup', end); j.addEventListener('pointercancel', end); if (touch) document.body.classList.add('touch'); }

addEventListener('keydown', e => {
  if (gated) return; if (e.target.closest?.('input,textarea,select')) { if (e.key === 'Escape') e.target.blur(); return; } if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(Key[WASD]|Arrow|Shift)/.test(e.code)) { if (edit && sel && e.shiftKey && e.code.startsWith('Arrow')) { nudge(e.code); e.preventDefault(); return; } keys.add(e.code); if (e.code.startsWith('Arrow')) e.preventDefault(); }
  else if (e.code === 'Space') { const b = e.target.closest?.('button,a,[role=button]'); let own = false; try { own = !!b?.matches(':focus-visible'); } catch {} if (own || !$('big').hidden || !$('note').hidden || !$('book').hidden || !$('film').hidden || game.open) return; e.preventDefault(); b?.blur?.(); if (!e.repeat) jump(); } else if (e.code === 'KeyF') sitOrStand(); else if (e.code === 'KeyV' && !e.repeat) setThird(!third); else if (e.code === 'KeyG') { if (!$('drawer').hidden) openDrawer(); else if (!$('read').hidden) $('read').click(); else if (!$('play').hidden) $('play').click(); else if (!$('act').hidden) $('act').click(); } else if (e.code === 'KeyT') { if (SITE) { e.preventDefault(); chat.show(true); } } else if (e.code === 'KeyM') bigMap($('big').hidden); else if (e.code === 'KeyE') setEdit(!edit); else if (e.key === 'Escape') { if (sel) select(null); else closeMenus(); } else if ((e.key === 'Delete' || e.key === 'Backspace') && edit && sel) drop(sel);
});
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
function nudge(c) { const s = .05, f = fit(sel, wallById(sel.d.wall), sel.d.u + (c === 'ArrowRight' ? s : c === 'ArrowLeft' ? -s : 0), sel.d.v + (c === 'ArrowUp' ? s : c === 'ArrowDown' ? -s : 0), list); if (f) { Object.assign(sel.d, f); sel.place(); save(); dirty(); } }
addEventListener('dragover', e => { e.preventDefault(); }); addEventListener('drop', e => { e.preventDefault(); if (!e.dataTransfer.files.length) return; const q = pick(e.clientX, e.clientY); useFiles(e.dataTransfer.files, q.hit && !q.hit.p.d.img ? q.hit.p : null, q.wall); });
addEventListener('paste', e => { if (e.target.closest?.('input,textarea')) return; const f = [...(e.clipboardData?.files || [])]; if (f.length) useFiles(f, sel && !sel.d.img ? sel : null); });

// ---------- интерфейс ----------
let toastT = 0; function toast(s, ms = 4200, act, fn) { const t = $('toast'); t.replaceChildren(s); if (act) { const b = document.createElement('button'); b.textContent = act; b.onclick = () => { t.hidden = true; fn(); }; t.append(b); } t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms); }
function hideHint() { $('hint').hidden = true; }
function closeMenus() { $('big').hidden = true; $('menu').hidden = true; $('look').hidden = true; $('setBtn').setAttribute('aria-expanded', 'false'); $('fileBtn').setAttribute('aria-expanded', 'false'); }
function setEdit(v) { if (v === edit || (v && !canEdit)) return; edit = v; if (v) stand(); if (v && locked()) document.exitPointerLock(); document.body.classList.toggle('edit', v); $('editBtn').textContent = v ? 'Готово' : 'Расставить портреты'; $('editBtn').setAttribute('aria-pressed', v); $('addBtn').hidden = !v; if (!v) select(null); else { hideHint(); if (OPEN.includes(roomAt(me.x, me.z, me.lv))) teleport('hall'); if (!list.length) toast('Стены пустые. Нажмите «Добавить» и выберите картинки.'); } dirty(); }
function sizeText() { if (sel) $('sizeOut').textContent = `${Math.round(sel.w * 100)} × ${Math.round(sel.h * 100)} см`; }
function select(p) {
  if (sel) sel.sel.visible = false; const was = sel; sel = p; $('panel').hidden = !p; document.body.classList.toggle('has-sel', !!p);
  if (p) { p.sel.visible = true; $('pTitle').value = p.d.title; $('pSub').value = p.d.sub; $('size').value = p.d.w; sizeText(); syncPanel(); } if (!!was !== !!p || p) resize(); dirty();
}
function syncPanel() { const p = sel; $('pick').textContent = p.d.img ? 'Заменить картинку' : 'Выбрать картинку'; $('pick').classList.toggle('main', !p.d.img); $('arRow').hidden = !p.d.img; for (const b of $('frames').children) b.setAttribute('aria-checked', b.dataset.id === p.d.frame); for (const b of $('ratios').children) b.setAttribute('aria-checked', b.dataset.id === p.d.ar); const c = p.cropped; $('shiftRow').hidden = !c; $('shiftL').textContent = c === 'x' ? 'Кадр левее или правее' : 'Кадр выше или ниже'; $('shift').value = p.d.shift; }
for (const f of FRAMES) { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = f.id; b.setAttribute('role', 'radio'); b.title = f.name; b.setAttribute('aria-label', f.name); b.innerHTML = `<i style="background:${f.sw}"></i>`; b.onclick = () => { const old = sel.d.frame; sel.d.frame = f.id; if (!reseat(sel)) { sel.d.frame = old; sel.refresh(); toast('С этой рамой портрет здесь не помещается.'); } syncPanel(); save(); dirty(); }; $('frames').append(b); }
for (const b of $('ratios').children) b.onclick = () => { const old = sel.d.ar; sel.d.ar = b.dataset.id; if (!reseat(sel)) { sel.d.ar = old; sel.refresh(); toast('Так портрет здесь не помещается. Уменьшите его.'); } sizeText(); syncPanel(); save(); dirty(); };
$('pTitle').oninput = e => { sel.d.title = e.target.value.slice(0, 60); sel.refresh(); save(); dirty(); }; $('pSub').oninput = e => { sel.d.sub = e.target.value.slice(0, 80); sel.refresh(); save(); dirty(); };
$('size').oninput = e => setWidth(+e.target.value); $('shift').oninput = e => { sel.d.shift = +e.target.value; sel.refresh(); save(); dirty(); };
let fileFor = null; const ask = p => { fileFor = p; $('file').value = ''; $('file').multiple = !p; $('file').click(); };
$('pick').onclick = () => ask(sel); $('addBtn').onclick = () => ask(null); $('file').onchange = e => useFiles(e.target.files, fileFor); $('done').onclick = () => select(null);
function drop(p) { const d = { ...p.d }, src = p.src; removePortrait(p); save(); toast('Портрет убран.', 6000, 'Вернуть', () => { const q = addPortrait(d); if (src) q.setImage(src); reseat(q); setEdit(true); select(q); save(); }); }
$('del').onclick = () => drop(sel); $('editBtn').onclick = () => setEdit(!edit);
$('sit').onclick = sitOrStand; $('cam').onclick = () => { hideHint(); setThird(!third); }; setThird(third); $('jump').onpointerdown = e => { e.preventDefault(); jump(); }; $('jump').onclick = e => { if (!e.detail) jump(); };
function lookUI() { $('lx').value = look.x; $('ly').value = look.y; $('lf').checked = look.flip; $('lxo').textContent = Math.round(look.x * 100) + '%'; $('lyo').textContent = Math.round(look.y * 100) + '%'; }
function lookSet(q) { Object.assign(look, q); lookUI(); try { localStorage.setItem('hoichikov4_dom_look', JSON.stringify(look)); } catch {} }
$('lx').oninput = e => lookSet({ x: +e.target.value }); $('ly').oninput = e => lookSet({ y: +e.target.value }); $('lf').onchange = e => lookSet({ flip: e.target.checked }); $('lr').onclick = () => lookSet(LOOK0); lookUI();
$('setBtn').onclick = () => { const h = !$('look').hidden; closeMenus(); $('look').hidden = h; $('setBtn').setAttribute('aria-expanded', !h); };
$('fileBtn').onclick = () => { const m = $('menu'), h = m.hidden; closeMenus(); m.hidden = !h; $('fileBtn').setAttribute('aria-expanded', !m.hidden); };
$('mSave').onclick = () => { closeMenus(); const o = { format: 'hoichikov4-dom', version: 1, items: list.map(p => ({ ...p.d, image: p.d.img ? images.get(p.d.id) : undefined })) }, a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.href = u; a.download = 'dom-portrety.json'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); };
$('mOpen').onclick = () => { closeMenus(); $('json').value = ''; $('json').click(); };
$('json').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const o = JSON.parse(await f.text()); if (!/^hoichikov4-dom(-add)?$/.test(o?.format) || !Array.isArray(o.items)) throw 0; o.add = o.format.endsWith('-add'); const before = snapshot(); if (o.add) { const n = await load(o.items.slice(0, 120), q => q.image, true); return toast(n ? `Добавлено картин: ${n}. Прежние на своих местах.` + (SITE ? ' Нажмите «Сохранить на сайте».' : '') : 'Эти картины уже висят.', 9000, n ? 'Убрать новые' : '', () => restore(before)); } await load(o.items.slice(0, 120), q => q.image); toast('Расстановка открыта.', 7000, 'Вернуть прежнюю', () => restore(before)); } catch { toast('Файл не подошёл. Нужен файл, который сохранила эта страница.'); } };
$('mReset').onclick = async () => { if (SITE) { closeMenus(); return siteLoad(); } closeMenus(); const b = snapshot(); start(); toast('Развеска как в начале.', 7000, 'Вернуть портреты', () => restore(b)); };
$('mClear').onclick = () => { closeMenus(); const b = snapshot(); clearAll(); save(); toast('Стены пустые.', 7000, 'Вернуть портреты', () => restore(b)); };
const start = () => { const p = $('preset'), items = p ? JSON.parse(p.textContent) : defaults(); if (p) return load(items, q => q.image); clearAll(); items.forEach(d => addPortrait({ ...d, id: uid() })); save(); };
const snapshot = () => list.map(p => ({ d: { ...p.d }, src: p.src }));
function clearAll() { select(null); while (list.length) removePortrait(list[0]); }
function restore(b) { clearAll(); for (const { d, src } of b) { const p = addPortrait(d); if (src) { p.setImage(src); p.refresh(); } } save(); }
async function load(items, url, add = false) { // сначала собираем всё, потом меняем стены; add: только добавить, прежние не трогать
  const ready = []; for (const q of items) { const d = cleanItem(q); if (!d || (add && list.some(p => p.d.wall === d.wall && p.d.title === d.title && p.d.img))) continue; let c = null; const s = d.img && await url(q); if (typeof s === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(s)) { try { c = shrink(await loadImage(s), sharp(d)); } catch {} } d.img = !!c; d.k = c ? uid() : undefined; ready.push({ d, c, s }); }
  const fresh = []; if (!add) clearAll(); for (const { d, c, s } of ready) { const p = addPortrait(d); fresh.push(p); if (c) { p.setImage(c); saveImg(d.id, s.length < 1.6e6 ? s : c.toDataURL('image/jpeg', .9)); } p.refresh(); } for (const p of add ? fresh : list) reseat(p); if (fresh.length || !add) save(); return fresh.length;
}

// ---------- сайт: чтение для вошедших, запись для администраторов ----------
async function siteLoad() {
  let r = null; try { r = await Auth.rpc('dom_get', { p_token: Auth.token }); } catch { toast('Портреты не загрузились. Проверьте интернет и обновите страницу.', 8000); return false; }
  clearAll(); rev = r?.rev || 0; onServer.clear(); const items = r ? r.items : canEdit ? defaults() : [];
  for (const q of items) { const d = cleanItem(q); if (!d || (!canEdit && !d.img)) continue; const p = addPortrait(d); if (!d.img) continue; onServer.add(d.k);
    Auth.rpc('dom_image', { p_token: Auth.token, p_key: d.k }).then(async s => { if (!/^data:image\/(jpeg|png|webp);base64,/.test(s || '')) return; const c = shrink(await loadImage(s), sharp(d)); images.set(d.id, s); if (p.d.k === d.k && list.includes(p)) { p.setImage(c); p.refresh(); dirty(); } }).catch(() => {}); }
  for (const p of list) reseat(p); // если дом перестроили, портрет отодвинется от новой двери
  unsaved = false; $('pubBtn').hidden = true; dirty(); return true;
}
async function publish() {
  const b = $('pubBtn'); b.disabled = true; b.textContent = 'Сохраняю…';
  try {
    for (const p of list) if (p.d.img && !onServer.has(p.d.k)) {
      let url = images.get(p.d.id); for (let side = 1280; url && url.length > 1.1e6 && side > 500; side -= 200) url = shrink(p.src, side).toDataURL('image/jpeg', .84);
      await Auth.rpc('dom_image_put', { p_token: Auth.token, p_key: p.d.k, p_data: url }); onServer.add(p.d.k);
    }
    const items = list.map(({ d }) => ({ wall: d.wall, u: d.u, v: d.v, w: d.w, ar: d.ar, frame: d.frame, title: d.title, sub: d.sub, shift: d.shift, ph: d.ph, img: d.img, k: d.img ? d.k : undefined, fr: d.img ? d.fr : undefined }));
    const q = await Auth.rpc('dom_save', { p_token: Auth.token, p_items: items, p_rev: rev });
    if (q.conflict) toast('На сайте уже новая расстановка с другого устройства.', 12000, 'Загрузить её', siteLoad);
    else { rev = q.rev; unsaved = false; b.hidden = true; toast('Сохранено. Теперь это видят все, кто заходит в дом.'); }
  } catch (e) { toast('Не сохранилось: ' + String(e.message || e).slice(0, 120), 8000); }
  b.disabled = false; b.textContent = 'Сохранить на сайте';
}
$('pubBtn').onclick = publish;
function ownerUI() { canEdit = !!(window.Auth && Auth.isAdmin); $('editBtn').hidden = $('fileBtn').hidden = !canEdit; if (!canEdit) { setEdit(false); closeMenus(); } }
if (SITE) { $('home').hidden = $('home2').hidden = $('talkBtn').hidden = false; $('editBtn').hidden = $('fileBtn').hidden = true; $('mReset').textContent = 'Вернуть как на сайте'; addEventListener('beforeunload', e => { if (unsaved && canEdit) e.preventDefault(); }); }

// ---------- план: маленький всегда на экране, большой по нажатию ----------
const NS = 'http://www.w3.org/2000/svg', el = (t, a, to, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt) e.textContent = txt; to?.append(e); return e; };
const HOUSE = '-58 -19.8 116 35.6', CELLAR = '-58 -32.500 116 35.6', MW = 64, LAND = '-75 -75 150 152', SHORT = { stairs: 'Лестница', cab: 'Зал заседаний', oval: 'Овальный кабинет', mhall: 'Музей Автора', mtv: 'Мистер Т', uoval: 'Жёлтая гостиная', hall: 'Парадный холл' };
function makePlan(svg, names) {
  const go = (e, id, name) => { e.dataset.room = id; e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); e.setAttribute('aria-label', name); const f = () => { bigMap(false); teleport(id); }; e.onclick = ev => { ev.stopPropagation(); f(); }; e.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(); } }; };
  const text = (x, z, s, size, to) => { const w = s.split(' '), e = el('text', { x, y: z - (w.length - 1) * size * .55, 'font-size': size }, to); w.forEach((q, i) => el('tspan', { x, dy: i ? size * 1.1 : 0 }, e, q)); };
  go(el('rect', { x: -75, y: -75, width: 150, height: 152, class: 'land' }, svg), 'yard', 'Двор'); const land = el('g', { class: 'deco' }, svg);
  for (const [x, y, width, height] of [[-2.8, 15, 5.6, 59], [-62.5, 15.6, 125, 3.4], [-62.5, -26, 3, 42], [59.5, -26, 3, 42], [-62.5, -28, 125, 3], [-1.5, -45, 3, 17], [-41.5, -33, 3, 5], [-26, 37, 52, 2], [25, 31, 14, 14], [-38.5, 31.5, 13, 13]]) el('rect', { x, y, width, height }, land); el('circle', { cx: 0, cy: 50, r: 9.5 }, land); el('rect', { x: -72, y: -72, width: 144, height: 146, class: 'fence' }, land);
  const wet = el('g', { class: 'wet' }, svg); el('ellipse', { cx: 34, cy: -47, rx: 13, ry: 8.5 }, wet); for (const [cx, cy, r] of [[0, 50, 4.6], [-11.5, 26, 2.7], [11.5, 26, 2.7]]) el('circle', { cx, cy, r }, wet); el('rect', { x: -51.9, y: -55.8, width: 23.8, height: 23.8, class: 'maze' }, svg); el('circle', { cx: 0, cy: -48, r: 4.3, class: 'maze' }, svg);
  if (names) { for (const [id, x, z] of [['gate', 0, 70], ['maze', -40, -44], ['pond', 34, -47], ['rotunda', 0, -56]]) { const g = el('g', { class: 'spot' }, svg); go(g, id, SPOTS[id].name); el('rect', { x: x - 13, y: z - 5, width: 26, height: 10, class: 'hit' }, g); text(x, z + 1, SPOTS[id].name, 6, g); } el('g', { class: 'only-land' }, svg); }
  const fl = [0, 1, -1].map(lv => { const g = el('g', {}, svg); el('path', { d: lv < 0 ? 'M-40-18.5H-34V-31.500H25V-18.5H40V-15H30.5V-2.5H-30.5V-15H-40z' : 'M-56.5-18.500H-30.5V-8.5H-15.5V-17.5H-6.1V-8.5H6.1V-17.5H15.5V-8.5H30.5V-18.500H56.5V8.5H-56.5z', class: 'body' }, g);
    for (const id in ROOMS) { const q = ROOMS[id]; if (q.both ? lv < 0 && id === 'stairs' : (q.lv || 0) !== lv) continue; const [z0, z1] = lv < 0 && q.both ? [-18, -8.6] : [q.z0, q.z1]; const e = q.a ? el('ellipse', { cx: q.cx, cy: q.cz, rx: q.a, ry: q.b }, g) : id === 'balcony' ? el('rect', { x: -5.4, y: 8.6, width: 10.8, height: 2.3 }, g) : el('rect', { x: q.x0, y: z0, width: q.x1 - q.x0, height: z1 - z0 }, g); go(e, id, q.name); if (names && id !== 'balcony') text(q.a ? q.cx : (q.x0 + q.x1) / 2, (q.a ? q.cz : (z0 + z1) / 2) + .6, SHORT[id] || q.name, 1.75, g); else if (names) text(0, 10.3, 'Балкон', 1.6, g); }
    return g; });
  const ppl = el('g', { class: 'ppl' }, svg), dot = el('path', { d: 'M0-3L2.1 2.1L0 1L-2.1 2.1z', class: 'dot' }, svg);
  return { svg, fl, ppl, dot, view(v) { this.v = v; svg.setAttribute('viewBox', v === 'land' ? LAND : names ? (v < 0 ? CELLAR : HOUSE) : `${clamp(me.x - MW / 2, -58, 58 - MW).toFixed(1)} ${v < 0 ? -32.5 : -19.8} ${MW} 35.6`); [0, 1, -1].forEach((q, i) => { fl[i].style.display = q === (v === 'land' ? 0 : v) ? '' : 'none'; }); svg.classList.toggle('island', v === 'land'); } };
}
const mini = makePlan($('plan'), false), bigP = makePlan($('bigPlan'), true); let tab = 0;
function setTab(v) { tab = v; bigP.view(v); for (const b of $('tabs').children) b.setAttribute('aria-pressed', b.dataset.v === String(v)); dirty(); }
for (const b of $('tabs').children) b.onclick = () => setTab(b.dataset.v === 'land' ? 'land' : +b.dataset.v);
function bigMap(v) { if (v) { $('big').hidden = false; closeMenus(); if (locked()) document.exitPointerLock(); setTab(roomAt(me.x, me.z, me.lv) === 'yard' ? 'land' : me.lv); } $('big').hidden = !v; if (v) { const b = $('bigBox'); b.scrollLeft = (me.x + 58) / 116 * b.scrollWidth - b.clientWidth / 2; } }
$('mapBtn').onclick = () => bigMap(true); $('bigX').onclick = () => bigMap(false); $('big').onclick = e => { if (e.target === $('big')) bigMap(false); };
$('enter').onclick = () => teleport('hall');
let where = '', capT = null;
function hud() {
  const r = roomAt(me.x, me.z, me.lv); if (r !== where) { where = r; $('where').textContent = r === 'yard' ? YARD.name : ROOMS[r].name; for (const e of document.querySelectorAll('#plan [data-room], #bigPlan [data-room]')) e.classList.toggle('on', e.dataset.room === r); if (r !== 'yard') hideHint(); }
  mini.view(r === 'yard' && Math.max(Math.abs(me.x) / 58, me.z / 15, -me.z / 19) > 1 ? 'land' : me.lv);
  for (const m of $('big').hidden ? [mini] : [mini, bigP]) { const k = m.v === 'land' ? 2.3 : 1; m.dot.setAttribute('transform', `translate(${clamp(me.x, -73, 73)} ${clamp(me.z, -73, 75)}) scale(${m === bigP ? k * .6 : k}) rotate(${-me.yaw * 180 / Math.PI})`); m.dot.style.display = m === bigP && m.v !== 'land' && (m.v !== me.lv || r === 'yard') ? 'none' : ''; const q = m.ppl; while (q.childNodes.length > others.size) q.lastChild.remove(); while (q.childNodes.length < others.size) el('circle', {}, q); let i = 0; for (const o of others.values()) { const c = q.childNodes[i++]; c.setAttribute('cx', o.x.toFixed(1)); c.setAttribute('cy', o.z.toFixed(1)); c.setAttribute('r', k * .9); c.style.display = m.v === 'land' || o.lv === m.v ? '' : 'none'; } }
  const h = !edit && pick(W / 2, HH / 2).hit, p = h && h.t < 5.5 && (h.p.d.title || h.p.d.sub || !h.p.d.img) ? h.p : null;
  if (p !== capT) { capT = p; if (p?.d.img) game.on('look', p.d.wall + p.d.title); $('cap').hidden = !p; if (p) { $('capT').textContent = p.d.title || (p.d.img ? '' : 'Пустая рама'); $('capS').textContent = p.d.sub; $('hang').hidden = p.d.img || !canEdit; } }
  const s = seat ? null : near(); if (s !== sitTo || seatWas !== seat) { sitTo = s; seatWas = seat; const b = $('sit'); b.hidden = !(s || seat); b.textContent = seat ? 'Встать' : 'Сесть'; }
  $('read').hidden = edit || r !== 'book' || Math.hypot(me.x - BOOK.x, me.z - BOOK.z - .4) > 2.1 || !$('book').hidden;
  const lf = edit ? null : LIFT.find(q => q.room === r && Math.hypot(me.x - q.x, me.z - q.z) < 1.5); $('lift').hidden = !lf; if (lf) $('lift').textContent = lf.text;
  const wt = edit ? null : WATCH.find(q => q.room === r && (!q.film || SITE) && Math.hypot(me.x - q.x, me.z - q.z) < q.r); $('watch').hidden = !wt?.url; $('play').hidden = !wt?.film || film.on; if (wt?.url) { $('watch').textContent = wt.text; $('watch').href = wt.url; } if (wt?.film) $('play').textContent = wt.text;
  $('drawer').hidden = !SITE || edit || r !== 'oval' || Math.hypot(me.x - DESK.x, me.z - DESK.z) > 1.35;
}
$('hang').onclick = () => { const p = capT; if (p) { setEdit(true); select(p); ask(p); } };

// ---------- вход только с аккаунтом ----------
let gated = false; if (SITE) window.Site ||= { toast: s => toast(s) }; // auth.js показывает свои сообщения через Site.toast
function gate(v) { if (v === gated) return; gated = v; $('gate').hidden = !v; document.body.classList.toggle('gated', v); if (v) { keys.clear(); joy.x = joy.y = 0; $('note').hidden = $('book').hidden = true; bye(); } else { netAt = 0; dirty(); } }
$('gIn').onclick = () => window.Auth ? Auth.openLogin('login') : location.reload(); $('gNew').onclick = () => window.Auth ? Auth.openLogin('register') : location.reload();

// ---------- другие посетители: полупрозрачные человечки с именем ----------
// Место отправляем на сервер раз в 1-5 секунд, в ответ приходят остальные. Имя подставляет сервер по входу.
const OPEN = ['yard', 'balcony', 'terw', 'tere'], others = new Map(), seen = (o, see) => { const r = roomAt(o.x, o.z, o.lv); return OPEN.includes(r) ? see.includes('front') || see.includes('rear') : see.includes(zoneOf(r)); };
const taken = s => { for (const o of others.values()) if (o.p === 1 && o.lv === s.lv && Math.hypot(o.tx - s.x, o.tz - s.z) < .3) return true; return false; };
let hops = true; // база до v28 счётчик прыжков не принимает: тогда шлём без него
let inside = false; const chat = initTalk($, { touch, near: () => others.size, unlock: () => { keys.clear(); if (locked()) document.exitPointerLock(); closeMenus(); hideHint(); }, bubble: (n, t) => { const o = others.get(n); if (o) bubble(o, t, dirty); } });
$('lift').onclick = () => { const r = roomAt(me.x, me.z, me.lv), q = LIFT.find(l => l.room === r); if (q) { goto(q.to[0], q.to[1], q.to[2], 0, q.to[3]); game.on('lift'); } };
const game = initGame($, { me, scene, zones, zoneOf, roomAt, groundAt, rooms: ROOMS, others, selfMat, toast, dirty, calm, inPool, go: teleport, keysOff: () => { keys.clear(); joy.x = joy.y = 0; if (locked()) document.exitPointerLock(); closeMenus(); } }); const book = initBook($); const film = initVideo($, () => { keys.clear(); joy.x = joy.y = 0; if (locked()) document.exitPointerLock(); closeMenus(); }); $('play').onclick = () => { const q = WATCH.find(q => q.film && q.room === roomAt(me.x, me.z, me.lv)); if (q) film.open(q.title, q.film); }; $('read').onclick = () => { keys.clear(); if (locked()) document.exitPointerLock(); closeMenus(); book.open(); game.on('book'); dirty(); };
let netAt = 0, netLast = 0, busy = false, lastAct = Date.now(), sent = '', fails = 0; for (const e of ['pointerdown', 'keydown', 'pointermove']) addEventListener(e, () => { lastAct = Date.now(); }, { passive: true });
function forget(n) { const o = others.get(n); if (!o) return; scene.remove(o.g); o.dispose(); others.delete(n); dirty(); }
function bye() { inside = false; for (const n of [...others.keys()]) forget(n); who(); if (!sent) return; sent = ''; try { fetch(Auth.SUPABASE_URL + '/rest/v1/rpc/dom_leave', { method: 'POST', keepalive: true, headers: { apikey: Auth.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: Auth.token }) }).catch(() => {}); } catch {} }
function who() { const n = others.size; $('who').hidden = !n; $('who').textContent = 'Рядом: ' + n; }
async function net() {
  if (busy || !SITE || gated || !window.Auth?.me || document.hidden) return; busy = true; netLast = Date.now(); const p = (seat ? 1 : 0) + (hops ? 2 * jumps : 0), // младший знак: сидит, остальное: счётчик прыжков по кругу
     here = [me.x.toFixed(1), me.z.toFixed(1), me.yaw.toFixed(1), me.lv, p].join(), mv = here !== sent; sent = here; const t0 = Date.now();
  try {
    const r = await Auth.rpc('dom_tick', { p_token: Auth.token, p_x: +me.x.toFixed(2), p_z: +me.z.toFixed(2), p_yaw: +(me.yaw % (2 * Math.PI)).toFixed(2), p_lv: me.lv, p_pose: p }); fails = 0; inside = true; if (gated || document.hidden) { busy = false; return; }
    const now = new Set(); let run = mv;
    for (const q of Array.isArray(r) ? r.slice(0, 24) : []) {
      if (typeof q.n !== 'string' || ![q.x, q.z, q.r].every(Number.isFinite)) continue; const n = q.n.slice(0, 24), lv = q.l === 1 || q.l === -1 ? q.l : 0; now.add(n); let o = others.get(n);
      if (!o) { o = stickman(n); Object.assign(o, { x: q.x, z: q.z, yaw: q.r, tx: q.x, tz: q.z, tr: q.r, lv, k: 1, walk: 0 }); others.set(n, o); scene.add(o.g); o.dt = 1; }
      const d = Math.hypot(q.x - o.x, q.z - o.z); if (Math.hypot(q.x - o.tx, q.z - o.tz) > .15) run = true; if (d > 14 || (o.lv !== lv && (d > 7 || o.lv + lv < 0 && !isStairs(roomAt(q.x, q.z, lv))))) { o.x = q.x; o.z = q.z; o.lv = lv; o.gy = undefined; }
      Object.assign(o, { fx: o.x, fz: o.z, fr: o.yaw, tx: q.x, tz: q.z, tr: q.r, p: q.p & 1, lt: lv, k: 0 }); const j = (q.p >> 1) & 7; if (o.j !== undefined && j !== o.j) { o.left = Math.min(3, (j - o.j + 8) % 8); o.done = false; } o.j = j; o.dt = clamp((t0 - (o.at || t0 - 1000)) / 1000, .6, 3) * 1.1; o.at = t0;
    }
    for (const n of [...others.keys()]) if (!now.has(n)) forget(n); who(); dirty(); netAt = Date.now() + (others.size ? run ? 1000 : 2500 : mv ? 4000 : 6000);
  } catch (e) { if (hops && /Неверное место/.test(e.message || '')) { hops = false; netAt = 0; busy = false; return; } if (/Войдите/.test(e.message || '')) { for (const n of [...others.keys()]) forget(n); sent = ''; gate(true); } netAt = Date.now() + Math.min(60000, 5000 * 2 ** fails++); }
  busy = false;
}
setInterval(() => { const idle = Date.now() - lastAct > 6e5; if (idle) { if (sent) bye(); return; } if (Date.now() >= netAt) net(); if (inside && !gated && !document.hidden && chat.due) chat.poll(); }, 250);
addEventListener('pagehide', () => { if (SITE) bye(); }); document.addEventListener('visibilitychange', () => { if (!SITE) return; if (document.hidden) bye(); else netAt = 0; });
function people(dt) { // плавно ведём каждого к последнему известному месту
  let any = false; for (const o of others.values()) {
    if (o.k >= 1 && o.done && !o.left && !o.v && !o.move) continue; o.h ??= 0; o.v ??= 0; o.k = Math.min(1, o.k + dt / o.dt); const px = o.x, pz = o.z; o.x = o.fx + (o.tx - o.fx) * o.k; o.z = o.fz + (o.tz - o.fz) * o.k; o.yaw = o.fr + turn(o.fr, o.tr) * Math.min(1, o.k * 2);
    // прыгнул через перила: пока над вторым этажом, остаётся на нём, дальше падает
    if (o.lt !== undefined && o.lt !== o.lv && !(o.lv === 1 && o.lt === 0 && o.k < 1 && onUpper(o.x, o.z) && !onUpper(o.tx, o.tz))) { if (o.lv > o.lt && onUpper(o.tx, o.tz) && !isStairs(roomAt(o.tx, o.tz, o.lt))) o.gy = undefined; o.lv = o.lt; }
    const gy = groundAt(o.x, o.z, o.lv); if (o.gy - gy > .3) { o.h += o.gy - gy; o.v ||= -1e-3; } o.gy = gy;
    const top = o.p ? 0 : topAt(o.x, o.z, o.lv, .1); if (o.left && !o.v) { o.v = onTramp(o.x, o.z, o.lv, o.h) ? SPRING : JUMP; o.left--; }
    if (o.v || o.h > top) { o.h += o.v * dt - GRAV * dt * dt / 2; o.v = (o.v - GRAV * dt) || -1e-3; const TOP = capAt(roomAt(o.x, o.z, o.lv)); if (o.h > TOP && o.v > 0) o.v = -1e-3; } if (o.v <= 0 && o.h <= top) { o.v = 0; o.h = top - o.h > .002 ? o.h + (top - o.h) * Math.min(1, dt * 10) : top; } o.move = o.h !== top; const up = o.v ? Math.max(.01, o.h - top) : 0;
    const st = Math.hypot(o.x - px, o.z - pz), sits = o.p && o.k >= 1, s = sits && seats.find(s => s.lv === o.lv && Math.hypot(s.x - o.x, s.z - o.z) < .3); o.walk = st > .002 ? o.walk + st * 3.4 : 0; o.done = o.k >= 1;
    o.g.position.set(o.x, gy + o.h, o.z); o.g.rotation.y = o.yaw; pose(o, sits ? (s ? s.h : .5) : 0, o.walk, up); any = true;
  } return any;
}

// ---------- записка в ящике стола: читает и пишет только администратор, проверяет сервер ----------
let lastMove = 0; function moving(t) { // глобус, экраны и живые портреты: только в своём зале и не чаще 20 раз в секунду
  if (calm || t - lastMove < 48 || document.hidden) return false; lastMove = t; let on = false; for (const a of ANIM) if (seeNow.includes(a.zone)) { a.tick(t / 1000); on = true; } for (const p of list) if (p.d.fr && p.src && p.g.visible && p.frame(t / 1000)) on = true; return on; }
let slideTo = 0, noteRev = 0, noteWas = '', draft = null; const D0 = zones.drawer.position.z;
function slide(dt) { const g = zones.drawer, z = D0 - slideTo * .3, d = z - g.position.z; if (Math.abs(d) < .001) return false; g.position.z += calm ? d : d * Math.min(1, dt * 7); if (slideTo === .08 && Math.abs(d) < .006) slideTo = 0; return true; }
async function openDrawer() {
  if (!window.Auth?.isAdmin) { slideTo = .08; dirty(); return toast('Ящик заперт. Ключ есть только у администраторов сайта.'); }
  if (locked()) document.exitPointerLock(); let r; try { r = await Auth.rpc('dom_note_get', { p_token: Auth.token }); } catch (e) { return toast(String(e.message || e).slice(0, 120)); }
  slideTo = 1; dirty(); noteRev = r.rev || 0; noteWas = r.body || ''; $('noteT').value = draft ?? noteWas; $('noteBy').textContent = r.by ? `Последним писал ${r.by}, ${new Date(r.at).toLocaleString('ru-RU', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}` : 'Записка пустая'; count(); $('note').hidden = false; keys.clear(); if (!touch) $('noteT').focus();
}
const count = () => { $('noteN').textContent = $('noteT').value.length + ' из 4000'; $('noteOk').disabled = $('noteT').value === noteWas; };
function closeNote() { const t = $('noteT').value; draft = t !== noteWas ? t : null; $('note').hidden = true; slideTo = 0; dirty(); if (draft !== null) toast('Записка не сохранена. Текст останется в ящике, пока открыта страница.'); }
$('noteT').oninput = count; $('noteX').onclick = closeNote; $('drawer').onclick = openDrawer; $('note').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closeNote(); } });
$('noteOk').onclick = async () => { const b = $('noteOk'), t = $('noteT').value; b.disabled = true; try { const r = await Auth.rpc('dom_note_save', { p_token: Auth.token, p_body: t, p_rev: noteRev }); if (r.conflict) { toast('Записку уже переписал другой администратор. Скопируйте свой текст, закройте ящик и откройте его снова.', 9000); draft = null; b.disabled = false; return; } noteRev = r.rev; noteWas = t; draft = null; closeNote(); toast('Записка лежит в ящике.'); } catch (e) { toast('Не сохранилось: ' + String(e.message || e).slice(0, 120), 7000); b.disabled = false; } };

// ---------- старт ----------
addEventListener('resize', resize); cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { renderer.shadowMap.needsUpdate = true; dirty(); });
$('hint').querySelector('p').textContent = touch ? 'Левый круг: идти. Палец по экрану: смотреть. Кнопка справа: прыжок. В доме спрятано 16 золотых уток, цели видны под картой.' : 'W A S D: идти. Мышь: смотреть. Пробел: прыжок. F: сесть или встать. V: вид со стороны. M: карта. T: чат. G: действие. В доме спрятано 16 золотых уток, цели видны под картой.';
(async () => {
  if (SITE) { resize(); requestAnimationFrame(tick); if (!window.Auth) return gate(true); await Auth.ready; ownerUI(); let who = null; Auth.onChange(m => { ownerUI(); const k = m ? m.username + m.role : ''; gate(!m); if (who === k) return; who = k; chat.reset(); m ? siteLoad() : (clearAll(), unsaved = false, $('pubBtn').hidden = true); }); return; }
  let saved = null; try { saved = await store.get('layout'); } catch {}
  if (Array.isArray(saved)) { for (const d of saved) { if (!wallById(d.wall)) continue; const p = addPortrait(d); reseat(p); if (d.img) store.get('img:' + d.id).then(async s => { if (!s) throw 0; images.set(d.id, s); p.setImage(shrink(await loadImage(s), 1280)); p.refresh(); dirty(); }).catch(() => { d.img = false; dirty(); }); } }
  else await start();
  resize(); requestAnimationFrame(tick);
})();
if (location.hash === '#test') window.DOM3D = { game, snd, Ray: T.Raycaster, drop, me, list, scene, cam, renderer, teleport, setEdit, select, focus, useFiles, pick, fit, walls, dirty, get sel() { return sel; }, load, layout, keys, joy, seats, near, sit, stand, look, zones, lamps, get seat() { return seat; }, get eye() { return eye; }, siteLoad, publish, get canEdit() { return canEdit; }, collide, others, net, openDrawer, bigMap, mini, bigP, groundAt, roomAt, get gated() { return gated; }, jump, topAt, chat, book, roomsOf: ROOMS, levelAt, get hop() { return hop; }, get back() { return back; }, get third() { return third; }, setThird, self, camAt, clear, zoneVis: () => Object.keys(zones).filter(k => zones[k].visible), get jumps() { return jumps; }, get noteText() { return $('noteT').value; } };
