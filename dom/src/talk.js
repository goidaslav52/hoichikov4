// Чат внутри дома. Кто может писать и как часто, решает сервер (supabase/v29.sql). Текст выводим только через textContent.
const HUES = ['#8fb8ff', '#ffb38a', '#9be2a5', '#f3a4d0', '#ffe08a', '#8fe0e6', '#c9b1ff', '#ff9f9f'];
const hue = n => HUES[[...n].reduce((a, c) => (a * 31 + c.codePointAt(0)) >>> 0, 7) % HUES.length];
export function initTalk($, { bubble, near, unlock, touch }) {
  let last = 0, first = true, busy = false, off = false, unread = 0, open = false, at = 0, seq = 0; const rows = new Map(), me = () => window.Auth?.me?.username, L = $('talkL');
  const make = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s !== undefined) e.textContent = s; return e; }, err = s => { $('talkE').textContent = s || ''; $('talkE').hidden = !s; };
  const badge = () => { $('talkN').hidden = !unread; $('talkN').textContent = unread > 9 ? '9+' : unread; $('talkBtn').setAttribute('aria-label', unread ? `Чат, новых сообщений: ${unread}` : 'Чат'); };
  const empty = () => { $('talk0').hidden = rows.size > 0; };
  function flash(n, t) { if (open) return; const f = $('feed'), d = make('div'), b = make('b', '', n); b.style.color = hue(n); d.append(b, ' ' + t); f.append(d); while (f.childNodes.length > 3) f.firstChild.remove(); setTimeout(() => d.remove(), 8000); }
  function add(m, old) {
    if (rows.has(m.i)) return; const r = make('div', 'msg'), h = make('div', 'mh'), b = make('b', '', m.n), d = new Date(m.a); b.style.color = hue(m.n); h.append(b, make('time', '', Number.isNaN(+d) ? '' : d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })));
    if (m.n === me() || window.Auth?.isAdmin) { const x = make('button', 'del', 'Удалить'); x.type = 'button'; x.setAttribute('aria-label', 'Удалить сообщение: ' + m.t.slice(0, 40)); x.onclick = async () => { x.disabled = true; try { await Auth.rpc('dom_chat_del', { p_token: Auth.token, p_id: m.i }); r.remove(); rows.delete(m.i); empty(); } catch (e) { x.disabled = false; err(String(e.message || e).slice(0, 120)); } }; h.append(x); }
    r.append(h, make('div', 'mt', m.t)); const low = L.scrollHeight - L.scrollTop - L.clientHeight < 60; L.append(r); rows.set(m.i, r); if (low || m.n === me()) L.scrollTop = L.scrollHeight;
    if (!old && m.n !== me()) { bubble(m.n, m.t); flash(m.n, m.t); if (!open) { unread++; badge(); } }
  }
  async function poll() {
    if (busy || off || !me()) return; busy = true; const s = seq;
    try {
      const r = await Auth.rpc('dom_chat_get', { p_token: Auth.token, p_after: last }); if (s !== seq) return;
      for (const m of Array.isArray(r?.m) ? r.m : []) if (Number.isFinite(m.i) && typeof m.n === 'string' && typeof m.t === 'string') { add({ i: m.i, n: m.n.slice(0, 40), t: m.t.slice(0, 200), a: m.a }, first); last = Math.max(last, m.i); }
      if (Array.isArray(r?.ids)) { const k = new Set(r.ids); for (const [i, e] of rows) if (!k.has(i)) { e.remove(); rows.delete(i); } } first = false; empty(); at = Date.now() + (open ? 2500 : near() ? 4000 : 10000);
    } catch (e) { at = Date.now() + 15000; if (/find the function|does not exist|PGRST202/i.test(e.message || '')) { off = true; $('talkBtn').hidden = true; } } finally { busy = false; }
  }
  function show(v) { if (v === open || (v && off)) return; open = v; $('talk').hidden = !v; $('talkBtn').setAttribute('aria-expanded', v); document.body.classList.toggle('talking', v); if (v) { unlock(); unread = 0; badge(); $('feed').replaceChildren(); at = 0; err(); empty(); L.scrollTop = L.scrollHeight; if (!touch) $('talkT').focus(); } else { $('talkT').blur(); $('talkBtn').focus({ preventScroll: true }); $('talkBtn').blur(); } }
  $('talkBtn').onclick = () => show(!open); $('talkX').onclick = () => show(false); $('talk').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') show(false); });
  $('talkF').onsubmit = async e => { e.preventDefault(); const t = $('talkT').value.trim(), b = $('talkOk'); if (!t || b.disabled) return; b.disabled = true; err(); try { await Auth.rpc('dom_say', { p_token: Auth.token, p_body: t }); $('talkT').value = ''; await poll(); L.scrollTop = L.scrollHeight; } catch (x) { err(String(x.message || x).slice(0, 120)); } b.disabled = false; if (!touch) $('talkT').focus(); };
  // клавиатура телефона не должна закрывать поле
  const vv = window.visualViewport; if (vv) { const f = () => $('talk').style.setProperty('--kb', Math.max(0, innerHeight - vv.height - vv.offsetTop) + 'px'); vv.addEventListener('resize', f); vv.addEventListener('scroll', f); }
  return { poll, show, get due() { return !off && Date.now() >= at; }, get open() { return open; }, reset() { seq++; last = 0; first = true; at = 0; unread = 0; rows.clear(); L.replaceChildren($('talk0')); $('feed').replaceChildren(); badge(); show(false); } };
}
