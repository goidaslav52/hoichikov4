-- v15: страница «О сайте» (/about/). Читают все, меняет только главный администратор (site_owner()).
-- Каждое сохранение пишется в историю, старую версию можно вернуть. Идемпотентно.

create table if not exists public.site_pages (
  slug text primary key,
  title text not null,
  body text not null,
  updated_at timestamptz not null default now(),
  updated_by text
);
alter table public.site_pages enable row level security;
revoke all on public.site_pages from anon, authenticated;

create table if not exists public.site_page_versions (
  id bigint generated always as identity primary key,
  slug text not null,
  title text not null,
  body text not null,
  saved_at timestamptz not null default now(),
  saved_by text
);
create index if not exists site_page_versions_slug_idx on public.site_page_versions(slug, id desc);
alter table public.site_page_versions enable row level security;
revoke all on public.site_page_versions from anon, authenticated;

insert into public.site_pages(slug, title, body, updated_by) values ('about', 'О сайте',
'# О сайте

**hoichikov4.org** — база знаний, вики, форум и инструменты сообщества.

## Что здесь есть

- **Вики** — статьи, которые пишут участники
- **Форум** — обсуждения по разделам
- **Чаты** — личные сообщения, группы и голосовой чат
- **Генератор парламента** — схемы распределения мест

## Связь

Вопросы и предложения — в [Telegram](https://t.me/hoichikov4) или на почту GOIDA52@hoichikov4.org.', 'goidaslav52')
on conflict (slug) do nothing;

-- Прочитать страницу (для всех)
create or replace function public.page_get(p_slug text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('slug', slug, 'title', title, 'body', body, 'updated_at', updated_at, 'updated_by', updated_by)
  from site_pages where slug = p_slug;
$$;

-- Сохранить (только главный администратор)
create or replace function public.page_save(p_token text, p_slug text, p_title text, p_body text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_title text := left(trim(coalesce(p_title, '')), 120); v_body text := coalesce(p_body, ''); old site_pages;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if not is_owner(v_user) then raise exception 'Менять эту страницу может только главный администратор'; end if;
  if p_slug is null or p_slug !~ '^[a-z0-9-]{1,40}$' then raise exception 'Неверная страница'; end if;
  if length(v_title) < 1 then raise exception 'Укажите заголовок'; end if;
  if length(v_body) > 100000 then raise exception 'Текст длиннее 100 000 символов'; end if;
  select * into old from site_pages where slug = p_slug;
  if old.slug is not null and old.title = v_title and old.body = v_body then
    return page_get(p_slug);
  end if;
  -- Предыдущая версия уходит в историю
  if old.slug is not null then
    insert into site_page_versions(slug, title, body, saved_at, saved_by) values (old.slug, old.title, old.body, old.updated_at, old.updated_by);
    delete from site_page_versions where slug = p_slug and id not in (select id from site_page_versions where slug = p_slug order by id desc limit 100);
  end if;
  insert into site_pages(slug, title, body, updated_at, updated_by) values (p_slug, v_title, v_body, now(), v_user)
  on conflict (slug) do update set title = excluded.title, body = excluded.body, updated_at = now(), updated_by = excluded.updated_by;
  perform log_admin(v_user, 'page_update', p_slug, v_title);
  return page_get(p_slug);
end $$;

-- История версий (только главный администратор)
create or replace function public.page_history(p_token text, p_slug text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if not is_owner(v_user) then raise exception 'Только для главного администратора'; end if;
  return coalesce((select json_agg(json_build_object('id', id, 'title', title, 'saved_at', saved_at, 'saved_by', saved_by, 'length', length(body)) order by id desc)
    from site_page_versions where slug = p_slug), '[]'::json);
end $$;

create or replace function public.page_version(p_token text, p_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if not is_owner(v_user) then raise exception 'Только для главного администратора'; end if;
  return (select json_build_object('id', id, 'slug', slug, 'title', title, 'body', body, 'saved_at', saved_at) from site_page_versions where id = p_id);
end $$;

grant execute on function public.page_get(text), public.page_save(text, text, text, text),
  public.page_history(text, text), public.page_version(text, bigint) to anon, authenticated;
