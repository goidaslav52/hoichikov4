-- v29: чат внутри дома на /dom/ (пишут и читают только вошедшие, которые сейчас в доме) и подвал (этаж -1). Идемпотентно.
-- Данные чатов /chat/, портреты, записку и роли не трогает.

create table if not exists public.dom_chat (
  id bigint generated always as identity primary key,
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  body text not null check (length(body) between 1 and 200),
  created_at timestamptz not null default now()
);
alter table public.dom_chat enable row level security;
revoke all on public.dom_chat from public, anon, authenticated;

-- Кто сейчас в доме: место отправлено не раньше 30 секунд назад (dom_tick)
create or replace function public.dom_inside(p_token text) returns text
language plpgsql stable security definer set search_path = public as $$
declare v_user text;
begin
  v_user := dom_member(p_token);
  if not exists (select 1 from dom_players where username = v_user and seen_at > now() - interval '30 seconds') then raise exception 'Чат работает только внутри дома'; end if;
  return v_user;
end $$;
revoke execute on function public.dom_inside(text) from public, anon, authenticated;

-- Написать всем, кто в доме. Не чаще раза в 2 секунды и 12 раз в минуту, без повторов подряд. Хранятся сутки, не больше 300 сообщений.
create or replace function public.dom_say(p_token text, p_body text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_body text; v_id bigint; v_last record;
begin
  v_user := dom_inside(p_token);
  -- управляющие, невидимые и переворачивающие строку знаки убираем
  v_body := regexp_replace(coalesce(p_body, ''), '[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]', '', 'g');
  v_body := btrim(regexp_replace(v_body, '[[:cntrl:][:space:]]+', ' ', 'g'));
  if length(v_body) < 1 then raise exception 'Пустое сообщение'; end if;
  if length(v_body) > 200 then raise exception 'Сообщение длиннее 200 знаков'; end if;
  perform pg_advisory_xact_lock(hashtext('dom_say:' || v_user));
  select body, created_at into v_last from dom_chat where username = v_user order by id desc limit 1;
  if v_last.created_at > now() - interval '2 seconds' or (select count(*) from dom_chat where username = v_user and created_at > now() - interval '1 minute') >= 12 then raise exception 'Слишком часто. Подождите немного'; end if;
  if v_last.created_at > now() - interval '1 minute' and lower(v_last.body) = lower(v_body) then raise exception 'Это вы уже написали'; end if;
  insert into dom_chat(username, body) values (v_user, v_body) returning id into v_id;
  delete from dom_chat where created_at < now() - interval '1 day' or id <= v_id - 300;
  return v_id;
end $$;

-- Новые сообщения после p_after (не больше 50) и номера последних 50: чего в них нет, то удалено.
-- Ответ: { m: [{ i: номер, n: имя, t: текст, a: время }], ids: [номера] }
create or replace function public.dom_chat_get(p_token text, p_after bigint) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  perform dom_inside(p_token);
  return (with q as (select * from dom_chat where created_at > now() - interval '1 day' order by id desc limit 50)
    select json_build_object('m', coalesce((select json_agg(json_build_object('i', id, 'n', username, 't', body, 'a', created_at) order by id) from q where id > coalesce(p_after, 0)), '[]'::json),
      'ids', coalesce((select json_agg(id order by id) from q), '[]'::json)));
end $$;

-- Удалить: своё сообщение или любое, если администратор
create or replace function public.dom_chat_del(p_token text, p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  delete from dom_chat where id = p_id and (username = v_user or v_role = 'admin');
  if not found then raise exception 'Это сообщение удалить нельзя'; end if;
end $$;

-- dom_tick как в v28, но этаж может быть -1 (подвал)
create or replace function public.dom_tick(p_token text, p_x real, p_z real, p_yaw real, p_lv int, p_pose int) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  v_user := dom_member(p_token);
  if not (p_x between -200 and 200 and p_z between -200 and 200 and p_yaw between -1000 and 1000 and p_lv between -1 and 1 and p_pose between 0 and 15) then raise exception 'Неверное место'; end if;
  delete from dom_players where seen_at < now() - interval '20 seconds';
  insert into dom_players(username, x, z, yaw, lv, pose, seen_at) values (v_user, p_x, p_z, p_yaw, p_lv, p_pose, now())
    on conflict (username) do update set x = excluded.x, z = excluded.z, yaw = excluded.yaw, lv = excluded.lv, pose = excluded.pose, seen_at = excluded.seen_at;
  return (select coalesce(json_agg(json_build_object('n', q.username, 'x', round(q.x::numeric, 2), 'z', round(q.z::numeric, 2), 'r', round(q.yaw::numeric, 2), 'l', q.lv, 'p', q.pose)), '[]'::json)
    from (select * from dom_players d where d.username <> v_user order by (d.x - p_x) ^ 2 + (d.z - p_z) ^ 2 limit 24) q);
end $$;

grant execute on function public.dom_say(text, text), public.dom_chat_get(text, bigint), public.dom_chat_del(text, bigint) to anon, authenticated;
notify pgrst, 'reload schema';
insert into public.schema_migrations(version) values ('v29') on conflict do nothing;
