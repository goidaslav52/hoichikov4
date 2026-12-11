-- v20: вики как Википедия
--   * разделы и подразделы любой глубины (wiki_sections), статья может быть в нескольких разделах;
--   * права: по умолчанию правят только администраторы и редакторы; остальным право выдаётся
--     на всю вики, на раздел (со всеми подразделами) или на одну статью; есть запрет и защита статьи;
--   * шаблоны карточек (Государство, Город, Персона, Партия, Событие) — правятся на сайте;
--   * обсуждения статей и участников, личные страницы участников, свежие правки;
--   * описание правки в истории.
-- Старые категории превращаются в разделы автоматически. Статьи и история сохраняются.

-- ===================== Таблицы =====================
create table if not exists public.wiki_sections (
  id text primary key check (id ~ '^[a-z0-9_-]{1,80}$'),
  parent_id text references public.wiki_sections(id) on update cascade on delete restrict,
  title text not null,
  description text not null default '',
  sort int not null default 0,
  created_by text,
  created_at timestamptz not null default now()
);
create index if not exists wiki_sections_parent_idx on public.wiki_sections(parent_id);

alter table public.wiki_articles add column if not exists sections text[] not null default '{}';
alter table public.wiki_articles add column if not exists protected boolean not null default false;
alter table public.wiki_revisions add column if not exists sections text[];
alter table public.wiki_revisions add column if not exists summary text;
alter table public.wiki_suggestions add column if not exists sections text[];
create index if not exists wiki_revisions_editor_idx on public.wiki_revisions(edited_by, id desc);

create table if not exists public.wiki_perms (
  id bigint generated always as identity primary key,
  scope text not null check (scope in ('wiki', 'section', 'article')),
  target text not null default '',
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  level text not null check (level in ('edit', 'manage', 'deny')),
  granted_by text,
  created_at timestamptz not null default now(),
  unique (scope, target, username)
);
create index if not exists wiki_perms_user_idx on public.wiki_perms(username);

create table if not exists public.wiki_templates (
  id text primary key check (id ~ '^[a-z0-9_-]{1,40}$'),
  title text not null,
  color text not null default '#2557c9' check (color ~ '^#[0-9a-fA-F]{6}$'),
  fields jsonb not null default '[]',
  sort int not null default 0,
  updated_by text,
  updated_at timestamptz not null default now()
);

create table if not exists public.wiki_talk (
  id bigint generated always as identity primary key,
  page text not null check (page ~ '^(a|u):.{1,80}$'),
  author text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  parent_id bigint references public.wiki_talk(id) on delete cascade,
  body text not null,
  deleted boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists wiki_talk_page_idx on public.wiki_talk(page, id);

create table if not exists public.wiki_user_pages (
  username text primary key references public.wiki_accounts(username) on delete cascade on update cascade,
  content text not null default '',
  updated_at timestamptz not null default now()
);

-- Чтение разделов, шаблонов и прав открыто всем (как на Википедии); запись — только через функции ниже
alter table public.wiki_sections enable row level security;
alter table public.wiki_templates enable row level security;
alter table public.wiki_perms enable row level security;
alter table public.wiki_talk enable row level security;
alter table public.wiki_user_pages enable row level security;
revoke all on public.wiki_sections, public.wiki_templates, public.wiki_perms, public.wiki_talk, public.wiki_user_pages from anon, authenticated;
grant select on public.wiki_sections, public.wiki_templates, public.wiki_perms to anon, authenticated;
drop policy if exists wiki_sections_read on public.wiki_sections;
create policy wiki_sections_read on public.wiki_sections for select using (true);
drop policy if exists wiki_templates_read on public.wiki_templates;
create policy wiki_templates_read on public.wiki_templates for select using (true);
drop policy if exists wiki_perms_read on public.wiki_perms;
create policy wiki_perms_read on public.wiki_perms for select using (true);
-- Статьи меняются только функциями (там проверяются права)
revoke insert, update, delete, truncate on public.wiki_articles from anon, authenticated;

-- ===================== Служебные функции =====================
-- Название → адрес латиницей: «Южные земли» → yuzhnye_zemli
create or replace function public.wiki_slug(p text) returns text
language sql immutable set search_path = public as $$
  select left(trim(both '_' from regexp_replace(
    translate(
      replace(replace(replace(replace(replace(replace(replace(replace(replace(lower(coalesce(p, '')),
        'щ', 'shch'), 'ж', 'zh'), 'х', 'kh'), 'ц', 'ts'), 'ч', 'ch'), 'ш', 'sh'), 'ю', 'yu'), 'я', 'ya'), 'ё', 'yo'),
      'абвгдезийклмнопрстуфыэъь', 'abvgdeziyklmnoprstufye'),
    '[^a-z0-9]+', '_', 'g')), 80);
$$;

-- Раздел и все разделы над ним (depth 0 — сам раздел)
create or replace function public.wiki_section_chain(p_id text) returns table(id text, depth int)
language sql stable security definer set search_path = public as $$
  with recursive c(id, parent_id, depth) as (
    select s.id, s.parent_id, 0 from wiki_sections s where s.id = p_id
    union all
    select s.id, s.parent_id, c.depth + 1 from wiki_sections s join c on s.id = c.parent_id where c.depth < 50
  ) select c.id, c.depth from c;
$$;

-- Раздел и все его подразделы
create or replace function public.wiki_section_subtree(p_id text) returns table(id text)
language sql stable security definer set search_path = public as $$
  with recursive c(id, depth) as (
    select s.id, 0 from wiki_sections s where s.id = p_id
    union all
    select s.id, c.depth + 1 from wiki_sections s join c on s.parent_id = c.id where c.depth < 50
  ) select c.id from c;
$$;

-- Уровень прав в разделах: admin | manage | edit | deny | none.
-- Для каждого раздела ищем ближайшее право вверх по дереву; запрет в любом разделе сильнее.
-- Потом право на всю вики, потом роль «редактор» (= управляет всей вики).
create or replace function public.wiki_level_sections(p_user text, p_role text, p_sections text[]) returns text
language plpgsql stable security definer set search_path = public as $$
declare d text; s text; v_manage boolean := false; v_edit boolean := false;
begin
  if p_user is null then return 'none'; end if;
  if p_role = 'admin' then return 'admin'; end if;
  foreach s in array coalesce(p_sections, '{}'::text[]) loop
    select p.level into d from wiki_section_chain(s) c
      join wiki_perms p on p.scope = 'section' and p.target = c.id and p.username = p_user
      order by c.depth limit 1;
    if d = 'deny' then return 'deny'; end if;
    if d = 'manage' then v_manage := true; elsif d = 'edit' then v_edit := true; end if;
  end loop;
  if v_manage then return 'manage'; end if;
  if v_edit then return 'edit'; end if;
  select level into d from wiki_perms where scope = 'wiki' and username = p_user;
  if d is not null then return d; end if;
  if p_role = 'editor' then return 'manage'; end if;
  return 'none';
end $$;

-- Уровень прав на статью: защита → право на статью → права разделов
create or replace function public.wiki_level_article(p_user text, p_role text, p_article text) returns text
language plpgsql stable security definer set search_path = public as $$
declare a wiki_articles; d text;
begin
  if p_user is null then return 'none'; end if;
  if p_role = 'admin' then return 'admin'; end if;
  select * into a from wiki_articles where id = p_article;
  if a.id is null then return 'none'; end if;
  if a.protected then return 'none'; end if;
  select level into d from wiki_perms where scope = 'article' and target = p_article and username = p_user;
  if d is not null then return d; end if;
  return wiki_level_sections(p_user, p_role, a.sections);
end $$;

create or replace function public.wiki_can(p_level text) returns boolean
language sql immutable as $$ select coalesce(p_level, '') in ('edit', 'manage', 'admin') $$;
create or replace function public.wiki_can_manage(p_level text) returns boolean
language sql immutable as $$ select coalesce(p_level, '') in ('manage', 'admin') $$;

-- Только существующие разделы, без повторов, не больше 10
create or replace function public.wiki_clean_sections(p text[]) returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(q.x order by q.ord), '{}') from (
    select u.x, min(u.ord) as ord from unnest(coalesce(p, '{}'::text[])) with ordinality u(x, ord)
    where exists (select 1 from wiki_sections s where s.id = u.x)
    group by u.x order by min(u.ord) limit 10) q;
$$;

revoke execute on function public.wiki_section_chain(text), public.wiki_section_subtree(text),
  public.wiki_level_sections(text, text, text[]), public.wiki_level_article(text, text, text),
  public.wiki_clean_sections(text[]) from public, anon, authenticated;

-- ===================== История: разделы и описание правки =====================
create or replace function public.wiki_article_revision() returns trigger
language plpgsql security definer set search_path = public as $$
declare v_action text := nullif(current_setting('app.wiki_action', true), '');
        v_summary text := nullif(current_setting('app.wiki_summary', true), '');
begin
  if tg_op = 'DELETE' then
    insert into wiki_revisions(article_id, title, category, sections, infobox, content, edited_by, action, summary)
    values (old.id, old.title, old.category, old.sections, old.infobox, old.content, nullif(current_setting('app.actor', true), ''), 'delete', v_summary);
    return old;
  end if;
  if tg_op = 'UPDATE' and new.title is not distinct from old.title and new.sections is not distinct from old.sections
     and new.infobox is not distinct from old.infobox and new.content is not distinct from old.content then
    return new;   -- текст не менялся (например, только защита или название раздела)
  end if;
  insert into wiki_revisions(article_id, title, category, sections, infobox, content, edited_by, action, summary)
  values (new.id, new.title, new.category, new.sections, new.infobox, new.content, new.updated_by,
          coalesce(v_action, case when tg_op = 'INSERT' then 'create' else 'edit' end), v_summary);
  return new;
end $$;

create or replace function public.wiki_history(p_id text) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(r order by r.id desc), '[]'::json) from (
    select id, title, edited_by, action, summary, created_at, length(coalesce(content, '')) as size
    from wiki_revisions where article_id = p_id order by id desc limit 300) r;
$$;

create or replace function public.wiki_revision(p_rev_id bigint) returns json
language sql stable security definer set search_path = public as $$
  select row_to_json(r) from (select id, article_id, title, category, sections, infobox, content, edited_by, action, summary, created_at
    from wiki_revisions where id = p_rev_id) r;
$$;

-- Свежие правки по всей вики
create or replace function public.wiki_recent(p_limit int default 100) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(r order by r.id desc), '[]'::json) from (
    select id, article_id, title, edited_by, action, summary, created_at, length(coalesce(content, '')) as size
    from wiki_revisions order by id desc limit least(greatest(coalesce(p_limit, 100), 1), 300)) r;
$$;

-- ===================== Сохранение статьи =====================
drop function if exists public.save_wiki_article(text, text, text, text, jsonb, text, boolean);
drop function if exists public.save_wiki_article(text, text, text, text, jsonb, text);

create or replace function public.wiki_save(p_token text, p_id text, p_title text, p_sections text[], p_infobox jsonb,
  p_content text, p_create boolean, p_summary text default null)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_secs text[]; v_old text[]; v_new text[]; v_exists boolean;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if p_id is null or p_id !~ '^[a-z0-9_-]{1,80}$' then
    raise exception 'Адрес статьи: латиница в нижнем регистре, цифры, _ и - (до 80 символов)';
  end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(p_title) > 200 then raise exception 'Название статьи: от 1 до 200 символов'; end if;
  if length(coalesce(p_content, '')) > 300000 then raise exception 'Статья слишком длинная'; end if;
  if p_infobox is not null and length(p_infobox::text) > 30000 then raise exception 'Карточка слишком большая'; end if;
  v_secs := wiki_clean_sections(p_sections);
  select true, sections into v_exists, v_old from wiki_articles where id = p_id;
  v_exists := coalesce(v_exists, false);
  if p_create and v_exists then raise exception 'Статья с таким адресом уже есть — выберите другой'; end if;
  if not p_create and not v_exists then raise exception 'Статья не найдена — возможно, её удалили'; end if;

  if v_exists then
    if not wiki_can(wiki_level_article(v_user, v_role, p_id)) then raise exception 'Нет прав на правку этой статьи'; end if;
    v_new := array(select unnest(v_secs) except select unnest(v_old));
    if cardinality(v_new) > 0 and not wiki_can(wiki_level_sections(v_user, v_role, v_new)) then
      raise exception 'Нет прав добавлять статьи в выбранный раздел';
    end if;
  else
    if not wiki_can(wiki_level_sections(v_user, v_role, v_secs)) then
      raise exception '%', case when cardinality(v_secs) = 0 then 'Выберите раздел, в котором у вас есть право создавать статьи'
                                else 'Нет прав создавать статьи в этом разделе' end;
    end if;
  end if;

  perform set_config('app.wiki_summary', left(trim(coalesce(p_summary, '')), 300), true);
  insert into wiki_articles (id, title, category, sections, infobox, content, updated_at, updated_by)
  values (p_id, trim(p_title), coalesce((select title from wiki_sections where id = v_secs[1]), 'Общее'), v_secs,
          p_infobox, coalesce(p_content, ''), now(), v_user)
  on conflict (id) do update set title = excluded.title, category = excluded.category, sections = excluded.sections,
    infobox = excluded.infobox, content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
  perform set_config('app.wiki_summary', '', true);
end $$;

-- Удаление: нужно право «управлять» статьёй (или её разделом)
create or replace function public.delete_wiki_article(p_token text, p_id text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if not wiki_can_manage(wiki_level_article(v_user, v_role, p_id)) then raise exception 'Удалять статьи могут администраторы и управляющие разделом'; end if;
  perform set_config('app.actor', v_user, true);
  delete from wiki_articles where id = p_id;
  if found then
    delete from wiki_perms where scope = 'article' and target = p_id;
    perform log_admin(v_user, 'wiki_delete', p_id, null);
  end if;
end $$;

-- Вернуть версию (и восстановить удалённую статью)
create or replace function public.wiki_revert(p_token text, p_rev_id bigint) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; r wiki_revisions; v_secs text[]; v_exists boolean;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select * into r from wiki_revisions where id = p_rev_id;
  if r.id is null then raise exception 'Версия не найдена'; end if;
  v_exists := exists (select 1 from wiki_articles where id = r.article_id);
  v_secs := wiki_clean_sections(coalesce(r.sections, (select sections from wiki_articles where id = r.article_id),
    array(select id from wiki_sections where title = r.category limit 1)));
  if v_exists then
    if not wiki_can(wiki_level_article(v_user, v_role, r.article_id)) then raise exception 'Нет прав на правку этой статьи'; end if;
  elsif not wiki_can_manage(wiki_level_sections(v_user, v_role, v_secs)) then
    raise exception 'Восстанавливать статьи могут администраторы и управляющие разделом';
  end if;
  perform set_config('app.wiki_action', 'revert', true);
  perform set_config('app.wiki_summary', 'возврат к версии от ' || to_char(r.created_at, 'DD.MM.YYYY HH24:MI'), true);
  insert into wiki_articles (id, title, category, sections, infobox, content, updated_at, updated_by)
  values (r.article_id, r.title, coalesce((select title from wiki_sections where id = v_secs[1]), r.category, 'Общее'), v_secs,
          r.infobox, coalesce(r.content, ''), now(), v_user)
  on conflict (id) do update set title = excluded.title, category = excluded.category, sections = excluded.sections,
    infobox = excluded.infobox, content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
  perform set_config('app.wiki_action', '', true);
  perform set_config('app.wiki_summary', '', true);
  perform log_admin(v_user, 'wiki_revert', r.article_id, 'версия #' || r.id || ' от ' || to_char(r.created_at, 'DD.MM.YYYY HH24:MI'));
  return r.article_id;
end $$;

create or replace function public.wiki_deleted(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if not wiki_can_manage(wiki_level_sections(v_user, v_role, '{}')) then raise exception 'Нет прав'; end if;
  return coalesce((select json_agg(d order by d.created_at desc) from (
    select distinct on (r.article_id) r.id, r.article_id, r.title, r.edited_by, r.created_at
    from wiki_revisions r
    where r.action = 'delete' and not exists (select 1 from wiki_articles a where a.id = r.article_id)
    order by r.article_id, r.id desc) d), '[]'::json);
end $$;

-- Защита статьи: править могут только администраторы
create or replace function public.wiki_protect(p_token text, p_id text, p_on boolean) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if coalesce(v_role, '') <> 'admin' then raise exception 'Защищать статьи может только администратор'; end if;
  update wiki_articles set protected = coalesce(p_on, false) where id = p_id;
  if not found then raise exception 'Статья не найдена'; end if;
  perform log_admin(v_user, 'wiki_protect', p_id, case when p_on then 'защищена' else 'защита снята' end);
end $$;

-- ===================== Предложения правок (с разделами) =====================
drop function if exists public.wiki_suggest(text, text, text, text, jsonb, text, text);
create or replace function public.wiki_suggest(p_token text, p_id text, p_title text, p_sections text[], p_infobox jsonb, p_content text, p_comment text)
returns void language plpgsql security definer set search_path = public as $$
declare v_user text; v_secs text[];
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы предлагать правки'; end if;
  if p_id is null or p_id !~ '^[a-z0-9_-]{1,80}$' then raise exception 'Адрес статьи: латиница в нижнем регистре, цифры, _ и -'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(p_title) > 200 then raise exception 'Название статьи: от 1 до 200 символов'; end if;
  if length(coalesce(p_content, '')) > 300000 then raise exception 'Текст слишком длинный'; end if;
  if p_infobox is not null and length(p_infobox::text) > 30000 then raise exception 'Карточка слишком большая'; end if;
  if (select count(*) from wiki_suggestions where author = v_user and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'Не больше 5 предложений в час';
  end if;
  v_secs := wiki_clean_sections(p_sections);
  insert into wiki_suggestions(article_id, is_new, title, category, sections, infobox, content, comment, author)
  values (p_id, not exists (select 1 from wiki_articles where id = p_id), trim(p_title),
          coalesce((select title from wiki_sections where id = v_secs[1]), 'Общее'), v_secs,
          p_infobox, coalesce(p_content, ''), left(trim(coalesce(p_comment, '')), 500), v_user);
end $$;

-- Может ли пользователь рассмотреть предложение
create or replace function public.wiki_can_review(p_user text, p_role text, s wiki_suggestions) returns boolean
language sql stable security definer set search_path = public as $$
  select case when exists (select 1 from wiki_articles where id = s.article_id)
    then wiki_can(wiki_level_article(p_user, p_role, s.article_id))
    else wiki_can(wiki_level_sections(p_user, p_role, coalesce(s.sections, '{}'))) end;
$$;
revoke execute on function public.wiki_can_review(text, text, public.wiki_suggestions) from public, anon, authenticated;

create or replace function public.wiki_suggestions_list(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  return coalesce((select json_agg(x order by x.created_at) from (
    select s.id, s.article_id, s.is_new, s.title, s.category, s.sections, s.infobox, s.content, s.comment, s.author, s.created_at
    from wiki_suggestions s where s.status = 'pending' and wiki_can_review(v_user, v_role, s)
    order by s.created_at limit 100) x), '[]'::json);
end $$;

create or replace function public.wiki_suggestions_count(p_token text) returns int
language plpgsql stable security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then return 0; end if;
  return (select count(*)::int from wiki_suggestions s where s.status = 'pending' and wiki_can_review(v_user, v_role, s));
end $$;

create or replace function public.wiki_suggestion_review(p_token text, p_id bigint, p_approve boolean) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; s wiki_suggestions; v_secs text[];
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select * into s from wiki_suggestions where id = p_id and status = 'pending';
  if s.id is null then raise exception 'Предложение не найдено или уже рассмотрено'; end if;
  if v_user is null or not wiki_can_review(v_user, v_role, s) then raise exception 'Нет прав на правку этой статьи'; end if;
  update wiki_suggestions set status = case when p_approve then 'approved' else 'rejected' end, reviewed_by = v_user, reviewed_at = now()
  where id = p_id;
  if p_approve then
    v_secs := wiki_clean_sections(coalesce(s.sections, (select sections from wiki_articles where id = s.article_id)));
    perform set_config('app.wiki_action', 'suggestion', true);
    perform set_config('app.wiki_summary', left('предложение ' || s.author || coalesce(': ' || nullif(s.comment, ''), ''), 300), true);
    insert into wiki_articles (id, title, category, sections, infobox, content, updated_at, updated_by)
    values (s.article_id, s.title, coalesce((select title from wiki_sections where id = v_secs[1]), 'Общее'), v_secs,
            s.infobox, s.content, now(), s.author)
    on conflict (id) do update set title = excluded.title, category = excluded.category, sections = excluded.sections,
      infobox = excluded.infobox, content = excluded.content, updated_at = excluded.updated_at, updated_by = excluded.updated_by;
    perform set_config('app.wiki_action', '', true);
    perform set_config('app.wiki_summary', '', true);
  end if;
  perform add_notification(s.author, 'suggestion', v_user,
    case when p_approve then 'Ваша правка статьи «' || s.title || '» принята' else 'Ваша правка статьи «' || s.title || '» отклонена' end,
    '/wiki/?a=' || s.article_id);
  perform log_admin(v_user, case when p_approve then 'wiki_approve' else 'wiki_reject' end, s.article_id, 'от ' || s.author);
  return s.article_id;
end $$;

-- ===================== Разделы =====================
create or replace function public.wiki_section_save(p_token text, p_id text, p_parent text, p_title text, p_description text,
  p_sort int, p_create boolean) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_id text; v_parent text := nullif(trim(coalesce(p_parent, '')), ''); o wiki_sections;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 100 then raise exception 'Название раздела: от 1 до 100 символов'; end if;
  if length(coalesce(p_description, '')) > 3000 then raise exception 'Описание раздела слишком длинное'; end if;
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
    values (v_id, v_parent, trim(p_title), coalesce(p_description, ''), coalesce(p_sort, 0), v_user);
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
      sort = coalesce(p_sort, sort) where id = o.id;
    if o.title is distinct from trim(p_title) then
      update wiki_articles set category = trim(p_title) where sections[1] = o.id;
    end if;
    perform log_admin(v_user, 'wiki_section_edit', o.id, trim(p_title));
  end if;
  return v_id;
end $$;

create or replace function public.wiki_section_delete(p_token text, p_id text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; o wiki_sections;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select * into o from wiki_sections where id = p_id;
  if o.id is null then raise exception 'Раздел не найден'; end if;
  if not wiki_can_manage(wiki_level_sections(v_user, v_role, case when o.parent_id is null then '{}'::text[] else array[o.parent_id] end)) then
    raise exception 'Нет прав удалять этот раздел';
  end if;
  if exists (select 1 from wiki_sections where parent_id = o.id) then raise exception 'Сначала удалите или перенесите подразделы'; end if;
  perform set_config('app.wiki_summary', 'удалён раздел «' || o.title || '»', true);
  update wiki_articles set sections = array_remove(sections, o.id), updated_by = v_user, updated_at = now(),
    category = coalesce((select title from wiki_sections where id = (array_remove(sections, o.id))[1]), 'Общее')
  where o.id = any(sections);
  perform set_config('app.wiki_summary', '', true);
  delete from wiki_perms where scope = 'section' and target = o.id;
  delete from wiki_sections where id = o.id;
  perform log_admin(v_user, 'wiki_section_delete', o.id, o.title);
end $$;

-- ===================== Права =====================
-- p_level: edit | manage | deny; пусто — снять право
create or replace function public.wiki_perm_set(p_token text, p_scope text, p_target text, p_username text, p_level text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; t_user text; t_role text; v_level text := nullif(trim(coalesce(p_level, '')), '');
        v_target text := coalesce(trim(p_target), ''); v_parent text; v_name text; v_url text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if p_scope not in ('wiki', 'section', 'article') then raise exception 'Неизвестная область прав'; end if;
  if v_level is not null and v_level not in ('edit', 'manage', 'deny') then raise exception 'Неизвестное право'; end if;
  select username, role into t_user, t_role from wiki_accounts where lower(username) = lower(trim(coalesce(p_username, '')));
  if t_user is null then raise exception 'Нет такого аккаунта'; end if;
  if t_role = 'admin' or is_owner(t_user) then raise exception 'Права администраторов не настраиваются'; end if;
  if t_user = v_user and v_role <> 'admin' then raise exception 'Свои права менять нельзя'; end if;

  if p_scope = 'wiki' then
    if v_role <> 'admin' then raise exception 'Права на всю вики выдаёт только администратор'; end if;
    v_target := ''; v_name := 'всю вики'; v_url := '/wiki/';
  elsif p_scope = 'section' then
    select title, parent_id into v_name, v_parent from wiki_sections where id = v_target;
    if v_name is null then raise exception 'Раздел не найден'; end if;
    if not wiki_can_manage(wiki_level_sections(v_user, v_role, array[v_target])) then raise exception 'Нет прав управлять этим разделом'; end if;
    if v_level = 'manage' and not wiki_can_manage(wiki_level_sections(v_user, v_role,
         case when v_parent is null then '{}'::text[] else array[v_parent] end)) then
      raise exception 'Право «управлять» на этот раздел может выдать только тот, кто управляет разделом выше';
    end if;
    v_name := 'раздел «' || v_name || '»'; v_url := '/wiki/?s=' || v_target;
  else
    select title into v_name from wiki_articles where id = v_target;
    if v_name is null then raise exception 'Статья не найдена'; end if;
    if not wiki_can_manage(wiki_level_article(v_user, v_role, v_target)) then raise exception 'Нет прав управлять этой статьёй'; end if;
    v_name := 'статью «' || v_name || '»'; v_url := '/wiki/?a=' || v_target;
  end if;

  if v_level is null then
    delete from wiki_perms where scope = p_scope and target = v_target and username = t_user;
  else
    insert into wiki_perms(scope, target, username, level, granted_by) values (p_scope, v_target, t_user, v_level, v_user)
    on conflict (scope, target, username) do update set level = excluded.level, granted_by = excluded.granted_by, created_at = now();
  end if;
  perform log_admin(v_user, 'wiki_perm', p_scope || ':' || v_target,
    t_user || ' → ' || coalesce(case v_level when 'edit' then 'править' when 'manage' then 'управлять' else 'запрет' end, 'право снято'));
  perform add_notification(t_user, 'wiki', v_user,
    case v_level when 'edit' then 'Вам разрешили править ' || v_name
                 when 'manage' then 'Вам доверили управлять: ' || v_name
                 when 'deny' then 'Вам запретили править ' || v_name
                 else 'С вас сняли особые права на ' || v_name end, v_url);
end $$;

-- ===================== Шаблоны карточек =====================
create or replace function public.wiki_template_save(p_token text, p_id text, p_title text, p_color text, p_fields jsonb, p_create boolean) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; v_id text; f jsonb;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if not wiki_can_manage(wiki_level_sections(v_user, v_role, '{}')) then raise exception 'Шаблоны меняют администраторы и редакторы вики'; end if;
  if length(trim(coalesce(p_title, ''))) < 1 or length(trim(p_title)) > 60 then raise exception 'Название шаблона: от 1 до 60 символов'; end if;
  if coalesce(p_color, '') !~ '^#[0-9a-fA-F]{6}$' then raise exception 'Цвет шаблона: #rrggbb'; end if;
  if p_fields is null or jsonb_typeof(p_fields) <> 'array' or jsonb_array_length(p_fields) > 80 or length(p_fields::text) > 20000 then
    raise exception 'Поля шаблона: список до 80 полей';
  end if;
  for f in select * from jsonb_array_elements(p_fields) loop
    if coalesce(f ->> 'k', '') !~ '^[a-z0-9_]{1,40}$' or length(trim(coalesce(f ->> 'l', ''))) < 1
       or coalesce(f ->> 't', 'text') not in ('text', 'image', 'head') then
      raise exception 'Поле шаблона: ключ латиницей (a-z, 0-9, _), подпись и тип text / image / head';
    end if;
  end loop;
  v_id := coalesce(nullif(trim(coalesce(p_id, '')), ''), nullif(wiki_slug(p_title), ''), 'shablon');
  if v_id !~ '^[a-z0-9_-]{1,40}$' then raise exception 'Адрес шаблона: латиница, цифры, _ и - (до 40)'; end if;
  if p_create then
    if exists (select 1 from wiki_templates where id = v_id) then raise exception 'Шаблон «%» уже есть', v_id; end if;
    insert into wiki_templates(id, title, color, fields, sort, updated_by)
    values (v_id, trim(p_title), p_color, p_fields, (select coalesce(max(sort), 0) + 1 from wiki_templates), v_user);
  else
    update wiki_templates set title = trim(p_title), color = p_color, fields = p_fields, updated_by = v_user, updated_at = now() where id = v_id;
    if not found then raise exception 'Шаблон не найден'; end if;
  end if;
  perform log_admin(v_user, 'wiki_template', v_id, trim(p_title));
  return v_id;
end $$;

create or replace function public.wiki_template_delete(p_token text, p_id text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if not wiki_can_manage(wiki_level_sections(v_user, v_role, '{}')) then raise exception 'Шаблоны меняют администраторы и редакторы вики'; end if;
  delete from wiki_templates where id = p_id;
  if found then perform log_admin(v_user, 'wiki_template_delete', p_id, null); end if;
end $$;

-- ===================== Обсуждения =====================
-- page: 'a:<адрес статьи>' или 'u:<логин участника>'
create or replace function public.wiki_talk_list(p_page text) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.id), '[]'::json) from (
    select t.id, t.parent_id, t.author, case when t.deleted then '' else t.body end as body, t.deleted, t.created_at,
      case when is_owner(a.username) then 'owner' else a.role end as role, a.avatar_url
    from wiki_talk t left join wiki_accounts a on a.username = t.author
    where t.page = p_page order by t.id limit 1000) x;
$$;

create or replace function public.wiki_talk_post(p_token text, p_page text, p_parent bigint, p_body text) returns bigint
language plpgsql security definer set search_path = public as $$
declare v_user text; v_page text := trim(coalesce(p_page, '')); v_id bigint; v_title text; v_owner text; v_url text; v_parent_author text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы писать в обсуждении'; end if;
  if length(trim(coalesce(p_body, ''))) < 1 or length(p_body) > 5000 then raise exception 'Сообщение: от 1 до 5000 символов'; end if;
  if (select count(*) from wiki_talk where author = v_user and created_at > now() - interval '10 minutes') >= 15 then
    raise exception 'Слишком часто — подождите несколько минут';
  end if;
  if v_page like 'a:%' then
    select title, updated_by into v_title, v_owner from wiki_articles where id = substr(v_page, 3);
    if v_title is null then raise exception 'Статья не найдена'; end if;
    v_url := '/wiki/?a=' || substr(v_page, 3) || '&talk=1';
    v_title := 'обсуждении статьи «' || v_title || '»';
  elsif v_page like 'u:%' then
    select username into v_owner from wiki_accounts where lower(username) = lower(substr(v_page, 3));
    if v_owner is null then raise exception 'Участник не найден'; end if;
    v_page := 'u:' || v_owner;
    v_url := '/wiki/?u=' || v_owner || '&talk=1';
    v_title := 'обсуждении участника ' || v_owner;
  else
    raise exception 'Неизвестная страница обсуждения';
  end if;
  if p_parent is not null then
    select author into v_parent_author from wiki_talk where id = p_parent and page = v_page;
    if v_parent_author is null then raise exception 'Сообщение, на которое вы отвечаете, не найдено'; end if;
  end if;
  insert into wiki_talk(page, author, parent_id, body) values (v_page, v_user, p_parent, trim(p_body)) returning id into v_id;
  if v_parent_author is not null then
    perform add_notification(v_parent_author, 'wiki_talk', v_user, v_user || ' ответил вам в ' || v_title, v_url);
  end if;
  if v_owner is not null and v_owner is distinct from v_parent_author then
    perform add_notification(v_owner, 'wiki_talk', v_user,
      case when v_page like 'u:%' then v_user || ' написал на вашей странице обсуждения' else v_user || ' написал в ' || v_title end, v_url);
  end if;
  return v_id;
end $$;

create or replace function public.wiki_talk_delete(p_token text, p_id bigint) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; t wiki_talk;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  select * into t from wiki_talk where id = p_id;
  if t.id is null then raise exception 'Сообщение не найдено'; end if;
  if v_user is null or (t.author <> v_user and not wiki_can_manage(wiki_level_sections(v_user, v_role, '{}'))) then
    raise exception 'Удалять можно только свои сообщения';
  end if;
  update wiki_talk set deleted = true, body = '' where id = p_id;
  if t.author <> v_user then perform log_admin(v_user, 'wiki_talk_delete', t.page, 'сообщение ' || t.author); end if;
end $$;

-- ===================== Участники =====================
create or replace function public.wiki_user(p_username text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'username', a.username,
    'role', case when is_owner(a.username) then 'owner' else a.role end,
    'created_at', a.created_at,
    'avatar_url', a.avatar_url,
    'content', (select content from wiki_user_pages where username = a.username),
    'page_updated_at', (select updated_at from wiki_user_pages where username = a.username),
    'edits', (select count(*) from wiki_revisions where edited_by = a.username),
    'created', (select count(*) from wiki_revisions where edited_by = a.username and action = 'create'),
    'recent', coalesce((select json_agg(r order by r.id desc) from (
        select id, article_id, title, action, summary, created_at from wiki_revisions
        where edited_by = a.username order by id desc limit 50) r), '[]'::json),
    'perms', coalesce((select json_agg(json_build_object('scope', p.scope, 'target', p.target, 'level', p.level,
        'title', case p.scope when 'section' then (select title from wiki_sections where id = p.target)
                              when 'article' then (select title from wiki_articles where id = p.target) end) order by p.id)
        from wiki_perms p where p.username = a.username), '[]'::json)
  ) from wiki_accounts a where lower(a.username) = lower(trim(coalesce(p_username, '')));
$$;

create or replace function public.wiki_users() returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(u order by u.edits desc, u.username), '[]'::json) from (
    select a.username, case when is_owner(a.username) then 'owner' else a.role end as role, a.avatar_url,
      (select count(*) from wiki_revisions r where r.edited_by = a.username) as edits,
      (select max(created_at) from wiki_revisions r where r.edited_by = a.username) as last_edit,
      (select count(*) from wiki_perms p where p.username = a.username and p.level <> 'deny') as perms
    from wiki_accounts a
    where a.role in ('admin', 'editor')
       or exists (select 1 from wiki_revisions r where r.edited_by = a.username)
       or exists (select 1 from wiki_perms p where p.username = a.username)
       or exists (select 1 from wiki_user_pages w where w.username = a.username)
    limit 1000) u;
$$;

create or replace function public.wiki_user_page_save(p_token text, p_username text, p_content text) returns void
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; t_user text;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  select username into t_user from wiki_accounts where lower(username) = lower(trim(coalesce(p_username, v_user)));
  if t_user is null then raise exception 'Участник не найден'; end if;
  if t_user <> v_user and v_role <> 'admin' then raise exception 'Свою страницу участника правит только её владелец'; end if;
  if length(coalesce(p_content, '')) > 50000 then raise exception 'Текст слишком длинный'; end if;
  insert into wiki_user_pages(username, content, updated_at) values (t_user, coalesce(p_content, ''), now())
  on conflict (username) do update set content = excluded.content, updated_at = excluded.updated_at;
end $$;

-- ===================== Уведомления: вкладка «Вики» =====================
create or replace function public.notif_page(p_token text, p_group text default 'all', p_before bigint default null) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.id desc), '[]'::json) from (
    select n.id, n.kind, n.actor, n.text, n.url, n.read, n.created_at
    from notifications n join wiki_sessions s on s.username = n.username
    where s.token = p_token and s.expires_at > now()
      and (p_before is null or n.id < p_before)
      and case coalesce(p_group, 'all')
        when 'unread' then not n.read
        when 'chats' then n.kind in ('message', 'voice', 'chat')
        when 'forum' then n.kind in ('reply', 'comment', 'mention', 'votes', 'topic')
        when 'wiki' then n.kind in ('suggestion', 'wiki', 'wiki_talk')
        else true end
    order by n.id desc limit 50) x;
$$;

-- ===================== Права на вызов =====================
grant execute on function
  public.wiki_save(text, text, text, text[], jsonb, text, boolean, text),
  public.delete_wiki_article(text, text), public.wiki_revert(text, bigint), public.wiki_deleted(text),
  public.wiki_protect(text, text, boolean),
  public.wiki_history(text), public.wiki_revision(bigint), public.wiki_recent(int),
  public.wiki_suggest(text, text, text, text[], jsonb, text, text),
  public.wiki_suggestions_list(text), public.wiki_suggestions_count(text), public.wiki_suggestion_review(text, bigint, boolean),
  public.wiki_section_save(text, text, text, text, text, int, boolean), public.wiki_section_delete(text, text),
  public.wiki_perm_set(text, text, text, text, text),
  public.wiki_template_save(text, text, text, text, jsonb, boolean), public.wiki_template_delete(text, text),
  public.wiki_talk_list(text), public.wiki_talk_post(text, text, bigint, text), public.wiki_talk_delete(text, bigint),
  public.wiki_user(text), public.wiki_users(), public.wiki_user_page_save(text, text, text),
  public.notif_page(text, text, bigint)
to anon, authenticated;

-- ===================== Перенос категорий в разделы =====================
alter table public.wiki_articles disable trigger wiki_article_revision;
insert into public.wiki_sections(id, title)
select distinct on (sid) sid, title from (
  select coalesce(nullif(public.wiki_slug(trim(category)), ''), 'obshchee') as sid, trim(category) as title
  from public.wiki_articles where coalesce(trim(category), '') <> '') c
order by sid, title
on conflict (id) do nothing;
update public.wiki_articles a set sections = array[s.id]
from public.wiki_sections s
where a.sections = '{}' and coalesce(trim(a.category), '') <> '' and s.id = coalesce(nullif(public.wiki_slug(trim(a.category)), ''), 'obshchee');
alter table public.wiki_articles enable trigger wiki_article_revision;

-- ===================== Шаблоны карточек по умолчанию =====================
insert into public.wiki_templates(id, title, color, sort, fields) values
('country', 'Государство', '#2557c9', 1, '[
  {"k":"flag","l":"Флаг","t":"image"}, {"k":"coat","l":"Герб","t":"image"},
  {"k":"motto","l":"Девиз","t":"text"}, {"k":"anthem","l":"Гимн","t":"text"},
  {"k":"map","l":"Карта","t":"image"},
  {"k":"h_gov","l":"Государственное устройство","t":"head"},
  {"k":"capital","l":"Столица","t":"text"}, {"k":"largest_city","l":"Крупнейший город","t":"text"},
  {"k":"languages","l":"Официальные языки","t":"text"}, {"k":"government","l":"Форма правления","t":"text"},
  {"k":"head_of_state","l":"Глава государства","t":"text"}, {"k":"head_of_gov","l":"Глава правительства","t":"text"},
  {"k":"parliament","l":"Парламент","t":"text"},
  {"k":"h_hist","l":"История","t":"head"},
  {"k":"founded","l":"Основание","t":"text"}, {"k":"independence","l":"Независимость","t":"text"},
  {"k":"h_geo","l":"География и население","t":"head"},
  {"k":"area","l":"Площадь","t":"text"}, {"k":"population","l":"Население","t":"text"}, {"k":"density","l":"Плотность","t":"text"},
  {"k":"h_econ","l":"Экономика","t":"head"},
  {"k":"currency","l":"Валюта","t":"text"}, {"k":"gdp","l":"ВВП","t":"text"},
  {"k":"h_misc","l":"Прочее","t":"head"},
  {"k":"timezone","l":"Часовой пояс","t":"text"}, {"k":"tld","l":"Интернет-домен","t":"text"}, {"k":"phone","l":"Телефонный код","t":"text"}
]'::jsonb),
('city', 'Город', '#1f7a4d', 2, '[
  {"k":"photo","l":"Фото","t":"image"}, {"k":"coat","l":"Герб","t":"image"},
  {"k":"country","l":"Страна","t":"text"}, {"k":"region","l":"Регион","t":"text"}, {"k":"status","l":"Статус","t":"text"},
  {"k":"mayor","l":"Глава города","t":"text"}, {"k":"founded","l":"Основан","t":"text"},
  {"k":"h_geo","l":"География и население","t":"head"},
  {"k":"area","l":"Площадь","t":"text"}, {"k":"population","l":"Население","t":"text"}, {"k":"timezone","l":"Часовой пояс","t":"text"}
]'::jsonb),
('person', 'Персона', '#7a5418', 3, '[
  {"k":"photo","l":"Фото","t":"image"},
  {"k":"full_name","l":"Полное имя","t":"text"}, {"k":"born","l":"Дата рождения","t":"text"}, {"k":"birthplace","l":"Место рождения","t":"text"},
  {"k":"died","l":"Дата смерти","t":"text"}, {"k":"citizenship","l":"Гражданство","t":"text"},
  {"k":"occupation","l":"Род деятельности","t":"text"}, {"k":"party","l":"Партия","t":"text"},
  {"k":"h_office","l":"Должность","t":"head"},
  {"k":"office","l":"Должность","t":"text"}, {"k":"term","l":"Срок полномочий","t":"text"},
  {"k":"predecessor","l":"Предшественник","t":"text"}, {"k":"successor","l":"Преемник","t":"text"}
]'::jsonb),
('party', 'Партия', '#a12a2a', 4, '[
  {"k":"logo","l":"Логотип","t":"image"},
  {"k":"leader","l":"Лидер","t":"text"}, {"k":"founded","l":"Основана","t":"text"}, {"k":"hq","l":"Штаб-квартира","t":"text"},
  {"k":"ideology","l":"Идеология","t":"text"}, {"k":"position","l":"Политический спектр","t":"text"},
  {"k":"members","l":"Численность","t":"text"}, {"k":"seats","l":"Места в парламенте","t":"text"}, {"k":"country","l":"Страна","t":"text"}
]'::jsonb),
('event', 'Событие', '#4a4a4a', 5, '[
  {"k":"image","l":"Изображение","t":"image"},
  {"k":"date","l":"Дата","t":"text"}, {"k":"place","l":"Место","t":"text"}, {"k":"cause","l":"Причина","t":"text"},
  {"k":"result","l":"Итог","t":"text"}, {"k":"participants","l":"Участники","t":"text"}, {"k":"losses","l":"Потери","t":"text"}
]'::jsonb)
on conflict (id) do nothing;

notify pgrst, 'reload schema';

insert into public.schema_migrations(version) values ('v20') on conflict do nothing;
