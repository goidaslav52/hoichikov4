-- v13: голосовой чат в личках и группах (WebRTC, голос идёт напрямую между браузерами)
--      и голосовые сообщения (запись хранится в базе, в таблице chat_voice).
-- База хранит только, кто сейчас в голосовом, и передаёт служебные сообщения WebRTC (offer/answer).
-- Запустить один раз в Supabase SQL Editor после v11.sql (и v12.sql, если он уже применён). Идемпотентно.

-- Кто сейчас в голосовом чате. Запись живёт, пока браузер раз в пару секунд вызывает voice_poll.
create table if not exists public.voice_members (
  chat_id bigint not null references public.chats(id) on delete cascade,
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  muted boolean not null default false,
  joined_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  primary key (chat_id, username)
);
alter table public.voice_members enable row level security;
revoke all on public.voice_members from anon, authenticated;

-- Сигналинг WebRTC: описание соединения от одного участника другому
create table if not exists public.voice_signals (
  id bigint generated always as identity primary key,
  chat_id bigint not null references public.chats(id) on delete cascade,
  from_user text not null,
  to_user text not null,
  kind text not null check (kind in ('offer', 'answer')),
  payload text not null,
  created_at timestamptz not null default now()
);
create index if not exists voice_signals_to_idx on public.voice_signals(chat_id, to_user, id);
alter table public.voice_signals enable row level security;
revoke all on public.voice_signals from anon, authenticated;

-- Настройки: ICE-серверы (STUN/TURN). Ключи TURN хранятся здесь, а не в репозитории.
-- Пример добавления TURN (выполнить вручную, подставив свои данные):
--   insert into voice_config(key, value) values ('ice_servers', '[
--     {"urls": "stun:stun.l.google.com:19302"},
--     {"urls": ["turn:turn.example.com:3478", "turns:turn.example.com:5349"], "username": "...", "credential": "..."}
--   ]') on conflict (key) do update set value = excluded.value;
create table if not exists public.voice_config (
  key text primary key,
  value jsonb not null
);
alter table public.voice_config enable row level security;
revoke all on public.voice_config from anon, authenticated;
insert into public.voice_config(key, value) values
  ('ice_servers', '[{"urls": ["stun:stun.l.google.com:19302", "stun:stun1.l.google.com:19302"]}]')
on conflict (key) do nothing;

-- Убрать пропавших (закрыли вкладку, пропала сеть) и старые сигналы.
-- Если из чата ушёл последний — пишем в чат, что голосовой завершён.
create or replace function public.voice_cleanup() returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in
    with gone as (delete from voice_members where seen_at < now() - interval '15 seconds' returning chat_id)
    select distinct chat_id from gone
  loop
    if not exists (select 1 from voice_members where chat_id = r.chat_id) then
      perform chat_system(r.chat_id, '🎙 Голосовой чат завершён');
    end if;
  end loop;
  delete from voice_signals where created_at < now() - interval '2 minutes';
end $$;
revoke execute on function public.voice_cleanup() from public, anon, authenticated;

create or replace function public.voice_members_json(p_chat bigint) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('username', v.username, 'muted', v.muted, 'avatar_url', a.avatar_url, 'joined_at', v.joined_at) order by v.joined_at), '[]'::json)
  from voice_members v left join wiki_accounts a on a.username = v.username
  where v.chat_id = p_chat;
$$;
revoke execute on function public.voice_members_json(bigint) from public, anon, authenticated;

-- Войти в голосовой чат. Возвращает ICE-серверы и текущих участников.
create or replace function public.voice_join(p_token text, p_chat_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); c chats; v_count int; v_title text; r record;
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  perform voice_cleanup();
  select * into c from chats where id = p_chat_id;
  select count(*) into v_count from voice_members where chat_id = p_chat_id and username <> v_user;
  if v_count >= 8 then raise exception 'В голосовом чате уже 8 человек — это максимум'; end if;
  -- Старые сигналы для меня в этом чате больше не нужны
  delete from voice_signals where chat_id = p_chat_id and (to_user = v_user or from_user = v_user);
  if v_count = 0 and not exists (select 1 from voice_members where chat_id = p_chat_id and username = v_user) then
    perform chat_system(p_chat_id, '🎙 ' || v_user || ' начал(а) голосовой чат');
    v_title := case when c.kind = 'group' then ' в «' || c.title || '»' else '' end;
    for r in select username from chat_members where chat_id = p_chat_id and username <> v_user loop
      if not exists (select 1 from notifications where username = r.username and kind = 'message' and not read and url = '/chat/#' || p_chat_id) then
        perform add_notification(r.username, 'message', v_user, '🎙 ' || v_user || ' зовёт в голосовой чат' || v_title, '/chat/#' || p_chat_id);
      end if;
    end loop;
  end if;
  insert into voice_members(chat_id, username) values (p_chat_id, v_user)
  on conflict (chat_id, username) do update set seen_at = now(), joined_at = now(), muted = false;
  return json_build_object(
    'ice', coalesce((select value from voice_config where key = 'ice_servers'), '[]'::jsonb),
    'members', voice_members_json(p_chat_id));
end $$;

-- Раз в ~1.5 с, пока в голосовом: «я тут», состояние микрофона, участники и сигналы для меня.
-- p_after — id последнего полученного сигнала (всё до него удаляется).
create or replace function public.voice_poll(p_token text, p_chat_id bigint, p_after bigint, p_muted boolean) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  update voice_members set seen_at = now(), muted = coalesce(p_muted, false) where chat_id = p_chat_id and username = v_user;
  if not found then
    -- Например, вкладка надолго уснула и нас убрали по таймауту — возвращаемся
    if (select count(*) from voice_members where chat_id = p_chat_id) >= 8 then raise exception 'В голосовом чате уже 8 человек — это максимум'; end if;
    insert into voice_members(chat_id, username, muted) values (p_chat_id, v_user, coalesce(p_muted, false));
  end if;
  perform voice_cleanup();
  delete from voice_signals where chat_id = p_chat_id and to_user = v_user and id <= coalesce(p_after, 0);
  return json_build_object(
    'members', voice_members_json(p_chat_id),
    'signals', coalesce((select json_agg(json_build_object('id', s.id, 'from', s.from_user, 'kind', s.kind, 'payload', s.payload) order by s.id)
      from voice_signals s where s.chat_id = p_chat_id and s.to_user = v_user and s.id > coalesce(p_after, 0)), '[]'::json));
end $$;

-- Отправить offer/answer другому участнику голосового
create or replace function public.voice_signal(p_token text, p_chat_id bigint, p_to text, p_kind text, p_payload text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  if not exists (select 1 from voice_members where chat_id = p_chat_id and username = v_user) then raise exception 'Вы не в голосовом чате'; end if;
  if not exists (select 1 from voice_members where chat_id = p_chat_id and username = p_to) then return; end if;
  if p_kind not in ('offer', 'answer') then raise exception 'Неверный тип сигнала'; end if;
  if length(coalesce(p_payload, '')) > 30000 then raise exception 'Слишком большой сигнал'; end if;
  if (select count(*) from voice_signals where from_user = v_user and created_at > now() - interval '1 minute') >= 120 then
    raise exception 'Слишком часто';
  end if;
  insert into voice_signals(chat_id, from_user, to_user, kind, payload) values (p_chat_id, v_user, p_to, p_kind, p_payload);
end $$;

create or replace function public.voice_leave(p_token text, p_chat_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  delete from voice_members where chat_id = p_chat_id and username = v_user;
  if not found then return; end if;
  delete from voice_signals where chat_id = p_chat_id and (to_user = v_user or from_user = v_user);
  if not exists (select 1 from voice_members where chat_id = p_chat_id) then
    perform chat_system(p_chat_id, '🎙 Голосовой чат завершён');
  end if;
end $$;

-- В каких моих чатах сейчас идёт голосовой (для значка в списке чатов)
create or replace function public.voice_active(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  perform voice_cleanup();
  return coalesce((select json_agg(json_build_object('chat_id', x.chat_id, 'users', x.users)) from (
    select v.chat_id, json_agg(v.username order by v.joined_at) as users
    from voice_members v join chat_members m on m.chat_id = v.chat_id and m.username = v_user
    group by v.chat_id) x), '[]'::json);
end $$;

grant execute on function
  public.voice_join(text, bigint), public.voice_poll(text, bigint, bigint, boolean),
  public.voice_signal(text, bigint, text, text, text), public.voice_leave(text, bigint), public.voice_active(text)
to anon, authenticated;


-- ===================== Голосовые сообщения =====================
-- Запись (opus/aac, ~32 кбит/с) хранится в base64 рядом с сообщением; до 2 минут, до ~1 МБ.
-- Текст сообщения — «🎤 Голосовое сообщение (0:12)»: его видно в списке чатов и в уведомлениях.
create table if not exists public.chat_voice (
  message_id bigint primary key references public.chat_messages(id) on delete cascade,
  mime text not null,
  duration_ms int not null,
  data text not null
);
alter table public.chat_voice enable row level security;
revoke all on public.chat_voice from anon, authenticated;

-- Голосовое нельзя изменить; при удалении сообщения запись стирается
create or replace function public.chat_voice_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from chat_voice where message_id = new.id) then
    if new.deleted then delete from chat_voice where message_id = new.id;
    elsif new.body is distinct from old.body then raise exception 'Голосовое сообщение нельзя изменить';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists chat_voice_guard on public.chat_messages;
create trigger chat_voice_guard before update on public.chat_messages for each row execute function public.chat_voice_guard();

create or replace function public.chat_send_voice(p_token text, p_chat_id bigint, p_data text, p_mime text, p_duration_ms int, p_reply_to bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_id bigint; v_sec int := greatest(1, round(coalesce(p_duration_ms, 0) / 1000.0)::int); v_mime text := lower(split_part(coalesce(p_mime, ''), ';', 1));
begin
  perform chat_user(p_token);
  if v_mime not in ('audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac') then raise exception 'Неподдерживаемый формат записи'; end if;
  if coalesce(p_duration_ms, 0) < 300 then raise exception 'Слишком короткая запись'; end if;
  if p_duration_ms > 125000 then raise exception 'Голосовое сообщение — не длиннее 2 минут'; end if;
  if length(coalesce(p_data, '')) > 1400000 then raise exception 'Запись слишком большая'; end if;
  if p_data !~ '^[A-Za-z0-9+/=]+$' then raise exception 'Повреждённая запись'; end if;
  -- chat_send проверяет доступ, частоту, обновляет чат и рассылает уведомления
  v_id := chat_send(p_token, p_chat_id, '🎤 Голосовое сообщение (' || (v_sec / 60) || ':' || lpad((v_sec % 60)::text, 2, '0') || ')', p_reply_to);
  insert into chat_voice(message_id, mime, duration_ms, data) values (v_id, v_mime, p_duration_ms, p_data);
  return v_id;
end $$;

-- Какие из сообщений чата голосовые (для отрисовки плеера)
create or replace function public.chat_voice_meta(p_token text, p_chat_id bigint, p_ids bigint[]) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  return coalesce((select json_agg(json_build_object('id', v.message_id, 'duration_ms', v.duration_ms))
    from chat_voice v join chat_messages m on m.id = v.message_id
    where m.chat_id = p_chat_id and v.message_id = any(p_ids)), '[]'::json);
end $$;

-- Сама запись — загружается, когда нажали «воспроизвести»
create or replace function public.chat_voice_get(p_token text, p_message_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); r record;
begin
  select v.mime, v.data, m.chat_id into r from chat_voice v join chat_messages m on m.id = v.message_id where v.message_id = p_message_id;
  if r.chat_id is null then return null; end if;
  if chat_my_role(r.chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  return json_build_object('mime', r.mime, 'data', r.data);
end $$;

grant execute on function
  public.chat_send_voice(text, bigint, text, text, int, bigint), public.chat_voice_meta(text, bigint, bigint[]), public.chat_voice_get(text, bigint)
to anon, authenticated;
