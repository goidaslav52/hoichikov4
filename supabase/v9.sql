-- v9: уведомления (+push), разделы форума, рейтинг тем, жалобы, профиль, история вики, предложения правок,
--     схемы парламента, журнал действий админов

create extension if not exists pg_net;

create table if not exists public.wiki_revisions (
  id bigint generated always as identity primary key,
  article_id text not null,
  title text, category text, infobox jsonb, content text,
  edited_by text,
  action text not null default 'edit',   -- create | edit | revert | delete | suggestion
  created_at timestamptz not null default now()
);
create index if not exists wiki_revisions_article_idx on public.wiki_revisions(article_id, id desc);
alter table public.wiki_revisions enable row level security;
revoke all on public.wiki_revisions from anon, authenticated;

-- ===================== Журнал действий админов =====================
create table if not exists public.admin_log (
  id bigint generated always as identity primary key,
  actor text not null, action text not null, target text, details text,
  created_at timestamptz not null default now()
);
alter table public.admin_log enable row level security;
revoke all on public.admin_log from anon, authenticated;

create or replace function public.log_admin(p_actor text, p_action text, p_target text, p_details text default null) returns void
language sql security definer set search_path = public as $$
  insert into admin_log(actor, action, target, details) values (p_actor, p_action, p_target, left(p_details, 500));
$$;
revoke execute on function public.log_admin(text, text, text, text) from public, anon, authenticated;

create or replace function public.admin_log_list(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  return coalesce((select json_agg(l order by l.id desc) from (select * from admin_log order by id desc limit 300) l), '[]'::json);
end $$;

-- Кто вызывает: логин и роль по токену
create or replace function public.session_user_role(p_token text, out username text, out role text)
language sql stable security definer set search_path = public as $$
  select a.username, a.role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role <> 'banned';
$$;
revoke execute on function public.session_user_role(text) from public, anon, authenticated;

-- ===================== Уведомления =====================
create table if not exists public.notifications (
  id bigint generated always as identity primary key,
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  kind text not null,             -- reply | comment | mention | votes | suggestion | system
  actor text,
  text text not null,
  url text,
  post_id bigint,
  extra int,
  read boolean not null default false,
  pushed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications(username, id desc);
alter table public.notifications enable row level security;
revoke all on public.notifications from anon, authenticated;

create or replace function public.add_notification(p_user text, p_kind text, p_actor text, p_text text, p_url text, p_post bigint default null, p_extra int default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_user is null or p_user = coalesce(p_actor, '') then return; end if;
  if not exists (select 1 from wiki_accounts where username = p_user and role <> 'banned') then return; end if;
  insert into notifications(username, kind, actor, text, url, post_id, extra)
  values (p_user, p_kind, p_actor, left(p_text, 300), p_url, p_post, p_extra);
  -- не больше 200 уведомлений на человека
  delete from notifications where username = p_user and id < (
    select id from notifications where username = p_user order by id desc offset 199 limit 1);
end $$;
revoke execute on function public.add_notification(text, text, text, text, text, bigint, int) from public, anon, authenticated;

-- Новое сообщение: ответ автору родителя, комментарий автору темы, упоминания @ник
create or replace function public.forum_post_notify() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_topic forum_topics; v_root bigint; v_parent forum_posts; v_snip text; v_url text; v_done text[] := '{}'; m text; v_user text;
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
  return new;
end $$;
drop trigger if exists forum_post_notify on public.forum_posts;
create trigger forum_post_notify after insert on public.forum_posts for each row execute function public.forum_post_notify();

-- Рейтинг темы = рейтинг первого сообщения; уведомление о +5, +10, +25, +50, +100
alter table public.forum_topics add column if not exists score int not null default 0;
alter table public.forum_topics add column if not exists category text not null default 'general';

create or replace function public.forum_score_changed() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_root bigint; v_title text; m int;
begin
  select min(id) into v_root from forum_posts where topic_id = new.topic_id;
  if new.id = v_root then update forum_topics set score = new.score where id = new.topic_id; end if;
  if new.score > old.score and not new.deleted then
    foreach m in array array[5, 10, 25, 50, 100, 250, 500] loop
      if old.score < m and new.score >= m and not exists (select 1 from notifications where kind = 'votes' and post_id = new.id and extra = m) then
        select title into v_title from forum_topics where id = new.topic_id;
        perform add_notification(new.author, 'votes', null, 'Ваше сообщение в теме «' || v_title || '» набрало +' || m,
          '/forum/#topic-' || new.topic_id || case when new.id = v_root then '' else '-' || new.id end, new.id, m);
      end if;
    end loop;
  end if;
  return new;
end $$;
drop trigger if exists forum_score_changed on public.forum_posts;
create trigger forum_score_changed after update of score on public.forum_posts for each row execute function public.forum_score_changed();
update public.forum_topics t set score = coalesce((select p.score from forum_posts p where p.topic_id = t.id order by p.id limit 1), 0);

create or replace function public.notif_list(p_token text) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(n order by n.id desc), '[]'::json) from (
    select n.id, n.kind, n.actor, n.text, n.url, n.read, n.created_at
    from notifications n join wiki_sessions s on s.username = n.username
    where s.token = p_token and s.expires_at > now()
    order by n.id desc limit 40) n;
$$;

create or replace function public.notif_unread(p_token text) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from notifications n join wiki_sessions s on s.username = n.username
  where s.token = p_token and s.expires_at > now() and not n.read;
$$;

create or replace function public.notif_read(p_token text, p_id bigint default null) returns void
language sql security definer set search_path = public as $$
  update notifications n set read = true from wiki_sessions s
  where s.token = p_token and s.expires_at > now() and s.username = n.username and not n.read
    and (p_id is null or n.id = p_id);
$$;

-- ===================== Push-уведомления =====================
create table if not exists public.push_config (id int primary key default 1 check (id = 1), public_key text, private_key text);
alter table public.push_config enable row level security;
revoke all on public.push_config from anon, authenticated;

create table if not exists public.push_subscriptions (
  endpoint text primary key,
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  p256dh text not null, auth text not null,
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon, authenticated;

create or replace function public.push_public_key() returns text
language sql stable security definer set search_path = public as $$ select public_key from push_config where id = 1 $$;

create or replace function public.push_subscribe(p_token text, p_endpoint text, p_p256dh text, p_auth text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы включить уведомления'; end if;
  if p_endpoint !~ '^https://' or length(p_endpoint) > 1000 or length(coalesce(p_p256dh, '')) not between 20 and 200
     or length(coalesce(p_auth, '')) not between 8 and 100 then raise exception 'Неверная подписка'; end if;
  insert into push_subscriptions(endpoint, username, p256dh, auth) values (p_endpoint, v_user, p_p256dh, p_auth)
  on conflict (endpoint) do update set username = excluded.username, p256dh = excluded.p256dh, auth = excluded.auth;
  delete from push_subscriptions where username = v_user and endpoint not in (
    select endpoint from push_subscriptions where username = v_user order by created_at desc limit 10);
end $$;

create or replace function public.push_unsubscribe(p_endpoint text) returns void
language sql security definer set search_path = public as $$ delete from push_subscriptions where endpoint = p_endpoint $$;

-- Новое уведомление → функция push рассылает его на устройства
create or replace function public.notification_push() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  if exists (select 1 from push_subscriptions where username = new.username) then
    begin
      perform net.http_post(
        url := 'https://fqormwsoyczshuoeafxo.supabase.co/functions/v1/push',
        body := jsonb_build_object('id', new.id),
        headers := '{"Content-Type": "application/json"}'::jsonb);
    exception when others then null;  -- push не должен ломать форум
    end;
  end if;
  return new;
end $$;
drop trigger if exists notification_push on public.notifications;
create trigger notification_push after insert on public.notifications for each row execute function public.notification_push();

-- ===================== Разделы форума =====================
create or replace function public.forum_valid_category(p text) returns text
language sql immutable as $$ select case when p in ('general', 'news', 'wiki', 'politics', 'offtopic') then p else 'general' end $$;

drop function if exists public.forum_create_topic(text, text, text);
create or replace function public.forum_create_topic(p_token text, p_title text, p_body text, p_category text default 'general')
returns bigint language plpgsql security definer set search_path = public as $$
declare v_user text; v_id bigint;
begin
  v_user := forum_check_author(p_token);
  if length(trim(coalesce(p_title, ''))) < 3 then raise exception 'Название темы слишком короткое'; end if;
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Напишите текст сообщения'; end if;
  if p_category = 'news' and coalesce(session_role(p_token), '') <> 'admin' then raise exception 'В «Новости» пишет только администратор'; end if;
  insert into forum_topics (title, author, category) values (left(trim(p_title), 150), v_user, forum_valid_category(p_category)) returning id into v_id;
  insert into forum_posts (topic_id, author, body) values (v_id, v_user, left(trim(p_body), 5000));
  return v_id;
end $$;

create or replace function public.forum_set_topic_category(p_token text, p_topic_id bigint, p_category text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_author text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select author into v_author from forum_topics where id = p_topic_id;
  if v_author is null then raise exception 'Тема не найдена'; end if;
  if v_user is null or (v_role <> 'admin' and v_user <> v_author) then raise exception 'Нет прав'; end if;
  if p_category = 'news' and v_role <> 'admin' then raise exception 'В «Новости» переносит только администратор'; end if;
  update forum_topics set category = forum_valid_category(p_category) where id = p_topic_id;
  if v_role = 'admin' and v_user <> v_author then perform log_admin(v_user, 'topic_category', '#' || p_topic_id, p_category); end if;
end $$;

create or replace function public.forum_set_topic_flags(p_token text, p_topic_id bigint, p_pinned boolean default null, p_locked boolean default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') <> 'admin' then raise exception 'Только для администратора'; end if;
  update forum_topics set pinned = coalesce(p_pinned, pinned), locked = coalesce(p_locked, locked) where id = p_topic_id;
  if not found then raise exception 'Тема не найдена'; end if;
  perform log_admin(v_user, 'topic_flags', '#' || p_topic_id,
    concat_ws(', ', case when p_pinned then 'закрепил' when p_pinned = false then 'открепил' end,
                    case when p_locked then 'закрыл' when p_locked = false then 'открыл' end));
end $$;

-- ===================== Жалобы =====================
create table if not exists public.forum_reports (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.forum_posts(id) on delete cascade,
  reporter text not null,
  reason text not null,
  created_at timestamptz not null default now(),
  resolved_by text, resolved_at timestamptz, resolution text,
  unique (post_id, reporter)
);
alter table public.forum_reports enable row level security;
revoke all on public.forum_reports from anon, authenticated;

create or replace function public.forum_report(p_token text, p_post_id bigint, p_reason text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_post forum_posts;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы пожаловаться'; end if;
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or v_post.deleted then raise exception 'Сообщение не найдено'; end if;
  if v_post.author = v_user then raise exception 'На своё сообщение жаловаться нельзя'; end if;
  if length(trim(coalesce(p_reason, ''))) < 3 then raise exception 'Опишите причину жалобы'; end if;
  if (select count(*) from forum_reports where reporter = v_user and created_at > now() - interval '1 hour') >= 10 then
    raise exception 'Слишком много жалоб, попробуйте позже';
  end if;
  insert into forum_reports(post_id, reporter, reason) values (p_post_id, v_user, left(trim(p_reason), 500))
  on conflict (post_id, reporter) do update set reason = excluded.reason, created_at = now(), resolved_at = null, resolved_by = null, resolution = null;
end $$;

create or replace function public.admin_reports(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  return coalesce((select json_agg(r order by r.resolved, r.created_at desc) from (
    select fr.id, fr.post_id, fr.reporter, fr.reason, fr.created_at, fr.resolved_by, fr.resolution,
           fr.resolved_at is not null as resolved,
           p.author, left(p.body, 500) as body, p.topic_id, t.title as topic_title
    from forum_reports fr join forum_posts p on p.id = fr.post_id join forum_topics t on t.id = p.topic_id
    where fr.resolved_at is null or fr.resolved_at > now() - interval '14 days'
    order by fr.created_at desc limit 200) r), '[]'::json);
end $$;

create or replace function public.admin_resolve_report(p_token text, p_report_id bigint, p_delete boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post bigint;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') <> 'admin' then raise exception 'Только для администратора'; end if;
  select post_id into v_post from forum_reports where id = p_report_id;
  if v_post is null then raise exception 'Жалоба не найдена'; end if;
  update forum_reports set resolved_by = v_user, resolved_at = now(), resolution = case when p_delete then 'deleted' else 'rejected' end
  where post_id = v_post and resolved_at is null;
  perform log_admin(v_user, 'report', 'сообщение #' || v_post, case when p_delete then 'удалено по жалобе' else 'жалоба отклонена' end);
  if p_delete then perform forum_delete_post(p_token, v_post); end if;
end $$;

-- ===================== Удаление сообщений (с журналом) =====================
create or replace function public.forum_delete_post(p_token text, p_post_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or v_post.deleted then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or v_role = 'banned' or (v_user <> v_post.author and v_role <> 'admin') then raise exception 'Нет прав'; end if;
  if v_user <> v_post.author and is_owner(v_post.author) then raise exception 'Сообщения главного администратора трогать нельзя'; end if;
  if v_user <> v_post.author then
    perform log_admin(v_user, 'delete_post', v_post.author, 'сообщение #' || v_post.id || ' в теме #' || v_post.topic_id || ': ' || left(v_post.body, 200));
  end if;
  if v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    delete from forum_topics where id = v_post.topic_id;
    return;
  end if;
  if exists (select 1 from forum_posts where parent_id = p_post_id) then
    update forum_posts set deleted = true, body = '', score = 0,
      deleted_by = case when v_user = v_post.author then 'author' else 'admin' end
    where id = p_post_id;
    delete from forum_votes where post_id = p_post_id;
  else
    delete from forum_posts where id = p_post_id;
  end if;
  perform forum_cleanup();
end $$;

create or replace function public.forum_remove_placeholder(p_token text, p_post_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts; v_root bigint;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or not v_post.deleted then raise exception 'Плашка не найдена'; end if;
  if v_user is null or v_role = 'banned' or (v_role <> 'admin' and (v_user <> v_post.author or v_post.deleted_by is distinct from 'author')) then
    raise exception 'Нет прав';
  end if;
  select min(id) into v_root from forum_posts where topic_id = v_post.topic_id;
  update forum_posts set parent_id = coalesce(v_post.parent_id, v_root) where parent_id = p_post_id;
  delete from forum_posts where id = p_post_id;
  perform forum_cleanup();
end $$;

-- ===================== Админ-функции с журналом =====================
create or replace function public.admin_set_role(p_token text, p_username text, p_role text) returns void
language plpgsql security definer set search_path = public as $$
declare v_admin text; v_target text; v_old text;
begin
  select a.username into v_admin from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role = 'admin';
  if v_admin is null then raise exception 'Только для администратора'; end if;
  if p_role is null or p_role not in ('user', 'editor', 'admin', 'banned') then raise exception 'Неизвестная роль'; end if;
  select username, role into v_target, v_old from wiki_accounts where lower(username) = lower(p_username);
  if v_target is null then raise exception 'Пользователь не найден'; end if;
  if v_target = v_admin then raise exception 'Свою роль менять нельзя'; end if;
  if is_owner(v_target) then raise exception 'Роль главного администратора менять нельзя'; end if;
  if (v_old = 'admin' or p_role = 'admin') and not is_owner(v_admin) then
    raise exception 'Назначать и снимать администраторов может только главный администратор';
  end if;
  update wiki_accounts set role = p_role where username = v_target;
  if p_role = 'banned' then delete from wiki_sessions where username = v_target; end if;
  perform log_admin(v_admin, 'set_role', v_target, v_old || ' → ' || p_role);
end $$;

create or replace function public.admin_purge_user_posts(p_token text, p_username text) returns int
language plpgsql security definer set search_path = public as $$
declare v_admin text; v_target text; v_role text; v_n int;
begin
  select a.username into v_admin from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role = 'admin';
  if v_admin is null then raise exception 'Только для администратора'; end if;
  select username, role into v_target, v_role from wiki_accounts where lower(username) = lower(p_username);
  v_target := coalesce(v_target, p_username);
  if is_owner(v_target) and not is_owner(v_admin) then raise exception 'Сообщения главного администратора трогать нельзя'; end if;
  if v_role = 'admin' and not is_owner(v_admin) and v_target <> v_admin then
    raise exception 'Сообщения другого администратора может удалить только главный администратор';
  end if;
  v_n := forum_purge_author(v_target);
  perform log_admin(v_admin, 'purge_posts', v_target, 'удалено: ' || v_n);
  return v_n;
end $$;

create or replace function public.admin_delete_user(p_token text, p_username text) returns void
language plpgsql security definer set search_path = public as $$
declare v_admin text; v_target text; v_role text;
begin
  select a.username into v_admin from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role = 'admin';
  if v_admin is null then raise exception 'Только для администратора'; end if;
  select username, role into v_target, v_role from wiki_accounts where lower(username) = lower(p_username);
  if v_target is null then raise exception 'Пользователь не найден'; end if;
  if v_target = v_admin then raise exception 'Свой аккаунт удалить нельзя'; end if;
  if is_owner(v_target) then raise exception 'Главного администратора удалить нельзя'; end if;
  if v_role = 'admin' and not is_owner(v_admin) then raise exception 'Удалить администратора может только главный администратор'; end if;
  perform forum_purge_author(v_target);
  delete from wiki_sessions where username = v_target;
  delete from wiki_accounts where username = v_target;
  perform log_admin(v_admin, 'delete_user', v_target, null);
end $$;

create or replace function public.admin_set_vote_ok(p_token text, p_username text, p_allow boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_admin text; v_role text;
begin
  select username, role into v_admin, v_role from session_user_role(p_token);
  if coalesce(v_role, '') <> 'admin' then raise exception 'Только для администратора'; end if;
  update wiki_accounts set vote_ok = coalesce(p_allow, false) where lower(username) = lower(p_username);
  if not found then raise exception 'Пользователь не найден'; end if;
  perform log_admin(v_admin, 'vote_ok', p_username, case when p_allow then 'разрешил голосовать' else 'отменил разрешение' end);
end $$;

-- ===================== Профиль: аватар и «о себе» =====================
alter table public.wiki_accounts add column if not exists avatar_url text;
alter table public.wiki_accounts add column if not exists bio text;

create or replace function public.account_update_profile(p_token text, p_avatar_url text, p_bio text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите заново'; end if;
  if coalesce(p_avatar_url, '') <> '' and (p_avatar_url !~ '^https://[^\s"''<>]+$' or length(p_avatar_url) > 500) then
    raise exception 'Ссылка на аватар должна начинаться с https://';
  end if;
  update wiki_accounts set avatar_url = nullif(trim(coalesce(p_avatar_url, '')), ''), bio = nullif(left(trim(coalesce(p_bio, '')), 300), '')
  where username = v_user;
end $$;

create or replace function public.user_profile(p_username text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'username', a.username,
    'role', case when is_owner(a.username) then 'owner' else a.role end,
    'created_at', a.created_at,
    'avatar_url', a.avatar_url,
    'bio', a.bio,
    'topics', (select count(*) from forum_topics t where t.author = a.username),
    'posts', (select count(*) from forum_posts p where p.author = a.username and not p.deleted),
    'karma', (select coalesce(sum(p.score), 0) from forum_posts p where p.author = a.username and not p.deleted),
    'wiki_edits', (select count(*) from wiki_revisions r where r.edited_by = a.username),
    'recent', coalesce((
      select json_agg(x order by x.created_at desc) from (
        select p.id, p.topic_id, t.title as topic_title, left(p.body, 400) as body, p.created_at, p.score,
               p.id = (select min(p2.id) from forum_posts p2 where p2.topic_id = p.topic_id) as is_first
        from forum_posts p join forum_topics t on t.id = p.topic_id
        where p.author = a.username and not p.deleted
        order by p.created_at desc limit 100
      ) x), '[]'::json)
  )
  from wiki_accounts a where lower(a.username) = lower(p_username);
$$;

create or replace function public.users_list() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(u order by u.posts desc, u.created_at), '[]'::json) from (
    select a.username, case when is_owner(a.username) then 'owner' else a.role end as role, a.created_at, a.avatar_url,
      (select count(*) from forum_topics t where t.author = a.username) as topics,
      (select count(*) from forum_posts p where p.author = a.username and not p.deleted) as posts,
      (select coalesce(sum(p.score), 0) from forum_posts p where p.author = a.username and not p.deleted) as karma
    from wiki_accounts a
    order by a.created_at desc limit 1000
  ) u;
$$;

-- ===================== Вики: история правок =====================


-- Начальные версии для уже существующих статей
insert into public.wiki_revisions(article_id, title, category, infobox, content, edited_by, action, created_at)
select a.id, a.title, a.category, a.infobox, a.content, a.updated_by, 'create', coalesce(a.updated_at, a.created_at, now())
from public.wiki_articles a where not exists (select 1 from public.wiki_revisions r where r.article_id = a.id);

create or replace function public.wiki_article_revision() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_action text := nullif(current_setting('app.wiki_action', true), '');
begin
  if tg_op = 'DELETE' then
    insert into wiki_revisions(article_id, title, category, infobox, content, edited_by, action)
    values (old.id, old.title, old.category, old.infobox, old.content, nullif(current_setting('app.actor', true), ''), 'delete');
    return old;
  end if;
  if tg_op = 'UPDATE' and new.title is not distinct from old.title and new.category is not distinct from old.category
     and new.infobox is not distinct from old.infobox and new.content is not distinct from old.content then
    return new;   -- ничего не поменялось
  end if;
  insert into wiki_revisions(article_id, title, category, infobox, content, edited_by, action)
  values (new.id, new.title, new.category, new.infobox, new.content, new.updated_by,
          coalesce(v_action, case when tg_op = 'INSERT' then 'create' else 'edit' end));
  return new;
end $$;
drop trigger if exists wiki_article_revision on public.wiki_articles;
create trigger wiki_article_revision after insert or update or delete on public.wiki_articles
for each row execute function public.wiki_article_revision();

create or replace function public.wiki_history(p_id text) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(r order by r.id desc), '[]'::json) from (
    select id, title, edited_by, action, created_at, length(coalesce(content, '')) as size
    from wiki_revisions where article_id = p_id order by id desc limit 200) r;
$$;

create or replace function public.wiki_revision(p_rev_id bigint) returns json
language sql stable security definer set search_path = public as $$
  select row_to_json(r) from (select id, article_id, title, category, infobox, content, edited_by, action, created_at
    from wiki_revisions where id = p_rev_id) r;
$$;

-- Удалённые статьи (для редакторов)
create or replace function public.wiki_deleted(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') not in ('admin', 'editor') then raise exception 'Нет прав'; end if;
  return coalesce((select json_agg(d order by d.created_at desc) from (
    select distinct on (r.article_id) r.id, r.article_id, r.title, r.edited_by, r.created_at
    from wiki_revisions r
    where r.action = 'delete' and not exists (select 1 from wiki_articles a where a.id = r.article_id)
    order by r.article_id, r.id desc) d), '[]'::json);
end $$;

-- Вернуть версию (и восстановить удалённую статью)
create or replace function public.wiki_revert(p_token text, p_rev_id bigint) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; r wiki_revisions;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') not in ('admin', 'editor') then raise exception 'Нет прав на редактирование вики'; end if;
  select * into r from wiki_revisions where id = p_rev_id;
  if r.id is null then raise exception 'Версия не найдена'; end if;
  perform set_config('app.wiki_action', 'revert', true);
  insert into wiki_articles (id, title, category, infobox, content, updated_at, updated_by)
  values (r.article_id, r.title, r.category, r.infobox, coalesce(r.content, ''), now(), v_user)
  on conflict (id) do update set title = excluded.title, category = excluded.category, infobox = excluded.infobox,
    content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
  perform set_config('app.wiki_action', '', true);
  perform log_admin(v_user, 'wiki_revert', r.article_id, 'версия #' || r.id || ' от ' || to_char(r.created_at, 'DD.MM.YYYY HH24:MI'));
  return r.article_id;
end $$;

create or replace function public.delete_wiki_article(p_token text, p_id text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') not in ('admin', 'editor') then raise exception 'Нет прав на редактирование вики'; end if;
  perform set_config('app.actor', v_user, true);
  delete from wiki_articles where id = p_id;
  if found then perform log_admin(v_user, 'wiki_delete', p_id, null); end if;
end $$;

-- ===================== Вики: предложения правок и новых статей =====================
create table if not exists public.wiki_suggestions (
  id bigint generated always as identity primary key,
  article_id text not null,
  is_new boolean not null default false,
  title text not null, category text, infobox jsonb, content text not null,
  comment text,
  author text not null,
  status text not null default 'pending',  -- pending | approved | rejected
  reviewed_by text, reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.wiki_suggestions enable row level security;
revoke all on public.wiki_suggestions from anon, authenticated;

create or replace function public.wiki_suggest(p_token text, p_id text, p_title text, p_category text, p_infobox jsonb, p_content text, p_comment text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы предлагать правки'; end if;
  if p_id is null or p_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'ID статьи: латиница в нижнем регистре, цифры, _ и -'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(p_title) > 200 then raise exception 'Название статьи: от 1 до 200 символов'; end if;
  if length(coalesce(p_content, '')) > 200000 then raise exception 'Текст слишком длинный'; end if;
  if (select count(*) from wiki_suggestions where author = v_user and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'Не больше 5 предложений в час';
  end if;
  insert into wiki_suggestions(article_id, is_new, title, category, infobox, content, comment, author)
  values (p_id, not exists (select 1 from wiki_articles where id = p_id), trim(p_title), left(trim(coalesce(p_category, '')), 60),
          p_infobox, coalesce(p_content, ''), left(trim(coalesce(p_comment, '')), 500), v_user);
end $$;

create or replace function public.wiki_suggestions_list(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') not in ('admin', 'editor') then raise exception 'Нет прав'; end if;
  return coalesce((select json_agg(s order by s.created_at) from (
    select id, article_id, is_new, title, category, infobox, content, comment, author, created_at
    from wiki_suggestions where status = 'pending' order by created_at limit 100) s), '[]'::json);
end $$;

create or replace function public.wiki_suggestions_count(p_token text) returns int
language sql stable security definer set search_path = public as $$
  select case when coalesce(session_role(p_token), '') in ('admin', 'editor')
    then (select count(*)::int from wiki_suggestions where status = 'pending') else 0 end;
$$;

create or replace function public.wiki_suggestion_review(p_token text, p_id bigint, p_approve boolean) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; s wiki_suggestions;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') not in ('admin', 'editor') then raise exception 'Нет прав'; end if;
  select * into s from wiki_suggestions where id = p_id and status = 'pending';
  if s.id is null then raise exception 'Предложение не найдено или уже рассмотрено'; end if;
  update wiki_suggestions set status = case when p_approve then 'approved' else 'rejected' end, reviewed_by = v_user, reviewed_at = now()
  where id = p_id;
  if p_approve then
    perform set_config('app.wiki_action', 'suggestion', true);
    insert into wiki_articles (id, title, category, infobox, content, updated_at, updated_by)
    values (s.article_id, s.title, coalesce(nullif(s.category, ''), 'Общее'), s.infobox, s.content, now(), s.author)
    on conflict (id) do update set title = excluded.title, category = excluded.category, infobox = excluded.infobox,
      content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
    perform set_config('app.wiki_action', '', true);
  end if;
  perform add_notification(s.author, 'suggestion', v_user,
    case when p_approve then 'Ваша правка статьи «' || s.title || '» принята' else 'Ваша правка статьи «' || s.title || '» отклонена' end,
    '/wiki/#' || s.article_id);
  perform log_admin(v_user, case when p_approve then 'wiki_approve' else 'wiki_reject' end, s.article_id, 'от ' || s.author);
  return s.article_id;
end $$;

-- ===================== Схемы парламента =====================
create table if not exists public.parl_schemes (
  id bigint generated always as identity primary key,
  author text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  title text not null,
  data jsonb not null,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.parl_schemes enable row level security;
revoke all on public.parl_schemes from anon, authenticated;

create or replace function public.parl_save(p_token text, p_id bigint, p_title text, p_data jsonb, p_public boolean) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_id bigint;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы сохранять схемы'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 then raise exception 'Дайте схеме название'; end if;
  if p_data is null or jsonb_typeof(p_data -> 'parties') <> 'array' or length(p_data::text) > 60000 then raise exception 'Неверные данные схемы'; end if;
  if p_id is null then
    if (select count(*) from parl_schemes where author = v_user) >= 100 then raise exception 'Не больше 100 схем'; end if;
    insert into parl_schemes(author, title, data, is_public) values (v_user, left(trim(p_title), 120), p_data, coalesce(p_public, false))
    returning id into v_id;
  else
    update parl_schemes set title = left(trim(p_title), 120), data = p_data, is_public = coalesce(p_public, false), updated_at = now()
    where id = p_id and author = v_user returning id into v_id;
    if v_id is null then raise exception 'Схема не найдена'; end if;
  end if;
  return v_id;
end $$;

create or replace function public.parl_delete(p_token text, p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_author text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select author into v_author from parl_schemes where id = p_id;
  if v_author is null then raise exception 'Схема не найдена'; end if;
  if v_user is null or (v_user <> v_author and v_role <> 'admin') then raise exception 'Нет прав'; end if;
  delete from parl_schemes where id = p_id;
  if v_user <> v_author then perform log_admin(v_user, 'parl_delete', v_author, 'схема #' || p_id); end if;
end $$;

create or replace function public.parl_mine(p_token text) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.updated_at desc), '[]'::json) from (
    select p.id, p.title, p.is_public, p.updated_at, p.data from parl_schemes p
    join wiki_sessions s on s.username = p.author where s.token = p_token and s.expires_at > now()) x;
$$;

create or replace function public.parl_public() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.updated_at desc), '[]'::json) from (
    select id, title, author, updated_at, data from parl_schemes where is_public order by updated_at desc limit 60) x;
$$;

create or replace function public.parl_get(p_id bigint) returns json
language sql stable security definer set search_path = public as $$
  select row_to_json(x) from (select id, title, author, is_public, updated_at, data from parl_schemes where id = p_id) x;
$$;

-- ===================== Права =====================
grant execute on function
  public.admin_log_list(text), public.notif_list(text), public.notif_unread(text), public.notif_read(text, bigint),
  public.push_public_key(), public.push_subscribe(text, text, text, text), public.push_unsubscribe(text),
  public.forum_create_topic(text, text, text, text), public.forum_set_topic_category(text, bigint, text),
  public.forum_report(text, bigint, text), public.admin_reports(text), public.admin_resolve_report(text, bigint, boolean),
  public.account_update_profile(text, text, text),
  public.wiki_history(text), public.wiki_revision(bigint), public.wiki_deleted(text), public.wiki_revert(text, bigint),
  public.wiki_suggest(text, text, text, text, jsonb, text, text), public.wiki_suggestions_list(text),
  public.wiki_suggestions_count(text), public.wiki_suggestion_review(text, bigint, boolean),
  public.parl_save(text, bigint, text, jsonb, boolean), public.parl_delete(text, bigint), public.parl_mine(text),
  public.parl_public(), public.parl_get(bigint)
to anon, authenticated;

notify pgrst, 'reload schema';
select 'ok' as result;
