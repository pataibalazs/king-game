-- Every player has a named kingdom, and the ranking shows all of them under these names. As before, only the server comes here,
-- with the role service_role. Nothing that is here already is changed or taken away: until the new game is online the old one
-- goes on with find_rankings, join_ranking, leave_ranking and hide_ranked, and it can come back at any time.

-- Chosen by the player, and it has nothing to do with the Google account or with the nickname on the page of the ideas.
create table public.kingdom_names (
  player_id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 24),
  name_key text not null unique, -- the same for names that differ only in capital letters, see lib/kingdom-name.mjs
  changed_at timestamptz -- null until the first change, so a slip can be put right at once
);
alter table public.kingdom_names enable row level security;

create function public.find_kingdom_name(player uuid) returns text
language sql stable security invoker set search_path = ''
as $$
  select kingdom_names.name from public.kingdom_names where kingdom_names.player_id = player;
$$;

-- The first name or another one; answers with { name }, or with { trouble } when it did nothing. "result" is what judge() says
-- about the save that is there already. It counts only when no save has been noted yet: a kingdom from before the ranking.
create function public.name_kingdom(player uuid, new_name text, new_key text, result jsonb, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  current_name text;
  last_change timestamptz;
begin
  if not public.use_up(player, 'change', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  insert into public.kingdom_names (player_id, name, name_key) values (player, new_name, new_key) on conflict do nothing;
  -- the lock lets two requests of the same player through only one after the other
  select kingdom_names.name, kingdom_names.changed_at into current_name, last_change
  from public.kingdom_names where kingdom_names.player_id = player for update;
  if current_name is null then return jsonb_build_object('trouble', 'kingdom_name_taken'); end if;
  if current_name <> new_name then
    if last_change > now() - interval '1 day' then return jsonb_build_object('trouble', 'kingdom_name_too_soon'); end if;
    begin
      update public.kingdom_names set name = new_name, name_key = new_key, changed_at = now() where kingdom_names.player_id = player;
    exception when unique_violation then
      return jsonb_build_object('trouble', 'kingdom_name_taken');
    end;
  end if;
  insert into public.ranking (player_id) values (player) on conflict do nothing;
  perform 1 from public.ranking where ranking.player_id = player and ranking.notes is null for update;
  if found and result is not null then perform public.note_ranking(player, result); end if;
  return jsonb_build_object('name', new_name);
end;
$$;

-- ---- the ranking. "is_joined" counts for nothing any more; "is_hidden" does, also for those whom an admin has hidden before.
create function public.named_kingdoms(by_gold boolean) returns table (player_id uuid, name text, amount bigint, day bigint, place bigint)
language sql stable security invoker set search_path = ''
as $$
  with shown as (
    select ranking.player_id, kingdom_names.name, case when by_gold then ranking.gold else ranking.people end as amount, ranking.day
    from public.ranking join public.kingdom_names on kingdom_names.player_id = ranking.player_id
    where not ranking.is_hidden and ranking.trouble is null and ranking.gold is not null
  )
  select shown.player_id, shown.name, shown.amount, shown.day, rank() over (order by shown.amount desc, shown.day) from shown;
$$;

-- The first ones, and the reader's own place when it is further down. Never a player's id.
create function public.find_named(by_gold boolean, reader uuid, most int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  with ranked as (
    select *, row_number() over (order by kingdoms.place, kingdoms.name) as line from public.named_kingdoms(by_gold) as kingdoms
  )
  select coalesce(
    jsonb_agg(
      jsonb_build_object('place', ranked.place, 'name', ranked.name, 'amount', ranked.amount, 'day', ranked.day, 'isMine', ranked.player_id is not distinct from reader)
      order by ranked.line
    ), '[]'::jsonb)
  from ranked where ranked.line <= most or ranked.player_id = reader;
$$;

-- { people, gold } for everybody; "mine" only for somebody who is signed in, and "hidden" only for an admin.
create function public.find_kingdom_rankings(reader uuid, with_hidden boolean, most int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'people', public.find_named(false, reader, most),
    'gold', public.find_named(true, reader, most),
    'mine', case when reader is null then null else jsonb_build_object(
      'name', public.find_kingdom_name(reader),
      'isHidden', exists (select 1 from public.ranking where ranking.player_id = reader and ranking.is_hidden),
      'isSaved', exists (select 1 from public.saves where saves.player_id = reader),
      'trouble', (select ranking.trouble from public.ranking where ranking.player_id = reader)
    ) end,
    'hidden', case when with_hidden then coalesce(
      (select jsonb_agg(kingdom_names.name order by kingdom_names.name_key)
       from public.ranking join public.kingdom_names on kingdom_names.player_id = ranking.player_id where ranking.is_hidden),
      '[]'::jsonb) end
  );
$$;

-- For admins, who know a player only by the name of the kingdom.
create function public.hide_kingdom(wanted_name text, hidden boolean) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  update public.ranking set is_hidden = hidden
  from public.kingdom_names where kingdom_names.player_id = ranking.player_id and kingdom_names.name = wanted_name;
  if found then return '{}'::jsonb; end if;
  return jsonb_build_object('trouble', 'gone');
end;
$$;

-- ---- the same two locks as on the saves
revoke all on table public.kingdom_names from public, anon, authenticated, service_role;
grant select, insert, update, delete on table public.kingdom_names to service_role;

revoke all on function
  public.find_kingdom_name(uuid),
  public.name_kingdom(uuid, text, text, jsonb, int),
  public.named_kingdoms(boolean),
  public.find_named(boolean, uuid, int),
  public.find_kingdom_rankings(uuid, boolean, int),
  public.hide_kingdom(text, boolean)
from public, anon, authenticated, service_role;
grant execute on function
  public.find_kingdom_name(uuid),
  public.name_kingdom(uuid, text, text, jsonb, int),
  public.named_kingdoms(boolean),
  public.find_named(boolean, uuid, int),
  public.find_kingdom_rankings(uuid, boolean, int),
  public.hide_kingdom(text, boolean)
to service_role;
