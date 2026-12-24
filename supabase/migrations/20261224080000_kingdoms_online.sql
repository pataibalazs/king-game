-- The kingdoms of players who want to go on ruling on another device.
-- The smallest login there is: a player name and a password, no e-mail address.
-- The tables live in a schema that the API does not show. The page can only call the four functions at the end.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create schema king;

create table king.players (
  id bigint generated always as identity primary key,
  name text not null,
  name_key text not null unique, -- the name in small letters: "Bela" and "bela" are the same king
  password text not null, -- bcrypt
  misses integer not null default 0, -- wrong passwords since the last right one
  locked_until timestamptz not null default '-infinity',
  created_at timestamptz not null default now()
);

create table king.sessions (
  token_hash bytea primary key, -- the token itself is only in the player's browser
  player bigint not null references king.players on delete cascade,
  expires_at timestamptz not null default now() + interval '90 days'
);
create index sessions_player on king.sessions (player);

create table king.saves (
  player bigint primary key references king.players on delete cascade,
  version integer not null default 1, -- goes up with every save, so that two devices do not write over each other
  save text not null check (octet_length(save) <= 300000), -- the page packs it, about 20 000 letters after a month of ruling
  day integer not null,
  gold bigint not null,
  saved_at timestamptz not null default now()
);

-- Who knocked lately, so that nobody can try passwords or make players without end. Only a digest of the address, for an hour.
create table king.knocks (
  address bytea not null,
  kind text not null,
  at timestamptz not null default now()
);
create index knocks_address on king.knocks (address, kind, at);

alter table king.players enable row level security;
alter table king.sessions enable row level security;
alter table king.saves enable row level security;
alter table king.knocks enable row level security;
revoke all on schema king from public;

-- ---- helpers, not reachable from outside
create function king.hash_of(token text) returns bytea language sql immutable set search_path = '' as $$
  select extensions.digest(token, 'sha256')
$$;

create function king.player_of(token text) returns bigint language sql stable set search_path = '' as $$
  select player from king.sessions where token_hash = king.hash_of(token) and expires_at > now()
$$;

-- Counts this knock and says whether there were too many from the same address within an hour.
create function king.is_crowded(what text, most integer) returns boolean language plpgsql set search_path = '' as $$
declare
  headers json := nullif(current_setting('request.headers', true), '')::json;
  from_address bytea := king.hash_of(coalesce(headers ->> 'cf-connecting-ip', headers ->> 'x-forwarded-for', ''));
begin
  delete from king.knocks where at < now() - interval '1 hour';
  insert into king.knocks (address, kind) values (from_address, what);
  return (select count(*) > most from king.knocks where address = from_address and kind = what);
end
$$;

-- ---- what the page can call. Problems come back as {"error": ...}: an exception would undo the counting of the wrong passwords.

-- One door for everybody. An unknown name is only written down when the player says so with is_new.
create function public.king_enter(player_name text, pass text, is_new boolean default false) returns json
language plpgsql security definer set search_path = '' as $$
declare
  clean_name text := regexp_replace(btrim(player_name), '\s+', ' ', 'g');
  someone king.players;
  token text;
begin
  if clean_name is null or char_length(clean_name) not between 2 and 20 or clean_name ~ '[[:cntrl:]<>]' then return json_build_object('error', 'name'); end if;
  if pass is null or char_length(pass) < 6 or octet_length(pass) > 72 then return json_build_object('error', 'password'); end if; -- bcrypt reads 72 bytes
  if king.is_crowded('enter', 60) then return json_build_object('error', 'crowded'); end if;

  select * into someone from king.players where name_key = lower(clean_name) for update;
  if found then
    if someone.locked_until > now() then return json_build_object('error', 'locked', 'seconds', ceil(extract(epoch from someone.locked_until - now()))); end if;
    if someone.password <> extensions.crypt(pass, someone.password) then
      update king.players set misses = misses + 1, locked_until = case when misses >= 4 then now() + interval '1 minute' * least(power(2, misses - 4), 15) else locked_until end where id = someone.id;
      return json_build_object('error', 'wrong');
    end if;
    update king.players set misses = 0 where id = someone.id;
  else
    if not is_new then return json_build_object('error', 'unknown'); end if;
    if king.is_crowded('new', 10) then return json_build_object('error', 'crowded'); end if;
    insert into king.players (name, name_key, password) values (clean_name, lower(clean_name), extensions.crypt(pass, extensions.gen_salt('bf', 10)))
      on conflict (name_key) do nothing returning * into someone;
    if not found then return json_build_object('error', 'wrong'); end if; -- somebody took the name this very moment
  end if;

  delete from king.sessions where expires_at < now();
  token := encode(extensions.gen_random_bytes(32), 'hex');
  insert into king.sessions (token_hash, player) values (king.hash_of(token), someone.id);
  return json_build_object('token', token, 'name', someone.name);
end
$$;

-- The kingdom of the player. The save itself comes only when it is newer than the one the page knows.
create function public.king_load(token text, known integer default 0) returns json
language plpgsql security definer set search_path = '' as $$
declare
  who bigint := king.player_of(token);
  kept king.saves;
begin
  if who is null then return json_build_object('error', 'left'); end if;
  update king.sessions set expires_at = now() + interval '90 days' where token_hash = king.hash_of(token);
  select * into kept from king.saves where player = who;
  if not found then return json_build_object('version', 0); end if;
  return json_build_object('version', kept.version, 'day', kept.day, 'gold', kept.gold, 'saved_at', kept.saved_at, 'save', case when kept.version <> known then kept.save end);
end
$$;

-- Writes the kingdom down, but only over the one that the page knows.
create function public.king_store(token text, known integer, new_save text, new_day integer, new_gold bigint) returns json
language plpgsql security definer set search_path = '' as $$
declare
  who bigint := king.player_of(token);
  kept king.saves;
begin
  if who is null then return json_build_object('error', 'left'); end if;
  if new_save is null or octet_length(new_save) > 300000 then return json_build_object('error', 'too_big'); end if;
  if known = 0 then
    insert into king.saves (player, save, day, gold) values (who, new_save, new_day, new_gold) on conflict (player) do nothing returning * into kept;
  else
    update king.saves set version = version + 1, save = new_save, day = new_day, gold = new_gold, saved_at = now() where player = who and version = known returning * into kept;
  end if;
  if found then return json_build_object('version', kept.version); end if;
  return json_build_object('error', 'newer');
end
$$;

create function public.king_leave(token text) returns void
language sql security definer set search_path = '' as $$
  delete from king.sessions where token_hash = king.hash_of(token)
$$;

revoke execute on all functions in schema king from public;
revoke execute on function public.king_enter(text, text, boolean), public.king_load(text, integer), public.king_store(text, integer, text, integer, bigint), public.king_leave(text) from public, authenticated;
grant execute on function public.king_enter(text, text, boolean), public.king_load(text, integer), public.king_store(text, integer, text, integer, bigint), public.king_leave(text) to anon;
