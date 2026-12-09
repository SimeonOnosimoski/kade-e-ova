-- ─────────────────────────────────────────────────────────────────────────────
-- 0003 — leaderboard views run with the caller's permissions
--
-- Why: a PostgreSQL view is executed with the privileges of its owner, not the
-- caller. Both leaderboard views were created by the migration role, so they
-- read `daily_player_results` and `profiles` with the owner's rights and bypass
-- the RLS policies on those tables. Today that leaks nothing — both tables have
-- `using (true)` SELECT policies — but it means the views will silently ignore
-- any future policy that narrows those reads.
--
-- `security_invoker = true` makes the view respect the querying role's RLS, so
-- the policies are the single source of truth for what a client can see.
--
-- This migration is ADDITIVE: it recreates the two views with the same
-- definition and adds the option. No data or grant changes.
-- ─────────────────────────────────────────────────────────────────────────────

create or replace view public.daily_leaderboard
with (security_invoker = true) as
select
  r.day_number,
  r.player_id,
  p.display_name,
  r.total_score,
  r.total_distance_km,
  r.rounds_completed
from public.daily_player_results r
join public.profiles p on p.id = r.player_id
where r.rounds_completed = 3
order by r.total_score desc, r.total_distance_km asc;

create or replace view public.weekly_leaderboard
with (security_invoker = true) as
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
