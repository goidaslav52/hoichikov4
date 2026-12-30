// Разметка вики: очистка HTML и перевод «код ⇄ визуальный редактор».
// Статьи хранятся в HTML. В режиме «Код» HTML показывается разметкой в духе Википедии:
//   == Заголовок ==   === Подзаголовок ===   '''жирный'''   ''курсив''
//   * список   # нумерованный   ----   [[Статья|текст]]   [https://адрес текст]
//   [[Файл:https://…|мини|справа|250px|Подпись]]   <ref>сноска</ref>
//   <gallery> адрес|подпись </gallery>   {| таблица |}   [[parl:12]]   [[diagram:12]]   [[youtube:ID]]
(function () {
    'use strict';

    // ===================== Очистка HTML =====================
    const ALLOWED = new Set(['P', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL', 'SUB', 'SUP', 'MARK', 'SMALL',
        'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'PRE', 'CODE', 'HR', 'A', 'IMG',
        'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'CAPTION', 'DIV', 'SPAN', 'FIGURE', 'FIGCAPTION']);
    const DROP = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'TEMPLATE', 'NOSCRIPT', 'SVG', 'MATH',
        'FORM', 'INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'LINK', 'META', 'BASE', 'FRAME', 'FRAMESET', 'AUDIO', 'VIDEO', 'HEAD', 'TITLE']);
    const CLASS_OK = /^(wk-[a-z0-9-]+)( wk-[a-z0-9-]+)*$/;

    // Разрешённые стили: только цвета и размеры (цвета партий, легенды карт из Википедии)
    const STYLE_TAGS = new Set(['TD', 'TH', 'TR', 'SPAN', 'DIV']);
    const COLOR_RE = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|[a-z]{3,20})$/i;
    function cleanStyle(v) {
        const out = [];
        String(v || '').split(';').forEach(d => {
            const i = d.indexOf(':');
            if (i < 0) return;
            let p = d.slice(0, i).trim().toLowerCase();
            const val = d.slice(i + 1).replace(/!important/i, '').trim();
            if (p === 'background') p = 'background-color';
            if (/^(background-color|color|border-color)$/.test(p) && COLOR_RE.test(val)) out.push(p + ':' + val);
            else if (/^(width|height)$/.test(p) && /^\d{1,3}(\.\d+)?(px|em|%)$/.test(val)) out.push(p + ':' + val);
            else if (p === 'display' && /^(inline-block|block)$/.test(val)) out.push(p + ':' + val);
            else if (p === 'text-align' && /^(left|right|center)$/i.test(val)) out.push(p + ':' + val.toLowerCase());
            else if (p === 'vertical-align' && /^(top|middle|bottom)$/i.test(val)) out.push(p + ':' + val.toLowerCase());
            else if (p === 'white-space' && /^nowrap$/i.test(val)) out.push('white-space:nowrap');
            else if (p === 'font-weight' && /^(bold|normal|[4-7]00)$/i.test(val)) out.push(p + ':' + val.toLowerCase());
            else if (p === 'font-size' && /^(\d{2,3}%|\d(\.\d+)?em)$/.test(val)) out.push(p + ':' + val);
        });
        return out.join(';');
    }

    function cleanNode(parent) {
        [...parent.childNodes].forEach(child => {
            if (child.nodeType === 3) return;
            if (child.nodeType !== 1) { child.remove(); return; }
            const tag = child.tagName.toUpperCase();
            if (DROP.has(tag)) { child.remove(); return; }
            cleanNode(child);
            if (!ALLOWED.has(tag)) { child.replaceWith(...child.childNodes); return; }
            [...child.attributes].forEach(attr => {
                const name = attr.name.toLowerCase();
                const val = attr.value.trim();
                const ok = (tag === 'A' && name === 'href' && /^(https?:\/\/|mailto:|#|\/(?!\/)|\?)/i.test(val))
                    || (tag === 'IMG' && name === 'src' && /^https:\/\//i.test(val))
                    || (tag === 'IMG' && name === 'width' && /^\d{2,4}$/.test(val))
                    || ((tag === 'TD' || tag === 'TH') && (name === 'colspan' || name === 'rowspan') && /^\d{1,2}$/.test(val))
                    || (name === 'class' && CLASS_OK.test(val))
                    || name === 'alt' || name === 'title';
                if (name === 'style' && STYLE_TAGS.has(tag)) {
                    const st = cleanStyle(val);
                    if (st) child.setAttribute('style', st); else child.removeAttribute('style');
                    return;
                }
                if (!ok) child.removeAttribute(attr.name);
            });
        });
    }

    function sanitize(html) {
        const doc = new DOMParser().parseFromString('<body>' + String(html || '') + '</body>', 'text/html');
        cleanNode(doc.body);
        return doc.body.innerHTML;
    }

    const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // ===================== Код → HTML =====================
    const FILE_RE = /\[\[(?:Файл|Файл|File|Изображение|Image|Картинка):([^\]|]+)((?:\|[^\]]*)?)\]\]/gi;

    function figureHtml(src, paramStr) {
        src = src.trim();
        if (!/^https:\/\/\S+$/i.test(src)) return escHtml('[[Файл:' + src + paramStr + ']]');
        const parts = paramStr ? paramStr.slice(1).split('|').map(s => s.trim()) : [];
        let thumb = false, align = '', width = '', caption = '';
        parts.forEach(p => {
            const l = p.toLowerCase();
            if (['мини', 'миниатюра', 'thumb', 'thumbnail'].includes(l)) thumb = true;
            else if (['справа', 'right'].includes(l)) align = 'right';
            else if (['слева', 'left'].includes(l)) align = 'left';
            else if (['центр', 'center', 'по центру'].includes(l)) align = 'center';
            else if (/^\d{2,4}\s*px$/.test(l)) width = l.replace(/\D/g, '');
            else if (['рамка', 'frame', 'border', 'безрамки', 'frameless'].includes(l)) { /* как миниатюра */ }
            else if (p) caption = p;
        });
        if (thumb && !align) align = 'right';
        if (thumb && !width) width = '240';
        const cls = ['wk-fig', thumb ? 'wk-thumb' : 'wk-plain', align ? 'wk-' + align : ''].filter(Boolean).join(' ');
        return `<figure class="${cls}"><img src="${escHtml(src)}" alt="${escHtml(caption)}"${width ? ` width="${width}"` : ''}>` +
            (caption ? `<figcaption>${inline(caption)}</figcaption>` : '') + '</figure>';
    }

    function inline(s) {
        return s
            .replace(/<ref>([\s\S]*?)<\/ref>/gi, (m, t) => `<sup class="wk-ref">${t}</sup>`)
            .replace(FILE_RE, (m, src, params) => figureHtml(src, params || ''))
            .replace(/'''''(.+?)'''''/g, '<b><i>$1</i></b>')
            .replace(/'''(.+?)'''/g, '<b>$1</b>')
            .replace(/''(.+?)''/g, '<i>$1</i>')
            .replace(/(^|[^\[])\[(https?:\/\/[^\s\]]+)(?:\s+([^\]]+))?\]/g, (m, pre, url, text) =>
                `${pre}<a href="${escHtml(url)}">${text || escHtml(url)}</a>`);
    }

    function parseTable(lines) {
        // lines: от «{|» до «|}» включительно
        let html = '<table class="wk-table">';
        let row = null;
        const cells = (str, tag) => str.split(tag === 'th' ? /\s*!!\s*/ : /\s*\|\|\s*/).map(c => `<${tag}>${inline(c.trim())}</${tag}>`).join('');
        const openRow = () => { if (row === null) { row = ''; } };
        const flush = () => { if (row !== null && row !== '') html += '<tr>' + row + '</tr>'; row = null; };
        lines.slice(1, -1).forEach(l => {
            const t = l.trim();
            if (t.startsWith('|+')) html += `<caption>${inline(t.slice(2).trim())}</caption>`;
            else if (t.startsWith('|-')) flush();
            else if (t.startsWith('!')) { openRow(); row += cells(t.slice(1), 'th'); }
            else if (t.startsWith('|')) { openRow(); row += cells(t.slice(1), 'td'); }
            else if (t && row) row = row.replace(/(<\/t[dh]>)$/, '<br>' + inline(t) + '$1');
        });
        flush();
        return html + '</table>';
    }

    function parseList(lines) {
        let html = '';
        const stack = [];
        lines.forEach(l => {
            const m = l.match(/^([*#]+)\s*(.*)$/);
            const marks = m[1];
            while (stack.length > marks.length || (stack.length && stack[stack.length - 1] !== marks[stack.length - 1])) {
                html += '</li></' + (stack.pop() === '#' ? 'ol' : 'ul') + '>';
            }
            if (stack.length === marks.length) html += '</li>';
            while (stack.length < marks.length) {
                const ch = marks[stack.length];
                stack.push(ch);
                html += '<' + (ch === '#' ? 'ol' : 'ul') + '>';
            }
            html += '<li>' + inline(m[2]);
        });
        while (stack.length) html += '</li></' + (stack.pop() === '#' ? 'ol' : 'ul') + '>';
        return html;
    }

    function wikiToHtml(src) {
        const keep = [];
        const hold = h => { keep.push(h); return `\u0000${keep.length - 1}\u0000`; };
        let text = String(src || '').replace(/\r\n?/g, '\n');
        // Блоки, которые не разбираем построчно
        text = text.replace(/<pre>([\s\S]*?)<\/pre>/gi, (m, t) => '\n' + hold('<pre>' + escHtml(t.replace(/^\n|\n$/g, '')) + '</pre>') + '\n');
        text = text.replace(/<gallery>([\s\S]*?)<\/gallery>/gi, (m, body) => {
            const figs = body.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
                const [u, ...cap] = l.replace(/^(Файл|File|Изображение|Image):/i, '').split('|');
                const url = u.trim();
                if (!/^https:\/\/\S+$/i.test(url)) return '';
                const c = cap.join('|').trim();
                return `<figure class="wk-fig"><img src="${escHtml(url)}" alt="${escHtml(c)}">${c ? `<figcaption>${inline(c)}</figcaption>` : ''}</figure>`;
            }).join('');
            return '\n' + hold(`<div class="wk-gallery">${figs}</div>`) + '\n';
        });

        const lines = text.split('\n');
        const out = [];
        let para = [];
        const endPara = () => {
            if (para.length) out.push('<p>' + inline(para.join('\n')) + '</p>');
            para = [];
        };
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const t = line.trim();
            let m;
            if (!t) { endPara(); continue; }
            if (/^\u0000\d+\u0000$/.test(t)) { endPara(); out.push(t); continue; }
            if ((m = t.match(/^(={2,4})\s*(.+?)\s*\1$/))) {
                endPara();
                const lvl = Math.min(4, m[1].length);
                out.push(`<h${lvl}>${inline(m[2])}</h${lvl}>`);
                continue;
            }
            if (/^-{4,}$/.test(t)) { endPara(); out.push('<hr>'); continue; }
            if (/^[*#]/.test(t)) {
                endPara();
                const block = [];
                while (i < lines.length && /^[*#]/.test(lines[i].trim())) block.push(lines[i++].trim());
                i--;
                out.push(parseList(block));
                continue;
            }
            if (t.startsWith('{|')) {
                endPara();
                const block = [];
                while (i < lines.length) { block.push(lines[i]); if (lines[i].trim().startsWith('|}')) break; i++; }
                if (!block[block.length - 1].trim().startsWith('|}')) block.push('|}');
                out.push(parseTable(block));
                continue;
            }
            if (/^\[\[(?:Файл|File|Изображение|Image|Картинка):[^\]]+\]\]$/i.test(t)) { endPara(); out.push(inline(t)); continue; }
            if (/^<\/?(blockquote|div|table|thead|tbody|tr|td|th|h[2-4]|ul|ol|li|figure|figcaption|hr|p|pre|caption)\b/i.test(t)) {
                endPara();
                out.push(inline(t));
                continue;
            }
            para.push(line);
        }
        endPara();
        return sanitize(out.join('\n').replace(/\u0000(\d+)\u0000/g, (m, n) => keep[+n]));
    }

    // ===================== HTML → код =====================
    function htmlToWiki(html) {
        const doc = new DOMParser().parseFromString('<body>' + sanitize(html) + '</body>', 'text/html');

        const inl = node => [...node.childNodes].map(inlineNode).join('');
        function attrsOf(el) {
            return [...el.attributes].map(a => ` ${a.name}="${escHtml(a.value)}"`).join('');
        }
        function figWiki(fig) {
            const img = fig.querySelector('img');
            if (!img) return '';
            const cls = fig.className || '';
            const parts = [img.getAttribute('src')];
            if (/wk-thumb/.test(cls)) parts.push('мини');
            const al = (cls.match(/wk-(right|left|center)/) || [])[1];
            if (al) parts.push({ right: 'справа', left: 'слева', center: 'центр' }[al]);
            if (img.getAttribute('width') && !(/wk-thumb/.test(cls) && img.getAttribute('width') === '240')) parts.push(img.getAttribute('width') + 'px');
            const cap = fig.querySelector('figcaption');
            if (cap && cap.textContent.trim()) parts.push(inl(cap).trim());
            return '[[Файл:' + parts.join('|') + ']]';
        }
        function inlineNode(n) {
            if (n.nodeType === 3) return n.nodeValue.replace(/\n+/g, ' ');
            if (n.nodeType !== 1) return '';
            const t = n.tagName;
            const inner = () => inl(n);
            switch (t) {
                case 'B': case 'STRONG': { const s = inner(); return s.trim() ? `'''${s}'''` : s; }
                case 'I': case 'EM': { const s = inner(); return s.trim() ? `''${s}''` : s; }
                case 'BR': return '<br>';
                case 'A': {
                    const href = n.getAttribute('href') || '';
                    const text = inner();
                    const wm = href.match(/^\/wiki\/(?:\?a=|a\/)([^&#/]+)\/?$/);
                    if (wm) { const id = decodeURIComponent(wm[1]); return text === id ? `[[${id}]]` : `[[${id}|${text}]]`; }
                    if (/^https?:\/\//i.test(href)) return text === href ? `[${href}]` : `[${href} ${text}]`;
                    return `<a href="${escHtml(href)}">${text}</a>`;
                }
                case 'IMG': return /^https:/i.test(n.getAttribute('src') || '') ? `[[Файл:${n.getAttribute('src')}${n.getAttribute('alt') ? '|' + n.getAttribute('alt') : ''}]]` : '';
                case 'FIGURE': return figWiki(n);
                case 'SUP': if (/\bwk-ref\b/.test(n.className)) return `<ref>${inner()}</ref>`; break;
                case 'SPAN': if (!n.attributes.length) return inner(); break;
                case 'P': case 'DIV': return inner();
            }
            const tag = t.toLowerCase();
            return `<${tag}${attrsOf(n)}>${inner()}</${tag}>`;
        }
        function listWiki(list, prefix) {
            const mark = prefix + (list.tagName === 'OL' ? '#' : '*');
            const out = [];
            [...list.children].forEach(li => {
                if (li.tagName !== 'LI') return;
                const own = [...li.childNodes].filter(c => !(c.nodeType === 1 && (c.tagName === 'UL' || c.tagName === 'OL')));
                out.push(mark + ' ' + own.map(inlineNode).join('').trim());
                [...li.children].filter(c => c.tagName === 'UL' || c.tagName === 'OL').forEach(sub => out.push(listWiki(sub, mark)));
            });
            return out.join('\n');
        }
        function tableWiki(tbl) {
            const out = ['{| class="wikitable"'];
            const cap = tbl.querySelector('caption');
            if (cap) out.push('|+ ' + inl(cap).trim());
            const rows = [...tbl.querySelectorAll('tr')];
            const complex = [...tbl.querySelectorAll('td,th')].some(c => c.hasAttribute('colspan') || c.hasAttribute('rowspan'));
            if (complex) return tbl.outerHTML;
            rows.forEach((tr, i) => {
                if (i) out.push('|-');
                const cells = [...tr.children];
                if (!cells.length) return;
                if (cells.every(c => c.tagName === 'TH')) out.push('! ' + cells.map(c => inl(c).trim()).join(' !! '));
                else out.push('| ' + cells.map(c => (c.tagName === 'TH' ? '' : '') + inl(c).trim()).join(' || '));
            });
            out.push('|}');
            return out.join('\n');
        }
        function blocks(parent) {
            const out = [];
            let buf = '';
            const flush = () => { if (buf.trim()) out.push(buf.trim()); buf = ''; };
            [...parent.childNodes].forEach(n => {
                if (n.nodeType === 3) { buf += n.nodeValue.replace(/\s+/g, ' '); return; }
                if (n.nodeType !== 1) return;
                const t = n.tagName;
                if (/^H[2-4]$/.test(t)) { flush(); const eq = '='.repeat(+t[1]); out.push(`${eq} ${n.textContent.trim()} ${eq}`); return; }
                if (t === 'P') { flush(); const s = inl(n).trim(); if (s) out.push(s); return; }
                if (t === 'UL' || t === 'OL') { flush(); out.push(listWiki(n, '')); return; }
                if (t === 'HR') { flush(); out.push('----'); return; }
                if (t === 'FIGURE') { flush(); out.push(figWiki(n)); return; }
                if (t === 'TABLE') { flush(); out.push(tableWiki(n)); return; }
                if (t === 'PRE') { flush(); out.push('<pre>\n' + n.textContent + '\n</pre>'); return; }
                if (t === 'BLOCKQUOTE') { flush(); out.push('<blockquote>' + blocks(n).replace(/\n\n/g, '<br><br>') + '</blockquote>'); return; }
                if (t === 'DIV' && /\bwk-gallery\b/.test(n.className)) {
                    flush();
                    const lines = [...n.querySelectorAll('figure')].map(f => {
                        const img = f.querySelector('img');
                        const cap = f.querySelector('figcaption');
                        return img ? img.getAttribute('src') + (cap ? '|' + inl(cap).trim() : '') : '';
                    }).filter(Boolean);
                    out.push('<gallery>\n' + lines.join('\n') + '\n</gallery>');
                    return;
                }
                if (t === 'DIV') { flush(); const s = blocks(n); if (s) out.push(s); return; }
                buf += inlineNode(n);
            });
            flush();
            return out.join('\n\n');
        }
        return blocks(doc.body).replace(/\n{3,}/g, '\n\n').trim() + '\n';
    }

    // Название → адрес латиницей
    function slug(text) {
        const map = { 'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya', 'і': 'i', 'ї': 'yi', 'є': 'ye', 'ґ': 'g' };
        return String(text || '').toLowerCase().split('').map(c => map[c] !== undefined ? map[c] : c).join('')
            .replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 80);
    }

    window.WikiMarkup = { sanitize, wikiToHtml, htmlToWiki, slug, escHtml, cleanStyle };
})();
