// Книга цитат: открывается у пюпитра в Зале книги, листается кнопками, стрелками и пальцем
import { QUOTES } from './quotes.js';
export function initBook($) {
  const pages = ['title', [0]]; for (let i = 1; i < QUOTES.length; i += 2) pages.push(QUOTES[i + 1] === undefined ? [i] : [i, i + 1]); if (pages.length % 2) pages.push([]);
  const wide = () => innerWidth >= 700; let at = 0, back = null; const make = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s) e.textContent = s; return e; };
  function page(i) {
    const p = make('div', 'pg'), q = pages[i]; if (q === 'title') { p.classList.add('ttl'); p.append(make('h2', '', 'Большая книга мыслей'), make('p', '', 'Записано в этом доме'), make('small', '', 'Первая цитата настоящая. Остальные придуманы для смеха.')); return p; }
    if (!q?.length) { p.classList.add('ttl'); p.append(make('p', '', 'Здесь будет следующая мысль. Она уже в пути.')); } else { if (i === 1) p.classList.add('one'); for (const n of q) p.append(make('blockquote', '', '«' + QUOTES[n].replace(/\.$/, '') + '»')); }
    p.append(make('i', 'no', String(i))); return p;
  }
  function draw(dir = 0) {
    const two = wide(); if (two) at -= at % 2; at = Math.max(0, Math.min(pages.length - (two ? 2 : 1), at)); const b = $('bookP'); b.className = two ? 'two' : ''; b.replaceChildren(page(at), ...(two ? [page(at + 1)] : []));
    if (dir) { void b.offsetWidth; b.classList.add(dir > 0 ? 'fwd' : 'rev'); } $('bookB').disabled = at === 0; $('bookF').disabled = at + (two ? 2 : 1) >= pages.length; $('bookN').textContent = `Страница ${two ? `${at} и ${at + 1}` : at} из ${pages.length - 1}`;
  }
  const go = d => { const was = at; at += d * (wide() ? 2 : 1); draw(d); if (at === was) $('bookP').className = wide() ? 'two' : ''; };
  const open = () => { back = document.activeElement; at = wide() ? 0 : 1; draw(); $('book').hidden = false; $('bookF').focus(); }, close = () => { $('book').hidden = true; back?.focus?.(); };
  $('bookB').onclick = () => go(-1); $('bookF').onclick = () => go(1); $('bookX').onclick = close; $('book').onclick = e => { if (e.target === $('book')) close(); };
  $('book').addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1); else if (e.key === 'Escape') close(); else { e.stopPropagation(); return; } e.preventDefault(); e.stopPropagation(); });
  let x0 = null; const P = $('bookP'); P.addEventListener('pointerdown', e => { x0 = e.clientX; }); P.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); }); P.addEventListener('pointercancel', () => { x0 = null; });
  addEventListener('resize', () => { if (!$('book').hidden) draw(); }); return { open, close, get at() { return at; }, pages };
}
