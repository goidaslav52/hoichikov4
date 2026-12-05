-- v19: журнал применённых SQL, лимиты места для файлов в чатах, сведения о базе для админки. Идемпотентно.

-- ===================== Журнал применённых SQL =====================
-- Каждый следующий vN.sql в конце пишет сюда свой номер. В админке видно, какой SQL последний.
create table if not exists public.schema_migrations (
  version text primary key,
  applied_at timestamptz not null default now(),
  note text
);
alter table public.schema_migrations enable row level security;
revoke all on public.schema_migrations from anon, authenticated;

-- Задним числом отмечаем то, что уже есть в базе (проверяем по объектам каждой версии)
do $$
declare r record;
begin
  for r in select * from (values
    ('accounts',    to_regclass('public.wiki_accounts') is not null),
    ('forum-media', to_regclass('public.forum_topics') is not null),
    ('v3',  to_regclass('public.auth_attempts') is not null),
    ('v4',  exists (select 1 from pg_proc where proname = 'users_list' and pronamespace = 'public'::regnamespace)),
    ('v5',  exists (select 1 from pg_proc where proname = 'is_owner' and pronamespace = 'public'::regnamespace)),
    ('v6',  to_regclass('public.forum_votes') is not null),
    ('v7',  exists (select 1 from pg_proc where proname = 'admin_set_vote_ok' and pronamespace = 'public'::regnamespace)),
    ('v8',  exists (select 1 from pg_proc where proname = 'forum_remove_placeholder' and pronamespace = 'public'::regnamespace)),
    ('v9',  to_regclass('public.notifications') is not null),
    ('v10', exists (select 1 from pg_proc where proname = 'media_update' and pronamespace = 'public'::regnamespace)),
    ('v11', to_regclass('public.chats') is not null),
    ('v12', exists (select 1 from information_schema.columns where table_schema = 'public' and table_name = 'chat_members' and column_name = 'joined_msg_id')),
    ('v13', to_regclass('public.chat_voice') is not null),
    ('v14', exists (select 1 from pg_proc where proname = 'notif_since' and pronamespace = 'public'::regnamespace)),
    ('v15', to_regclass('public.site_pages') is not null),
    ('v16', exists (select 1 from pg_proc where proname = 'media_update' and pronamespace = 'public'::regnamespace and prosrc like '%^/[^/]%')),
    ('v17', to_regclass('public.captcha_images') is not null),
    ('v18', to_regclass('public.chat_files') is not null)
  ) t(version, ok) loop
    if r.ok then
      insert into schema_migrations(version, note) values (r.version, 'отмечено задним числом (v19)') on conflict do nothing;
    end if;
  end loop;
end $$;

-- ===================== Индексы для проверок частоты и лимитов =====================
create index if not exists chat_messages_author_idx on public.chat_messages(author, created_at);
create index if not exists forum_posts_author_idx on public.forum_posts(author, created_at);

-- ===================== Лимиты места для файлов и голосовых =====================
-- Файлы лежат в базе в base64. Бесплатная база — 500 МБ, поэтому:
--  • у каждого не больше user_cap: при превышении удаляются его же самые старые файлы;
--  • у всех вместе не больше total_cap: при превышении удаляются самые старые файлы сайта.
-- Сообщение остаётся, в нём пишется, что файл удалён. Лимиты меняются здесь.
create or replace function public.chat_storage_caps(out user_cap bigint, out total_cap bigint)
language sql stable as $$ select 40::bigint * 1024 * 1024, 220::bigint * 1024 * 1024 $$;

-- Удалить файл/голосовое одного сообщения, вернуть освобождённые байты
create or replace function public.chat_storage_free(p_message_id bigint, p_kind text)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_bytes bigint;
begin
  if p_kind = 'file' then
    delete from chat_files where message_id = p_message_id returning octet_length(data) into v_bytes;
    update chat_messages set body = case
        when body = '🖼 GIF' then '🖼 GIF удалён: закончилось место для файлов'
        when body like '🖼%' then '🖼 Картинка удалена: закончилось место для файлов'
        else left(body, 200) || ' — файл удалён: закончилось место' end
      where id = p_message_id and not deleted;
  else
    delete from chat_voice where message_id = p_message_id returning octet_length(data) into v_bytes;
    update chat_messages set body = '🎤 Голосовое удалено: закончилось место для файлов'
      where id = p_message_id and not deleted;
  end if;
  return coalesce(v_bytes, 0);
end $$;

-- Освободить место под новый файл размером p_bytes (в base64)
create or replace function public.chat_storage_reserve(p_user text, p_bytes bigint)
returns void language plpgsql security definer set search_path = public as $$
declare c record; v_used bigint; r record;
begin
  select * into c from chat_storage_caps();
  if p_bytes > c.user_cap then raise exception 'Файл слишком большой'; end if;

  -- 1) Личный лимит: место за счёт своих самых старых файлов
  select coalesce(sum(x.b), 0) into v_used from (
    select octet_length(f.data)::bigint b from chat_files f join chat_messages m on m.id = f.message_id where m.author = p_user
    union all
    select octet_length(v.data)::bigint from chat_voice v join chat_messages m on m.id = v.message_id where m.author = p_user) x;
  if v_used + p_bytes > c.user_cap then
    for r in select f.message_id id, 'file'::text k from chat_files f join chat_messages m on m.id = f.message_id where m.author = p_user
             union all
             select v.message_id, 'voice'::text from chat_voice v join chat_messages m on m.id = v.message_id where m.author = p_user
             order by 1 loop
      v_used := v_used - chat_storage_free(r.id, r.k);
      exit when v_used + p_bytes <= c.user_cap;
    end loop;
  end if;

  -- 2) Общий лимит: место за счёт самых старых файлов сайта
  select coalesce((select sum(octet_length(data)) from chat_files), 0) + coalesce((select sum(octet_length(data)) from chat_voice), 0) into v_used;
  if v_used + p_bytes > c.total_cap then
    for r in select message_id id, 'file'::text k from chat_files
             union all
             select message_id, 'voice'::text from chat_voice
             order by 1 loop
      v_used := v_used - chat_storage_free(r.id, r.k);
      exit when v_used + p_bytes <= c.total_cap;
    end loop;
  end if;
end $$;

revoke execute on function public.chat_storage_caps() from public, anon, authenticated;
revoke execute on function public.chat_storage_free(bigint, text) from public, anon, authenticated;
revoke execute on function public.chat_storage_reserve(text, bigint) from public, anon, authenticated;

-- Отправка файла (v18) — теперь с лимитами места
create or replace function public.chat_send_file(p_token text, p_chat_id bigint, p_data text, p_mime text, p_name text, p_reply_to bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_id bigint; v_user text := chat_user(p_token); v_mime text := lower(split_part(coalesce(p_mime, ''), ';', 1));
  v_name text := left(regexp_replace(coalesce(nullif(trim(p_name), ''), 'file'), '[\x00-\x1f/\\]', '_', 'g'), 120);
  v_img boolean;
begin
  if length(coalesce(p_data, '')) = 0 then raise exception 'Пустой файл'; end if;
  if length(p_data) > 5600000 then raise exception 'Файл больше 4 МБ'; end if;
  if p_data !~ '^[A-Za-z0-9+/=]+$' then raise exception 'Повреждённый файл'; end if;
  if v_mime !~ '^[a-z0-9.+-]+/[a-z0-9.+-]+$' then v_mime := 'application/octet-stream'; end if;
  v_img := v_mime in ('image/png', 'image/jpeg', 'image/gif', 'image/webp');
  v_id := chat_send(p_token, p_chat_id, case when v_mime = 'image/gif' then '🖼 GIF' when v_img then '🖼 Картинка' else '📎 ' || v_name end, p_reply_to);
  perform chat_storage_reserve(v_user, length(p_data));
  insert into chat_files(message_id, name, mime, size, data) values (v_id, v_name, v_mime, (length(p_data) * 3 / 4), p_data);
  return v_id;
end $$;

-- Отправка голосового (v13) — теперь с лимитами места
create or replace function public.chat_send_voice(p_token text, p_chat_id bigint, p_data text, p_mime text, p_duration_ms int, p_reply_to bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_id bigint; v_user text := chat_user(p_token); v_sec int := greatest(1, round(coalesce(p_duration_ms, 0) / 1000.0)::int); v_mime text := lower(split_part(coalesce(p_mime, ''), ';', 1));
begin
  if v_mime not in ('audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/aac') then raise exception 'Неподдерживаемый формат записи'; end if;
  if coalesce(p_duration_ms, 0) < 300 then raise exception 'Слишком короткая запись'; end if;
  if p_duration_ms > 125000 then raise exception 'Голосовое сообщение — не длиннее 2 минут'; end if;
  if length(coalesce(p_data, '')) > 1400000 then raise exception 'Запись слишком большая'; end if;
  if p_data !~ '^[A-Za-z0-9+/=]+$' then raise exception 'Повреждённая запись'; end if;
  v_id := chat_send(p_token, p_chat_id, '🎤 Голосовое сообщение (' || (v_sec / 60) || ':' || lpad((v_sec % 60)::text, 2, '0') || ')', p_reply_to);
  perform chat_storage_reserve(v_user, length(p_data));
  insert into chat_voice(message_id, mime, duration_ms, data) values (v_id, v_mime, p_duration_ms, p_data);
  return v_id;
end $$;

grant execute on function public.chat_send_file(text, bigint, text, text, text, bigint), public.chat_send_voice(text, bigint, text, text, int, bigint) to anon, authenticated;

-- ===================== Сведения о базе для админки =====================
create or replace function public.admin_system_info(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_role text; c record;
begin
  select role into v_role from session_user_role(p_token);
  if coalesce(v_role, '') <> 'admin' then raise exception 'Только для администратора'; end if;
  select * into c from chat_storage_caps();
  return json_build_object(
    'db_bytes', pg_database_size(current_database()),
    'files_bytes', (select coalesce(sum(octet_length(data)), 0) from chat_files),
    'files_count', (select count(*) from chat_files),
    'voice_bytes', (select coalesce(sum(octet_length(data)), 0) from chat_voice),
    'voice_count', (select count(*) from chat_voice),
    'user_cap', c.user_cap,
    'total_cap', c.total_cap,
    'migrations', (select coalesce(json_agg(json_build_object('version', version, 'applied_at', applied_at, 'note', note)
                     order by nullif(regexp_replace(version, '\D', '', 'g'), '')::int nulls first, version), '[]'::json) from schema_migrations)
  );
end $$;
revoke all on function public.admin_system_info(text) from public;
grant execute on function public.admin_system_info(text) to anon, authenticated;

insert into public.schema_migrations(version) values ('v19') on conflict do nothing;
