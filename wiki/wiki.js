// Вики hoichikov4.org: статьи, разделы, карточки, редактор (визуально / код), права, обсуждения, участники.
// Адреса: /wiki/a/<id>/ и /wiki/s/<id>/ (чтение), остальное через параметры: /wiki/?a=статья  ?s=раздел  ?u=участник  ?p=служебная  &action=edit|history|rights  &talk=1
(function () {
    'use strict';
    const M = window.WikiMarkup;
    const esc = M.escHtml;
    const $ = id => document.getElementById(id);
    const page = $('wxPage');
    const S = { arts: {}, secs: {}, tpls: {}, tplOrder: [], perms: [], media: {} };
    let me = null;
    let dirty = false;

    const ls = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* нет */ } }
    };
    const toast = (m, e) => { m = window.WikiI18n ? WikiI18n.t(m) : m; return window.Site && Site.toast ? Site.toast(m, e) : alert(m); };
    const fmtDate = iso => new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
    const fmtDT = iso => new Date(iso).toLocaleString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const fmtTime = iso => new Date(iso).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c; };
    const ROLE = { owner: 'Владелец сайта', admin: 'Администратор', editor: 'Редактор вики', user: 'Участник', banned: 'Заблокирован' };
    const LEVEL = { edit: 'Может править', manage: 'Управляет', deny: 'Запрет', admin: 'Администратор' };
    const ACT = { create: 'создание', edit: 'правка', delete: 'удаление', revert: 'откат', move: 'переименование', suggestion: 'принятое предложение' };
    const ID_RE = /^[a-z0-9_-]{1,80}$/;

    function link(params) {
        const u = new URLSearchParams();
        Object.entries(params).forEach(([k, v]) => { if (v !== null && v !== undefined && v !== '' && v !== false) u.set(k, v === true ? '1' : v); });
        const s = u.toString();
        return '/wiki/' + (s ? '?' + s : '');
    }
    // Чтение своей статьи и своего раздела — адрес готовой страницы (/wiki/a/<id>/, /wiki/s/<id>/): у такой ссылки
    // в Telegram есть название, описание и картинка. Страницы собираются раз в 6 часов, поэтому у новых — старый адрес ?a=
    const BUILT_MS = 7 * 3600 * 1000;
    const built = o => !!o && ID_RE.test(o.id) && !/^(wp-|iz-vikipedii$)/.test(o.id) && !!o.created_at && Date.now() - new Date(o.created_at) > BUILT_MS;
    const artUrl = id => built(S.arts[id]) && !isRedir(S.arts[id]) ? '/wiki/a/' + id + '/' : link({ a: id });
    const secUrl = id => built(S.secs[id]) ? '/wiki/s/' + id + '/' : link({ s: id });
    const PATH_RE = /^\/wiki\/([as])\/([a-z0-9_-]{1,80})\/?$/;
    // Параметры открытой страницы: у /wiki/a/<id>/ это a=<id>
    function qp(u) {
        u = u || location;
        const p = new URLSearchParams(u.search);
        const m = u.pathname.match(PATH_RE);
        if (m && !p.has(m[1])) p.set(m[1], m[2]);
        return p;
    }
    const userUrl = n => link({ u: n });
    const userLink = n => n ? `<a href="${esc(userUrl(n))}">${esc(n)}</a>` : '—';
    // ---------- Для поисковиков: заголовок, описание, канонический адрес, noindex ----------
    const SITE = 'https://hoichikov4.org';
    const DEF_DESC = 'Свободная вики-энциклопедия hoichikov4.org: государства, города, история и законы.';
    let pageNoindex = false;
    function metaTag(attr, key) {
        let m = document.head.querySelector(`meta[${attr}="${key}"]`);
        if (!m) { m = document.createElement('meta'); m.setAttribute(attr, key); document.head.append(m); }
        return m;
    }
    // Заголовок вкладки для отдельных статей (тот же, что в готовой странице /wiki/a/<id>/)
    const TITLE_FOR = { avtor: 'Степан Ткаченко (Ткаченко Степан Владимирович) — hoichikov4.org' };
    function setTitle(t, id) {
        document.title = TITLE_FOR[id] || `${t} — Вики hoichikov4.org`;
        metaTag('property', 'og:title').content = document.title;
    }
    function seo(o = {}) {
        let desc = String(o.desc || DEF_DESC).replace(/\s+/g, ' ').trim();
        if (desc.length > 200) desc = desc.slice(0, 200).replace(/\s+\S*$/, '') + '…';
        const url = SITE + (o.path || '/wiki/');
        metaTag('name', 'description').content = desc;
        metaTag('property', 'og:description').content = desc;
        metaTag('property', 'og:url').content = url;
        metaTag('property', 'og:type').content = o.type || 'website';
        metaTag('property', 'og:image').content = o.image || SITE + '/og.png?v=2';
        metaTag('name', 'robots').content = (o.noindex || pageNoindex) ? 'noindex, follow' : 'index, follow';
        let c = document.head.querySelector('link[rel=canonical]');
        if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.append(c); }
        c.href = url;
    }
    // Текст для описания: первый содержательный абзац без вики-ссылок
    function plainIntro(html) {
        const d = document.createElement('div');
        d.innerHTML = M.sanitize(html || '');
        d.querySelectorAll('sup, table, figure, .wk-gallery, pre').forEach(x => x.remove());
        // Всё до первого заголовка (бывает и без <p>); если его нет — первый содержательный абзац
        let lead = '';
        for (const n of d.childNodes) {
            if (n.nodeType === 1 && /^H[1-6]$/.test(n.tagName)) break;
            if (lead.length > 30 && n.nodeType === 1 && /^(P|UL|OL|DIV)$/.test(n.tagName)) break;
            lead = (lead + ' ' + n.textContent.trim()).trim();
        }
        const p = lead.length > 30 ? { textContent: lead } : [...d.querySelectorAll('p')].find(x => x.textContent.trim().length > 30) || d;
        return p.textContent.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\u0301/g, '').replace(/\s+/g, ' ').trim();
    }

    // ===================== Данные =====================
    async function load() {
        // Статьи, перенесённые из Википедии (адрес «wp-…»), лежат во второй базе, их тысячи: при входе берём только
        // число статей в каждом разделе, список раздела — при открытии раздела (ensureWpSecs), текст — при открытии статьи
        const keepWp = Object.values(S.arts || {}).filter(a => isWp(a.id));
        const [own, wpCounts, secs, tpls, perms, media] = await Promise.all([
            Auth.select('wiki_articles?select=*&id=not.like.wp-*&order=created_at.asc'),
            Auth.rpc2('wp_counts').catch(() => ({})),
            Auth.select('wiki_sections?select=*&order=sort.asc,title.asc').catch(() => []),
            Auth.select('wiki_templates?select=*&order=sort.asc,title.asc').catch(() => []),
            Auth.select('wiki_perms?select=scope,target,username,level,granted_by,created_at').catch(() => []),
            Auth.select('wiki_media?select=*&order=sort.asc,created_at.asc').catch(() => [])
        ]);
        S.arts = {};
        own.forEach(a => { a.sections = (a.sections || []).filter(x => !hiddenWp(x)); S.arts[a.id] = a; });
        keepWp.forEach(a => { S.arts[a.id] = a; });
        S.wpCounts = wpCounts || {};
        // «язык:название» → статья, перенесённая из Википедии (адрес wp-<язык>-<номер>); пополняется по мере загрузки
        S.wpIdx = S.wpIdx || {};
        S.wpSecLoaded = S.wpSecLoaded || new Set();
        S.secs = {};
        secs.forEach(s => { if (hiddenWp(s.id)) return; s.sort = Number(s.sort) || 0; s.kind = s.kind || 'articles'; S.secs[s.id] = s; });
        S.media = {};
        media.forEach(m => { m.sort = Number(m.sort) || 0; (S.media[m.section_id] = S.media[m.section_id] || []).push(m); });
        S.tpls = {};
        S.tplOrder = tpls.map(t => t.id);
        tpls.forEach(t => { t.fields = Array.isArray(t.fields) ? t.fields : []; S.tpls[t.id] = t; });
        S.perms = perms;
    }

    const isWp = id => /^wp-/.test(id || '');
    // Переключатель в js/auth.js (WP_HIDDEN): статьи и разделы, перенесённые из Википедии, скрыты
    const WPH = !!Auth.WP_HIDDEN;
    const hiddenWp = id => WPH && /^(wp-|iz-vikipedii$)/.test(id || '');
    // Адрес статьи wp-<язык>-<номер> в самой Википедии (номер — pageid)
    const wpOrigUrl = id => { const m = String(id || '').match(/^wp-([a-z]{2,3})-(\d+)$/); return m ? `https://${m[1]}.wikipedia.org/?curid=${m[2]}` : 'https://ru.wikipedia.org/'; };
    // Адрес статьи для поисковиков: свои статьи — готовая страница /wiki/a/<id>/ (её собирает .github/scripts/sitemap.mjs),
    // перенесённые из Википедии — обычный адрес (они всё равно закрыты от индексации)
    const pageUrl = id => isWp(id) ? artUrl(id) : '/wiki/a/' + encodeURIComponent(id) + '/';
    // То же для разделов: свои разделы — готовая страница /wiki/s/<id>/
    const secPageUrl = id => /^(wp-|iz-vikipedii$)/.test(id || '') ? secUrl(id) : '/wiki/s/' + encodeURIComponent(id) + '/';
    const WP_META = 'id,title,category,infobox,created_at,updated_at,updated_by,sections,protected,pinned_at,pinned_by';
    function addWp(rows) {
        rows.forEach(a => {
            a.sections = a.sections || [];
            const old = S.arts[a.id];
            if (old && old.content !== undefined && a.content === undefined) a.content = old.content;
            S.arts[a.id] = a;
            const m = a.id.match(/^wp-([a-z]{2,3})-/); if (m) S.wpIdx[m[1] + ':' + a.title] = a.id;
        });
    }
    // Статьи из Википедии по адресам (без текста)
    async function ensureWp(ids) {
        const need = [...new Set(ids)].filter(id => isWp(id) && /^wp-[a-z]{2,3}-\d+$/.test(id) && !S.arts[id]);
        for (let i = 0; i < need.length; i += 100)
            addWp(await Auth.select2('wiki_articles?select=' + WP_META + '&id=in.(' + need.slice(i, i + 100).join(',') + ')'));
    }
    // Список статей из Википедии в разделах (без текста); true — если что-то пришлось загрузить
    async function ensureWpSecs(ids) {
        // wp_counts хранит «раздел|язык», поэтому тут проверяем только, грузили ли раздел
        const need = ids.filter(id => !S.wpSecLoaded.has(id));
        for (let i = 0; i < need.length; i += 30) {
            const part = need.slice(i, i + 30);
            try {
                addWp(await Auth.selectWp('wiki_articles?select=' + WP_META + '&sections=ov.' + encodeURIComponent('{' + part.map(x => '"' + x + '"').join(',') + '}') + '&order=title.asc'));
            } finally { part.forEach(x => S.wpSecLoaded.add(x)); }
        }
        return need.length > 0;
    }
    // Ссылки на Википедию: если статья уже перенесена — ведём к нам, иначе помечаем «Вики»
    function wikiLinks(root) {
        if (WPH) {
            // Скрытые статьи из Википедии: прямые ссылки на них ведут в саму Википедию
            root.querySelectorAll('a[href*="a=wp-"]').forEach(a => {
                const m = (a.getAttribute('href') || '').match(/[?&]a=(wp-[a-z]{2,3}-\d+)/);
                if (!m) return;
                a.setAttribute('href', wpOrigUrl(m[1]));
                a.classList.remove('new');
                if (!a.nextElementSibling || !a.nextElementSibling.classList.contains('wk-wiki')) {
                    const s = document.createElement('sup');
                    s.className = 'wk-wiki'; s.textContent = 'Вики'; s.title = 'Статья в Википедии';
                    a.after(s);
                }
            });
        }
        const miss = {};
        S.wpMiss = S.wpMiss || new Set();
        root.querySelectorAll('a[href^="https://"]').forEach(a => {
            if (a.closest('.wk-src') || !a.textContent.trim()) return;
            const m = a.getAttribute('href').match(/^https:\/\/([a-z]{2,3})\.wikipedia\.org\/wiki\/([^#?]+)(#.*)?$/);
            if (!m) return;
            let t;
            try { t = decodeURIComponent(m[2]).replace(/_/g, ' '); } catch (e) { return; }
            const id = S.wpIdx[m[1] + ':' + t];
            if (id) { a.setAttribute('href', artUrl(id) + (m[3] || '')); return; }
            const s = document.createElement('sup');
            s.className = 'wk-wiki';
            s.textContent = 'Вики';
            s.title = 'Статья в Википедии';
            a.after(s);
            (miss[m[1]] = miss[m[1]] || []).push([a, t, m[3] || '', s]);
        });
        // Список статей из Википедии целиком не грузим: проверяем на сервере, какие из этих уже перенесены
        if (WPH) return;
        Object.entries(miss).forEach(([l, list]) => {
            const titles = [...new Set(list.map(x => x[1]))].filter(t => !S.wpMiss.has(l + ':' + t));
            for (let i = 0; i < titles.length; i += 40) {
                const part = titles.slice(i, i + 40);
                const q = part.map(t => '"' + t.replace(/["\\]/g, '\\$&') + '"').join(',');
                Auth.select2('wiki_articles?select=' + WP_META + '&id=like.wp-' + l + '-*&title=in.(' + encodeURIComponent(q) + ')').then(rows => {
                    addWp(rows);
                    part.forEach(t => { if (!S.wpIdx[l + ':' + t]) S.wpMiss.add(l + ':' + t); });
                    list.forEach(([a, t, h, s]) => {
                        const id = S.wpIdx[l + ':' + t];
                        if (id && document.contains(a)) { a.setAttribute('href', artUrl(id) + h); s.remove(); }
                    });
                }).catch(() => {});
            }
        });
    }
    async function ensureContent(id) {
        const a = S.arts[id];
        if (!a || a.content !== undefined) return a;
        const [r] = await Auth.selectWp('wiki_articles?select=content&id=eq.' + encodeURIComponent(id));
        a.content = r ? r.content || '' : '';
        return a;
    }
    // Поиск по тексту на сервере (для статей из Википедии, чей текст не загружен): ilike по content
    const pgClean = v => String(v).replace(/["\\*%,()]/g, ' ').trim();
    const pgQuote = v => '"*' + pgClean(v) + '*"';
    async function serverFind(needle, wpOnly, limit = 300, tag) {
        if (!needle || needle.length < 2) return [];
        const pat = tag ? '"*Метки:*' + pgClean(needle) + '*"' : pgQuote(needle);
        // вторая база (статьи из Википедии): ищем по названию и меткам
        const [rows, wp2] = await Promise.all([
            Auth.select('wiki_articles?select=id' + (wpOnly ? '&id=like.wp-*' : '') +
                '&content=ilike.' + encodeURIComponent(pat) + '&limit=' + limit),
            Auth.select2('wiki_articles?select=id&search=ilike.' + encodeURIComponent(pgQuote(needle)) + '&limit=' + limit).catch(() => [])
        ]);
        const ids = [...new Set(rows.concat(wp2).map(r => r.id))];
        await ensureWp(ids).catch(() => {});
        return ids;
    }
    // ---------- Метки статьи: абзац «Метки: революция, выборы, 1917» в конце текста ----------
    const TAG_P_RE = /<p\b[^>]*>\s*(?:<[^>]+>\s*)*Метки\s*:([\s\S]*?)<\/p>/gi;
    const splitTags = t => t.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').split(/[,;·]/).map(x => x.trim()).filter(Boolean);
    function tagsOf(a) {
        if (!a || typeof a.content !== 'string') return null;
        if (a._tags) return a._tags;
        const all = [...a.content.matchAll(TAG_P_RE)];
        return (a._tags = all.length ? splitTags(all[all.length - 1][1]) : []);
    }
    const tagUrl = t => link({ p: 'search', tag: t });
    // Убирает абзац с метками из текста статьи и возвращает полосу «Метки: …» под статьёй
    function takeTags(body) {
        const ps = [...body.querySelectorAll('p')].filter(p => /^\s*Метки\s*:/i.test(p.textContent));
        if (!ps.length) return '';
        const last = ps[ps.length - 1];
        const tags = splitTags(last.textContent.replace(/^\s*Метки\s*:/i, ''));
        last.remove();
        return tags.length ? `<div class="wx-catlinks wx-tagbar"><i class="ph ph-tag"></i> Метки: ${tags.map(t => `<a href="${esc(tagUrl(t))}">${esc(t)}</a>`).join(' · ')}</div>` : '';
    }

    // ---------- Перенаправления: «#ПЕРЕНАПРАВЛЕНИЕ [[Статья]]» ----------
    const REDIR_RE = /^#?\s*(?:ПЕРЕНАПРАВЛЕНИЕ|ПЕРЕНАПР|REDIRECT)\s*:?\s*\[\[([^\]|#]+)(?:#([^\]|]*))?(?:\|[^\]]*)?\]\]/i;
    function redirOf(a) {
        if (!a || typeof a.content !== 'string' || !a.content) return null;
        const t = a.content.slice(0, 800).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();
        const m = t.match(REDIR_RE);
        return m ? { target: m[1].trim(), frag: (m[2] || '').trim() } : null;
    }
    const isRedir = a => !!redirOf(a);
    const realArts = () => Object.values(S.arts).filter(a => !isRedir(a));
    // ---------- Фильтр языков статей из Википедии (запоминается в браузере) ----------
    // wiki_lang: '' — все языки, 'ru' — только русские, 'en' — только английские; wiki_uk: '0' — скрыть украинские
    const wpLang = id => { const m = /^wp-([a-z]{2,3})-/.exec(id || ''); return m ? m[1] : ''; };
    function langShown(id) {
        const l = wpLang(id);
        if (!l) return true;
        if (l === 'uk') return ls.get('wiki_uk') !== '0';
        const mode = ls.get('wiki_lang') || '';
        return !mode || mode === l;
    }
    const langFiltered = () => (ls.get('wiki_lang') || '') !== '' || ls.get('wiki_uk') === '0';
    const shownArts = () => Object.values(S.arts).filter(a => langShown(a.id));

    // ---------- Всплывающее превью статьи при наведении на ссылку ----------
    let popEl = null, popTimer = 0, popFor = null;
    function hidePop() { clearTimeout(popTimer); popFor = null; if (popEl) popEl.hidden = true; }
    function bindPreviews(root) {
        if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches || ls.get('wiki_previews') === '0') return;
        root.addEventListener('mouseover', e => {
            const a = e.target.closest('a');
            if (!a || !root.contains(a) || a.classList.contains('wx-red') || a.closest('.wx-toc, .wx-tabs')) return;
            let u;
            try { u = new URL(a.href); } catch (er) { return; }
            if (u.origin !== location.origin || !(u.pathname === '/wiki/' || PATH_RE.test(u.pathname))) return;
            const id = qp(u).get('a');
            if (!id || u.searchParams.has('p') || u.searchParams.has('action') || u.searchParams.has('talk') || id === qp().get('a')) return;
            if (popFor === a) { clearTimeout(popTimer); return; }
            clearTimeout(popTimer);
            popFor = a;
            popTimer = setTimeout(() => showPop(a, id), 450);
        });
        root.addEventListener('mouseout', e => {
            const a = e.target.closest('a');
            if (!a || a !== popFor || (e.relatedTarget && (a.contains(e.relatedTarget) || (popEl && popEl.contains(e.relatedTarget))))) return;
            clearTimeout(popTimer);
            popTimer = setTimeout(hidePop, 250);
        });
    }
    async function showPop(a, id) {
        if (isWp(id) && !S.arts[id]) await ensureWp([id]).catch(() => {});
        let art = S.arts[findArt(id) || id];
        if (!art) return;
        try {
            await ensureContent(art.id);
            const rd = redirOf(art);
            const t = rd && findArt(rd.target);
            if (t) { art = S.arts[t]; await ensureContent(t); }
        } catch (e) { return; }
        if (popFor !== a || !document.contains(a)) return;
        if (!popEl) {
            popEl = document.createElement('div');
            popEl.className = 'wx-pop';
            popEl.hidden = true;
            $('wx').append(popEl);
            popEl.addEventListener('mouseenter', () => clearTimeout(popTimer));
            popEl.addEventListener('mouseleave', () => { popTimer = setTimeout(hidePop, 250); });
            popEl.addEventListener('click', e => { if (e.target.closest('a')) hidePop(); });
        }
        const img = artImage(art);
        let text = plainIntro(art.content).replace(/\{\{[^{}]*\}\}/g, '').trim();
        if (text.length > 420) text = text.slice(0, 420).replace(/\s+\S*$/, '') + '…';
        popEl.innerHTML = (img ? `<img src="${esc(img)}" alt="" loading="lazy">` : '') +
            `<div><a class="wx-pop-t" href="${esc(artUrl(art.id))}">${esc(art.title)}</a><p>${esc(text || 'В статье пока нет текста.')}</p></div>`;
        popEl.classList.toggle('has-img', !!img);
        popEl.hidden = false;
        const r = a.getBoundingClientRect();
        const w = popEl.offsetWidth, h = popEl.offsetHeight;
        const left = Math.min(Math.max(8, r.left), innerWidth - w - 8);
        let top = r.bottom + 8;
        if (top + h > innerHeight - 8) top = Math.max(8, r.top - h - 8);
        popEl.style.left = left + 'px';
        popEl.style.top = top + 'px';
    }

    // ===================== Права (как на сервере; решает сервер) =====================
    function permOf(scope, target) {
        if (!me) return null;
        const p = S.perms.find(x => x.scope === scope && x.target === target && x.username === me.username);
        return p ? p.level : null;
    }
    function chain(id) {
        const out = [];
        let s = S.secs[id];
        let guard = 0;
        while (s && guard++ < 50) { out.push(s); s = S.secs[s.parent_id]; }
        return out;
    }
    function secLevel(secs) {
        if (!me || me.role === 'banned') return 'none';
        if (me.role === 'admin') return 'admin';
        let man = false, ed = false;
        for (const s of secs || []) {
            let d = null;
            for (const c of chain(s)) { d = permOf('section', c.id); if (d) break; }
            if (d === 'deny') return 'deny';
            if (d === 'manage') man = true; else if (d === 'edit') ed = true;
        }
        if (man) return 'manage';
        if (ed) return 'edit';
        const w = permOf('wiki', '');
        if (w) return w;
        if (me.role === 'editor') return 'manage';
        return 'none';
    }
    function artLevel(id) {
        if (!me || me.role === 'banned') return 'none';
        if (me.role === 'admin') return 'admin';
        const a = S.arts[id];
        if (!a || a.protected) return 'none';
        return permOf('article', id) || secLevel(a.sections);
    }
    const can = l => ['edit', 'manage', 'admin'].includes(l);
    const canManage = l => ['manage', 'admin'].includes(l);
    const canCreateSomewhere = () => can(secLevel([])) || Object.keys(S.secs).some(id => can(secLevel([id])));

    // ===================== Разделы: дерево =====================
    const children = pid => Object.values(S.secs).filter(s => (s.parent_id || null) === (pid || null))
        .sort((a, b) => (a.sort - b.sort) || a.title.localeCompare(b.title, 'ru'));
    function subtree(id) {
        const out = new Set([id]);
        const walk = x => children(x).forEach(c => { if (!out.has(c.id)) { out.add(c.id); walk(c.id); } });
        walk(id);
        return out;
    }
    const artsIn = id => shownArts().filter(a => a.sections.includes(id));
    // Закреплённые статьи (закрепляет только главный администратор): сверху, свежезакреплённые первыми
    const pinnedOf = list => list.filter(a => a.pinned_at).sort((a, b) => String(b.pinned_at).localeCompare(String(a.pinned_at)));
    const isOwner = () => !!(Auth.isOwner);
    function pinnedBlock(list, title) {
        if (!list.length) return '';
        return `<section class="wx-pinned"><h2><i class="ph ph-push-pin"></i> ${esc(title)}</h2><ul>${list.map(a =>
            `<li><a href="${esc(artUrl(a.id))}">${esc(a.title)}</a>${isOwner() ? ` <button type="button" class="wx-linkbtn wx-unpin" data-id="${esc(a.id)}" title="Открепить"><i class="ph ph-x"></i></button>` : ''}</li>`).join('')}</ul></section>`;
    }
    async function setPin(id, on, after) {
        try { await Auth.rpc('wiki_pin', { p_token: Auth.token, p_id: id, p_on: on }); await load(); toast(on ? 'Статья закреплена' : 'Статья откреплена'); after(); }
        catch (e) { toast(e.message, true); }
    }
    function bindUnpin(after) {
        page.querySelectorAll('.wx-unpin').forEach(b => { b.onclick = e => { e.preventDefault(); setPin(b.dataset.id, false, after); }; });
    }
    const artsInTree = id => { const t = subtree(id); return shownArts().filter(a => a.sections.some(s => t.has(s))); };
    // Медиа-разделы: видео вместо статей
    const isMedia = id => !!S.secs[id] && S.secs[id].kind === 'media';
    const mediaIn = id => S.media[id] || [];
    const mediaInTree = id => [...subtree(id)].reduce((n, x) => n + mediaIn(x).length, 0);
    // Статьи из Википедии считаем на сервере (wp_counts: «раздел|язык» → число), свои — здесь
    const wpCountIn = id => {
        if (S.wpBySecFrom !== S.wpCounts) {
            S.wpBySecFrom = S.wpCounts; S.wpBySec = {};
            Object.entries(S.wpCounts || {}).forEach(([k, v]) => {
                const i = k.lastIndexOf('|'), sec = k.slice(0, i);
                (S.wpBySec[sec] = S.wpBySec[sec] || {})[k.slice(i + 1)] = +v;
            });
        }
        const m = S.wpBySec[id];
        return m ? Object.entries(m).reduce((n, [l, v]) => langShown('wp-' + l + '-0') ? n + v : n, 0) : 0;
    };
    const wpInTree = id => [...subtree(id)].reduce((n, x) => n + wpCountIn(x), 0);
    const secCount = id => isMedia(id) ? mediaInTree(id) : artsInTree(id).filter(a => !isWp(a.id)).length + wpInTree(id);
    const secCountText = id => { const n = secCount(id); return isMedia(id) ? `${n} видео` : `${n} ${plural(n, 'статья', 'статьи', 'статей')}`; };
    function sectionOptions(selected, exclude) {
        const ex = exclude ? subtree(exclude) : new Set();
        const out = [];
        const walk = (pid, depth) => children(pid).forEach(s => {
            if (ex.has(s.id)) return;
            out.push(`<option value="${esc(s.id)}"${s.id === selected ? ' selected' : ''}>${'— '.repeat(depth)}${esc(s.title)}</option>`);
            walk(s.id, depth + 1);
        });
        walk(null, 0);
        return out.join('');
    }
    const treeOpen = new Set(JSON.parse(ls.get('wiki_tree_open') || '[]'));
    // свёрнутые вручную разделы (даже если открыт раздел внутри них)
    const treeClosed = new Set(JSON.parse(ls.get('wiki_tree_closed') || '[]'));
    function renderTree() {
        const cur = qp().get('s');
        const curArt = S.arts[qp().get('a')];
        const active = new Set();
        (cur ? chain(cur) : []).forEach(s => active.add(s.id));
        (curArt ? curArt.sections : []).forEach(id => chain(id).forEach(s => active.add(s.id)));
        const walk = pid => {
            const list = children(pid);
            if (!list.length) return '';
            return '<ul>' + list.map(s => {
                const kids = children(s.id).length;
                const open = treeOpen.has(s.id) || (active.has(s.id) && !treeClosed.has(s.id));
                return `<li><div class="tw">${kids ? `<button type="button" data-tree="${esc(s.id)}" aria-label="${open ? 'Свернуть' : 'Развернуть'}">${open ? '▾' : '▸'}</button>` : '<button type="button" tabindex="-1" aria-hidden="true"></button>'}` +
                    `<a href="${esc(secUrl(s.id))}"${s.id === cur ? ' class="on"' : ''}>${esc(s.title)}</a></div>${kids && open ? walk(s.id) : ''}</li>`;
            }).join('') + '</ul>';
        };
        $('wxTree').innerHTML = walk(null) || '<span class="wx-muted wx-small">Разделов пока нет</span>';
    }
    $('wxTree').addEventListener('click', e => {
        const b = e.target.closest('button[data-tree]');
        if (!b) return;
        const id = b.dataset.tree;
        if (b.getAttribute('aria-label') === 'Свернуть') { treeOpen.delete(id); treeClosed.add(id); } else { treeOpen.add(id); treeClosed.delete(id); }
        ls.set('wiki_tree_open', JSON.stringify([...treeOpen]));
        ls.set('wiki_tree_closed', JSON.stringify([...treeClosed]));
        renderTree();
    });

    // ===================== Поиск статьи по ссылке =====================
    function findArt(target) {
        const t = String(target || '').trim();
        if (!t) return null;
        if (S.arts[t]) return t;
        const low = t.toLowerCase();
        for (const [id, a] of Object.entries(S.arts)) if (a.title.toLowerCase() === low) return id;
        const sl = M.slug(t);
        return S.arts[sl] ? sl : null;
    }
    function findSec(target) {
        const t = String(target || '').trim();
        if (S.secs[t]) return t;
        const low = t.toLowerCase();
        const s = Object.values(S.secs).find(x => x.title.toLowerCase() === low);
        return s ? s.id : null;
    }

    // ===================== Отображение текста =====================
    // Схема из редактора /diagram/: чужое содержимое живёт в iframe, сюда приходят только её размеры
    function diagramFrame(id, label) {
        const fig = document.createElement('figure'), fr = document.createElement('iframe');
        fig.className = 'wx-diagram';
        fr.src = '/diagram/?embed=' + id;
        fr.title = label || 'Схема';
        fr.loading = 'lazy';
        fr.dataset.diagram = id;
        fig.append(fr);
        if (label) { const c = document.createElement('figcaption'); c.textContent = label; fig.append(c); }
        return fig;
    }
    addEventListener('message', e => {
        const d = e.data;
        if (e.origin !== location.origin || !d || !d.diagram || !(d.w > 0) || !(d.h > 0)) return;
        document.querySelectorAll('iframe[data-diagram]').forEach(fr => {
            if (fr.contentWindow !== e.source) return;
            fr.style.aspectRatio = d.w + ' / ' + d.h;
            fr.parentNode.style.width = Math.round(Math.min(d.w, 720 * d.w / d.h)) + 'px';
        });
    });
    const LINK_RE = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;
    function renderLinks(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) {
            const n = walker.currentNode;
            if (n.nodeValue.includes('[[') && !n.parentElement.closest('pre,code,textarea')) nodes.push(n);
        }
        nodes.forEach(node => {
            const text = node.nodeValue;
            const frag = document.createDocumentFragment();
            let last = 0;
            text.replace(LINK_RE, (m, rawT, label, offset) => {
                frag.append(text.slice(last, offset));
                last = offset + m.length;
                const t = rawT.trim();
                let mm;
                if ((mm = t.match(/^parl:(\d{1,12})$/i))) {
                    const fr = document.createElement('iframe');
                    fr.src = '/parlament?embed=' + mm[1];
                    fr.title = label ? label.trim() : 'Схема парламента';
                    fr.loading = 'lazy';
                    fr.className = 'wx-embed';
                    frag.append(fr);
                    return m;
                }
                if ((mm = t.match(/^diagram:(\d{1,12})$/i))) {
                    frag.append(diagramFrame(mm[1], label && label.trim()));
                    return m;
                }
                if ((mm = t.match(/^youtube:([\w-]{6,20})$/i))) {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'wx-yt';
                    b.title = label ? label.trim() : 'Смотреть видео';
                    b.style.backgroundImage = `url("https://i.ytimg.com/vi/${mm[1]}/hqdefault.jpg")`;
                    b.onclick = () => {
                        const fr = document.createElement('iframe');
                        fr.src = `https://www.youtube-nocookie.com/embed/${mm[1]}?autoplay=1`;
                        fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
                        fr.allowFullscreen = true;
                        fr.className = 'wx-yt';
                        b.replaceWith(fr);
                    };
                    frag.append(b);
                    return m;
                }
                const a = document.createElement('a');
                if ((mm = t.match(/^(?:Участник|u|user):(.+)$/i))) {
                    a.href = userUrl(mm[1].trim());
                    a.textContent = label ? label.trim() : mm[1].trim();
                } else if ((mm = t.match(/^(?:Раздел|s|Категория):(.+)$/i))) {
                    const sid = findSec(mm[1]);
                    a.href = sid ? secUrl(sid) : secUrl(M.slug(mm[1]));
                    a.textContent = label ? label.trim() : (sid ? S.secs[sid].title : mm[1].trim());
                    if (!sid) a.className = 'wx-red';
                } else {
                    const id = findArt(t);
                    a.textContent = label ? label.trim() : (id ? S.arts[id].title : t);
                    if (id) a.href = artUrl(id);
                    else {
                        a.href = link({ action: 'create', title: t });
                        a.className = 'wx-red';
                        a.title = `Статьи «${t}» ещё нет — нажмите, чтобы создать`;
                    }
                }
                frag.append(a);
                return m;
            });
            frag.append(text.slice(last));
            node.replaceWith(frag);
        });
        root.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
    }

    // ---------- Служебные пометки {{…}} как в Википедии: другие значения, основная статья, см. также ----------
    const HAT = [
        [/^(?:другие значения|другое значение|о|about|otheruses)$/i, a => {
            const t = a.filter(Boolean);
            if (!t.length) return 'У этого термина есть и другие значения.';
            const target = t[t.length - 1];
            return (t.length > 1 ? esc(t[0]) + '. ' : 'У этого термина есть и другие значения, ') + 'см. [[' + target + ']].';
        }],
        [/^(?:основная статья|main|основная)$/i, a => 'Основная статья: ' + a.filter(Boolean).map(x => '[[' + x + ']]').join(', ')],
        [/^(?:см\.? также|see also|смотри также)$/i, a => 'См. также: ' + a.filter(Boolean).map(x => '[[' + x + ']]').join(', ')],
        [/^(?:неоднозначность|disambig|значения)$/i, () => 'Это страница значений: на ней собраны статьи с похожими названиями. Если вы пришли сюда по ссылке, лучше поправить её, чтобы она вела сразу на нужную статью.', 'wx-disambig']
    ];
    const HAT_RE = /\{\{([^{}|]+)((?:\|[^{}]*)?)\}\}/g;
    function renderHatnotes(root) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) { const n = walker.currentNode; if (n.nodeValue.includes('{{') && !n.parentElement.closest('pre,code,textarea')) nodes.push(n); }
        nodes.forEach(node => {
            const text = node.nodeValue;
            let found = false;
            const frag = document.createDocumentFragment();
            let last = 0;
            text.replace(HAT_RE, (m, name, args, off) => {
                const h = HAT.find(x => x[0].test(name.trim()));
                if (!h) return m;
                found = true;
                frag.append(text.slice(last, off));
                last = off + m.length;
                const el = document.createElement('div');
                el.className = 'wx-hatnote' + (h[2] ? ' ' + h[2] : '');
                const tmp = document.createElement('span');
                tmp.innerHTML = h[1](args.split('|').slice(1).map(x => x.trim()));
                el.append(...tmp.childNodes);
                frag.append(el);
                return m;
            });
            if (!found) return;
            frag.append(text.slice(last));
            const p = node.parentElement;
            // Пометка одна в абзаце — заменяем весь абзац, чтобы не оставлять пустой <p>
            if (p && p.tagName === 'P' && p.childNodes.length === 1) p.replaceWith(frag); else node.replaceWith(frag);
        });
    }
    // Якорь раздела как в Википедии: «#Название_раздела»
    const anchorOf = t => String(t).trim().replace(/\s+/g, '_').replace(/["'<>#%{}|\\^`[\]]/g, '').slice(0, 120) || 'раздел';
    const headingText = hd => (hd.querySelector('.wx-htext') || hd).textContent.replace(/\[править\]$/, '').trim();
    function findAnchor(hash) {
        let h = hash.replace(/^#/, '');
        try { h = decodeURIComponent(h); } catch (e) { /* как есть */ }
        if (!h) return null;
        const el = document.getElementById(h) || document.getElementById(h.replace(/ /g, '_'));
        if (el) return el;
        const m = h.match(/^sec-(\d+)$/); // старые ссылки «#sec-N»
        if (m) return page.querySelectorAll('.wx-body h2, .wx-body h3, .wx-body h4')[+m[1] - 1] || null;
        return null;
    }
    const tocHidden = () => ls.get('wiki_toc_hidden') === '1';

    // Ссылки, сноски, оглавление, «[править]» у разделов, увеличение картинок
    function enhance(root, opts = {}) {
        renderHatnotes(root);
        renderLinks(root);
        const hs = [...root.querySelectorAll('h2, h3, h4')];
        const used = new Set();
        hs.forEach((hd, i) => {
            let id = anchorOf(hd.textContent), k = 2;
            while (used.has(id) || document.getElementById(id)) id = anchorOf(hd.textContent) + '_' + k++;
            used.add(id);
            hd.id = id;
            const title = document.createElement('span');
            title.className = 'wx-htext';
            title.append(...hd.childNodes);
            hd.append(title);
            // Значок «ссылка на раздел»: копирует адрес раздела
            const ln = document.createElement('a');
            ln.className = 'wx-anchor';
            ln.href = '#' + encodeURIComponent(id);
            ln.title = 'Ссылка на этот раздел (нажмите, чтобы скопировать)';
            ln.setAttribute('aria-label', 'Ссылка на раздел');
            ln.textContent = '¶';
            ln.onclick = e => {
                e.preventDefault();
                const url = location.origin + location.pathname + location.search + '#' + encodeURIComponent(id);
                history.replaceState(null, '', url);
                hd.scrollIntoView({ behavior: 'smooth' });
                if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Ссылка на раздел скопирована')).catch(() => { });
            };
            hd.append(ln);
            if (opts.editBase && hd.tagName !== 'H4') {
                const sp = document.createElement('span');
                sp.className = 'wx-editsec';
                sp.innerHTML = `[<a href="${esc(opts.editBase + '&sec=' + hs.filter(x => x.tagName !== 'H4').indexOf(hd))}">править</a>]`;
                hd.append(sp);
            }
        });
        const refs = [...root.querySelectorAll('sup.wk-ref')];
        if (refs.length) {
            const ol = document.createElement('ol');
            ol.className = 'wx-refs';
            refs.forEach((r, i) => {
                const n = i + 1;
                const li = document.createElement('li');
                li.id = 'ref-' + n;
                li.innerHTML = `<a href="#cite-${n}" aria-label="Назад к тексту">↑</a> `;
                li.append(...r.childNodes);
                ol.append(li);
                const s = document.createElement('sup');
                s.className = 'wx-refnum';
                s.id = 'cite-' + n;
                s.innerHTML = `<a href="#ref-${n}">[${n}]</a>`;
                r.replaceWith(s);
            });
            const h = document.createElement('h2');
            h.id = document.getElementById('Примечания') ? 'Примечания_2' : 'Примечания';
            h.innerHTML = '<span class="wx-htext">Примечания</span>';
            root.append(h, ol);
            hs.push(h);
        }
        if (opts.toc && hs.length >= 3) {
            // Оглавление: уровни 2–4, нумерация как в Википедии, можно свернуть (запоминается)
            const toc = document.createElement('div');
            toc.className = 'wx-toc' + (tocHidden() ? ' collapsed' : '');
            const lvl = hd => +hd.tagName[1] - 1; // h2 → 1, h3 → 2, h4 → 3
            const num = [0, 0, 0];
            let depth = 0, html = '';
            hs.forEach(hd => {
                let L = lvl(hd);
                if (L > depth + 1) L = depth + 1; // пропуск уровня (h3 без h2 перед ним) — считаем на уровень выше
                if (L > depth) html += '<ol>'.repeat(L - depth);
                else { html += '</li>'; if (L < depth) html += '</ol></li>'.repeat(depth - L); }
                depth = L;
                num[L - 1]++;
                for (let k = L; k < 3; k++) num[k] = 0;
                html += `<li><a href="#${esc(encodeURIComponent(hd.id))}"><span>${num.slice(0, L).join('.')}</span>${esc(headingText(hd))}</a>`;
            });
            html += '</li>' + '</ol></li>'.repeat(Math.max(0, depth - 1)) + '</ol>';
            toc.innerHTML = `<div class="wx-toc-h"><b>Содержание</b> <button type="button" class="wx-linkbtn" aria-expanded="${!tocHidden()}">[${tocHidden() ? 'показать' : 'скрыть'}]</button></div>` + html;
            const btn = toc.querySelector('button');
            btn.onclick = () => {
                const hide = !toc.classList.contains('collapsed');
                toc.classList.toggle('collapsed', hide);
                btn.textContent = hide ? '[показать]' : '[скрыть]';
                btn.setAttribute('aria-expanded', String(!hide));
                ls.set('wiki_toc_hidden', hide ? '1' : '0');
            };
            toc.addEventListener('click', e => {
                const a = e.target.closest('a[href^="#"]');
                if (!a) return;
                const t = findAnchor(a.getAttribute('href'));
                if (!t) return;
                e.preventDefault();
                history.replaceState(null, '', location.pathname + location.search + a.getAttribute('href'));
                t.scrollIntoView({ behavior: 'smooth' });
            });
            const firstH = root.querySelector('h2');
            if (firstH) firstH.before(toc); else root.prepend(toc);
        }
    }

    // Карточка (инфобокс)
    const IMG_RE = /^https:\/\/\S+$/i;
    function valueHtml(v) {
        return M.sanitize(String(v).replace(/'''(.+?)'''/g, '<b>$1</b>').replace(/''(.+?)''/g, '<i>$1</i>').replace(/\n/g, '<br>'));
    }
    function renderInfobox(ib, fallbackTitle) {
        if (!ib || typeof ib !== 'object') return null;
        const tpl = ib.template ? S.tpls[ib.template] : null;
        const table = document.createElement('table');
        table.className = 'wx-ibox';
        const tb = document.createElement('tbody');
        table.append(tb);
        const row = () => { const tr = document.createElement('tr'); tb.append(tr); return tr; };
        const head = row();
        head.innerHTML = '<th colspan="2" class="ib-title"></th>';
        head.firstChild.textContent = ib.header || fallbackTitle || '';
        if (tpl) head.firstChild.style.background = tpl.color;
        let count = 0;
        const textRow = (label, value) => {
            const tr = row();
            const th = document.createElement('th');
            th.textContent = label;
            const td = document.createElement('td');
            td.innerHTML = valueHtml(value);
            tr.append(th, td);
            count++;
        };
        const values = ib.values || {};
        const fields = tpl ? tpl.fields
            : (ib.template ? Object.keys(values).map(k => ({ k, l: (ib.labels && ib.labels[k]) || k, t: IMG_RE.test(values[k]) ? 'image' : 'text' })) : []);
        let pendingHead = null;
        let imgs = [];
        const flushImgs = () => {
            if (!imgs.length) return;
            const tr = row();
            tr.innerHTML = '<td colspan="2" class="ib-imgs"><div></div></td>';
            imgs.forEach(([src, label]) => {
                const f = document.createElement('figure');
                const im = document.createElement('img');
                im.src = src;
                im.alt = label;
                im.loading = 'lazy';
                const cap = document.createElement('figcaption');
                cap.textContent = label;
                f.append(im, cap);
                tr.querySelector('div').append(f);
            });
            imgs = [];
            count++;
        };
        const emitHead = () => {
            if (!pendingHead) return;
            const tr = row();
            tr.innerHTML = '<th colspan="2" class="ib-head"></th>';
            tr.firstChild.textContent = pendingHead;
            pendingHead = null;
        };
        fields.forEach(f => {
            const v = String(values[f.k] || '').trim();
            if (f.t === 'head') { flushImgs(); pendingHead = f.l; return; }
            if (!v) return;
            if (f.t === 'image') { if (IMG_RE.test(v)) { emitHead(); imgs.push([v, f.l]); } return; }
            flushImgs();
            emitHead();
            textRow(f.l, v);
        });
        flushImgs();
        (Array.isArray(ib.rows) ? ib.rows : []).forEach(r => { if (Array.isArray(r) && r[0] && r[1]) textRow(String(r[0]), String(r[1])); });
        if (!count) return null;
        renderLinks(table);
        return table;
    }

    function catlinks(secs) {
        const list = (secs || []).filter(s => S.secs[s]);
        return `<div class="wx-catlinks">Разделы: ${list.length
            ? list.map(s => `<a href="${esc(secUrl(s))}">${esc(S.secs[s].title)}</a>`).join(' · ')
            : '<span class="wx-muted">не указаны</span>'}</div>`;
    }

    function tabs(left, right) {
        const a = t => `<a href="${esc(t[1])}"${t[2] ? ' class="on"' : ''}${t[3] ? ` id="${t[3]}"` : ''}>${esc(t[0])}</a>`;
        return `<nav class="wx-tabs" aria-label="Вкладки"><div>${left.map(a).join('')}</div><div>${right.filter(Boolean).map(a).join('')}</div></nav>`;
    }
    function artTabs(id, cur) {
        const lvl = artLevel(id);
        return tabs([['Статья', artUrl(id), cur !== 'talk'], ['Обсуждение', link({ a: id, talk: 1 }), cur === 'talk']], [
            ['Читать', artUrl(id), cur === 'read'],
            [can(lvl) ? 'Править' : 'Предложить правку', link({ a: id, action: 'edit' }), cur === 'edit'],
            ['История', link({ a: id, action: 'history' }), cur === 'history'],
            canManage(lvl) && !isWp(id) ? ['Переименовать', link({ a: id, action: 'move' }), cur === 'move'] : null,
            canManage(lvl) ? ['Права', link({ a: id, action: 'rights' }), cur === 'rights'] : null,
            me ? [watchLabel(id), link({ a: id, action: 'watch' }), false, 'wxWatchTab'] : null
        ]);
    }
    // ---------- Список наблюдения ----------
    const isWatched = id => !!(S.watch && S.watch.has(id));
    const watchLabel = id => isWatched(id) ? '★ Не следить' : '☆ Следить';
    async function loadWatch() {
        S.watch = null;
        if (!me || !Auth.token) return;
        try { S.watch = new Set((await Auth.rpc('wiki_watch_list', { p_token: Auth.token })).map(r => r.article_id)); }
        catch (e) { S.watch = null; }
        const t = $('wxWatchTab');
        if (t) { const id = qp().get('a'); if (id) t.textContent = watchLabel(id); }
    }
    async function toggleWatch(id) {
        if (!me) { Auth.openLogin('login'); return; }
        const on = !isWatched(id);
        try {
            await Auth.rpc('wiki_watch_set', { p_token: Auth.token, p_id: id, p_on: on });
            if (!S.watch) S.watch = new Set();
            S.watch[on ? 'add' : 'delete'](id);
            toast(on ? 'Статья добавлена в список наблюдения' : 'Статья убрана из списка наблюдения');
        } catch (e) { toast(e.message, true); }
    }
    function userTabs(name, cur, own) {
        return tabs([['Участник', userUrl(name), cur !== 'talk'], ['Обсуждение', link({ u: name, talk: 1 }), cur === 'talk']], [
            ['Читать', userUrl(name), cur === 'read'],
            own ? ['Править', link({ u: name, action: 'edit' }), cur === 'edit'] : null
        ]);
    }
    // ---------- Просмотр картинок на сайте ----------
    // Любая картинка в статье (и ссылка, ведущая прямо на картинку) открывается здесь, а не уводит на чужой сайт.
    // Ctrl/колёсико мыши по ссылке по-прежнему открывают её в новой вкладке.
    const IMG_LINK_RE = /\.(png|jpe?g|gif|webp|avif|svg|bmp)$/i;
    const IMG_HOSTS = /^(i\.imgur\.com|i\.ibb\.co|upload\.wikimedia\.org|media\.discordapp\.net|cdn\.discordapp\.com|i\.postimg\.cc|i\.pinimg\.com)$/i;
    function isImageLink(a) {
        if (!a || !a.href) return false;
        let u;
        try { u = new URL(a.href); } catch (e) { return false; }
        return /^https?:$/.test(u.protocol) && (IMG_LINK_RE.test(u.pathname) || (IMG_HOSTS.test(u.hostname) && !/\.(html?|php)$/i.test(u.pathname)));
    }
    function viewable(root) {
        // Картинки (кроме редактора и превью YouTube) и ссылки на картинки — в порядке появления
        return [...root.querySelectorAll('img, a[href]')].filter(el => {
            if (el.closest('.wx-visual, .wx-light, .wx-pick, .wx-user-card')) return false;
            if (el.tagName === 'IMG') return !!el.currentSrc || !!el.src;
            return isImageLink(el) && !el.querySelector('img');
        });
    }
    function itemOf(el) {
        if (el.tagName === 'A') return { src: el.href, cap: el.textContent.trim() === el.href ? '' : el.textContent.trim() };
        const fig = el.closest('figure');
        const cap = fig && fig.querySelector('figcaption');
        const link = el.closest('a[href]');
        return { src: link && isImageLink(link) ? link.href : (el.currentSrc || el.src), cap: (cap ? cap.textContent : el.alt || '').trim() };
    }
    const LB = { list: [], i: 0 };
    function lightShow() {
        const lb = $('wxLight');
        const it = LB.list[LB.i];
        const img = lb.querySelector('img');
        img.src = it.src;
        img.alt = it.cap;
        lb.querySelector('figcaption').textContent = it.cap;
        lb.querySelector('[data-orig]').href = it.src;
        lb.querySelector('[data-count]').textContent = LB.list.length > 1 ? `${LB.i + 1} из ${LB.list.length}` : '';
        lb.querySelector('[data-prev]').hidden = lb.querySelector('[data-next]').hidden = LB.list.length < 2;
    }
    function lightOpen(list, i) {
        LB.list = list;
        LB.i = i;
        lightShow();
        $('wxLight').hidden = false;
        document.documentElement.style.overflow = 'hidden';
        $('wxLight').querySelector('[data-close]').focus();
    }
    function lightClose() {
        $('wxLight').hidden = true;
        document.documentElement.style.overflow = '';
        $('wxLight').querySelector('img').removeAttribute('src');
    }
    const lightStep = d => { LB.i = (LB.i + d + LB.list.length) % LB.list.length; lightShow(); };
    $('wxLight').addEventListener('click', e => {
        if (e.target.closest('[data-prev]')) lightStep(-1);
        else if (e.target.closest('[data-next]')) lightStep(1);
        else if (e.target.closest('[data-close]') || !e.target.closest('figure, a, .wx-light-bar')) lightClose();
    });
    document.addEventListener('keydown', e => {
        if ($('wxLight').hidden) return;
        if (e.key === 'Escape') lightClose();
        else if (e.key === 'ArrowLeft' && LB.list.length > 1) lightStep(-1);
        else if (e.key === 'ArrowRight' && LB.list.length > 1) lightStep(1);
    });
    page.addEventListener('click', e => {
        if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const img = e.target.closest('img');
        const a = e.target.closest('a[href]');
        let el = null;
        if (img && !img.closest('.wx-visual, .wx-pick, .wx-user-card')) el = img;
        else if (a && isImageLink(a) && !a.closest('.wx-visual')) el = a;
        if (!el) return;
        e.preventDefault();
        e.stopPropagation();
        // Листать можно в пределах той же статьи / превью / карточки
        const scope = el.closest('.wx-body, .wx-preview, #edIbPreview, #tfPreview, .wx-feat, .wx-ibox') || page;
        const list = viewable(scope);
        const idx = list.indexOf(el);
        if (idx < 0) lightOpen([itemOf(el)], 0);
        else lightOpen(list.map(itemOf), idx);
    });
    // Помечает картинки и ссылки на картинки: курсор «лупа» и подсказка
    function bindLightbox(root) {
        viewable(root).forEach(el => {
            el.classList.add('wx-zoom');
            if (el.tagName === 'A' && !el.title) el.title = 'Открыть картинку';
            if (el.tagName === 'A') { el.removeAttribute('target'); }
        });
    }

    // ===================== Диалог =====================
    function dialog(title, fields, okLabel) {
        return new Promise(resolve => {
            const dlg = $('wxDlg');
            const form = $('wxDlgForm');
            $('wxDlgTitle').textContent = title;
            $('wxDlgOk').textContent = okLabel || 'Готово';
            $('wxDlgBody').innerHTML = fields.map(f => {
                const id = 'dlg_' + f.id;
                const lab = `<label class="wx-lbl" for="${id}">${esc(f.label)}</label>`;
                let ctl;
                if (f.type === 'select') ctl = `<select id="${id}">${f.options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(f.value ?? '') ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
                else if (f.type === 'textarea') ctl = `<textarea id="${id}" rows="${f.rows || 5}" placeholder="${esc(f.placeholder || '')}">${esc(f.value || '')}</textarea>`;
                else ctl = `<input type="${f.type || 'text'}" id="${id}" value="${esc(f.value ?? '')}" placeholder="${esc(f.placeholder || '')}"${f.list ? ` list="${id}_l"` : ''} autocomplete="off">` +
                    (f.list ? `<datalist id="${id}_l">${f.list.map(x => `<option value="${esc(x)}"></option>`).join('')}</datalist>` : '');
                return `<div class="fld">${lab}${ctl}${f.hint ? `<div class="wx-muted wx-small">${esc(f.hint)}</div>` : ''}</div>`;
            }).join('');
            dlg.hidden = false;
            const first = $('wxDlgBody').querySelector('input, select, textarea');
            if (first) setTimeout(() => first.focus(), 0);
            const cancel = form.querySelector('[data-cancel]');
            const onKey = e => { if (e.key === 'Escape') done(null); };
            function done(v) {
                dlg.hidden = true;
                form.onsubmit = null;
                cancel.onclick = null;
                document.removeEventListener('keydown', onKey);
                resolve(v);
            }
            cancel.onclick = () => done(null);
            document.addEventListener('keydown', onKey);
            form.onsubmit = e => {
                e.preventDefault();
                const out = {};
                fields.forEach(f => { out[f.id] = $('dlg_' + f.id).value.trim(); });
                done(out);
            };
        });
    }

    // ===================== Редактор текста (визуально / код) =====================
    const CHEAT = [
        ["== Заголовок ==", 'раздел статьи (=== — подраздел)'],
        ["'''жирный''' и ''курсив''", 'выделение текста'],
        ['[[Данорисия]] или [[Данорисия|текст]]', 'ссылка на статью (красная — если статьи нет)'],
        ['[[Раздел:Города]]  [[Участник:Ник]]', 'ссылка на раздел и на участника'],
        ['[https://example.com текст]', 'ссылка на сайт'],
        ['* пункт  ** вложенный  # нумерованный', 'списки'],
        ['[[Файл:https://…/flag.png|мини|справа|250px|Подпись]]', 'картинка: мини, справа / слева / центр, ширина, подпись'],
        ['<gallery>\nhttps://…/1.jpg|Подпись\n</gallery>', 'галерея'],
        ['Текст<ref>Источник</ref>', 'сноска — список примечаний появится внизу'],
        ['{|\n! Столбец !! Столбец\n|-\n| ячейка || ячейка\n|}', 'таблица'],
        ['[[parl:12]]  [[youtube:ID]]', 'схема парламента из генератора, видео YouTube'],
        ['[[diagram:12|Подпись]]', 'схема из редактора схем: автор должен открыть её всем'],
        ['----', 'горизонтальная линия'],
        ['#ПЕРЕНАПРАВЛЕНИЕ [[Название]]', 'перенаправление: вся статья — эта строка, читатель попадёт на «Название»'],
        ['{{другие значения|Город (значения)}}  {{основная статья|Х}}  {{см. также|А|Б}}', 'пометки над разделом, как в Википедии'],
        ['{{неоднозначность}}', 'страница значений (список статей с похожими названиями)'],
        ['Метки: революция, выборы, 1917', 'последний абзац статьи: метки показываются под статьёй, по ним находит поиск']
    ];
    const cheatHtml = () => `<table class="wx-cheat">${CHEAT.map(([c, d]) => `<tr><td><code>${esc(c).replace(/\n/g, '<br>')}</code></td><td>${esc(d)}</td></tr>`).join('')}</table>`;

    function textEditor(host, html, onChange) {
        let mode = ls.get('wiki_ed_mode') === 'code' ? 'code' : 'visual';
        host.innerHTML = `
<div class="wx-ed-modes" role="tablist">
  <button type="button" data-m="visual" role="tab">Визуально</button>
  <button type="button" data-m="code" role="tab">Код</button>
  <span class="sp"></span>
  <button type="button" data-prev hidden>Предпросмотр</button>
</div>
<div class="wx-toolbar" role="toolbar" aria-label="Оформление"></div>
<div class="wx-visual wx-body" contenteditable="true" data-placeholder="Начните писать текст статьи…"></div>
<textarea class="wx-code" spellcheck="true" hidden aria-label="Текст статьи (код)"></textarea>
<div class="wx-preview wx-body" hidden></div>`;
        const vis = host.querySelector('.wx-visual');
        const code = host.querySelector('.wx-code');
        const tb = host.querySelector('.wx-toolbar');
        const prevBtn = host.querySelector('[data-prev]');
        const prev = host.querySelector('.wx-preview');
        vis.innerHTML = M.sanitize(html || '');
        if (mode === 'code') code.value = M.htmlToWiki(vis.innerHTML);
        let range = null;
        const changed = () => { if (onChange) onChange(); };

        function saveSel() {
            const s = getSelection();
            range = s.rangeCount && vis.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0).cloneRange() : null;
        }
        function restoreSel() {
            vis.focus();
            const s = getSelection();
            s.removeAllRanges();
            if (range) s.addRange(range);
            else { const r = document.createRange(); r.selectNodeContents(vis); r.collapse(false); s.addRange(r); }
        }
        const selText = () => mode === 'code' ? code.value.slice(code.selectionStart, code.selectionEnd) : (range ? range.toString() : '');
        function cmd(c, v) { restoreSel(); document.execCommand(c, false, v); changed(); }
        function insHtml(h) { restoreSel(); document.execCommand('insertHTML', false, h); changed(); }
        function insText(t) { restoreSel(); document.execCommand('insertText', false, t); changed(); }
        function taWrap(before, after, ph) {
            const s = code.selectionStart, e = code.selectionEnd;
            const sel = code.value.slice(s, e) || ph || '';
            code.setRangeText(before + sel + after, s, e, 'end');
            code.selectionStart = s + before.length;
            code.selectionEnd = s + before.length + sel.length;
            code.focus();
            changed();
        }
        function taBlock(text) {
            const s = code.selectionStart;
            const pre = s > 0 && code.value[s - 1] !== '\n' ? '\n' : '';
            code.setRangeText(pre + text + '\n', s, code.selectionEnd, 'end');
            code.focus();
            changed();
        }
        function taLinePrefix(p) {
            const s = code.selectionStart;
            const ls0 = code.value.lastIndexOf('\n', s - 1) + 1;
            code.setRangeText(p, ls0, ls0, 'end');
            code.focus();
            changed();
        }
        // Вставка разметки: в коде — как есть, визуально — уже готовым HTML
        function put(wiki, block) {
            if (mode === 'code') { if (block) taBlock(wiki); else taWrap(wiki, '', ''); return; }
            if (/^\[\[/.test(wiki) && !/^\[\[(Файл|File)/i.test(wiki)) insText(wiki);
            else insHtml(M.wikiToHtml(wiki).replace(/^<p>([\s\S]*)<\/p>$/, '$1'));
        }

        const TOOLS = [
            { l: 'Абзац', t: 'Обычный абзац', v: () => cmd('formatBlock', 'P') },
            { l: 'Раздел', t: 'Заголовок раздела', v: () => cmd('formatBlock', 'H2'), c: () => taWrap('\n== ', ' ==\n', 'Заголовок') },
            { l: 'Подраздел', t: 'Заголовок подраздела', v: () => cmd('formatBlock', 'H3'), c: () => taWrap('\n=== ', ' ===\n', 'Подзаголовок') },
            '|',
            { h: '<b>Ж</b>', t: 'Жирный', v: () => cmd('bold'), c: () => taWrap("'''", "'''", 'жирный текст') },
            { h: '<i style="font-family:serif">К</i>', t: 'Курсив', v: () => cmd('italic'), c: () => taWrap("''", "''", 'курсив') },
            { h: '<u>Ч</u>', t: 'Подчёркнутый', v: () => cmd('underline'), c: () => taWrap('<u>', '</u>', 'текст') },
            { h: '<s>З</s>', t: 'Зачёркнутый', v: () => cmd('strikeThrough'), c: () => taWrap('<s>', '</s>', 'текст') },
            '|',
            { i: 'ph-list-bullets', t: 'Список', v: () => cmd('insertUnorderedList'), c: () => taLinePrefix('* ') },
            { i: 'ph-list-numbers', t: 'Нумерованный список', v: () => cmd('insertOrderedList'), c: () => taLinePrefix('# ') },
            { i: 'ph-quotes', t: 'Цитата', v: () => cmd('formatBlock', 'BLOCKQUOTE'), c: () => taWrap('<blockquote>', '</blockquote>', 'цитата') },
            '|',
            { i: 'ph-book-open-text', l: 'Статья', t: 'Ссылка на статью вики', a: actArticleLink },
            { i: 'ph-globe', l: 'Сайт', t: 'Ссылка на сайт', a: actExtLink },
            { i: 'ph-image', l: 'Картинка', t: 'Картинка с подписью', a: actImage },
            { i: 'ph-images', l: 'Галерея', t: 'Несколько картинок', a: actGallery },
            { i: 'ph-table', l: 'Таблица', t: 'Таблица', a: actTable },
            { i: 'ph-note', l: 'Сноска', t: 'Сноска (примечание внизу)', a: actRef },
            { i: 'ph-chart-pie-slice', l: 'Парламент', t: 'Схема парламента из генератора', a: actParl },
            { i: 'ph-flow-arrow', l: 'Схема', t: 'Схема из редактора схем', a: actDiagram },
            { i: 'ph-youtube-logo', l: 'Видео', t: 'Видео YouTube', a: actYoutube },
            '|',
            { i: 'ph-text-t-slash', t: 'Убрать оформление', v: () => cmd('removeFormat') }
        ];
        async function actArticleLink() {
            const sel = selText();
            const titles = Object.values(S.arts).map(a => a.title).sort((a, b) => a.localeCompare(b, 'ru'));
            const r = await dialog('Ссылка на статью', [
                { id: 't', label: 'Статья (название)', value: sel && findArt(sel) ? S.arts[findArt(sel)].title : '', list: titles, hint: 'Можно указать статью, которой ещё нет, — ссылка будет красной' },
                { id: 'x', label: 'Текст ссылки (необязательно)', value: sel }
            ], 'Вставить');
            if (!r || !r.t) return;
            const t = r.t.replace(/[\[\]|]/g, '');
            const x = r.x.replace(/[\[\]|]/g, '');
            put(x && x !== t ? `[[${t}|${x}]]` : `[[${t}]]`);
        }
        async function actExtLink() {
            const sel = selText();
            const r = await dialog('Ссылка на сайт', [
                { id: 'u', label: 'Адрес', value: 'https://', type: 'url' },
                { id: 'x', label: 'Текст ссылки', value: sel }
            ], 'Вставить');
            if (!r || !/^https?:\/\/\S+\.\S+$/i.test(r.u)) { if (r) toast('Адрес должен начинаться с https://', true); return; }
            // Ссылка ведёт прямо на картинку и текста нет — вставляем картинку, а не ссылку
            if (!r.x && /^https:/i.test(r.u) && isImageLink({ href: r.u })) { put(`[[Файл:${r.u.replace(/[|\]]/g, encodeURIComponent)}|мини|справа]]`, true); return; }
            if (mode === 'code') taWrap(`[${r.u} `, ']', r.x || 'текст');
            else if (range && !range.collapsed) cmd('createLink', r.u);
            else insHtml(`<a href="${esc(r.u)}">${esc(r.x || r.u)}</a>`);
        }
        async function actImage() {
            const r = await dialog('Картинка', [
                { id: 'u', label: 'Ссылка на картинку', value: 'https://', type: 'url', hint: 'Загрузка картинок с компьютера появится в следующем обновлении — пока вставьте ссылку' },
                { id: 'c', label: 'Подпись', value: '' },
                { id: 'p', label: 'Расположение', type: 'select', value: 'right', options: [['right', 'Миниатюра справа'], ['left', 'Миниатюра слева'], ['center', 'По центру'], ['plain', 'Без рамки']] },
                { id: 'w', label: 'Ширина, пикселей (необязательно)', value: '', type: 'number' }
            ], 'Вставить');
            if (!r) return;
            if (!IMG_RE.test(r.u)) { toast('Нужна ссылка на картинку, начинающаяся с https://', true); return; }
            const parts = [r.u];
            if (r.p === 'right' || r.p === 'left') parts.push('мини', r.p === 'right' ? 'справа' : 'слева');
            if (r.p === 'center') parts.push('мини', 'центр');
            if (/^\d{2,4}$/.test(r.w)) parts.push(r.w + 'px');
            if (r.c) parts.push(r.c.replace(/[\[\]|]/g, ''));
            put(`[[Файл:${parts.join('|')}]]`, true);
        }
        async function actGallery() {
            const r = await dialog('Галерея', [{ id: 'g', label: 'Картинки: по одной на строке, «ссылка|подпись»', type: 'textarea', rows: 6, placeholder: 'https://…/1.jpg|Площадь\nhttps://…/2.jpg|Набережная' }], 'Вставить');
            if (!r || !r.g) return;
            put('<gallery>\n' + r.g + '\n</gallery>', true);
        }
        async function actTable() {
            const r = await dialog('Таблица', [
                { id: 'r', label: 'Строк (без заголовка)', value: '3', type: 'number' },
                { id: 'c', label: 'Столбцов', value: '3', type: 'number' }
            ], 'Вставить');
            if (!r) return;
            const rows = Math.min(30, Math.max(1, +r.r || 3)), cols = Math.min(10, Math.max(1, +r.c || 3));
            const lines = ['{|', '! ' + Array.from({ length: cols }, (_, i) => 'Столбец ' + (i + 1)).join(' !! ')];
            for (let i = 0; i < rows; i++) lines.push('|-', '| ' + Array.from({ length: cols }, () => '…').join(' || '));
            lines.push('|}');
            put(lines.join('\n'), true);
        }
        async function actRef() {
            const r = await dialog('Сноска', [{ id: 't', label: 'Текст сноски (источник, пояснение)', type: 'textarea', rows: 3 }], 'Вставить');
            if (!r || !r.t) return;
            if (mode === 'code') taWrap('<ref>' + r.t + '</ref>', '', '');
            else insHtml(`<sup class="wk-ref">${esc(r.t)}</sup>&#8203;`);
        }
        async function actParl() {
            const r = await dialog('Схема парламента', [{ id: 'n', label: 'Номер схемы или ссылка на неё', hint: 'Сохраните схему в генераторе парламента — там будет номер и ссылка' }], 'Вставить');
            if (!r || !r.n) return;
            const m = r.n.match(/(?:scheme|embed)=(\d+)/) || r.n.match(/^#?(\d{1,12})$/);
            if (!m) { toast('Нужен номер схемы или ссылка вида …/parlament?scheme=12', true); return; }
            put(`[[parl:${m[1]}]]`);
        }
        async function actDiagram() {
            let mine = [];
            if (Auth.me) try { mine = await Auth.rpc('diagram_mine', { p_token: Auth.token }); } catch (e) { console.error(e); }
            const r = await dialog('Схема', [
                ...(mine.length ? [{ id: 'm', label: 'Моя схема', type: 'select', value: '', options: [['', 'Выберите…'], ...mine.map(d => [d.id, d.title + (d.is_public ? '' : ' (закрыта)')])] }] : []),
                { id: 'n', label: mine.length ? 'Или номер схемы, или ссылка на неё' : 'Номер схемы или ссылка на неё', hint: 'Схемы рисуются на странице /diagram/. Номер и ссылка есть в окне «Поделиться» и в галерее' },
                { id: 'c', label: 'Подпись (необязательно)' }
            ], 'Вставить');
            if (!r || !(r.n || r.m)) return;
            const m = r.n ? r.n.match(/[?&](?:d|embed)=(\d{1,12})/) || r.n.match(/^#?(\d{1,12})$/) : [0, r.m];
            if (!m) { toast('Нужен номер схемы или ссылка вида …/diagram/?d=12', true); return; }
            const own = mine.find(d => String(d.id) === String(m[1]));
            try {
                if (own && !own.is_public) {
                    if (!confirm(`Схема «${own.title}» закрыта, читатели её не увидят. Открыть её всем? Она появится и в общей галерее.`)) return;
                    await Auth.rpc('diagram_publish', { p_token: Auth.token, p_id: own.id, p_public: true });
                } else if (!own) {
                    const h = await Auth.rpc('diagram_head', { p_token: '', p_id: +m[1] });
                    if (!h) { toast('Схемы с таким номером нет, или автор её не открыл', true); return; }
                }
            } catch (e) { toast(e.message, true); return; }
            put(`[[diagram:${m[1]}${r.c ? '|' + r.c.replace(/[\[\]|]/g, '') : ''}]]`);
        }
        async function actYoutube() {
            const r = await dialog('Видео YouTube', [{ id: 'u', label: 'Ссылка на видео' }], 'Вставить');
            if (!r || !r.u) return;
            const m = r.u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{6,20})/) || r.u.match(/^([\w-]{11})$/);
            if (!m) { toast('Не получилось найти видео по ссылке', true); return; }
            put(`[[youtube:${m[1]}]]`);
        }

        function renderToolbar() {
            tb.innerHTML = TOOLS.map((t, i) => {
                if (t === '|') return '<span class="sep" aria-hidden="true"></span>';
                if (mode === 'code' && !t.c && !t.a) return '';
                return `<button type="button" data-i="${i}" title="${esc(t.t)}" aria-label="${esc(t.t)}">${t.i ? `<i class="ph ${t.i}"></i>` : ''}${t.h || (t.l ? esc(t.l) : '')}</button>`;
            }).join('');
        }
        tb.addEventListener('mousedown', e => { if (e.target.closest('button') && mode === 'visual') { saveSel(); e.preventDefault(); } });
        tb.addEventListener('click', e => {
            const b = e.target.closest('button[data-i]');
            if (!b) return;
            const t = TOOLS[+b.dataset.i];
            if (t.a) t.a();
            else if (mode === 'code') t.c();
            else t.v();
        });
        function sync() {
            vis.hidden = mode !== 'visual';
            code.hidden = mode !== 'code';
            prevBtn.hidden = mode !== 'code';
            prev.hidden = true;
            prevBtn.textContent = 'Предпросмотр';
            host.querySelectorAll('[data-m]').forEach(b => { b.classList.toggle('on', b.dataset.m === mode); b.setAttribute('aria-selected', String(b.dataset.m === mode)); });
            renderToolbar();
        }
        function setMode(m) {
            if (m === mode) return;
            if (m === 'code') code.value = M.htmlToWiki(vis.innerHTML);
            else vis.innerHTML = M.wikiToHtml(code.value);
            mode = m;
            ls.set('wiki_ed_mode', m);
            sync();
        }
        host.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
        prevBtn.addEventListener('click', () => {
            if (!prev.hidden) { prev.hidden = true; prevBtn.textContent = 'Предпросмотр'; return; }
            prev.innerHTML = M.wikiToHtml(code.value);
            enhance(prev, { toc: true });
            prev.hidden = false;
            prevBtn.textContent = 'Скрыть предпросмотр';
        });
        vis.addEventListener('input', changed);
        code.addEventListener('input', changed);
        vis.addEventListener('paste', e => {
            e.preventDefault();
            const h = e.clipboardData.getData('text/html');
            const plain = e.clipboardData.getData('text/plain').trim();
            // Вставили ссылку на картинку — сразу показываем саму картинку (миниатюра справа, как в Википедии)
            if (/^https:\/\/\S+$/i.test(plain) && isImageLink({ href: plain })) {
                document.execCommand('insertHTML', false, M.wikiToHtml(`[[Файл:${plain.replace(/[|\]]/g, encodeURIComponent)}|мини|справа]]`));
                changed();
                return;
            }
            if (h) document.execCommand('insertHTML', false, M.sanitize(h));
            else document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
            changed();
        });
        code.addEventListener('keydown', e => {
            if (e.key === 'Tab') { e.preventDefault(); code.setRangeText('\t', code.selectionStart, code.selectionEnd, 'end'); }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); taWrap("'''", "'''", 'жирный текст'); }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'i') { e.preventDefault(); taWrap("''", "''", 'курсив'); }
        });
        document.execCommand('defaultParagraphSeparator', false, 'p');
        sync();

        return {
            getHtml: () => (mode === 'code' ? M.wikiToHtml(code.value) : M.sanitize(vis.innerHTML)).trim(),
            focus() { (mode === 'code' ? code : vis).focus(); },
            focusSection(i) {
                if (mode === 'visual') {
                    const h = vis.querySelectorAll('h2, h3')[i];
                    if (h) { h.scrollIntoView({ block: 'start' }); const r = document.createRange(); r.selectNodeContents(h); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); vis.focus(); }
                } else {
                    const lines = code.value.split('\n');
                    let n = -1, pos = 0;
                    for (let k = 0; k < lines.length; k++) {
                        if (/^={2,3}[^=].*={2,3}\s*$/.test(lines[k].trim())) n++;
                        if (n === i) {
                            code.focus();
                            code.setSelectionRange(pos, pos);
                            code.scrollTop = Math.max(0, k * 21.7 - 20);
                            break;
                        }
                        pos += lines[k].length + 1;
                    }
                }
            }
        };
    }

    // ===================== Страницы =====================
    function viewMain() {
        setTitle('Заглавная страница');
        seo({ path: '/wiki/', desc: `Вики-энциклопедия hoichikov4.org: статьи о государствах, городах, истории, партиях и законах. Разделы: ${children(null).map(s => s.title).slice(0, 8).join(', ') || 'пока нет'}.` });
        const arts = shownArts();
        const n = arts.filter(a => !isWp(a.id)).length + wpCountIn('*');
        const tops = children(null);
        const d = new Date();
        const seed = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
        // Статья дня — из своих статей с текстом (у перенесённых из Википедии текст не загружен), без перенаправлений
        let ids = realArts().filter(a => !isWp(a.id) && textLen(a) > 200).map(a => a.id).sort();
        if (!ids.length) ids = realArts().filter(a => !isWp(a.id)).map(a => a.id).sort();
        const feat = ids.length ? S.arts[ids[seed % ids.length]] : null;
        const fresh = arts.filter(a => !isRedir(a)).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).slice(0, 10);
        page.innerHTML = `
<div class="wx-welcome">
  <h1>Добро пожаловать в Вики hoichikov4.org</h1>
  <div class="wx-muted">Энциклопедия, которую пишут участники сайта. Сейчас в ней ${n} ${plural(n, 'статья', 'статьи', 'статей')} в ${Object.keys(S.secs).length} ${plural(Object.keys(S.secs).length, 'разделе', 'разделах', 'разделах')}.</div>
</div>
${pinnedBlock(pinnedOf(arts), 'Закреплённые статьи')}
<div class="wx-mp">
  <div>
    <section class="wx-panel"><h2>Статья дня</h2><div id="wxFeat" class="wx-feat wx-body"></div></section>
    <section class="wx-panel"><h2>Новые статьи</h2><div><ul>${fresh.map(a => `<li><a href="${esc(artUrl(a.id))}">${esc(a.title)}</a> <span class="wx-muted wx-small">· ${a.created_at ? fmtDate(a.created_at) : ''}</span></li>`).join('') || '<li class="wx-muted">Пока нет</li>'}</ul></div></section>
  </div>
  <div>
    <section class="wx-panel"><h2>Разделы</h2><div><ul>${tops.map(s => {
            const kids = children(s.id);
            return `<li><b><a href="${esc(secUrl(s.id))}">${esc(s.title)}</a></b> <span class="wx-muted wx-small">(${isMedia(s.id) ? secCountText(s.id) : secCount(s.id)})</span>${kids.length ? '<br><span class="wx-small">' + kids.map(k => `<a href="${esc(secUrl(k.id))}">${esc(k.title)}</a>`).join(' · ') + '</span>' : ''}</li>`;
        }).join('') || '<li class="wx-muted">Разделов пока нет</li>'}</ul>
      <p class="wx-small" style="margin:8px 0 0"><a href="${link({ p: 'sections' })}">Все разделы →</a></p></div></section>
    <section class="wx-panel"><h2>Свежие правки</h2><div id="wxRecentMini" class="wx-small wx-muted">Загрузка…</div></section>
    <section class="wx-panel"><h2>Участвуйте</h2><div class="wx-small">
      ${canCreateSomewhere() ? `<a class="wx-btn wx-pri wx-sm" href="${link({ action: 'create' })}">Создать статью</a>` : `<a class="wx-btn wx-sm" href="${link({ action: 'create' })}">Предложить статью</a>`}
      <p style="margin:8px 0 0">Править статьи могут администраторы, редакторы и участники, которым выдали право на раздел или статью. Остальные могут предложить правку — её проверят. <a href="${link({ p: 'help' })}">Как править</a></p>
    </div></section>
  </div>
</div>`;
        if (feat) {
            const box = $('wxFeat');
            const tmp = document.createElement('div');
            tmp.innerHTML = M.sanitize(feat.content);
            const img = (() => {
                const ib = feat.infobox || {};
                const tpl = ib.template && S.tpls[ib.template];
                if (tpl) for (const f of tpl.fields) if (f.t === 'image' && IMG_RE.test((ib.values || {})[f.k] || '')) return ib.values[f.k];
                const i = tmp.querySelector('img');
                return i ? i.getAttribute('src') : null;
            })();
            const firstP = [...tmp.querySelectorAll('p')].find(p => p.textContent.trim().length > 20);
            const text = (firstP ? firstP.textContent : tmp.textContent).replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (m, a, b) => b || a).trim();
            box.innerHTML = (img ? `<img src="${esc(img)}" alt="">` : '') +
                `<h3 style="margin:0 0 4px;font:400 21px var(--serif)"><a href="${esc(artUrl(feat.id))}">${esc(feat.title)}</a></h3>` +
                `<p>${esc(text.length > 600 ? text.slice(0, 600).replace(/\s+\S*$/, '') + '…' : text)}</p><p class="wx-small"><a href="${esc(artUrl(feat.id))}">Читать далее →</a></p>`;
        } else $('wxFeat').innerHTML = '<p class="wx-muted">Статей пока нет.</p>';
        bindUnpin(viewMain);
        Auth.rpc('wiki_recent', { p_limit: 8 }).then(rows => {
            const el = $('wxRecentMini');
            if (!el) return;
            el.classList.remove('wx-muted');
            el.innerHTML = rows.length ? '<ul>' + rows.map(r => `<li><a href="${esc(artUrl(r.article_id))}">${esc(r.title)}</a> <span class="wx-muted">· ${esc(r.edited_by || '—')} · ${fmtDT(r.created_at)}</span></li>`).join('') + `</ul><p style="margin:6px 0 0"><a href="${link({ p: 'recent' })}">Все правки →</a></p>` : 'Правок пока нет';
        }).catch(() => { const el = $('wxRecentMini'); if (el) el.textContent = 'Не удалось загрузить'; });
    }

    function viewArticle(id) {
        let art = S.arts[id];
        if (!art) {
            const f = findArt(id);
            if (f) { history.replaceState(null, '', artUrl(f)); id = f; art = S.arts[f]; }
            else {
                // Статью могли создать после открытия вики — перечитываем список один раз
                S.reloaded = S.reloaded || {};
                if (S.reloaded[id]) return viewMissing(id);
                S.reloaded[id] = true;
                page.innerHTML = '<p class="wx-muted">Загрузка…</p>';
                const want = location.href;
                // Статья из Википедии: берём только её
                if (isWp(id)) return ensureWp([id]).then(() => { if (location.href === want) S.arts[id] ? viewArticle(id) : viewMissing(id); }).catch(() => viewMissing(id));
                return load().then(() => { if (location.href === want) viewArticle(id); }).catch(() => viewMissing(id));
            }
        }
        if (art.content === undefined) {
            page.innerHTML = '<p class="wx-muted">Загрузка…</p>';
            const want = location.href;
            ensureContent(id).then(() => { if (location.href === want) viewArticle(id); })
                .catch(e => { page.innerHTML = `<div class="wx-note err">${esc(e.message)}</div>`; });
            return;
        }
        // Перенаправление: «#ПЕРЕНАПРАВЛЕНИЕ [[Статья]]» в начале текста
        const qs = qp();
        const rd = redirOf(art);
        if (rd && qs.get('redirect') !== 'no') {
            const to = findArt(rd.target);
            if (to && to !== id && !qs.get('rdfrom')) {
                history.replaceState(null, '', link({ a: to, rdfrom: id }) + (rd.frag ? '#' + encodeURIComponent(rd.frag) : location.hash));
                return viewArticle(to);
            }
        }
        const from = qs.get('rdfrom');
        const fromArt = from && S.arts[from];
        setTitle(art.title, id);
        const lvl = artLevel(id);
        page.innerHTML = artTabs(id, 'read') +
            `<h1 class="wx-h1 wx-nt">${esc(art.title)}</h1><div class="wx-from">${isWp(id) ? 'Материал из Википедии — свободной энциклопедии' : 'Материал из Вики hoichikov4.org'}${art.pinned_at ? ' · <span class="wx-pin-mark"><i class="ph ph-push-pin"></i> закреплена</span>' : ''}${isWp(id) ? '' : '<button type="button" class="wx-share" id="wxShare"><i class="ph ph-share-network"></i> Поделиться</button>'}</div>` +
            (fromArt ? `<div class="wx-redirfrom">(Перенаправлено с «<a href="${esc(link({ a: from, redirect: 'no' }))}">${esc(fromArt.title)}</a>»)</div>` : '') +
            (rd ? `<div class="wx-note"><i class="ph ph-arrow-bend-down-right"></i> Это страница-перенаправление на «<a href="${esc(artUrl(findArt(rd.target) || M.slug(rd.target)))}">${esc(rd.target)}</a>».${findArt(rd.target) ? '' : ' Такой статьи пока нет.'}</div>` : '') +
            (isOwner() ? `<div class="wx-row" style="margin:6px 0 12px"><button type="button" class="wx-btn wx-sm" id="wxPin"><i class="ph ph-push-pin${art.pinned_at ? '-slash' : ''}"></i> ${art.pinned_at ? 'Открепить' : 'Закрепить'}</button></div>` : '') +
            (art.protected ? '<div class="wx-note warn"><i class="ph ph-lock-simple"></i> Статья защищена: править её могут только администраторы. Остальные могут предложить правку.</div>' : '') +
            '<div class="wx-body" id="wxBody"></div>' + catlinks(art.sections) + moreBlock(id) +
            (art.updated_at ? `<div class="wx-lastmod">Последняя правка: ${fmtDT(art.updated_at)}${art.updated_by ? ' · ' + userLink(art.updated_by) : ''}</div>` : '');
        const body = $('wxBody');
        const content = document.createElement('div');
        content.innerHTML = M.sanitize(art.content);
        body.append(...content.childNodes);
        const tagBar = takeTags(body);
        if (tagBar) body.parentNode.querySelector('.wx-catlinks').insertAdjacentHTML('afterend', tagBar);
        enhance(body, { toc: true, editBase: link({ a: id, action: 'edit' }) });
        wikiLinks(body);
        const ib = renderInfobox(art.infobox, art.title);
        if (ib) body.prepend(ib);
        if ($('wxShare')) $('wxShare').onclick = () => shareArticle(id);
        const pinBtn = $('wxPin');
        if (pinBtn) pinBtn.onclick = () => setPin(id, !art.pinned_at, () => viewArticle(id));
        if (!can(lvl)) body.querySelectorAll('.wx-editsec').forEach(e => { e.title = 'Предложить правку этого раздела'; });
        if (location.hash) { const t = findAnchor(location.hash); if (t) t.scrollIntoView(); }
        bindPreviews(body);
        if (!rd) countView(id);
        const intro = plainIntro(art.content);
        const secNames = art.sections.filter(x => S.secs[x]).map(x => S.secs[x].title);
        const desc = intro || `${art.title} — статья Вики hoichikov4.org${secNames.length ? ' (' + secNames.join(', ') + ')' : ''}.`;
        const image = artImage(art);
        seo({ path: pageUrl(id), desc, type: 'article', image, noindex: isWp(id) });
        jsonLd({
            '@context': 'https://schema.org', '@type': 'Article', headline: art.title.slice(0, 110), description: desc.slice(0, 300),
            mainEntityOfPage: SITE + pageUrl(id), inLanguage: 'ru',
            datePublished: art.created_at || undefined, dateModified: art.updated_at || art.created_at || undefined,
            image: image || undefined, articleSection: secNames.length ? secNames : undefined,
            publisher: { '@type': 'Organization', name: 'hoichikov4.org', url: SITE + '/' }
        });
    }
    // «Поделиться»: на телефоне системное окно, на компьютере ссылка копируется
    async function shareArticle(id) {
        const url = SITE + (built(S.arts[id]) ? pageUrl(id) : artUrl(id));
        if (navigator.share && matchMedia('(pointer: coarse)').matches) {
            try { await navigator.share({ title: S.arts[id].title, url }); return; }
            catch (e) { if (e && e.name === 'AbortError') return; }
        }
        try { await navigator.clipboard.writeText(url); toast('Ссылка на статью скопирована'); }
        catch (e) { prompt('Ссылка на статью:', url); }
    }
    // «Ещё в разделе»: другие статьи самого узкого раздела, чтобы читатель не упирался в конец страницы
    function moreBlock(id) {
        const secs = (S.arts[id].sections || []).filter(x => S.secs[x] && !isMedia(x));
        let best = null;
        secs.forEach(x => {
            const list = shownArts().filter(a => a.id !== id && !isWp(a.id) && !isRedir(a) && (a.sections || []).includes(x));
            if (list.length && (!best || list.length < best.list.length)) best = { x, list };
        });
        if (!best) return '';
        // Начинаем с соседних по алфавиту: у каждой статьи свой набор
        const all = best.list.concat(S.arts[id]).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        const at = all.findIndex(a => a.id === id);
        const pick = all.slice(at + 1).concat(all.slice(0, at)).slice(0, 6);
        return `<nav class="wx-more" aria-label="Ещё в разделе"><h2>Ещё в разделе «<a href="${esc(secUrl(best.x))}">${esc(S.secs[best.x].title)}</a>»</h2><ul>${pick.map(a => `<li><a href="${esc(artUrl(a.id))}">${esc(a.title)}</a></li>`).join('')}</ul></nav>`;
    }
    // Картинка статьи: из карточки или первая в тексте
    function artImage(art) {
        const ib = art.infobox || {};
        const tpl = ib.template && S.tpls[ib.template];
        if (tpl) for (const f of tpl.fields) if (f.t === 'image' && IMG_RE.test((ib.values || {})[f.k] || '')) return ib.values[f.k];
        const m = String(art.content || '').match(/<img[^>]+src="(https:\/\/[^"]+)"/i);
        return m ? m[1] : null;
    }
    function jsonLd(obj) {
        let el = document.getElementById('wxLd');
        if (!obj) { if (el) el.remove(); return; }
        if (!el) { el = document.createElement('script'); el.type = 'application/ld+json'; el.id = 'wxLd'; document.head.append(el); }
        el.textContent = JSON.stringify(obj);
    }

    function viewWpHidden(id) {
        setTitle('Статья недоступна');
        seo({ noindex: true });
        page.innerHTML = `<h1 class="wx-h1 wx-nt">Статья недоступна</h1><div class="wx-from">Материал из Вики hoichikov4.org</div>
<div class="wx-note">Копии статей из Википедии сейчас скрыты. Эту статью можно прочитать в самой Википедии.</div>
<div class="wx-row">
  <a class="wx-btn wx-pri" href="${esc(wpOrigUrl(id))}" rel="noopener">Открыть в Википедии</a>
  <a class="wx-btn" href="/wiki/">Главная вики</a>
</div>`;
    }
    function viewMissing(id) {
        setTitle('Нет статьи');
        seo({ noindex: true });
        const title = qp().get('title') || id;
        page.innerHTML = `<h1 class="wx-h1 wx-nt">${esc(title)}</h1><div class="wx-from">Материал из Вики hoichikov4.org</div>
<div class="wx-note">В вики пока нет статьи с таким названием.</div>
<div class="wx-row">
  <a class="wx-btn wx-pri" href="${esc(link({ action: 'create', title, id: ID_RE.test(id) ? id : '' }))}">${canCreateSomewhere() ? 'Создать статью' : 'Предложить статью'}</a>
  <a class="wx-btn" href="${esc(link({ p: 'search', q: title }))}">Искать «${esc(title)}»</a>
</div>`;
    }

    // ---------- Медиа: видео YouTube, Rutube, VK или файл ----------
    const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'ссылка'; } };
    function videoOf(url) {
        const u = String(url || '');
        let m;
        if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/)))
            return { name: 'YouTube', thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1` };
        if ((m = u.match(/rutube\.ru\/(?:video|play\/embed|shorts)\/([0-9a-f]{32})/i))) return { name: 'Rutube', embed: `https://rutube.ru/play/embed/${m[1]}` };
        if (/^https:\/\/(?:vk\.com|vkvideo\.ru)\/video_ext\.php\?/i.test(u)) return { name: 'VK Видео', embed: u };
        if ((m = u.match(/^https:\/\/(?:[\w-]+\.)?(?:vk\.com|vkvideo\.ru)\/.*?(?:video|clip)(-?\d+)_(\d+)/i)))
            return { name: 'VK Видео', embed: `https://vk.com/video_ext.php?oid=${m[1]}&id=${m[2]}&hd=2&autoplay=1` };
        if (/^https:\/\/[^\s?#]+\.(?:mp4|webm|m4v|mov)(?:[?#]|$)/i.test(u)) return { name: 'файл', file: true };
        return { name: hostOf(u) };
    }
    function mediaPlayer(m) {
        const v = videoOf(m.url);
        if (v.file) {
            const el = document.createElement('video');
            el.className = 'wx-mplayer';
            el.controls = true;
            el.preload = 'metadata';
            el.playsInline = true;
            el.src = m.url;
            return el;
        }
        if (!v.embed) {
            const a = document.createElement('a');
            a.className = 'wx-mplayer wx-mthumb';
            a.href = m.url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.innerHTML = `<span class="wx-mname"><i class="ph ph-arrow-square-out"></i> Открыть на ${esc(v.name)}</span>`;
            return a;
        }
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'wx-mplayer wx-mthumb';
        b.setAttribute('aria-label', 'Смотреть: ' + m.title);
        if (v.thumb) b.style.backgroundImage = `url("${v.thumb}")`;
        b.innerHTML = '<span class="wx-mplay" aria-hidden="true"></span>' + (v.thumb ? '' : `<span class="wx-mname">${esc(v.name)}</span>`);
        b.onclick = () => {
            const fr = document.createElement('iframe');
            fr.className = 'wx-mplayer';
            fr.src = v.embed;
            fr.title = m.title;
            fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write';
            fr.allowFullscreen = true;
            b.replaceWith(fr);
        };
        return b;
    }
    function mediaCard(m, opts = {}) {
        const card = document.createElement('div');
        card.className = 'wx-mcard';
        if (m.id) card.id = 'm' + m.id;
        card.append(mediaPlayer(m));
        const body = document.createElement('div');
        body.className = 'wx-mbody';
        body.innerHTML = `<b>${m.id ? `<a href="#m${m.id}">${esc(m.title)}</a>` : esc(m.title)}</b>`;
        if (m.description) {
            const d = document.createElement('div');
            d.className = 'wx-mdesc';
            d.innerHTML = M.wikiToHtml(m.description);
            enhance(d);
            body.append(d);
        }
        const meta = document.createElement('div');
        meta.className = 'wx-mmeta';
        meta.innerHTML = `<a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(videoOf(m.url).name)} ↗</a>`;
        (opts.actions || []).forEach(([label, fn, cls]) => {
            const x = document.createElement('button');
            x.type = 'button';
            x.className = 'wx-linkbtn' + (cls ? ' ' + cls : '');
            x.textContent = label;
            x.onclick = fn;
            meta.append(' · ', x);
        });
        body.append(meta);
        card.append(body);
        return card;
    }
    const VIDEO_HINT = 'YouTube, Rutube, VK Видео или прямая ссылка на файл .mp4';
    // Добавить или изменить видео (нужно право править раздел)
    async function mediaDialog(secId, m) {
        const fields = [
            { id: 't', label: 'Название *', value: m ? m.title : '', placeholder: 'Например: Серия 1. Данорисия' },
            { id: 'u', label: 'Ссылка на видео *', type: 'url', value: m ? m.url : '', placeholder: 'https://youtu.be/…', hint: VIDEO_HINT },
            { id: 'd', label: 'Описание (можно разметку вики)', type: 'textarea', rows: 3, value: m ? m.description : '' }
        ];
        if (m) {
            const opts = Object.values(S.secs).filter(x => x.kind === 'media' && can(secLevel([x.id])))
                .map(x => [x.id, chain(x.id).reverse().map(c => c.title).join(' › ')]).sort((a, b) => a[1].localeCompare(b[1], 'ru'));
            fields.push({ id: 's', label: 'Раздел', type: 'select', value: m.section_id, options: opts });
            fields.push({ id: 'o', label: 'Место в списке', value: String(m.sort), hint: 'Видео идут по возрастанию; можно дробное: 1.5' });
        }
        for (;;) {
            const r = await dialog(m ? 'Изменить видео' : 'Добавить видео', fields, m ? 'Сохранить' : 'Добавить');
            if (!r) return;
            try {
                await Auth.rpc('wiki_media_save', {
                    p_token: Auth.token, p_id: m ? m.id : null, p_section: m ? (r.s || m.section_id) : secId, p_title: r.t, p_url: r.u, p_description: r.d,
                    p_sort: m && r.o !== '' ? (parseFloat(r.o.replace(',', '.').replace(/\s/g, '')) || 0) : null
                });
                await load();
                toast(m ? 'Сохранено' : 'Видео добавлено');
                viewSection(secId);
                return;
            } catch (e) { toast(e.message, true); fields.forEach(f => { f.value = r[f.id]; }); }
        }
    }
    // Предложить видео: в раздел (secId) или в свой предложенный медиа-раздел (pend)
    async function mediaSuggestDialog(secId, pend, after) {
        if (!me) { Auth.openLogin('login'); return; }
        const fields = [
            { id: 't', label: 'Название *', placeholder: 'Например: Серия 1. Данорисия' },
            { id: 'u', label: 'Ссылка на видео *', type: 'url', placeholder: 'https://youtu.be/…', hint: VIDEO_HINT },
            { id: 'd', label: 'Описание (можно разметку вики)', type: 'textarea', rows: 3 },
            { id: 'c', label: 'Комментарий для проверяющего' }
        ];
        for (;;) {
            const r = await dialog(pend ? `Видео в разделе «${pend.title}»` : 'Предложить видео', fields, 'Отправить на проверку');
            if (!r) return;
            try {
                await Auth.rpc('wiki_media_suggest', { p_token: Auth.token, p_section: secId, p_parent_sugg: pend ? pend.id : null, p_title: r.t, p_url: r.u, p_description: r.d, p_comment: r.c });
                toast('Отправлено на проверку — вам придёт уведомление');
                if (after) after();
                return;
            } catch (e) { toast(e.message, true); fields.forEach(f => { f.value = r[f.id]; }); }
        }
    }

    function viewSection(id) {
        const s = S.secs[id];
        if (!s) {
            setTitle('Нет раздела');
            seo({ noindex: true });
            page.innerHTML = `<h1 class="wx-h1">Раздел не найден</h1><p>Раздела «${esc(id)}» нет. <a href="${link({ p: 'sections' })}">Все разделы</a></p>`;
            return;
        }
        // Список статей из Википедии в этом разделе грузим только сейчас, при открытии раздела
        if (wpCountIn(id) > 0 && !S.wpSecLoaded.has(id)) {
            setTitle('Раздел: ' + s.title);
            page.innerHTML = `<h1 class="wx-h1">Раздел: ${esc(s.title)}</h1><p class="wx-muted">Загрузка статей…</p>`;
            const want = location.href;
            S.wpSecTry = S.wpSecTry || {};
            if ((S.wpSecTry[id] = (S.wpSecTry[id] || 0) + 1) > 2) S.wpSecLoaded.add(id);
            ensureWpSecs([id]).then(() => { if (location.href === want) viewSection(id); })
                .catch(e => { S.wpSecLoaded.add(id); if (location.href === want) { toast(e.message, true); viewSection(id); } });
            return;
        }
        setTitle('Раздел: ' + s.title);
        const media = isMedia(id);
        {
            const d = s.description ? plainIntro(M.wikiToHtml(s.description)) : '';
            seo({ path: secPageUrl(id), desc: d || `Раздел «${s.title}» Вики hoichikov4.org: ${secCountText(id)}${children(id).length ? ', подразделы: ' + children(id).map(k => k.title).join(', ') : ''}.` });
        }
        const lvl = secLevel([id]);
        const parentLvl = secLevel(s.parent_id ? [s.parent_id] : []);
        const crumbs = chain(id).reverse();
        const kids = children(id);
        const arts = artsIn(id).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        const vids = mediaIn(id).slice().sort((a, b) => (a.sort - b.sort) || String(a.created_at).localeCompare(String(b.created_at)));
        const groups = {};
        arts.forEach(a => { const L = (a.title[0] || '#').toUpperCase(); (groups[L] = groups[L] || []).push(a); });
        const artList = arts.length ? `<div class="wx-alpha">${Object.keys(groups).sort((a, b) => a.localeCompare(b, 'ru')).map(L =>
            `<div><h4>${esc(L)}</h4><ul>${groups[L].map(a => `<li><a href="${esc(artUrl(a.id))}">${esc(a.title)}</a></li>`).join('')}</ul></div>`).join('')}</div>` : '';
        const addBtn = media
            ? (can(lvl) ? '<button type="button" class="wx-btn wx-pri" id="wxMediaAdd"><i class="ph ph-plus"></i> Видео</button>' : '<button type="button" class="wx-btn" id="wxMediaAdd">Предложить видео</button>')
            : (can(lvl) ? `<a class="wx-btn wx-pri" href="${esc(link({ action: 'create', s: id }))}"><i class="ph ph-plus"></i> Статья</a>` : `<a class="wx-btn" href="${esc(link({ action: 'create', s: id }))}">Предложить статью</a>`);
        page.innerHTML = tabs([['Раздел', secUrl(id), true]], [
            ['Читать', secUrl(id), true],
            canManage(lvl) ? ['Изменить', link({ s: id, action: 'edit' }), false] : null,
            canManage(lvl) ? ['Права', link({ s: id, action: 'rights' }), false] : null
        ]) +
            `<div class="wx-crumbs"><a href="/wiki/">Вики</a> › <a href="${link({ p: 'sections' })}">Разделы</a>${crumbs.slice(0, -1).map(c => ` › <a href="${esc(secUrl(c.id))}">${esc(c.title)}</a>`).join('')}</div>` +
            `<h1 class="wx-h1">${media ? 'Медиа' : 'Раздел'}: ${esc(s.title)}</h1>` +
            '<div class="wx-body" id="wxSecDesc" style="margin-top:10px"></div>' +
            `<div class="wx-row">
              ${addBtn}
              ${canManage(lvl) ? `<a class="wx-btn" href="${esc(link({ s: id, action: 'newsub' }))}"><i class="ph ph-plus"></i> Подраздел</a>` : `<a class="wx-btn" href="${esc(link({ s: id, action: 'newsub' }))}">Предложить подраздел</a>`}
              ${canManage(parentLvl) ? '<button type="button" class="wx-btn wx-danger" id="wxSecDel"><i class="ph ph-trash"></i> Удалить раздел</button>' : ''}
            </div>` +
            pinnedBlock(pinnedOf(arts), 'Закреплённые') +
            (kids.length ? `<h2 class="wx-sec-h" style="margin-top:18px">Подразделы (${kids.length})</h2><div class="wx-subs">${kids.map(k => {
                const sub = children(k.id).length;
                return `<div class="wx-sub"><b><a href="${esc(secUrl(k.id))}">${esc(k.title)}</a></b><span>${secCountText(k.id)}${sub ? ` · ${sub} ${plural(sub, 'подраздел', 'подраздела', 'подразделов')}` : ''}</span></div>`;
            }).join('')}</div>` : '') +
            (media
                ? `<h2 class="wx-sec-h" style="margin-top:18px">Видео в разделе «${esc(s.title)}» (${vids.length})</h2>` +
                  (vids.length ? '<div class="wx-media" id="wxMedia"></div>' : `<p class="wx-muted">${kids.length ? 'Видео — в подразделах выше.' : 'В этом разделе пока нет видео.'}</p>`) +
                  (arts.length ? `<h2 class="wx-sec-h" style="margin-top:18px">Статьи (${arts.length})</h2>${artList}` : '')
                : `<h2 class="wx-sec-h" style="margin-top:18px">Статьи в разделе «${esc(s.title)}» (${arts.length})</h2>` +
                  (artList || '<p class="wx-muted">В этом разделе пока нет статей.</p>'));
        const desc = $('wxSecDesc');
        if (s.description) { desc.innerHTML = M.wikiToHtml(s.description); enhance(desc); } else desc.remove();
        bindUnpin(() => viewSection(id));
        if (media) {
            const grid = $('wxMedia');
            if (grid) vids.forEach(m => {
                const acts = [];
                if (can(lvl)) acts.push(['Изменить', () => mediaDialog(id, m)]);
                if (canManage(lvl) || (can(lvl) && me && m.created_by === me.username)) acts.push(['Удалить', async () => {
                    if (!confirm(`Удалить видео «${m.title}»?`)) return;
                    try { await Auth.rpc('wiki_media_delete', { p_token: Auth.token, p_id: m.id }); await load(); toast('Видео удалено'); viewSection(id); }
                    catch (e) { toast(e.message, true); }
                }, 'wx-danger']);
                grid.append(mediaCard(m, { actions: acts }));
            });
            $('wxMediaAdd').onclick = () => (can(lvl) ? mediaDialog(id, null) : mediaSuggestDialog(id, null));
            if (location.hash && /^#m\d+$/.test(location.hash)) { const el = document.querySelector(location.hash); if (el) el.scrollIntoView({ block: 'center' }); }
        }
        const del = $('wxSecDel');
        if (del) del.onclick = async () => {
            if (kids.length) { toast('Сначала удалите или перенесите подразделы', true); return; }
            if (!confirm(`Удалить раздел «${s.title}»? ${vids.length ? `Видео в нём (${vids.length}) удалятся. ` : ''}Статьи останутся, но уберутся из этого раздела.`)) return;
            try {
                await Auth.rpc('wiki_section_delete', { p_token: Auth.token, p_id: id });
                await load();
                toast('Раздел удалён');
                go(s.parent_id ? secUrl(s.parent_id) : link({ p: 'sections' }), true);
            } catch (e) { toast(e.message, true); }
        };
    }

    function viewSections() {
        setTitle('Все разделы');
        // Разделы с подразделами сворачиваются стрелкой; что свёрнуто, помнит браузер
        const shut = new Set(JSON.parse(ls.get('wiki_secs_shut') || '[]'));
        const walk = (pid, depth) => {
            const list = children(pid);
            if (!list.length) return '';
            return '<ul style="list-style:none;padding-left:' + (depth ? 20 : 0) + 'px;margin:0">' + list.map(s => {
                const head = `<a href="${esc(secUrl(s.id))}"${depth ? '' : ' style="font-weight:700"'}>${esc(s.title)}</a> <span class="wx-muted wx-small">(${isMedia(s.id) ? secCountText(s.id) : secCount(s.id)})</span>`;
                const kids = walk(s.id, depth + 1);
                return kids
                    ? `<li style="padding:3px 0"><details class="wx-fold" data-sec="${esc(s.id)}"${shut.has(s.id) ? '' : ' open'}><summary>${head}</summary>${kids}</details></li>`
                    : `<li style="padding:3px 0 3px 16px">${head}</li>`;
            }).join('') + '</ul>';
        };
        const free = shownArts().filter(a => !a.sections.length);
        page.innerHTML = `<h1 class="wx-h1">Все разделы</h1><p class="wx-muted wx-small" style="margin-top:8px">Разделы и подразделы вики. Число в скобках — статьи вместе с подразделами (в медиа-разделах — видео).</p>
<div class="wx-row">${canManage(secLevel([])) ? `<a class="wx-btn wx-pri" href="${link({ p: 'newsection' })}"><i class="ph ph-plus"></i> Новый раздел верхнего уровня</a>` : `<a class="wx-btn" href="${link({ p: 'newsection' })}">Предложить раздел</a>`}</div>
<div class="wx-box" style="background:none">${walk(null, 0) || '<span class="wx-muted">Разделов пока нет</span>'}</div>
${free.length ? `<h2 class="wx-sec-h">Статьи без раздела (${free.length})</h2><ul>${free.map(a => `<li><a href="${esc(artUrl(a.id))}">${esc(a.title)}</a></li>`).join('')}</ul>` : ''}`;
        page.querySelectorAll('details.wx-fold').forEach(d => d.addEventListener('toggle', () => {
            if (d.open) shut.delete(d.dataset.sec); else shut.add(d.dataset.sec);
            ls.set('wiki_secs_shut', JSON.stringify([...shut]));
        }));
    }

    // Свои предложения (для страницы «Мои предложения» и для работы внутри предложенного раздела)
    const mySuggestions = () => Auth.rpc('wiki_my_suggestions', { p_token: Auth.token });
    async function myPendingSection(id) {
        if (!me) return null;
        try { return (await mySuggestions()).find(x => String(x.id) === String(id) && x.kind === 'section' && x.status === 'pending') || null; }
        catch (e) { return null; }
    }

    // Новый раздел, изменение раздела или предложение раздела (у кого нет права управлять местом, куда он встанет).
    // ?ps=N — подраздел внутри своего предложенного, ещё не принятого раздела
    async function viewSectionEdit(id, parentId, p) {
        const s = id ? S.secs[id] : null;
        if (id && !s) return viewSection(id);
        const psId = p ? p.get('ps') : null;
        const pend = psId ? await myPendingSection(psId) : null;
        if (psId && !pend) {
            page.innerHTML = `<div class="wx-note err">Предложенный раздел не найден или уже рассмотрен. <a href="${link({ p: 'mysuggestions' })}">Мои предложения</a></div>`;
            return;
        }
        if (s && !canManage(secLevel([id]))) {
            page.innerHTML = '<div class="wx-note err">Нет прав: разделы меняют администраторы, редакторы и те, кому доверили управлять разделом.</div>';
            return;
        }
        const kind0 = s ? s.kind : pend ? (pend.sec_kind || 'articles') : (parentId && S.secs[parentId] ? S.secs[parentId].kind : 'articles');
        setTitle(s ? 'Изменение раздела' : 'Новый раздел');
        page.innerHTML = `<h1 class="wx-h1" id="sfH1"></h1>
<div id="sfNote" style="margin-top:12px"></div>
<form id="wxSecForm" style="margin-top:14px;max-width:720px">
  <div class="wx-grid2">
    <div><label class="wx-lbl" for="sfTitle">Название *</label><input type="text" id="sfTitle" maxlength="100" value="${esc(s ? s.title : '')}" placeholder="${kind0 === 'media' ? 'Например: Данорисия' : 'Например: Государства'}"></div>
    <div><label class="wx-lbl" for="sfId">Адрес (латиница)</label><input type="text" id="sfId" maxlength="80" value="${esc(s ? s.id : '')}" ${s ? 'disabled' : ''} placeholder="gosudarstva" autocapitalize="off" spellcheck="false"></div>
    ${pend
        ? `<div><span class="wx-lbl">Раздел выше</span><div><span class="wx-chip wx-chip-pend">${esc(pend.title)}&nbsp;<small>(на проверке)</small></span></div></div>`
        : `<div><label class="wx-lbl" for="sfParent">Раздел выше</label><select id="sfParent"><option value="">— верхний уровень —</option>${sectionOptions(s ? s.parent_id : parentId, s ? s.id : null)}</select></div>`}
    <div><label class="wx-lbl" for="sfKind">Что внутри</label><select id="sfKind"><option value="articles">Статьи</option><option value="media">Медиа — видео вместо статей</option></select></div>
    <div id="sfSortWrap"><label class="wx-lbl" for="sfSort">Место в списке</label><input type="text" id="sfSort" inputmode="decimal" value="${esc(String(s ? +s.sort : 0))}"></div>
  </div>
  <div style="margin-top:12px"><label class="wx-lbl" for="sfDesc">Описание раздела (можно использовать разметку вики)</label><textarea id="sfDesc" rows="6" maxlength="3000">${esc(s ? s.description : '')}</textarea></div>
  <div style="margin-top:12px" id="sfComWrap"><label class="wx-lbl" for="sfCom">Комментарий для проверяющего</label><input type="text" id="sfCom" maxlength="500"></div>
  <div id="sfErr" class="wx-note err" hidden style="margin-top:10px"></div>
  <div class="wx-row"><button type="submit" class="wx-btn wx-pri" id="sfSave"></button><a class="wx-btn" href="${esc(s ? secUrl(s.id) : pend ? link({ p: 'mysuggestions' }) : parentId ? secUrl(parentId) : link({ p: 'sections' }))}">Отмена</a></div>
</form>`;
        $('sfKind').value = kind0;
        const parentNow = () => (pend ? null : ($('sfParent').value || null));
        const suggestNow = () => !s && (!!pend || !canManage(secLevel(parentNow() ? [parentNow()] : [])));
        function refreshMode() {
            const sg = suggestNow();
            const sub = !!pend || !!parentNow();
            $('sfH1').innerHTML = s ? 'Изменение раздела: ' + esc(s.title) : sg ? (sub ? 'Предложить подраздел' : 'Предложить раздел') : (sub ? 'Новый подраздел' : 'Новый раздел');
            $('sfSave').innerHTML = s ? 'Сохранить' : !sg ? 'Создать раздел' : me ? '<i class="ph ph-paper-plane-tilt"></i> Отправить на проверку' : '<i class="ph ph-sign-in"></i> Войти и отправить';
            $('sfSortWrap').hidden = sg;
            $('sfComWrap').hidden = !sg;
            $('sfNote').innerHTML = sg ? `<div class="wx-note">${me ? '' : 'Вы не вошли в аккаунт. '}${pend ? `Подраздел будет внутри предложенного раздела «${esc(pend.title)}». ` : 'У вас нет права создавать разделы здесь — раздел появится после проверки. '}Пока он на проверке, в нём уже можно написать подразделы, статьи или видео — на странице <a href="${link({ p: 'mysuggestions' })}">«Мои предложения»</a>. Проверяющий рассмотрит каждое отдельно: может принять раздел, но не принять что-то внутри.</div>` : '';
        }
        refreshMode();
        if (!pend) $('sfParent').addEventListener('change', refreshMode);
        let idTouched = !!s;
        $('sfId').addEventListener('input', () => { idTouched = true; });
        $('sfTitle').addEventListener('input', () => { if (!idTouched) $('sfId').value = M.slug($('sfTitle').value); });
        $('wxSecForm').onsubmit = async e => {
            e.preventDefault();
            const err = $('sfErr');
            err.hidden = true;
            const sg = suggestNow();
            if (sg && !Auth.me) { Auth.openLogin('login'); return; }
            const btn = $('sfSave');
            btn.disabled = true;
            try {
                if (sg) {
                    await Auth.rpc('wiki_section_suggest', {
                        p_token: Auth.token, p_id: $('sfId').value.trim().toLowerCase(), p_parent: parentNow(), p_parent_sugg: pend ? pend.id : null,
                        p_title: $('sfTitle').value.trim(), p_description: $('sfDesc').value, p_kind: $('sfKind').value, p_comment: $('sfCom').value.trim()
                    });
                    toast('Раздел отправлен на проверку — в нём уже можно писать');
                    go(link({ p: 'mysuggestions' }));
                    return;
                }
                const nid = await Auth.rpc('wiki_section_save', {
                    p_token: Auth.token, p_id: s ? s.id : $('sfId').value.trim().toLowerCase(), p_parent: parentNow(),
                    p_title: $('sfTitle').value.trim(), p_description: $('sfDesc').value, p_sort: parseFloat($('sfSort').value.replace(',', '.').replace(/\s/g, '')) || 0,
                    p_create: !s, p_kind: $('sfKind').value
                });
                await load();
                toast(s ? 'Раздел сохранён' : 'Раздел создан');
                go(secUrl(nid));
            } catch (er) { err.textContent = er.message; err.hidden = false; }
            finally { btn.disabled = false; }
        };
    }

    // ---------- Редактор статьи ----------
    async function viewEditor(id, p) {
        // ?ps=N — новая статья внутри своего предложенного раздела: уходит на проверку вместе с ним
        const pend = p.get('ps') ? await myPendingSection(p.get('ps')) : null;
        if (p.get('ps') && !pend) {
            page.innerHTML = `<div class="wx-note err">Предложенный раздел не найден или уже рассмотрен. <a href="${link({ p: 'mysuggestions' })}">Мои предложения</a></div>`;
            return;
        }
        const art = id && !pend ? S.arts[id] : null;
        if (art) await ensureContent(id);
        const isNew = !art;
        const presetTitle = p.get('title') || '';
        const presetId = (id && !art) ? id : (p.get('id') || '');
        let secs = art ? art.sections.slice() : (p.get('s') && S.secs[p.get('s')] ? [p.get('s')] : []);
        const ib = art && art.infobox && typeof art.infobox === 'object' ? JSON.parse(JSON.stringify(art.infobox)) : {};
        const st = { template: ib.template && S.tpls[ib.template] ? ib.template : '', header: ib.header || '', values: ib.values || {}, rows: Array.isArray(ib.rows) ? ib.rows.map(r => [String(r[0] || ''), String(r[1] || '')]) : [] };
        const lvl = art ? artLevel(id) : null;
        const modeNow = () => {
            if (pend) return 'suggest';
            if (!art) return can(secLevel(secs)) ? 'edit' : 'suggest';
            if (!can(lvl)) return 'suggest';
            const added = secs.filter(x => !art.sections.includes(x));
            return added.length && !can(secLevel(added)) ? 'suggest' : 'edit';
        };
        setTitle(isNew ? 'Создание статьи' : 'Правка: ' + art.title);
        page.innerHTML = (art ? artTabs(id, 'edit') : '') + `
<h1 class="wx-h1" id="edH1"></h1>
<div id="edNote"></div>
<div class="wx-grid2" style="margin-top:12px">
  <div><label class="wx-lbl" for="edTitle">Название *</label><input type="text" id="edTitle" maxlength="200" value="${esc(art ? art.title : presetTitle)}" placeholder="Например: Данорисия"></div>
  <div><label class="wx-lbl" for="edId">Адрес статьи (латиница)</label><input type="text" id="edId" maxlength="80" value="${esc(art ? art.id : (presetId || M.slug(presetTitle)))}" ${art ? 'disabled' : ''} autocapitalize="off" spellcheck="false" placeholder="danorisiya"></div>
</div>
<div style="margin-top:12px"><span class="wx-lbl">Разделы</span>
  <div class="wx-chips" id="edSecs"></div>
</div>
<div class="wx-ed-side" style="margin-top:12px">
  <div id="edText"></div>
  <div>
    <div class="wx-box" style="margin-top:0">
      <h3>Карточка</h3>
      <label class="wx-lbl" for="edTpl">Шаблон</label>
      <select id="edTpl"><option value="">— без шаблона —</option>${S.tplOrder.map(t => `<option value="${esc(t)}">${esc(S.tpls[t].title)}</option>`).join('')}</select>
      <div style="margin-top:8px"><label class="wx-lbl" for="edIbHead">Заголовок карточки</label><input type="text" id="edIbHead" maxlength="200" placeholder="По умолчанию — название статьи"></div>
      <div id="edIbFields"></div>
      <div id="edIbRows"></div>
      <div class="wx-row"><button type="button" class="wx-btn wx-sm" id="edIbAdd"><i class="ph ph-plus"></i> Своя строка</button>
      ${S.tplOrder.length ? `<a class="wx-small" href="${link({ p: 'templates' })}" target="_blank">Шаблоны</a>` : ''}</div>
    </div>
    <div id="edIbPreview"></div>
  </div>
</div>
<div style="margin-top:12px" id="edSumWrap"><label class="wx-lbl" for="edSummary" id="edSumLbl">Описание изменений</label><input type="text" id="edSummary" maxlength="300" placeholder="Что изменили и почему (видно в истории)"></div>
<div class="wx-row wx-small" id="edOpts" style="margin-top:8px;gap:16px">${art ? '<label><input type="checkbox" id="edMinor"> Малая правка</label>' : ''}${me ? `<label><input type="checkbox" id="edWatch"${!art || isWatched(id) ? ' checked' : ''}> Следить за статьёй</label>` : ''}</div>
<div id="edErr" class="wx-note err" hidden style="margin-top:10px"></div>
<div class="wx-row">
  <button type="button" class="wx-btn wx-pri" id="edSave"></button>
  <a class="wx-btn" href="${esc(art ? artUrl(id) : pend ? link({ p: 'mysuggestions' }) : (secs[0] ? secUrl(secs[0]) : '/wiki/'))}" id="edCancel">Отмена</a>
  <button type="button" class="wx-btn" id="edCopy" hidden><i class="ph ph-telegram-logo"></i> Скопировать для Telegram</button>
  ${art && canManage(lvl) ? '<button type="button" class="wx-btn wx-danger" id="edDel" style="margin-left:auto"><i class="ph ph-trash"></i> Удалить статью</button>' : ''}
</div>
<details class="wx-box"><summary style="cursor:pointer;font-weight:600">Шпаргалка по коду</summary><div style="margin-top:8px" class="wx-scroll">${cheatHtml()}</div><p class="wx-small" style="margin:8px 0 0">Полный гайд по вики — <a href="${GUIDE_URL}" target="_blank">на форуме</a>.</p></details>`;

        const base = art ? art.updated_at || null : null;   // для проверки конфликта правок
        let force = false;
        const markDirty = () => { dirty = true; };
        const ed = textEditor($('edText'), art ? art.content : (isNew ? '<p></p>' : ''), markDirty);

        function refreshMode() {
            const m = modeNow();
            $('edH1').textContent = isNew ? (m === 'edit' ? 'Создание статьи' : 'Предложить статью') : (m === 'edit' ? 'Правка: ' : 'Предложение правки: ') + art.title;
            $('edSave').innerHTML = m === 'edit' ? (isNew ? '<i class="ph ph-check"></i> Опубликовать' : '<i class="ph ph-check"></i> Сохранить') : (Auth.me ? '<i class="ph ph-paper-plane-tilt"></i> Отправить на проверку' : '<i class="ph ph-sign-in"></i> Войти и отправить');
            $('edSumLbl').textContent = m === 'edit' ? 'Описание изменений' : 'Комментарий для проверяющего';
            $('edCopy').hidden = m === 'edit';
            $('edOpts').hidden = m !== 'edit';
            const notes = [];
            if (art && art.protected && me && me.role !== 'admin') notes.push('<div class="wx-note warn">Статья защищена — правку проверит администратор.</div>');
            if (pend) notes.push(`<div class="wx-note">Статья будет в предложенном разделе «${esc(pend.title)}» и уйдёт на проверку вместе с ним. Проверяющий может принять раздел, а статью — нет, или наоборот подождать с ней.</div>`);
            else if (m === 'suggest') notes.push(`<div class="wx-note">${!me ? 'Вы не вошли в аккаунт. ' : ''}${art && can(lvl) ? 'У вас нет права добавлять статьи в выбранный раздел — ' : 'У вас нет права ' + (isNew ? 'создавать статьи в выбранном разделе' : 'править эту статью') + ' напрямую — '}правка уйдёт на проверку тому, у кого оно есть, а вам придёт уведомление. Можно и просто скопировать текст и отправить его в Telegram <a href="https://t.me/hoichikov4" target="_blank" rel="noopener">@hoichikov4</a>.</div>`);
            $('edNote').innerHTML = notes.join('');
        }

        function renderSecs() {
            $('edSecs').innerHTML = (pend ? `<span class="wx-chip wx-chip-pend">${esc(pend.title)}&nbsp;<small>(на проверке)</small></span>` : '') + secs.filter(x => S.secs[x]).map(x => `<span class="wx-chip">${esc(chain(x).reverse().map(c => c.title).join(' › '))}<button type="button" data-rm="${esc(x)}" aria-label="Убрать раздел">×</button></span>`).join('') +
                `<select id="edSecAdd" style="width:auto;max-width:100%"><option value="">＋ добавить раздел…</option>${sectionOptions('', null)}</select>`;
            $('edSecAdd').onchange = e => { const v = e.target.value; if (v && !secs.includes(v)) { secs.push(v); dirty = true; } renderSecs(); refreshMode(); };
            $('edSecs').querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { secs = secs.filter(x => x !== b.dataset.rm); dirty = true; renderSecs(); refreshMode(); });
        }

        function ibPreview() {
            const box = $('edIbPreview');
            box.innerHTML = '';
            const t = renderInfobox(buildInfobox(), $('edTitle').value.trim() || 'Название');
            if (t) { const h = document.createElement('div'); h.className = 'wx-muted wx-small'; h.style.margin = '4px 0'; h.textContent = 'Так карточка будет выглядеть:'; box.append(h, t); }
        }
        function renderIbFields() {
            const tpl = st.template ? S.tpls[st.template] : null;
            const box = $('edIbFields');
            box.innerHTML = '';
            if (!tpl) return;
            const g = document.createElement('div');
            g.className = 'wx-ib-fields';
            tpl.fields.forEach(f => {
                if (f.t === 'head') { const h = document.createElement('div'); h.className = 'head'; h.textContent = f.l; g.append(h); return; }
                const w = document.createElement('div');
                w.className = 'full';
                const lab = document.createElement('label');
                lab.className = 'wx-lbl';
                lab.textContent = f.l + (f.t === 'image' ? ' (ссылка на картинку)' : '');
                const inp = document.createElement(f.t === 'text' ? 'textarea' : 'input');
                if (f.t === 'text') { inp.rows = 1; inp.style.resize = 'vertical'; } else inp.type = 'url';
                inp.value = st.values[f.k] || '';
                inp.placeholder = f.t === 'image' ? 'https://…' : '';
                inp.maxLength = 1000;
                lab.htmlFor = inp.id = 'ibf_' + f.k;
                inp.addEventListener('input', () => { st.values[f.k] = inp.value; dirty = true; ibPreview(); });
                w.append(lab, inp);
                g.append(w);
            });
            box.append(g);
        }
        function renderIbRows() {
            const box = $('edIbRows');
            box.innerHTML = '';
            st.rows.forEach((r, i) => {
                const row = document.createElement('div');
                row.className = 'wx-ib-row';
                const k = document.createElement('input'); k.type = 'text'; k.placeholder = 'Поле'; k.value = r[0]; k.maxLength = 100;
                const v = document.createElement('input'); v.type = 'text'; v.placeholder = 'Значение'; v.value = r[1]; v.maxLength = 1000;
                const del = document.createElement('button'); del.type = 'button'; del.className = 'wx-btn wx-sm'; del.textContent = '×'; del.title = 'Удалить строку';
                k.oninput = () => { r[0] = k.value; dirty = true; ibPreview(); };
                v.oninput = () => { r[1] = v.value; dirty = true; ibPreview(); };
                del.onclick = () => { st.rows.splice(i, 1); dirty = true; renderIbRows(); ibPreview(); };
                row.append(k, v, del);
                box.append(row);
            });
        }
        function buildInfobox() {
            const tpl = st.template ? S.tpls[st.template] : null;
            const out = {};
            if (tpl) {
                out.template = st.template;
                out.values = {};
                out.labels = {};
                tpl.fields.forEach(f => { const v = String(st.values[f.k] || '').trim(); if (v && f.t !== 'head') { out.values[f.k] = v; out.labels[f.k] = f.l; } });
            }
            const rows = st.rows.map(r => [r[0].trim(), r[1].trim()]).filter(r => r[0] && r[1]);
            if (rows.length) out.rows = rows;
            const header = $('edIbHead').value.trim();
            if (header) out.header = header;
            if (!tpl && !rows.length) return null;
            if (tpl && !Object.keys(out.values).length && !rows.length) return null;
            return out;
        }
        $('edTpl').value = st.template;
        $('edIbHead').value = st.header;
        $('edTpl').onchange = () => { st.template = $('edTpl').value; dirty = true; renderIbFields(); ibPreview(); };
        $('edIbHead').oninput = () => { dirty = true; ibPreview(); };
        $('edIbAdd').onclick = () => { st.rows.push(['', '']); renderIbRows(); const ins = $('edIbRows').querySelectorAll('input'); if (ins.length) ins[ins.length - 2].focus(); };
        renderIbFields();
        renderIbRows();
        renderSecs();
        refreshMode();
        ibPreview();

        let idTouched = !!art || !!presetId;
        $('edId').addEventListener('input', () => { idTouched = true; });
        $('edTitle').addEventListener('input', () => { dirty = true; if (!idTouched) $('edId').value = M.slug($('edTitle').value); ibPreview(); });
        $('edSummary').addEventListener('input', markDirty);

        function collect() {
            const err = $('edErr');
            err.hidden = true;
            const title = $('edTitle').value.trim();
            const aid = art ? art.id : ($('edId').value.trim().toLowerCase() || M.slug(title));
            const fail = m => { err.textContent = m; err.hidden = false; err.scrollIntoView({ block: 'nearest' }); return null; };
            if (!title) return fail('Укажите название статьи');
            if (!ID_RE.test(aid)) return fail('Адрес статьи: латиница в нижнем регистре, цифры, _ и - (до 80 символов)');
            if (!art && S.arts[aid]) return fail(`Статья с адресом «${aid}» уже есть — выберите другой адрес`);
            return { id: aid, title, sections: secs.filter(x => S.secs[x]), infobox: buildInfobox(), content: ed.getHtml(), summary: $('edSummary').value.trim() };
        }

        $('edSave').onclick = async () => {
            const d = collect();
            if (!d) return;
            const m = modeNow();
            if (m === 'suggest' && !Auth.me) { Auth.openLogin('login'); return; }
            const btn = $('edSave');
            btn.disabled = true;
            try {
                if (m === 'edit') {
                    const w = $('edWatch'), mi = $('edMinor');
                    const r = await Auth.rpc('wiki_save_ex', { p_token: Auth.token, p_id: d.id, p_title: d.title, p_sections: d.sections, p_infobox: d.infobox, p_content: d.content, p_create: isNew, p_summary: d.summary,
                        p_base: force ? null : base, p_minor: !!(mi && mi.checked), p_watch: w ? w.checked : null });
                    if (r && S.watch) S.watch[r.watched ? 'add' : 'delete'](d.id);
                    dirty = false;
                    await load();
                    toast(isNew ? 'Статья опубликована' : 'Изменения сохранены');
                    go(artUrl(d.id));
                } else {
                    await Auth.rpc('wiki_suggest', { p_token: Auth.token, p_id: d.id, p_title: d.title, p_sections: d.sections, p_infobox: d.infobox, p_content: d.content, p_comment: d.summary, p_parent_sugg: pend ? pend.id : null });
                    dirty = false;
                    toast('Отправлено на проверку — вам придёт уведомление');
                    go(art ? artUrl(d.id) : link({ p: 'mysuggestions' }));
                }
            } catch (e) {
                const err = $('edErr');
                err.textContent = e.message;
                if (/^Конфликт правок/.test(e.message)) {
                    err.insertAdjacentHTML('beforeend', ` <a href="${esc(link({ a: d.id, action: 'history' }))}" target="_blank">Открыть историю</a> · <button type="button" class="wx-btn wx-sm" id="edForce">Сохранить мою версию поверх</button>`);
                    $('edForce').onclick = () => { if (confirm('Ваш текст заменит чужую правку. Её можно будет вернуть из истории. Сохранить?')) { force = true; $('edSave').click(); } };
                }
                err.hidden = false;
            } finally { btn.disabled = false; }
        };
        $('edCopy').onclick = async () => {
            const d = collect();
            if (!d) return;
            const lines = [(isNew ? '📄 Предлагаю новую статью для Вики hoichikov4.org' : '✏️ Предлагаю правку статьи на Вики hoichikov4.org'), '',
                'Название: ' + d.title, 'Разделы: ' + (d.sections.map(x => S.secs[x].title).join(', ') || '—'),
                'Адрес: https://hoichikov4.org' + artUrl(d.id)];
            if (Auth.me) lines.push('Автор: ' + Auth.me.username);
            if (d.summary) lines.push('Комментарий: ' + d.summary);
            if (d.infobox) {
                lines.push('', 'Карточка' + (d.infobox.template ? ' (' + S.tpls[d.infobox.template].title + ')' : '') + ':');
                Object.entries(d.infobox.values || {}).forEach(([k, v]) => lines.push(`• ${d.infobox.labels[k] || k}: ${v}`));
                (d.infobox.rows || []).forEach(([k, v]) => lines.push(`• ${k}: ${v}`));
            }
            lines.push('', 'Текст:', M.htmlToWiki(d.content));
            const text = lines.join('\n');
            try { await navigator.clipboard.writeText(text); toast('Текст скопирован — вставьте его в чат @hoichikov4'); dirty = false; }
            catch (e) { prompt('Скопируйте текст (Ctrl+C):', text); }
            const tg = window.open('https://t.me/hoichikov4', '_blank');
            if (tg) tg.opener = null;
        };
        const del = $('edDel');
        if (del) del.onclick = async () => {
            if (!confirm(`Удалить статью «${art.title}» для всех? Её можно будет восстановить из «Удалённых статей».`)) return;
            try {
                await Auth.rpc('delete_wiki_article', { p_token: Auth.token, p_id: art.id });
                dirty = false;
                await load();
                toast('Статья удалена');
                go(art.sections[0] && S.secs[art.sections[0]] ? secUrl(art.sections[0]) : '/wiki/');
            } catch (e) { toast(e.message, true); }
        };
        const secN = parseInt(p.get('sec'), 10);
        if (!isNaN(secN)) setTimeout(() => ed.focusSection(secN), 50);
        else if (art) ed.focus(); else $('edTitle').focus();
    }

    // ---------- История ----------
    function diffLines(a, b) {
        const n = a.length, m = b.length;
        if (n * m > 4e6) return null;
        const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
        for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
        const out = [];
        let i = 0, j = 0;
        while (i < n && j < m) {
            if (a[i] === b[j]) { out.push(['=', a[i]]); i++; j++; }
            else if (dp[i + 1][j] >= dp[i][j + 1]) out.push(['-', a[i++]]);
            else out.push(['+', b[j++]]);
        }
        while (i < n) out.push(['-', a[i++]]);
        while (j < m) out.push(['+', b[j++]]);
        return out;
    }
    function revText(r) {
        const lines = ['Название: ' + (r.title || '')];
        if (r.sections) lines.push('Разделы: ' + r.sections.map(x => S.secs[x] ? S.secs[x].title : x).join(', '));
        if (r.infobox) lines.push('Карточка: ' + JSON.stringify(r.infobox.values || r.infobox.rows || r.infobox));
        return lines.concat('', M.htmlToWiki(r.content || '').split('\n'));
    }
    function diffHtml(older, newer) {
        const ops = diffLines(revText(older), revText(newer));
        if (!ops) return '<p class="wx-muted">Статья слишком большая для сравнения.</p>';
        if (!ops.some(o => o[0] !== '=')) return '<p class="wx-muted">Нет различий.</p>';
        const keep = new Set();
        ops.forEach((o, i) => { if (o[0] !== '=') for (let k = i - 2; k <= i + 2; k++) keep.add(k); });
        let html = '', gap = false;
        ops.forEach((o, i) => {
            if (!keep.has(i)) { if (!gap) { html += '<div class="gap">…</div>'; gap = true; } return; }
            gap = false;
            html += `<div class="${o[0] === '+' ? 'add' : o[0] === '-' ? 'del' : ''}">${o[0] === '=' ? '  ' : o[0] + ' '}${esc(o[1]) || ' '}</div>`;
        });
        return `<div class="wx-diff">${html}</div>`;
    }

    // ---------- Переименование статьи ----------
    function viewMove(id) {
        const art = S.arts[id];
        if (!art) return viewMissing(id);
        setTitle('Переименование: ' + art.title);
        if (!canManage(artLevel(id)) || isWp(id)) {
            page.innerHTML = artTabs(id, 'move') + `<div class="wx-note err">${isWp(id) ? 'Статьи, перенесённые из Википедии, не переименовываются: их обновляет импорт.' : 'Переименовывать статьи могут администраторы и управляющие разделом.'}</div>`;
            return;
        }
        page.innerHTML = artTabs(id, 'move') + `<h1 class="wx-h1">Переименование: ${esc(art.title)}</h1>
<div class="wx-note">История правок, обсуждение, права и список наблюдения переедут вместе со статьёй. Ссылки [[${esc(art.title)}]] из других статей продолжат работать, если оставить перенаправление.</div>
<form id="mvForm" class="wx-box">
  <label class="wx-lbl" for="mvTitle">Новое название</label><input type="text" id="mvTitle" maxlength="200" value="${esc(art.title)}">
  <label class="wx-lbl" for="mvId" style="margin-top:10px">Новый адрес</label><input type="text" id="mvId" maxlength="80" value="${esc(id)}">
  <div class="wx-small wx-muted">Латиница в нижнем регистре, цифры, _ и -. Адрес статьи: /wiki/a/<b id="mvIdShow">${esc(id)}</b></div>
  <label style="display:block;margin-top:10px"><input type="checkbox" id="mvRedir" checked> Оставить на старом адресе перенаправление</label>
  <label class="wx-lbl" for="mvReason" style="margin-top:10px">Причина</label><input type="text" id="mvReason" maxlength="200" placeholder="Видна в истории и журнале">
  <div id="mvErr" class="wx-note err" hidden style="margin-top:10px"></div>
  <div class="wx-row" style="margin-top:12px"><button type="submit" class="wx-btn wx-pri" id="mvGo"><i class="ph ph-arrows-left-right"></i> Переименовать</button><a class="wx-btn" href="${esc(artUrl(id))}">Отмена</a></div>
</form>`;
        $('mvId').addEventListener('input', () => { $('mvIdShow').textContent = $('mvId').value; });
        $('mvForm').onsubmit = async e => {
            e.preventDefault();
            const err = $('mvErr'), btn = $('mvGo');
            err.hidden = true;
            const title = $('mvTitle').value.trim(), nid = $('mvId').value.trim().toLowerCase();
            if (!ID_RE.test(nid)) { err.textContent = 'Адрес статьи: латиница в нижнем регистре, цифры, _ и - (до 80 символов)'; err.hidden = false; return; }
            btn.disabled = true;
            try {
                const to = await Auth.rpc('wiki_move', { p_token: Auth.token, p_id: id, p_new_id: nid, p_new_title: title, p_redirect: $('mvRedir').checked, p_reason: $('mvReason').value.trim() || null });
                await load();
                if (S.watch && S.watch.has(id)) S.watch.add(to);
                toast('Статья переименована');
                go(artUrl(to || nid));
            } catch (er) { err.textContent = er.message; err.hidden = false; }
            finally { btn.disabled = false; }
        };
    }

    // История по страницам (v24); если на базе ещё старая версия — прежняя функция
    const HIST_PAGE = 300;
    async function histPage(id, before) {
        try { return await Auth.rpc('wiki_history_page', { p_id: id, p_before: before || null, p_limit: HIST_PAGE }); }
        catch (e) { if (before) throw e; return Auth.rpc('wiki_history', { p_id: id }); }
    }
    async function viewHistory(id, p) {
        const art = S.arts[id];
        const title = art ? art.title : id;
        setTitle('История: ' + title);
        page.innerHTML = (art ? artTabs(id, 'history') : '') + `<h1 class="wx-h1">${esc(title)}: история изменений</h1><div id="hsRev"></div><div id="hsList" class="wx-muted" style="margin-top:12px">Загрузка…</div>`;
        let revs;
        try { revs = await histPage(id); }
        catch (e) { $('hsList').textContent = 'Не удалось загрузить историю: ' + e.message; return; }
        const list = $('hsList');
        list.classList.remove('wx-muted');
        if (!revs.length) { list.innerHTML = '<p class="wx-muted">История пуста.</p>'; return; }
        let more = revs.length >= HIST_PAGE;
        const renderList = () => {
        const two = revs.length > 1;
        list.innerHTML = `<p class="wx-small wx-muted">Нажмите на дату, чтобы посмотреть версию и что в ней изменилось.${two ? ' Чтобы сравнить любые две версии, отметьте их кружками и нажмите «Сравнить».' : ''}</p>
${two ? '<button type="button" class="wx-btn wx-sm" id="hsCmp">Сравнить выбранные версии</button>' : ''}<ul class="wx-hist">${revs.map((r, i) => {
            const prev = revs[i + 1];
            const delta = prev ? r.size - prev.size : r.size;
            return `<li>${two ? `<input type="radio" name="hsOld" value="${r.id}" aria-label="Старая версия"${i === 1 ? ' checked' : ''}${i === 0 ? ' style="visibility:hidden"' : ''}><input type="radio" name="hsNew" value="${r.id}" aria-label="Новая версия"${i === 0 ? ' checked' : ''}${i === revs.length - 1 ? ' style="visibility:hidden"' : ''}> ` : ''}<a href="${esc(link({ a: id, action: 'history', rev: r.id }))}">${fmtDT(r.created_at)}</a> · ${userLink(r.edited_by)} · <span class="act">${esc(ACT[r.action] || r.action)}</span>
              <span class="wx-small" style="color:${delta > 0 ? 'var(--ok)' : delta < 0 ? 'var(--red)' : 'var(--mute)'}">(${delta > 0 ? '+' : ''}${delta})</span>
              ${r.minor ? '<b class="wx-minor" title="Малая правка">м</b> ' : ''}${r.summary ? `<span class="sum">— ${esc(r.summary)}</span>` : ''}${i === 0 ? ' <span class="wx-tag edit">текущая</span>' : ''}</li>`;
        }).join('')}</ul>${more ? '<button type="button" class="wx-btn wx-sm" id="hsMore">Показать более старые правки</button>' : ''}`;
        const mb = $('hsMore');
        if (mb) mb.onclick = async () => {
            mb.disabled = true;
            try { const older = await histPage(id, revs[revs.length - 1].id); more = older.length >= HIST_PAGE; revs = revs.concat(older); renderList(); }
            catch (e) { toast(e.message, true); mb.disabled = false; }
        };
        const cmp = $('hsCmp');
        if (cmp) cmp.onclick = () => {
            const o = +(list.querySelector('input[name=hsOld]:checked') || {}).value, nw = +(list.querySelector('input[name=hsNew]:checked') || {}).value;
            if (!o || !nw || o === nw) return toast('Выберите две разные версии', true);
            const io = revs.findIndex(r => r.id === o), inw = revs.findIndex(r => r.id === nw);
            go(link({ a: id, action: 'history', diff: io > inw ? nw : o, oldid: io > inw ? o : nw }));
        };
        };
        renderList();
        // Сравнение двух любых версий: &diff=новая&oldid=старая
        const dNew = +p.get('diff'), dOld = +p.get('oldid');
        if (dNew && dOld) {
            const box = $('hsRev');
            box.innerHTML = '<p class="wx-muted">Загрузка версий…</p>';
            try {
                const [nv, ov] = await Promise.all([Auth.rpc('wiki_revision', { p_rev_id: dNew }), Auth.rpc('wiki_revision', { p_rev_id: dOld })]);
                const between = Math.abs(revs.findIndex(r => r.id === dNew) - revs.findIndex(r => r.id === dOld)) - 1;
                box.innerHTML = `<div class="wx-box"><h3>Сравнение версий</h3><div class="wx-diffhead"><div><b>Старая:</b> <a href="${esc(link({ a: id, action: 'history', rev: dOld, view: 'page' }))}">${fmtDT(ov.created_at)}</a> · ${userLink(ov.edited_by)}${ov.summary ? ` — <i>${esc(ov.summary)}</i>` : ''}</div><div><b>Новая:</b> <a href="${esc(link({ a: id, action: 'history', rev: dNew, view: 'page' }))}">${fmtDT(nv.created_at)}</a> · ${userLink(nv.edited_by)}${nv.summary ? ` — <i>${esc(nv.summary)}</i>` : ''}</div></div>
${between > 0 ? `<p class="wx-small wx-muted">Между ними ${between} ${plural(between, 'правка', 'правки', 'правок')}.</p>` : ''}${diffHtml(ov, nv)}</div>`;
            } catch (e) { box.innerHTML = `<div class="wx-note err">${esc(e.message)}</div>`; }
            return;
        }
        const revId = +p.get('rev');
        if (!revId) return;
        const idx = revs.findIndex(r => r.id === revId);
        if (idx < 0) return;
        const box = $('hsRev');
        box.innerHTML = '<p class="wx-muted">Загрузка версии…</p>';
        const [cur, older] = await Promise.all([
            Auth.rpc('wiki_revision', { p_rev_id: revId }),
            revs[idx + 1] ? Auth.rpc('wiki_revision', { p_rev_id: revs[idx + 1].id }) : Promise.resolve({ title: '', content: '' })
        ]);
        const showPage = p.get('view') === 'page';
        const lvl = art ? artLevel(id) : secLevel(cur.sections || []);
        box.innerHTML = `<div class="wx-box"><h3>Версия от ${fmtDT(cur.created_at)} · ${esc(cur.edited_by || '—')}${cur.summary ? ` — <i>${esc(cur.summary)}</i>` : ''}</h3>
<div class="wx-row" style="margin:6px 0">
  <a class="wx-btn wx-sm${showPage ? '' : ' wx-pri'}" href="${esc(link({ a: id, action: 'history', rev: revId }))}">Изменения</a>
  <a class="wx-btn wx-sm${showPage ? ' wx-pri' : ''}" href="${esc(link({ a: id, action: 'history', rev: revId, view: 'page' }))}">Как выглядела статья</a>
  ${idx > 0 && cur.action !== 'delete' && (art ? can(lvl) : canManage(secLevel(cur.sections || []))) ? '<button type="button" class="wx-btn wx-sm" id="hsRevert"><i class="ph ph-arrow-counter-clockwise"></i> Вернуть эту версию</button>' : ''}
</div><div id="hsBody"></div></div>`;
        const body = $('hsBody');
        if (showPage) {
            body.className = 'wx-body';
            body.innerHTML = M.sanitize(cur.content || '');
            enhance(body, { toc: true });
            const ibx = renderInfobox(cur.infobox, cur.title);
            if (ibx) body.prepend(ibx);
        } else body.innerHTML = `<p class="wx-small wx-muted">Слева «−» — убрано, «+» — добавлено по сравнению с предыдущей версией.</p>` + diffHtml(older, cur);
        const rb = $('hsRevert');
        if (rb) rb.onclick = async () => {
            if (!confirm('Вернуть статью к этой версии? Текущая версия останется в истории.')) return;
            try { const aid = await Auth.rpc('wiki_revert', { p_token: Auth.token, p_rev_id: revId }); await load(); toast('Версия восстановлена'); go(artUrl(aid)); }
            catch (e) { toast(e.message, true); }
        };
    }

    // ---------- Обсуждения ----------
    async function viewTalk(pg) {
        const kind = pg[0];
        const key = pg.slice(2);
        if (kind === 'a' && !S.arts[key]) return viewMissing(key);
        const title = kind === 'a' ? S.arts[key].title : key;
        setTitle('Обсуждение: ' + title);
        page.innerHTML = (kind === 'a' ? artTabs(key, 'talk') : userTabs(key, 'talk', me && (me.username === key || me.role === 'admin'))) +
            `<h1 class="wx-h1">${kind === 'a' ? 'Обсуждение: ' + esc(title) : 'Обсуждение участника:' + esc(title)}</h1>
<p class="wx-muted wx-small" style="margin-top:8px">${kind === 'a' ? 'Здесь обсуждают, как улучшить статью: источники, спорные места, планы.' : 'Здесь можно написать участнику — он получит уведомление.'}</p>
<div id="tkList" class="wx-muted">Загрузка…</div><div id="tkForm"></div>`;
        let msgs;
        try { msgs = await Auth.rpc('wiki_talk_list', { p_page: pg }); }
        catch (e) { $('tkList').textContent = 'Не удалось загрузить: ' + e.message; return; }
        const list = $('tkList');
        list.classList.remove('wx-muted');
        const byParent = {};
        msgs.forEach(m => { (byParent[m.parent_id || 0] = byParent[m.parent_id || 0] || []).push(m); });
        const isMod = canManage(secLevel([]));
        const renderLevel = pid => {
            const items = byParent[pid || 0];
            if (!items) return null;
            const ul = document.createElement('ul');
            ul.className = 'wx-talk';
            items.forEach(m => {
                const li = document.createElement('li');
                li.innerHTML = `<div class="wx-msg"><div class="meta">${userLink(m.author)}${m.role && m.role !== 'user' ? ` <span class="wx-tag ${m.role === 'editor' ? 'edit' : 'admin'}">${esc(ROLE[m.role] || m.role)}</span>` : ''} · ${fmtDT(m.created_at)}</div>
<div class="txt"></div><div class="acts"></div></div>`;
                const txt = li.querySelector('.txt');
                if (m.deleted) { txt.innerHTML = '<i class="wx-muted">Сообщение удалено</i>'; }
                else { txt.textContent = m.body; renderLinks(txt); }
                const acts = li.querySelector('.acts');
                if (me && !m.deleted) {
                    const r = document.createElement('button'); r.type = 'button'; r.textContent = 'Ответить';
                    r.onclick = () => replyForm(li.querySelector('.wx-msg'), m.id);
                    acts.append(r);
                    if (m.author === me.username || isMod) {
                        const d = document.createElement('button'); d.type = 'button'; d.textContent = 'Удалить';
                        d.onclick = async () => { if (!confirm('Удалить сообщение?')) return; try { await Auth.rpc('wiki_talk_delete', { p_token: Auth.token, p_id: m.id }); viewTalk(pg); } catch (e) { toast(e.message, true); } };
                        acts.append(d);
                    }
                }
                const sub = renderLevel(m.id);
                if (sub) li.append(sub);
                ul.append(li);
            });
            return ul;
        };
        list.innerHTML = '';
        const tree = renderLevel(0);
        if (tree) list.append(tree); else list.innerHTML = '<p class="wx-muted">Обсуждение пока пустое.</p>';
        function replyForm(after, parentId) {
            document.querySelectorAll('.wx-reply').forEach(x => x.remove());
            const f = document.createElement('form');
            f.className = 'wx-reply';
            f.style.margin = '6px 0 10px';
            f.innerHTML = '<textarea rows="3" maxlength="5000" placeholder="Ваш ответ…" required></textarea><div class="wx-row"><button type="submit" class="wx-btn wx-pri wx-sm">Ответить</button><button type="button" class="wx-btn wx-sm" data-x>Отмена</button></div>';
            f.querySelector('[data-x]').onclick = () => f.remove();
            f.onsubmit = e => { e.preventDefault(); send(f, parentId); };
            after.after(f);
            f.querySelector('textarea').focus();
        }
        async function send(form, parentId) {
            const ta = form.querySelector('textarea');
            const btn = form.querySelector('[type=submit]');
            if (!ta.value.trim()) return;
            btn.disabled = true;
            try { await Auth.rpc('wiki_talk_post', { p_token: Auth.token, p_page: pg, p_parent: parentId || null, p_body: ta.value }); viewTalk(pg); }
            catch (e) { toast(e.message, true); btn.disabled = false; }
        }
        const fbox = $('tkForm');
        if (me) {
            fbox.innerHTML = '<form class="wx-box"><h3>Новое сообщение</h3><textarea rows="4" maxlength="5000" placeholder="Текст. Можно ссылаться на статьи: [[Название]]" required></textarea><div class="wx-row"><button type="submit" class="wx-btn wx-pri">Отправить</button></div></form>';
            fbox.querySelector('form').onsubmit = e => { e.preventDefault(); send(e.target, null); };
        } else {
            fbox.innerHTML = '<div class="wx-box">Чтобы писать в обсуждении, <button type="button" class="wx-btn wx-sm" id="tkLogin">войдите</button> или <a href="/register/?next=/wiki/">создайте аккаунт</a>.</div>';
            $('tkLogin').onclick = () => Auth.openLogin('login');
        }
    }

    // ---------- Участники ----------
    async function viewUser(name) {
        setTitle('Участник:' + name);
        page.innerHTML = '<p class="wx-muted">Загрузка…</p>';
        const u = await Auth.rpc('wiki_user', { p_username: name });
        if (!u) { page.innerHTML = `<h1 class="wx-h1">Участник:${esc(name)}</h1><div class="wx-note">Такого участника нет.</div>`; return; }
        if (u.username !== name) history.replaceState(null, '', userUrl(u.username));
        if (!pageNoindex) seo({ path: userUrl(u.username), type: 'profile', desc: (u.content ? plainIntro(u.content) : '') || `Участник ${u.username} Вики hoichikov4.org: ${ROLE[u.role] || u.role}, правок — ${u.edits}.`, noindex: !u.edits && !(u.content || '').trim() });
        const own = me && (me.username === u.username || me.role === 'admin');
        page.innerHTML = userTabs(u.username, 'read', own) + `<h1 class="wx-h1">Участник:${esc(u.username)}</h1><div class="wx-from">Страница участника Вики hoichikov4.org</div>
<div class="wx-user-card">
  <div class="av">${u.avatar_url && /^https:/.test(u.avatar_url) ? `<img src="${esc(u.avatar_url)}" alt="">` : `<span>${esc(u.username.slice(0, 1).toUpperCase())}</span>`}</div>
  <dl>
    <dt>Статус</dt><dd>${esc(ROLE[u.role] || u.role)}</dd>
    <dt>На сайте с</dt><dd>${u.created_at ? fmtDate(u.created_at) : '—'}</dd>
    <dt>Правок в вики</dt><dd>${u.edits} (новых статей: ${u.created})</dd>
    <dt>Особые права</dt><dd>${u.perms.length ? '<ul style="margin:0;padding-left:1.1em">' + u.perms.map(pm => `<li><span class="wx-tag ${esc(pm.level)}">${esc(LEVEL[pm.level])}</span> ${pm.scope === 'wiki' ? 'вся вики' : pm.scope === 'section' ? `раздел <a href="${esc(secUrl(pm.target))}">${esc(pm.title || pm.target)}</a>` : `статья <a href="${esc(artUrl(pm.target))}">${esc(pm.title || pm.target)}</a>`}</li>`).join('') + '</ul>' : (u.role === 'admin' || u.role === 'owner' ? 'всё (администратор)' : u.role === 'editor' ? 'вся вики (редактор)' : 'нет')}</dd>
    <dt>Профиль</dt><dd><a href="/forum/#user-${encodeURIComponent(u.username)}">на форуме</a></dd>
  </dl>
</div>
<div class="wx-body" id="usBody"></div>
<h2 class="wx-sec-h" style="clear:both;margin-top:24px;border-bottom:1px solid var(--line);padding-bottom:4px" id="contribs">Вклад участника</h2>
<ul class="wx-hist">${u.recent.length ? u.recent.map(r => `<li>${fmtDT(r.created_at)} · <a href="${esc(artUrl(r.article_id))}">${esc(r.title)}</a> (<a href="${esc(link({ a: r.article_id, action: 'history', rev: r.id }))}">версия</a>) · <span class="act">${esc(ACT[r.action] || r.action)}</span>${r.summary ? ` <span class="sum">— ${esc(r.summary)}</span>` : ''}</li>`).join('') : '<li class="wx-muted">Правок пока нет.</li>'}</ul>
${u.edits > u.recent.length ? `<p><a href="${esc(link({ p: 'contribs', user: u.username }))}">Все правки участника (${u.edits})</a></p>` : ''}`;
        const body = $('usBody');
        if (u.content && u.content.trim()) { body.innerHTML = M.sanitize(u.content); enhance(body, { toc: true }); }
        else body.innerHTML = `<p class="wx-muted">Участник пока ничего о себе не написал.</p>${own ? `<a class="wx-btn" href="${esc(link({ u: u.username, action: 'edit' }))}">Рассказать о себе</a>` : ''}`;
    }

    async function viewUserEdit(name) {
        if (!me || (me.username.toLowerCase() !== name.toLowerCase() && me.role !== 'admin')) { page.innerHTML = '<div class="wx-note err">Свою страницу участника правит только её владелец.</div>'; return; }
        const u = await Auth.rpc('wiki_user', { p_username: name });
        if (!u) { page.innerHTML = '<div class="wx-note">Такого участника нет.</div>'; return; }
        setTitle('Правка: Участник:' + u.username);
        page.innerHTML = userTabs(u.username, 'edit', true) + `<h1 class="wx-h1">Правка страницы: Участник:${esc(u.username)}</h1>
<p class="wx-muted wx-small" style="margin-top:8px">Расскажите о себе: чем занимаетесь в вики, какие статьи пишете. Эту страницу можете править только вы.</p>
<div id="ueText"></div><div id="ueErr" class="wx-note err" hidden style="margin-top:10px"></div>
<div class="wx-row"><button type="button" class="wx-btn wx-pri" id="ueSave"><i class="ph ph-check"></i> Сохранить</button><a class="wx-btn" href="${esc(userUrl(u.username))}">Отмена</a></div>`;
        const ed = textEditor($('ueText'), u.content || '', () => { dirty = true; });
        $('ueSave').onclick = async () => {
            const btn = $('ueSave');
            btn.disabled = true;
            try {
                await Auth.rpc('wiki_user_page_save', { p_token: Auth.token, p_username: u.username, p_content: ed.getHtml() });
                dirty = false;
                toast('Страница сохранена');
                go(userUrl(u.username));
            } catch (e) { $('ueErr').textContent = e.message; $('ueErr').hidden = false; }
            finally { btn.disabled = false; }
        };
    }

    async function viewUsers() {
        setTitle('Участники');
        page.innerHTML = '<h1 class="wx-h1">Участники вики</h1><p class="wx-muted wx-small" style="margin-top:8px">Администраторы, редакторы и все, кто правил вики или получил права.</p><div id="usList" class="wx-muted">Загрузка…</div>';
        const rows = await Auth.rpc('wiki_users');
        $('usList').classList.remove('wx-muted');
        $('usList').innerHTML = `<div class="wx-scroll"><table class="wx-table"><thead><tr><th>Участник</th><th>Статус</th><th>Правок</th><th>Последняя правка</th><th>Особых прав</th></tr></thead><tbody>${rows.map(r =>
            `<tr><td>${userLink(r.username)} · <a class="wx-small" href="${esc(link({ u: r.username, talk: 1 }))}">обсуждение</a></td><td>${esc(ROLE[r.role] || r.role)}</td><td>${r.edits}</td><td>${r.last_edit ? fmtDate(r.last_edit) : '—'}</td><td>${r.perms || '—'}</td></tr>`).join('')}</tbody></table></div>`;
    }

    async function viewRecent(p) {
        setTitle('Свежие правки');
        // Фильтры как в Википедии: участник, тип правки, скрыть перенос из Википедии, скрыть свои, сколько показывать
        const f = { user: (p.get('user') || '').trim(), act: p.get('act') || '', limit: Math.min(500, +p.get('limit') || 200), hidewp: p.get('hidewp') === '1', hidemine: p.get('hidemine') === '1', hideminor: p.get('hideminor') === '1' };
        page.innerHTML = `<h1 class="wx-h1">Свежие правки</h1>
<form id="rcForm" class="wx-rcf">
  <label>Участник <input type="text" name="user" value="${esc(f.user)}" placeholder="любой" style="width:140px"></label>
  <label>Тип <select name="act"><option value="">все</option>${Object.entries(ACT).map(([k, v]) => `<option value="${k}"${f.act === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
  <label>Показать <select name="limit">${[50, 100, 200, 300, 500].map(n => `<option${f.limit === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  ${WPH ? '' : `<label><input type="checkbox" name="hidewp" value="1"${f.hidewp ? ' checked' : ''}> скрыть перенос из Википедии</label>`}
  <label><input type="checkbox" name="hideminor" value="1"${f.hideminor ? ' checked' : ''}> скрыть малые правки</label>
  ${me ? `<label><input type="checkbox" name="hidemine" value="1"${f.hidemine ? ' checked' : ''}> скрыть мои</label>` : ''}
  <button class="wx-btn wx-sm" type="submit">Показать</button>
</form><div id="rcList" class="wx-muted" style="margin-top:10px">Загрузка…</div>`;
        $('rcForm').onsubmit = e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            go(link({ p: 'recent', user: fd.get('user').trim(), act: fd.get('act'), limit: fd.get('limit') === '200' ? '' : fd.get('limit'), hidewp: fd.get('hidewp') ? '1' : '', hidemine: fd.get('hidemine') ? '1' : '', hideminor: fd.get('hideminor') ? '1' : '' }));
        };
        let rows;
        try { rows = await Auth.rpc('wiki_recent_page', { p_limit: 500, p_before: null, p_hide_minor: f.hideminor }); }
        catch (e) { rows = await Auth.rpc('wiki_recent', { p_limit: 300 }); }
        const ul = f.user.toLowerCase();
        rows = rows.filter(r => (!ul || String(r.edited_by || '').toLowerCase() === ul) && (!f.act || r.action === f.act) &&
            !((f.hidewp || WPH) && isWp(r.article_id)) && !(f.hidemine && me && r.edited_by === me.username)).slice(0, f.limit);
        const box = $('rcList');
        if (!box) return;
        box.classList.remove('wx-muted');
        if (!rows.length) { box.innerHTML = '<p class="wx-muted">Правок по этим условиям нет среди последних 500.</p>'; return; }
        const groups = [];
        rows.forEach(r => {
            const d = fmtDate(r.created_at);
            if (!groups.length || groups[groups.length - 1][0] !== d) groups.push([d, []]);
            groups[groups.length - 1][1].push(r);
        });
        box.innerHTML = groups.map(([d, list]) => `<h2 class="wx-sec-h" style="margin:14px 0 4px">${esc(d)}</h2><ul class="wx-hist">${list.map(r =>
            `<li>${fmtTime(r.created_at)} · ${r.action === 'create' ? '<b class="wx-newmark" title="Новая статья">Н</b> ' : ''}${S.arts[r.article_id] ? `<a href="${esc(artUrl(r.article_id))}">${esc(r.title)}</a>` : `<span class="wx-muted">${esc(r.title)}</span>`} (<a href="${esc(link({ a: r.article_id, action: 'history', rev: r.id }))}">изм.</a> | <a href="${esc(link({ a: r.article_id, action: 'history' }))}">история</a>) · ${userLink(r.edited_by)} · <span class="act">${esc(ACT[r.action] || r.action)}</span>${r.minor ? ' <b class="wx-minor" title="Малая правка">м</b>' : ''}${r.summary ? ` <span class="sum">— ${esc(r.summary)}</span>` : ''}</li>`).join('')}</ul>`).join('');
    }

    // Все статьи с меткой
    function viewTag(tag) {
        tag = String(tag || '').trim();
        setTitle('Метка: ' + tag);
        const low = tag.toLowerCase();
        const found = new Set(loadedArts().filter(a => tagsOf(a).some(x => x.toLowerCase() === low)).map(a => a.id));
        const render = more => {
            const list = [...found].map(id => S.arts[id]).filter(a => a && langShown(a.id)).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
            page.innerHTML = `<div class="wx-from"><a href="${esc(link({ p: 'search', q: tag }))}">Искать «${esc(tag)}» везде в тексте</a></div><h1 class="wx-h1"><i class="ph ph-tag"></i> Метка «${esc(tag)}»</h1>
<p class="wx-muted wx-small" style="margin-top:8px">${list.length} ${plural(list.length, 'статья', 'статьи', 'статей')} с этой меткой${more ? ' · ищу в статьях из Википедии…' : ''}</p>
${list.length ? `<ul class="wx-cols">${list.map(a => artLi(a, isWp(a.id) ? ' <span class="wx-tag">из Википедии</span>' : '')).join('')}</ul>` : more ? '' : '<p class="wx-muted">Статей с такой меткой нет.</p>'}`;
        };
        const unloaded = Object.keys(S.wpCounts || {}).length > 0 || Object.values(S.arts).some(a => isWp(a.id) && typeof a.content !== 'string');
        render(unloaded);
        if (!unloaded) return;
        const want = location.href;
        serverFind(tag, true, 300, true).then(ids => { if (location.href !== want) return; ids.forEach(id => found.add(id)); render(false); })
            .catch(() => { if (location.href === want) render(false); });
    }

    function viewSearch(q) {
        q = (q || '').trim();
        setTitle(q ? 'Поиск: ' + q : 'Поиск');
        const low = q.toLowerCase();
        const res = [];
        const textOf = a => (a._text = a._text || new DOMParser().parseFromString(a.content || '', 'text/html').body.textContent || '');
        if (low) shownArts().forEach(a => {
            const t = a.title.toLowerCase();
            const loaded = typeof a.content === 'string';
            const text = loaded ? textOf(a) : '';
            const pos = loaded ? text.toLowerCase().indexOf(low) : -1;
            const tagHit = loaded && tagsOf(a).some(x => x.toLowerCase().includes(low));
            let score = t === low ? 3 : t.includes(low) ? 2 : tagHit ? 1.5 : pos >= 0 ? 1 : 0;
            // «е» вместо «ё», опечатка, слова в другом порядке, английская раскладка
            if (score < 2 && window.Site && Site.fuzzy) { const f = Site.fuzzy(q, a.title, a.id); if (f > 0) score = Math.max(score, f >= 40 ? 2 : 1.2); }
            if (score) res.push({ a, score, tag: tagHit, snip: !loaded ? null : pos >= 0 ? text.slice(Math.max(0, pos - 60), pos + 140) : text.slice(0, 160) });
        });
        // Подсветка: экранируем по кускам, чтобы не ломать &amp; и т. п.
        const hl = s => {
            if (!low) return esc(s);
            let out = '', i = 0;
            const ls2 = s.toLowerCase();
            for (let k = ls2.indexOf(low); k >= 0; k = ls2.indexOf(low, i)) { out += esc(s.slice(i, k)) + '<b>' + esc(s.slice(k, k + low.length)) + '</b>'; i = k + low.length; }
            return out + esc(s.slice(i));
        };
        const sortRes = () => res.sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title, 'ru'));
        const item = r => `<li style="margin-bottom:12px"><a href="${esc(artUrl(r.a.id))}" style="font-size:17px">${hl(r.a.title)}</a>${isRedir(r.a) ? ' <span class="wx-muted wx-small">(перенаправление)</span>' : ''}${isWp(r.a.id) ? ' <span class="wx-tag">из Википедии</span>' : ''}${r.tag ? ' <span class="wx-tag">по метке</span>' : ''}<div class="wx-small">${r.snip === null ? '<span class="wx-muted">Найдено в тексте статьи</span>' : hl(r.snip.replace(/\s+/g, ' ')) + '…'}</div></li>`;
        const render = more => {
            sortRes();
            $('srList').innerHTML = `${q ? `<p class="wx-muted wx-small">Найдено: ${res.length}${more ? ' · ищу в статьях из Википедии…' : ''}</p>` : ''}<ul style="list-style:none;padding:0">${res.map(item).join('')}</ul>`;
        };
        page.innerHTML = `<h1 class="wx-h1">Результаты поиска</h1>
<form class="wx-row" id="srForm"><input type="search" id="srQ" value="${esc(q)}" style="max-width:420px" aria-label="Запрос"><button class="wx-btn wx-pri" type="submit">Найти</button></form>
${q && !res.some(r => r.score === 3) ? `<p>Создать статью «<a class="wx-red" href="${esc(link({ action: 'create', title: q }))}">${esc(q)}</a>»?</p>` : ''}<div id="srList"></div>`;
        $('srForm').onsubmit = e => { e.preventDefault(); go(link({ p: 'search', q: $('srQ').value.trim() })); };
        const unloaded = Object.keys(S.wpCounts || {}).length > 0 || Object.values(S.arts).some(a => isWp(a.id) && typeof a.content !== 'string');
        const want = location.href;
        render(low.length >= 3 && unloaded);
        // Текст статей из Википедии не загружен — ищем в нём на сервере
        if (low.length >= 3 && unloaded) Promise.all([serverFind(q, true, 200, true).catch(() => []), serverFind(q, true, 200)]).then(([byTag, ids]) => {
            if (location.href !== want) return;
            const have = new Set(res.map(r => r.a.id));
            byTag.forEach(id => { if (S.arts[id] && langShown(id) && !have.has(id)) { have.add(id); res.push({ a: S.arts[id], score: 1.5, tag: true, snip: null }); } });
            ids.forEach(id => { if (S.arts[id] && langShown(id) && !have.has(id)) res.push({ a: S.arts[id], score: 1, snip: null }); });
            render(false);
        }).catch(() => { if (location.href === want) render(false); });
    }

    // ---------- Шаблоны карточек ----------
    function viewTemplates(p) {
        setTitle('Шаблоны карточек');
        const mayEdit = canManage(secLevel([]));
        const editId = p.get('edit');
        if (editId !== null && mayEdit) return templateForm(editId ? S.tpls[editId] : null);
        page.innerHTML = `<h1 class="wx-h1">Шаблоны карточек</h1>
<p style="margin-top:8px">Карточка — таблица справа в начале статьи, как в Википедии. Шаблон задаёт её поля; в статье остаётся только выбрать шаблон и заполнить поля. Пустые поля не показываются.</p>
${mayEdit ? `<div class="wx-row"><a class="wx-btn wx-pri" href="${link({ p: 'templates', edit: '' })}&edit="><i class="ph ph-plus"></i> Новый шаблон</a></div>` : '<p class="wx-muted wx-small">Шаблоны меняют администраторы и редакторы вики.</p>'}
<div id="tpList"></div>`;
        const box = $('tpList');
        S.tplOrder.forEach(id => {
            const t = S.tpls[id];
            const used = Object.values(S.arts).filter(a => a.infobox && a.infobox.template === id).length;
            const wrap = document.createElement('div');
            wrap.className = 'wx-box';
            wrap.style.overflow = 'hidden';
            wrap.innerHTML = `<h3 style="font:400 22px var(--serif)">${esc(t.title)} <span class="wx-muted wx-small" style="font-family:var(--sans)">· ${t.fields.filter(f => f.t !== 'head').length} полей · используется в ${used} ${plural(used, 'статье', 'статьях', 'статьях')}</span></h3>
${mayEdit ? `<div class="wx-row"><a class="wx-btn wx-sm" href="${esc(link({ p: 'templates', edit: id }))}">Изменить</a><button type="button" class="wx-btn wx-sm wx-danger" data-del>Удалить</button></div>` : ''}`;
            const sample = { template: id, values: {} };
            t.fields.forEach(f => { if (f.t === 'text') sample.values[f.k] = '…'; });
            const ib = renderInfobox(sample, 'Пример: ' + t.title);
            if (ib) { ib.style.float = 'none'; ib.style.margin = '6px 0 0'; wrap.append(ib); }
            const del = wrap.querySelector('[data-del]');
            if (del) del.onclick = async () => {
                if (!confirm(`Удалить шаблон «${t.title}»?${used ? ' В ' + used + ' статьях карточка останется, но без названий полей из шаблона.' : ''}`)) return;
                try { await Auth.rpc('wiki_template_delete', { p_token: Auth.token, p_id: id }); await load(); toast('Шаблон удалён'); viewTemplates(new URLSearchParams()); }
                catch (e) { toast(e.message, true); }
            };
            box.append(wrap);
        });
        if (!S.tplOrder.length) box.innerHTML = '<p class="wx-muted">Шаблонов пока нет.</p>';
    }
    function templateForm(t) {
        const fields = t ? t.fields.map(f => ({ ...f })) : [{ k: 'image', l: 'Изображение', t: 'image' }, { k: 'field1', l: 'Поле', t: 'text' }];
        page.innerHTML = `<h1 class="wx-h1">${t ? 'Шаблон: ' + esc(t.title) : 'Новый шаблон карточки'}</h1>
<div class="wx-ed-side" style="margin-top:14px"><div>
<div class="wx-grid3">
  <div><label class="wx-lbl" for="tfTitle">Название *</label><input type="text" id="tfTitle" maxlength="60" value="${esc(t ? t.title : '')}" placeholder="Например: Армия"></div>
  <div><label class="wx-lbl" for="tfId">Адрес (латиница)</label><input type="text" id="tfId" maxlength="40" value="${esc(t ? t.id : '')}" ${t ? 'disabled' : ''} spellcheck="false"></div>
  <div><label class="wx-lbl" for="tfColor">Цвет заголовка</label><input type="color" id="tfColor" value="${esc(t ? t.color : '#2557c9')}" style="height:38px;width:100%;padding:2px;border:1px solid var(--line);background:var(--paper)"></div>
</div>
<h3 class="wx-sec-h" style="margin-top:16px">Поля</h3>
<p class="wx-muted wx-small">Ключ — латиницей (по нему хранится значение). Тип «Заголовок» — серая полоса-разделитель, «Картинка» — флаг, герб, фото (картинки подряд встают рядом).</p>
<div id="tfFields"></div>
<div class="wx-row"><button type="button" class="wx-btn wx-sm" id="tfAdd"><i class="ph ph-plus"></i> Поле</button><button type="button" class="wx-btn wx-sm" id="tfAddHead"><i class="ph ph-plus"></i> Заголовок-разделитель</button></div>
<div id="tfErr" class="wx-note err" hidden></div>
<div class="wx-row"><button type="button" class="wx-btn wx-pri" id="tfSave">${t ? 'Сохранить' : 'Создать шаблон'}</button><a class="wx-btn" href="${link({ p: 'templates' })}">Отмена</a></div>
</div><div id="tfPreview"></div></div>`;
        let idTouched = !!t;
        $('tfId').oninput = () => { idTouched = true; };
        $('tfTitle').oninput = () => { if (!idTouched) $('tfId').value = M.slug($('tfTitle').value).slice(0, 40); preview(); };
        $('tfColor').oninput = preview;
        function preview() {
            const id = '__preview';
            S.tpls[id] = { id, title: $('tfTitle').value, color: $('tfColor').value, fields };
            const values = {};
            fields.forEach(f => { if (f.t === 'text') values[f.k] = '…'; });
            const ib = renderInfobox({ template: id, values }, $('tfTitle').value || 'Шаблон');
            delete S.tpls[id];
            const box = $('tfPreview');
            box.innerHTML = '<div class="wx-muted wx-small" style="margin-bottom:4px">Пример карточки:</div>';
            if (ib) box.append(ib);
        }
        function render() {
            const box = $('tfFields');
            box.innerHTML = '';
            fields.forEach((f, i) => {
                const row = document.createElement('div');
                row.className = 'wx-tf-row';
                row.innerHTML = `<input type="text" maxlength="40" placeholder="ключ" spellcheck="false" aria-label="Ключ">
<input type="text" maxlength="60" placeholder="Подпись" aria-label="Подпись">
<select aria-label="Тип"><option value="text">Текст</option><option value="image">Картинка</option><option value="head">Заголовок</option></select>
<span style="display:flex;gap:2px"><button type="button" class="wx-btn wx-sm" data-up title="Выше">↑</button><button type="button" class="wx-btn wx-sm" data-down title="Ниже">↓</button><button type="button" class="wx-btn wx-sm wx-danger" data-del title="Удалить">×</button></span>`;
                const [k, l, ty] = row.querySelectorAll('input, select');
                k.value = f.k; l.value = f.l; ty.value = f.t;
                k.oninput = () => { f.k = k.value.trim().toLowerCase(); };
                l.oninput = () => { f.l = l.value; if (!f.k || f._auto) { f.k = M.slug(l.value).slice(0, 40) || ''; f._auto = true; k.value = f.k; } preview(); };
                ty.onchange = () => { f.t = ty.value; preview(); };
                row.querySelector('[data-up]').onclick = () => { if (i) { fields.splice(i - 1, 0, fields.splice(i, 1)[0]); render(); } };
                row.querySelector('[data-down]').onclick = () => { if (i < fields.length - 1) { fields.splice(i + 1, 0, fields.splice(i, 1)[0]); render(); } };
                row.querySelector('[data-del]').onclick = () => { fields.splice(i, 1); render(); };
                box.append(row);
            });
            preview();
        }
        $('tfAdd').onclick = () => { fields.push({ k: '', l: '', t: 'text', _auto: true }); render(); };
        $('tfAddHead').onclick = () => { fields.push({ k: 'h' + Date.now().toString(36).slice(-4), l: 'Раздел карточки', t: 'head' }); render(); };
        $('tfSave').onclick = async () => {
            const err = $('tfErr');
            err.hidden = true;
            const clean = fields.map(f => ({ k: f.k, l: String(f.l || '').trim(), t: f.t }));
            const keys = clean.map(f => f.k);
            const bad = clean.find(f => !/^[a-z0-9_]{1,40}$/.test(f.k) || !f.l);
            if (bad) { err.textContent = `Поле «${bad.l || bad.k || '?'}»: нужна подпись и ключ латиницей (a-z, 0-9, _)`; err.hidden = false; return; }
            if (new Set(keys).size !== keys.length) { err.textContent = 'Ключи полей не должны повторяться'; err.hidden = false; return; }
            try {
                await Auth.rpc('wiki_template_save', { p_token: Auth.token, p_id: t ? t.id : $('tfId').value.trim(), p_title: $('tfTitle').value.trim(), p_color: $('tfColor').value, p_fields: clean, p_create: !t });
                await load();
                toast('Шаблон сохранён');
                go(link({ p: 'templates' }));
            } catch (e) { err.textContent = e.message; err.hidden = false; }
        };
        render();
    }

    // ---------- Выбор участника: свой выпадающий список с поиском ----------
    function userPicker(input, loadUsers, already) {
        const wrap = document.createElement('div');
        wrap.className = 'wx-pick';
        input.replaceWith(wrap);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wx-pick-btn';
        btn.tabIndex = -1;
        btn.setAttribute('aria-label', 'Показать всех участников');
        btn.innerHTML = '<i class="ph ph-caret-down"></i>';
        const box = document.createElement('div');
        box.className = 'wx-pick-list';
        box.id = input.id + '_list';
        box.setAttribute('role', 'listbox');
        box.hidden = true;
        wrap.append(input, btn, box);
        input.setAttribute('role', 'combobox');
        input.setAttribute('aria-autocomplete', 'list');
        input.setAttribute('aria-controls', box.id);
        input.setAttribute('aria-expanded', 'false');
        let users = null, shown = [], idx = -1;
        const ROLE_SHORT = { editor: 'редактор', banned: 'заблокирован' };
        function open() {
            if (!users) {
                box.innerHTML = '<div class="wx-pick-empty">Загрузка…</div>';
                box.hidden = false;
                loadUsers().then(l => { users = l; if (!box.hidden) render(); })
                    .catch(() => { box.innerHTML = '<div class="wx-pick-empty">Не удалось загрузить список</div>'; });
                return;
            }
            render();
        }
        function close() { box.hidden = true; input.setAttribute('aria-expanded', 'false'); idx = -1; }
        function render() {
            const q = input.value.trim().toLowerCase();
            shown = users.filter(u => !q || u.username.toLowerCase().includes(q))
                .sort((a, b) => (q ? (a.username.toLowerCase().startsWith(q) ? 0 : 1) - (b.username.toLowerCase().startsWith(q) ? 0 : 1) : 0) || a.username.localeCompare(b.username, 'ru'))
                .slice(0, 60);
            idx = shown.length && q ? 0 : -1;
            const hl = name => {
                if (!q) return esc(name);
                const i = name.toLowerCase().indexOf(q);
                return esc(name.slice(0, i)) + '<mark>' + esc(name.slice(i, i + q.length)) + '</mark>' + esc(name.slice(i + q.length));
            };
            box.innerHTML = shown.length ? shown.map((u, i) => {
                const lvl = already && already[u.username.toLowerCase()];
                const meta = lvl ? 'сейчас: ' + LEVEL[lvl].toLowerCase() : [ROLE_SHORT[u.role], u.posts ? u.posts + ' ' + plural(u.posts, 'сообщение', 'сообщения', 'сообщений') : ''].filter(Boolean).join(' · ');
                return `<button type="button" class="wx-pick-item${i === idx ? ' on' : ''}" role="option" data-i="${i}">` +
                    `<span class="wx-pick-av">${u.avatar_url && /^https:/.test(u.avatar_url) ? `<img src="${esc(u.avatar_url)}" alt="" loading="lazy">` : esc(u.username.slice(0, 1).toUpperCase())}</span>` +
                    `<span class="wx-pick-name">${hl(u.username)}</span><span class="wx-pick-meta">${esc(meta)}</span></button>`;
            }).join('') : '<div class="wx-pick-empty">Никого не найдено</div>';
            box.hidden = false;
            input.setAttribute('aria-expanded', 'true');
        }
        function pick(i) {
            const u = shown[i];
            if (!u) return;
            input.value = u.username;
            close();
            input.focus();
        }
        function move(d) {
            if (!shown.length) return;
            idx = (idx + d + shown.length) % shown.length;
            box.querySelectorAll('.wx-pick-item').forEach((el, i) => {
                el.classList.toggle('on', i === idx);
                if (i === idx) el.scrollIntoView({ block: 'nearest' });
            });
        }
        input.addEventListener('focus', open);
        input.addEventListener('click', () => { if (box.hidden) open(); });
        input.addEventListener('input', () => (users ? render() : open()));
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown') { e.preventDefault(); if (box.hidden) open(); else move(1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
            else if (e.key === 'Enter' && !box.hidden && idx >= 0) { e.preventDefault(); pick(idx); }
            else if (e.key === 'Escape' && !box.hidden) { e.preventDefault(); close(); }
            else if (e.key === 'Tab') close();
        });
        btn.addEventListener('click', () => { if (box.hidden) { input.focus(); open(); } else close(); });
        box.addEventListener('mousedown', e => e.preventDefault());
        box.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) pick(+b.dataset.i); });
        document.addEventListener('mousedown', function outside(e) {
            if (!document.body.contains(wrap)) { document.removeEventListener('mousedown', outside); return; }
            if (!wrap.contains(e.target)) close();
        });
    }

    // ---------- Права ----------
    let usersCache = null;
    async function viewRights(scope, target) {
        let title, lvl, head;
        if (scope === 'article') {
            const a = S.arts[target];
            if (!a) return viewMissing(target);
            title = a.title; lvl = artLevel(target) || 'none';
            if (me && me.role !== 'admin' && a.protected) lvl = 'none';
            head = artTabs(target, 'rights') + `<h1 class="wx-h1">Права: ${esc(a.title)}</h1>`;
        } else if (scope === 'section') {
            const s = S.secs[target];
            if (!s) return viewSection(target);
            title = s.title; lvl = secLevel([target]);
            head = tabs([['Раздел', secUrl(target), true]], [['Читать', secUrl(target), false], canManage(lvl) ? ['Изменить', link({ s: target, action: 'edit' }), false] : null, ['Права', link({ s: target, action: 'rights' }), true]]) +
                `<h1 class="wx-h1">Права раздела «${esc(s.title)}»</h1>`;
        } else {
            title = 'вся вики'; lvl = me && me.role === 'admin' ? 'admin' : 'none';
            head = '<h1 class="wx-h1">Права на всю вики</h1>';
        }
        setTitle('Права: ' + title);
        const mine = S.perms.filter(p => p.scope === scope && p.target === (scope === 'wiki' ? '' : target));
        const inherited = [];
        if (scope === 'section') chain(target).slice(1).forEach(c => S.perms.filter(p => p.scope === 'section' && p.target === c.id).forEach(p => inherited.push([p, 'раздел «' + c.title + '»', secUrl(c.id)])));
        if (scope === 'article') S.arts[target].sections.forEach(sid => chain(sid).forEach(c => S.perms.filter(p => p.scope === 'section' && p.target === c.id).forEach(p => inherited.push([p, 'раздел «' + c.title + '»', secUrl(c.id)]))));
        if (scope !== 'wiki') S.perms.filter(p => p.scope === 'wiki').forEach(p => inherited.push([p, 'вся вики', link({ p: 'rights' })]));
        const manage = scope === 'wiki' ? lvl === 'admin' : canManage(lvl);
        const row = (p, src, href) => `<tr><td>${userLink(p.username)}</td><td><span class="wx-tag ${esc(p.level)}">${esc(LEVEL[p.level])}</span></td><td>${src ? `<a href="${esc(href)}">${esc(src)}</a>` : 'здесь'}</td><td>${userLink(p.granted_by)}${p.created_at ? ' · ' + fmtDate(p.created_at) : ''}</td>${src === null && manage ? `<td><button type="button" class="wx-btn wx-sm" data-rm="${esc(p.username)}">Снять</button></td>` : (manage ? '<td></td>' : '')}</tr>`;
        page.innerHTML = head + `
<div class="wx-note" style="margin-top:12px">
  <b>Как это работает.</b> Читать могут все. Править по умолчанию могут только администраторы и редакторы вики.
  Остальным право выдаётся на всю вики, на раздел (действует и на все подразделы) или на одну статью.
  «Управляет» — может править, создавать подразделы и выдавать права внутри. «Запрет» сильнее разрешений выше по дереву.
  ${scope === 'article' ? 'Право на саму статью сильнее прав раздела. Защищённую статью правят только администраторы.' : ''}
  Без права можно только предложить правку — её проверят.
</div>
${scope === 'article' && me && me.role === 'admin' ? `<div class="wx-row"><button type="button" class="wx-btn" id="rtProtect"><i class="ph ph-lock-simple${S.arts[target].protected ? '-open' : ''}"></i> ${S.arts[target].protected ? 'Снять защиту' : 'Защитить статью (только администраторы)'}</button></div>` : ''}
<h2 class="wx-sec-h" style="margin-top:16px">Права ${scope === 'wiki' ? 'на всю вики' : scope === 'section' ? 'на этот раздел' : 'на эту статью'}</h2>
<div class="wx-scroll"><table class="wx-table"><thead><tr><th>Участник</th><th>Право</th><th>Откуда</th><th>Выдал</th>${manage ? '<th></th>' : ''}</tr></thead><tbody>
${mine.map(p => row(p, null)).join('') || `<tr><td colspan="${manage ? 5 : 4}" class="wx-muted">Особых прав нет</td></tr>`}</tbody></table></div>
${inherited.length ? `<h2 class="wx-sec-h" style="margin-top:16px">Действуют сверху</h2><div class="wx-scroll"><table class="wx-table"><thead><tr><th>Участник</th><th>Право</th><th>Откуда</th><th>Выдал</th></tr></thead><tbody>${inherited.map(([p, src, href]) => row(p, src, href).replace(/<td><\/td><\/tr>$/, '</tr>')).join('')}</tbody></table></div>` : ''}
${manage ? `<form class="wx-box" id="rtForm"><h3>Выдать право</h3>
  <div class="wx-grid3">
    <div><label class="wx-lbl" for="rtUser">Участник (ник)</label><input type="text" id="rtUser" autocomplete="off" spellcheck="false" placeholder="Начните вводить ник…" required></div>
    <div><label class="wx-lbl" for="rtLevel">Право</label><select id="rtLevel"><option value="edit">Может править</option><option value="manage">Управляет</option><option value="deny">Запрет</option></select></div>
    <div style="align-self:end"><button type="submit" class="wx-btn wx-pri" style="width:100%">Выдать</button></div>
  </div>
  <p class="wx-muted wx-small" style="margin:6px 0 0">Если у участника уже есть право здесь — оно заменится. Права администраторов не настраиваются. Участник получит уведомление.</p>
</form>` : '<p class="wx-muted wx-small">Менять права здесь могут администраторы и те, кто управляет этим разделом или статьёй.</p>'}`;
        const set = async (user, level) => {
            try {
                await Auth.rpc('wiki_perm_set', { p_token: Auth.token, p_scope: scope, p_target: scope === 'wiki' ? '' : target, p_username: user, p_level: level });
                await load();
                toast(level ? 'Право выдано' : 'Право снято');
                viewRights(scope, target);
            } catch (e) { toast(e.message, true); }
        };
        page.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { if (confirm(`Снять право у ${b.dataset.rm}?`)) set(b.dataset.rm, null); });
        const form = $('rtForm');
        if (form) {
            form.onsubmit = e => { e.preventDefault(); const u = $('rtUser').value.trim(); if (u) set(u, $('rtLevel').value); };
            const here = {};
            mine.forEach(p => { here[p.username.toLowerCase()] = p.level; });
            userPicker($('rtUser'), () => (usersCache ? Promise.resolve(usersCache) : Auth.rpc('users_list').then(r => (usersCache = r)))
                .then(list => list.filter(u => u.role !== 'admin' && u.role !== 'owner' && (!me || u.username !== me.username))), here);
        }
        const pr = $('rtProtect');
        if (pr) pr.onclick = async () => {
            try { await Auth.rpc('wiki_protect', { p_token: Auth.token, p_id: target, p_on: !S.arts[target].protected }); await load(); toast(S.arts[target].protected ? 'Статья защищена' : 'Защита снята'); viewRights(scope, target); }
            catch (e) { toast(e.message, true); }
        };
    }

    // ---------- Предложения: проверка (можно принять часть правки) и свои ----------
    const SG_STATUS = { pending: 'на проверке', approved: 'принято', partial: 'принято частично', rejected: 'отклонено', withdrawn: 'отозвано' };
    function sgKind(s) {
        if (s.kind === 'section') return { icon: 'ph-folder-simple-plus', label: (s.sec_kind === 'media' ? 'медиа-' : '') + (s.sec_parent ? 'подраздел' : 'раздел') };
        if (s.kind === 'media') return { icon: 'ph-film-strip', label: 'видео' };
        return { icon: s.is_new ? 'ph-file-plus' : 'ph-pencil-simple', label: s.is_new ? 'новая статья' : 'правка статьи' };
    }
    const sgTarget = s => s.kind === 'section' ? secUrl(s.article_id) : s.kind === 'media' ? secUrl(s.sec_parent) : artUrl(s.article_id);
    // Дерево: то, что написано внутри предложенного раздела, — под ним
    function sgTree(items) {
        const byId = new Map(items.map(x => [x.id, x]));
        const kids = new Map();
        const roots = [];
        items.forEach(x => {
            if (x.parent_sugg && byId.has(x.parent_sugg)) { if (!kids.has(x.parent_sugg)) kids.set(x.parent_sugg, []); kids.get(x.parent_sugg).push(x); }
            else roots.push(x);
        });
        return { roots, byId, kids: id => kids.get(id) || [] };
    }
    const sgCount = (s, T, onlyPending) => T.kids(s.id).reduce((n, c) => n + (onlyPending && c.status !== 'pending' ? 0 : 1) + sgCount(c, T, onlyPending), 0);
    function sgNode(s, T, item) {
        const wrap = document.createElement('div');
        wrap.className = 'wx-sg';
        wrap.append(item(s, T));
        const kids = T.kids(s.id);
        if (kids.length) {
            const k = document.createElement('div');
            k.className = 'wx-sg-kids';
            kids.forEach(c => k.append(sgNode(c, T, item)));
            wrap.append(k);
        }
        return wrap;
    }
    // Где окажется раздел или видео: существующий раздел, предложенный раздел или верх вики
    function sgWhere(secId, T) {
        if (!secId) return 'верхний уровень вики';
        if (S.secs[secId]) return `<a href="${esc(secUrl(secId))}">${esc(chain(secId).reverse().map(c => c.title).join(' › '))}</a>`;
        const ps = [...T.byId.values()].find(x => x.kind === 'section' && x.article_id === secId);
        return ps ? `предложенный раздел «${esc(ps.title)}»` : `${esc(secId)} (раздела нет)`;
    }

    // Части правки статьи, которые можно принять по отдельности: название, разделы, карточка, куски текста
    function blocksOf(html) {
        const t = document.createElement('template');
        t.innerHTML = html || '';
        const out = [];
        t.content.childNodes.forEach(n => {
            if (n.nodeType === 1) out.push(n.outerHTML);
            else if (n.nodeType === 3 && n.textContent.trim()) out.push(esc(n.textContent));
        });
        return out;
    }
    const ibText = ib => !ib ? '' : [ib.header ? 'Заголовок: ' + ib.header : '', ...Object.entries(ib.values || {}).map(([k, v]) => `${(ib.labels || {})[k] || k}: ${v}`),
        ...(ib.rows || []).map(r => `${r[0]}: ${r[1]}`)].filter(Boolean).join('\n') || '(пустая)';
    function sgParts(s, cur) {
        const parts = [], seq = [];
        const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
        const secTitles = arr => (arr || []).map(x => S.secs[x] ? S.secs[x].title : x).join(', ') || '—';
        if (cur && cur.title !== s.title) parts.push({ type: 'title', label: 'Название', del: [cur.title], add: [s.title] });
        if (cur && !same(cur.sections, s.sections)) parts.push({ type: 'sections', label: 'Разделы', del: [secTitles(cur.sections)], add: [secTitles(s.sections)] });
        if (!same(cur ? cur.infobox : null, s.infobox)) parts.push({ type: 'infobox', label: 'Карточка', del: cur && cur.infobox ? [ibText(cur.infobox)] : [], add: s.infobox ? [ibText(s.infobox)] : [] });
        const ob = blocksOf(cur ? cur.content : ''), nb = blocksOf(s.content);
        const ops = diffLines(ob, nb) || ob.map(b => ['-', b]).concat(nb.map(b => ['+', b]));
        let h = null, prev = '';
        const put = p => { parts.push(p); seq.push({ part: p }); };
        const flush = () => {
            if (!h) return;
            if (h.del.length && h.add.length) put(h);
            else (h.del.length ? h.del : h.add).forEach((b, i) => put({ type: 'text', del: h.del.length ? [b] : [], add: h.add.length ? [b] : [], ctx: i ? '' : h.ctx }));
            h = null;
        };
        ops.forEach(([op, b]) => {
            if (op === '=') { flush(); seq.push({ eq: b }); prev = b; return; }
            if (!h) h = { type: 'text', del: [], add: [], ctx: prev };
            (op === '-' ? h.del : h.add).push(b);
        });
        flush();
        return { parts, seq };
    }
    function sgMerge(s, cur, P) {
        const on = p => !p || p.on !== false;
        const pick = type => P.parts.find(p => p.type === type);
        const html = [];
        P.seq.forEach(x => { if (x.eq !== undefined) html.push(x.eq); else html.push(...(on(x.part) ? x.part.add : x.part.del)); });
        return {
            title: !cur || on(pick('title')) ? s.title : cur.title,
            sections: !cur || on(pick('sections')) ? s.sections : cur.sections,
            infobox: on(pick('infobox')) ? s.infobox : (cur ? cur.infobox : null),
            content: html.join('\n')
        };
    }
    function partHtml(p, i) {
        const lines = [];
        const oneLine = t => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > 90 ? t.slice(0, 90) + '…' : t; };
        const show = (arr, cls, sign) => arr.forEach(b => (p.type === 'text' ? M.htmlToWiki(b).trim() : String(b)).split('\n')
            .forEach(l => lines.push(`<div class="${cls}">${sign} ${esc(l) || ' '}</div>`)));
        if (p.ctx) lines.push(`<div class="gap">  … ${esc(oneLine(M.htmlToWiki(p.ctx)))}</div>`);
        show(p.del, 'del', '-');
        show(p.add, 'add', '+');
        const what = p.label || (p.add.length && p.del.length ? 'замена текста' : p.add.length ? 'добавлен текст' : 'удалён текст');
        return `<div class="wx-part"><label><input type="checkbox" data-part="${i}" checked> Принять: ${esc(what)}</label><div class="wx-diff">${lines.join('')}</div></div>`;
    }
    function sgSecList(s, T) {
        return (s.sections || []).map(x => S.secs[x] ? `<a href="${esc(secUrl(x))}">${esc(S.secs[x].title)}</a>` : sgWhere(x, T)).join(', ') || 'без раздела';
    }

    function sgReviewItem(s, T) {
        const k = sgKind(s);
        const blocked = !!(s.parent_sugg && T.byId.has(s.parent_sugg));
        const cur = s.kind === 'article' ? S.arts[s.article_id] || null : null;
        const nKids = sgCount(s, T);
        const d = document.createElement('details');
        d.className = 'wx-box wx-sg-item';
        d.innerHTML = `<summary><i class="ph ${k.icon}"></i> <b>${esc(s.title)}</b> · ${k.label} · ${esc(s.author)} · ${fmtDT(s.created_at)}</summary>
${s.comment ? `<p class="wx-note" style="margin:8px 0 0">💬 ${esc(s.comment)}</p>` : ''}
<div class="wx-row">
  <button type="button" class="wx-btn wx-pri wx-sm" data-ok${blocked ? ' disabled title="Сначала примите раздел, в котором это написано"' : ''}><i class="ph ph-check"></i> <span>Принять</span></button>
  ${nKids ? `<button type="button" class="wx-btn wx-sm" data-all${blocked ? ' disabled' : ''}><i class="ph ph-checks"></i> Принять со всем внутри (${nKids})</button>` : ''}
  <button type="button" class="wx-btn wx-sm" data-no><i class="ph ph-x"></i> Отклонить${nKids ? ' всё' : ''}</button>
  ${cur ? `<a class="wx-btn wx-sm" href="${esc(artUrl(s.article_id))}" target="_blank">Текущая версия</a>` : ''}
</div>
${blocked ? '<p class="wx-small wx-muted" style="margin:0 0 8px">Написано внутри предложенного раздела — принять можно после него.</p>' : ''}
<div data-body></div>`;
        const okBtn = d.querySelector('[data-ok]');
        let P = null;
        const updateOk = () => {
            if (!P) return;
            const n = P.parts.length, on = P.parts.filter(p => p.on !== false).length;
            okBtn.querySelector('span').textContent = on === n ? 'Принять' : `Принять выбранное (${on} из ${n})`;
            okBtn.disabled = blocked || (n > 0 && on === 0);
        };
        const act = async fn => {
            const btns = [...d.querySelectorAll('button')];
            const was = btns.map(b => b.disabled);
            btns.forEach(b => { b.disabled = true; });
            try { toast(await fn()); await load(); refreshCount(); viewSuggestions(); }
            catch (e) {
                toast(e.message, true);
                if (e.reload) { await load(); refreshCount(); viewSuggestions(); return; }
                btns.forEach((b, i) => { b.disabled = was[i]; });
                updateOk();
            }
        };
        d.addEventListener('toggle', () => {
            if (!d.open || d.dataset.done) return;
            d.dataset.done = 1;
            const body = d.querySelector('[data-body]');
            if (s.kind === 'section') {
                body.innerHTML = `<div class="wx-small">Где: ${sgWhere(s.sec_parent, T)} · адрес: <code>${esc(s.article_id)}</code> · внутри: ${s.sec_kind === 'media' ? 'видео' : 'статьи'}</div><div class="wx-body" data-desc style="margin-top:8px"></div>`;
                const dd = body.querySelector('[data-desc]');
                if (s.description) { dd.innerHTML = M.wikiToHtml(s.description); enhance(dd); } else dd.remove();
                return;
            }
            if (s.kind === 'media') {
                body.innerHTML = `<div class="wx-small" style="margin-bottom:8px">Раздел: ${sgWhere(s.sec_parent, T)}</div>`;
                const g = document.createElement('div');
                g.className = 'wx-media';
                g.append(mediaCard({ title: s.title, url: s.url, description: s.description }));
                body.append(g);
                return;
            }
            P = sgParts(s, cur);
            const changed = cur && s.created_at && cur.updated_at && new Date(cur.updated_at) > new Date(s.created_at);
            body.innerHTML = (cur ? '' : `<div class="wx-small" style="margin-bottom:6px">Разделы: ${sgSecList(s, T)}</div>`) +
                (changed ? '<div class="wx-note warn">Статью меняли после того, как предложили эту правку. Сравнение — с текущей версией: если часть правки откатывает чужие изменения, снимите с неё галочку.</div>' : '') +
                (P.parts.length
                    ? `<p class="wx-small wx-muted" style="margin:0 0 6px">${cur ? 'Изменения по сравнению с текущей версией' : 'Текст новой статьи'} по частям. Снимите галочку с того, что не нужно принимать. <button type="button" class="wx-linkbtn" data-allon>Выбрать всё</button> · <button type="button" class="wx-linkbtn" data-alloff>Снять всё</button></p>` +
                      P.parts.map(partHtml).join('')
                    : '<p class="wx-muted">Нет различий с текущей версией.</p>') +
                '<div class="wx-row"><button type="button" class="wx-btn wx-sm" data-prev><i class="ph ph-eye"></i> Как будет выглядеть</button></div><div data-prevbox></div>';
            body.querySelectorAll('[data-part]').forEach(cb => cb.onchange = () => { P.parts[+cb.dataset.part].on = cb.checked; updateOk(); });
            const setAll = v => { body.querySelectorAll('[data-part]').forEach(cb => { cb.checked = v; P.parts[+cb.dataset.part].on = v; }); updateOk(); };
            const on1 = body.querySelector('[data-allon]'), off1 = body.querySelector('[data-alloff]');
            if (on1) on1.onclick = () => setAll(true);
            if (off1) off1.onclick = () => setAll(false);
            body.querySelector('[data-prev]').onclick = () => {
                const mg = sgMerge(s, cur, P);
                const box = body.querySelector('[data-prevbox]');
                box.className = 'wx-body wx-box';
                box.innerHTML = `<h2 style="margin-top:0">${esc(mg.title)}</h2>` + M.sanitize(mg.content);
                enhance(box);
                const ib = renderInfobox(mg.infobox, mg.title);
                if (ib) box.querySelector('h2').after(ib);
            };
        });
        okBtn.onclick = () => act(async () => {
            const args = { p_token: Auth.token, p_id: s.id, p_approve: true };
            if (P && P.parts.some(p => p.on === false)) {
                const mg = sgMerge(s, cur, P);
                Object.assign(args, { p_title: mg.title, p_sections: mg.sections, p_infobox: mg.infobox, p_content: mg.content, p_partial: true });
            }
            await Auth.rpc('wiki_suggestion_review', args);
            return args.p_partial ? 'Принято частично' : 'Принято';
        });
        const all = d.querySelector('[data-all]');
        if (all) all.onclick = () => {
            if (!confirm(`Принять «${s.title}» и всё, что внутри (${nKids})?`)) return;
            act(async () => {
                const order = [];
                const walk = x => { order.push(x); T.kids(x.id).forEach(walk); };
                walk(s);
                let n = 0;
                try { for (const x of order) { await Auth.rpc('wiki_suggestion_review', { p_token: Auth.token, p_id: x.id, p_approve: true }); n++; } }
                catch (e) { e.reload = n > 0; if (n) e.message = `Принято ${n} из ${order.length}, дальше ошибка: ${e.message}`; throw e; }
                return `Принято: ${n}`;
            });
        };
        d.querySelector('[data-no]').onclick = () => {
            if (!confirm(nKids ? `Отклонить «${s.title}» вместе со всем, что написано внутри (${nKids})?` : 'Отклонить предложение?')) return;
            act(async () => { await Auth.rpc('wiki_suggestion_review', { p_token: Auth.token, p_id: s.id, p_approve: false }); return 'Отклонено'; });
        };
        return d;
    }

    async function viewSuggestions() {
        setTitle('Предложения правок');
        page.innerHTML = `<h1 class="wx-h1">Предложения правок</h1><p class="wx-muted wx-small" style="margin-top:8px">Правки, новые статьи, разделы и видео от участников, которые вы можете принять.
Правку статьи можно принять частично: откройте её и снимите галочки с ненужных частей. То, что написано внутри предложенного раздела, показано под ним:
можно принять раздел, а что-то внутри — отклонить или оставить на потом.</p><div id="sgList" class="wx-muted">Загрузка…</div>`;
        if (!me) { $('sgList').innerHTML = 'Войдите в аккаунт.'; return; }
        let items;
        try { items = await Auth.rpc('wiki_suggestions_list', { p_token: Auth.token }); }
        catch (e) { $('sgList').textContent = e.message; return; }
        await Promise.all(items.filter(x => x.kind === 'article' && S.arts[x.article_id]).map(x => ensureContent(x.article_id).catch(() => {})));
        const box = $('sgList');
        if (!box) return;
        box.classList.remove('wx-muted');
        if (!items.length) { box.innerHTML = '<p class="wx-muted">Новых предложений нет.</p>'; return; }
        const T = sgTree(items);
        box.innerHTML = '';
        T.roots.forEach(s => box.append(sgNode(s, T, sgReviewItem)));
    }

    function sgMyItem(s, T) {
        const k = sgKind(s);
        const pending = s.status === 'pending';
        const done = s.status === 'approved' || s.status === 'partial';
        const el = document.createElement('div');
        el.className = 'wx-box wx-sg-item';
        el.innerHTML = `<div><i class="ph ${k.icon}"></i> <b>${done ? `<a href="${esc(sgTarget(s))}">${esc(s.title)}</a>` : esc(s.title)}</b> · ${k.label} · ${fmtDT(s.created_at)}
 <span class="wx-sg-st st-${esc(s.status)}">${esc(SG_STATUS[s.status] || s.status)}</span>${s.reviewed_by && s.status !== 'pending' && s.status !== 'withdrawn' ? ` <span class="wx-muted wx-small">— ${esc(s.reviewed_by)}</span>` : ''}</div>
${s.kind === 'section' ? `<div class="wx-small wx-muted">Где: ${sgWhere(s.sec_parent, T)} · внутри: ${s.sec_kind === 'media' ? 'видео' : 'статьи'}</div>` : ''}
${s.kind === 'media' ? `<div class="wx-small wx-muted">Раздел: ${sgWhere(s.sec_parent, T)} · <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(videoOf(s.url).name)} ↗</a></div>` : ''}
${s.kind === 'article' && s.parent_sugg ? `<div class="wx-small wx-muted">Разделы: ${sgSecList(s, T)}</div>` : ''}
${pending ? `<div class="wx-row" style="margin-bottom:0">${s.kind === 'section'
        ? `<a class="wx-btn wx-sm" href="${esc(link({ p: 'newsection', ps: s.id }))}"><i class="ph ph-plus"></i> Подраздел</a>` +
          (s.sec_kind === 'media' ? '<button type="button" class="wx-btn wx-sm" data-vid><i class="ph ph-plus"></i> Видео</button>'
                                  : `<a class="wx-btn wx-sm" href="${esc(link({ action: 'create', ps: s.id }))}"><i class="ph ph-plus"></i> Статья</a>`)
        : ''}<button type="button" class="wx-btn wx-sm wx-danger" data-wd>Отозвать</button></div>` : ''}`;
        const vid = el.querySelector('[data-vid]');
        if (vid) vid.onclick = () => mediaSuggestDialog(null, s, viewMySuggestions);
        const wd = el.querySelector('[data-wd]');
        if (wd) wd.onclick = async () => {
            const n = sgCount(s, T, true);
            if (!confirm(n ? `Отозвать «${s.title}» вместе со всем, что внутри (${n})?` : `Отозвать «${s.title}»?`)) return;
            try { await Auth.rpc('wiki_suggestion_withdraw', { p_token: Auth.token, p_id: s.id }); toast('Отозвано'); viewMySuggestions(); }
            catch (e) { toast(e.message, true); }
        };
        return el;
    }

    async function viewMySuggestions() {
        setTitle('Мои предложения');
        page.innerHTML = `<h1 class="wx-h1">Мои предложения</h1>
<p class="wx-muted wx-small" style="margin-top:8px">Что вы отправили на проверку за последние 30 дней. В предложенном разделе можно сразу написать подразделы, статьи или видео — проверяющий рассмотрит каждое отдельно.</p>
<div class="wx-row"><a class="wx-btn" href="${link({ p: 'newsection' })}"><i class="ph ph-folder-simple-plus"></i> Предложить раздел</a><a class="wx-btn" href="${link({ action: 'create' })}"><i class="ph ph-file-plus"></i> Предложить статью</a></div>
<div id="mySg" class="wx-muted">Загрузка…</div>`;
        if (!me) { $('mySg').innerHTML = 'Войдите в аккаунт, чтобы предлагать правки.'; return; }
        let items;
        try { items = await mySuggestions(); }
        catch (e) { $('mySg').textContent = e.message; return; }
        const box = $('mySg');
        if (!box) return;
        box.classList.remove('wx-muted');
        if (!items.length) { box.innerHTML = '<p class="wx-muted">Вы пока ничего не предлагали.</p>'; return; }
        const T = sgTree(items);
        box.innerHTML = '';
        T.roots.slice().reverse().forEach(s => box.append(sgNode(s, T, sgMyItem)));
    }

    async function viewDeleted() {
        setTitle('Удалённые статьи');
        page.innerHTML = '<h1 class="wx-h1">Удалённые статьи</h1><div id="dlList" class="wx-muted" style="margin-top:10px">Загрузка…</div>';
        let items;
        try { items = await Auth.rpc('wiki_deleted', { p_token: Auth.token }); }
        catch (e) { $('dlList').textContent = e.message; return; }
        const box = $('dlList');
        box.classList.remove('wx-muted');
        box.innerHTML = items.length ? '<ul class="wx-hist">' + items.map(d => `<li><b>${esc(d.title)}</b> <span class="wx-muted wx-small">(${esc(d.article_id)})</span> · удалил ${userLink(d.edited_by)} · ${fmtDT(d.created_at)}
  <a href="${esc(link({ a: d.article_id, action: 'history' }))}">история</a> · <button type="button" class="wx-btn wx-sm" data-rev="${d.id}">Восстановить</button></li>`).join('') + '</ul>' : '<p class="wx-muted">Удалённых статей нет.</p>';
        box.querySelectorAll('[data-rev]').forEach(b => b.onclick = async () => {
            try { const aid = await Auth.rpc('wiki_revert', { p_token: Auth.token, p_rev_id: +b.dataset.rev }); await load(); toast('Статья восстановлена'); go(artUrl(aid)); }
            catch (e) { toast(e.message, true); }
        });
    }

    function viewHelp() {
        setTitle('Как править');
        page.innerHTML = `<h1 class="wx-h1">Как править вики</h1>
<div class="wx-note ok" style="margin-top:12px"><i class="ph ph-book-open"></i> Полный гайд по вики — как читать, создавать статьи, оформлять карточки, вставлять картинки и получить права — <a href="${GUIDE_URL}">на форуме</a>. Там же можно задать вопрос.</div>
<div class="wx-body" style="margin-top:10px">
<p>У редактора два режима: <b>«Визуально»</b> — как в обычном текстовом редакторе, с кнопками, и <b>«Код»</b> — разметка в стиле Википедии. Переключаться можно в любой момент, текст не теряется.</p>
<h2>Кто может править</h2>
<p>Читать вики могут все. Править — администраторы, редакторы и участники, которым выдали право на раздел или статью (вкладка «Права» у раздела или статьи). Остальные нажимают «Предложить правку»: её проверят и опубликуют, а автору придёт уведомление.</p>
<h2>Разделы</h2>
<p>Разделы и подразделы создаются на странице раздела кнопкой «＋ Подраздел». Статья может быть в нескольких разделах — они выбираются в редакторе статьи и видны внизу статьи.</p>
<p>Раздел бывает <b>медиа</b> — в нём вместо статей видео (YouTube, Rutube, VK Видео или ссылка на файл .mp4). Вид выбирается в настройках раздела («Что внутри»); подразделы медиа-раздела по умолчанию тоже медиа.</p>
<h2>Предложения</h2>
<p>Без права можно предложить правку статьи, новую статью, раздел, подраздел или видео. В предложенном разделе ещё до проверки можно написать подразделы, статьи и видео — на странице <a href="${link({ p: 'mysuggestions' })}">«Мои предложения»</a>. Проверяющий рассматривает каждое отдельно: может принять раздел, а статью в нём — нет. Правку статьи можно принять частично: только нужные куски текста, название, разделы или карточку.</p>
<h2>Карточка</h2>
<p>В редакторе справа выберите шаблон («Государство», «Город», «Персона»…) и заполните поля — пустые не показываются. Можно добавить и свои строки. Шаблоны настраиваются на странице <a href="${link({ p: 'templates' })}">«Шаблоны карточек»</a>.</p>
<h2>Шпаргалка по коду</h2>
</div><div class="wx-scroll">${cheatHtml()}</div>
<p class="wx-small" style="margin-top:16px">Подробнее — в <a href="${GUIDE_URL}">гайде по вики на форуме</a>.</p>`;
    }
    const GUIDE_URL = '/forum/#topic-11';

    function viewRandom() {
        const ids = realArts().filter(a => langShown(a.id)).map(a => a.id);
        if (!ids.length) return go('/wiki/', true);
        go(artUrl(ids[Math.floor(Math.random() * ids.length)]), true);
    }

    // ===================== Служебные страницы (как Служебная:… в Википедии) =====================
    const NOT_ART_RE = /^(?:Файл|File|Изображение|Image|Картинка|Участник|u|user|Раздел|s|Категория|parl|diagram|youtube):/i;
    // Куда ведут ссылки статьи: существующие статьи (out) и несуществующие названия (red)
    function linkTargets(a) {
        if (a._links) return a._links;
        const out = new Set(), red = new Set();
        if (typeof a.content !== 'string') return { out, red };
        const c = a.content;
        c.replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (m, t) => {
            t = t.replace(/&amp;/g, '&').split('#')[0].trim();
            if (!t || NOT_ART_RE.test(t)) return m;
            const id = findArt(t);
            if (id) out.add(id); else red.add(t);
            return m;
        });
        c.replace(/href="\/wiki\/(?:\?a=|a\/)([^"&#/]+)/g, (m, id) => { try { id = decodeURIComponent(id); } catch (e) { /* как есть */ } if (S.arts[id]) out.add(id); return m; });
        c.replace(/href="https:\/\/([a-z]{2,3})\.wikipedia\.org\/wiki\/([^"#?]+)/g, (m, l, t) => {
            try { t = decodeURIComponent(t); } catch (e) { /* как есть */ }
            const id = S.wpIdx[l + ':' + t.replace(/_/g, ' ')];
            if (id) out.add(id);
            return m;
        });
        out.delete(a.id);
        return (a._links = { out, red });
    }
    const loadedArts = () => Object.values(S.arts).filter(a => typeof a.content === 'string');
    const textLen = a => (a._len = a._len !== undefined ? a._len : String(a.content || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().length);
    const artLi = (a, extra = '') => `<li><a href="${esc(artUrl(a.id))}">${esc(a.title)}</a>${extra}</li>`;
    const wpNote = () => Object.keys(S.wpCounts || {}).length
        ? `<p class="wx-small wx-muted">Статьи, перенесённые из Википедии, тут не учитываются: их текст загружается только при открытии.</p>` : '';
    function specialHead(title, sub) {
        setTitle(title);
        return `<div class="wx-from"><a href="${link({ p: 'special' })}">Служебные страницы</a></div><h1 class="wx-h1">${esc(title)}</h1>${sub ? `<p class="wx-muted wx-small" style="margin-top:8px">${sub}</p>` : ''}`;
    }

    const SPECIAL = [
        ['Списки статей', [
            ['allpages', 'Все статьи', 'по алфавиту'],
            ['newpages', 'Новые статьи', 'недавно созданные'],
            ['random', 'Случайная статья', ''],
            ['popular', 'Популярные статьи', 'больше всего просмотров за 30 дней'],
            ['redirects', 'Перенаправления', 'страницы, которые ведут на другие статьи'],
            ['sections', 'Все разделы', '']
        ]],
        ['Что стоит доработать', [
            ['wanted', 'Требуемые статьи', 'на них есть красные ссылки, а статей нет'],
            ['orphans', 'Статьи-сироты', 'на них не ссылается ни одна статья'],
            ['uncategorized', 'Статьи без раздела', ''],
            ['shortpages', 'Короткие статьи', ''],
            ['longpages', 'Длинные статьи', '']
        ]],
        ['Правки и участники', [
            ['recent', 'Свежие правки', ''],
            ['watchlist', 'Список наблюдения', 'статьи, за которыми вы следите'],
            ['log', 'Журнал', 'удаления, защита, откаты, переименования'],
            ['users', 'Участники', ''],
            ['stats', 'Статистика', 'сколько статей, разделов, правок'],
            ['templates', 'Шаблоны карточек', ''],
            ['help', 'Как править', '']
        ]]
    ];
    // ---------- Список наблюдения, журнал, популярные, вклад (база v24) ----------
    const v24err = e => `<div class="wx-note err">${/function|функци|schema cache/i.test(e.message) ? 'Эта страница заработает после обновления базы вики (v24).' : esc(e.message)}</div>`;
    async function viewWatchlist() {
        setTitle('Список наблюдения');
        if (!me) { page.innerHTML = specialHead('Список наблюдения') + `<div class="wx-note">Войдите, чтобы следить за статьями. <button type="button" class="wx-btn wx-sm" id="wlLogin">Войти</button></div>`; $('wlLogin').onclick = () => Auth.openLogin('login'); return; }
        page.innerHTML = specialHead('Список наблюдения', 'Статьи, за которыми вы следите, и последняя правка каждой. О новых правках придёт уведомление во вкладку «Вики».') + '<div id="wlBox" class="wx-muted">Загрузка…</div>';
        let rows;
        try { rows = (await Auth.rpc('wiki_watch_list', { p_token: Auth.token })).filter(r => !hiddenWp(r.article_id)); }
        catch (e) { $('wlBox').outerHTML = v24err(e); return; }
        S.watch = new Set(rows.map(r => r.article_id));
        const box = $('wlBox');
        if (!box) return;
        box.classList.remove('wx-muted');
        if (!rows.length) { box.innerHTML = '<p class="wx-muted">Список пуст. Нажмите «☆ Следить» вверху любой статьи.</p>'; return; }
        box.innerHTML = `<p class="wx-small wx-muted">${rows.length} ${plural(rows.length, 'статья', 'статьи', 'статей')}</p><ul class="wx-hist">${rows.map(r => `<li>${r.last_at ? fmtDT(r.last_at) : '—'} · ${r.exists ? `<a href="${esc(artUrl(r.article_id))}">${esc(r.title || r.article_id)}</a>` : `<span class="wx-muted">${esc(r.title || r.article_id)} (удалена)</span>`}${r.rev_id ? ` (<a href="${esc(link({ a: r.article_id, action: 'history', rev: r.rev_id }))}">изм.</a>) · ${userLink(r.edited_by)} · <span class="act">${esc(ACT[r.action] || r.action)}</span>${r.minor ? ' <b class="wx-minor" title="Малая правка">м</b>' : ''}${r.summary ? ` <span class="sum">— ${esc(r.summary)}</span>` : ''}` : ''} <button type="button" class="wx-btn wx-sm" data-unwatch="${esc(r.article_id)}">Не следить</button></li>`).join('')}</ul>`;
        box.onclick = async e => {
            const b = e.target.closest('[data-unwatch]');
            if (!b) return;
            b.disabled = true;
            try { await Auth.rpc('wiki_watch_set', { p_token: Auth.token, p_id: b.dataset.unwatch, p_on: false }); S.watch.delete(b.dataset.unwatch); b.closest('li').remove(); }
            catch (er) { toast(er.message, true); b.disabled = false; }
        };
    }
    const LOG_ACT = { wiki_delete: 'удалил статью', wiki_revert: 'откатил статью', wiki_protect: 'изменил защиту', wiki_pin: 'изменил закрепление', wiki_move: 'переименовал статью',
        wiki_approve: 'принял правку', wiki_approve_part: 'принял часть правки', wiki_reject: 'отклонил правку', wiki_section_add: 'создал раздел', wiki_section_edit: 'изменил раздел',
        wiki_section_delete: 'удалил раздел', wiki_template: 'изменил шаблон карточки', wiki_template_delete: 'удалил шаблон карточки', wiki_media_delete: 'удалил видео' };
    async function viewLog(p) {
        setTitle('Журнал вики');
        const t = p.get('type') || '';
        page.innerHTML = specialHead('Журнал вики', 'Удаления, откаты, защита, переименования и изменения разделов. Обычные правки — в «Свежих правках».') +
            `<form id="lgForm" class="wx-rcf"><label>Действие <select name="type"><option value="">все</option>${Object.entries(LOG_ACT).map(([k, v]) => `<option value="${k}"${t === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label><button class="wx-btn wx-sm" type="submit">Показать</button></form><div id="lgBox" class="wx-muted" style="margin-top:10px">Загрузка…</div>`;
        $('lgForm').onsubmit = e => { e.preventDefault(); go(link({ p: 'log', type: new FormData(e.target).get('type') })); };
        let rows = [];
        const box = $('lgBox');
        const target = r => {
            const id = r.target || '';
            if (/^section|^wiki_section/.test(r.action)) return S.secs[id] ? `<a href="${esc(secUrl(id))}">${esc(S.secs[id].title)}</a>` : esc(id);
            if (/template|media/.test(r.action)) return esc(id);
            return S.arts[id] ? `<a href="${esc(artUrl(id))}">${esc(S.arts[id].title)}</a>` : `<span class="wx-muted">${esc(id)}</span>`;
        };
        const render = more => {
            box.classList.remove('wx-muted');
            box.innerHTML = rows.length ? `<ul class="wx-hist">${rows.map(r => `<li>${fmtDT(r.created_at)} · ${userLink(r.actor)} ${esc(LOG_ACT[r.action] || r.action)} ${target(r)}${r.details ? ` <span class="sum">— ${esc(r.details)}</span>` : ''}</li>`).join('')}</ul>${more ? '<button type="button" class="wx-btn wx-sm" id="lgMore">Показать ещё</button>' : ''}` : '<p class="wx-muted">Записей нет.</p>';
            const mb = $('lgMore');
            if (mb) mb.onclick = () => page_(rows[rows.length - 1].id);
        };
        const page_ = async before => {
            try { const got = await Auth.rpc('wiki_log', { p_action: t || null, p_before: before || null, p_limit: 100 }); rows = rows.concat(got.filter(r => !hiddenWp(r.target))); render(got.length >= 100); }
            catch (e) { box.outerHTML = v24err(e); }
        };
        await page_(null);
    }
    async function viewPopular() {
        setTitle('Популярные статьи');
        page.innerHTML = specialHead('Популярные статьи', 'Больше всего просмотров за последние 30 дней.') + '<div id="ppBox" class="wx-muted">Загрузка…</div>';
        let rows;
        try { rows = await Auth.rpc('wiki_popular', { p_days: 30, p_limit: 100 }); }
        catch (e) { $('ppBox').outerHTML = v24err(e); return; }
        rows = rows.filter(r => S.arts[r.article_id] && langShown(r.article_id));
        const box = $('ppBox');
        if (!box) return;
        box.classList.remove('wx-muted');
        box.innerHTML = rows.length ? `<ol>${rows.map(r => `<li><a href="${esc(artUrl(r.article_id))}">${esc(r.title)}</a> <span class="wx-muted wx-small">— ${Number(r.views).toLocaleString('ru-RU')} ${plural(Number(r.views), 'просмотр', 'просмотра', 'просмотров')}</span>${isWp(r.article_id) ? ' <span class="wx-tag">из Википедии</span>' : ''}</li>`).join('')}</ol>` : '<p class="wx-muted">Просмотров пока нет: счётчик заработал недавно.</p>';
    }
    async function viewContribs(p) {
        const name = (p.get('user') || '').trim();
        setTitle('Вклад: ' + name);
        page.innerHTML = specialHead('Вклад участника ' + name) + `<p><a href="${esc(userUrl(name))}">Страница участника</a></p><div id="ctBox" class="wx-muted">Загрузка…</div>`;
        let rows = [];
        const box = $('ctBox');
        const render = more => {
            box.classList.remove('wx-muted');
            box.innerHTML = rows.length ? `<ul class="wx-hist">${rows.map(r => `<li>${fmtDT(r.created_at)} · ${S.arts[r.article_id] ? `<a href="${esc(artUrl(r.article_id))}">${esc(r.title)}</a>` : `<span class="wx-muted">${esc(r.title)}</span>`} (<a href="${esc(link({ a: r.article_id, action: 'history', rev: r.id }))}">версия</a> | <a href="${esc(link({ a: r.article_id, action: 'history' }))}">история</a>) · <span class="act">${esc(ACT[r.action] || r.action)}</span>${r.minor ? ' <b class="wx-minor" title="Малая правка">м</b>' : ''}${r.summary ? ` <span class="sum">— ${esc(r.summary)}</span>` : ''}${r.top ? ' <span class="wx-tag edit">текущая</span>' : ''}</li>`).join('')}</ul>${more ? '<button type="button" class="wx-btn wx-sm" id="ctMore">Показать более старые</button>' : ''}` : '<p class="wx-muted">Правок нет.</p>';
            const mb = $('ctMore');
            if (mb) mb.onclick = () => page_(rows[rows.length - 1].id);
        };
        const page_ = async before => {
            try { const got = await Auth.rpc('wiki_contribs', { p_username: name, p_before: before || null, p_limit: 200 }); rows = rows.concat(got.filter(r => !hiddenWp(r.article_id))); render(got.length >= 200); }
            catch (e) { box.outerHTML = v24err(e); }
        };
        await page_(null);
    }
    // Счётчик просмотров: не чаще раза за сессию браузера на статью
    function countView(id) {
        try {
            const k = 'wiki_viewed';
            const seen = JSON.parse(sessionStorage.getItem(k) || '[]');
            if (seen.includes(id)) return;
            seen.push(id);
            sessionStorage.setItem(k, JSON.stringify(seen.slice(-300)));
        } catch (e) { /* без sessionStorage просто считаем */ }
        Auth.rpc('wiki_view', { p_id: id }).catch(() => {});
    }

    function viewSpecial() {
        page.innerHTML = specialHead('Служебные страницы', 'Списки и инструменты вики, как «Служебные страницы» в Википедии.') +
            '<div class="wx-mp">' + SPECIAL.map(([h, list]) => `<section class="wx-panel"><h2>${esc(h)}</h2><div><ul>${list.map(([p, t, d]) =>
                `<li><a href="${esc(link({ p }))}">${esc(t)}</a>${d ? ` <span class="wx-muted wx-small">— ${esc(d)}</span>` : ''}</li>`).join('')}</ul></div></section>`).join('') + '</div>';
    }

    function viewAllPages(p) {
        const f = p.get('show') || 'all';
        const list = shownArts().filter(a => f === 'all' || (f === 'wp' ? isWp(a.id) : !isWp(a.id)));
        list.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        const groups = new Map();
        list.forEach(a => { const ch = (a.title.trim()[0] || '#').toUpperCase(); const k = /[A-ZА-ЯЁІЇЄҐ]/.test(ch) ? ch : '0–9…'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(a); });
        const opt = (v, t) => `<a class="wx-btn wx-sm${f === v ? ' wx-pri' : ''}" href="${esc(link({ p: 'allpages', show: v === 'all' ? '' : v }))}">${t}</a>`;
        page.innerHTML = specialHead('Все статьи', `${list.length} ${plural(list.length, 'статья', 'статьи', 'статей')}. Курсивом — перенаправления.`) +
            (WPH ? '' : `<div class="wx-row">${opt('all', 'Все')}${opt('own', 'Свои')}${opt('wp', 'Из Википедии')}</div>`) +
            `<p class="wx-letters">${[...groups.keys()].map((k, i) => `<a href="#L-${i}">${esc(k)}</a>`).join(' ')}</p>` +
            [...groups].map(([k, arr], i) => `<h2 class="wx-sec-h" id="L-${i}">${esc(k)}</h2><ul class="wx-cols">${arr.map(a => isRedir(a)
                ? `<li><i><a href="${esc(link({ a: a.id, redirect: 'no' }))}">${esc(a.title)}</a></i> → ${esc(redirOf(a).target)}</li>` : artLi(a)).join('')}</ul>`).join('');
    }

    function viewNewPages() {
        const list = realArts().filter(a => langShown(a.id)).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).slice(0, 150);
        let lastD = '';
        page.innerHTML = specialHead('Новые статьи', 'Последние 150 созданных статей.') + '<ul class="wx-hist">' + list.map(a => {
            const d = a.created_at ? fmtDate(a.created_at) : '';
            const head = d !== lastD ? `</ul><h2 class="wx-sec-h" style="margin:14px 0 4px">${esc(d)}</h2><ul class="wx-hist">` : '';
            lastD = d;
            return head + `<li>${a.created_at ? fmtTime(a.created_at) : ''} · <a href="${esc(artUrl(a.id))}">${esc(a.title)}</a>${a.sections.length ? ` <span class="wx-muted wx-small">· ${a.sections.filter(s => S.secs[s]).map(s => esc(S.secs[s].title)).join(', ')}</span>` : ''}${isWp(a.id) ? ' <span class="wx-tag">из Википедии</span>' : ''}</li>`;
        }).join('') + '</ul>';
    }

    function viewRedirects() {
        const list = Object.values(S.arts).filter(isRedir).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        page.innerHTML = specialHead('Перенаправления', 'Чтобы сделать перенаправление, создайте статью с текстом <code>#ПЕРЕНАПРАВЛЕНИЕ [[Название статьи]]</code>.') +
            (list.length ? `<ul>${list.map(a => { const r = redirOf(a); const to = findArt(r.target); return `<li><a href="${esc(link({ a: a.id, redirect: 'no' }))}">${esc(a.title)}</a> → ${to ? `<a href="${esc(artUrl(to))}">${esc(S.arts[to].title)}</a>` : `<a class="wx-red" href="${esc(link({ action: 'create', title: r.target }))}">${esc(r.target)}</a>`}</li>`; }).join('')}</ul>` : '<p class="wx-muted">Перенаправлений пока нет.</p>');
    }

    function viewWanted() {
        const cnt = new Map();
        loadedArts().forEach(a => linkTargets(a).red.forEach(t => { const k = t.toLowerCase(); const e = cnt.get(k) || { t, from: new Set() }; e.from.add(a.id); cnt.set(k, e); }));
        const list = [...cnt.values()].sort((x, y) => y.from.size - x.from.size || x.t.localeCompare(y.t, 'ru')).slice(0, 500);
        page.innerHTML = specialHead('Требуемые статьи', 'Названия, на которые в статьях стоят красные ссылки. Чем больше ссылок, тем нужнее статья.') + wpNote() +
            (list.length ? `<ol>${list.map(e => `<li><a class="wx-red" href="${esc(link({ action: 'create', title: e.t }))}">${esc(e.t)}</a> <span class="wx-muted wx-small">(${e.from.size} ${plural(e.from.size, 'ссылка', 'ссылки', 'ссылок')}: ${[...e.from].slice(0, 3).map(id => `<a href="${esc(artUrl(id))}">${esc(S.arts[id].title)}</a>`).join(', ')}${e.from.size > 3 ? '…' : ''})</span></li>`).join('')}</ol>` : '<p class="wx-muted">Красных ссылок нет.</p>');
    }

    function viewOrphans() {
        const linked = new Set();
        loadedArts().forEach(a => linkTargets(a).out.forEach(id => linked.add(id)));
        // На статью, куда ведёт перенаправление, ссылки считаются через само перенаправление
        Object.values(S.arts).forEach(a => { const r = redirOf(a); const to = r && findArt(r.target); if (to && linked.has(a.id)) linked.add(to); });
        const list = realArts().filter(a => !isWp(a.id) && !linked.has(a.id)).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        page.innerHTML = specialHead('Статьи-сироты', 'На эти статьи не ведёт ни одна ссылка из других статей. Их сложно найти, поэтому на них стоит сослаться.') +
            (list.length ? `<ul class="wx-cols">${list.map(a => artLi(a)).join('')}</ul>` : '<p class="wx-muted">Таких статей нет.</p>');
    }

    function viewUncategorized() {
        const list = shownArts().filter(a => !a.sections.filter(s => S.secs[s]).length && !isRedir(a)).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        page.innerHTML = specialHead('Статьи без раздела', 'Эти статьи не входят ни в один раздел. Раздел выбирается в редакторе статьи.') +
            (list.length ? `<ul class="wx-cols">${list.map(a => artLi(a)).join('')}</ul>` : '<p class="wx-muted">Таких статей нет.</p>');
    }

    function viewBySize(long) {
        const list = realArts().filter(a => typeof a.content === 'string' && !isWp(a.id)).sort((a, b) => long ? textLen(b) - textLen(a) : textLen(a) - textLen(b)).slice(0, 200);
        page.innerHTML = specialHead(long ? 'Длинные статьи' : 'Короткие статьи', `Размер — число знаков текста. ${long ? 'Самые большие' : 'Самые маленькие'} 200 статей.`) + wpNote() +
            `<ol>${list.map(a => artLi(a, ` <span class="wx-muted wx-small">(${textLen(a).toLocaleString('ru-RU')} ${plural(textLen(a), 'знак', 'знака', 'знаков')})</span>`)).join('')}</ol>`;
    }

    async function viewStats() {
        S.wpCounts = await Auth.rpc2('wp_counts').catch(() => S.wpCounts);
        const arts = Object.values(S.arts).filter(a => !isWp(a.id));
        const wp = Object.entries(S.wpCounts || {}).reduce((n, [k, v]) => k.startsWith('*|') ? n + v : n, 0);
        const red = arts.filter(isRedir).length;
        const own = arts.length - red;
        const media = Object.values(S.media).reduce((n, l) => n + l.length, 0);
        const row = (t, v) => `<tr><td>${t}</td><td style="text-align:right">${typeof v === 'number' ? v.toLocaleString('ru-RU') : v}</td></tr>`;
        page.innerHTML = specialHead('Статистика') + `<div class="wx-scroll"><table class="wx-table" style="min-width:320px"><tbody>
${row('Свои статьи', own)}${WPH ? '' : row('Перенесено из Википедии', wp)}${row('Перенаправления', red)}${row('Разделы', Object.keys(S.secs).length)}${row('Видео в медиа-разделах', media)}${row('Шаблоны карточек', Object.keys(S.tpls).length)}
${row('Защищённые статьи', arts.filter(a => a.protected).length)}${row('Знаков текста в своих статьях', realArts().filter(a => !isWp(a.id)).reduce((n, a) => n + textLen(a), 0))}
<tr id="stUsers"><td>Участники и правки</td><td style="text-align:right" class="wx-muted">загрузка…</td></tr></tbody></table></div>`;
        try {
            const us = await Auth.rpc('wiki_users');
            const el = $('stUsers');
            if (el) el.outerHTML = row('Участники, которые правили вики', us.filter(u => u.edits > 0).length) + row('Всего правок', us.reduce((n, u) => n + (+u.edits || 0), 0)) +
                row('Администраторы и редакторы', us.filter(u => u.role === 'admin' || u.role === 'owner' || u.role === 'editor').length);
        } catch (e) { const el = $('stUsers'); if (el) el.remove(); }
    }

    // «Ссылки сюда»: какие статьи ссылаются на эту
    async function viewLinksHere(id) {
        const art = S.arts[id];
        if (!art) return viewMissing(id);
        page.innerHTML = artTabs(id, '') + specialHead('Ссылки сюда: ' + art.title, `Статьи, которые ссылаются на «<a href="${esc(artUrl(id))}">${esc(art.title)}</a>».`) + '<div id="lhList" class="wx-muted">Поиск…</div>';
        const from = new Set();
        loadedArts().forEach(a => { if (a.id !== id && linkTargets(a).out.has(id)) from.add(a.id); });
        const redirs = Object.values(S.arts).filter(a => { const r = redirOf(a); return r && findArt(r.target) === id; });
        let note = '';
        const m = id.match(/^wp-([a-z]{2,3})-/);
        if (m) {
            // Перенесённые статьи ссылаются друг на друга адресами Википедии — ищем их на сервере
            try { (await serverFind(`${m[1]}.wikipedia.org/wiki/${art.title.replace(/ /g, '_')}`, true)).forEach(x => { if (x !== id) from.add(x); }); }
            catch (e) { note = '<p class="wx-small wx-muted">Не удалось проверить статьи из Википедии: ' + esc(e.message) + '</p>'; }
        } else note = wpNote();
        const box = $('lhList');
        if (!box) return;
        box.classList.remove('wx-muted');
        const list = [...from].map(x => S.arts[x]).filter(Boolean).sort((a, b) => a.title.localeCompare(b.title, 'ru'));
        box.innerHTML = (redirs.length ? `<h2 class="wx-sec-h">Перенаправления сюда</h2><ul>${redirs.map(a => `<li><a href="${esc(link({ a: a.id, redirect: 'no' }))}">${esc(a.title)}</a></li>`).join('')}</ul>` : '') +
            `<h2 class="wx-sec-h">Статьи (${list.length})</h2>` + (list.length ? `<ul class="wx-cols">${list.map(a => artLi(a)).join('')}</ul>` : '<p class="wx-muted">Ни одна статья сюда не ссылается.</p>') + note;
    }

    // «Сведения о странице»
    async function viewInfo(id) {
        const art = S.arts[id];
        if (!art) return viewMissing(id);
        await ensureContent(id);
        const row = (t, v) => `<tr><th style="text-align:left;font-weight:400;width:40%">${t}</th><td>${v}</td></tr>`;
        const words = String(art.content || '').replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
        const rd = redirOf(art);
        const inLinks = loadedArts().filter(a => a.id !== id && linkTargets(a).out.has(id)).length;
        const redirs = Object.values(S.arts).filter(a => { const r = redirOf(a); return r && findArt(r.target) === id; }).length;
        page.innerHTML = artTabs(id, '') + specialHead('Сведения о странице: ' + art.title) + `<div class="wx-scroll"><table class="wx-table" style="min-width:320px"><tbody>
${row('Название', esc(art.title))}${row('Адрес', `<code>${esc(SITE + artUrl(id))}</code>`)}
${row('Разделы', art.sections.filter(s => S.secs[s]).map(s => `<a href="${esc(secUrl(s))}">${esc(S.secs[s].title)}</a>`).join(', ') || '—')}
${row('Источник', isWp(id) ? 'Перенесена из Википедии (лицензия CC BY-SA 4.0)' : 'Написана в Вики hoichikov4.org')}
${rd ? row('Перенаправляет на', `<a href="${esc(artUrl(findArt(rd.target) || M.slug(rd.target)))}">${esc(rd.target)}</a>`) : ''}
${row('Размер', `${textLen(art).toLocaleString('ru-RU')} знаков, ${words.toLocaleString('ru-RU')} ${plural(words, 'слово', 'слова', 'слов')}`)}
${row('Ссылок сюда', `<a href="${esc(link({ p: 'links', a: id }))}">${isWp(id) ? 'посмотреть' : inLinks}</a>${redirs ? `, перенаправлений: ${redirs}` : ''}`)}
${row('Защита', art.protected ? 'Править могут только администраторы' : 'Нет')}
${row('Создана', art.created_at ? fmtDT(art.created_at) : '—')}${row('Последняя правка', art.updated_at ? fmtDT(art.updated_at) + (art.updated_by ? ' · ' + userLink(art.updated_by) : '') : '—')}
<tr id="inViews"><th style="text-align:left;font-weight:400">Просмотров</th><td class="wx-muted">загрузка…</td></tr>
<tr id="inEdits"><th style="text-align:left;font-weight:400">Правок</th><td class="wx-muted">загрузка…</td></tr></tbody></table></div>`;
        Auth.rpc('wiki_page_views', { p_id: id }).then(v => {
            const el = $('inViews');
            if (el) el.outerHTML = row('Просмотров', `${Number(v.total).toLocaleString('ru-RU')} всего, ${Number(v.last30).toLocaleString('ru-RU')} за 30 дней`);
        }).catch(() => { const el = $('inViews'); if (el) el.remove(); });
        try {
            const revs = await Auth.rpc('wiki_history', { p_id: id });
            const authors = new Set(revs.map(r => r.edited_by).filter(Boolean));
            const first = revs[revs.length - 1];
            const el = $('inEdits');
            if (el) el.outerHTML = row('Правок', `<a href="${esc(link({ a: id, action: 'history' }))}">${revs.length}${revs.length >= 300 ? '+' : ''}</a>`) +
                row('Авторов', `${authors.size}: ${[...authors].slice(0, 12).map(userLink).join(', ')}${authors.size > 12 ? '…' : ''}`) +
                (first ? row('Создатель', userLink(first.edited_by)) : '');
        } catch (e) { const el = $('inEdits'); if (el) el.remove(); }
    }

    // «Цитировать страницу» и «Постоянная ссылка»
    async function latestRev(id) {
        const revs = await Auth.rpc('wiki_history', { p_id: id });
        return revs[0] || null;
    }
    async function viewPermalink(id) {
        page.innerHTML = '<p class="wx-muted">Загрузка…</p>';
        const r = await latestRev(id);
        if (!r) return go(artUrl(id), true);
        go(link({ a: id, action: 'history', rev: r.id, view: 'page' }), true);
    }
    async function viewCite(id) {
        const art = S.arts[id];
        if (!art) return viewMissing(id);
        page.innerHTML = artTabs(id, '') + specialHead('Цитировать страницу: ' + art.title) + '<div id="ctBox" class="wx-muted">Загрузка…</div>';
        let r = null;
        try { r = await latestRev(id); } catch (e) { /* без версии */ }
        const url = SITE + (r ? link({ a: id, action: 'history', rev: r.id, view: 'page' }) : artUrl(id));
        const now = new Date();
        const d2 = n => String(n).padStart(2, '0');
        const today = `${d2(now.getDate())}.${d2(now.getMonth() + 1)}.${now.getFullYear()}`;
        const ver = r ? new Date(r.created_at) : (art.updated_at ? new Date(art.updated_at) : now);
        const verRu = ver.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
        const enDate = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        const site = 'Вики hoichikov4.org';
        const formats = [
            ['ГОСТ Р 7.0.100', `${art.title} // ${site} : [сайт]. — URL: ${url} (дата обращения: ${today}).`],
            ['APA', `${art.title}. (${enDate(ver)}). In ${site}. Retrieved ${enDate(now)}, from ${url}`],
            ['MLA', `“${art.title}.” ${site}, ${enDate(ver)}, ${url}.`],
            ['Вики-разметка', `[${url} ${art.title}] // ${site}, версия от ${verRu}.`]
        ];
        const box = $('ctBox');
        if (!box) return;
        box.classList.remove('wx-muted');
        box.innerHTML = `<p class="wx-small">${r ? 'Ссылка ведёт на текущую версию статьи, поэтому не изменится, даже если статью потом поправят.' : 'Постоянную ссылку получить не удалось, указана обычная.'}</p>` +
            formats.map(([n, t], i) => `<div class="wx-box"><h3>${esc(n)}</h3><div class="wx-cite"><code id="ct${i}">${esc(t)}</code><button type="button" class="wx-btn wx-sm" data-copy="ct${i}">Копировать</button></div></div>`).join('');
        box.querySelectorAll('[data-copy]').forEach(b => { b.onclick = () => { const t = $(b.dataset.copy).textContent; if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast('Скопировано')); }; });
    }

    // ---------- Инструменты страницы и внешний вид (боковая колонка) ----------
    function updatePageTools() {
        const box = $('wxPageTools');
        if (!box) return;
        const p = qp();
        const id = p.get('a');
        const art = id && S.arts[id];
        box.hidden = !art;
        if (box.hidden) return;
        box.innerHTML = `<h3>Эта статья</h3>
<a href="${esc(link({ p: 'links', a: id }))}" data-nav>Ссылки сюда</a>
<a href="${esc(link({ p: 'permalink', a: id }))}" data-nav>Постоянная ссылка</a>
<a href="${esc(link({ p: 'info', a: id }))}" data-nav>Сведения о странице</a>
<a href="${esc(link({ p: 'cite', a: id }))}" data-nav>Цитировать страницу</a>
<a href="#" id="wxPrint">Версия для печати / PDF</a>`;
        $('wxPrint').onclick = async e => {
            e.preventDefault();
            if (p.get('action') || p.get('p') || p.has('talk')) { history.pushState(null, '', artUrl(id)); await route(); }
            setTimeout(() => window.print(), 100);
        };
    }
    const VIEW_OPTS = {
        fs: ['wiki_fs', 'Текст', [['s', 'Мелкий'], ['', 'Обычный'], ['l', 'Крупный']]],
        w: ['wiki_w', 'Ширина', [['', 'Обычная'], ['wide', 'Во весь экран']]],
        pv: ['wiki_previews', 'Превью ссылок', [['', 'Вкл.'], ['0', 'Выкл.']]],
        ...(WPH ? {} : { lang: ['wiki_lang', 'Статьи из Википедии', [['ru', 'Только русские'], ['en', 'Только английские'], ['', 'Все языки']]] }),
        ui: ['wiki_ui', 'Язык интерфейса', [['', 'Русский'], ['en', 'English']]]
    };
    function applyView() {
        const wx = $('wx');
        wx.classList.toggle('wx-fs-s', ls.get('wiki_fs') === 's');
        wx.classList.toggle('wx-fs-l', ls.get('wiki_fs') === 'l');
        wx.classList.toggle('wx-wide', ls.get('wiki_w') === 'wide');
    }
    function renderViewPanel() {
        const box = $('wxView');
        if (!box) return;
        box.innerHTML = '<h3>Внешний вид</h3>' + Object.entries(VIEW_OPTS).map(([k, [key, t, opts]]) => {
            const cur = ls.get(key) || '';
            return `<div class="wx-vgrp"><span>${t}</span><div>${opts.map(([v, n]) => `<button type="button" data-k="${k}" data-v="${v}"${cur === v ? ' class="on"' : ''} aria-pressed="${cur === v}">${n}</button>`).join('')}</div></div>`;
        }).join('') + (WPH ? '' : `<label class="wx-vchk"><input type="checkbox" id="wxUk"${ls.get('wiki_uk') !== '0' ? ' checked' : ''}> Показывать статьи на украинском</label>`);
        const uk = $('wxUk');
        if (uk) uk.onchange = () => { ls.set('wiki_uk', uk.checked ? '' : '0'); route(); };
    }
    if ($('wxView')) $('wxView').addEventListener('click', e => {
        const b = e.target.closest('button[data-k]');
        if (!b) return;
        ls.set(VIEW_OPTS[b.dataset.k][0], b.dataset.v);
        applyView();
        renderViewPanel();
        if (b.dataset.k === 'pv') { hidePop(); route(); }
        if (b.dataset.k === 'lang') route();
        if (b.dataset.k === 'ui') { if (window.WikiI18n) WikiI18n.apply(); route(); }
    });
    applyView();
    renderViewPanel();

    // ===================== Навигация =====================
    function go(href, replace) {
        if (dirty && !confirm('Уйти со страницы? Несохранённые изменения пропадут.')) return;
        dirty = false;
        history[replace ? 'replaceState' : 'pushState'](null, '', href);
        route();
    }
    document.addEventListener('click', e => {
        const a = e.target.closest('a');
        if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target === '_blank') return;
        const href = a.getAttribute('href');
        if (!href || href.startsWith('#')) return;
        let u;
        try { u = new URL(href, location.href); } catch (er) { return; }
        if (u.origin !== location.origin || !(u.pathname === '/wiki/' || PATH_RE.test(u.pathname))) return;
        e.preventDefault();
        go(u.pathname + u.search + u.hash);
    });
    window.addEventListener('popstate', () => { dirty = false; route(); });
    window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

    let routing = 0;
    async function route() {
        const n = ++routing;
        jsonLd(null);
        hidePop();
        const p = qp();
        $('wxSide').classList.remove('open');
        $('wxMenuBtn').setAttribute('aria-expanded', 'false');
        if (!location.hash) window.scrollTo(0, 0);
        const a = p.get('a'), s = p.get('s'), u = p.get('u'), pg = p.get('p'), action = p.get('action');
        // В поиск попадают только статьи, разделы, участники и обзорные страницы; редактор, история, права, обсуждения — нет
        pageNoindex = !!action || p.has('talk') || p.has('rev') ||
            ['search', 'suggestions', 'mysuggestions', 'deleted', 'rights', 'random', 'newsection', 'links', 'info', 'cite', 'permalink', 'watchlist', 'contribs', 'redirects', 'wanted', 'orphans', 'uncategorized', 'shortpages', 'longpages'].includes(pg) || p.has('rdfrom') || p.has('redirect') || (pg === 'templates' && p.has('edit'));
        seo({ path: pg && !pageNoindex ? '/wiki/?p=' + encodeURIComponent(pg) : location.pathname + location.search });
        try {
            if (action === 'create') await viewEditor(null, p);
            else if (a !== null && !pg && hiddenWp(a)) viewWpHidden(a);
            else if (s !== null && hiddenWp(s)) viewSection(s);
            else if (a !== null && !pg) {
                if (action === 'edit') await viewEditor(S.arts[a] ? a : (findArt(a) || a), p);
                else if (action === 'history') await viewHistory(a, p);
                else if (action === 'rights') await viewRights('article', a);
                else if (action === 'move') viewMove(S.arts[a] ? a : (findArt(a) || a));
                else if (action === 'watch') { const id = S.arts[a] ? a : (findArt(a) || a); await toggleWatch(id); go(artUrl(id), true); return; }
                else if (p.has('talk')) await viewTalk('a:' + a);
                else viewArticle(a);
            } else if (s !== null) {
                if (action === 'rights') await viewRights('section', s);
                else if (action === 'edit') await viewSectionEdit(s, null, p);
                else if (action === 'newsub') await viewSectionEdit(null, s, p);
                else viewSection(s);
            } else if (u !== null) {
                if (p.has('talk')) await viewTalk('u:' + u);
                else if (action === 'edit') await viewUserEdit(u);
                else await viewUser(u);
            } else switch (pg) {
                case 'sections': viewSections(); break;
                case 'newsection': await viewSectionEdit(null, null, p); break;
                case 'mysuggestions': await viewMySuggestions(); break;
                case 'recent': await viewRecent(p); break;
                case 'random': viewRandom(); return;
                case 'users': await viewUsers(); break;
                case 'templates': viewTemplates(p); break;
                case 'search': p.get('tag') ? viewTag(p.get('tag')) : viewSearch(p.get('q')); break;
                case 'suggestions': await viewSuggestions(); break;
                case 'deleted': await viewDeleted(); break;
                case 'rights': await viewRights('wiki', ''); break;
                case 'help': viewHelp(); break;
                case 'special': viewSpecial(); break;
                case 'allpages': viewAllPages(p); break;
                case 'newpages': viewNewPages(); break;
                case 'redirects': viewRedirects(); break;
                case 'wanted': viewWanted(); break;
                case 'orphans': viewOrphans(); break;
                case 'uncategorized': viewUncategorized(); break;
                case 'shortpages': viewBySize(false); break;
                case 'longpages': viewBySize(true); break;
                case 'stats': await viewStats(); break;
                case 'watchlist': await viewWatchlist(); break;
                case 'log': await viewLog(p); break;
                case 'popular': await viewPopular(); break;
                case 'contribs': await viewContribs(p); break;
                case 'links': await viewLinksHere(p.get('a') || ''); break;
                case 'info': await viewInfo(p.get('a') || ''); break;
                case 'cite': await viewCite(p.get('a') || ''); break;
                case 'permalink': await viewPermalink(p.get('a') || ''); return;
                default: viewMain();
            }
            if (n === routing) bindLightbox(page);
        } catch (err) {
            console.error(err);
            if (n === routing) page.innerHTML = `<div class="wx-note err">Ошибка: ${esc(err.message)}</div>`;
        } finally {
            if (n === routing) { renderTree(); updateTools(); updatePageTools(); }
        }
    }

    // ===================== Боковая колонка =====================
    function updateTools() {
        $('wxTools').hidden = !me;
        if (!me) return;
        $('wxNewLink').textContent = canCreateSomewhere() ? 'Создать статью' : 'Предложить статью';
        $('wxDeletedLink').hidden = !canManage(secLevel([]));
        $('wxRightsLink').hidden = me.role !== 'admin';
        $('wxMyPage').href = userUrl(me.username);
    }
    async function refreshCount() {
        const b = $('wxSuggCount');
        if (!me) { b.hidden = true; return; }
        try { const n = await Auth.rpc('wiki_suggestions_count', { p_token: Auth.token }); b.textContent = n; b.hidden = !n; }
        catch (e) { b.hidden = true; }
    }
    $('wxMenuBtn').addEventListener('click', () => {
        const open = !$('wxSide').classList.contains('open');
        $('wxSide').classList.toggle('open', open);
        $('wxMenuBtn').setAttribute('aria-expanded', String(open));
    });

    // Поиск с подсказками
    const sInput = $('wxSearch');
    const sBox = $('wxSuggest');
    let sIdx = -1;
    function suggest() {
        const q = sInput.value.trim().toLowerCase();
        if (!q) { sBox.hidden = true; return; }
        const F = window.Site && Site.fuzzy;
        const list = F ? shownArts().map(a => [a, F(sInput.value, a.title, a.id)]).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1] || x[0].title.localeCompare(y[0].title, 'ru')).slice(0, 8).map(x => x[0]) : shownArts().filter(a => a.title.toLowerCase().includes(q))
            .sort((a, b) => (a.title.toLowerCase().startsWith(q) ? 0 : 1) - (b.title.toLowerCase().startsWith(q) ? 0 : 1) || a.title.localeCompare(b.title, 'ru')).slice(0, 8);
        sIdx = -1;
        sBox.innerHTML = list.map(a => `<a href="${esc(artUrl(a.id))}">${esc(a.title)}${a.sections[0] && S.secs[a.sections[0]] ? `<small>${esc(S.secs[a.sections[0]].title)}</small>` : ''}</a>`).join('') +
            `<a href="${esc(link({ p: 'search', q: sInput.value.trim() }))}"><small>Искать «${esc(sInput.value.trim())}» во всех статьях</small></a>`;
        sBox.hidden = false;
    }
    sInput.addEventListener('input', suggest);
    sInput.addEventListener('keydown', e => {
        const items = [...sBox.querySelectorAll('a')];
        if (sBox.hidden || !items.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            sIdx = (sIdx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
            items.forEach((x, i) => x.classList.toggle('on', i === sIdx));
        } else if (e.key === 'Enter' && sIdx >= 0) { e.preventDefault(); items[sIdx].click(); }
        else if (e.key === 'Escape') sBox.hidden = true;
    });
    sBox.addEventListener('click', () => { sBox.hidden = true; sInput.value = ''; });
    document.addEventListener('click', e => { if (!e.target.closest('#wxSearchForm')) sBox.hidden = true; });
    $('wxSearchForm').addEventListener('submit', e => {
        e.preventDefault();
        const q = sInput.value.trim();
        if (!q) return;
        sBox.hidden = true;
        const id = findArt(q);
        go(id ? artUrl(id) : link({ p: 'search', q }));
        sInput.value = '';
    });

    // ===================== Старт =====================
    // Старые ссылки вида /wiki/#id → /wiki/?a=id
    function legacyHash() {
        if (!location.hash || location.search || location.pathname !== '/wiki/') return false;
        let raw = location.hash.slice(1);
        try { raw = decodeURIComponent(raw); } catch (e) { /* как есть */ }
        if (!raw || raw === 'login' || /^(sec|ref|cite)-\d+$/.test(raw) || raw === 'contribs') return false;
        history.replaceState(null, '', artUrl(raw));
        return true;
    }
    legacyHash();
    window.addEventListener('hashchange', () => { if (legacyHash()) route(); });

    (async () => {
        try { await Promise.all([Auth.ready, load()]); }
        catch (e) {
            console.error(e);
            page.innerHTML = `<div class="wx-note err">Не удалось загрузить вики: ${esc(e.message)}. Обновите страницу.</div>`;
            return;
        }
        let first = true;
        Auth.onChange(m => {
            const was = me ? me.username + me.role : '';
            me = m;
            refreshCount();
            if ((me ? me.username : '') !== (S.watchFor || '')) { S.watchFor = me ? me.username : ''; loadWatch(); }
            if (first) { first = false; route(); return; }
            if ((me ? me.username + me.role : '') !== was && !dirty) route();
            else updateTools();
        });
    })();
})();
