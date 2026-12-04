-- v8: править можно только свои сообщения; у удалённых видно, кто удалил; плашку удалённого можно убрать

alter table public.forum_posts add column if not exists deleted_by text;  -- author | admin
update public.forum_posts set deleted_by = 'author' where deleted and deleted_by is null;

create or replace function public.forum_edit_post(p_token text, p_post_id bigint, p_body text, p_title text default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts; v_locked boolean;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or v_post.deleted then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or v_role = 'banned' then raise exception 'Нет прав'; end if;
  if v_user <> v_post.author then raise exception 'Можно изменять только свои сообщения'; end if;
  select locked into v_locked from forum_topics where id = v_post.topic_id;
  if v_locked and v_role <> 'admin' then raise exception 'Тема закрыта'; end if;
  if length(trim(coalesce(p_body, ''))) < 1 then raise exception 'Сообщение не может быть пустым'; end if;
  update forum_posts set body = left(trim(p_body), 5000), edited_at = now() where id = p_post_id;
  if p_title is not null and v_post.id = (select min(id) from forum_posts where topic_id = v_post.topic_id) then
    if length(trim(p_title)) < 3 then raise exception 'Название темы слишком короткое'; end if;
    update forum_topics set title = left(trim(p_title), 150) where id = v_post.topic_id;
  end if;
end $$;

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
    update forum_posts set deleted = true, body = '', score = 0,
      deleted_by = case when v_user = v_post.author then 'author' else 'admin' end
    where id = p_post_id;
    delete from forum_votes where post_id = p_post_id;
  else
    delete from forum_posts where id = p_post_id;
  end if;
  perform forum_cleanup();
end $$;

-- Убрать плашку удалённого сообщения: ответы на него поднимаются на уровень выше
create or replace function public.forum_remove_placeholder(p_token text, p_post_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_post forum_posts; v_root bigint;
begin
  select a.username, a.role into v_user, v_role from wiki_sessions s join wiki_accounts a on a.username = s.username
  where s.token = p_token and s.expires_at > now();
  select * into v_post from forum_posts where id = p_post_id;
  if v_post.id is null or not v_post.deleted then raise exception 'Плашка не найдена'; end if;
  -- Админ — любую; автор — только если удалил сам
  if v_user is null or v_role = 'banned' or (v_role <> 'admin' and (v_user <> v_post.author or v_post.deleted_by is distinct from 'author')) then
    raise exception 'Нет прав';
  end if;
  select min(id) into v_root from forum_posts where topic_id = v_post.topic_id;
  update forum_posts set parent_id = coalesce(v_post.parent_id, v_root) where parent_id = p_post_id;
  delete from forum_posts where id = p_post_id;
  perform forum_cleanup();
end $$;

create or replace function public.forum_purge_author(p_username text) returns int
language plpgsql security definer set search_path = public as $$
declare v_t int; v_p int; v_ids bigint[];
begin
  delete from forum_topics where author = p_username;
  get diagnostics v_t = row_count;
  select array_agg(distinct post_id) into v_ids from forum_votes where username = p_username;
  delete from forum_votes where username = p_username;
  update forum_posts set deleted = true, body = '', score = 0, deleted_by = 'admin' where author = p_username and not deleted;
  get diagnostics v_p = row_count;
  delete from forum_votes v using forum_posts p where p.id = v.post_id and p.author = p_username;
  if v_ids is not null then
    update forum_posts p set score = coalesce((select sum(value) from forum_votes v where v.post_id = p.id), 0) where p.id = any(v_ids);
  end if;
  perform forum_cleanup();
  return v_t + v_p;
end $$;
revoke execute on function public.forum_purge_author(text) from public, anon, authenticated;

grant execute on function public.forum_remove_placeholder(text, bigint) to anon, authenticated;
notify pgrst, 'reload schema';
select 'ok' as result;
