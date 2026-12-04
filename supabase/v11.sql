-- v11: личные сообщения и групповые чаты
create table if not exists public.chats (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('dm', 'group')),
  title text,
  dm_key text unique,                       -- для лички: 'логин1|логин2' (в нижнем регистре, по алфавиту)
  created_by text,
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now()
);
alter table public.chats enable row level security;
revoke all on public.chats from anon, authenticated;

create table if not exists public.chat_members (
  chat_id bigint not null references public.chats(id) on delete cascade,
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  last_read_id bigint not null default 0,
  joined_at timestamptz not null default now(),
  primary key (chat_id, username)
);
create index if not exists chat_members_user_idx on public.chat_members(username);
alter table public.chat_members enable row level security;
revoke all on public.chat_members from anon, authenticated;

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  chat_id bigint not null references public.chats(id) on delete cascade,
  author text,                               -- null — системное сообщение
  body text not null,
  reply_to bigint,
  deleted boolean not null default false,
  edited_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_chat_idx on public.chat_messages(chat_id, id);
alter table public.chat_messages enable row level security;
revoke all on public.chat_messages from anon, authenticated;

-- Логин по токену; ошибка, если не вошёл
create or replace function public.chat_user(p_token text) returns text
language plpgsql stable security definer set search_path = public as $$
declare v text;
begin
  select username into v from session_user_role(p_token);
  if v is null then raise exception 'Войдите в аккаунт'; end if;
  return v;
end $$;
revoke execute on function public.chat_user(text) from public, anon, authenticated;

create or replace function public.chat_my_role(p_chat bigint, p_user text) returns text
language sql stable security definer set search_path = public as $$
  select role from chat_members where chat_id = p_chat and username = p_user;
$$;
revoke execute on function public.chat_my_role(bigint, text) from public, anon, authenticated;

create or replace function public.chat_system(p_chat bigint, p_text text) returns void
language sql security definer set search_path = public as $$
  insert into chat_messages(chat_id, author, body) values (p_chat, null, left(p_text, 500));
  update chats set last_message_at = now() where id = p_chat;
$$;
revoke execute on function public.chat_system(bigint, text) from public, anon, authenticated;

-- Список чатов
create or replace function public.chat_list(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  return coalesce((select json_agg(x order by x.last_message_at desc) from (
    select c.id, c.kind, c.last_message_at,
      case when c.kind = 'dm' then o.username else c.title end as title,
      o.username as peer, a.avatar_url as peer_avatar,
      (select count(*) from chat_members mm where mm.chat_id = c.id) as members,
      lm.body as last_body, lm.author as last_author, lm.deleted as last_deleted, lm.created_at as last_at,
      (select count(*) from chat_messages cm where cm.chat_id = c.id and cm.id > m.last_read_id
         and coalesce(cm.author, '') <> v_user and not cm.deleted) as unread
    from chat_members m
    join chats c on c.id = m.chat_id
    left join lateral (select mm.username from chat_members mm where c.kind = 'dm' and mm.chat_id = c.id and mm.username <> v_user limit 1) o on true
    left join wiki_accounts a on a.username = o.username
    left join lateral (select body, author, deleted, created_at from chat_messages cm where cm.chat_id = c.id order by cm.id desc limit 1) lm on true
    where m.username = v_user) x), '[]'::json);
end $$;

create or replace function public.chat_unread_total(p_token text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce(count(*), 0)::int from wiki_sessions s
  join chat_members m on m.username = s.username
  join chat_messages cm on cm.chat_id = m.chat_id and cm.id > m.last_read_id and coalesce(cm.author, '') <> s.username and not cm.deleted
  where s.token = p_token and s.expires_at > now();
$$;

-- Открыть личку (создаёт при первом обращении)
create or replace function public.chat_open_dm(p_token text, p_username text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_peer text; v_key text; v_id bigint;
begin
  select username into v_peer from wiki_accounts where lower(username) = lower(trim(p_username)) and role <> 'banned';
  if v_peer is null then raise exception 'Пользователь не найден'; end if;
  if v_peer = v_user then raise exception 'Нельзя написать самому себе'; end if;
  v_key := least(lower(v_user), lower(v_peer)) || '|' || greatest(lower(v_user), lower(v_peer));
  select id into v_id from chats where dm_key = v_key;
  if v_id is null then
    insert into chats(kind, dm_key, created_by) values ('dm', v_key, v_user) returning id into v_id;
    insert into chat_members(chat_id, username, role) values (v_id, v_user, 'member'), (v_id, v_peer, 'member');
  end if;
  return v_id;
end $$;

-- Новая группа
create or replace function public.chat_create_group(p_token text, p_title text, p_members text[]) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_id bigint; v_title text := left(trim(coalesce(p_title, '')), 80); n int;
begin
  if length(v_title) < 1 then raise exception 'Дайте группе название'; end if;
  if (select count(*) from chats where created_by = v_user and kind = 'group' and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Не больше 10 новых групп в час';
  end if;
  insert into chats(kind, title, created_by) values ('group', v_title, v_user) returning id into v_id;
  insert into chat_members(chat_id, username, role) values (v_id, v_user, 'owner');
  insert into chat_members(chat_id, username)
    select distinct v_id, a.username from wiki_accounts a, unnest(coalesce(p_members, '{}')) u
    where lower(a.username) = lower(trim(u)) and a.username <> v_user and a.role <> 'banned'
    on conflict do nothing;
  select count(*) into n from chat_members where chat_id = v_id;
  if n > 200 then raise exception 'Не больше 200 участников'; end if;
  perform chat_system(v_id, v_user || ' создал(а) группу «' || v_title || '»');
  return v_id;
end $$;

-- Информация о чате
create or replace function public.chat_info(p_token text, p_chat_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); c chats;
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  select * into c from chats where id = p_chat_id;
  return json_build_object(
    'id', c.id, 'kind', c.kind, 'created_by', c.created_by, 'created_at', c.created_at,
    'title', case when c.kind = 'dm' then (select username from chat_members where chat_id = c.id and username <> v_user limit 1) else c.title end,
    'my_role', chat_my_role(p_chat_id, v_user),
    'members', (select json_agg(json_build_object('username', m.username, 'role', m.role, 'avatar_url', a.avatar_url, 'last_read_id', m.last_read_id)
                 order by case m.role when 'owner' then 0 when 'admin' then 1 else 2 end, m.username)
                from chat_members m join wiki_accounts a on a.username = m.username where m.chat_id = c.id));
end $$;

-- Сообщения: новые после p_after или более старые до p_before (по 80)
create or replace function public.chat_messages_get(p_token text, p_chat_id bigint, p_after bigint default 0, p_before bigint default null) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  return coalesce((select json_agg(x order by x.id) from (
    select m.id, m.author, case when m.deleted then '' else m.body end as body, m.reply_to, m.deleted, m.edited_at, m.created_at,
      (select json_build_object('author', r.author, 'body', case when r.deleted then '' else left(r.body, 140) end, 'deleted', r.deleted)
         from chat_messages r where r.id = m.reply_to and r.chat_id = m.chat_id) as reply
    from chat_messages m
    where m.chat_id = p_chat_id
      and (p_before is not null and m.id < p_before or p_before is null and m.id > coalesce(p_after, 0))
    order by case when p_before is null and coalesce(p_after, 0) > 0 then m.id end asc, m.id desc
    limit 80) x), '[]'::json);
end $$;

-- Отправить
create or replace function public.chat_send(p_token text, p_chat_id bigint, p_body text, p_reply_to bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_id bigint; v_body text := trim(coalesce(p_body, '')); c chats; v_title text; r record;
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  if length(v_body) < 1 then raise exception 'Пустое сообщение'; end if;
  if length(v_body) > 4000 then raise exception 'Сообщение длиннее 4000 символов'; end if;
  if (select count(*) from chat_messages where author = v_user and created_at > now() - interval '1 minute') >= 40 then
    raise exception 'Слишком часто. Подождите немного';
  end if;
  insert into chat_messages(chat_id, author, body, reply_to)
  values (p_chat_id, v_user, v_body, (select id from chat_messages where id = p_reply_to and chat_id = p_chat_id))
  returning id into v_id;
  update chats set last_message_at = now() where id = p_chat_id returning * into c;
  update chat_members set last_read_id = v_id where chat_id = p_chat_id and username = v_user;
  -- Уведомление (и push) — одно на чат, пока его не прочитали
  v_title := case when c.kind = 'group' then ' в «' || c.title || '»' else '' end;
  for r in select username from chat_members where chat_id = p_chat_id and username <> v_user loop
    if not exists (select 1 from notifications where username = r.username and kind = 'message' and not read and url = '/chat/#' || p_chat_id) then
      perform add_notification(r.username, 'message', v_user, '💬 ' || v_user || v_title || ': ' || left(regexp_replace(v_body, '\s+', ' ', 'g'), 150), '/chat/#' || p_chat_id);
    end if;
  end loop;
  return v_id;
end $$;

create or replace function public.chat_read(p_token text, p_chat_id bigint, p_last_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  update chat_members set last_read_id = greatest(last_read_id, coalesce(p_last_id, 0)) where chat_id = p_chat_id and username = v_user;
  update notifications set read = true where username = v_user and kind = 'message' and not read and url = '/chat/#' || p_chat_id;
end $$;

create or replace function public.chat_edit_message(p_token text, p_message_id bigint, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_body text := trim(coalesce(p_body, ''));
begin
  if length(v_body) < 1 or length(v_body) > 4000 then raise exception 'Сообщение: от 1 до 4000 символов'; end if;
  update chat_messages set body = v_body, edited_at = now() where id = p_message_id and author = v_user and not deleted;
  if not found then raise exception 'Можно изменять только свои сообщения'; end if;
end $$;

create or replace function public.chat_delete_message(p_token text, p_message_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); m chat_messages; v_role text;
begin
  select * into m from chat_messages where id = p_message_id;
  if m.id is null then raise exception 'Сообщение не найдено'; end if;
  v_role := chat_my_role(m.chat_id, v_user);
  if v_role is null then raise exception 'Нет доступа к чату'; end if;
  if coalesce(m.author, '') <> v_user and v_role not in ('owner', 'admin') then raise exception 'Можно удалять только свои сообщения'; end if;
  update chat_messages set deleted = true, body = '' where id = p_message_id;
end $$;

-- Управление группой
create or replace function public.chat_rename(p_token text, p_chat_id bigint, p_title text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_title text := left(trim(coalesce(p_title, '')), 80);
begin
  if coalesce(chat_my_role(p_chat_id, v_user), '') not in ('owner', 'admin') then raise exception 'Только администраторы группы'; end if;
  if length(v_title) < 1 then raise exception 'Пустое название'; end if;
  update chats set title = v_title where id = p_chat_id and kind = 'group';
  perform chat_system(p_chat_id, v_user || ' переименовал(а) группу в «' || v_title || '»');
end $$;

create or replace function public.chat_add_members(p_token text, p_chat_id bigint, p_members text[]) returns int
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_added text[];
begin
  if (select kind from chats where id = p_chat_id) <> 'group' then raise exception 'Это не группа'; end if;
  if coalesce(chat_my_role(p_chat_id, v_user), '') not in ('owner', 'admin') then raise exception 'Только администраторы группы'; end if;
  with ins as (
    insert into chat_members(chat_id, username, last_read_id)
      select distinct p_chat_id, a.username, coalesce((select max(id) from chat_messages where chat_id = p_chat_id), 0)
      from wiki_accounts a, unnest(coalesce(p_members, '{}')) u
      where lower(a.username) = lower(trim(u)) and a.role <> 'banned'
    on conflict do nothing returning username)
  select array_agg(username) into v_added from ins;
  if (select count(*) from chat_members where chat_id = p_chat_id) > 200 then raise exception 'Не больше 200 участников'; end if;
  if v_added is not null then perform chat_system(p_chat_id, v_user || ' добавил(а): ' || array_to_string(v_added, ', ')); end if;
  return coalesce(array_length(v_added, 1), 0);
end $$;

-- Удалить участника (админ группы) или выйти самому (p_username = свой логин)
create or replace function public.chat_remove_member(p_token text, p_chat_id bigint, p_username text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_my text; v_their text; v_next text;
begin
  if (select kind from chats where id = p_chat_id) <> 'group' then raise exception 'Из личной переписки выйти нельзя'; end if;
  v_my := chat_my_role(p_chat_id, v_user);
  v_their := chat_my_role(p_chat_id, p_username);
  if v_my is null or v_their is null then raise exception 'Участник не найден'; end if;
  if p_username <> v_user then
    if v_my not in ('owner', 'admin') or v_their = 'owner' or (v_their = 'admin' and v_my <> 'owner') then raise exception 'Нет прав'; end if;
  end if;
  delete from chat_members where chat_id = p_chat_id and username = p_username;
  if not exists (select 1 from chat_members where chat_id = p_chat_id) then delete from chats where id = p_chat_id; return; end if;
  if v_their = 'owner' then  -- владелец вышел: передаём группу
    select username into v_next from chat_members where chat_id = p_chat_id
      order by case role when 'admin' then 0 else 1 end, joined_at limit 1;
    update chat_members set role = 'owner' where chat_id = p_chat_id and username = v_next;
  end if;
  perform chat_system(p_chat_id, case when p_username = v_user then v_user || ' вышел(а) из группы' else v_user || ' удалил(а) ' || p_username end);
end $$;

create or replace function public.chat_set_role(p_token text, p_chat_id bigint, p_username text, p_admin boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  if chat_my_role(p_chat_id, v_user) <> 'owner' then raise exception 'Только создатель группы'; end if;
  update chat_members set role = case when p_admin then 'admin' else 'member' end
  where chat_id = p_chat_id and username = p_username and role <> 'owner';
end $$;

grant execute on function
  public.chat_list(text), public.chat_unread_total(text), public.chat_open_dm(text, text),
  public.chat_create_group(text, text, text[]), public.chat_info(text, bigint),
  public.chat_messages_get(text, bigint, bigint, bigint), public.chat_send(text, bigint, text, bigint),
  public.chat_read(text, bigint, bigint), public.chat_edit_message(text, bigint, text), public.chat_delete_message(text, bigint),
  public.chat_rename(text, bigint, text), public.chat_add_members(text, bigint, text[]),
  public.chat_remove_member(text, bigint, text), public.chat_set_role(text, bigint, text, boolean)
to anon, authenticated;
