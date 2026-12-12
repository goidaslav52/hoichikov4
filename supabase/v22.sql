-- v22: медиа-разделы вики и предложения разделов
--   * раздел бывает двух видов: статьи (как раньше) или медиа — в нём видео вместо статей (wiki_media);
--   * раздел «Дороги» (медиа) с подразделами по странам;
--   * предложить можно раздел или подраздел и ещё до проверки написать в нём подразделы, статьи и видео;
--     проверяющий принимает каждое предложение отдельно (например, раздел — да, статью в нём — нет);
--   * правку статьи можно принять частично: выбранные части собирает страница и присылает итог.

-- ===================== Медиа =====================
alter table public.wiki_sections add column if not exists kind text not null default 'articles';
alter table public.wiki_sections drop constraint if exists wiki_sections_kind_check;
alter table public.wiki_sections add constraint wiki_sections_kind_check check (kind in ('articles', 'media'));

create table if not exists public.wiki_media (
  id bigint generated always as identity primary key,
  section_id text not null references public.wiki_sections(id) on update cascade on delete cascade,
  title text not null,
  url text not null,
  description text not null default '',
  sort numeric not null default 0,
  created_by text,
  created_at timestamptz not null default now()
);
create index if not exists wiki_media_section_idx on public.wiki_media(section_id, sort);
alter table public.wiki_media enable row level security;
revoke all on public.wiki_media from anon, authenticated;
grant select on public.wiki_media to anon, authenticated;
drop policy if exists wiki_media_read on public.wiki_media;
create policy wiki_media_read on public.wiki_media for select using (true);

-- Ссылка на видео: https, не длиннее 1000 символов
create or replace function public.wiki_media_url_ok(p text) returns boolean
language sql immutable as $$ select coalesce(p, '') ~* '^https://[^\s<>"]+$' and length(p) <= 1000 $$;
revoke execute on function public.wiki_media_url_ok(text) from public, anon, authenticated;

create or replace function public.wiki_media_save(p_token text, p_id bigint, p_section text, p_title text, p_url text,
  p_description text, p_sort numeric default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; o wiki_media; v_id bigint;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 200 then raise exception 'Название: от 1 до 200 символов'; end if;
  if not wiki_media_url_ok(trim(p_url)) then raise exception 'Нужна ссылка на видео, начинающаяся с https://'; end if;
  if length(coalesce(p_description, '')) > 3000 then raise exception 'Описание слишком длинное'; end if;
  if p_sort is not null and abs(p_sort) >= 1000000000 then raise exception 'Слишком большое число в «Месте в списке»'; end if;
  if not exists (select 1 from wiki_sections where id = p_section) then raise exception 'Раздел не найден'; end if;
  if not wiki_can(wiki_level_sections(v_user, v_role, array[p_section])) then raise exception 'Нет прав добавлять видео в этот раздел'; end if;
  if p_id is null then
    if (select count(*) from wiki_media) >= 5000 then raise exception 'Слишком много видео'; end if;
    insert into wiki_media(section_id, title, url, description, sort, created_by)
    values (p_section, trim(p_title), trim(p_url), coalesce(p_description, ''),
            coalesce(round(p_sort, 4), (select coalesce(max(sort), 0) + 1 from wiki_media where section_id = p_section)), v_user)
    returning id into v_id;
  else
    select * into o from wiki_media where id = p_id;
    if o.id is null then raise exception 'Видео не найдено'; end if;
    if not wiki_can(wiki_level_sections(v_user, v_role, array[o.section_id])) then raise exception 'Нет прав менять это видео'; end if;
    update wiki_media set section_id = p_section, title = trim(p_title), url = trim(p_url), description = coalesce(p_description, ''),
      sort = coalesce(round(p_sort, 4), sort) where id = p_id;
    v_id := p_id;
  end if;
  return v_id;
end $$;

-- Удалить видео: управляющий разделом или тот, кто добавил (если право править у него осталось)
create or replace function public.wiki_media_delete(p_token text, p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; o wiki_media; v_lvl text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select * into o from wiki_media where id = p_id;
  if o.id is null then raise exception 'Видео не найдено'; end if;
  v_lvl := wiki_level_sections(v_user, v_role, array[o.section_id]);
  if not (wiki_can_manage(v_lvl) or (wiki_can(v_lvl) and o.created_by = v_user)) then raise exception 'Нет прав удалять это видео'; end if;
  delete from wiki_media where id = p_id;
  perform log_admin(v_user, 'wiki_media_delete', o.section_id, o.title);
end $$;

-- Разделы: + вид (статьи / медиа)
drop function if exists public.wiki_section_save(text, text, text, text, text, numeric, boolean);
create or replace function public.wiki_section_save(p_token text, p_id text, p_parent text, p_title text, p_description text,
  p_sort numeric, p_create boolean, p_kind text default null) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_id text; v_parent text := nullif(trim(coalesce(p_parent, '')), ''); o wiki_sections;
  v_kind text := coalesce(nullif(p_kind, ''), (select kind from wiki_sections where id = p_id and not p_create), 'articles');
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 100 then raise exception 'Название раздела: от 1 до 100 символов'; end if;
  if length(coalesce(p_description, '')) > 3000 then raise exception 'Описание раздела слишком длинное'; end if;
  if p_sort is not null and abs(p_sort) >= 1000000000 then raise exception 'Слишком большое число в «Месте в списке»'; end if;
  if v_kind not in ('articles', 'media') then raise exception 'Неизвестный вид раздела'; end if;
  if v_parent is not null and not exists (select 1 from wiki_sections where id = v_parent) then raise exception 'Раздел-родитель не найден'; end if;

  if p_create then
    v_id := coalesce(nullif(trim(coalesce(p_id, '')), ''), nullif(wiki_slug(p_title), ''), 'razdel');
    if v_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'Адрес раздела: латиница в нижнем регистре, цифры, _ и -'; end if;
    if exists (select 1 from wiki_sections where id = v_id) then raise exception 'Раздел с адресом «%» уже есть — укажите другой адрес', v_id; end if;
    if not wiki_can_manage(wiki_level_sections(v_user, v_role, case when v_parent is null then '{}'::text[] else array[v_parent] end)) then
      raise exception 'Нет прав создавать разделы здесь';
    end if;
    if (select count(*) from wiki_sections) >= 2000 then raise exception 'Слишком много разделов'; end if;
    insert into wiki_sections(id, parent_id, title, description, sort, kind, created_by)
    values (v_id, v_parent, trim(p_title), coalesce(p_description, ''), coalesce(round(p_sort, 4), 0), v_kind, v_user);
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
      sort = coalesce(round(p_sort, 4), sort), kind = v_kind where id = o.id;
    if o.title is distinct from trim(p_title) then
      update wiki_articles set category = trim(p_title) where sections[1] = o.id;
    end if;
    perform log_admin(v_user, 'wiki_section_edit', o.id, trim(p_title));
  end if;
  return v_id;
end $$;

-- ===================== Предложения: статьи, разделы, видео =====================
alter table public.wiki_suggestions add column if not exists kind text not null default 'article';
alter table public.wiki_suggestions drop constraint if exists wiki_suggestions_kind_check;
alter table public.wiki_suggestions add constraint wiki_suggestions_kind_check check (kind in ('article', 'section', 'media'));
-- Предложение, внутри которого написано это (раздел-предложение)
alter table public.wiki_suggestions add column if not exists parent_sugg bigint references public.wiki_suggestions(id) on delete cascade;
-- Ближайший существующий раздел над деревом предложений — по нему решаются права проверяющего
alter table public.wiki_suggestions add column if not exists anchor text;
-- Для раздела: раздел выше (существующий или предложенный), вид, описание; для видео: ссылка и описание
alter table public.wiki_suggestions add column if not exists sec_parent text;
alter table public.wiki_suggestions add column if not exists sec_kind text;
alter table public.wiki_suggestions add column if not exists description text;
alter table public.wiki_suggestions add column if not exists url text;
create index if not exists wiki_suggestions_parent_idx on public.wiki_suggestions(parent_sugg);
create index if not exists wiki_suggestions_pending_idx on public.wiki_suggestions(status, created_at) where status = 'pending';
create index if not exists wiki_suggestions_author_idx on public.wiki_suggestions(author, id desc);

-- Права проверяющего: раздел — нужно право управлять местом, куда он встанет; статья и видео — право править
create or replace function public.wiki_can_review(p_user text, p_role text, s wiki_suggestions) returns boolean
language sql stable security definer set search_path = public as $$
  select case
    when s.kind = 'section' then
      wiki_can_manage(wiki_level_sections(p_user, p_role, wiki_clean_sections(array[coalesce(s.sec_parent, ''), coalesce(s.anchor, '')])))
    when s.kind = 'media' then
      wiki_can(wiki_level_sections(p_user, p_role, wiki_clean_sections(array[coalesce(s.sec_parent, ''), coalesce(s.anchor, '')])))
    when exists (select 1 from wiki_articles where id = s.article_id) then wiki_can(wiki_level_article(p_user, p_role, s.article_id))
    else wiki_can(wiki_level_sections(p_user, p_role, wiki_clean_sections(coalesce(s.sections, '{}') || coalesce(s.anchor, ''))))
  end;
$$;
revoke execute on function public.wiki_can_review(text, text, public.wiki_suggestions) from public, anon, authenticated;

-- Проверки, общие для всех предложений: вход, лимит, раздел-предложение автора
create or replace function public.wiki_sugg_parent(p_user text, p_parent bigint) returns wiki_suggestions
language plpgsql stable security definer set search_path = public as $$
declare r wiki_suggestions;
begin
  if p_parent is null then return null; end if;
  select * into r from wiki_suggestions where id = p_parent and kind = 'section' and status = 'pending' and author = p_user;
  if r.id is null then raise exception 'Предложенный раздел не найден или уже рассмотрен'; end if;
  return r;
end $$;
create or replace function public.wiki_sugg_limit(p_user text) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if (select count(*) from wiki_suggestions where author = p_user and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'Не больше 30 предложений в час';
  end if;
end $$;
-- Существующий раздел, по которому решаются права для дерева предложений
create or replace function public.wiki_sugg_anchor(r wiki_suggestions) returns text
language sql stable security definer set search_path = public as $$
  select coalesce((select id from wiki_sections where id = r.article_id), (select id from wiki_sections where id = r.sec_parent), r.anchor);
$$;
revoke execute on function public.wiki_sugg_parent(text, bigint), public.wiki_sugg_limit(text), public.wiki_sugg_anchor(public.wiki_suggestions)
  from public, anon, authenticated;

-- Статья (правка или новая); p_parent_sugg — написать её внутри своего предложенного раздела
drop function if exists public.wiki_suggest(text, text, text, text[], jsonb, text, text);
create or replace function public.wiki_suggest(p_token text, p_id text, p_title text, p_sections text[], p_infobox jsonb, p_content text,
  p_comment text, p_parent_sugg bigint default null) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_secs text[]; v_par wiki_suggestions; v_id bigint;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы предлагать правки'; end if;
  if p_id is null or p_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'Адрес статьи: латиница в нижнем регистре, цифры, _ и -'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(p_title) > 200 then raise exception 'Название статьи: от 1 до 200 символов'; end if;
  if length(coalesce(p_content, '')) > 300000 then raise exception 'Текст слишком длинный'; end if;
  if p_infobox is not null and length(p_infobox::text) > 30000 then raise exception 'Карточка слишком большая'; end if;
  perform wiki_sugg_limit(v_user);
  v_par := wiki_sugg_parent(v_user, p_parent_sugg);
  v_secs := wiki_clean_sections(p_sections);
  if v_par.id is not null then
    if exists (select 1 from wiki_articles where id = p_id) then raise exception 'Статья с адресом «%» уже есть — выберите другой адрес', p_id; end if;
    if coalesce(v_par.sec_kind, 'articles') <> 'articles' then raise exception 'В медиа-разделе вместо статей видео'; end if;
    v_secs := array[v_par.article_id] || v_secs;
  end if;
  insert into wiki_suggestions(article_id, is_new, title, category, sections, infobox, content, comment, author, kind, parent_sugg, anchor)
  values (p_id, not exists (select 1 from wiki_articles where id = p_id), trim(p_title),
          coalesce(case when v_par.id is not null then v_par.title end, (select title from wiki_sections where id = v_secs[1]), 'Общее'), v_secs,
          p_infobox, coalesce(p_content, ''), left(trim(coalesce(p_comment, '')), 500), v_user, 'article', v_par.id,
          case when v_par.id is not null then wiki_sugg_anchor(v_par) end)
  returning id into v_id;
  return v_id;
end $$;

-- Раздел или подраздел: под существующим разделом (p_parent), под своим предложенным (p_parent_sugg) или наверху
create or replace function public.wiki_section_suggest(p_token text, p_id text, p_parent text, p_parent_sugg bigint, p_title text,
  p_description text, p_kind text, p_comment text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_par wiki_suggestions; v_id text; v_parent text := nullif(trim(coalesce(p_parent, '')), ''); v_sid bigint;
  v_kind text := coalesce(nullif(p_kind, ''), 'articles');
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы предлагать разделы'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 100 then raise exception 'Название раздела: от 1 до 100 символов'; end if;
  if length(coalesce(p_description, '')) > 3000 then raise exception 'Описание раздела слишком длинное'; end if;
  if v_kind not in ('articles', 'media') then raise exception 'Неизвестный вид раздела'; end if;
  perform wiki_sugg_limit(v_user);
  v_par := wiki_sugg_parent(v_user, p_parent_sugg);
  if v_par.id is not null then v_parent := v_par.article_id;
  elsif v_parent is not null and not exists (select 1 from wiki_sections where id = v_parent) then raise exception 'Раздел-родитель не найден';
  end if;
  v_id := coalesce(nullif(trim(coalesce(p_id, '')), ''), nullif(wiki_slug(p_title), ''), 'razdel');
  if v_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'Адрес раздела: латиница в нижнем регистре, цифры, _ и -'; end if;
  if exists (select 1 from wiki_sections where id = v_id) then raise exception 'Раздел с адресом «%» уже есть — укажите другой адрес', v_id; end if;
  if exists (select 1 from wiki_suggestions where kind = 'section' and status = 'pending' and article_id = v_id) then
    raise exception 'Раздел с адресом «%» уже предложен — укажите другой адрес', v_id;
  end if;
  insert into wiki_suggestions(article_id, is_new, title, content, comment, author, kind, parent_sugg, anchor, sec_parent, sec_kind, description)
  values (v_id, true, trim(p_title), '', left(trim(coalesce(p_comment, '')), 500), v_user, 'section', v_par.id,
          case when v_par.id is not null then wiki_sugg_anchor(v_par) else v_parent end, v_parent, v_kind, coalesce(p_description, ''))
  returning id into v_sid;
  return v_sid;
end $$;

-- Видео: в существующий раздел или в свой предложенный медиа-раздел
create or replace function public.wiki_media_suggest(p_token text, p_section text, p_parent_sugg bigint, p_title text, p_url text,
  p_description text, p_comment text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_par wiki_suggestions; v_sec text; v_id bigint;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы предлагать видео'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 200 then raise exception 'Название: от 1 до 200 символов'; end if;
  if not wiki_media_url_ok(trim(p_url)) then raise exception 'Нужна ссылка на видео, начинающаяся с https://'; end if;
  if length(coalesce(p_description, '')) > 3000 then raise exception 'Описание слишком длинное'; end if;
  perform wiki_sugg_limit(v_user);
  v_par := wiki_sugg_parent(v_user, p_parent_sugg);
  if v_par.id is not null then
    if coalesce(v_par.sec_kind, 'articles') <> 'media' then raise exception 'Видео можно добавить только в медиа-раздел'; end if;
    v_sec := v_par.article_id;
  else
    v_sec := p_section;
    if not exists (select 1 from wiki_sections where id = v_sec) then raise exception 'Раздел не найден'; end if;
  end if;
  insert into wiki_suggestions(article_id, is_new, title, content, comment, author, kind, parent_sugg, anchor, sec_parent, url, description)
  values ('', true, trim(p_title), '', left(trim(coalesce(p_comment, '')), 500), v_user, 'media', v_par.id,
          case when v_par.id is not null then wiki_sugg_anchor(v_par) else v_sec end, v_sec, trim(p_url), coalesce(p_description, ''))
  returning id into v_id;
  return v_id;
end $$;

-- Отклонить / отозвать вместе со всем, что написано внутри
create or replace function public.wiki_sugg_close_tree(p_id bigint, p_status text, p_by text) returns int
language sql security definer set search_path = public as $$
  with recursive t(id) as (
    select p_id union all select s.id from wiki_suggestions s join t on s.parent_sugg = t.id where s.status = 'pending'
  ), u as (
    update wiki_suggestions set status = p_status, reviewed_by = p_by, reviewed_at = now()
    where id in (select id from t) and status = 'pending' returning 1
  ) select count(*)::int from u;
$$;
revoke execute on function public.wiki_sugg_close_tree(bigint, text, text) from public, anon, authenticated;

create or replace function public.wiki_suggestion_withdraw(p_token text, p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null or not exists (select 1 from wiki_suggestions where id = p_id and author = v_user and status = 'pending') then
    raise exception 'Предложение не найдено или уже рассмотрено';
  end if;
  perform wiki_sugg_close_tree(p_id, 'withdrawn', v_user);
end $$;

-- Рассмотреть предложение. Для статьи можно принять часть: p_title/p_sections/p_infobox/p_content — итог,
-- собранный проверяющим из выбранных частей (передаётся, только если что-то не принято).
drop function if exists public.wiki_suggestion_review(text, bigint, boolean);
create or replace function public.wiki_suggestion_review(p_token text, p_id bigint, p_approve boolean,
  p_title text default null, p_sections text[] default null, p_infobox jsonb default null, p_content text default null,
  p_partial boolean default false) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; s wiki_suggestions; v_secs text[]; v_old text[]; v_new text[]; v_title text; v_ib jsonb; v_content text;
  v_partial boolean := coalesce(p_partial, false); v_n int; v_what text; v_link text; v_pending text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select * into s from wiki_suggestions where id = p_id and status = 'pending';
  if s.id is null then raise exception 'Предложение не найдено или уже рассмотрено'; end if;
  if v_user is null or not wiki_can_review(v_user, v_role, s) then raise exception 'Нет прав рассматривать это предложение'; end if;
  v_what := case s.kind when 'section' then 'Ваш раздел «' when 'media' then 'Ваше видео «' else 'Ваша правка статьи «' end || s.title || '»';

  if not p_approve then
    v_n := wiki_sugg_close_tree(s.id, 'rejected', v_user);
    perform add_notification(s.author, 'suggestion', v_user,
      v_what || case s.kind when 'article' then ' отклонена' when 'section' then ' отклонён' else ' отклонено' end
        || case when v_n > 1 then ' (вместе с тем, что внутри: ' || (v_n - 1) || ')' else '' end,
      '/wiki/?p=mysuggestions');
    perform log_admin(v_user, 'wiki_reject', coalesce(nullif(s.article_id, ''), s.sec_parent), 'от ' || s.author || ': ' || s.title);
    return null;
  end if;

  if s.kind = 'section' then
    if s.sec_parent is not null and not exists (select 1 from wiki_sections where id = s.sec_parent) then
      v_pending := (select title from wiki_suggestions where kind = 'section' and status = 'pending' and article_id = s.sec_parent limit 1);
      raise exception '%', case when v_pending is not null then 'Сначала примите раздел выше — «' || v_pending || '»' else 'Раздел выше удалён' end;
    end if;
    if exists (select 1 from wiki_sections where id = s.article_id) then raise exception 'Раздел с адресом «%» уже есть', s.article_id; end if;
    insert into wiki_sections(id, parent_id, title, description, sort, kind, created_by)
    values (s.article_id, s.sec_parent, s.title, coalesce(s.description, ''),
            (select coalesce(max(sort), 0) + 1 from wiki_sections where parent_id is not distinct from s.sec_parent),
            coalesce(s.sec_kind, 'articles'), s.author);
    v_link := '/wiki/?s=' || s.article_id;
  elsif s.kind = 'media' then
    if not exists (select 1 from wiki_sections where id = s.sec_parent) then
      v_pending := (select title from wiki_suggestions where kind = 'section' and status = 'pending' and article_id = s.sec_parent limit 1);
      raise exception '%', case when v_pending is not null then 'Сначала примите раздел «' || v_pending || '»' else 'Раздел удалён' end;
    end if;
    insert into wiki_media(section_id, title, url, description, sort, created_by)
    values (s.sec_parent, s.title, s.url, coalesce(s.description, ''),
            (select coalesce(max(sort), 0) + 1 from wiki_media where section_id = s.sec_parent), s.author);
    v_link := '/wiki/?s=' || s.sec_parent;
  else
    v_title := s.title; v_secs := s.sections; v_ib := s.infobox; v_content := s.content;
    if v_partial then
      if length(trim(coalesce(p_title, ''))) < 1 or length(p_title) > 200 then raise exception 'Название статьи: от 1 до 200 символов'; end if;
      if length(coalesce(p_content, '')) > 300000 then raise exception 'Статья слишком длинная'; end if;
      if p_infobox is not null and length(p_infobox::text) > 30000 then raise exception 'Карточка слишком большая'; end if;
      v_title := trim(p_title); v_secs := p_sections; v_ib := p_infobox; v_content := coalesce(p_content, '');
    end if;
    select sections into v_old from wiki_articles where id = s.article_id;
    v_secs := wiki_clean_sections(coalesce(v_secs, v_old));
    if v_old is null and cardinality(v_secs) = 0 and cardinality(coalesce(s.sections, '{}')) > 0 then
      v_pending := (select string_agg('«' || title || '»', ', ') from wiki_suggestions
                    where kind = 'section' and status = 'pending' and article_id = any(s.sections));
      raise exception '%', case when v_pending is not null then 'Сначала примите раздел ' || v_pending else 'Разделы статьи удалены — выберите другой' end;
    end if;
    -- Раздел, которого нет в предложении, проверяющий может добавить, только если сам вправе писать туда
    v_new := array(select unnest(v_secs) except select unnest(coalesce(v_old, '{}')) except select unnest(coalesce(s.sections, '{}')));
    if cardinality(v_new) > 0 and not wiki_can(wiki_level_sections(v_user, v_role, v_new)) then
      raise exception 'Нет прав добавлять статьи в выбранный раздел';
    end if;
    perform set_config('app.wiki_action', 'suggestion', true);
    perform set_config('app.wiki_summary', left('предложение ' || s.author || case when v_partial then ' (принято частично, ' || v_user || ')' else '' end
      || coalesce(': ' || nullif(s.comment, ''), ''), 300), true);
    insert into wiki_articles (id, title, category, sections, infobox, content, updated_at, updated_by)
    values (s.article_id, v_title, coalesce((select title from wiki_sections where id = v_secs[1]), 'Общее'), v_secs,
            v_ib, v_content, now(), s.author)
    on conflict (id) do update set title = excluded.title, category = excluded.category, sections = excluded.sections,
      infobox = excluded.infobox, content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
    perform set_config('app.wiki_action', '', true);
    perform set_config('app.wiki_summary', '', true);
    v_link := '/wiki/?a=' || s.article_id;
  end if;

  update wiki_suggestions set status = case when v_partial then 'partial' else 'approved' end, reviewed_by = v_user, reviewed_at = now()
  where id = s.id;
  perform add_notification(s.author, 'suggestion', v_user,
    v_what || case when v_partial then ' принята частично' when s.kind = 'article' then ' принята' when s.kind = 'section' then ' принят' else ' принято' end, v_link);
  perform log_admin(v_user, case when v_partial then 'wiki_approve_part' else 'wiki_approve' end,
    coalesce(nullif(s.article_id, ''), s.sec_parent), 'от ' || s.author || case when s.kind <> 'article' then ': ' || s.title else '' end);
  return v_link;
end $$;

-- Списки: всё, что пользователь вправе рассмотреть, и свои предложения
create or replace function public.wiki_sugg_json(s wiki_suggestions) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object('id', s.id, 'kind', s.kind, 'article_id', s.article_id, 'is_new', s.is_new, 'title', s.title,
    'category', s.category, 'sections', s.sections, 'infobox', s.infobox, 'content', s.content, 'comment', s.comment,
    'author', s.author, 'created_at', s.created_at, 'status', s.status, 'reviewed_by', s.reviewed_by, 'reviewed_at', s.reviewed_at,
    'parent_sugg', s.parent_sugg, 'sec_parent', s.sec_parent, 'sec_kind', s.sec_kind, 'description', s.description, 'url', s.url);
$$;
revoke execute on function public.wiki_sugg_json(public.wiki_suggestions) from public, anon, authenticated;

create or replace function public.wiki_suggestions_list(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  return coalesce((select json_agg(wiki_sugg_json(s) order by s.created_at, s.id) from wiki_suggestions s
    where s.id in (select q.id from wiki_suggestions q where q.status = 'pending' and wiki_can_review(v_user, v_role, q)
                   order by q.created_at, q.id limit 300)), '[]'::json);
end $$;

create or replace function public.wiki_my_suggestions(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  return coalesce((select json_agg(wiki_sugg_json(s) order by s.created_at, s.id) from wiki_suggestions s
    where s.id in (select q.id from wiki_suggestions q where q.author = v_user
                     and (q.status = 'pending' or q.reviewed_at > now() - interval '30 days' or q.created_at > now() - interval '30 days')
                   order by q.id desc limit 300)), '[]'::json);
end $$;

grant execute on function public.wiki_media_save(text, bigint, text, text, text, text, numeric),
  public.wiki_media_delete(text, bigint),
  public.wiki_section_save(text, text, text, text, text, numeric, boolean, text),
  public.wiki_suggest(text, text, text, text[], jsonb, text, text, bigint),
  public.wiki_section_suggest(text, text, text, bigint, text, text, text, text),
  public.wiki_media_suggest(text, text, bigint, text, text, text, text),
  public.wiki_suggestion_withdraw(text, bigint),
  public.wiki_suggestion_review(text, bigint, boolean, text, text[], jsonb, text, boolean),
  public.wiki_suggestions_list(text), public.wiki_my_suggestions(text)
  to anon, authenticated;

-- ===================== Раздел «Дороги» =====================
insert into public.wiki_sections(id, parent_id, title, description, sort, kind, created_by) values
  ('dorogi', null, 'Дороги', 'Все выпуски передачи «Дороги» по странам.', 10, 'media', 'Goidaslav52')
on conflict (id) do nothing;
insert into public.wiki_sections(id, parent_id, title, description, sort, kind, created_by)
select v.id, 'dorogi', v.title, '', v.sort, 'media', 'Goidaslav52'
from (values ('dorogi_danorisiya', 'Данорисия', 1), ('dorogi_kirlandiya', 'Кирландия', 2), ('dorogi_vineziya', 'Винезия', 3),
             ('dorogi_kimoniya', 'Кимония', 4), ('dorogi_chelsvik', 'Челсвик', 5)) v(id, title, sort)
where exists (select 1 from public.wiki_sections where id = 'dorogi')
on conflict (id) do nothing;

notify pgrst, 'reload schema';
insert into public.schema_migrations(version) values ('v22') on conflict do nothing;
