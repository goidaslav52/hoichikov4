-- v7: админы голосуют без ограничений; админ может разрешить голосовать новому аккаунту раньше суток

alter table public.wiki_accounts add column if not exists vote_ok boolean not null default false;

create or replace function public.forum_vote(p_token text, p_post_id bigint, p_value int) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_created timestamptz; v_ok boolean; v_post forum_posts; v_score int;
begin
  select a.username, a.role, a.created_at, a.vote_ok into v_user, v_role, v_created, v_ok
  from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  if v_user is null then raise exception 'Войдите, чтобы голосовать'; end if;
  if v_role = 'banned' then raise exception 'Аккаунт заблокирован'; end if;
  if v_role <> 'admin' and not v_ok and v_created > now() - interval '1 day' then
    raise exception 'Голосовать можно через сутки после регистрации';
  end if;
  if p_value is null or p_value not in (-1, 0, 1) then raise exception 'Неверный голос'; end if;
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or v_post.deleted then raise exception 'Сообщение не найдено'; end if;
  if v_post.author = v_user then raise exception 'За своё сообщение голосовать нельзя'; end if;
  if v_role <> 'admin' and (select count(*) from forum_votes where username = v_user and created_at > now() - interval '1 minute') >= 60 then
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

create or replace function public.admin_set_vote_ok(p_token text, p_username text, p_allow boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  update wiki_accounts set vote_ok = coalesce(p_allow, false) where lower(username) = lower(p_username);
  if not found then raise exception 'Пользователь не найден'; end if;
end $$;

create or replace function public.admin_list_users(p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(session_role(p_token), '') <> 'admin' then raise exception 'Только для администратора'; end if;
  return coalesce((
    select json_agg(u order by u.is_owner desc, u.created_at desc) from (
      select a.username, a.role, a.created_at, is_owner(a.username) as is_owner, a.vote_ok,
        (a.role = 'admin' or a.vote_ok or a.created_at <= now() - interval '1 day') as can_vote,
        (select count(*) from forum_posts p where p.author = a.username and not p.deleted) as posts,
        (select count(*) from wiki_sessions s where s.username = a.username and s.expires_at > now()) as sessions
      from wiki_accounts a
    ) u), '[]'::json);
end $$;

grant execute on function public.admin_set_vote_ok(text, text, boolean) to anon, authenticated;
notify pgrst, 'reload schema';
select 'ok' as result;
