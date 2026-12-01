-- ─────────────────────────────────────────────────────────────────────────────
-- 0002 — minimum PostgreSQL grants for the service_role (secret API key)
--
-- Why: modern Supabase secret keys map to the `service_role` Postgres role.
-- That role bypasses RLS, but TABLE-LEVEL grants are still enforced by
-- PostgreSQL. 0001_init.sql created the tables without granting service_role
-- any table privileges, so `npm run supabase:sync` failed with
-- "permission denied for table daily_challenges".
--
-- This migration is ADDITIVE: idempotent GRANT statements only.
-- No RLS changes, no new policies, no anon/authenticated access, no DDL.
-- ─────────────────────────────────────────────────────────────────────────────

-- The schema itself must be usable (usually already granted by Supabase
-- defaults; idempotent if so).
grant usage on schema public to service_role;

-- ── Content sync (scripts/sync-challenges.ts → npm run supabase:sync) ────────
-- Upsert = INSERT ... ON CONFLICT DO UPDATE with RETURNING:
-- requires SELECT + INSERT + UPDATE. DELETE is NOT needed.
grant select, insert, update on public.daily_challenges to service_role;
grant select, insert, update on public.challenge_locations to service_role;

-- ── Edge Function submit-round (server-side scoring path) ────────────────────
-- Reads the round's coordinates before the player's guess is scored.
grant select on public.challenge_locations to service_role;

-- Inserts one round result per submission (unique constraint enforces the
-- single official attempt), then SELECTs the day's rows to re-aggregate.
grant select, insert on public.player_round_results to service_role;
-- The bigint identity primary key uses this sequence.
grant usage, select on sequence public.player_round_results_id_seq to service_role;

-- Aggregated daily totals (upsert with onConflict "player_id,day_number"),
-- then SELECT for the streak calculation.
grant select, insert, update on public.daily_player_results to service_role;

-- Streak achievements (upsert with onConflict "player_id,achievement_id").
grant select, insert, update on public.player_achievements to service_role;

-- NOT granted (on purpose):
--  * profiles            — created by the on_auth_user_created trigger
--                          (security definer) and updated via
--                          update_display_name() (security definer);
--                          no direct service_role SQL writes in code.
--  * any DELETE          — no code path deletes rows.
--  * anon / authenticated — their read access stays exactly as in 0001.
