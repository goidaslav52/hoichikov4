-- Система аккаунтов для вики hoichikov4.org (исходная версия; функции входа позже заменены в v3.sql)
-- Копия accounts.sql БЕЗ создания аккаунта администратора: пароля здесь нет.
-- Оригинал accounts.sql с паролем лежит только у владельца и в git не попадает.

create extension if not exists pgcrypto with schema extensions;

-- Аккаунты (пароли хранятся только в виде bcrypt-хеша)
create table if not exists public.wiki_accounts (
  username      text primary key,
  password_hash text not null,
  role          text not null default 'editor',
  created_at    timestamptz not null default now()
);

-- Сессии после входа (токен живёт 30 дней)
create table if not exists public.wiki_sessions (
  token      text primary key,
  username   text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  expires_at timestamptz not null
);

-- Из браузера эти таблицы читать нельзя: только через функции ниже
alter table public.wiki_accounts enable row level security;
alter table public.wiki_sessions enable row level security;
revoke all on public.wiki_accounts, public.wiki_sessions from anon, authenticated;

-- Удаляем старые функции, которые принимали секретный код (p_code)
do $$
declare r record;
begin
  for r in
    select p.oid::regprocedure as sig
    from pg_proc p
    where p.pronamespace = 'public'::regnamespace
      and p.proname in ('save_wiki_article', 'delete_wiki_article')
  loop
    execute 'drop function ' || r.sig;
  end loop;
end $$;

-- Кто вошёл по этому токену (null — никто)
create or replace function public.wiki_whoami(p_token text)
returns text
language sql stable security definer
set search_path = public
as $$
  select username from wiki_sessions
  where token = p_token and expires_at > now();
$$;

-- Вход: возвращает { token, username }
create or replace function public.wiki_login(p_username text, p_password text)
returns json
language plpgsql security definer
set search_path = public, extensions
as $$
declare
  v_user  text;
  v_token text;
begin
  select username into v_user
  from wiki_accounts
  where lower(username) = lower(trim(p_username))
    and password_hash = crypt(p_password, password_hash);

  if v_user is null then
    perform pg_sleep(1); -- замедляем подбор пароля
    raise exception 'Неверный логин или пароль';
  end if;

  delete from wiki_sessions where expires_at < now();
  v_token := encode(gen_random_bytes(32), 'hex');
  insert into wiki_sessions (token, username, expires_at)
  values (v_token, v_user, now() + interval '30 days');

  return json_build_object('token', v_token, 'username', v_user);
end $$;

-- Выход
create or replace function public.wiki_logout(p_token text)
returns void
language sql security definer
set search_path = public
as $$
  delete from wiki_sessions where token = p_token;
$$;

-- Сохранение статьи (только для вошедших)
create or replace function public.save_wiki_article(
  p_token text, p_id text, p_title text, p_category text, p_infobox jsonb, p_content text
)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if wiki_whoami(p_token) is null then
    raise exception 'Нужно войти в аккаунт';
  end if;

  insert into wiki_articles (id, title, category, infobox, content)
  values (p_id, p_title, p_category, p_infobox, p_content)
  on conflict (id) do update
    set title = excluded.title,
        category = excluded.category,
        infobox = excluded.infobox,
        content = excluded.content;
end $$;

-- Удаление статьи (только для вошедших)
create or replace function public.delete_wiki_article(p_token text, p_id text)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if wiki_whoami(p_token) is null then
    raise exception 'Нужно войти в аккаунт';
  end if;
  delete from wiki_articles where id = p_id;
end $$;

grant execute on function
  public.wiki_whoami(text),
  public.wiki_login(text, text),
  public.wiki_logout(text),
  public.save_wiki_article(text, text, text, text, jsonb, text),
  public.delete_wiki_article(text, text)
to anon, authenticated;

