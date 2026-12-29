-- v28: прыжок в доме. p_pose: младший знак 1, если посетитель сидит, остальное (0..7) счётчик прыжков по кругу, чтобы другие увидели прыжок. Идемпотентно.
create or replace function public.dom_tick(p_token text, p_x real, p_z real, p_yaw real, p_lv int, p_pose int) returns json
language plpgsql security definer set search_path = public as $$
declare v_user text;
begin
  v_user := dom_member(p_token);
  if not (p_x between -200 and 200 and p_z between -200 and 200 and p_yaw between -1000 and 1000 and p_lv in (0, 1) and p_pose between 0 and 15) then raise exception 'Неверное место'; end if;
  delete from dom_players where seen_at < now() - interval '20 seconds';
  insert into dom_players(username, x, z, yaw, lv, pose, seen_at) values (v_user, p_x, p_z, p_yaw, p_lv, p_pose, now())
    on conflict (username) do update set x = excluded.x, z = excluded.z, yaw = excluded.yaw, lv = excluded.lv, pose = excluded.pose, seen_at = excluded.seen_at;
  return (select coalesce(json_agg(json_build_object('n', q.username, 'x', round(q.x::numeric, 2), 'z', round(q.z::numeric, 2), 'r', round(q.yaw::numeric, 2), 'l', q.lv, 'p', q.pose)), '[]'::json)
    from (select * from dom_players d where d.username <> v_user order by (d.x - p_x) ^ 2 + (d.z - p_z) ^ 2 limit 24) q);
end $$;
insert into public.schema_migrations(version) values ('v28') on conflict do nothing;
