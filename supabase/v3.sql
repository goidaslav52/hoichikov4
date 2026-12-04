-- v3 для hoichikov4.org: защита от перебора паролей, смена пароля, блокировка,
-- админ-панель, закрепление / закрытие / правка на форуме, проверки вики.
-- Запускать после accounts.sql и forum-media.sql. Паролей в файле нет.

drop function if exists public.zz_debug_ip();

-- ===================== 1. Лишние права =====================
-- Писать в таблицы можно только через функции ниже (security definer).
revoke insert, update, delete, truncate, references, trigger on table
  public.wiki_articles, public.site_media, public.forum_topics, public.forum_posts
from anon, authenticated;
revoke all on table public.wiki_accounts, public.wiki_sessions from anon, authenticated;

-- Один логин без учёта регистра (Abc и abc — один аккаунт)
create unique index if not exists wiki_accounts_lower_username_idx on public.wiki_accounts (lower(username));

-- ===================== 2. IP и журнал попыток =====================
create table if not exists public.auth_attempts (
  id         bigint generated always as identity primary key,
  kind       text not null,            -- login_fail | register
  ip         text not null,
  username   text,                     -- в нижнем регистре
  created_at timestamptz not null default now()
);
create index if not exists auth_attempts_ip_idx   on public.auth_attempts (kind, ip, created_at);
create index if not exists auth_attempts_user_idx on public.auth_attempts (kind, username, created_at);
alter table public.auth_attempts enable row level security;
revoke all on table public.auth_attempts from anon, authenticated;

-- IP посетителя. cf-connecting-ip ставит Cloudflare, подделать его нельзя.
-- В x-forwarded-for посетитель может дописать своё начало, поэтому берётся последний адрес.
create or replace function public.request_ip() returns text
language plpgsql stable set search_path = public as $$
declare h json; v text;
begin
  begin
    h := nullif(current_setting('request.headers', true), '')::json;
  exception when others then
    h := null;
  end;
  v := nullif(trim(h ->> 'cf-connecting-ip'), '');
  if v is null then
    v := nullif(trim(reverse(split_part(reverse(coalesce(h ->> 'x-forwarded-for', '')), ',', 1))), '');
  end if;
  return left(coalesce(v, 'unknown'), 64);
end $$;
revoke execute on function public.request_ip() from public, anon, authenticated;

-- ===================== 3. Сессии и роли =====================
-- Заблокированные (role = banned) считаются невошедшими
create or replace function public.wiki_me(p_token text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('username', a.username, 'role', a.role)
  from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role <> 'banned';
$$;

create or replace function public.session_role(p_token text) returns text
language sql stable security definer set search_path = public as $$
  select a.role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role <> 'banned';
$$;
revoke execute on function public.session_role(text) from public, anon, authenticated;

-- ===================== 4. Вход с ограничением попыток =====================
-- Ошибки возвращаются ответом (а не raise), чтобы запись о неудачной попытке сохранилась.
create or replace function public.wiki_login(p_username text, p_password text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare
  v_name  text := lower(trim(coalesce(p_username, '')));
  v_ip    text := request_ip();
  v_user  text; v_role text; v_hash text; v_token text;
begin
  delete from auth_attempts where created_at < now() - interval '1 day';

  if (select count(*) from auth_attempts
      where kind = 'login_fail' and ip = v_ip and created_at > now() - interval '15 minutes') >= 10
  or (select count(*) from auth_attempts
      where kind = 'login_fail' and username = left(v_name, 64) and created_at > now() - interval '15 minutes') >= 30 then
    perform set_config('response.status', '429', true);
    return json_build_object('message', 'Слишком много неудачных попыток входа. Подождите 15 минут');
  end if;

  select username, role, password_hash into v_user, v_role, v_hash
  from wiki_accounts where lower(username) = v_name;

  if v_user is null or v_hash is distinct from crypt(coalesce(p_password, ''), v_hash) then
    insert into auth_attempts (kind, ip, username) values ('login_fail', v_ip, left(v_name, 64));
    perform pg_sleep(1);
    perform set_config('response.status', '401', true);
    return json_build_object('message', 'Неверный логин или пароль');
  end if;

  if v_role = 'banned' then
    perform set_config('response.status', '403', true);
    return json_build_object('message', 'Аккаунт заблокирован администратором');
  end if;

  delete from wiki_sessions where expires_at < now();
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into wiki_sessions (token, username, expires_at) values (v_token, v_user, now() + interval '30 days');
  return json_build_object('token', v_token, 'username', v_user, 'role', v_role);
end $$;

-- ===================== 5. Регистрация (не больше 5 в час с одного IP) =====================
create or replace function public.account_register(p_username text, p_password text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_user text := trim(coalesce(p_username, '')); v_ip text := request_ip(); v_token text;
begin
  if (select count(*) from auth_attempts
      where kind = 'register' and ip = v_ip and created_at > now() - interval '1 hour') >= 5 then
    perform set_config('response.status', '429', true);
    return json_build_object('message', 'Слишком много регистраций с вашего адреса. Попробуйте через час');
  end if;
  if v_user !~ '^[A-Za-z0-9_]{3,20}$' then
    raise exception 'Логин: 3–20 символов, латиница, цифры и _';
  end if;
  if lower(v_user) ~ '^(admin|administrator|moderator|moder|root|system|support|staff|hoichikov4?|goidaslav[0-9_]*)$' then
    raise exception 'Этот логин недоступен, выберите другой';
  end if;
  if length(coalesce(p_password, '')) < 6 then
    raise exception 'Пароль должен быть не короче 6 символов';
  end if;
  if length(p_password) > 72 then
    raise exception 'Пароль слишком длинный (максимум 72 символа)';
  end if;
  if lower(p_password) = lower(v_user) then
    raise exception 'Пароль не должен совпадать с логином';
  end if;
  if exists (select 1 from wiki_accounts where lower(username) = lower(v_user)) then
    raise exception 'Такой логин уже занят';
  end if;
  insert into wiki_accounts (username, password_hash, role) values (v_user, crypt(p_password, gen_salt('bf', 10)), 'user');
  insert into auth_attempts (kind, ip, username) values ('register', v_ip, lower(v_user));
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into wiki_sessions (token, username, expires_at) values (v_token, v_user, now() + interval '30 days');
  return json_build_object('token', v_token, 'username', v_user, 'role', 'user');
end $$;

-- ===================== 6. Смена пароля =====================
-- После смены все остальные устройства выходят из аккаунта.
create or replace function public.account_change_password(p_token text, p_old text, p_new text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_user text; v_hash text;
begin
  select a.username, a.password_hash into v_user, v_hash
  from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role <> 'banned';
  if v_user is null then raise exception 'Сессия истекла, войдите заново'; end if;
  if v_hash is distinct from crypt(coalesce(p_old, ''), v_hash) then
    perform pg_sleep(1);
    raise exception 'Текущий пароль указан неверно';
  end if;
  if length(coalesce(p_new, '')) < 6 then raise exception 'Новый пароль должен быть не короче 6 символов'; end if;
  if length(p_new) > 72 then raise exception 'Пароль слишком длинный (максимум 72 символа)'; end if;
  if p_new = p_old then raise exception 'Новый пароль совпадает с текущим'; end if;
  if lower(p_new) = lower(v_user) then raise exception 'Пароль не должен совпадать с логином'; end if;
  update wiki_accounts set password_hash = crypt(p_new, gen_salt('bf', 10)) where username = v_user;
  delete from wiki_sessions where username = v_user and token <> p_token;
  return json_build_object('ok', true);
end $$;

-- ===================== 7. Админ-панель =====================
create or replace function public.admin_list_users(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  return coalesce((
    select json_agg(u order by u.created_at desc) from (
      select a.username, a.role, a.created_at,
        (select count(*) from forum_posts p where p.author = a.username) as posts,
        (select count(*) from wiki_sessions s where s.username = a.username and s.expires_at > now()) as sessions
      from wiki_accounts a
    ) u), '[]'::json);
end $$;

-- Роли: user, editor (правит вики), admin, banned. Свою роль поменять нельзя.
create or replace function public.admin_set_role(p_token text, p_username text, p_role text) returns void
language plpgsql security definer set search_path = public as $$
declare v_admin text;
begin
  select a.username into v_admin from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role = 'admin';
  if v_admin is null then raise exception 'Только для администратора'; end if;
  if p_role is null or p_role not in ('user', 'editor', 'admin', 'banned') then raise exception 'Неизвестная роль'; end if;
  if lower(p_username) = lower(v_admin) then raise exception 'Свою роль менять нельзя'; end if;
  update wiki_accounts set role = p_role where username = p_username;
  if not found then raise exception 'Пользователь не найден'; end if;
  if p_role = 'banned' then delete from wiki_sessions where username = p_username; end if;
end $$;

-- Удалить все темы и сообщения пользователя (для спама)
create or replace function public.admin_purge_user_posts(p_token text, p_username text) returns int
language plpgsql security definer set search_path = public as $$
declare v_t int; v_p int;
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  delete from forum_topics where author = p_username;
  get diagnostics v_t = row_count;
  delete from forum_posts where author = p_username;
  get diagnostics v_p = row_count;
  update forum_topics t set
    posts_count  = greatest((select count(*) from forum_posts p where p.topic_id = t.id), 1),
    last_post_at = coalesce((select max(p.created_at) from forum_posts p where p.topic_id = t.id), t.created_at);
  return v_t + v_p;
end $$;

-- ===================== 8. Форум: закрепление, закрытие, правка =====================
alter table public.forum_topics add column if not exists pinned boolean not null default false;
alter table public.forum_topics add column if not exists locked boolean not null default false;
alter table public.forum_posts  add column if not exists edited_at timestamptz;
create index if not exists forum_topics_order_idx on public.forum_topics (pinned desc, last_post_at desc);

-- Автор сообщения: вошёл, не заблокирован, не чаще раза в 10 секунд
create or replace function public.forum_check_author(p_token text) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  if v_user is null then raise exception 'Войдите или зарегистрируйтесь, чтобы писать на форуме'; end if;
  if v_role = 'banned' then raise exception 'Аккаунт заблокирован'; end if;
  if exists (select 1 from forum_posts where author = v_user and created_at > now() - interval '10 seconds') then
    raise exception 'Слишком часто. Подождите несколько секунд';
  end if;
  return v_user;
end $$;
revoke execute on function public.forum_check_author(text) from public, anon, authenticated;

create or replace function public.forum_reply(p_token text, p_topic_id bigint, p_body text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_locked boolean;
begin
  v_user := forum_check_author(p_token);
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Напишите текст сообщения'; end if;
  select locked into v_locked from forum_topics where id = p_topic_id;
  if not found then raise exception 'Тема не найдена'; end if;
  if v_locked and coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Тема закрыта для ответов'; end if;
  insert into forum_posts (topic_id, author, body) values (p_topic_id, v_user, left(trim(p_body), 5000));
  update forum_topics set last_post_at = now(), posts_count = posts_count + 1 where id = p_topic_id;
end $$;

create or replace function public.forum_set_topic_flags(p_token text, p_topic_id bigint, p_pinned boolean default null, p_locked boolean default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  update forum_topics set pinned = coalesce(p_pinned, pinned), locked = coalesce(p_locked, locked) where id = p_topic_id;
  if not found then raise exception 'Тема не найдена'; end if;
end $$;

-- Править может автор или админ. Для первого сообщения можно поменять и название темы.
create or replace function public.forum_edit_post(p_token text, p_post_id bigint, p_body text, p_title text default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts; v_locked boolean;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or v_role = 'banned' or (v_user <> v_post.author and v_role <> 'admin') then raise exception 'Нет прав'; end if;
  select locked into v_locked from forum_topics where id = v_post.topic_id;
  if v_locked and v_role <> 'admin' then raise exception 'Тема закрыта'; end if;
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Сообщение не может быть пустым'; end if;
  update forum_posts set body = left(trim(p_body), 5000), edited_at = now() where id = p_post_id;
  if p_title is not null and v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    if length(trim(p_title)) < 3 then raise exception 'Название темы слишком короткое'; end if;
    update forum_topics set title = left(trim(p_title), 150) where id = v_post.topic_id;
  end if;
end $$;

-- Значки «Админ» / «Редактор» на форуме
create or replace function public.forum_staff() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('username', username, 'role', role)), '[]'::json)
  from wiki_accounts where role in ('admin', 'editor');
$$;

-- ===================== 9. Вики: проверки и история правок =====================
alter table public.wiki_articles add column if not exists updated_at timestamptz;
alter table public.wiki_articles add column if not exists updated_by text;

drop function if exists public.save_wiki_article(text, text, text, text, jsonb, text);
create or replace function public.save_wiki_article(
  p_token text, p_id text, p_title text, p_category text, p_infobox jsonb, p_content text, p_create boolean default false)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  if coalesce(v_role, '') not in ('admin', 'editor') then raise exception 'Нет прав на редактирование вики'; end if;
  if p_id is null or p_id !~ '^[a-z0-9_-]{1,80}$' then
    raise exception 'ID статьи: латиница в нижнем регистре, цифры, _ и - (до 80 символов)';
  end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(p_title) > 200 then raise exception 'Название статьи: от 1 до 200 символов'; end if;
  if length(coalesce(p_content, '')) > 200000 then raise exception 'Статья слишком длинная'; end if;
  if p_create and exists (select 1 from wiki_articles where id = p_id) then
    raise exception 'Статья с таким ID уже есть — выберите другой ID';
  end if;
  insert into wiki_articles (id, title, category, infobox, content, updated_at, updated_by)
  values (p_id, trim(p_title), left(trim(coalesce(p_category, '')), 60), p_infobox, coalesce(p_content, ''), now(), v_user)
  on conflict (id) do update set title = excluded.title, category = excluded.category, infobox = excluded.infobox,
    content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
end $$;

-- ===================== 10. Права на вызов =====================
grant execute on function
  public.wiki_me(text), public.wiki_login(text, text), public.account_register(text, text),
  public.account_change_password(text, text, text),
  public.admin_list_users(text), public.admin_set_role(text, text, text), public.admin_purge_user_posts(text, text),
  public.save_wiki_article(text, text, text, text, jsonb, text, boolean),
  public.forum_reply(text, bigint, text), public.forum_set_topic_flags(text, bigint, boolean, boolean),
  public.forum_edit_post(text, bigint, text, text), public.forum_staff()
to anon, authenticated;

notify pgrst, 'reload schema';

select 'ok' as result;
