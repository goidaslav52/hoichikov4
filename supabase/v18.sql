-- v18: файлы, картинки и GIF в чатах. Файл хранится в base64 рядом с сообщением (как голосовые, v13), до 4 МБ.
-- Текст сообщения — «🖼 Картинка» / «📎 имя файла»: его видно в списке чатов и в уведомлениях. Идемпотентно.
create table if not exists public.chat_files (
  message_id bigint primary key references public.chat_messages(id) on delete cascade,
  name text not null,
  mime text not null,
  size int not null,
  data text not null
);
alter table public.chat_files enable row level security;
revoke all on public.chat_files from anon, authenticated;

-- Сообщение с файлом нельзя изменить; при удалении сообщения файл стирается
create or replace function public.chat_file_guard() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from chat_files where message_id = new.id) then
    if new.deleted then delete from chat_files where message_id = new.id;
    elsif new.body is distinct from old.body then raise exception 'Сообщение с файлом нельзя изменить';
    end if;
  end if;
  return new;
end $$;
drop trigger if exists chat_file_guard on public.chat_messages;
create trigger chat_file_guard before update on public.chat_messages for each row execute function public.chat_file_guard();

create or replace function public.chat_send_file(p_token text, p_chat_id bigint, p_data text, p_mime text, p_name text, p_reply_to bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_id bigint; v_mime text := lower(split_part(coalesce(p_mime, ''), ';', 1));
  v_name text := left(regexp_replace(coalesce(nullif(trim(p_name), ''), 'file'), '[\x00-\x1f/\\]', '_', 'g'), 120);
  v_img boolean;
begin
  perform chat_user(p_token);
  if length(coalesce(p_data, '')) = 0 then raise exception 'Пустой файл'; end if;
  if length(p_data) > 5600000 then raise exception 'Файл больше 4 МБ'; end if;
  if p_data !~ '^[A-Za-z0-9+/=]+$' then raise exception 'Повреждённый файл'; end if;
  if v_mime !~ '^[a-z0-9.+-]+/[a-z0-9.+-]+$' then v_mime := 'application/octet-stream'; end if;
  v_img := v_mime in ('image/png', 'image/jpeg', 'image/gif', 'image/webp');
  v_id := chat_send(p_token, p_chat_id, case when v_mime = 'image/gif' then '🖼 GIF' when v_img then '🖼 Картинка' else '📎 ' || v_name end, p_reply_to);
  insert into chat_files(message_id, name, mime, size, data) values (v_id, v_name, v_mime, (length(p_data) * 3 / 4), p_data);
  return v_id;
end $$;

create or replace function public.chat_file_meta(p_token text, p_chat_id bigint, p_ids bigint[]) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token);
begin
  if chat_my_role(p_chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  return coalesce((select json_agg(json_build_object('id', f.message_id, 'name', f.name, 'mime', f.mime, 'size', f.size))
    from chat_files f join chat_messages m on m.id = f.message_id
    where m.chat_id = p_chat_id and f.message_id = any(p_ids)), '[]'::json);
end $$;

create or replace function public.chat_file_get(p_token text, p_message_id bigint) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text := chat_user(p_token); r record;
begin
  select f.mime, f.name, f.data, m.chat_id into r from chat_files f join chat_messages m on m.id = f.message_id where f.message_id = p_message_id;
  if r.chat_id is null then return null; end if;
  if chat_my_role(r.chat_id, v_user) is null then raise exception 'Нет доступа к чату'; end if;
  return json_build_object('mime', r.mime, 'name', r.name, 'data', r.data);
end $$;

grant execute on function
  public.chat_send_file(text, bigint, text, text, text, bigint), public.chat_file_meta(text, bigint, bigint[]), public.chat_file_get(text, bigint)
to anon, authenticated;
