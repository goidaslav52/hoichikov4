// Браузер без 3D: дом не показать, но администратор может добавить картины из файла (права проверяет сервер)
import { initBook } from './book.js';
export async function noGL() {
  { const b = initBook(id => document.getElementById(id)); document.getElementById('nglBook').onclick = b.open; } // книгу можно читать и без 3D
  if (!document.documentElement.hasAttribute('data-site') || !window.Auth) return;
  const $ = id => document.getElementById(id), say = s => { $('impS').textContent = s; }, inp = $('json'); let fresh = null; window.Site ||= { toast: say };
  $('imp').hidden = false; $('impIn').onclick = () => Auth.openLogin('login'); $('impOut').onclick = () => Auth.logout(); $('impAdd').onclick = () => { inp.value = ''; inp.click(); };
  const ui = () => { const m = Auth.me, adm = Auth.isAdmin; $('impIn').hidden = !!m; $('impOut').hidden = !m; $('impAdd').hidden = !adm; $('impOk').hidden = !(adm && fresh); };
  await Auth.ready; Auth.onChange(m => { fresh = null; ui(); say(m ? `Вы вошли: ${m.username}` : ''); });
  const img = s => typeof s === 'string' && s.length < 1.2e6 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s), num = (x, a, b) => Number.isFinite(x) && x >= a && x <= b, str = (s, n) => typeof s === 'string' ? s.slice(0, n) : '', key = q => q.wall + '\n' + q.title;
  inp.onchange = async () => {
    const f = inp.files[0]; if (!f) return; fresh = null;
    try {
      const o = JSON.parse(await f.text()); if (o?.format !== 'hoichikov4-dom-add' || !Array.isArray(o.items) || !o.items.length || o.items.length > 60) throw 0;
      fresh = o.items.map(q => { if (!img(q.image) || !/^[a-z]+(-[nsew])?$/.test(q.wall) || !num(q.u, 0, 60) || !num(q.v, 0, 12) || !num(q.w, .4, 4.6)) throw 0; return { image: q.image, wall: q.wall, u: q.u, v: q.v, w: q.w, ar: ['4:5', '1:1', 'orig'].includes(q.ar) ? q.ar : '4:5', frame: str(q.frame, 10), title: str(q.title, 60), sub: str(q.sub, 80), shift: num(q.shift, 0, 1) ? q.shift : .5, ph: 0, img: true, ...(num(q.fr, 2, 64) ? { fr: q.fr | 0 } : {}) }; });
      say(`В файле картин: ${fresh.length}. Прежние останутся на местах.`);
    } catch { fresh = null; say('Файл не подошёл. Нужен файл с новыми картинами.'); } ui();
  };
  $('impOk').onclick = async () => {
    const b = $('impOk'), t = { p_token: Auth.token }; b.disabled = true;
    try {
      const r = await Auth.rpc('dom_get', t); if (!r || !Array.isArray(r.items)) throw new Error('расстановка не прочиталась'); const have = new Set(r.items.map(key)), add = fresh.filter(q => !have.has(key(q))); if (!add.length) { say('Эти картины уже висят.'); fresh = null; return; }
      const items = [...r.items]; let n = 0; for (const { image, ...q } of add) { const k = 'p' + [...crypto.getRandomValues(new Uint8Array(8))].map(x => x.toString(16).padStart(2, '0')).join(''); say(`Загружаю ${++n} из ${add.length}`); await Auth.rpc('dom_image_put', { ...t, p_key: k, p_data: image }); items.push({ ...q, k }); }
      const s = await Auth.rpc('dom_save', { ...t, p_items: items, p_rev: r.rev }); if (s.conflict) throw new Error('расстановку только что изменили, попробуйте ещё раз'); say(`Сохранено. Добавлено картин: ${add.length}, всего ${items.length}.`); fresh = null;
    } catch (e) { say('Не сохранилось: ' + String(e.message || e).slice(0, 140)); } finally { b.disabled = false; ui(); }
  };
}
