-- v4: профили участников, список участников, удаление аккаунта админом

-- Публичный профиль: данные аккаунта и последние 100 сообщений
create or replace function public.user_profile(p_username text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'username', a.username,
    'role', a.role,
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

-- Список участников (без паролей и сессий)
create or replace function public.users_list() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(u order by u.posts desc, u.created_at), '[]'::json) from (
    select a.username, a.role, a.created_at,
      (select count(*) from forum_posts p where p.author = a.username) as posts
    from wiki_accounts a
    order by a.created_at desc limit 1000
  ) u;
$$;

-- Удаление аккаунта вместе со всеми его темами и сообщениями.
-- Свой аккаунт и аккаунт другого админа удалить нельзя (сначала снимите роль).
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
  if v_role = 'admin' then raise exception 'Сначала снимите с него роль администратора'; end if;
  delete from forum_topics where author = v_target;
  delete from forum_posts where author = v_target;
  update forum_topics t set
    posts_count  = greatest((select count(*) from forum_posts p where p.topic_id = t.id), 1),
    last_post_at = coalesce((select max(p.created_at) from forum_posts p where p.topic_id = t.id), t.created_at);
  delete from wiki_sessions where username = v_target;
  delete from wiki_accounts where username = v_target;
end $$;

grant execute on function public.user_profile(text), public.users_list(), public.admin_delete_user(text, text)
to anon, authenticated;

notify pgrst, 'reload schema';
select 'ok' as result;
