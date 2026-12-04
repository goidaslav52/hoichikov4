-- v12: исправления галочек прочтения в чатах
-- Запустить один раз в Supabase SQL Editor после v11.sql.

-- До какого сообщения участник ещё не был в чате: его отметка прочтения не должна
-- ставить ✓✓ на сообщения, отправленные до его вступления.
alter table public.chat_members add column if not exists joined_msg_id bigint not null default 0;

-- Заполняем для тех, кого уже добавили в группы: последнее сообщение до вступления.
-- Создатель и участники, указанные при создании группы, и личка остаются с 0.
update public.chat_members m set joined_msg_id = coalesce((
    select max(cm.id) from public.chat_messages cm where cm.chat_id = m.chat_id and cm.created_at < m.joined_at), 0)
from public.chats c
where c.id = m.chat_id and c.kind = 'group' and m.joined_msg_id = 0
  and m.joined_at > c.created_at + interval '5 seconds';

-- chat_info: отдаём joined_msg_id каждого участника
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
    'members', (select json_agg(json_build_object('username', m.username, 'role', m.role, 'avatar_url', a.avatar_url, 'last_read_id', m.last_read_id, 'joined_msg_id', m.joined_msg_id)
                 order by case m.role when 'owner' then 0 when 'admin' then 1 else 2 end, m.username)
                from chat_members m join wiki_accounts a on a.username = m.username where m.chat_id = c.id));
end $$;

-- chat_send: отметка прочтения отправителя не может уйти назад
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
  update chat_members set last_read_id = greatest(last_read_id, v_id) where chat_id = p_chat_id and username = v_user;
  -- Уведомление (и push) — одно на чат, пока его не прочитали
  v_title := case when c.kind = 'group' then ' в «' || c.title || '»' else '' end;
  for r in select username from chat_members where chat_id = p_chat_id and username <> v_user loop
    if not exists (select 1 from notifications where username = r.username and kind = 'message' and not read and url = '/chat/#' || p_chat_id) then
      perform add_notification(r.username, 'message', v_user, '💬 ' || v_user || v_title || ': ' || left(regexp_replace(v_body, '\s+', ' ', 'g'), 150), '/chat/#' || p_chat_id);
    end if;
  end loop;
  return v_id;
end $$;

-- chat_add_members: запоминаем, на каком сообщении человек вступил
create or replace function public.chat_add_members(p_token text, p_chat_id bigint, p_members text[]) returns int
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_added text[];
  v_last bigint := coalesce((select max(id) from chat_messages where chat_id = p_chat_id), 0);
begin
  if (select kind from chats where id = p_chat_id) <> 'group' then raise exception 'Это не группа'; end if;
  if coalesce(chat_my_role(p_chat_id, v_user), '') not in ('owner', 'admin') then raise exception 'Только администраторы группы'; end if;
  with ins as (
    insert into chat_members(chat_id, username, last_read_id, joined_msg_id)
      select distinct p_chat_id, a.username, v_last, v_last
      from wiki_accounts a, unnest(coalesce(p_members, '{}')) u
      where lower(a.username) = lower(trim(u)) and a.role <> 'banned'
    on conflict do nothing returning username)
  select array_agg(username) into v_added from ins;
  if (select count(*) from chat_members where chat_id = p_chat_id) > 200 then raise exception 'Не больше 200 участников'; end if;
  if v_added is not null then perform chat_system(p_chat_id, v_user || ' добавил(а): ' || array_to_string(v_added, ', ')); end if;
  return coalesce(array_length(v_added, 1), 0);
end $$;
