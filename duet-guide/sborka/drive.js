// Гоняет настоящий diagram.js: нажимает его кнопки по названиям и водит указатель по полотну
const fs = require('fs'), path = require('path');
const { JSDOM } = require('jsdom');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const FD = '/usr/share/fonts/truetype/liberation/';
for (const [fam, f] of [['Arial', 'Sans'], ['Georgia', 'Serif'], ['Courier New', 'Mono']]) for (const st of ['Regular', 'Bold', 'Italic', 'BoldItalic']) GlobalFonts.registerFromPath(`${FD}Liberation${f}-${st}.ttf`, fam);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function open(repo, { light = false, w = 1500, h = 1000 } = {}) {
    const html = fs.readFileSync(path.join(repo, 'diagram/index.html'), 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace('class="dark"', light ? 'class="light"' : 'class="dark"');
    const dom = new JSDOM(html, { url: 'https://hoichikov4.org/diagram/', runScripts: 'outside-only', pretendToBeVisual: true });
    const win = dom.window, d = win.document;
    require('fake-indexeddb/auto');
    const { IDBFactory } = require('fake-indexeddb');
    win.indexedDB = new IDBFactory(); win.IDBKeyRange = globalThis.IDBKeyRange;
    let seed = 7; win.Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let clock = 1000; Object.defineProperty(win.performance, 'now', { value: () => (clock += 5), configurable: true }); const pause = async ms => { clock += ms; };
    win.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} });
    win.ResizeObserver = class { observe() {} };
    win.toasts = []; win.Site = { toast: (m, e) => win.toasts.push((e ? '! ' : '') + m) };
    win.HTMLCanvasElement.prototype.getContext = function () { return (this._c = this._c || createCanvas(10, 10)).getContext('2d'); };
    win.Auth = { ready: Promise.resolve(), me: null, token: null, onChange() {}, login() {}, rpc: async () => { throw new Error('schema cache'); } };
    win.fetch = async u => ({ ok: true, json: async () => JSON.parse(fs.readFileSync(path.join(repo, u.split('?')[0]), 'utf8')) });
    win.Image = class { set src(v) { this._s = v; const b = Buffer.from(v.split(',')[1] || '', 'base64'); if (b[1] === 0x50) { this.naturalWidth = b.readUInt32BE(16); this.naturalHeight = b.readUInt32BE(20); } } decode() { return Promise.resolve(); } };
    win.URL.createObjectURL = () => 'blob:x'; win.URL.revokeObjectURL = () => {};
    d.getElementById('stage').getBoundingClientRect = () => ({ left: 0, top: 0, width: w, height: h, right: w, bottom: h });
    win.Element.prototype.setPointerCapture = () => {};
    for (const f of (html0(repo))) win.eval(fs.readFileSync(path.join(repo, f), 'utf8') .replace(/\}\)\(\);\s*$/, `window.__t = { get doc() { return doc; }, set images(v) { images = v; }, get images() { return images; }, get view() { return view; }, get sel() { return sel; }, get tool() { return tool; }, buildSvg, edgeGeom, labelBox, lengths, byId, boxOf, bounds, render, paint, newNode, addItem, commit, finishPlace, topNodeAt, cleanDoc, newDoc, blank, get hist() { return hist.length; }, showSteps };\n})();`));
    await sleep(60);
    const t = win.__t;
    if (!t) throw new Error('внутренности не открылись');
    const D = d.querySelector('.dlg'); if (D) D.remove();
    const log = [];
    const cv = d.getElementById('cv');
    let cur = null, trail = null;
    const S = p => ({ x: p.x * t.view.z + t.view.x, y: p.y * t.view.z + t.view.y });
    const el = id => d.querySelector(`#world>[data-id="${id}"]`);
    function hit(p) {
        const q = S(p), ui = [...d.getElementById('ui').children].reverse();
        for (const g of ui) {
            if (!['data-h', 'data-end', 'data-bend', 'data-new'].some(a => g.hasAttribute(a))) continue;
            const c = g.querySelector('circle'), r = g.querySelector('rect');
            if (c) { if (Math.hypot(+c.getAttribute('cx') - q.x, +c.getAttribute('cy') - q.y) <= +c.getAttribute('r')) return g; }
            else if (r) { const x = +r.getAttribute('x'), y = +r.getAttribute('y'); if (q.x >= x && q.x <= x + +r.getAttribute('width') && q.y >= y && q.y <= y + +r.getAttribute('height')) return g; }
        }
        for (const i of [...t.doc.items].reverse()) {
            if (i.hid || i.lock) continue;
            const e = el(i.id); if (!e) continue;
            if (i.t === 'node') {
                const inn = p.x >= i.x && p.y >= i.y && p.x <= i.x + i.w && p.y <= i.y + i.h;
                if (i.shape === 'frame') { const m = Math.min(Math.abs(p.x - i.x), Math.abs(p.y - i.y), Math.abs(i.x + i.w - p.x), Math.abs(i.y + i.h - p.y)); if ((m <= 7 && p.x >= i.x - 7 && p.x <= i.x + i.w + 7 && p.y >= i.y - 7 && p.y <= i.y + i.h + 7)) return e; continue; }
                if (inn) return e;
            } else if (i.t === 'edge') {
                const P = t.edgeGeom(i).pts;
                if (i.text) { const b = t.labelBox(i, P, t.lengths(P)); if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) return e.querySelector('[data-label]'); }
                for (let k = 1; k < P.length; k++) { const a = P[k - 1], b = P[k], L2 = (b.x - a.x) ** 2 + (b.y - a.y) ** 2 || 1, u = Math.max(0, Math.min(1, ((p.x - a.x) * (b.x - a.x) + (p.y - a.y) * (b.y - a.y)) / L2)); if (Math.hypot(a.x + (b.x - a.x) * u - p.x, a.y + (b.y - a.y) * u - p.y) <= (i.mode === 'fat' ? 4 + i.sw * 2.5 : 7)) return e; }
            }
        }
        return cv;
    }
    function fire(type, p, target, o = {}) {
        const q = S(p), e = new win.MouseEvent(type, { bubbles: true, cancelable: true, clientX: q.x, clientY: q.y, button: 0, ...o });
        Object.defineProperty(e, 'pointerId', { value: 1 }); Object.defineProperty(e, 'pointerType', { value: 'mouse' });
        target.dispatchEvent(e);
    }
    const paint = () => t.paint();
    const A = {
        win, d, t, log, toasts: win.toasts,
        node: x => { const n = typeof x === 'string' ? t.doc.items.filter(i => i.t === 'node' && (i.text === x || i.text.split('\n')[0] === x || i.text.replace(/\n/g, ' ') === x)).pop() : x; if (!n) throw new Error('нет блока «' + x + '»'); return n; },
        c: x => { const n = A.node(x); return { x: n.x + n.w / 2, y: n.y + n.h / 2 }; },
        move(p) { cur = p; fire('pointermove', p, hit(p)); paint(); },
        async press(p, o) { A.move(p); fire('pointerdown', p, hit(p), o); paint(); },
        async release(p, o) { fire('pointerup', p, cv, o); paint(); await sleep(0); },
        async click(p, o = {}) { if (typeof p === 'string') p = A.c(p); cur = p; trail = null; await A.press(p, o); await A.release(p, o); await pause(o.quick ? 0 : 400); },
        async dbl(p) { if (typeof p === 'string') p = A.c(p); await A.click(p, { quick: 1 }); await A.click(p, { quick: 1 }); await pause(400); },
        async drag(a, b, o = {}) { await A.press(a, o); for (let k = 1; k <= 8; k++) A.move1({ x: a.x + (b.x - a.x) * k / 8, y: a.y + (b.y - a.y) * k / 8 }, o); trail = [a, b]; cur = b; if (o.hold) await o.hold(); await A.release(b, o); },
        move1(p, o) { cur = p; fire('pointermove', p, cv, o); paint(); },
        // синяя точка у блока: навестись, найти точку, вернуть её место
        async dot(x, side) { const n = A.node(x); if (!(t.sel.size === 1 && t.sel.has(n.id))) await A.click({ x: n.x + n.w / 2, y: n.y + n.h / 2 }); const o = 20 / t.view.z, p = { l: { x: n.x - o, y: n.y + n.h / 2 }, r: { x: n.x + n.w + o, y: n.y + n.h / 2 }, t: { x: n.x + n.w / 2, y: n.y - o }, b: { x: n.x + n.w / 2, y: n.y + n.h + o } }[side]; if (!hit(p).hasAttribute('data-new')) throw new Error('нет синей точки у ' + x); return p; },
        async link(a, side, b, o) { await A.drag(await A.dot(a, side), typeof b === 'string' ? A.c(b) : b, o); return [...t.sel][0]; },
        btn(name, root = d) {
            const L = [...root.querySelectorAll('button')].filter(b => { const v = b.textContent.trim(); return v === name || b.title === name || (b.title || '').replace(/ \(.*\)$/, '') === name || b.getAttribute('aria-label') === name || (b.querySelector('b') || {}).textContent === name || (b.classList.contains('nm') && v === name) || v.replace(/(Ctrl\+.|Del|0)$/, '') === name; });
            if (!L.length) throw new Error('нет кнопки «' + name + '»');
            if (L[0].disabled) throw new Error('кнопка выключена «' + name + '»');
            L[0].click(); log.push(name); paint(); return sleep(20);
        },
        side: name => A.btn(name, d.getElementById('side')),
        async tool(name, form) { await A.btn(name, d.getElementById('tools')); if (form) await A.btn(form, d.querySelector('.menu')); },
        async menu(btn, item) { await A.btn(btn, d.getElementById('top')); await A.btn(item, d.querySelector('.menu')); await sleep(30); },
        async type(text) { const e = d.getElementById('edit'); if (e.style.display === 'none' || !e.style.display) throw new Error('поле текста не открыто'); e.value = text; e.dispatchEvent(new win.Event('input')); await A.key('Enter', {}, e); },
        async typeTab(text) { const e = d.getElementById('edit'); e.value = text; e.dispatchEvent(new win.Event('input')); await A.key('Tab', {}, e); },
        async key(k, o = {}, target) { const code = { Delete: 'Delete', Tab: 'Tab', Enter: 'Enter', Escape: 'Escape' }[k] || (/^\d$/.test(k) ? 'Digit' + k : 'Key' + k.toUpperCase()); (target || d.body).dispatchEvent(new win.KeyboardEvent('keydown', { key: k, code, bubbles: true, cancelable: true, ...o })); paint(); await sleep(5); },
        has: name => [...d.querySelectorAll('#panel .row label')].some(l => l.textContent === name),
        row(name) { const r = [...d.querySelectorAll('#panel .row')].find(r => { const l = r.querySelector('label'); return l && l.textContent === name; }); if (!r) throw new Error('в свойствах нет «' + name + '»'); log.push(name); return r; },
        async choose(name, val) { const s = A.row(name).querySelector('select'), o = [...s.options].find(o => o.textContent === val || o.textContent === ({ 'Горизонтальные полосы': 'Горизонтальный', 'Вертикальные полосы': 'Вертикальный' })[val]); if (!o) throw new Error(`в «${name}» нет «${val}»`); s.value = o.value; s.dispatchEvent(new win.Event('change', { bubbles: true })); paint(); await sleep(5); },
        async range(name, v) { const s = A.row(name).querySelector('input'); s.value = v; s.dispatchEvent(new win.Event('input', { bubbles: true })); s.dispatchEvent(new win.Event('change', { bubbles: true })); paint(); await sleep(5); },
        async color(head, hex, nth = 0) { const hs = [...d.querySelectorAll('#panel h3')].filter(h => h.textContent === head); if (!hs.length) throw new Error('нет раздела «' + head + '»'); let e = hs[nth].nextElementSibling; while (e && !e.classList.contains('sws')) e = e.nextElementSibling; const b = [...e.querySelectorAll('button')].find(b => b.title === hex || b.textContent === hex); if (!b) throw new Error('нет цвета ' + hex); b.click(); paint(); await sleep(5); },
        async label(v) { const s = d.querySelector('#panel textarea'); s.value = v; s.dispatchEvent(new win.Event('input', { bubbles: true })); s.dispatchEvent(new win.Event('change', { bubbles: true })); paint(); await sleep(5); },
        async check(name, on = true) { const l = [...d.querySelectorAll('#panel label.ck')].find(l => l.textContent.trim() === name); if (!l) throw new Error('нет галочки «' + name + '»'); const c = l.querySelector('input'); c.checked = on; c.dispatchEvent(new win.Event('change', { bubbles: true })); log.push(name); paint(); await sleep(5); },
        async step(n) { const s = A.row('Шаг').querySelector('input'); s.value = n; s.dispatchEvent(new win.Event('change', { bubbles: true })); paint(); await sleep(5); },
        async flag(k, hex) { for (let g = 0; g < 5 && A.row(d.querySelectorAll('#panel [title^="Цвет 2"]').length ? 'Цвета' : A.has('Цвета') ? 'Цвета' : 'Цвет').querySelectorAll('input').length <= k; g++) await A.side('Добавить полосу'); const s = A.row(A.has('Цвета') ? 'Цвета' : 'Цвет').querySelectorAll('input')[k]; s.value = hex; s.dispatchEvent(new win.Event('input', { bubbles: true })); s.dispatchEvent(new win.Event('change', { bubbles: true })); paint(); await sleep(5); },
        // Картинка с диска: сам выбор файла браузерный, дальше работает код редактора
        async unit(name, p, text) { await A.tool('Юнит'); await sleep(40); await A.btn(name, d.querySelector('.dlg')); await sleep(40); const n = t.byId([...t.sel][0]); await A.drag({ x: n.x + n.w / 2, y: n.y + n.h / 2 }, p); if (text != null) await A.label(text); return n; },
        noCur() { cur = null; trail = null; },
        // Снимок: схема плюс то, что редактор рисует поверх (рамка выбора, точки), курсор и путь мыши
        shot(o = {}) {
            paint();
            const r = t.buildSvg(t.doc, t.images, { pad: 38 }), svg = r.svg;
            const bg = svg.querySelector('rect'); bg.setAttribute('data-bg', 1);
            if (!o.clean) {
                const NS = 'http://www.w3.org/2000/svg', g = d.createElementNS(NS, 'g');
                g.setAttribute('transform', `scale(${1 / t.view.z}) translate(${-t.view.x} ${-t.view.y})`);
                g.innerHTML = d.getElementById('ui').innerHTML;
                g.querySelectorAll('[fill="transparent"],title').forEach(e => e.remove());
                g.querySelectorAll('[style]').forEach(e => e.removeAttribute('style'));
                svg.append(g);
                const add = s => { const q = d.createElementNS(NS, 'g'); q.innerHTML = s; svg.append(q); };
                if (trail && o.trail !== false) add(`<path d="M${trail[0].x} ${trail[0].y}L${trail[1].x} ${trail[1].y}" fill="none" stroke="#e0418a" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>`);
                if (cur && o.cur !== false) add(`<path transform="translate(${cur.x} ${cur.y})" d="M0 0v19l4.500-4 3 7 3.500-1.500-3-6.800h6z" fill="#fff" stroke="#111" stroke-width="1.300" stroke-linejoin="round"/>`);
            }
            return svg;
        },
        ser: svg => new win.XMLSerializer().serializeToString(svg),
        file() { const used = {}; t.doc.items.forEach(i => { if (i.img && t.images[i.img]) used[i.img] = t.images[i.img]; }); return { app: 'hoichikov4-diagram', ...JSON.parse(JSON.stringify(t.doc)), images: used }; },
        async addImage(data, w, h, name) { // то, что делает addFiles после чтения файла
            const id = 'img' + Object.keys(t.images).length; t.images[id] = data; const c = { x: (1500 / 2 - t.view.x) / t.view.z, y: (1000 / 2 - t.view.y) / t.view.z }, k = Math.min(1, 320 / Math.max(w, h)); const n = t.newNode('image', c.x - w * k / 2, c.y - h * k / 2, w * k, h * k, '', { img: id }); t.addItem(n); t.sel.clear(); t.sel.add(n.id); t.commit(); paint(); return n; }
    };
    return A;
}
function html0(repo) { return [...fs.readFileSync(path.join(repo, 'diagram/index.html'), 'utf8').matchAll(/<script src="\/(diagram\/[^"?]+)/g)].map(m => m[1]); }
module.exports = { open, sleep };
