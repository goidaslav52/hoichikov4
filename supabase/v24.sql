-- v24: вики как в Википедии, часть, которой нужна база.
--   1) Список наблюдения (+ уведомления о правках наблюдаемых статей)
--   2) Малые правки и защита от конфликта правок (новая обёртка над wiki_save, сама wiki_save не меняется)
--   3) Переименование статьи с историей, обсуждением, правами и перенаправлением
--   4) Счётчик просмотров и популярные статьи
--   5) Вклад участника, история и свежие правки с постраничной загрузкой
--   6) Открытый журнал вики (удаления, защита, откаты, переименования, разделы)
-- Ничего не удаляет из существующих таблиц и функций.

-- ===================== 2) Малые правки: колонка в истории =====================
alter table public.wiki_revisions add column if not exists minor boolean not null default false;

-- Флаг «малая правка» ставится из настройки транзакции, которую выставляет wiki_save_ex
create or replace function public.wiki_revision_minor() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('app.wiki_minor', true), '') = 'on' and new.action = 'edit' then
    new.minor := true;
  end if;
  return new;
end $$;
drop trigger if exists wiki_revision_minor on public.wiki_revisions;
create trigger wiki_revision_minor before insert on public.wiki_revisions
  for each row execute function public.wiki_revision_minor();
revoke execute on function public.wiki_revision_minor() from public, anon, authenticated;

-- ===================== 1) Список наблюдения =====================
create table if not exists public.wiki_watch (
  username text not null references public.wiki_accounts(username) on delete cascade on update cascade,
  article_id text not null,
  created_at timestamptz not null default now(),
  primary key (username, article_id)
);
create index if not exists wiki_watch_article_idx on public.wiki_watch(article_id);
alter table public.wiki_watch enable row level security;
revoke all on public.wiki_watch from anon, authenticated;   -- только через функции ниже

-- Новая версия статьи → уведомление тем, кто за ней следит (кроме малых правок и самого автора).
-- Одно непрочитанное уведомление на статью: пока человек его не прочёл, новые не копятся.
create or replace function public.wiki_watch_notify() returns trigger
language plpgsql security definer set search_path = public as $$
declare w record; v_url text; v_actor text; v_text text;
begin
  if new.minor then return new; end if;
  v_url := '/wiki/?a=' || new.article_id || '&action=history';
  v_actor := coalesce(new.edited_by, 'кто-то');
  v_text := v_actor || case new.action
      when 'delete' then ' удалил статью «'
      when 'move' then ' переименовал статью «'
      when 'revert' then ' откатил статью «'
      else ' изменил статью «' end
    || left(coalesce(new.title, new.article_id), 120) || '» из вашего списка наблюдения';
  for w in select username from wiki_watch where article_id = new.article_id loop
    if not exists (select 1 from notifications n where n.username = w.username and n.kind = 'wiki'
                   and n.url = v_url and not n.read) then
      perform add_notification(w.username, 'wiki', new.edited_by, v_text, v_url);
    end if;
  end loop;
  return new;
end $$;
drop trigger if exists wiki_watch_notify on public.wiki_revisions;
create trigger wiki_watch_notify after insert on public.wiki_revisions
  for each row execute function public.wiki_watch_notify();
revoke execute on function public.wiki_watch_notify() from public, anon, authenticated;

create or replace function public.wiki_watch_set(p_token text, p_id text, p_on boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите, чтобы следить за статьями'; end if;
  if coalesce(p_on, false) then
    if not exists (select 1 from wiki_articles where id = p_id) then raise exception 'Статья не найдена'; end if;
    if (select count(*) from wiki_watch where username = v_user) >= 2000 then
      raise exception 'В списке наблюдения уже 2000 статей — уберите лишние';
    end if;
    insert into wiki_watch(username, article_id) values (v_user, p_id) on conflict do nothing;
    return true;
  end if;
  delete from wiki_watch where username = v_user and article_id = p_id;
  return false;
end $$;

-- Мой список наблюдения: статьи и последняя правка каждой, свежие сверху
create or replace function public.wiki_watch_list(p_token text) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.last_at desc nulls last), '[]'::json) from (
    select w.article_id, w.created_at as watched_at,
      coalesce(a.title, r.title) as title, a.id is not null as exists,
      r.id as rev_id, r.edited_by, r.action, r.summary, r.minor, r.created_at as last_at
    from wiki_watch w
    join wiki_sessions s on s.username = w.username and s.token = p_token and s.expires_at > now()
    left join wiki_articles a on a.id = w.article_id
    left join lateral (select id, title, edited_by, action, summary, minor, created_at from wiki_revisions
                       where article_id = w.article_id order by id desc limit 1) r on true
    limit 2000) x;
$$;

-- ===================== 2) Сохранение с проверкой конфликта и малой правкой =====================
-- p_base — updated_at статьи, когда её открыли на правку. Если с тех пор её кто-то изменил, сохранение
-- останавливается с ошибкой «Конфликт правок…» (сайт предложит сравнить и сохранить заново).
-- Старая wiki_save остаётся как есть (её вызывает импорт и старые вкладки).
create or replace function public.wiki_save_ex(p_token text, p_id text, p_title text, p_sections text[], p_infobox jsonb,
  p_content text, p_create boolean, p_summary text default null, p_base timestamptz default null,
  p_minor boolean default false, p_watch boolean default null)
returns json language plpgsql security definer set search_path = public as $$
declare v_user text; v_cur timestamptz; v_by text; v_at timestamptz;
begin
  select username into v_user from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  if not coalesce(p_create, false) and p_base is not null then
    select updated_at, updated_by into v_cur, v_by from wiki_articles where id = p_id;
    if v_cur is not null and v_cur > p_base then
      raise exception 'Конфликт правок: пока вы редактировали, статью изменил % (%). Сохраните копию текста и откройте статью заново.',
        coalesce(v_by, 'другой участник'), to_char(v_cur at time zone 'Europe/Kiev', 'DD.MM.YYYY HH24:MI');
    end if;
  end if;
  perform set_config('app.wiki_minor', case when coalesce(p_minor, false) and not coalesce(p_create, false) then 'on' else '' end, true);
  perform wiki_save(p_token, p_id, p_title, p_sections, p_infobox, p_content, p_create, p_summary);
  perform set_config('app.wiki_minor', '', true);
  if p_watch is true then
    insert into wiki_watch(username, article_id) values (v_user, p_id) on conflict do nothing;
  elsif p_watch is false then
    delete from wiki_watch where username = v_user and article_id = p_id;
  end if;
  select updated_at into v_at from wiki_articles where id = p_id;
  return json_build_object('updated_at', v_at,
    'watched', exists (select 1 from wiki_watch where username = v_user and article_id = p_id));
end $$;

-- ===================== 4) Просмотры =====================
create table if not exists public.wiki_views (
  article_id text not null,
  day date not null,
  views int not null default 0,
  primary key (article_id, day)
);
alter table public.wiki_views enable row level security;
revoke all on public.wiki_views from anon, authenticated;   -- только через функции ниже

-- +1 просмотр (вызывает страница статьи, не чаще раза в сессию браузера на статью)
create or replace function public.wiki_view(p_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from wiki_articles where id = p_id) then return; end if;
  insert into wiki_views(article_id, day, views) values (p_id, (now() at time zone 'Europe/Kiev')::date, 1)
  on conflict (article_id, day) do update set views = wiki_views.views + 1;
end $$;

create or replace function public.wiki_page_views(p_id text) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'total', coalesce(sum(views), 0),
    'last30', coalesce(sum(views) filter (where day > (now() at time zone 'Europe/Kiev')::date - 30), 0))
  from wiki_views where article_id = p_id;
$$;

create or replace function public.wiki_popular(p_days int default 30, p_limit int default 50) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.views desc), '[]'::json) from (
    select v.article_id, a.title, sum(v.views)::bigint as views
    from wiki_views v join wiki_articles a on a.id = v.article_id
    where v.day > (now() at time zone 'Europe/Kiev')::date - least(greatest(coalesce(p_days, 30), 1), 365)
    group by v.article_id, a.title
    order by views desc limit least(greatest(coalesce(p_limit, 50), 1), 200)) x;
$$;

-- ===================== 3) Переименование статьи =====================
-- Новый адрес и/или название. История, обсуждение, права, наблюдение и просмотры переезжают на новый адрес.
-- По желанию на старом адресе остаётся перенаправление. Нужно право «управлять» статьёй.
-- Импортированные статьи (wp-…) не переименовываются: их обновляет импорт.
create or replace function public.wiki_move(p_token text, p_id text, p_new_id text, p_new_title text,
  p_redirect boolean default true, p_reason text default null) returns text
language plpgsql security definer set search_path = public as $$
declare v_user text; v_role text; a wiki_articles; v_new text := lower(trim(coalesce(p_new_id, '')));
        v_title text := trim(coalesce(p_new_title, '')); v_sum text; v_dead bigint;
begin
  select username, role into v_user, v_role from session_user_role(p_token);
  if v_user is null then raise exception 'Войдите в аккаунт'; end if;
  select * into a from wiki_articles where id = p_id;
  if a.id is null then raise exception 'Статья не найдена'; end if;
  if not wiki_can_manage(wiki_level_article(v_user, v_role, p_id)) then
    raise exception 'Переименовывать статьи могут администраторы и управляющие разделом';
  end if;
  if v_new = '' then v_new := p_id; end if;
  if v_title = '' then v_title := a.title; end if;
  if p_id like 'wp-%' or v_new like 'wp-%' then raise exception 'Импортированные статьи переименовывать нельзя — их обновляет импорт'; end if;
  if v_new !~ '^[a-z0-9_-]{1,80}$' then raise exception 'Адрес статьи: латиница в нижнем регистре, цифры, _ и - (до 80 символов)'; end if;
  if length(v_title) > 200 or v_title ~ '[\[\]|]' then raise exception 'Название: до 200 символов, без [ ] и |'; end if;
  if v_new = p_id and v_title = a.title then raise exception 'Новый адрес и название совпадают со старыми'; end if;
  if exists (select 1 from wiki_articles where lower(title) = lower(v_title) and id <> p_id) then
    raise exception 'Статья с названием «%» уже есть', v_title;
  end if;

  v_sum := left('переименование: «' || a.title || '» → «' || v_title || '»'
    || coalesce(' — ' || nullif(trim(p_reason), ''), ''), 300);
  perform set_config('app.actor', v_user, true);
  perform set_config('app.wiki_action', 'move', true);
  perform set_config('app.wiki_summary', v_sum, true);

  if v_new = p_id then
    -- только новое название
    update wiki_articles set title = v_title, updated_at = now(), updated_by = v_user where id = p_id;
  else
    if exists (select 1 from wiki_articles where id = v_new) then
      raise exception 'Статья с адресом «%» уже есть — выберите другой', v_new;
    end if;
    update wiki_revisions set article_id = v_new where article_id = p_id;
    insert into wiki_watch(username, article_id, created_at)
      select username, v_new, created_at from wiki_watch where article_id = p_id on conflict do nothing;
    insert into wiki_articles (id, title, category, sections, infobox, content, created_at, updated_at, updated_by,
                               protected, pinned_at, pinned_by)
    values (v_new, v_title, a.category, a.sections, a.infobox, a.content, a.created_at, now(), v_user,
            a.protected, a.pinned_at, a.pinned_by);
    update wiki_talk set page = 'a:' || v_new where page = 'a:' || p_id;
    update wiki_perms set target = v_new where scope = 'article' and target = p_id;
    update wiki_suggestions set article_id = v_new where article_id = p_id and status = 'pending';
    insert into wiki_views(article_id, day, views) select v_new, day, views from wiki_views where article_id = p_id
      on conflict (article_id, day) do update set views = wiki_views.views + excluded.views;
    delete from wiki_views where article_id = p_id;
    if coalesce(p_redirect, true) then
      update wiki_articles set
        content = '<p>#ПЕРЕНАПРАВЛЕНИЕ [[' || replace(replace(replace(v_title, '&', '&amp;'), '<', '&lt;'), '>', '&gt;') || ']]</p>',
        infobox = null, pinned_at = null, pinned_by = null, updated_at = now(), updated_by = v_user
      where id = p_id;
    else
      delete from wiki_articles where id = p_id;
      delete from wiki_watch where article_id = p_id;
      -- запись «удалена» от триггера помечаем как переименование, чтобы она не попала в «Удалённые статьи»
      select max(id) into v_dead from wiki_revisions where article_id = p_id and action = 'delete';
      update wiki_revisions set action = 'move' where id = v_dead;
    end if;
  end if;

  perform set_config('app.wiki_action', '', true);
  perform set_config('app.wiki_summary', '', true);
  perform log_admin(v_user, 'wiki_move', v_new, v_sum || case when v_new <> p_id then ' (адрес ' || p_id || ' → ' || v_new || ')' else '' end);
  return v_new;
end $$;

-- ===================== 5) Постраничные история, свежие правки и вклад =====================
create or replace function public.wiki_history_page(p_id text, p_before bigint default null, p_limit int default 100) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(r order by r.id desc), '[]'::json) from (
    select id, title, edited_by, action, summary, minor, created_at, length(coalesce(content, '')) as size
    from wiki_revisions where article_id = p_id and (p_before is null or id < p_before)
    order by id desc limit least(greatest(coalesce(p_limit, 100), 1), 500)) r;
$$;

create or replace function public.wiki_recent_page(p_limit int default 100, p_before bigint default null,
  p_hide_minor boolean default false) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(r order by r.id desc), '[]'::json) from (
    select id, article_id, title, edited_by, action, summary, minor, created_at, length(coalesce(content, '')) as size
    from wiki_revisions
    where (p_before is null or id < p_before) and (not coalesce(p_hide_minor, false) or not minor)
    order by id desc limit least(greatest(coalesce(p_limit, 100), 1), 500)) r;
$$;

create or replace function public.wiki_contribs(p_username text, p_before bigint default null, p_limit int default 100) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(r order by r.id desc), '[]'::json) from (
    select v.id, v.article_id, v.title, v.action, v.summary, v.minor, v.created_at, length(coalesce(v.content, '')) as size,
      v.id = (select max(x.id) from wiki_revisions x where x.article_id = v.article_id) as top
    from wiki_revisions v
    where v.edited_by = (select username from wiki_accounts where lower(username) = lower(trim(coalesce(p_username, ''))))
      and (p_before is null or v.id < p_before)
    order by v.id desc limit least(greatest(coalesce(p_limit, 100), 1), 500)) r;
$$;

-- ===================== 6) Открытый журнал вики =====================
-- Только действия со статьями и разделами; права участников и удаление сообщений остаются в журнале админов.
create or replace function public.wiki_log(p_action text default null, p_before bigint default null, p_limit int default 100) returns json
language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(l order by l.id desc), '[]'::json) from (
    select id, actor, action, target, left(details, 300) as details, created_at from admin_log
    where action in ('wiki_delete', 'wiki_revert', 'wiki_protect', 'wiki_pin', 'wiki_move',
                     'wiki_approve', 'wiki_approve_part', 'wiki_reject',
                     'wiki_section_add', 'wiki_section_edit', 'wiki_section_delete',
                     'wiki_template', 'wiki_template_delete', 'wiki_media_delete')
      and (p_action is null or action = p_action)
      and (p_before is null or id < p_before)
    order by id desc limit least(greatest(coalesce(p_limit, 100), 1), 500)) l;
$$;

-- ===================== Права на вызов =====================
grant execute on function
  public.wiki_watch_set(text, text, boolean), public.wiki_watch_list(text),
  public.wiki_save_ex(text, text, text, text[], jsonb, text, boolean, text, timestamptz, boolean, boolean),
  public.wiki_view(text), public.wiki_page_views(text), public.wiki_popular(int, int),
  public.wiki_move(text, text, text, text, boolean, text),
  public.wiki_history_page(text, bigint, int), public.wiki_recent_page(int, bigint, boolean),
  public.wiki_contribs(text, bigint, int), public.wiki_log(text, bigint, int)
to anon, authenticated;

insert into public.schema_migrations(version) values ('v24') on conflict do nothing;
