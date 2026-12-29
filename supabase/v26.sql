-- v26: 3D-дом с портретами на /dom/. Идемпотентно.
--
-- Расстановку и картинки читают все, меняет только главный администратор (is_owner).
-- Картинка видна гостям, только если она есть в сохранённой расстановке; убранные со стен стираются из базы при сохранении.

create table if not exists public.dom_layout (
  id smallint primary key default 1 check (id = 1),
  items jsonb not null,                   -- [{ wall, u, v, w, ar, frame, title, sub, shift, ph, img, k }], k — ключ картинки
  rev int not null default 1,             -- растёт при каждом сохранении: по нему видно правку с другого устройства
  updated_at timestamptz not null default now()
);
alter table public.dom_layout enable row level security;
revoke all on public.dom_layout from public, anon, authenticated;

create table if not exists public.dom_images (
  key text primary key,
  data text not null,                     -- data:image/…;base64,…
  bytes int not null,
  created_at timestamptz not null default now()
);
alter table public.dom_images enable row level security;
revoke all on public.dom_images from public, anon, authenticated;

-- Вход главного администратора или ошибка
create or replace function public.dom_owner(p_token text) returns text
language plpgsql stable security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if v_role is distinct from 'admin' or not coalesce(is_owner(v_user), false) then raise exception 'Портреты в доме меняет только владелец сайта'; end if;
  return v_user;
end $$;
revoke execute on function public.dom_owner(text) from public, anon, authenticated;

-- ===================== Чтение (все) =====================
create or replace function public.dom_get() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('rev', rev, 'items', items) from dom_layout where id = 1;
$$;

create or replace function public.dom_image(p_key text) returns text
language sql stable security definer set search_path = public as $$
  select i.data from dom_images i where i.key = p_key
    and exists (select 1 from dom_layout l, jsonb_array_elements(l.items) x where x ->> 'k' = i.key);
$$;

-- ===================== Запись (только владелец) =====================
create or replace function public.dom_image_put(p_token text, p_key text, p_data text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dom_owner(p_token);
  if p_key is null or p_key !~ '^[a-z0-9]{6,40}$' or p_data is null then raise exception 'Неверная картинка'; end if;
  if length(p_data) > 1200000 then raise exception 'Картинка слишком большая'; end if;
  if p_data !~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$' then raise exception 'Неверная картинка'; end if;
  perform pg_advisory_xact_lock(hashtext('dom'));
  if (select coalesce(sum(bytes), 0) from dom_images) + length(p_data) > 40 * 1024 * 1024 then raise exception 'В доме кончилось место для картинок (40 МБ)'; end if;
  insert into dom_images(key, data, bytes) values (p_key, p_data, length(p_data)) on conflict (key) do nothing;
end $$;

-- Ответ: { rev } или { conflict: true, rev }, если на сайте уже другая расстановка
create or replace function public.dom_save(p_token text, p_items jsonb, p_rev int) returns json
language plpgsql security definer set search_path = public as $$
declare v_rev int; v_keys text[];
begin
  perform dom_owner(p_token);
  if p_items is null or jsonb_typeof(p_items) <> 'array' then raise exception 'Неверная расстановка'; end if;
  if jsonb_array_length(p_items) > 120 or octet_length(p_items::text) > 100000 then raise exception 'Слишком много портретов'; end if;
  if exists (select 1 from jsonb_array_elements(p_items) x where jsonb_typeof(x) <> 'object') then raise exception 'Неверная расстановка'; end if;
  perform pg_advisory_xact_lock(hashtext('dom'));
  select rev into v_rev from dom_layout where id = 1;
  if coalesce(v_rev, 0) <> coalesce(p_rev, 0) then return json_build_object('conflict', true, 'rev', v_rev); end if;
  select coalesce(array_agg(distinct x ->> 'k'), '{}') into v_keys from jsonb_array_elements(p_items) x where x ->> 'k' is not null;
  if exists (select 1 from unnest(v_keys) k where not exists (select 1 from dom_images i where i.key = k)) then raise exception 'Не все картинки загрузились, попробуйте ещё раз'; end if;
  insert into dom_layout(id, items, rev) values (1, p_items, 1)
    on conflict (id) do update set items = excluded.items, rev = dom_layout.rev + 1, updated_at = now() returning rev into v_rev;
  delete from dom_images where key <> all (v_keys);
  return json_build_object('rev', v_rev);
end $$;

-- ===================== Права на вызов =====================
grant execute on function public.dom_get(), public.dom_image(text), public.dom_image_put(text, text, text), public.dom_save(text, jsonb, int) to anon, authenticated;

notify pgrst, 'reload schema';
insert into public.schema_migrations(version) values ('v26') on conflict do nothing;
