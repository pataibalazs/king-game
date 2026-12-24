-- A player can change the nickname. Ideas and answers only point to it, so the earlier ones show the new name as well.

alter table public.idea_names add column changed_at timestamptz; -- null until the first change, so a slip can be put right at once

create function public.change_name(player uuid, new_name text, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  current_name text;
  last_change timestamptz;
begin
  -- the lock lets two requests of the same player through only one after the other
  select idea_names.name, idea_names.changed_at into current_name, last_change
  from public.idea_names where idea_names.player_id = player for update;
  if current_name is null then return jsonb_build_object('trouble', 'no_name'); end if;
  if current_name = new_name then return jsonb_build_object('name', current_name); end if;
  if last_change > now() - interval '7 days' then return jsonb_build_object('trouble', 'too_soon'); end if;
  if not public.use_up(player, 'change', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  begin
    update public.idea_names set name = new_name, changed_at = now() where idea_names.player_id = player;
  exception when unique_violation then
    return jsonb_build_object('trouble', 'name_taken');
  end;
  return jsonb_build_object('name', new_name);
end;
$$;

revoke all on function public.change_name(uuid, text, int) from public, anon, authenticated, service_role;
grant execute on function public.change_name(uuid, text, int) to service_role;
