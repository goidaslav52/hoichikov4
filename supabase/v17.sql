-- v17: картинки капчи «найди птх» (/captcha/). Смотрят все, загружает/удаляет только главный администратор.
-- Картинки хранятся как data:image/...;base64 (сжимаются в браузере до ~300px). Идемпотентно.
create table if not exists public.captcha_images (
  id bigserial primary key,
  is_pth boolean not null default false,
  data text not null,
  created_by text,
  created_at timestamptz not null default now()
);
alter table public.captcha_images enable row level security;
revoke all on public.captcha_images from anon, authenticated;

create or replace function public.captcha_list()
returns table(id bigint, is_pth boolean, data text) language sql stable security definer set search_path = public as $$
  select id, is_pth, data from captcha_images order by id;
$$;

create or replace function public.captcha_add(p_token text, p_is_pth boolean, p_data text)
returns bigint language plpgsql security definer set search_path = public as $$
declare v_user text; v_id bigint;
begin
  select username into v_user from session_user_role(p_token);
  if not is_owner(v_user) then raise exception 'Только для главного администратора'; end if;
  if p_data !~ '^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$' then raise exception 'Неверный формат картинки'; end if;
  if length(p_data) > 400000 then raise exception 'Картинка слишком большая'; end if;
  if (select count(*) from captcha_images) >= 60 then raise exception 'Не больше 60 картинок'; end if;
  insert into captcha_images(is_pth, data, created_by) values (coalesce(p_is_pth, false), p_data, v_user) returning id into v_id;
  perform log_admin(v_user, 'captcha_add', v_id::text, case when p_is_pth then 'птх' else 'другая' end);
  return v_id;
end $$;

create or replace function public.captcha_delete(p_token text, p_id bigint)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if not is_owner(v_user) then raise exception 'Только для главного администратора'; end if;
  delete from captcha_images where id = p_id;
  if not found then raise exception 'Картинка не найдена'; end if;
  perform log_admin(v_user, 'captcha_delete', p_id::text, '');
end $$;

revoke all on function public.captcha_list(), public.captcha_add(text, boolean, text), public.captcha_delete(text, bigint) from public;
grant execute on function public.captcha_list(), public.captcha_add(text, boolean, text), public.captcha_delete(text, bigint) to anon, authenticated;
