# hoichikov4.org

Статический сайт на GitHub Pages (ветка `main`, домен из `CNAME`) + Supabase (база и RPC).
Сборки нет: чистые HTML/JS, Tailwind через CDN. Пользователь общается по-русски — отвечать по-русски.

## Устройство

- `js/auth.js` — свой вход (таблицы `wiki_accounts`/`wiki_sessions`, токен в `localStorage.hoichikov4_session`),
  `Auth.rpc(name, args)`, меню аккаунта в шапке.
- `js/voice.js` — голосовой чат на /chat/ (WebRTC, сигналинг через RPC `voice_*`, демонстрация экрана, звуки входа/выхода).
- `js/site.js` — общая шапка: поиск (Ctrl+K), тема, чаты, уведомления, баннер обновления, push.
- Страницы: `index.html` (главная, медиа), `wiki/`, `forum/`, `chat/`, `admin/`, `parlament.html`.
- `sw.js` — service worker для push. `supabase/` — SQL-схема, см. `supabase/README.md`.

## Правила

- После изменения `js/site.js` или `js/auth.js` поднимать `?v=N` в подключениях на всех страницах.
- Новые серверные функции — новым файлом `supabase/vN.sql` (security definer, проверка через `session_user_role`),
  затем добавить действие в `ACTIONS` админки, если оно логируется.
- Никогда не коммитить пароли и ключи; `supabase/accounts.sql` в `.gitignore` намеренно.
- SQL применяет владелец в Supabase SQL Editor (у облачной сессии доступа к базе нет) —
  в конце работы явно сказать, какой файл нужно запустить.
