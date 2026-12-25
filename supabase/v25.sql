-- v25: схемы редактора /diagram/ в аккаунте, общая галерея, вставка в вики [[diagram:ID]]. Идемпотентно.
--
-- Схема (data) и её картинки лежат отдельно: при правке текста картинки заново не отправляются.
-- Закрытую схему видит только автор и администратор, открытую (is_public) — все: в галерее, по ссылке и в статьях.

create table if not exists public.diagrams (
  id bigint generated always as identity primary key,
  author text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  title text not null,
  data jsonb not null,                    -- { v, bg, items: [...] }, формат описан в начале diagram/diagram.js
  thumb text,                             -- маленькая картинка для списков, data:image/…
  items int not null default 0,
  bytes int not null default 0,           -- data + thumb
  rev int not null default 1,             -- растёт при каждом сохранении: по нему видно правку с другого устройства
  is_public boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists diagrams_author_idx on public.diagrams(author, updated_at desc);
create index if not exists diagrams_public_idx on public.diagrams(published_at desc, id desc) where is_public;
alter table public.diagrams enable row level security;
revoke all on public.diagrams from anon, authenticated;

create table if not exists public.diagram_images (
  diagram_id bigint not null references public.diagrams(id) on delete cascade,
  key text not null,
  data text not null,                     -- data:image/…;base64,…
  bytes int not null,
  primary key (diagram_id, key)
);
alter table public.diagram_images enable row level security;
revoke all on public.diagram_images from anon, authenticated;

-- ===================== Лимиты места (база 500 МБ) =====================
create or replace function public.diagram_caps(out user_cap bigint, out total_cap bigint, out image_cap int, out data_cap int, out user_count int)
language sql stable as $$ select 12::bigint * 1024 * 1024, 70::bigint * 1024 * 1024, 700000, 1000000, 100 $$;
revoke execute on function public.diagram_caps() from public, anon, authenticated;

-- Хватит ли места, если добавить p_add байт
create or replace function public.diagram_reserve(p_user text, p_add bigint) returns void
language plpgsql security definer set search_path = public as $$
declare c record; v bigint;
begin
  if p_add <= 0 then return; end if;
  select * into c from diagram_caps();
  select coalesce((select sum(d.bytes) from diagrams d where d.author = p_user), 0)
       + coalesce((select sum(i.bytes) from diagram_images i join diagrams d on d.id = i.diagram_id where d.author = p_user), 0) into v;
  if v + p_add > c.user_cap then raise exception 'В аккаунте кончилось место для схем (12 МБ). Удалите ненужные схемы или картинки'; end if;
  select coalesce((select sum(bytes) from diagrams), 0) + coalesce((select sum(bytes) from diagram_images), 0) into v;
  if v + p_add > c.total_cap then raise exception 'На сайте кончилось место для схем. Схема осталась в браузере'; end if;
end $$;
revoke execute on function public.diagram_reserve(text, bigint) from public, anon, authenticated;

-- ===================== Сохранение =====================
-- p_id null — новая схема (всегда закрытая). p_rev — какую версию правили; null — заменить любую.
-- Ответ: { id, rev, missing: [ключи картинок, которых ещё нет] } | { conflict: true, rev } | { gone: true }
create or replace function public.diagram_save(p_token text, p_id bigint, p_title text, p_data jsonb, p_thumb text default null, p_rev int default null)
returns json language plpgsql security definer set search_path = public as $$
declare v_user text; v_id bigint; v_rev int; v_old diagrams; v_bytes int; v_title text; v_data jsonb; c record; v_keys text[];
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы сохранять схемы'; end if;
  select * into c from diagram_caps();
  if p_data is null or jsonb_typeof(p_data) <> 'object' or jsonb_typeof(p_data -> 'items') is distinct from 'array' then raise exception 'Неверные данные схемы'; end if;
  v_data := jsonb_build_object('v', 1, 'bg', p_data -> 'bg', 'items', p_data -> 'items');
  if jsonb_array_length(v_data -> 'items') > 5000 or octet_length(v_data::text) > c.data_cap then raise exception 'Схема слишком большая для аккаунта. Сохраните её файлом'; end if;
  if p_thumb is not null and (length(p_thumb) > 60000 or p_thumb !~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$') then p_thumb := null; end if;
  v_title := coalesce(nullif(left(trim(coalesce(p_title, '')), 80), ''), 'Без названия');

  perform pg_advisory_xact_lock(hashtext('diagram:' || v_user));
  if p_id is null then
    if (select count(*) from diagrams where author = v_user) >= c.user_count then raise exception 'В аккаунте не больше % схем', c.user_count; end if;
  else
    select * into v_old from diagrams where id = p_id and author = v_user for update;
    if v_old.id is null then return json_build_object('gone', true); end if;
    if p_rev is not null and p_rev <> v_old.rev then return json_build_object('conflict', true, 'rev', v_old.rev); end if;
    p_thumb := coalesce(p_thumb, v_old.thumb);
  end if;
  v_bytes := octet_length(v_data::text) + coalesce(length(p_thumb), 0);
  perform diagram_reserve(v_user, v_bytes - coalesce(v_old.bytes, 0));

  if p_id is null then
    insert into diagrams(author, title, data, thumb, items, bytes)
    values (v_user, v_title, v_data, p_thumb, jsonb_array_length(v_data -> 'items'), v_bytes) returning id, rev into v_id, v_rev;
  else
    update diagrams set title = v_title, data = v_data, thumb = p_thumb, items = jsonb_array_length(v_data -> 'items'), bytes = v_bytes, rev = rev + 1, updated_at = now()
    where id = p_id returning id, rev into v_id, v_rev;
  end if;

  select coalesce(array_agg(distinct i ->> 'img'), '{}') into v_keys from jsonb_array_elements(v_data -> 'items') i
  where jsonb_typeof(i) = 'object' and i ->> 'img' ~ '^[A-Za-z0-9_-]{1,40}$';
  delete from diagram_images where diagram_id = v_id and key <> all (v_keys);
  return json_build_object('id', v_id, 'rev', v_rev, 'missing',
    (select coalesce(json_agg(k), '[]'::json) from unnest(v_keys) k where not exists (select 1 from diagram_images x where x.diagram_id = v_id and x.key = k)));
end $$;

create or replace function public.diagram_image_put(p_token text, p_id bigint, p_key text, p_data text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; c record;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы сохранять схемы'; end if;
  select * into c from diagram_caps();
  if p_key is null or p_key !~ '^[A-Za-z0-9_-]{1,40}$' or p_data is null then raise exception 'Неверная картинка'; end if;
  if length(p_data) > c.image_cap then raise exception 'Картинка слишком большая'; end if;
  if p_data !~ '^data:image/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$' then raise exception 'Неверная картинка'; end if;
  perform pg_advisory_xact_lock(hashtext('diagram:' || v_user));
  -- только картинки, которые есть в сохранённой схеме
  if not exists (select 1 from diagrams d where d.id = p_id and d.author = v_user
                 and exists (select 1 from jsonb_array_elements(d.data -> 'items') i where jsonb_typeof(i) = 'object' and i ->> 'img' = p_key)) then
    raise exception 'Схема не найдена';
  end if;
  if exists (select 1 from diagram_images where diagram_id = p_id and key = p_key) then return; end if;
  perform diagram_reserve(v_user, length(p_data));
  insert into diagram_images(diagram_id, key, data, bytes) values (p_id, p_key, p_data, length(p_data));
end $$;

-- Открыть всем или закрыть
create or replace function public.diagram_publish(p_token text, p_id bigint, p_public boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_user text; v_ok boolean;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы открыть схему всем'; end if;
  if coalesce(p_public, false) and exists (select 1 from diagrams where id = p_id and author = v_user and items = 0) then raise exception 'Схема пока пустая'; end if;
  update diagrams set is_public = coalesce(p_public, false),
    published_at = case when p_public then coalesce(published_at, now()) else published_at end
  where id = p_id and author = v_user returning is_public into v_ok;
  if v_ok is null then raise exception 'Схема не найдена'; end if;
  return v_ok;
end $$;

create or replace function public.diagram_delete(p_token text, p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; d record;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  select author, title, is_public into d from diagrams where id = p_id;
  if d.author is null or (v_user <> d.author and v_role <> 'admin') then raise exception 'Схема не найдена'; end if;
  delete from diagrams where id = p_id;
  if v_user <> d.author then perform log_admin(v_user, 'diagram_delete', d.author, '«' || d.title || '», схема #' || p_id); end if;
end $$;

-- ===================== Чтение =====================
-- Видна ли схема тому, кто спрашивает (протухший вход — ошибка, а не «схемы нет»)
create or replace function public.diagram_visible(p_token text, p_id bigint, out ok boolean, out mine boolean)
language plpgsql stable security definer set search_path = public as $$
declare v_user text; v_role text; d record;
begin
  if coalesce(p_token, '') <> '' then select username, role into v_user, v_role from session_user_role(p_token); end if;
  select author, is_public into d from diagrams where id = p_id;
  mine := coalesce(d.author = v_user, false);
  ok := d.author is not null and (d.is_public or mine or coalesce(v_role = 'admin', false));
  if not ok and coalesce(p_token, '') <> '' and v_user is null then raise exception 'Войдите в аккаунт заново'; end if;
end $$;
revoke execute on function public.diagram_visible(text, bigint) from public, anon, authenticated;

create or replace function public.diagram_head(p_token text, p_id bigint) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('id', d.id, 'title', d.title, 'author', d.author, 'rev', d.rev, 'is_public', d.is_public, 'mine', v.mine)
  from diagram_visible(p_token, p_id) v join diagrams d on d.id = p_id where v.ok;
$$;

create or replace function public.diagram_get(p_token text, p_id bigint) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('id', d.id, 'title', d.title, 'author', d.author, 'rev', d.rev, 'is_public', d.is_public, 'mine', v.mine,
    'updated_at', d.updated_at, 'data', d.data,
    'images', (select coalesce(json_object_agg(i.key, i.data), '{}'::json) from diagram_images i where i.diagram_id = d.id))
  from diagram_visible(p_token, p_id) v join diagrams d on d.id = p_id where v.ok;
$$;

create or replace function public.diagram_mine(p_token text) returns json
language plpgsql stable security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт заново'; end if;
  return (select coalesce(json_agg(x order by x.updated_at desc), '[]'::json) from (
    select id, title, thumb, items, rev, is_public, updated_at from diagrams where author = v_user) x);
end $$;

-- Галерея: новые сверху, по p_limit штук; p_search — по названию и автору
create or replace function public.diagram_public(p_search text default null, p_offset int default 0, p_limit int default 24) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.published_at desc, x.id desc), '[]'::json) from (
    select d.id, d.title, d.author, d.thumb, d.items, d.published_at, d.updated_at
    from diagrams d join wiki_accounts a on a.username = d.author
    where d.is_public and a.role <> 'banned'
      and (coalesce(trim(p_search), '') = '' or position(lower(trim(p_search)) in lower(d.title)) > 0 or position(lower(trim(p_search)) in lower(d.author)) > 0)
    order by d.published_at desc, d.id desc
    offset greatest(coalesce(p_offset, 0), 0) limit least(greatest(coalesce(p_limit, 24), 1), 60)) x;
$$;

-- ===================== Права на вызов =====================
grant execute on function
  public.diagram_save(text, bigint, text, jsonb, text, int), public.diagram_image_put(text, bigint, text, text),
  public.diagram_publish(text, bigint, boolean), public.diagram_delete(text, bigint),
  public.diagram_head(text, bigint), public.diagram_get(text, bigint), public.diagram_mine(text), public.diagram_public(text, int, int)
to anon, authenticated;

notify pgrst, 'reload schema';
insert into public.schema_migrations(version) values ('v25') on conflict do nothing;
