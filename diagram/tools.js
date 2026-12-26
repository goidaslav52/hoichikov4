// Дополнение к редактору схем: свои заготовки блоков и шаблоны, выравнивание, панель у выделенного, фигуры и смайлики.
// Подключается перед diagram.js и пользуется только тем, что он передал: DiagramTools(() => ({ doc, commit, … })).
//   блок: va — текст к верху 't' или к низу 'b' (нет — посередине); fix — размер блока не растёт от текста, число — желаемый размер шрифта
//   заготовки блоков: localStorage diagram_blocks = { v: 1, main: id | null, list: [{ id, name, s: { shape, w, h, fill, … } }] }
//   шаблоны схем: та же запись, что у обычной схемы, в IndexedDB docs с пометкой tpl: true, картинки в images — «id/ключ»
(function () {
'use strict';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const SHAPES = { plus: 'Крест', cross: 'Косой крест', penta: 'Пятиугольник', octa: 'Восьмиугольник', trap: 'Трапеция', heart: 'Сердце', moon: 'Полумесяц', bolt: 'Молния', bubble: 'Облачко речи', arrR: 'Стрелка вправо', arrL: 'Стрелка влево', arrU: 'Стрелка вверх', arrD: 'Стрелка вниз', arrLR: 'Стрелка в обе стороны' };
const ring = (n, a0 = -90) => Array.from({ length: n }, (_, k) => { const a = (a0 + k * 360 / n) * Math.PI / 180; return [.5 + Math.cos(a) / 2, .5 + Math.sin(a) / 2]; });
const full = P => { const x = P.map(p => p[0]), y = P.map(p => p[1]), x0 = Math.min(...x), y0 = Math.min(...y), w = Math.max(...x) - x0, h = Math.max(...y) - y0; return P.map(p => [(p[0] - x0) / w, (p[1] - y0) / h]); };
const ARR = [[0, .28], [.58, .28], [.58, 0], [1, .5], [.58, 1], [.58, .72], [0, .72]];
const UNIT = { // контуры в долях ширины и высоты
    plus: [[.33, 0], [.67, 0], [.67, .33], [1, .33], [1, .67], [.67, .67], [.67, 1], [.33, 1], [.33, .67], [0, .67], [0, .33], [.33, .33]],
    cross: [[.2, 0], [.5, .3], [.8, 0], [1, .2], [.7, .5], [1, .8], [.8, 1], [.5, .7], [.2, 1], [0, .8], [.3, .5], [0, .2]],
    penta: full(ring(5)), octa: full(ring(8, -67.5)), trap: [[.2, 0], [.8, 0], [1, 1], [0, 1]],
    heart: full(Array.from({ length: 60 }, (_, k) => { const t = k * Math.PI / 30; return [16 * Math.sin(t) ** 3, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; })),
    moon: full([...Array.from({ length: 31 }, (_, k) => { const a = (-60 - k * 8) * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }), ...Array.from({ length: 25 }, (_, k) => { const y = Math.sin(Math.PI / 3) * (1 - k / 12), r = 1.0; return [.5 + .42 - Math.sqrt(Math.max(0, r - y * y)) * .92 + (.0), y]; }).slice(1, -1)]),
    bolt: [[.6, 0], [.08, .56], [.44, .56], [.3, 1], [.92, .4], [.54, .4], [.78, 0]],
    bubble: [[.08, 0], [.92, 0], [.98, .03], [1, .1], [1, .66], [.98, .73], [.92, .76], [.42, .76], [.2, 1], [.22, .76], [.08, .76], [.02, .73], [0, .66], [0, .1], [.02, .03]],
    arrR: ARR, arrL: ARR.map(([x, y]) => [1 - x, y]), arrD: ARR.map(([x, y]) => [y, x]), arrU: ARR.map(([x, y]) => [y, 1 - x]),
    arrLR: [[0, .5], [.27, 0], [.27, .28], [.73, .28], [.73, 0], [1, .5], [.73, 1], [.73, .72], [.27, .72], [.27, 1]]
};
const BOX = { plus: [.1, .33, .8, .34], cross: [.25, .3, .5, .4], penta: [.18, .28, .64, .6], octa: [.1, .15, .8, .7], trap: [.18, .08, .64, .84], heart: [.16, .18, .68, .45], moon: [.05, .3, .4, .4], bolt: [.2, .4, .6, .2], bubble: [.05, .05, .9, .66], arrR: [.04, .3, .8, .4], arrL: [.16, .3, .8, .4], arrU: [.3, .2, .4, .76], arrD: [.3, .04, .4, .76], arrLR: [.14, .3, .72, .4] };
// Окно «Фигуры»: [форма, название, ширина, высота]
const FIGS = [['ellipse', 'Круг', 100, 100], ['rect', 'Квадрат', 100, 100], ['round', 'Скруглённый квадрат', 100, 100], ['rect', 'Прямоугольник', 150, 90], ['ellipse', 'Овал', 150, 90], ['tri', 'Треугольник', 110, 96], ['diamond', 'Ромб', 110, 110], ['star', 'Звезда', 110, 110], ['plus', 'Крест', 100, 100], ['cross', 'Косой крест', 96, 96], ['penta', 'Пятиугольник', 106, 100], ['hex', 'Шестиугольник', 120, 104], ['octa', 'Восьмиугольник', 100, 100], ['para', 'Параллелограмм', 140, 90], ['trap', 'Трапеция', 140, 90], ['heart', 'Сердце', 110, 100], ['moon', 'Полумесяц', 74, 110], ['bolt', 'Молния', 84, 120], ['shield', 'Щит', 92, 108], ['bubble', 'Облачко речи', 150, 110], ['arrR', 'Стрелка вправо', 130, 84], ['arrL', 'Стрелка влево', 130, 84], ['arrU', 'Стрелка вверх', 84, 130], ['arrD', 'Стрелка вниз', 84, 130], ['arrLR', 'Стрелка в обе стороны', 150, 84]];
const EMOJI = {
    'Лица': '😀 😂 😊 😍 😎 🤔 😐 😢 😭 😡 😱 😴 🤡 👻 👽 🤖', 'Люди и жесты': '👍 👎 👏 🙏 💪 🤝 ✌️ 👉 👈 👆 👇 👑 🕵️ 👮 👷 👶',
    'Война и власть': '⚔️ 🛡️ 💣 💥 🔥 🚩 🏴 🏳️ 💀 ☠️ 🎯 🎖️ ⚖️ 🏛️ 🏰 🕊️', 'Места и техника': '🏠 🏭 🏙️ 🌾 ⛏️ 🛢️ ⚓ ✈️ 🚢 🚂 🚗 🚀 🌍 🗺️ 🏔️ 🌊',
    'Знаки': '✅ ❌ ❗ ❓ ⚠️ ⛔ ⭐ ❤️ 💔 ⚡ 💰 💎 📈 📉 🔒 🔑', 'Разное': '📌 📜 📚 📅 ⏰ 💡 📢 📰 ✉️ 🎓 🎉 🏆 🎁 ⚙️ 🔍 ☢️'
};

function DiagramTools(get) {
let env;
const E = () => env || (env = get());

// ===================== Формы и пустые контуры =====================
const poly = n => UNIT[n.shape] && UNIT[n.shape].map(p => [p[0] * n.w, p[1] * n.h]);
const textBox = n => { const b = BOX[n.shape]; return b && { x: b[0] * n.w, y: b[1] * n.h, w: b[2] * n.w, h: b[3] * n.h }; };
const forms = () => [...E().BLOCKS, ...Object.keys(SHAPES)];
// Контур без заливки и текста: ловит мышь только линией, сквозь середину видно и выделяется то, что под ним
const hollow = n => n.t === 'node' && n.fill === 'none' && !n.text && !n.img && forms().includes(n.shape);
function far(n, p, tol) {
    const P = E().polyPts(n);
    return !P.some((a, k) => { const b = P[(k + 1) % P.length], x = n.x + a[0], y = n.y + a[1], dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p.x - x) * dx + (p.y - y) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p.x - x - dx * t, p.y - y - dy * t) <= tol; });
}
function hit(n) { const { s, toD, polyPts } = E(); return s('path', { d: toD(polyPts(n).map(p => ({ x: p[0], y: p[1] }))) + 'Z', fill: 'none', stroke: 'transparent', 'stroke-width': Math.max(16, n.sw + 10), 'pointer-events': 'stroke', 'data-hit': 1 }); }

// ===================== Текст в блоке =====================
const va = n => n.va === 't' ? 0 : n.va === 'b' ? 1 : .5;
function clean(r) {
    const o = {};
    if (r.t === 'edge') return r.lm === 'along' ? { lm: 'along' } : o;
    if (r.va === 't' || r.va === 'b') o.va = r.va;
    if (Number.isFinite(+r.fix) && +r.fix > 0) o.fix = clamp(+r.fix, 6, 200);
    return o;
}
// Блок с постоянным размером: вместо блока меняется шрифт
function shrink(n) {
    const { wrap, textWidth, LH } = E(), pic = n.img ? 40 : 0;
    n.fs = n.fix;
    if (!n.text) return;
    const words = n.text.split(/\s+/);
    while (n.fs > 7) {
        const b = E().textBox(n);
        if (wrap(n, b.w).length * n.fs * LH + pic <= b.h + 2 && textWidth(n, words) <= b.w) break;
        n.fs = Math.max(7, n.fs - (n.fs > 24 ? 2 : 1));
    }
}
// Самый крупный шрифт, при котором текст ещё помещается в блок целыми словами
function fitFont(nodes) {
    const { wrap, textWidth, LH } = E();
    nodes.filter(n => n.text && forms().includes(n.shape)).forEach(n => {
        const words = n.text.split(/\s+/), pic = n.img ? 40 : 0, b = E().textBox(n);
        for (n.fs = 200; n.fs > 7; n.fs--) if (wrap(n, b.w).length * n.fs * LH + pic <= b.h && textWidth(n, words) <= b.w) break;
        if (n.fix) n.fix = n.fs;
    });
    E().commit();
}
// Размер шрифта: блок подстраивается от исходного размера, а не растёт с каждой набранной цифрой. Длинное слово раздвигает блок, а не рвётся
function fontSize(items, set) {
    const base = items.filter(n => n.t === 'node' && !n.fix && forms().includes(n.shape)).map(n => ({ n, x: n.x, w: n.w, h: n.h }));
    return v => {
        base.forEach(({ n, x, w, h }) => {
            n.x = x; n.w = w; n.h = h;
            const need = E().textWidth({ ...n, fs: v }, n.text.split(/\s+/)) + 1, have = E().textBox(n).w;
            if (need > have) { n.w = Math.ceil(w * need / have); while (E().textBox(n).w > need + 8 && n.w > w) n.w -= 4; n.x = x + (w - n.w) / 2; }
        });
        set(v);
    };
}
// Поле с числом: сразу видно на схеме, в историю попадает после Enter, стрелок вверх и вниз или ухода из поля
function number(label, value, min, max, step, set, done) {
    const el = E().h('input', { class: 'fld dt-num', type: 'number', min, max, step, value, 'aria-label': label, title: label,
        oninput: e => { const v = +e.target.value; if (e.target.value !== '' && v >= min && v <= max) { set(v); E().render(); } },
        onchange: e => { const v = e.target.value === '' ? +value : clamp(+e.target.value || 0, min, max); value = v; e.target.value = v; set(v); if (done) done(v); E().commit(true); } });
    return el;
}
function sizePanel(nodes) {
    const { h, LH } = E(), L = nodes.filter(n => n.shape !== 'text' && n.shape !== 'legend'), pic = n => n.shape === 'image' || n.shape === 'flag';
    if (!L.length || L.length !== nodes.length) return [];
    const v = n => Math.round(n * 10) / 10, sync = () => { W.value = v(L[0].w); H.value = v(L[0].h); };
    const set = (k, o) => q => L.forEach(n => { const z = q / n[k]; if (pic(n)) n[o] = Math.max(8, n[o] * z); n[k] = q; }); // картинка и флаг не искажаются
    const done = () => { L.forEach(n => E().fitText(n)); sync(); };
    const W = number('Ширина', v(L[0].w), 12, 20000, 1, set('w', 'h'), done), H = number('Высота', v(L[0].h), 12, 20000, 1, set('h', 'w'), done);
    return [h('div', { class: 'row' }, h('label', {}, 'Размер'), W, h('span', { class: 'note' }, '×'), H)];
}
function fixed(nodes, on) { nodes.forEach(n => { if (on) n.fix = n.fs; else { n.fs = n.fix || n.fs; delete n.fix; } E().fitText(n); }); }

// ===================== Свои заготовки блоков =====================
const LOOK = ['shape', 'w', 'h', 'fill', 'stroke', 'sw', 'dash', 'color', 'fs', 'font', 'bo', 'it', 'al', 'va', 'op'];
let cur; // undefined — основная, null — обычная форма из меню, id — выбранная заготовка
function blocks() {
    let r = null;
    try { r = JSON.parse(E().store.get('diagram_blocks')); } catch (e) { /* испорченная запись */ }
    const { cleanItem, BLOCKS } = E(), list = (r && Array.isArray(r.list) ? r.list : []).slice(0, 60).map(q => {
        const n = q && q.s && cleanItem({ ...q.s, id: q.id, t: 'node', x: 0, y: 0 });
        return n && forms().includes(n.shape) && { id: n.id, name: String(q.name || 'Блок').slice(0, 40), s: style(n) };
    }).filter(Boolean);
    return { main: r && list.some(q => q.id === r.main) ? r.main : null, list };
}
const keep = B => E().store.set('diagram_blocks', JSON.stringify({ v: 1, main: B.main, list: B.list }));
const style = n => { const o = {}; LOOK.forEach(k => { if (n[k] != null) o[k] = n[k]; }); if (n.fix) o.fs = n.fix; return o; };
function current(dbl) { const B = blocks(), id = dbl || cur === undefined ? B.main : cur; return id && B.list.find(q => q.id === id) || null; }
function build(q, x, y) { const { newNode, snapG } = E(), { shape, w, h, ...o } = q.s; return newNode(shape, snapG(x - w / 2), snapG(y - h / 2), w, h, '', { ...o, fix: o.fs }); }
function apply(nodes, q) {
    nodes.forEach(n => { const cx = n.x + n.w / 2, cy = n.y + n.h / 2; delete n.va; Object.assign(n, q.s, { fix: q.s.fs }); n.x = cx - n.w / 2; n.y = cy - n.h / 2; E().fitText(n); });
    E().commit();
}
const icon = q => { const { s, drawNode, bgColor } = E(), n = { ...q.s, id: 'p', t: 'node', x: 0, y: 0, text: '' }, m = n.sw / 2 + 2; return s('svg', { viewBox: `${-m} ${-m} ${n.w + m * 2} ${n.h + m * 2}`, preserveAspectRatio: 'xMidYMid meet' }, drawNode(n, { bg: bgColor(), img: () => null, pre: 'p' })); };
function blockMenu(shapes) {
    const B = blocks(), pick = id => () => { cur = id; E().setTool('node'); };
    const mine = B.list.map(q => [null, q.name + (q.id === B.main ? ' (основная)' : ''), pick(q.id), null, E().h('span', { class: 'dt-mi' }, icon(q))]);
    return [...mine, mine.length && '-', ...shapes.map(i => [i[0], i[1], () => { cur = null; i[2](); }, i[3], i[4]]), '-', ['bookmark-simple', B.list.length ? 'Мои заготовки' : 'Как сделать свою заготовку', openBlocks]].filter(Boolean);
}
function makeBlock(n) {
    const { h, dialog, toast, uid } = E(), box = dialog('Заготовка блока', 440), B = blocks();
    const name = h('input', { class: 'fld', maxLength: 40, value: (n.text || '').replace(/\s+/g, ' ').trim().slice(0, 40) || 'Мой блок', 'aria-label': 'Название' }), main = h('input', { type: 'checkbox', checked: true });
    const ok = () => {
        const q = { id: uid(), name: name.value.trim() || 'Мой блок', s: style(n) };
        B.list.push(q);
        if (main.checked) { B.main = q.id; cur = undefined; }
        keep(B);
        n.fix = n.fix || n.fs;
        box.parentNode.remove(); E().commit();
        toast(main.checked ? 'Готово. Новые блоки будут такими же' : 'Готово. Заготовка лежит в меню «Блок»');
    };
    name.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
    box.append(h('div', { class: 'dt-pv' }, icon({ s: style(n) })), h('p', { class: 'note' }, `Запомнятся форма, размер ${Math.round(n.w)}×${Math.round(n.h)}, цвета, контур и шрифт. Если текст не влезает, уменьшится шрифт, а не изменится блок.`),
        h('div', { class: 'row' }, h('label', {}, 'Название'), name), h('label', { class: 'dt-ck' }, main, 'Основная: все новые блоки ставить такими'), h('div', { class: 'row' }, h('button', { class: 'btn pri', onclick: ok }, 'Сохранить заготовку')));
    name.select();
}
function openBlocks() {
    const { h, ib, dialog, selected, toast } = E(), box = dialog('Мои заготовки блоков', 640), B = blocks(), L = selected().filter(n => n.t === 'node' && forms().includes(n.shape) && !n.lock);
    if (!B.list.length) return box.append(h('p', { class: 'note' }, 'Настройте один блок так, как нужно: размер, цвет, контур, шрифт. Выделите его и нажмите «В заготовку» на панели над ним. После этого новые блоки будут получаться такими же.'));
    box.append(h('p', { class: 'note', style: 'margin-bottom:8px' }, 'Звезда отмечает основную: такими получаются все новые блоки. Остальные выбираются в меню «Блок».'));
    B.list.forEach(q => {
        let sure = false;
        box.append(h('div', { class: 'dt-row' }, h('span', { class: 'dt-ic', style: 'background:' + E().bgColor() }, icon(q)),
            h('input', { class: 'fld', value: q.name, maxLength: 40, 'aria-label': 'Название', onchange: e => { q.name = e.target.value.trim() || q.name; keep(B); } }), h('span', { class: 'note' }, `${Math.round(q.s.w)}×${Math.round(q.s.h)}`),
            ib('star', q.id === B.main ? 'Основная. Нажмите, чтобы снять' : 'Сделать основной', () => { B.main = q.id === B.main ? null : q.id; cur = undefined; keep(B); openBlocks(); }, q.id === B.main),
            L.length > 0 && h('button', { class: 'btn', onclick: () => { box.parentNode.remove(); apply(L, q); } }, 'Применить к выделенным'),
            L.length === 1 && h('button', { class: 'btn', title: 'Взять размер и вид выделенного блока', onclick: () => { q.s = style(L[0]); keep(B); toast('Заготовка обновлена'); openBlocks(); } }, 'Обновить по выделенному'),
            h('button', { class: 'btn', title: 'Удалить', 'aria-label': 'Удалить заготовку', onclick: e => { if (!sure) { sure = true; e.currentTarget.textContent = 'Точно?'; return; } B.list = B.list.filter(x => x !== q); if (B.main === q.id) B.main = null; if (cur === q.id) cur = undefined; keep(B); openBlocks(); } }, E().ph('trash'))));
    });
}
function sameSize(L) {
    const f = forms(), A = L.filter(n => n.t === 'node' && !n.lock), B = A.filter(n => f.includes(n.shape)), C = A.filter(n => n.shape === 'image' || n.shape === 'flag');
    const set = (n, w, h) => { n.x += (n.w - w) / 2; n.y += (n.h - h) / 2; n.w = w; n.h = h; };
    if (B.length > 1) { // по самому большому: текст нигде не вылезет
        const w = Math.max(...B.map(n => n.w)), h = Math.max(...B.map(n => n.h));
        B.forEach(n => { set(n, w, h); E().fitText(n); });
        const m = Math.max(...B.map(n => n.h));
        B.forEach(n => set(n, w, m));
    }
    if (C.length > 1) { const h = Math.max(...C.map(n => n.h)); C.forEach(n => set(n, n.w * h / n.h, h)); }
    E().commit();
}

// ===================== Свои шаблоны схем =====================
async function allTpl() { const { db, wait } = E(), d = await db(); return (await wait(d.transaction('docs').objectStore('docs').getAll())).filter(r => r.tpl).sort((a, b) => b.updated - a.updated); }
async function tplPics(r) {
    const { db, wait, okImage } = E(), d = await db(), st = d.transaction('images').objectStore('images'), m = {};
    const K = [...new Set(r.data.items.map(i => i.img).filter(Boolean))], got = await Promise.all(K.map(k => wait(st.get(r.id + '/' + k))));
    K.forEach((k, j) => { if (okImage(got[j])) m[k] = got[j]; });
    return m;
}
async function putTpl(id, name, data, pics) {
    const { db, done } = E(), d = await db(), tx = d.transaction(['docs', 'images'], 'readwrite'), fin = done(tx), st = tx.objectStore('images');
    data = { ...JSON.parse(JSON.stringify(data)), name };
    tx.objectStore('docs').put({ id, name, updated: Date.now(), tpl: true, data, rev: Math.random() });
    st.delete(IDBKeyRange.bound(id + '/', id + '/\uffff'));
    for (const k of new Set(data.items.map(i => i.img))) if (k && pics[k]) st.put(pics[k], id + '/' + k);
    await fin;
}
const oops = e => { console.error(e); E().toast(e && e.name === 'QuotaExceededError' ? 'В браузере кончилось место для шаблонов' : 'Браузер не даёт хранить шаблоны. Скачайте схему файлом', true); };
async function saveTemplate() {
    const { h, dialog, doc, images, toast, uid, empty, endEdit } = E();
    endEdit();
    if (empty()) return;
    let list = [];
    try { list = await allTpl(); } catch (e) { return oops(e); }
    const box = dialog('Сохранить как шаблон', 460), same = list.find(r => r.name === doc().name);
    const name = h('input', { class: 'fld', maxLength: 80, value: doc().name, 'aria-label': 'Название шаблона' });
    const to = h('select', { 'aria-label': 'Куда сохранить', onchange: e => { const r = list.find(q => q.id === e.target.value); if (r) name.value = r.name; } }, h('option', { value: '' }, 'Новый шаблон'), ...list.map(r => h('option', { value: r.id, selected: r === same }, 'Обновить «' + r.name + '»')));
    const ok = async () => { try { await putTpl(to.value || uid(), name.value.trim().slice(0, 80) || 'Мой шаблон', doc(), images()); box.parentNode.remove(); toast('Шаблон сохранён. Он в окне «Заготовки»'); } catch (e) { oops(e); } };
    name.addEventListener('keydown', e => { if (e.key === 'Enter') ok(); });
    box.append(h('p', { class: 'note' }, 'Каждый раз будет открываться новая копия: меняйте в ней что угодно, шаблон останется прежним.'), list.length ? h('div', { class: 'row' }, h('label', {}, 'Куда'), to) : '', h('div', { class: 'row' }, h('label', {}, 'Название'), name), h('div', { class: 'row' }, h('button', { class: 'btn pri', onclick: ok }, 'Сохранить')));
    name.select();
}
// Раздел «Мои шаблоны» в окне «Заготовки», над готовыми
async function templates(box) {
    const { h, ph, ib, preview, cleanDoc, newDoc, doc, images, download, okImage, toast, openTemplates, uid } = E(), host = h('div', {}), again = () => { if (box.isConnected) openTemplates(); };
    const file = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none', onchange: async e => {
        try {
            const r = JSON.parse(await e.target.files[0].text()), m = {};
            if (r.app !== 'hoichikov4-diagram' || !Array.isArray(r.items)) throw 0;
            for (const k in r.images || {}) if (/^[\w-]{1,40}$/.test(k) && okImage(r.images[k])) m[k] = r.images[k];
            const d = cleanDoc(r);
            await putTpl(uid(), d.name, d, m);
            again();
        } catch (err) { toast('Это не файл схемы', true); }
    } });
    box.children[0].after(host);
    let list = [];
    try { list = await allTpl(); } catch (e) { return; }
    const g = h('div', { class: 'cards' });
    host.append(h('h3', { class: 'dt-h' }, 'Мои шаблоны'), h('div', { class: 'row', style: 'margin-bottom:8px' }, doc().items.length > 0 && h('button', { class: 'btn', onclick: saveTemplate }, ph('bookmark-simple'), 'Сохранить открытую схему'), h('button', { class: 'btn', onclick: () => file.click() }, ph('file-arrow-up'), 'Добавить из файла'), file), g, h('h3', { class: 'dt-h' }, 'Готовые'));
    if (!list.length) g.replaceWith(h('p', { class: 'note' }, 'Пока нет. Нарисуйте схему и сохраните её здесь: потом будете открывать копию и менять только нужное.'));
    for (const r of list) {
        const data = cleanDoc(r.data), pv = h('div', { class: 'pv' }), title = h('b', { title: r.name }, r.name);
        let pics = {}, sure = '';
        const load = tplPics(r).then(m => { pics = m; pv.replaceChildren(preview(data, m)); }).catch(() => {});
        const go = async () => { await load; box.parentNode.remove(); newDoc(JSON.parse(JSON.stringify(data)), { ...pics }); };
        const twice = (k, f) => e => { if (sure !== k) { sure = k; e.currentTarget.textContent = 'Точно?'; return; } f().then(again, oops); };
        const btn = (ic, t, f) => h('button', { class: 'btn', title: t, 'aria-label': t, onclick: f }, ph(ic));
        pv.addEventListener('click', go);
        pv.append(preview(data));
        g.append(h('div', { class: 'card' }, pv, h('div', { class: 'cp' }, title, h('div', { class: 'row' }, h('button', { class: 'btn', onclick: go }, 'Открыть копию')), h('div', { class: 'row' },
            btn('pencil-simple', 'Переименовать', () => { const f = h('input', { class: 'fld', value: r.name, maxLength: 80, 'aria-label': 'Название шаблона', onchange: async e => { try { await load; await putTpl(r.id, e.target.value.trim() || r.name, data, pics); again(); } catch (err) { oops(err); } } }); title.replaceWith(f); f.select(); }),
            doc().items.length > 0 && btn('arrows-clockwise', 'Заменить открытой схемой', twice('up', () => putTpl(r.id, r.name, doc(), images()))),
            btn('download-simple', 'Скачать файлом', async () => { await load; download(new Blob([JSON.stringify({ app: 'hoichikov4-diagram', ...data, images: pics })], { type: 'application/json' }), (r.name.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'шаблон') + '.json'); }),
            btn('trash', 'Удалить шаблон', twice('del', async () => { const { db, done } = E(), d = await db(), tx = d.transaction(['docs', 'images'], 'readwrite'), fin = done(tx); tx.objectStore('docs').delete(r.id); tx.objectStore('images').delete(IDBKeyRange.bound(r.id + '/', r.id + '/\uffff')); await fin; }))))));
    }
}

// ===================== Выравнивание =====================
// Группа двигается целиком
function units(L) {
    const { doc, bounds, shiftItem } = E(), seen = new Set(), out = [];
    L.filter(n => n.t === 'node' && !n.lock && !n.hid).forEach(n => {
        if (seen.has(n.id)) return;
        const items = n.g ? doc().items.filter(i => i.g === n.g && !i.lock) : [n];
        items.forEach(i => seen.add(i.id));
        const b = bounds(items.filter(i => i.t === 'node'));
        out.push({ x: b.x, y: b.y, w: b.x2 - b.x, h: b.y2 - b.y, move(dx, dy) { items.forEach(i => shiftItem(i, JSON.parse(JSON.stringify(i)), dx, dy)); this.x += dx; this.y += dy; } });
    });
    return out;
}
const mid = (u, ax) => ax === 'x' ? u.x + u.w / 2 : u.y + u.h / 2;
const shift = (u, ax, d) => u.move(ax === 'x' ? d : 0, ax === 'y' ? d : 0);
function line(L, ax) { // центры на одной прямой: ax = 'y' — в ряд, 'x' — в столбец
    const U = units(L);
    if (U.length < 2) return;
    const lo = Math.min(...U.map(u => ax === 'x' ? u.x : u.y)), hi = Math.max(...U.map(u => ax === 'x' ? u.x + u.w : u.y + u.h)), c = Math.round((lo + hi) / 2), o = ax === 'x' ? 'y' : 'x', d = o === 'x' ? 'w' : 'h';
    U.forEach(u => shift(u, ax, c - mid(u, ax)));
    U.sort((a, b) => mid(a, o) - mid(b, o)); // стояли друг над другом — раздвигаем
    for (let k = 1; k < U.length; k++) { const p = U[k - 1], g = U[k][o] - p[o] - p[d]; if (g < 0) U.slice(k).forEach(u => shift(u, o, 30 - g)); }
    E().commit();
}
function gaps(L, ax) {
    const U = units(L), span = q => Math.max(...U.map(u => mid(u, q))) - Math.min(...U.map(u => mid(u, q)));
    if (U.length < 3) return;
    ax = ax || (span('x') >= span('y') ? 'x' : 'y');
    const d = ax === 'x' ? 'w' : 'h';
    U.sort((a, b) => mid(a, ax) - mid(b, ax));
    const z = U[U.length - 1], gap = Math.max(16, (z[ax] + z[d] - U[0][ax] - U.reduce((q, u) => q + u[d], 0)) / (U.length - 1));
    let p = U[0][ax];
    U.forEach(u => { shift(u, ax, p - u[ax]); p += u[d] + gap; });
    E().commit();
}
// Почти ровные ряды и столбцы делает ровными: разница центров меньше трети блока
function tidy(L) {
    const U = units(L.length > 1 ? L : E().doc().items.filter(n => n.shape !== 'frame'));
    ['y', 'x'].forEach(ax => {
        const d = ax === 'x' ? 'w' : 'h', S = [...U].sort((a, b) => mid(a, ax) - mid(b, ax)), G = [];
        S.forEach(u => { const g = G[G.length - 1]; if (g && mid(u, ax) - mid(g[0], ax) <= Math.max(14, Math.min(u[d], g[0][d]) * .4)) g.push(u); else G.push([u]); });
        G.forEach(g => { const c = Math.round(g.reduce((q, u) => q + mid(u, ax), 0) / g.length); g.forEach(u => shift(u, ax, c - mid(u, ax))); });
    });
    E().commit();
}
function straighten(edges) {
    const { byId, center, doc, autoSides } = E(), links = id => doc().items.filter(i => i.t === 'edge' && (i.a.id === id || i.b.id === id)).length;
    edges.forEach(e => {
        const A = e.a.id && byId(e.a.id), B = e.b.id && byId(e.b.id), a = A ? center(A) : e.a, b = B ? center(B) : e.b, ax = ['l', 'r'].includes(autoSides(A, B, a, b)[0]) ? 'y' : 'x', d = ax === 'x' ? 'w' : 'h', gap = b[ax] - a[ax];
        delete e.bend; delete e.k; delete e.m;
        if (A) e.a = { id: A.id };
        if (B) e.b = { id: B.id };
                if (!B) e.b = { ...e.b, [ax]: a[ax] };
        else if (!A) e.a = { ...e.a, [ax]: b[ax] };
        else if (Math.abs(gap) > .5) {
            // подвигаем блок, у которого меньше стрелок, если сдвиг небольшой и он ни на кого не наедет
            const cand = [B, A].sort((p, q) => links(p.id) - links(q.id)).find(N => {
                if (N.lock || N.g || Math.abs(gap) > Math.min(A[d], B[d]) * .5) return false;
                const q = N === B ? -gap : gap, x = N.x + (ax === 'x' ? q : 0), y = N.y + (ax === 'y' ? q : 0);
                return !doc().items.some(i => i.t === 'node' && i !== N && !i.hid && !i.lock && i.shape !== 'frame' && i.x < x + N.w && i.x + i.w > x && i.y < y + N.h && i.y + i.h > y);
            });
            if (!cand) { if (e.mode !== 'fat') e.mode = 'elbow'; return; } // далеко друг от друга: ровной будет только ломаная
            units([cand]).forEach(u => shift(u, ax, cand === B ? -gap : gap));
        }
        if (e.mode !== 'fat') e.mode = 'straight';
    });
    E().commit();
}
// Середина изгиба и подпись ровно посередине
function middle(edges) {
    edges.forEach(e => {
        e.lt = .5;
        if (e.m) { const P = E().edgeGeom(e).pts, a = P[0], b = P[P.length - 1]; e.m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; } else { delete e.k; if (e.bend) e.bend = { t: .5, d: e.bend.d }; }
    });
    E().commit();
}
// Блок по центру тех, с кем он соединён; без стрелок — по центру ближайшего ряда под ним
function centerOver(n) {
    const { doc, byId, toast } = E(), I = doc().items, S = { b: [], t: [], r: [], l: [] };
    new Set(I.filter(e => e.t === 'edge' && e.a.id && e.b.id && e.a.id !== e.b.id && (e.a.id === n.id || e.b.id === n.id)).map(e => byId(e.a.id === n.id ? e.b.id : e.a.id))).forEach(q => S[q.y >= n.y + n.h ? 'b' : q.y + q.h <= n.y ? 't' : q.x > n.x ? 'r' : 'l'].push(q));
    let side = Object.keys(S).reduce((a, k) => S[k].length > S[a].length ? k : a, 'b'), L = S[side];
    if (!L.length) {
        const low = I.filter(i => i.t === 'node' && i !== n && !i.hid && i.shape !== 'frame' && !i.lock && i.y >= n.y + n.h - 4), top = Math.min(...low.map(i => i.y + i.h / 2));
        L = low.filter(i => i.y + i.h / 2 - top < i.h / 2);
    }
    if (!L.length) return toast('Рядом нет блоков, по которым ставить центр', true);
    const ax = side === 'l' || side === 'r' ? 'y' : 'x', c = L.map(i => ax === 'x' ? i.x + i.w / 2 : i.y + i.h / 2);
    units([n]).forEach(u => shift(u, ax, (Math.min(...c) + Math.max(...c)) / 2 - mid(u, ax)));
    E().commit();
}

// ===================== Подпись по изгибу стрелки =====================
//   стрелка: lm: 'along' — подпись идёт вдоль линии, у широкой лежит внутри тела (нет — горизонтально, как раньше)
const R = v => Math.round(v * 100) / 100;
// Прямой кусок ломаной, на котором стоит подпись: через угол её не гнём
function straightRun(P, L, d, need) {
    const runs = [];
    let from = 0;
    for (let k = 1; k <= P.length - 1; k++) {
        const turn = k < P.length - 1 && Math.abs((P[k].x - P[k - 1].x) * (P[k + 1].y - P[k].y) - (P[k].y - P[k - 1].y) * (P[k + 1].x - P[k].x)) > .02 * (L[k] - L[k - 1]) * (L[k + 1] - L[k]);
        if (turn || k === P.length - 1) { runs.push([L[from], L[k]]); from = k; }
    }
    const here = runs.find(r => d >= r[0] && d <= r[1]);
    return here && here[1] - here[0] >= need ? here : runs.reduce((a, b) => b[1] - b[0] > a[1] - a[0] ? b : a);
}
// Толщина широкой стрелки: «Удар» и широкие виды из looks.js. У тонкой нет
function thick(e, T) {
    if (e.mode !== 'fat') return E().wide ? E().wide(e, T) : null;
    const w = E().fatW(e), hl = Math.min(w * 1.5, T * .5);
    return { hl, half: s => w * (.34 + .16 * clamp(s / (T - hl || 1), 0, 1)) };
}
function along(e, P, L) {
    const { textWidth, headTrim, at } = E(), T = L[L.length - 1], B = thick(e, T), text = e.text.replace(/\s*\n\s*/g, ' ').trim();
    const wide = q => textWidth({ ...e, fs: q }, [text]);
    let lo = B ? 5 : headTrim(e.hA || 'none', e.sw) + 5, hi = B ? T - B.hl * .72 - 2 : T - headTrim(e.hB || 'none', e.sw) - 5;
    if (e.mode === 'elbow') { const r = straightRun(P, L, T * e.lt, wide(e.fs) + 8); lo = Math.max(lo, r[0] + 3); hi = Math.min(hi, r[1] - 3); }
    let fs = e.fs, out = text, c = 0, tw = 0;
    for (;; fs -= fs > 24 ? 2 : 1) {
        tw = wide(fs); c = clamp(T * e.lt, Math.min((lo + hi) / 2, lo + tw / 2), Math.max((lo + hi) / 2, hi - tw / 2));
        // у хвоста широкая стрелка тоньше: меряем тело там, где начинается подпись
        const room = B ? 2 * B.half(Math.max(0, c - tw / 2)) : Infinity;
        if ((tw <= hi - lo && fs * .98 <= room) || fs <= 7) break;
    }
    fs = Math.max(fs, 6);
    if (tw > hi - lo) { const W = q => textWidth({ ...e, fs }, [q + '…']); let m = 1, z = text.length; while (m < z) { const q = (m + z + 1) >> 1; if (W(text.slice(0, q)) <= hi - lo) m = q; else z = q - 1; } out = text.slice(0, m).trimEnd() + '…'; tw = textWidth({ ...e, fs }, [out]); c = (lo + hi) / 2; }
    const a = Math.max(0, c - tw / 2 - 6), b = Math.min(T, c + tw / 2 + 6), n = clamp(Math.ceil((b - a) / 4), 2, 600), pa = at(P, L, a), pb = at(P, L, b), dx = pb.x - pa.x;
    const back = dx < -1 || (Math.abs(dx) <= 1 && pb.y > pa.y), pts = []; // справа налево и сверху вниз переворачиваем, чтобы текст не стоял вверх ногами
    for (let k = 0; k <= n; k++) {
        const s = back ? b - (b - a) * k / n : a + (b - a) * k / n, q = at(P, L, s), u = at(P, L, s - 6), v = at(P, L, s + 6), m = (Math.hypot(v.x - u.x, v.y - u.y) || 1) * (back ? -1 : 1);
        pts.push({ x: q.x - (v.y - u.y) / m * fs * .35, y: q.y + (v.x - u.x) / m * fs * .35, cx: q.x, cy: q.y });
    }
    const o = back ? b - c : c - a;
    return { pts, fs, text: out, at: o / (b - a || 1) };
}
function alongBox(e, P, L) {
    const A = along(e, P, L), m = A.fs * .75, x = A.pts.map(p => p.cx), y = A.pts.map(p => p.cy), o = { x: Math.min(...x) - m, y: Math.min(...y) - m, lines: [A.text] };
    o.w = Math.max(...x) + m - o.x; o.h = Math.max(...y) + m - o.y;
    return o;
}
function drawAlong(e, P, L, color, ctx, bg) {
    const { s, ink, contrast, FONTS, toD } = E(), A = along(e, P, L), fat = !!thick(e, L[L.length - 1]), c = ink(e.color, fat ? color : ctx.bg), id = (ctx.pre || 'a-') + e.id + '-t', g = s('g', { 'data-label': 1 });
    // обводку букв рисуем отдельным слоем снизу: на кривой каждая буква иначе закрывает соседнюю
    const text = o => { const t = s('text', { 'font-family': FONTS[e.font || 'sans'], 'font-size': A.fs, 'font-weight': e.bo ? 'bold' : null, 'font-style': e.it ? 'italic' : null, 'text-anchor': 'middle', ...o }), p = s('textPath', { href: '#' + id, startOffset: R(A.at * 100) + '%' }); p.textContent = A.text; t.append(p); return t; };
    const axis = o => s('path', { d: toD(A.pts.map(q => ({ x: q.cx, y: q.cy }))), fill: 'none', ...o });
    g.append(s('path', { id, d: 'M' + A.pts.map(q => R(q.x) + ' ' + R(q.y)).join('L'), fill: 'none' }), axis({ stroke: 'transparent', 'stroke-width': R(A.fs * 1.2), 'data-hit': 1 }));
    if (!fat && !ctx.clear) g.append(axis({ stroke: bg, 'stroke-width': R(Math.max(A.fs * 1.15, e.sw + 4, e.look && E().reach ? E().reach({ sw: e.sw, look: e.look }, 0) * 2 : 0)) }));
    if (!fat && ctx.clear) g.append(text({ fill: contrast(c), stroke: contrast(c), 'stroke-width': R(Math.max(3, A.fs * .25)), 'stroke-linejoin': 'round' }));
    g.append(text({ fill: c }));
    return g;
}
const alongAll = (edges, on) => { edges.forEach(e => { if (on) e.lm = 'along'; else delete e.lm; }); E().commit(); };
function edgePanel(edges) {
    const { h } = E();
    return [h('label', { class: 'dt-ck', title: 'Подпись идёт вдоль линии, у широкой стрелки лежит внутри неё' }, h('input', { type: 'checkbox', checked: edges.every(e => e.lm === 'along'), onchange: ev => alongAll(edges, ev.target.checked) }), 'Текст по изгибу')];
}

// ===================== Панель над выделенным =====================
let bar = null, barKey = '';
function drawBar() {
    const { h, ph, stage, selected, bounds, X, Y, act, view, busy, narrow } = E(), L = selected().filter(i => !i.hid);
    if (!bar) { bar = h('div', { class: 'dt-bar', role: 'toolbar', 'aria-label': 'Действия с выделенным' }); stage.append(bar); }
    const nodes = L.filter(i => i.t === 'node'), edges = L.filter(i => i.t === 'edge'), off = !L.length || busy() || L.every(i => i.lock);
    bar.style.display = off ? 'none' : '';
    if (off) return;
    const f = forms(), one = L.length === 1 ? L[0] : null, B = nodes.filter(n => f.includes(n.shape)), T = nodes.filter(n => n.shape !== 'image' && n.shape !== 'flag' && n.shape !== 'frame' && n.shape !== 'legend');
    const key = L.length + '|' + L.map(i => [i.id, i.al, i.va, i.t === 'edge' && i.mode, i.lm, i.text ? 1 : 0].join()).join(';');
    if (key !== barKey) {
        barKey = key;
        const b = (ic, t, fn, on, word) => h('button', { class: 'btn' + (on ? ' on' : ''), title: t, 'aria-label': t, onclick: fn }, ic && ph(ic), word), sep = () => h('span', { class: 'dt-sep' }), out = [];
        if (nodes.length > 1) out.push(b('', 'Центры на одной горизонтали', () => line(nodes, 'y'), 0, 'В ряд'), b('', 'Центры на одной вертикали', () => line(nodes, 'x'), 0, 'В столбец'), nodes.length > 2 && b('', 'Равные промежутки между блоками', () => gaps(nodes), 0, 'Промежутки'), b('', 'Сделать одинакового размера, по самому большому', () => sameSize(nodes), 0, 'Один размер'), nodes.length > 2 && b('', 'Выровнять почти ровные ряды и столбцы', () => tidy(nodes), 0, 'Ровно'));
        if (T.length && T.length === nodes.length) {
            if (out.length) out.push(sep());
            const set = (k, v) => () => { T.forEach(n => { if (v) n[k] = v; else delete n[k]; }); E().commit(); };
            out.push(...[['l', 'left', 'влево'], ['c', 'center', 'по центру'], ['r', 'right', 'вправо']].map(([v, ic, t]) => b('text-align-' + ic, 'Текст ' + t, set('al', v), T.every(n => n.al === v))));
            if (B.length === T.length) out.push(sep(), ...[['t', 'align-top', 'к верху блока'], ['', 'align-center-vertical', 'посередине блока'], ['b', 'align-bottom', 'к низу блока']].map(([v, ic, t]) => b(ic, 'Текст ' + t, set('va', v), T.every(n => (n.va || '') === v))));
        }
        if (B.length === nodes.length && B.some(n => n.text)) out.push(sep(), b('', 'Подобрать самый крупный шрифт, который помещается в блок', () => fitFont(B), 0, 'Вписать'));
        if (one && B.length) out.push(sep(), b('bookmark-simple', 'Запомнить размер и вид: новые блоки будут такими же', () => makeBlock(one), 0, 'В заготовку'));
        if (one && nodes.length && one.shape !== 'frame') out.push(b('crosshair-simple', 'Поставить по центру связанных блоков или ряда под ним', () => centerOver(one)));
        if (one && one.shape === 'image' && E().makeBase) out.push(b('', 'Растянуть, убрать вниз и закрепить: дальше рисовать по этой картинке, как по карте', () => E().makeBase(one), 0, 'Сделать подложкой'));
        if (edges.length && !nodes.length) out.push(b('', 'Ровная стрелка из центра стороны', () => straighten(edges), 0, 'Выпрямить'), b('', 'Изгиб и подпись ровно посередине', () => middle(edges), 0, 'Середина'), edges.some(e => e.text) && b('', 'Подпись идёт вдоль стрелки', () => alongAll(edges, !edges.every(e => e.lm === 'along')), edges.every(e => e.lm === 'along'), 'Текст по изгибу'));
        out.push(sep(), b('copy', 'Дублировать (Ctrl+D)', act.dup), b('trash', 'Удалить (Delete)', act.del));
        bar.replaceChildren(...out.filter(Boolean));
    }
    const q = bounds(L), W = stage.clientWidth, H = stage.clientHeight, bw = Math.min(bar.offsetWidth, W - 12), bh = bar.offsetHeight, m = one && one.t === 'node' ? (narrow.matches ? 58 : 38) : 22, cap = nodes.some(n => n.text && (n.shape === 'image' || n.shape === 'flag')) ? 30 * view().z : 0;
    let y = Y(q.y) - bh - m;
    if (y < 6) y = Y(q.y2) + m + cap + bh > H - 6 ? 6 : Y(q.y2) + m + cap;
    bar.style.left = Math.round(clamp((X(q.x) + X(q.x2)) / 2 - bw / 2, 6, Math.max(6, W - bw - 6))) + 'px';
    bar.style.top = Math.round(clamp(y, 6, H - bh - 6)) + 'px';
}

// ===================== Фигуры и смайлики =====================
let pop = null, figTab = 'figs', figColor = '#2557c9';
const closePop = () => { if (!pop) return false; pop.remove(); pop = null; return true; };
document.addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && !e.target.closest('[data-tool="figs"]')) closePop(); }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && closePop()) e.stopPropagation(); }, true);
function put(n) {
    const { doc, viewCenter, snapG, addItem, setTool, select, commit, narrow, view } = E(), c = viewCenter();
    const L = doc().items.filter(i => i.t === 'node' && !i.hid && !i.lock && i.shape !== 'frame' && !(i.shape === 'image' && i.w >= 400)), busy = () => L.some(i => i.x < n.x + n.w + 8 && i.x + i.w + 8 > n.x && i.y < n.y + n.h + 8 && i.y + i.h + 8 > n.y);
    // ближайшее к середине экрана свободное место
    for (let k = 0; k < 160; k++) {
        const a = k * 2.4, r = 16 * Math.sqrt(k) / Math.max(view().z, .4);
        n.x = snapG(c.x - n.w / 2 + Math.cos(a) * r * 1.5); n.y = snapG(c.y - n.h / 2 + Math.sin(a) * r);
        if (!busy()) break;
    }
    addItem(n); setTool('select'); select([n.id], true); commit();
    if (narrow.matches) closePop();
}
const figure = (f, line) => E().newNode(f[0], 0, 0, f[2], f[3], '', line ? { fill: 'none', stroke: figColor, sw: 4 } : { fill: figColor, stroke: 'none' });
// Смайлик сразу превращаем в картинку: в PNG, видео и на чужом устройстве он останется таким же
function emoji(ch) {
    const S = 160, a = document.createElement('canvas'), g = a.getContext('2d', { willReadFrequently: true });
    a.width = a.height = S * 1.5;
    g.font = `${S * .86}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(ch, S * .75, S * .75);
    const D = g.getImageData(0, 0, a.width, a.height).data;
    let x = a.width, y = a.height, x2 = -1, y2 = -1;
    for (let j = 0; j < a.height; j++) for (let i = 0; i < a.width; i++) if (D[(j * a.width + i) * 4 + 3] > 8) { x = Math.min(x, i); x2 = Math.max(x2, i); y = Math.min(y, j); y2 = Math.max(y2, j); }
    if (x2 < 0) return E().toast('Этот значок здесь не рисуется', true);
    const w = x2 - x + 1, h = y2 - y + 1, m = Math.max(w, h), c = document.createElement('canvas');
    c.width = c.height = m;
    c.getContext('2d').drawImage(a, x, y, w, h, (m - w) / 2, (m - h) / 2, w, h);
    const I = E().images();
    let id = 'em-' + [...ch].map(q => q.codePointAt(0).toString(16)).join('-');
    if (id.length > 40) id = 'em-' + E().uid(); // ключ не длиннее 40 знаков, а обрезанный совпал бы у похожих смайликов (семьи, оттенки кожи)
    I[id] = I[id] || c.toDataURL('image/png');
    put(E().newNode('image', 0, 0, 64, 64, '', { img: id }));
}
function openFigures(btn) {
    if (closePop()) return;
    const { h, COLORS, narrow } = E();
    pop = h('div', { class: 'dt-pop', role: 'dialog', 'aria-label': 'Фигуры и смайлики' });
    const draw = () => {
        const tab = (k, t) => h('button', { class: figTab === k ? 'on' : '', 'aria-pressed': figTab === k, onclick: () => { figTab = k; draw(); } }, t), body = h('div', { class: 'dt-body' });
        if (figTab === 'figs') {
            const pick = c => { figColor = c; draw(); }, cell = (f, line) => h('button', { title: f[1] + (line ? ', контур' : ''), 'aria-label': f[1] + (line ? ', контур' : ''), onclick: () => put(figure(f, line)) }, icon({ s: { ...figure(f, line), sw: line ? 7 : 0 } }));
            body.append(h('div', { class: 'sws' }, ...COLORS.map(c => h('button', { class: 'sw' + (c === figColor ? ' on' : ''), style: 'background:' + c, title: c, 'aria-label': 'Цвет ' + c, onclick: () => pick(c) })), h('label', { class: 'sw more' + (COLORS.includes(figColor) ? '' : ' on'), title: 'Другой цвет' }, h('input', { type: 'color', value: figColor, 'aria-label': 'Другой цвет', onchange: e => pick(e.target.value) }))),
                h('p', { class: 'note' }, 'Залитые'), h('div', { class: 'dt-figs' }, ...FIGS.map(f => cell(f, false))), h('p', { class: 'note' }, 'Только контур'), h('div', { class: 'dt-figs' }, ...FIGS.map(f => cell(f, true))));
        } else {
            const own = h('input', { class: 'fld', placeholder: 'Вставьте любой смайлик', 'aria-label': 'Свой смайлик', onkeydown: e => { if (e.key === 'Enter') add(); } }), add = () => { const v = own.value.trim(), ch = v && (window.Intl && Intl.Segmenter ? [...new Intl.Segmenter().segment(v)][0].segment : [...v][0]); if (ch) { emoji(ch); own.value = ''; } };
            body.append(h('div', { class: 'row', style: 'margin-top:0' }, own, h('button', { class: 'btn', onclick: add }, 'Поставить')));
            for (const k in EMOJI) body.append(h('p', { class: 'note' }, k), h('div', { class: 'dt-emo' }, ...EMOJI[k].split(' ').map(c => h('button', { 'aria-label': c, onclick: () => emoji(c) }, c))));
        }
        const y = pop.lastChild ? pop.lastChild.scrollTop : 0;
        pop.replaceChildren(h('div', { class: 'dt-tabs' }, tab('figs', 'Фигуры'), tab('emoji', 'Смайлики')), body);
        body.scrollTop = y;
    };
    draw();
    document.body.append(pop);
    const r = (btn || E().toolsEl).getBoundingClientRect(), q = pop.getBoundingClientRect();
    pop.style.left = (narrow.matches ? Math.max(6, (innerWidth - q.width) / 2) : r.right + 6) + 'px';
    pop.style.top = (narrow.matches ? Math.max(6, r.top - q.height - 8) : clamp(r.top - 160, 6, Math.max(6, innerHeight - q.height - 6))) + 'px';
}

// ===================== Скачивание: тема, фон, формат =====================
// Вариант { bg, clear, tag } подменяет только фон; цвета «авто» считаются от него, заданные вручную остаются. Схема на экране не меняется
const THEMES = { own: 'Как на схеме', light: 'Светлая', dark: 'Тёмная', both: 'Обе' }, PAPER = { light: ['#ffffff', 'светлая'], dark: ['#161616', 'тёмная'] };
// Что заданный вручную цвет сделает невидимым на этом фоне
function lost(bg) {
    const { doc, lum } = E(), near = c => /^#/.test(c) && (Math.max(lum(c), lum(bg)) + .05) / (Math.min(lum(c), lum(bg)) + .05) < 1.35;
    return doc().items.filter(i => !i.hid && (i.t !== 'node' ? near(i.stroke) : (i.text && near(i.color) && (['text', 'image', 'flag', 'frame'].includes(i.shape) || i.fill === 'none')) || (!i.img && i.shape !== 'flag' && (near(i.fill) || i.fill === 'none') && near(i.stroke)))).length;
}
function openDownload(only) {
    const { h, ph, ib, dialog, doc, images, store, empty, endEdit, preview, bgColor, exportPng, svgText, pngBlob, openShow, saveFile, download, fileName, toast, plural } = E();
    endEdit();
    if (empty()) return;
    let o = {};
    try { o = JSON.parse(store.get('diagram_dl')) || {}; } catch (e) { /* испорченная запись */ }
    if (!THEMES[o.theme]) o.theme = 'own';
    const box = dialog(only ? 'Скачать выделенное' : 'Скачать', 560), body = h('div', {}), own = doc().bg, hand = own !== 'none' && !['#ffffff', '#161616'].includes(own.toLowerCase());
    const kinds = () => o.theme === 'both' ? ['light', 'dark'] : [o.theme], V = k => k === 'own' ? { bg: bgColor(), clear: !!o.clear || own === 'none', tag: '' } : { bg: PAPER[k][0], clear: !!o.clear, tag: PAPER[k][1] };
    const each = async f => { for (const k of kinds()) { await f(V(k)); if (o.theme === 'both') await new Promise(r => setTimeout(r, 350)); } };
    const shut = () => box.parentNode.remove(), sub = v => v.tag ? ` (${v.tag})` : '';
    const draw = () => {
        store.set('diagram_dl', JSON.stringify({ theme: o.theme, clear: !!o.clear }));
        const pick = (k, v) => () => { o[k] = v; draw(); }, act = (ic, t, f, off) => h('button', { class: 'btn', disabled: !!off, title: off || t, onclick: f }, ph(ic), t), both = o.theme === 'both';
        const bad = kinds().map(k => [k, k === 'own' ? 0 : lost(PAPER[k][0])]).filter(q => q[1]);
        body.replaceChildren(
            h('div', { class: 'row', role: 'group', 'aria-label': 'Тема' }, h('label', {}, 'Тема'), ...Object.entries(THEMES).map(([k, t]) => h('button', { class: 'btn' + (o.theme === k ? ' on' : ''), 'aria-pressed': o.theme === k, onclick: pick('theme', k) }, t))),
            h('label', { class: 'dt-ck' }, h('input', { type: 'checkbox', checked: !!o.clear, onchange: e => { o.clear = e.target.checked; draw(); } }), 'Прозрачный фон (PNG и SVG)'),
            h('div', { class: 'dt-dl' }, ...kinds().map(k => { const v = V(k); return h('div', { class: v.clear ? 'checker' : '', style: v.clear ? '' : 'background:' + v.bg }, preview({ ...doc(), bg: v.clear && own === 'none' && k === 'own' ? 'none' : v.bg }, images(), v.clear)); })),
            hand && o.theme !== 'own' ? h('p', { class: 'note' }, 'Фон этой схемы задан вручную, здесь он заменится на ' + (both ? 'белый и тёмный' : o.theme === 'light' ? 'белый' : 'тёмный') + '. Чтобы оставить свой, выберите «Как на схеме».') : '',
            ...bad.map(([k, n]) => h('p', { class: 'note', style: 'color:#d9822b' }, `В теме «${THEMES[k]}» с фоном ${plural(n, 'сольётся', 'сольются', 'сольются')} ${n} ${plural(n, 'элемент', 'элемента', 'элементов')}: их цвет задан вручную.`)),
            h('div', { class: 'dt-fm' },
                act('image', 'Картинка PNG', () => { shut(); each(v => exportPng(2, only, v)); }), act('image', 'PNG большого размера', () => { shut(); each(v => exportPng(4, only, v)); }),
                act('file-svg', 'Вектор SVG', () => { shut(); each(async v => download(new Blob([svgText(only, v).text], { type: 'image/svg+xml' }), fileName(sub(v) + '.svg'))); }),
                window.ClipboardItem ? act('clipboard', 'Скопировать как картинку', async () => { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob(2, only, V(o.theme)) })]); shut(); toast('Картинка скопирована'); } catch (e) { toast('Браузер не дал скопировать. Скачайте PNG', true); } }, both && 'Скопировать можно одну тему') : '',
                !only && window.MediaRecorder && HTMLCanvasElement.prototype.captureStream ? act('film-strip', both ? 'Видео показа по шагам, два' : 'Видео показа по шагам', () => { shut(); const [a, b] = kinds().map(V); openShow(true, b ? { ...a, then: () => openShow(true, b) } : a); }) : '',
                !only ? act('file-arrow-down', 'Файл схемы (открыть потом)', () => { shut(); saveFile(); }) : ''));
    };
    draw();
    box.append(body);
}

// ===================== Свойства справа =====================
function panel(nodes) {
    const { h, ib, commit } = E(), B = nodes.filter(n => forms().includes(n.shape));
    if (!B.length || B.length !== nodes.length) return [];
    const v = B[0].va || '';
    return [h('div', { class: 'row' }, ...[['t', 'align-top', 'Текст к верху блока'], ['', 'align-center-vertical', 'Текст посередине блока'], ['b', 'align-bottom', 'Текст к низу блока']].map(([k, ic, t]) => ib(ic, t, () => { B.forEach(n => { if (k) n.va = k; else delete n.va; }); commit(); }, v === k))),
        h('h3', {}, 'Размер блока'), h('label', { class: 'dt-ck', title: 'Если текст не влезает, уменьшается шрифт, а блок остаётся прежним' }, h('input', { type: 'checkbox', checked: B.every(n => n.fix), onchange: e => { fixed(B, e.target.checked); commit(); } }), 'Не менять размер от текста'),
        h('div', { class: 'row' }, h('button', { class: 'btn', title: 'Подобрать самый крупный шрифт, который помещается', disabled: !B.some(n => n.text), onclick: () => fitFont(B) }, 'Вписать текст в блок')),
        h('div', { class: 'row' }, B.length === 1 ? h('button', { class: 'btn', onclick: () => makeBlock(B[0]) }, 'Сделать заготовкой') : h('button', { class: 'btn', onclick: () => sameSize(B) }, 'Один размер'), h('button', { class: 'btn', onclick: openBlocks }, 'Мои заготовки'))];
}

if (!document.getElementById('dt-css')) document.head.append(Object.assign(document.createElement('style'), { id: 'dt-css', textContent: `
.row>.dt-num{flex:0 0 58px;padding:0 4px 0 7px}
#app #stage .dt-bar{position:absolute;z-index:5;display:flex;align-items:center;gap:2px;max-width:calc(100% - 12px);padding:3px;overflow-x:auto;background:var(--panel);border:1px solid var(--line);border-radius:5px;box-shadow:0 3px 12px #0005;scrollbar-width:none}
.dt-bar .btn{flex:none;height:28px;min-width:28px;padding:0 7px;border-color:transparent;background:none;font-size:12.5px}
.dt-bar .btn:hover{background:var(--hover)}
.dt-sep{flex:none;width:1px;height:18px;margin:0 3px;background:var(--line)}
.dt-mi{display:inline-flex;width:24px;height:18px}.dt-mi svg,.dt-ic svg,.dt-pv svg{width:100%;height:100%;overflow:visible}
.dt-pv{display:flex;justify-content:center;height:90px;margin:4px 0 10px}
.dt-ck{display:flex;align-items:center;gap:8px;min-height:32px;font-size:13px;cursor:pointer}
.dt-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:8px 0;border-top:1px solid var(--line)}
.dt-row .fld{flex:1 1 140px;max-width:240px}
.dt-ic{flex:none;display:flex;width:64px;height:40px;padding:5px;border-radius:3px;border:1px solid var(--line)}
.dt-h{margin:14px 0 8px;font-size:13px;font-weight:600;color:var(--mute)}
.dt-pop{position:fixed;z-index:60;display:flex;flex-direction:column;width:min(332px,calc(100vw - 12px));max-height:min(560px,calc(100dvh - 84px));background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:5px;box-shadow:0 6px 22px #0006;font-size:13px}
.dt-dl{display:flex;gap:8px;margin:8px 0}.dt-dl>div{flex:1;min-width:0;display:flex;justify-content:center;height:190px;border:1px solid var(--line);border-radius:4px;overflow:hidden}.dt-dl svg{width:100%;height:100%}
.dt-dl .checker{background:repeating-conic-gradient(#8883 0 25%,transparent 0 50%) 0 0/16px 16px}
.dt-fm{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px;margin-top:12px}.dt-fm .btn{justify-content:flex-start}
.dt-tabs{display:flex;flex:none;border-bottom:1px solid var(--line)}
.dt-tabs button{flex:1;height:36px;cursor:pointer;color:var(--mute)}
.dt-tabs button.on{color:var(--ink);box-shadow:inset 0 -2px var(--sel)}
.dt-body{overflow-y:auto;padding:10px}
.dt-body .note{margin:10px 0 5px}
.dt-figs{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.dt-emo{display:grid;grid-template-columns:repeat(8,1fr);gap:2px}
.dt-figs button,.dt-emo button{aspect-ratio:1;border-radius:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:22px;line-height:1}
.dt-figs button{padding:6px;border:1px solid var(--line);background:var(--panel2)}
.dt-figs svg{width:100%;height:100%}
.dt-figs button:hover,.dt-emo button:hover{background:var(--hover)}
.dt-figs button:focus-visible,.dt-emo button:focus-visible,.dt-tabs button:focus-visible{outline:2px solid var(--sel);outline-offset:1px}
@media (max-width:860px){.dt-bar .btn{height:36px;min-width:36px}}` }));

return { openDownload, lost, fitFont, fontSize, number, sizePanel, poly, textBox, forms, hollow, far, hit, va, clean, shrink, current, build, blockMenu, saveTemplate, templates, drawBar, alongBox, drawAlong, along, edgePanel, openFigures, panel, line, gaps, tidy, sameSize, straighten, middle, centerOver, makeBlock, openBlocks, blocks, emoji, figure, put };
}
DiagramTools.SHAPES = SHAPES;
window.DiagramTools = DiagramTools;
})();
