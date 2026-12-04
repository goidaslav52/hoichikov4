-- v14: уведомления о событиях чатов
--   * новое сообщение — уведомление (и push) на каждое сообщение, а не только на первое непрочитанное;
--     одно уведомление на чат с числом новых, push не чаще раза в 20 секунд на чат;
--     тем, кто прямо сейчас смотрит этот чат, уведомление не приходит;
--   * начало голосового чата — отдельное уведомление (kind = 'voice'), даже если в чате есть
--     непрочитанные сообщения; когда голосовой заканчивается, приглашение помечается прочитанным;
--   * «вас добавили в группу» (kind = 'chat');
--   * форум: кроме ответов вам, комментариев в вашей теме и упоминаний — новые сообщения в темах,
--     где вы писали (kind = 'topic', одно уведомление на тему с числом новых);
--   * notif_since — колокольчик узнаёт о новых уведомлениях без загрузки всего списка;
--   * notif_page — страница /notifications/ с фильтрами и подгрузкой.
-- Запустить один раз в Supabase SQL Editor после v13.sql. Идемпотентно.

-- Когда участник последний раз смотрел чат (страница открыта, вкладка видна)
alter table public.chat_members add column if not exists watch_at timestamptz;

-- «Я смотрю этот чат» — страница чата вызывает раз в ~10 секунд
create or replace function public.chat_watch(p_token text, p_chat_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  update chat_members set watch_at = now() where chat_id = p_chat_id and username = v_user;
end $$;

-- Уведомить участников чата о новом сообщении
create or replace function public.chat_notify_message(p_chat bigint, p_author text, p_body text) returns void
language plpgsql security definer set search_path = public as $$
declare c chats; v_where text; v_snip text; v_url text := '/chat/#' || p_chat; v_text text; v_cnt int; r record; n record;
begin
  select * into c from chats where id = p_chat;
  v_where := case when c.kind = 'group' then ' в «' || c.title || '»' else '' end;
  v_snip := left(regexp_replace(p_body, '\s+', ' ', 'g'), 150);
  for r in
    select m.username from chat_members m
    where m.chat_id = p_chat and m.username <> p_author
      and (m.watch_at is null or m.watch_at < now() - interval '25 seconds')
  loop
    select id, extra, created_at into n from notifications
      where username = r.username and kind = 'message' and not read and url = v_url
      order by id desc limit 1;
    v_cnt := case when n.id is null then 1 else coalesce(n.extra, 1) + 1 end;
    v_text := case when v_snip like '🎤 %' then '🎤 ' || p_author || v_where || ': ' || substr(v_snip, 3)
                   else '💬 ' || p_author || v_where || ': ' || v_snip end
           || case when v_cnt > 1 then ' (новых: ' || v_cnt || ')' else '' end;
    if n.id is not null and n.created_at > now() - interval '20 seconds' then
      -- недавно уже присылали push — только обновляем текст в колокольчике
      update notifications set text = v_text, actor = p_author, extra = v_cnt where id = n.id;
    else
      if n.id is not null then delete from notifications where id = n.id; end if;
      perform add_notification(r.username, 'message', p_author, v_text, v_url, null, v_cnt);
    end if;
  end loop;
end $$;
revoke execute on function public.chat_notify_message(bigint, text, text) from public, anon, authenticated;

-- chat_send (из v12) — уведомления теперь через chat_notify_message
create or replace function public.chat_send(p_token text, p_chat_id bigint, p_body text, p_reply_to bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); v_id bigint; v_body text := trim(coalesce(p_body, ''));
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
  update chats set last_message_at = now() where id = p_chat_id;
  update chat_members set last_read_id = greatest(last_read_id, v_id), watch_at = now() where chat_id = p_chat_id and username = v_user;
  perform chat_notify_message(p_chat_id, v_user, v_body);
  return v_id;
end $$;

-- chat_read: заодно гасит приглашение в голосовой этого чата
create or replace function public.chat_read(p_token text, p_chat_id bigint, p_last_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  update chat_members set last_read_id = greatest(last_read_id, coalesce(p_last_id, 0)), watch_at = now()
    where chat_id = p_chat_id and username = v_user;
  update notifications set read = true
    where username = v_user and kind in ('message', 'voice') and not read and url = '/chat/#' || p_chat_id;
end $$;

-- Голосовой закончился: приглашения больше не актуальны
create or replace function public.voice_ended(p_chat bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform chat_system(p_chat, '🎙 Голосовой чат завершён');
  update notifications set read = true, text = replace(text, ' — нажмите, чтобы присоединиться', ' (завершён)')
    where kind = 'voice' and url = '/chat/#' || p_chat and not read;
end $$;
revoke execute on function public.voice_ended(bigint) from public, anon, authenticated;

-- voice_cleanup (из v13) — через voice_ended
create or replace function public.voice_cleanup() returns void
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  for r in
    with gone as (delete from voice_members where seen_at < now() - interval '15 seconds' returning chat_id)
    select distinct chat_id from gone
  loop
    if not exists (select 1 from voice_members where chat_id = r.chat_id) then
      perform voice_ended(r.chat_id);
    end if;
  end loop;
  delete from voice_signals where created_at < now() - interval '2 minutes';
end $$;
revoke execute on function public.voice_cleanup() from public, anon, authenticated;

-- voice_leave (из v13) — через voice_ended
create or replace function public.voice_leave(p_token text, p_chat_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  delete from voice_members where chat_id = p_chat_id and username = v_user;
  if not found then return; end if;
  delete from voice_signals where chat_id = p_chat_id and (to_user = v_user or from_user = v_user);
  if not exists (select 1 from voice_members where chat_id = p_chat_id) then
    perform voice_ended(p_chat_id);
  end if;
end $$;

-- voice_join (из v13): отдельное уведомление о начале голосового
create or replace function public.voice_join(p_token text, p_chat_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); c chats; v_count int; v_title text; v_url text := '/chat/#' || p_chat_id; r record;
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  perform voice_cleanup();
  select * into c from chats where id = p_chat_id;
  select count(*) into v_count from voice_members where chat_id = p_chat_id and username <> v_user;
  if v_count >= 8 then raise exception 'В голосовом чате уже 8 человек — это максимум'; end if;
  delete from voice_signals where chat_id = p_chat_id and (to_user = v_user or from_user = v_user);
  if v_count = 0 and not exists (select 1 from voice_members where chat_id = p_chat_id and username = v_user) then
    perform chat_system(p_chat_id, '🎙 ' || v_user || ' начал(а) голосовой чат');
    v_title := case when c.kind = 'group' then ' в «' || c.title || '»' else '' end;
    for r in select username from chat_members where chat_id = p_chat_id and username <> v_user loop
      -- Если голосовой в этом чате начинали меньше 2 минут назад — не звоним повторно
      if not exists (select 1 from notifications where username = r.username and kind = 'voice' and url = v_url
                     and created_at > now() - interval '2 minutes') then
        delete from notifications where username = r.username and kind = 'voice' and url = v_url;
        perform add_notification(r.username, 'voice', v_user,
          '🎙 ' || v_user || ' начал(а) голосовой чат' || v_title || ' — нажмите, чтобы присоединиться', v_url);
      end if;
    end loop;
  end if;
  -- Сам вошёл — своё приглашение уже не нужно
  update notifications set read = true where username = v_user and kind = 'voice' and url = v_url and not read;
  insert into voice_members(chat_id, username) values (p_chat_id, v_user)
  on conflict (chat_id, username) do update set seen_at = now(), joined_at = now(), muted = false;
  return json_build_object(
    'ice', coalesce((select value from voice_config where key = 'ice_servers'), '[]'::jsonb),
    'members', voice_members_json(p_chat_id));
end $$;

-- «Вас добавили в группу»
create or replace function public.chat_member_added_notify() returns trigger
language plpgsql security definer set search_path = public as $$
declare c chats;
begin
  select * into c from chats where id = new.chat_id;
  if c.kind <> 'group' then return new; end if;
  if c.created_at = now() then
    -- группа создана в этой же транзакции (chat_create_group)
    if new.username is distinct from c.created_by then
      perform add_notification(new.username, 'chat', c.created_by,
        '👥 ' || c.created_by || ' создал(а) группу «' || c.title || '» и добавил(а) вас', '/chat/#' || c.id);
    end if;
  else
    perform add_notification(new.username, 'chat', null, '👥 Вас добавили в группу «' || c.title || '»', '/chat/#' || c.id);
  end if;
  return new;
end $$;
drop trigger if exists chat_member_added_notify on public.chat_members;
create trigger chat_member_added_notify after insert on public.chat_members
for each row execute function public.chat_member_added_notify();

-- Новые непрочитанные уведомления после p_after (для звука и всплывашки на сайте)
create or replace function public.notif_since(p_token text, p_after bigint) returns json
language sql stable security definer set search_path = public as $$
  with me as (select username from wiki_sessions where token = p_token and expires_at > now())
  select json_build_object(
    'unread', (select count(*)::int from notifications n join me on me.username = n.username where not n.read),
    'max_id', (select coalesce(max(n.id), 0) from notifications n join me on me.username = n.username),
    'items', (select coalesce(json_agg(x order by x.id), '[]'::json) from (
      select n.id, n.kind, n.actor, n.text, n.url, n.created_at
      from notifications n join me on me.username = n.username
      where not n.read and n.id > coalesce(p_after, 0)
      order by n.id desc limit 5) x));
$$;

-- Форум (из v9) + уведомление участникам темы
create or replace function public.forum_post_notify() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_topic forum_topics; v_root bigint; v_parent forum_posts; v_snip text; v_url text; v_done text[] := '{}'; m text; v_user text;
  v_prefix text; n record;
begin
  select * into v_topic from forum_topics where id = new.topic_id;
  select min(id) into v_root from forum_posts where topic_id = new.topic_id;
  v_snip := left(regexp_replace(new.body, '\s+', ' ', 'g'), 120);
  v_url := '/forum/#topic-' || new.topic_id || case when new.id = v_root then '' else '-' || new.id end;
  if new.id <> v_root then
    if new.parent_id is not null and new.parent_id <> v_root then
      select * into v_parent from forum_posts where id = new.parent_id;
      if v_parent.id is not null and not v_parent.deleted and v_parent.author <> new.author then
        perform add_notification(v_parent.author, 'reply', new.author, new.author || ' ответил(а) вам в теме «' || v_topic.title || '»: ' || v_snip, v_url, new.id);
        v_done := v_done || v_parent.author;
      end if;
    end if;
    if v_topic.author <> new.author and not (v_topic.author = any(v_done)) then
      perform add_notification(v_topic.author, 'comment', new.author, 'Новый комментарий от ' || new.author || ' в вашей теме «' || v_topic.title || '»: ' || v_snip, v_url, new.id);
      v_done := v_done || v_topic.author;
    end if;
  end if;
  for m in select distinct lower(x[1]) from regexp_matches(new.body, '@([A-Za-z0-9_]{2,32})', 'g') as x limit 10 loop
    select username into v_user from wiki_accounts where lower(username) = m;
    if v_user is not null and v_user <> new.author and not (v_user = any(v_done)) then
      perform add_notification(v_user, 'mention', new.author, new.author || ' упомянул(а) вас в теме «' || v_topic.title || '»: ' || v_snip, v_url, new.id);
      v_done := v_done || v_user;
    end if;
  end loop;
  -- Остальные, кто писал в этой теме: одно непрочитанное уведомление на тему
  if new.id <> v_root then
    v_prefix := '/forum/#topic-' || new.topic_id || '-';
    for v_user in
      select distinct p.author from forum_posts p
      where p.topic_id = new.topic_id and p.id <> new.id and not p.deleted
        and p.author is not null and p.author <> new.author and not (p.author = any(v_done))
    loop
      select id, extra, created_at into n from notifications
        where username = v_user and kind = 'topic' and not read and url like v_prefix || '%'
        order by id desc limit 1;
      if n.id is not null and n.created_at > now() - interval '30 minutes' then
        update notifications set actor = new.author, url = v_url, post_id = new.id, extra = coalesce(n.extra, 1) + 1,
          text = '💬 ' || new.author || ' в теме «' || v_topic.title || '»: ' || v_snip || ' (новых: ' || (coalesce(n.extra, 1) + 1) || ')'
          where id = n.id;
      else
        if n.id is not null then delete from notifications where id = n.id; end if;
        perform add_notification(v_user, 'topic', new.author,
          '💬 ' || new.author || ' в теме «' || v_topic.title || '»: ' || v_snip, v_url, new.id, 1);
      end if;
    end loop;
  end if;
  return new;
end $$;
drop trigger if exists forum_post_notify on public.forum_posts;
create trigger forum_post_notify after insert on public.forum_posts for each row execute function public.forum_post_notify();

-- Страница уведомлений: по 50, с фильтром и подгрузкой более старых
create or replace function public.notif_page(p_token text, p_group text default 'all', p_before bigint default null) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.id desc), '[]'::json) from (
    select n.id, n.kind, n.actor, n.text, n.url, n.read, n.created_at
    from notifications n join wiki_sessions s on s.username = n.username
    where s.token = p_token and s.expires_at > now()
      and (p_before is null or n.id < p_before)
      and case coalesce(p_group, 'all')
        when 'unread' then not n.read
        when 'chats' then n.kind in ('message', 'voice', 'chat')
        when 'forum' then n.kind in ('reply', 'comment', 'mention', 'votes', 'topic')
        when 'wiki' then n.kind = 'suggestion'
        else true end
    order by n.id desc limit 50) x;
$$;

grant execute on function public.chat_watch(text, bigint), public.notif_since(text, bigint), public.notif_page(text, text, bigint) to anon, authenticated;
