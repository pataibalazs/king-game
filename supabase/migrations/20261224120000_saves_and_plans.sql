-- Saves and day plans. Only the server of the game comes here, with the secret key (the role service_role).
-- Row level security is on and has no policy, and the public roles have no privileges: two locks on every door.

create table public.saves (
  player_id uuid primary key references auth.users (id) on delete cascade,
  kingdom json not null, -- exactly as the browser saved it
  saved_at bigint not null, -- the browser's clock in milliseconds
  updated_at timestamptz not null default now()
);

create table public.day_plans (
  day date primary key,
  guests jsonb not null, -- the names of the guests in their order, the same for every player
  updated_at timestamptz not null default now()
);

alter table public.saves enable row level security;
alter table public.day_plans enable row level security;

create function public.find_save(player uuid) returns json
language sql stable security invoker set search_path = ''
as $$
  select json_build_object('kingdom', saves.kingdom, 'savedAt', saves.saved_at)
  from public.saves where saves.player_id = player;
$$;

-- Writes only over the save that the browser knows (base_saved_at) and says whether it did.
-- The same save sent twice, after a lost answer, is fine.
create function public.write_save(player uuid, new_kingdom json, new_saved_at bigint, base_saved_at bigint) returns boolean
language sql volatile security invoker set search_path = ''
as $$
  with written as (
    insert into public.saves (player_id, kingdom, saved_at)
    values (player, new_kingdom, new_saved_at)
    on conflict (player_id) do update
    set kingdom = excluded.kingdom, saved_at = excluded.saved_at, updated_at = now()
    where saves.saved_at = base_saved_at or saves.saved_at = excluded.saved_at
    returning 1
  )
  select exists (select 1 from written);
$$;

-- { "2026-12-24": ["guest", ...], ... } with the planned days only.
create function public.find_day_plans(first_day date, last_day date) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select coalesce(jsonb_object_agg(day_plans.day::text, day_plans.guests), '{}'::jsonb)
  from public.day_plans where day_plans.day between first_day and last_day;
$$;

-- Takes the same shape; null removes a day. All of the days are written, or none of them.
create function public.write_day_plans(days jsonb) returns void
language sql volatile security invoker set search_path = ''
as $$
  delete from public.day_plans
  where day_plans.day in (select plan.key::date from jsonb_each(days) as plan where jsonb_typeof(plan.value) = 'null');

  insert into public.day_plans (day, guests)
  select plan.key::date, plan.value from jsonb_each(days) as plan where jsonb_typeof(plan.value) <> 'null'
  on conflict (day) do update set guests = excluded.guests, updated_at = now();
$$;

-- What Supabase gives to the public roles by itself is taken away, here and from everything that is made later.
revoke all on table public.saves, public.day_plans from public, anon, authenticated, service_role;
grant select, insert, update, delete on table public.saves, public.day_plans to service_role;

revoke all on function
  public.find_save(uuid),
  public.write_save(uuid, json, bigint, bigint),
  public.find_day_plans(date, date),
  public.write_day_plans(jsonb)
from public, anon, authenticated, service_role;
grant execute on function
  public.find_save(uuid),
  public.write_save(uuid, json, bigint, bigint),
  public.find_day_plans(date, date),
  public.write_day_plans(jsonb)
to service_role;

alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated;
alter default privileges revoke execute on functions from public;
