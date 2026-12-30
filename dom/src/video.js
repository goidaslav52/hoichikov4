// Экран с эдитом: видео грузится только по нажатию и выгружается, когда экран закрыли
export function initVideo($, keysOff) {
  const box = $('film'), v = $('filmV'), note = $('filmN'); let blob = null, back = null, turn = 0;
  function close() { turn++; box.hidden = true; try { v.pause?.(); } catch {} v.removeAttribute('src'); try { v.load?.(); } catch {} if (blob) { URL.revokeObjectURL(blob); blob = null; } back?.focus?.(); }
  // src: адрес файла или функция, которая вернёт Blob (так приходят личные эдиты, их отдаёт сайт только после входа)
  async function open(title, src) {
    keysOff(); back = document.activeElement; const my = ++turn; $('filmT').textContent = title; box.hidden = false; $('filmX').focus(); note.hidden = false; note.textContent = 'Загружаю…';
    try { let u = src; if (typeof src === 'function') { const b = await src(p => { if (my === turn) note.textContent = 'Загружаю: ' + p + ' %'; }); if (my !== turn) return; u = blob = URL.createObjectURL(b); } v.src = u; const p = v.play?.(); p?.catch?.(() => { if (my === turn) { note.hidden = false; note.textContent = 'Нажми на видео, чтобы начать'; } }); } catch (e) { if (my === turn) note.textContent = 'Эдит не загрузился. Закрой экран и попробуй ещё раз'; }
  }
  v.onplaying = () => { note.hidden = true; }; v.onerror = () => { if (v.getAttribute('src')) { note.hidden = false; note.textContent = 'Эдит не загрузился. Закрой экран и попробуй ещё раз'; } };
  $('filmX').onclick = close; box.onclick = e => { if (e.target === box) close(); }; box.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); e.preventDefault(); } e.stopPropagation(); });
  return { open, close, get on() { return !box.hidden; } };
}
