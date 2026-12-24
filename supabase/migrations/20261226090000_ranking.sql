-- Two rankings: who has most people, and who has most gold. As before, only the server comes here, with the role service_role.

-- One row for every kingdom that has been saved since then, also for those who have not joined: whether a kingdom can be real
-- shows only when its saves are compared (lib/ranking-rules.mjs). Nobody sees a row before its player has joined.
create table public.ranking (
  player_id uuid primary key references auth.users (id) on delete cascade,
  is_joined boolean not null default false,
  is_hidden boolean not null default false, -- by an admin; it stays when the player leaves and joins again
  gold bigint, -- these three are from the last save that can be real
  people bigint,
  day bigint,
  trouble text check (trouble in ('marked', 'impossible')), -- why the last save is not ranked
  notes jsonb -- what the next save is compared with
);
alter table public.ranking enable row level security;

-- What the server has noted about the last saves. "wasMarked" is for a kingdom that was saved before there were notes.
create function public.find_ranking_notes(player uuid) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'isKnown', exists (select 1 from public.ranking where ranking.player_id = player and ranking.notes is not null),
    'notes', (select ranking.notes from public.ranking where ranking.player_id = player),
    'wasMarked', coalesce((select saves.kingdom -> 'panelChanges' is not null from public.saves where saves.player_id = player), false)
  );
$$;

-- "result" is what judge() in lib/ranking-rules.mjs returned. Two saves can be judged at the same moment: the one that does
-- not know the mark of the admin panel yet must not wipe it out.
create function public.note_ranking(player uuid, result jsonb) returns void
language sql volatile security invoker set search_path = ''
as $$
  insert into public.ranking (player_id, gold, people, day, trouble, notes)
  values (player, (result ->> 'gold')::bigint, (result ->> 'people')::bigint, (result ->> 'day')::bigint, result ->> 'trouble', result -> 'notes')
  on conflict (player_id) do update
  set gold = excluded.gold, people = excluded.people, day = excluded.day, trouble = excluded.trouble, notes = excluded.notes
  where ranking.notes ->> 'markedAt' is null or excluded.notes ->> 'markedAt' is not null;
$$;

-- The save and what the ranking says about it are written together, or neither of them. Without a result only the save is.
create function public.write_judged_save(player uuid, new_kingdom json, new_saved_at bigint, base_saved_at bigint, result jsonb) returns boolean
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  if not public.write_save(player, new_kingdom, new_saved_at, base_saved_at) then return false; end if;
  if result is not null then perform public.note_ranking(player, result); end if;
  return true;
end;
$$;

-- ---- reading
-- Everybody who is shown. The same amount on the same day is the same place.
create function public.ranked_kingdoms(by_gold boolean) returns table (player_id uuid, name text, amount bigint, day bigint, place bigint)
language sql stable security invoker set search_path = ''
as $$
  with shown as (
    select ranking.player_id, idea_names.name, case when by_gold then ranking.gold else ranking.people end as amount, ranking.day
    from public.ranking join public.idea_names on idea_names.player_id = ranking.player_id
    where ranking.is_joined and not ranking.is_hidden and ranking.trouble is null and ranking.gold is not null
  )
  select shown.player_id, shown.name, shown.amount, shown.day, rank() over (order by shown.amount desc, shown.day) from shown;
$$;

-- The first ones, and the reader's own place when it is further down. Never a player's id.
create function public.find_ranked(by_gold boolean, reader uuid, most int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  with ranked as (
    select *, row_number() over (order by kingdoms.place, kingdoms.name) as line from public.ranked_kingdoms(by_gold) as kingdoms
  )
  select coalesce(
    jsonb_agg(
      jsonb_build_object('place', ranked.place, 'name', ranked.name, 'amount', ranked.amount, 'day', ranked.day, 'isMine', ranked.player_id is not distinct from reader)
      order by ranked.line
    ), '[]'::jsonb)
  from ranked where ranked.line <= most or ranked.player_id = reader;
$$;

-- { people, gold } for everybody; "mine" only for somebody who is signed in, and "hidden" only for an admin.
create function public.find_rankings(reader uuid, with_hidden boolean, most int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'people', public.find_ranked(false, reader, most),
    'gold', public.find_ranked(true, reader, most),
    'mine', case when reader is null then null else jsonb_build_object(
      'name', public.find_idea_name(reader),
      'isJoined', exists (select 1 from public.ranking where ranking.player_id = reader and ranking.is_joined),
      'isHidden', exists (select 1 from public.ranking where ranking.player_id = reader and ranking.is_hidden),
      'isSaved', exists (select 1 from public.saves where saves.player_id = reader),
      'trouble', (select ranking.trouble from public.ranking where ranking.player_id = reader)
    ) end,
    'hidden', case when with_hidden then coalesce(
      (select jsonb_agg(idea_names.name order by lower(idea_names.name))
       from public.ranking join public.idea_names on idea_names.player_id = ranking.player_id where ranking.is_hidden),
      '[]'::jsonb) end
  );
$$;

-- ---- changes; each answers with { trouble } when it did nothing
-- "result" is about the save that is there already. It counts only when no later save has been noted.
create function public.join_ranking(player uuid, new_name text, result jsonb, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  name_trouble text;
begin
  if not public.use_up(player, 'change', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  name_trouble := public.name_trouble(player, new_name);
  if name_trouble is not null then return jsonb_build_object('trouble', name_trouble); end if;
  insert into public.ranking (player_id) values (player) on conflict do nothing;
  perform 1 from public.ranking where ranking.player_id = player and ranking.notes is null for update;
  if found and result is not null then perform public.note_ranking(player, result); end if;
  update public.ranking set is_joined = true where ranking.player_id = player;
  return '{}'::jsonb;
end;
$$;

create function public.leave_ranking(player uuid) returns jsonb
language sql volatile security invoker set search_path = ''
as $$
  update public.ranking set is_joined = false where ranking.player_id = player;
  select '{}'::jsonb;
$$;

-- For admins. They know a player only by the nickname.
create function public.hide_ranked(wanted_name text, hidden boolean) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  update public.ranking set is_hidden = hidden
  from public.idea_names where idea_names.player_id = ranking.player_id and idea_names.name = wanted_name;
  if found then return '{}'::jsonb; end if;
  return jsonb_build_object('trouble', 'gone');
end;
$$;

-- ---- the same two locks as on the saves
revoke all on table public.ranking from public, anon, authenticated, service_role;
grant select, insert, update, delete on table public.ranking to service_role;

revoke all on function
  public.find_ranking_notes(uuid),
  public.note_ranking(uuid, jsonb),
  public.write_judged_save(uuid, json, bigint, bigint, jsonb),
  public.ranked_kingdoms(boolean),
  public.find_ranked(boolean, uuid, int),
  public.find_rankings(uuid, boolean, int),
  public.join_ranking(uuid, text, jsonb, int),
  public.leave_ranking(uuid),
  public.hide_ranked(text, boolean)
from public, anon, authenticated, service_role;
grant execute on function
  public.find_ranking_notes(uuid),
  public.note_ranking(uuid, jsonb),
  public.write_judged_save(uuid, json, bigint, bigint, jsonb),
  public.ranked_kingdoms(boolean),
  public.find_ranked(boolean, uuid, int),
  public.find_rankings(uuid, boolean, int),
  public.join_ranking(uuid, text, jsonb, int),
  public.leave_ranking(uuid),
  public.hide_ranked(text, boolean)
to service_role;
