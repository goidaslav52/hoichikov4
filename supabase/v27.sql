-- v27: дом на /dom/: вход только с аккаунтом, портреты меняют все администраторы, записка в ящике стола (только администраторы),
-- посетители видят друг друга. Идемпотентно.

-- Вход администратора или ошибка
create or replace function public.dom_admin(p_token text) returns text
language plpgsql stable security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if v_role is distinct from 'admin' then raise exception 'Это могут только администраторы сайта'; end if;
  return v_user;
end $$;
revoke execute on function public.dom_admin(text) from public, anon, authenticated;

create or replace function public.dom_image_put(p_token text, p_key text, p_data text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dom_admin(p_token);
  if p_key is null or p_key !~ '^[a-z0-9]{6,40}$' or p_data is null then raise exception 'Неверная картинка'; end if;
  if length(p_data) > 1200000 then raise exception 'Картинка слишком большая'; end if;
  if p_data !~ '^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$' then raise exception 'Неверная картинка'; end if;
  perform pg_advisory_xact_lock(hashtext('dom'));
  if (select coalesce(sum(bytes), 0) from dom_images) + length(p_data) > 40 * 1024 * 1024 then raise exception 'В доме кончилось место для картинок (40 МБ)'; end if;
  insert into dom_images(key, data, bytes) values (p_key, p_data, length(p_data)) on conflict (key) do nothing;
end $$;

create or replace function public.dom_save(p_token text, p_items jsonb, p_rev int) returns json
language plpgsql security definer set search_path = public as $$
declare v_rev int; v_keys text[];
begin
  perform dom_admin(p_token);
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
drop function if exists public.dom_owner(text);

-- ===================== Записка в ящике стола =====================
create table if not exists public.dom_note (
  id smallint primary key default 1 check (id = 1),
  body text not null default '' check (length(body) <= 4000),
  rev int not null default 1,
  updated_by text,
  updated_at timestamptz not null default now()
);
alter table public.dom_note enable row level security;
revoke all on public.dom_note from public, anon, authenticated;

create or replace function public.dom_note_get(p_token text) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  perform dom_admin(p_token);
  return coalesce((select json_build_object('body', body, 'rev', rev, 'by', updated_by, 'at', updated_at) from dom_note where id = 1), json_build_object('body', '', 'rev', 0));
end $$;

-- Ответ: { rev } или { conflict: true, rev }, если записку уже переписали
create or replace function public.dom_note_save(p_token text, p_body text, p_rev int) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_rev int;
begin
  v_user := dom_admin(p_token);
  if p_body is null or length(p_body) > 4000 then raise exception 'Записка длиннее 4000 знаков'; end if;
  perform pg_advisory_xact_lock(hashtext('dom'));
  select rev into v_rev from dom_note where id = 1;
  if coalesce(v_rev, 0) <> coalesce(p_rev, 0) then return json_build_object('conflict', true, 'rev', v_rev); end if;
  insert into dom_note(id, body, rev, updated_by) values (1, p_body, 1, v_user)
    on conflict (id) do update set body = excluded.body, rev = dom_note.rev + 1, updated_by = excluded.updated_by, updated_at = now() returning rev into v_rev;
  return json_build_object('rev', v_rev);
end $$;

-- ===================== Чтение: только вошедшие =====================
create or replace function public.dom_member(p_token text) returns text
language plpgsql stable security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  return v_user;
end $$;
revoke execute on function public.dom_member(text) from public, anon, authenticated;

create or replace function public.dom_get(p_token text) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  perform dom_member(p_token);
  return (select json_build_object('rev', rev, 'items', items) from dom_layout where id = 1);
end $$;

create or replace function public.dom_image(p_token text, p_key text) returns text
language plpgsql stable security definer set search_path = public as $$
begin
  perform dom_member(p_token);
  return (select i.data from dom_images i where i.key = p_key
    and exists (select 1 from dom_layout l, jsonb_array_elements(l.items) x where x ->> 'k' = i.key));
end $$;
-- прежние функции v26 отдавали портреты без входа
drop function if exists public.dom_get();
drop function if exists public.dom_image(text);

-- ===================== Кто сейчас в доме =====================
-- Одна строка на посетителя, стирается при выходе или через 20 секунд тишины. Имя берётся из входа, прислать чужое нельзя.
create unlogged table if not exists public.dom_players (
  username text primary key references public.wiki_accounts(username) on delete cascade on update cascade,
  x real not null, z real not null, yaw real not null, lv smallint not null, pose smallint not null,
  seen_at timestamptz not null default now()
);
alter table public.dom_players enable row level security;
revoke all on public.dom_players from public, anon, authenticated;

-- Сообщить своё место и получить остальных (до 24 ближайших): [{ n: имя, x, z, r: поворот, l: этаж, p: 1 сидит }]
create or replace function public.dom_tick(p_token text, p_x real, p_z real, p_yaw real, p_lv int, p_pose int) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  v_user := dom_member(p_token);
  if not (p_x between -200 and 200 and p_z between -200 and 200 and p_yaw between -1000 and 1000 and p_lv in (0, 1) and p_pose in (0, 1)) then raise exception 'Неверное место'; end if;
  delete from dom_players where seen_at < now() - interval '20 seconds';
  insert into dom_players(username, x, z, yaw, lv, pose, seen_at) values (v_user, p_x, p_z, p_yaw, p_lv, p_pose, now())
    on conflict (username) do update set x = excluded.x, z = excluded.z, yaw = excluded.yaw, lv = excluded.lv, pose = excluded.pose, seen_at = excluded.seen_at;
  return (select coalesce(json_agg(json_build_object('n', q.username, 'x', round(q.x::numeric, 2), 'z', round(q.z::numeric, 2), 'r', round(q.yaw::numeric, 2), 'l', q.lv, 'p', q.pose)), '[]'::json)
    from (select * from dom_players d where d.username <> v_user order by (d.x - p_x) ^ 2 + (d.z - p_z) ^ 2 limit 24) q);
end $$;

create or replace function public.dom_leave(p_token text) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from dom_players where username = (select username from session_user_role(p_token));
end $$;

grant execute on function public.dom_image_put(text, text, text), public.dom_save(text, jsonb, int), public.dom_note_get(text), public.dom_note_save(text, text, int),
  public.dom_get(text), public.dom_image(text, text), public.dom_tick(text, real, real, real, int, int), public.dom_leave(text) to anon, authenticated;

notify pgrst, 'reload schema';
insert into public.schema_migrations(version) values ('v27') on conflict do nothing;
