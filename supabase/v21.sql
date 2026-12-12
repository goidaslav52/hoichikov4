-- v21: номер раздела в списке может быть дробным (1.5) и отрицательным.
-- wiki_sections.sort: int → numeric; wiki_section_save принимает numeric.

alter table public.wiki_sections alter column sort type numeric using sort::numeric;
alter table public.wiki_sections alter column sort set default 0;

drop function if exists public.wiki_section_save(text, text, text, text, text, int, boolean);

create or replace function public.wiki_section_save(p_token text, p_id text, p_parent text, p_title text, p_description text,
  p_sort numeric, p_create boolean) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_id text; v_parent text := nullif(trim(coalesce(p_parent, '')), ''); o wiki_sections;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 100 then raise exception 'Название раздела: от 1 до 100 символов'; end if;
  if length(coalesce(p_description, '')) > 3000 then raise exception 'Описание раздела слишком длинное'; end if;
  if p_sort is not null and abs(p_sort) >= 1000000000 then raise exception 'Слишком большое число в «Месте в списке»'; end if;
  if v_parent is not null and not exists (select 1 from wiki_sections where id = v_parent) then raise exception 'Раздел-родитель не найден'; end if;

  if p_create then
    v_id := coalesce(nullif(trim(coalesce(p_id, '')), ''), nullif(wiki_slug(p_title), ''), 'razdel');
    if v_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'Адрес раздела: латиница в нижнем регистре, цифры, _ и -'; end if;
    if exists (select 1 from wiki_sections where id = v_id) then raise exception 'Раздел с адресом «%» уже есть — укажите другой адрес', v_id; end if;
    if not wiki_can_manage(wiki_level_sections(v_user, v_role, case when v_parent is null then '{}'::text[] else array[v_parent] end)) then
      raise exception 'Нет прав создавать разделы здесь';
    end if;
    if (select count(*) from wiki_sections) >= 2000 then raise exception 'Слишком много разделов'; end if;
    insert into wiki_sections(id, parent_id, title, description, sort, created_by)
    values (v_id, v_parent, trim(p_title), coalesce(p_description, ''), coalesce(round(p_sort, 4), 0), v_user);
    perform log_admin(v_user, 'wiki_section_add', v_id, trim(p_title));
  else
    select * into o from wiki_sections where id = p_id;
    if o.id is null then raise exception 'Раздел не найден'; end if;
    v_id := o.id;
    if not wiki_can_manage(wiki_level_sections(v_user, v_role, array[o.id])) then raise exception 'Нет прав менять этот раздел'; end if;
    if v_parent is distinct from o.parent_id then
      if v_parent is not null and v_parent in (select id from wiki_section_subtree(o.id)) then
        raise exception 'Нельзя перенести раздел внутрь самого себя';
      end if;
      if not wiki_can_manage(wiki_level_sections(v_user, v_role, case when v_parent is null then '{}'::text[] else array[v_parent] end))
         or not wiki_can_manage(wiki_level_sections(v_user, v_role, case when o.parent_id is null then '{}'::text[] else array[o.parent_id] end)) then
        raise exception 'Нет прав переносить раздел сюда';
      end if;
    end if;
    update wiki_sections set parent_id = v_parent, title = trim(p_title), description = coalesce(p_description, ''),
      sort = coalesce(round(p_sort, 4), sort) where id = o.id;
    if o.title is distinct from trim(p_title) then
      update wiki_articles set category = trim(p_title) where sections[1] = o.id;
    end if;
    perform log_admin(v_user, 'wiki_section_edit', o.id, trim(p_title));
  end if;
  return v_id;
end $$;

grant execute on function public.wiki_section_save(text, text, text, text, text, numeric, boolean) to anon, authenticated;
notify pgrst, 'reload schema';

insert into public.schema_migrations(version) values ('v21') on conflict do nothing;
