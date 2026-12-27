# hoichikov4.org

Статический сайт на GitHub Pages (ветка `main`, домен из `CNAME`) + Supabase (база и RPC).
Сборки нет: чистые HTML/JS, Tailwind через CDN. Пользователь общается по-русски — отвечать по-русски.

## Устройство

- `js/auth.js` — свой вход (таблицы `wiki_accounts`/`wiki_sessions`, токен в `localStorage.hoichikov4_session`),
  `Auth.rpc(name, args)`, меню аккаунта в шапке.
- `js/voice.js` — голосовой чат на /chat/ (WebRTC, сигналинг через RPC `voice_*`, демонстрация экрана, звуки входа/выхода).
- `js/site.js` — общая шапка: поиск (Ctrl+K), тема, чаты, уведомления, баннер обновления, push.
- Страницы: `index.html` (главная, медиа), `wiki/`, `forum/`, `chat/`, `admin/`, `parlament.html`.
- `diagram/` — редактор схем: `diagram.js` (SVG, без сборки; схемы и картинки в IndexedDB `hoichikov4_diagrams`, формат описан в начале файла), `tools.js` — заготовки блоков (`localStorage.diagram_blocks`), шаблоны схем (записи `tpl: true` в той же базе), выравнивание, панель над выделенным, фигуры, смайлики, подпись по изгибу, окно «Скачать» с выбором темы; `looks.js` — виды линий, обводка, значки, виды связей с условными знаками, подложка; оба подключаются перед `diagram.js`, у каждого свой `?v=`. В аккаунте хранятся только `v`, `bg`, `items`: новое поле схемы туда не попадёт, поэтому название вида связи лежит в стрелке (`kn`), `units.json` — значки юнитов из `/editor/`, `templates.json` — часть заготовок (поднимать `?v=` в `openTemplates`). Вход, галерея и сохранение в аккаунт — раздел «Аккаунт и галерея» в `diagram.js`, RPC `diagram_*` (`supabase/v25.sql`); `?d=ID` открывает схему, `?embed=ID` — вид для вставки `[[diagram:ID]]` в вики. Чужая схема недоверенная: всегда через `cleanDoc` и `okImage`. После правки `diagram.js` поднимать `?v=` в `diagram/index.html`. Гайд `diagram/guide/index.html` — один готовый файл, собирается в ветке `claude/duet-guide`; если переименовали кнопку редактора, поправить и его.
- `editor/index.html` — редактор анимации фронта, весь в одном файле (canvas, экспорт MP4). Проекты в IndexedDB `hoichikov4_front`: `p` — сам проект, `files` — карта (`<id>:bg`), озвучка (`<id>:audio`), свои значки (`icons`). Старый `localStorage.frontAnim` читается один раз при переносе. `P.noZones` — режим «Только картинки», `P.aspect` — формат кадра. Новые поля объектов необязательные: старые проекты должны рисоваться точно как раньше.
- `diagram/nato.json` — условные знаки НАТО (APP-6) для окна «Юнит» в `/diagram/` и для `/editor/` (там свой `?v=` в `loadNato`; `id` знаков лежат в проектах, не менять); руками не править, собирает `.github/scripts/nato.mjs` (список знаков в нём) из библиотеки milsymbol (MIT). После пересборки поднимать `?v=` у nato.json в `openUnits`.
- `js/tw.js` — общий конфиг Tailwind (строгая палитра: slate → нейтральный серый, indigo/violet/purple → синий, малые скругления, без цветных свечений); подключается сразу после CDN Tailwind на каждой странице.
- Вики: `wiki/wiki.js` (роутер `?a=статья`, `?s=раздел`, `?u=участник`, `?p=служебная`, `&action=edit|history|rights`, `&talk=1`; права дублируют серверную `wiki_can` — решает сервер),
  `wiki/markup.js` (вики-разметка ⇄ HTML, санитайзер), `wiki/wiki.css` (оформление как в Википедии, светлая/тёмная тема). Схема — `supabase/v20.sql`.
- `wiki/a/<id>/index.html`, `wiki/s/<id>/index.html` (разделы) и `sitemap.xml` собирает `.github/scripts/sitemap.mjs` (workflow Sitemap, каждые 6 часов): готовые страницы своих статей с текстом в HTML для поисковиков; руками не править. Канонический адрес своей статьи — `/wiki/a/<id>/`, своего раздела — `/wiki/s/<id>/`, статьи `wp-…` закрыты noindex.
- Статьи из Википедии (`wp-…`, раздел `iz-vikipedii`) лежат во второй и третьей базах; переключатель `WP_HIDDEN` в `js/auth.js` скрывает их на всём сайте (данные не трогает). Вернуть: `false` и поднять `?v=` у auth.js.
- `sw.js` — service worker для push. `supabase/` — SQL-схема, см. `supabase/README.md`.

## Граф кода (Graphify)

`.github/scripts/graph.sh` — где объявлено, кто вызывает, что в файле. Быстрее, чем читать большие файлы: сначала спросить граф, потом открыть нужные строки.
Сам ставит Graphify (пакет `graphifyy`, версия закреплена в скрипте) и сам обновляет граф после правок; всё локально, в репозиторий ничего не пишет.

- `graph.sh def ИМЯ`, `callers ИМЯ`, `callees ИМЯ`, `outline ФАЙЛ`; одинаковые имена уточнять так: `callers js/auth.js:rpc`.
- JS из страниц лежит в графе отдельно, номера строк как в HTML: `chat/index.html` → `chat.html.js`, `editor/index.html` → `editor.html.js`, `index.html` → `index.html.js`.
- Вызовы через объект (`Auth.rpc`) и вызовы внутри SQL граф сам не связывает: они в конце `callers`, в списке `graph-miss`, это тоже настоящие вызовы. Поэтому `affected` и `path` неполные.
- `query` ищет по словам из имён в коде, по-английски; для точного вопроса лучше `def` и `callers`.

## Правила

- После изменения `js/site.js` или `js/auth.js` поднимать `?v=N` в подключениях на всех страницах.
- Новые серверные функции — новым файлом `supabase/vN.sql` (security definer, проверка через `session_user_role`),
  затем добавить действие в `ACTIONS` админки, если оно логируется.
- Каждый новый `supabase/vN.sql` заканчивать строкой `insert into public.schema_migrations(version) values ('vN') on conflict do nothing;`
  и поднимать `SQL_LATEST` в `admin/index.html`. Перед пушем проверить, что номер vN не занят (облачный проект тоже пушит в `main`).
- Служебные функции без проверки токена — `revoke execute ... from public, anon, authenticated` (Supabase по умолчанию открывает новые функции для `anon`).
- Никогда не коммитить пароли и ключи; `supabase/accounts.sql` в `.gitignore` намеренно.
- SQL применяет владелец в Supabase SQL Editor (у облачной сессии доступа к базе нет) —
  в конце работы явно сказать, какой файл нужно запустить.
