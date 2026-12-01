-- ─────────────────────────────────────────────────────────────────────────────
-- КАДЕ Е ОВА? 🇲🇰 — initial schema
-- Players (anonymous auth), challenge content, server-validated results,
-- daily/weekly leaderboards, achievements. Run via Supabase SQL editor or
-- `supabase db push`.
-- ─────────────────────────────────────────────────────────────────────────────

-- Profiles -------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Играч',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles are readable by everyone"
  on public.profiles for select using (true);

-- Display name changes go through the security-definer function below;
-- no direct UPDATE policy is granted.

create or replace function public.handle_new_user ()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, 'Играч ' || left(new.id::text, 4))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user ();

create or replace function public.update_display_name (new_name text)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if auth.uid () is null then
    raise exception 'not authenticated';
  end if;
  if length(btrim(new_name)) < 2 or length(btrim(new_name)) > 24 then
    raise exception 'invalid display name';
  end if;
  update public.profiles set display_name = btrim(new_name) where id = auth.uid ();
end;
$$;

revoke all on function public.update_display_name (text) from anon;
grant execute on function public.update_display_name (text) to authenticated;

-- Challenge content (coordinates are NOT exposed to clients) -----------------

create table if not exists public.daily_challenges (
  day_number integer primary key,
  challenge_date date not null,
  week_start date not null
);

alter table public.daily_challenges enable row level security;

create policy "daily challenge metadata is public"
  on public.daily_challenges for select using (true);

create table if not exists public.challenge_locations (
  day_number integer not null references public.daily_challenges (day_number) on delete cascade,
  round_index integer not null check (round_index in (0, 1, 2)),
  challenge_id text not null,
  name_mk text not null,
  name_en text,
  lat double precision not null,
  lng double precision not null,
  hints text[] not null check (array_length (hints, 1) = 3),
  description text not null,
  image_url text not null,
  image_alt text,
  image_author text not null,
  image_license text not null,
  image_source_url text not null,
  sources text[] not null default '{}',
  primary key (day_number, round_index)
);

alter table public.challenge_locations enable row level security;

-- No SELECT policy on purpose: coordinates/answers are never readable from
-- the browser. The Edge Function uses the service role (bypasses RLS).

-- Round submissions (written only by the Edge Function) ----------------------

create table if not exists public.player_round_results (
  id bigint generated always as identity primary key,
  player_id uuid not null references public.profiles (id) on delete cascade,
  day_number integer not null references public.daily_challenges (day_number),
  round_index integer not null check (round_index between 0 and 2),
  guess_lat double precision not null,
  guess_lng double precision not null,
  distance_km double precision not null check (distance_km >= 0),
  hints_used integer not null check (hints_used between 0 and 3),
  hint_penalty integer not null check (hint_penalty between 0 and 800),
  score integer not null check (score between 0 and 5000),
  submitted_at timestamptz not null default now(),
  -- Enforces exactly one official submission per player per round per day.
  unique (player_id, day_number, round_index)
);

create index if not exists idx_round_results_day
  on public.player_round_results (day_number);

alter table public.player_round_results enable row level security;

create policy "players can read their own round results"
  on public.player_round_results for select using (player_id = auth.uid ());
-- No INSERT/UPDATE/DELETE policies: only the service role writes.

-- Aggregated daily result per player (maintained by the Edge Function) -------

create table if not exists public.daily_player_results (
  player_id uuid not null references public.profiles (id) on delete cascade,
  day_number integer not null references public.daily_challenges (day_number),
  total_score integer not null default 0 check (total_score between 0 and 15000),
  total_distance_km double precision not null default 0,
  hints_used integer not null default 0,
  rounds_completed integer not null default 0 check (rounds_completed between 0 and 3),
  completed_at timestamptz,
  primary key (player_id, day_number)
);

alter table public.daily_player_results enable row level security;

create policy "daily results are readable by everyone"
  on public.daily_player_results for select using (true);
-- No write policies: only the service role writes.

-- Achievements ---------------------------------------------------------------

create table if not exists public.player_achievements (
  player_id uuid not null references public.profiles (id) on delete cascade,
  achievement_id text not null,
  unlocked_at timestamptz not null default now(),
  primary key (player_id, achievement_id)
);

alter table public.player_achievements enable row level security;

create policy "achievements are readable by everyone"
  on public.player_achievements for select using (true);
-- Writes via service role only.

-- Leaderboard views ----------------------------------------------------------

create or replace view public.daily_leaderboard as
select
  r.day_number,
  r.player_id,
  p.display_name,
  r.total_score,
  r.total_distance_km,
  r.hints_used,
  r.rounds_completed
from public.daily_player_results r
join public.profiles p on p.id = r.player_id
where r.rounds_completed = 3
order by r.total_score desc, r.total_distance_km asc, r.hints_used asc;

create or replace view public.weekly_leaderboard as
select
  (c.challenge_date - (extract (isodow from c.challenge_date)::int - 1))::date as week_start,
  r.player_id,
  p.display_name,
  sum (r.total_score)::int as total_score,
  count (*)::int as days_completed
from public.daily_player_results r
join public.daily_challenges c on c.day_number = r.day_number
join public.profiles p on p.id = r.player_id
where r.rounds_completed = 3
group by 1, 2, 3
order by total_score desc, days_completed desc;

grant select on public.daily_leaderboard to anon, authenticated;
grant select on public.weekly_leaderboard to anon, authenticated;
