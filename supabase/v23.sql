-- v23: закреплённые статьи вики (как на форуме). Закреплять может только главный администратор.
-- Статья остаётся в своих разделах, но показывается сверху: на заглавной и в каждом своём разделе.

alter table public.wiki_articles add column if not exists pinned_at timestamptz;
alter table public.wiki_articles add column if not exists pinned_by text;
create index if not exists wiki_articles_pinned_idx on public.wiki_articles(pinned_at) where pinned_at is not null;

create or replace function public.wiki_pin(p_token text, p_id text, p_on boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if not is_owner(v_user) then raise exception 'Закреплять статьи может только главный администратор'; end if;
  update wiki_articles
     set pinned_at = case when p_on then coalesce(pinned_at, now()) end,
         pinned_by = case when p_on then coalesce(pinned_by, v_user) end
   where id = p_id;
  if not found then raise exception 'Статья не найдена'; end if;
  perform log_admin(v_user, 'wiki_pin', p_id, case when p_on then 'закреплена' else 'откреплена' end);
end $$;

insert into public.schema_migrations(version) values ('v23') on conflict do nothing;
