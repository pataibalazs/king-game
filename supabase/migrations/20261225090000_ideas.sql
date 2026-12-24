-- What players think of the game: ideas, answers and votes. As before, only the server comes here, with the role service_role.

-- The only name that others see. It is chosen by the player and has nothing to do with the Google account.
create table public.idea_names (
  player_id uuid primary key references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 20),
  changed_at timestamptz -- null until the first change, so a slip can be put right at once
);
create unique index idea_names_once on public.idea_names (lower(name));

create table public.ideas (
  id bigint generated always as identity primary key,
  player_id uuid not null references public.idea_names (player_id) on delete cascade,
  words text not null check (char_length(words) between 1 and 1000),
  written_at timestamptz not null default now(),
  is_edited boolean not null default false,
  is_done boolean not null default false,
  is_hidden boolean not null default false
);
create index ideas_player on public.ideas (player_id);

create table public.idea_answers (
  id bigint generated always as identity primary key,
  idea_id bigint not null references public.ideas (id) on delete cascade,
  player_id uuid not null references public.idea_names (player_id) on delete cascade,
  words text not null check (char_length(words) between 1 and 1000),
  written_at timestamptz not null default now(),
  is_edited boolean not null default false,
  is_hidden boolean not null default false
);
create index idea_answers_idea on public.idea_answers (idea_id, id);
create index idea_answers_player on public.idea_answers (player_id);

create table public.idea_votes (
  idea_id bigint not null references public.ideas (id) on delete cascade,
  player_id uuid not null references auth.users (id) on delete cascade,
  primary key (idea_id, player_id)
);
create index idea_votes_player on public.idea_votes (player_id);

-- How often somebody did something today. Deleting an idea does not give the day's place back.
create table public.idea_uses (
  player_id uuid not null references auth.users (id) on delete cascade,
  what text not null check (what in ('idea', 'answer', 'change', 'deletion')),
  day date not null,
  uses int not null,
  primary key (player_id, what)
);

alter table public.idea_names enable row level security;
alter table public.ideas enable row level security;
alter table public.idea_answers enable row level security;
alter table public.idea_votes enable row level security;
alter table public.idea_uses enable row level security;

-- ---- what a reader gets: never a player's id
create function public.show_answer(answer public.idea_answers, reader uuid) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'id', answer.id, 'words', answer.words, 'writtenAt', answer.written_at,
    'name', (select idea_names.name from public.idea_names where idea_names.player_id = answer.player_id),
    'isEdited', answer.is_edited, 'isHidden', answer.is_hidden, 'isMine', answer.player_id is not distinct from reader
  );
$$;

-- The last answers before a certain one (or before the end), the oldest of them first.
create function public.find_answers(wanted_idea bigint, before_id bigint, reader uuid, with_hidden boolean, most int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  with last_ones as (
    select answers.id, public.show_answer(answers, reader) as shown
    from public.idea_answers as answers join public.ideas on ideas.id = answers.idea_id
    where answers.idea_id = wanted_idea
      and (before_id is null or answers.id < before_id)
      and (with_hidden or not (answers.is_hidden or ideas.is_hidden))
    order by answers.id desc limit most
  )
  select coalesce(jsonb_agg(last_ones.shown order by last_ones.id), '[]'::jsonb) from last_ones;
$$;

create function public.show_idea(idea public.ideas, reader uuid, with_hidden boolean, most_answers int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'id', idea.id, 'words', idea.words, 'writtenAt', idea.written_at,
    'name', (select idea_names.name from public.idea_names where idea_names.player_id = idea.player_id),
    'isEdited', idea.is_edited, 'isDone', idea.is_done, 'isHidden', idea.is_hidden,
    'isMine', idea.player_id is not distinct from reader,
    'votes', (select count(*) from public.idea_votes where idea_votes.idea_id = idea.id),
    'isVoted', exists (select 1 from public.idea_votes where idea_votes.idea_id = idea.id and idea_votes.player_id = reader),
    'answerCount', (select count(*) from public.idea_answers where idea_answers.idea_id = idea.id and (with_hidden or not idea_answers.is_hidden)),
    'answers', public.find_answers(idea.id, null, reader, with_hidden, most_answers)
  );
$$;

-- One page: { ideas, next }. "next" is the place of the last idea, and null on the last page.
-- By votes, what is done already comes after everything else.
create function public.find_ideas(by_votes boolean, after_rank bigint, after_id bigint, reader uuid, with_hidden boolean, most int, most_answers int) returns jsonb
language sql stable security invoker set search_path = ''
as $$
  with ranked as (
    select ideas.id, case
      when not by_votes then 0
      when ideas.is_done then -1
      else (select count(*) from public.idea_votes where idea_votes.idea_id = ideas.id)
    end as rank
    from public.ideas where with_hidden or not ideas.is_hidden
  ), following as (
    select ranked.id, ranked.rank, row_number() over (order by ranked.rank desc, ranked.id desc) as place
    from ranked where after_id is null or (ranked.rank, ranked.id) < (after_rank, after_id)
    order by place limit most + 1
  )
  select jsonb_build_object(
    'ideas', coalesce(
      (select jsonb_agg(public.show_idea(ideas, reader, with_hidden, most_answers) order by following.place)
       from following join public.ideas on ideas.id = following.id where following.place <= most),
      '[]'::jsonb),
    'next', (select jsonb_build_object('rank', following.rank, 'id', following.id)
      from following where following.place = most and exists (select 1 from following as more where more.place > most))
  );
$$;

create function public.find_idea_name(player uuid) returns text
language sql stable security invoker set search_path = ''
as $$
  select idea_names.name from public.idea_names where idea_names.player_id = player;
$$;

-- ---- changes; each answers with { trouble } when it did nothing
-- Counts and checks in one statement, so many requests at the same moment cannot get past the limit.
create function public.use_up(player uuid, wanted text, most int) returns boolean
language sql volatile security invoker set search_path = ''
as $$
  with used as (
    insert into public.idea_uses (player_id, what, day, uses)
    values (player, wanted, (now() at time zone 'utc')::date, 1)
    on conflict (player_id, what) do update
    set uses = case when idea_uses.day = excluded.day then idea_uses.uses + 1 else 1 end, day = excluded.day
    where idea_uses.day <> excluded.day or idea_uses.uses < most
    returning 1
  )
  select exists (select 1 from used);
$$;

-- Keeps the name of the first time. Null when the player has a name now.
create function public.name_trouble(player uuid, new_name text) returns text
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  if public.find_idea_name(player) is not null then return null; end if;
  if new_name is null then return 'name_needed'; end if;
  insert into public.idea_names (player_id, name) values (player, new_name) on conflict do nothing;
  if public.find_idea_name(player) is null then return 'name_taken'; end if;
  return null;
end;
$$;

-- Ideas and answers only point to the name, so the earlier ones show the new one as well.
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

create function public.write_idea(player uuid, new_name text, new_words text, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  trouble text;
  written public.ideas;
begin
  trouble := public.name_trouble(player, new_name);
  if trouble is not null then return jsonb_build_object('trouble', trouble); end if;
  if not public.use_up(player, 'idea', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  insert into public.ideas (player_id, words) values (player, new_words) returning * into written;
  return jsonb_build_object('idea', public.show_idea(written, player, false, 0));
end;
$$;

create function public.write_answer(player uuid, new_name text, wanted_idea bigint, new_words text, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  trouble text;
  written public.idea_answers;
begin
  perform 1 from public.ideas where ideas.id = wanted_idea and not ideas.is_hidden for key share;
  if not found then return jsonb_build_object('trouble', 'gone'); end if;
  trouble := public.name_trouble(player, new_name);
  if trouble is not null then return jsonb_build_object('trouble', trouble); end if;
  if not public.use_up(player, 'answer', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  insert into public.idea_answers (idea_id, player_id, words) values (wanted_idea, player, new_words) returning * into written;
  return jsonb_build_object('answer', public.show_answer(written, player));
end;
$$;

create function public.vote_for_idea(player uuid, wanted_idea bigint, is_on boolean, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  perform 1 from public.ideas where ideas.id = wanted_idea and not ideas.is_hidden for key share;
  if not found then return jsonb_build_object('trouble', 'gone'); end if;
  if not public.use_up(player, 'change', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  if is_on then
    insert into public.idea_votes (idea_id, player_id) values (wanted_idea, player) on conflict do nothing;
  else
    delete from public.idea_votes where idea_votes.idea_id = wanted_idea and idea_votes.player_id = player;
  end if;
  return jsonb_build_object('votes', (select count(*) from public.idea_votes where idea_votes.idea_id = wanted_idea));
end;
$$;

-- Nobody can change the words of somebody else, not even an admin.
create function public.edit_idea(player uuid, wanted_idea bigint, new_words text, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  owner uuid;
begin
  select ideas.player_id into owner from public.ideas where ideas.id = wanted_idea and not ideas.is_hidden;
  if owner is null then return jsonb_build_object('trouble', 'gone'); end if;
  if owner <> player then return jsonb_build_object('trouble', 'not_yours'); end if;
  if not public.use_up(player, 'change', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  update public.ideas set words = new_words, is_edited = true where ideas.id = wanted_idea and ideas.player_id = player;
  return jsonb_build_object('words', new_words);
end;
$$;

create function public.edit_answer(player uuid, wanted_answer bigint, new_words text, most int) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
declare
  owner uuid;
begin
  select answers.player_id into owner
  from public.idea_answers as answers join public.ideas on ideas.id = answers.idea_id
  where answers.id = wanted_answer and not (answers.is_hidden or ideas.is_hidden);
  if owner is null then return jsonb_build_object('trouble', 'gone'); end if;
  if owner <> player then return jsonb_build_object('trouble', 'not_yours'); end if;
  if not public.use_up(player, 'change', most) then return jsonb_build_object('trouble', 'too_many'); end if;
  update public.idea_answers set words = new_words, is_edited = true where idea_answers.id = wanted_answer and idea_answers.player_id = player;
  return jsonb_build_object('words', new_words);
end;
$$;

create function public.remove_idea(player uuid, is_admin boolean, wanted_idea bigint) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  delete from public.ideas where ideas.id = wanted_idea and (is_admin or ideas.player_id = player);
  if found then return '{}'::jsonb; end if;
  perform 1 from public.ideas where ideas.id = wanted_idea and not ideas.is_hidden;
  return jsonb_build_object('trouble', case when found then 'not_yours' else 'gone' end);
end;
$$;

create function public.remove_answer(player uuid, is_admin boolean, wanted_answer bigint) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  delete from public.idea_answers where idea_answers.id = wanted_answer and (is_admin or idea_answers.player_id = player);
  if found then return '{}'::jsonb; end if;
  perform 1 from public.idea_answers as answers join public.ideas on ideas.id = answers.idea_id
  where answers.id = wanted_answer and not (answers.is_hidden or ideas.is_hidden);
  return jsonb_build_object('trouble', case when found then 'not_yours' else 'gone' end);
end;
$$;

-- For admins. Null leaves a mark as it is.
create function public.mark_idea(wanted_idea bigint, hidden boolean, done boolean) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  update public.ideas set is_hidden = coalesce(hidden, is_hidden), is_done = coalesce(done, is_done) where ideas.id = wanted_idea;
  if found then return '{}'::jsonb; end if;
  return jsonb_build_object('trouble', 'gone');
end;
$$;

create function public.mark_answer(wanted_answer bigint, hidden boolean) returns jsonb
language plpgsql volatile security invoker set search_path = ''
as $$
begin
  update public.idea_answers set is_hidden = hidden where idea_answers.id = wanted_answer;
  if found then return '{}'::jsonb; end if;
  return jsonb_build_object('trouble', 'gone');
end;
$$;

-- ---- the same two locks as on the saves
revoke all on table public.idea_names, public.ideas, public.idea_answers, public.idea_votes, public.idea_uses from public, anon, authenticated, service_role;
grant select, insert, update, delete on table public.idea_names, public.ideas, public.idea_answers, public.idea_votes, public.idea_uses to service_role;

revoke all on function
  public.show_answer(public.idea_answers, uuid),
  public.find_answers(bigint, bigint, uuid, boolean, int),
  public.show_idea(public.ideas, uuid, boolean, int),
  public.find_ideas(boolean, bigint, bigint, uuid, boolean, int, int),
  public.find_idea_name(uuid),
  public.use_up(uuid, text, int),
  public.name_trouble(uuid, text),
  public.change_name(uuid, text, int),
  public.write_idea(uuid, text, text, int),
  public.write_answer(uuid, text, bigint, text, int),
  public.vote_for_idea(uuid, bigint, boolean, int),
  public.edit_idea(uuid, bigint, text, int),
  public.edit_answer(uuid, bigint, text, int),
  public.remove_idea(uuid, boolean, bigint),
  public.remove_answer(uuid, boolean, bigint),
  public.mark_idea(bigint, boolean, boolean),
  public.mark_answer(bigint, boolean)
from public, anon, authenticated, service_role;
grant execute on function
  public.show_answer(public.idea_answers, uuid),
  public.find_answers(bigint, bigint, uuid, boolean, int),
  public.show_idea(public.ideas, uuid, boolean, int),
  public.find_ideas(boolean, bigint, bigint, uuid, boolean, int, int),
  public.find_idea_name(uuid),
  public.use_up(uuid, text, int),
  public.name_trouble(uuid, text),
  public.change_name(uuid, text, int),
  public.write_idea(uuid, text, text, int),
  public.write_answer(uuid, text, bigint, text, int),
  public.vote_for_idea(uuid, bigint, boolean, int),
  public.edit_idea(uuid, bigint, text, int),
  public.edit_answer(uuid, bigint, text, int),
  public.remove_idea(uuid, boolean, bigint),
  public.remove_answer(uuid, boolean, bigint),
  public.mark_idea(bigint, boolean, boolean),
  public.mark_answer(bigint, boolean)
to service_role;
