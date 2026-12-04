-- v6: ветки ответов (parent_id), голоса +1/-1 (аккаунт старше суток), мягкое удаление сообщений с ответами

alter table public.forum_posts add column if not exists parent_id bigint references public.forum_posts(id) on delete set null;
alter table public.forum_posts add column if not exists score int not null default 0;
alter table public.forum_posts add column if not exists deleted boolean not null default false;
create index if not exists forum_posts_parent_idx on public.forum_posts(parent_id);

create table if not exists public.forum_votes (
  post_id    bigint not null references public.forum_posts(id) on delete cascade,
  username   text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  value      smallint not null check (value in (-1, 1)),
  created_at timestamptz not null default now(),
  primary key (post_id, username)
);
create index if not exists forum_votes_user_idx on public.forum_votes(username, created_at);
alter table public.forum_votes enable row level security;
revoke all on public.forum_votes from anon, authenticated;

-- Служебное: убрать удалённые сообщения без ответов, пересчитать счётчики тем
create or replace function public.forum_cleanup() returns void
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  loop
    delete from forum_posts p where p.deleted and not exists (select 1 from forum_posts c where c.parent_id = p.id);
    get diagnostics n = row_count;
    exit when n = 0;
  end loop;
  update forum_topics t set
    posts_count  = greatest((select count(*) from forum_posts p where p.topic_id = t.id and not p.deleted), 1),
    last_post_at = coalesce((select max(p.created_at) from forum_posts p where p.topic_id = t.id), t.created_at);
end $$;
revoke execute on function public.forum_cleanup() from public, anon, authenticated;

-- Ответ: p_parent_id — сообщение, на которое отвечают (в той же теме). Возвращает id нового сообщения.
drop function if exists public.forum_reply(text, bigint, text);
create or replace function public.forum_reply(p_token text, p_topic_id bigint, p_body text, p_parent_id bigint default null)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_user text; v_locked boolean; v_ptopic bigint; v_pdel boolean; v_id bigint;
begin
  v_user := forum_check_author(p_token);
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Напишите текст сообщения'; end if;
  select locked into v_locked from forum_topics where id = p_topic_id;
  if not found then raise exception 'Тема не найдена'; end if;
  if v_locked and coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Тема закрыта для ответов'; end if;
  if p_parent_id is not null then
    select topic_id, deleted into v_ptopic, v_pdel from forum_posts where id = p_parent_id;
    if v_ptopic is null or v_ptopic <> p_topic_id then raise exception 'Сообщение, на которое вы отвечаете, не найдено'; end if;
    if v_pdel then raise exception 'Нельзя ответить на удалённое сообщение'; end if;
  end if;
  insert into forum_posts (topic_id, author, body, parent_id) values (p_topic_id, v_user, left(trim(p_body), 5000), p_parent_id)
  returning id into v_id;
  update forum_topics set last_post_at = now(), posts_count = posts_count + 1 where id = p_topic_id;
  return v_id;
end $$;

-- Голос: 1, -1 или 0 (снять). Только аккаунты старше суток, не за свои сообщения.
create or replace function public.forum_vote(p_token text, p_post_id bigint, p_value int) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_created timestamptz; v_post forum_posts; v_score int;
begin
  select a.username, a.role, a.created_at into v_user, v_role, v_created
  from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  if v_user is null then raise exception 'Войдите, чтобы голосовать'; end if;
  if v_role = 'banned' then raise exception 'Аккаунт заблокирован'; end if;
  if v_created > now() - interval '1 day' then raise exception 'Голосовать можно через сутки после регистрации'; end if;
  if p_value is null or p_value not in (-1, 0, 1) then raise exception 'Неверный голос'; end if;
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or v_post.deleted then raise exception 'Сообщение не найдено'; end if;
  if v_post.author = v_user then raise exception 'За своё сообщение голосовать нельзя'; end if;
  if (select count(*) from forum_votes where username = v_user and created_at > now() - interval '1 minute') >= 60 then
    raise exception 'Слишком много голосов, подождите минуту';
  end if;
  if p_value = 0 then
    delete from forum_votes where post_id = p_post_id and username = v_user;
  else
    insert into forum_votes (post_id, username, value) values (p_post_id, v_user, p_value)
    on conflict (post_id, username) do update set value = excluded.value, created_at = now();
  end if;
  update forum_posts set score = coalesce((select sum(value) from forum_votes where post_id = p_post_id), 0)
  where id = p_post_id returning score into v_score;
  return json_build_object('score', v_score, 'my', p_value);
end $$;

-- Мои голоса в теме
create or replace function public.forum_my_votes(p_token text, p_topic_id bigint) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('post_id', v.post_id, 'value', v.value)), '[]'::json)
  from wiki_sessions s
  join forum_votes v on v.username = s.username
  join forum_posts p on p.id = v.post_id
  where s.token = p_token and s.expires_at > now() and p.topic_id = p_topic_id;
$$;

-- Удаление: первое сообщение удаляет тему; сообщение с ответами становится «[удалено]», ветка сохраняется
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
  if v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    delete from forum_topics where id = v_post.topic_id;
    return;
  end if;
  if exists (select 1 from forum_posts where parent_id = p_post_id) then
    update forum_posts set deleted = true, body = '', score = 0 where id = p_post_id;
    delete from forum_votes where post_id = p_post_id;
  else
    delete from forum_posts where id = p_post_id;
  end if;
  perform forum_cleanup();
end $$;

create or replace function public.forum_edit_post(p_token text, p_post_id bigint, p_body text, p_title text default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts; v_locked boolean;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or v_post.deleted then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or v_role = 'banned' or (v_user <> v_post.author and v_role <> 'admin') then raise exception 'Нет прав'; end if;
  if v_user <> v_post.author and is_owner(v_post.author) then raise exception 'Сообщения главного администратора трогать нельзя'; end if;
  select locked into v_locked from forum_topics where id = v_post.topic_id;
  if v_locked and v_role <> 'admin' then raise exception 'Тема закрыта'; end if;
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Сообщение не может быть пустым'; end if;
  update forum_posts set body = left(trim(p_body), 5000), edited_at = now() where id = p_post_id;
  if p_title is not null and v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    if length(trim(p_title)) < 3 then raise exception 'Название темы слишком короткое'; end if;
    update forum_topics set title = left(trim(p_title), 150) where id = v_post.topic_id;
  end if;
end $$;

-- Чистка сообщений пользователя: темы удаляются целиком, сообщения с ответами — «[удалено]»
create or replace function public.forum_purge_author(p_username text) returns int
language plpgsql security definer set search_path = public as $$
declare v_t int; v_p int; v_ids bigint[];
begin
  delete from forum_topics where author = p_username;
  get diagnostics v_t = row_count;
  select array_agg(distinct post_id) into v_ids from forum_votes where username = p_username;
  delete from forum_votes where username = p_username;
  update forum_posts set deleted = true, body = '', score = 0 where author = p_username and not deleted;
  get diagnostics v_p = row_count;
  delete from forum_votes v using forum_posts p where p.id = v.post_id and p.author = p_username;
  if v_ids is not null then
    update forum_posts p set score = coalesce((select sum(value) from forum_votes v where v.post_id = p.id), 0) where p.id = any(v_ids);
  end if;
  perform forum_cleanup();
  return v_t + v_p;
end $$;
revoke execute on function public.forum_purge_author(text) from public, anon, authenticated;

create or replace function public.admin_purge_user_posts(p_token text, p_username text) returns int
language plpgsql security definer set search_path = public as $$
declare v_admin text; v_target text; v_role text;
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
  return forum_purge_author(v_target);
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
end $$;

-- Профиль: без удалённых сообщений, с кармой (сумма оценок)
create or replace function public.user_profile(p_username text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'username', a.username,
    'role', case when is_owner(a.username) then 'owner' else a.role end,
    'created_at', a.created_at,
    'topics', (select count(*) from forum_topics t where t.author = a.username),
    'posts', (select count(*) from forum_posts p where p.author = a.username and not p.deleted),
    'karma', (select coalesce(sum(p.score), 0) from forum_posts p where p.author = a.username and not p.deleted),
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
    select a.username, case when is_owner(a.username) then 'owner' else a.role end as role, a.created_at,
      (select count(*) from forum_posts p where p.author = a.username and not p.deleted) as posts,
      (select coalesce(sum(p.score), 0) from forum_posts p where p.author = a.username and not p.deleted) as karma
    from wiki_accounts a
    order by a.created_at desc limit 1000
  ) u;
$$;

grant execute on function public.forum_reply(text, bigint, text, bigint), public.forum_vote(text, bigint, int),
  public.forum_my_votes(text, bigint) to anon, authenticated;
notify pgrst, 'reload schema';
select 'ok' as result;
