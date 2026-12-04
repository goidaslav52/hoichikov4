-- v10: изменение карточек медиа на главной
create or replace function public.media_update(p_token text, p_id bigint, p_kind text, p_title text, p_body text, p_media_url text, p_link_url text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') <> 'admin' then raise exception 'Только для администратора'; end if;
  if p_kind not in ('card', 'photo', 'video') then raise exception 'Неверный тип'; end if;
  if coalesce(p_media_url, '') <> '' and p_media_url !~ '^https://' then raise exception 'Ссылка на медиа должна начинаться с https://'; end if;
  if coalesce(p_link_url, '') <> '' and p_link_url !~ '^https?://' and p_link_url !~ '^/' then raise exception 'Ссылка кнопки должна начинаться с https:// или /'; end if;
  if p_kind <> 'card' and coalesce(p_media_url, '') = '' then raise exception 'Для фото и видео нужна ссылка на файл'; end if;
  update site_media set kind = p_kind, title = left(coalesce(p_title, ''), 200), body = left(coalesce(p_body, ''), 2000),
    media_url = coalesce(p_media_url, ''), link_url = coalesce(p_link_url, '')
  where id = p_id;
  if not found then raise exception 'Запись не найдена'; end if;
  perform log_admin(v_user, 'media_update', p_id::text, left(coalesce(p_title, ''), 100));
end $$;
revoke execute on function public.media_update(text, bigint, text, text, text, text, text) from public;
grant execute on function public.media_update(text, bigint, text, text, text, text, text) to anon, authenticated;
