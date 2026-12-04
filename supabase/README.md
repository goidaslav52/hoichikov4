# Supabase — схема базы hoichikov4.org

Проект Supabase: `fqormwsoyczshuoeafxo`. Сайт обращается к базе только через RPC-функции
(`security definer`); у ролей `anon`/`authenticated` прямого доступа к таблицам нет (RLS включён).

## Порядок применения (SQL Editor → вставить файл → Run)

1. `accounts.public.sql` — базовые таблицы `wiki_accounts`, `wiki_sessions` (без аккаунта администратора)
2. `v3.sql` — роли, новые функции входа/регистрации, вики
3. `forum-media.sql` — форум и медиа
4. `v4.sql` … `v13.sql` — по порядку (v9 — уведомления/push/поиск/жалобы, v10 — media_update, v11 — чаты, v12 — исправления галочек прочтения, v13 — голосовой чат и голосовые сообщения)

TURN-сервер для голосового чата (нужен части мобильных сетей): добавить в таблицу `voice_config`, пример в начале `v13.sql`.

Все файлы идемпотентны (`create or replace`, `if not exists`), их можно перезапускать.

## Секреты

- `accounts.sql` (оригинал с паролем администратора) в git **не хранится** — см. `.gitignore`.
- Администратор создаётся вручную владельцем в SQL Editor; пароли в репозиторий не коммитить.
- Ключи VAPID лежат в таблице `push_config`, service role key — в переменных окружения edge-функции.

## Edge-функция `push`

`push/index.ts` — рассылка web push. Деплой: Supabase Dashboard → Edge Functions → `push`,
**Verify JWT: выключено** (вызывается триггером `notification_push`). Использует
`SUPABASE_SERVICE_ROLE_KEY` из окружения.

## Самотест

Новые функции проверяются блоком `do $$ ... raise exception 'SELFTEST %', результат; $$;` —
исключение откатывает все тестовые изменения.
