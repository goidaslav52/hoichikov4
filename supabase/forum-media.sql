-- Регистрация, роли, медиа на главной и форум для hoichikov4.org
-- Запускать после accounts.sql. Паролей в файле нет.

-- ===================== АККАУНТЫ =====================

-- Кто вошёл: { username, role } или null
create or replace function public.wiki_me(p_token text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('username', a.username, 'role', a.role)
  from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
$$;

-- Роль вошедшего (для проверок внутри функций)
create or replace function public.session_role(p_token text) returns text
language sql stable security definer set search_path = public as $$
  select a.role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
$$;
revoke execute on function public.session_role(text) from public, anon, authenticated;

-- Вход теперь возвращает и роль
create or replace function public.wiki_login(p_username text, p_password text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_user text; v_role text; v_token text;
begin
  select username, role into v_user, v_role from wiki_accounts
  where lower(username) = lower(trim(p_username)) and password_hash = crypt(p_password, password_hash);
  if v_user is null then
    perform pg_sleep(1);
    raise exception 'Неверный логин или пароль';
  end if;
  delete from wiki_sessions where expires_at < now();
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into wiki_sessions (token, username, expires_at) values (v_token, v_user, now() + interval '30 days');
  return json_build_object('token', v_token, 'username', v_user, 'role', v_role);
end $$;

-- Регистрация обычного пользователя (роль user: форум, без правки вики)
create or replace function public.account_register(p_username text, p_password text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v_user text := trim(p_username); v_token text;
begin
  if v_user !~ '^[A-Za-z0-9_]{3,20}$' then
    raise exception 'Логин: 3–20 символов, латиница, цифры и _';
  end if;
  if length(coalesce(p_password, '')) < 6 then
    raise exception 'Пароль должен быть не короче 6 символов';
  end if;
  if exists (select 1 from wiki_accounts where lower(username) = lower(v_user)) then
    raise exception 'Такой логин уже занят';
  end if;
  insert into wiki_accounts (username, password_hash, role) values (v_user, crypt(p_password, gen_salt('bf')), 'user');
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into wiki_sessions (token, username, expires_at) values (v_token, v_user, now() + interval '30 days');
  return json_build_object('token', v_token, 'username', v_user, 'role', 'user');
end $$;

-- Вики теперь могут править только admin и editor (не обычные пользователи форума)
create or replace function public.save_wiki_article(p_token text, p_id text, p_title text, p_category text, p_infobox jsonb, p_content text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') not in ('admin', 'editor') then raise exception 'Нет прав на редактирование вики'; end if;
  insert into wiki_articles (id, title, category, infobox, content)
  values (p_id, p_title, p_category, p_infobox, p_content)
  on conflict (id) do update set title = excluded.title, category = excluded.category,
    infobox = excluded.infobox, content = excluded.content;
end $$;

create or replace function public.delete_wiki_article(p_token text, p_id text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') not in ('admin', 'editor') then raise exception 'Нет прав на редактирование вики'; end if;
  delete from wiki_articles where id = p_id;
end $$;

-- ===================== МЕДИА НА ГЛАВНОЙ =====================

create table if not exists public.site_media (
  id         bigint generated always as identity primary key,
  kind       text not null check (kind in ('card', 'photo', 'video')),
  title      text not null default '',
  body       text not null default '',
  media_url  text not null default '',
  link_url   text not null default '',
  created_by text,
  created_at timestamptz not null default now()
);
alter table public.site_media enable row level security;
drop policy if exists "site_media read" on public.site_media;
create policy "site_media read" on public.site_media for select to anon, authenticated using (true);
revoke insert, update, delete on public.site_media from anon, authenticated;
grant select on public.site_media to anon, authenticated;

create or replace function public.media_add(p_token text, p_kind text, p_title text, p_body text, p_media_url text, p_link_url text)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_id bigint;
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  if coalesce(p_media_url, '') <> '' and p_media_url !~ '^https://' then raise exception 'Ссылка на медиа должна начинаться с https://'; end if;
  if coalesce(p_link_url, '') <> '' and p_link_url !~ '^https?://' and p_link_url !~ '^/' then raise exception 'Ссылка кнопки должна начинаться с https:// или /'; end if;
  insert into site_media (kind, title, body, media_url, link_url, created_by)
  values (p_kind, left(coalesce(p_title, ''), 200), left(coalesce(p_body, ''), 2000),
          coalesce(p_media_url, ''), coalesce(p_link_url, ''), (select username from wiki_sessions where token = p_token))
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.media_delete(p_token text, p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  delete from site_media where id = p_id;
end $$;

-- ===================== ФОРУМ =====================

create table if not exists public.forum_topics (
  id           bigint generated always as identity primary key,
  title        text not null,
  author       text not null,
  created_at   timestamptz not null default now(),
  last_post_at timestamptz not null default now(),
  posts_count  int not null default 1
);
create table if not exists public.forum_posts (
  id         bigint generated always as identity primary key,
  topic_id   bigint not null references public.forum_topics(id) on delete cascade,
  author     text not null,
  body       text not null,
  created_at timestamptz not null default now()
);
create index if not exists forum_posts_topic_idx on public.forum_posts(topic_id, created_at);

alter table public.forum_topics enable row level security;
alter table public.forum_posts enable row level security;
drop policy if exists "forum_topics read" on public.forum_topics;
drop policy if exists "forum_posts read" on public.forum_posts;
create policy "forum_topics read" on public.forum_topics for select to anon, authenticated using (true);
create policy "forum_posts read" on public.forum_posts for select to anon, authenticated using (true);
revoke insert, update, delete on public.forum_topics, public.forum_posts from anon, authenticated;
grant select on public.forum_topics, public.forum_posts to anon, authenticated;

-- Не чаще одного сообщения в 10 секунд
create or replace function public.forum_check_author(p_token text) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from wiki_sessions where token = p_token and expires_at > now();
  if v_user is null then raise exception 'Войдите или зарегистрируйтесь, чтобы писать на форуме'; end if;
  if exists (select 1 from forum_posts where author = v_user and created_at > now() - interval '10 seconds') then
    raise exception 'Слишком часто. Подождите несколько секунд';
  end if;
  return v_user;
end $$;
revoke execute on function public.forum_check_author(text) from public, anon, authenticated;

create or replace function public.forum_create_topic(p_token text, p_title text, p_body text)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_user text; v_id bigint;
begin
  v_user := forum_check_author(p_token);
  if length(trim(coalesce(p_title, ''))) < 3 then raise exception 'Название темы слишком короткое'; end if;
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Напишите текст сообщения'; end if;
  insert into forum_topics (title, author) values (left(trim(p_title), 150), v_user) returning id into v_id;
  insert into forum_posts (topic_id, author, body) values (v_id, v_user, left(trim(p_body), 5000));
  return v_id;
end $$;

create or replace function public.forum_reply(p_token text, p_topic_id bigint, p_body text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  v_user := forum_check_author(p_token);
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Напишите текст сообщения'; end if;
  if not exists (select 1 from forum_topics where id = p_topic_id) then raise exception 'Тема не найдена'; end if;
  insert into forum_posts (topic_id, author, body) values (p_topic_id, v_user, left(trim(p_body), 5000));
  update forum_topics set last_post_at = now(), posts_count = posts_count + 1 where id = p_topic_id;
end $$;

-- Удалить сообщение может автор или админ. Удаление первого сообщения удаляет тему.
create or replace function public.forum_delete_post(p_token text, p_post_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or (v_user <> v_post.author and v_role <> 'admin') then raise exception 'Нет прав'; end if;
  if v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    delete from forum_topics where id = v_post.topic_id;
  else
    delete from forum_posts where id = p_post_id;
    update forum_topics set posts_count = greatest(posts_count - 1, 1) where id = v_post.topic_id;
  end if;
end $$;

grant execute on function
  public.wiki_me(text), public.wiki_login(text, text), public.account_register(text, text),
  public.save_wiki_article(text, text, text, text, jsonb, text), public.delete_wiki_article(text, text),
  public.media_add(text, text, text, text, text, text), public.media_delete(text, bigint),
  public.forum_create_topic(text, text, text), public.forum_reply(text, bigint, text), public.forum_delete_post(text, bigint)
to anon, authenticated;

select 'ok' as result;
