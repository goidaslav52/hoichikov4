-- v5: главный администратор (Goidaslav52).
-- Его роль нельзя сменить, его нельзя заблокировать или удалить, его сообщения не трогают другие админы.
-- Назначать и снимать других админов может только он.

create or replace function public.site_owner() returns text
language sql immutable as $$ select 'goidaslav52'::text $$;

create or replace function public.is_owner(p_username text) returns boolean
language sql immutable as $$ select lower(coalesce(p_username, '')) = site_owner() $$;

-- wiki_me: добавлен флаг owner
create or replace function public.wiki_me(p_token text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('username', a.username, 'role', a.role, 'owner', is_owner(a.username))
  from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now() and a.role <> 'banned';
$$;

-- Защита на уровне таблицы: роль главного админа не меняется и аккаунт не удаляется никаким способом
create or replace function public.protect_owner() returns trigger
language plpgsql as $$
begin
  if tg_op = 'DELETE' then
    if is_owner(old.username) then raise exception 'Главного администратора удалить нельзя'; end if;
    return old;
  end if;
  if is_owner(old.username) and (new.role is distinct from 'admin' or new.username is distinct from old.username) then
    raise exception 'Роль главного администратора менять нельзя';
  end if;
  return new;
end $$;
drop trigger if exists protect_owner on public.wiki_accounts;
create trigger protect_owner before update or delete on public.wiki_accounts
for each row execute function public.protect_owner();

create or replace function public.admin_list_users(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  return coalesce((
    select json_agg(u order by u.is_owner desc, u.created_at desc) from (
      select a.username, a.role, a.created_at, is_owner(a.username) as is_owner,
        (select count(*) from forum_posts p where p.author = a.username) as posts,
        (select count(*) from wiki_sessions s where s.username = a.username and s.expires_at > now()) as sessions
      from wiki_accounts a
    ) u), '[]'::json);
end $$;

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
end $$;

create or replace function public.admin_purge_user_posts(p_token text, p_username text) returns int
language plpgsql security definer set search_path = public as $$
declare v_admin text; v_target text; v_role text; v_t int; v_p int;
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
  delete from forum_topics where author = v_target;
  get diagnostics v_t = row_count;
  delete from forum_posts where author = v_target;
  get diagnostics v_p = row_count;
  update forum_topics t set
    posts_count  = greatest((select count(*) from forum_posts p where p.topic_id = t.id), 1),
    last_post_at = coalesce((select max(p.created_at) from forum_posts p where p.topic_id = t.id), t.created_at);
  return v_t + v_p;
end $$;

-- Удалить можно только не-админа; главный админ может удалить и админа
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
  delete from forum_topics where author = v_target;
  delete from forum_posts where author = v_target;
  update forum_topics t set
    posts_count  = greatest((select count(*) from forum_posts p where p.topic_id = t.id), 1),
    last_post_at = coalesce((select max(p.created_at) from forum_posts p where p.topic_id = t.id), t.created_at);
  delete from wiki_sessions where username = v_target;
  delete from wiki_accounts where username = v_target;
end $$;

-- Чужие админы не могут удалять или править сообщения главного администратора
create or replace function public.forum_delete_post(p_token text, p_post_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or v_role = 'banned' or (v_user <> v_post.author and v_role <> 'admin') then raise exception 'Нет прав'; end if;
  if v_user <> v_post.author and is_owner(v_post.author) then raise exception 'Сообщения главного администратора трогать нельзя'; end if;
  if v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    if v_user <> v_post.author and is_owner((select author from forum_topics where id = v_post.topic_id)) then
      raise exception 'Тему главного администратора удалить нельзя';
    end if;
    delete from forum_topics where id = v_post.topic_id;
  else
    delete from forum_posts where id = p_post_id;
    update forum_topics set posts_count = greatest(posts_count - 1, 1) where id = v_post.topic_id;
  end if;
end $$;

create or replace function public.forum_edit_post(p_token text, p_post_id bigint, p_body text, p_title text default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts; v_locked boolean;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null then raise exception 'Сообщение не найдено'; end if;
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

-- Значки: owner для главного админа
create or replace function public.forum_staff() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('username', username, 'role', case when is_owner(username) then 'owner' else role end)), '[]'::json)
  from wiki_accounts where role in ('admin', 'editor');
$$;

create or replace function public.users_list() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(u order by u.posts desc, u.created_at), '[]'::json) from (
    select a.username, case when is_owner(a.username) then 'owner' else a.role end as role, a.created_at,
      (select count(*) from forum_posts p where p.author = a.username) as posts
    from wiki_accounts a
    order by a.created_at desc limit 1000
  ) u;
$$;

create or replace function public.user_profile(p_username text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'username', a.username,
    'role', case when is_owner(a.username) then 'owner' else a.role end,
    'created_at', a.created_at,
    'topics', (select count(*) from forum_topics t where t.author = a.username),
    'posts', (select count(*) from forum_posts p where p.author = a.username),
    'recent', coalesce((
      select json_agg(x order by x.created_at desc) from (
        select p.id, p.topic_id, t.title as topic_title, left(p.body, 400) as body, p.created_at,
               p.id = (select min(p2.id) from forum_posts p2 where p2.topic_id = p.topic_id) as is_first
        from forum_posts p join forum_topics t on t.id = p.topic_id
        where p.author = a.username
        order by p.created_at desc limit 100
      ) x), '[]'::json)
  )
  from wiki_accounts a where lower(a.username) = lower(p_username);
$$;

grant execute on function public.site_owner(), public.is_owner(text) to anon, authenticated;
notify pgrst, 'reload schema';
select 'ok' as result;
