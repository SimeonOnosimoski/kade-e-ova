import type { DailyLeaderboardRow, Guess, RoundResult, WeeklyLeaderboardRow } from "./types";
import { evaluateGuess } from "./geo";
import { getSupabase, isSupabaseConfigured } from "./supabase";
import { getIdentity, setDisplayName, type PlayerIdentity } from "./storage";

/**
 * Backend adapter. Two modes:
 *  - OFFICIAL (Supabase configured): identity via anonymous auth, scores
 *    computed server-side by the `submit-round` Edge Function, leaderboards
 *    read from server-validated data only.
 *  - LOCAL (no credentials): scores computed in-browser, stored in
 *    localStorage, no online leaderboard (never fabricated locally).
 */

export interface SubmitRoundResponse {
  score: number;
  distanceKm: number;
  hintPenalty: number;
  official: boolean;
}

/** Ensure the player has an identity in the active mode. */
export async function ensurePlayer(): Promise<PlayerIdentity> {
  const identity = getIdentity();
  const supabase = getSupabase();
  if (!supabase) return identity;

  // Anonymous auth: automatic, no registration screen.
  let { data } = await supabase.auth.getUser();
  if (!data.user) {
    const { data: anon } = await supabase.auth.signInAnonymously();
    if (!anon?.user) return identity; // fall back to local mode
    data = { user: anon.user };
  }
  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", data.user.id)
    .maybeSingle();
  if (profile?.display_name && !identity.displayName) {
    setDisplayName(profile.display_name);
    return { ...identity, displayName: profile.display_name };
  }
  return identity;
}

export async function updatePlayerName(name: string): Promise<boolean> {
  setDisplayName(name);
  const supabase = getSupabase();
  if (!supabase) return true;
  const { data: userData } = await supabase.auth.getUser();
  if (!userData.user) return false;
  const { error } = await supabase.rpc("update_display_name", { new_name: name });
  return !error;
}

/**
 * Submit one round. In official mode the score is computed by the Edge
 * Function from server-side coordinates — the client never sends a score.
 */
export async function submitRoundOfficial(
  dayNumber: number,
  roundIndex: number,
  challengeId: string,
  guess: Guess,
  hintsUsed: number
): Promise<SubmitRoundResponse> {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error("Supabase is not configured");
  }
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    throw new Error("No authenticated player session");
  }
  const { data: sessionData } = await supabase.auth.getSession();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/submit-round`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionData.session?.access_token ?? ""}`,
      },
      body: JSON.stringify({
        day_number: dayNumber,
        round_index: roundIndex,
        challenge_id: challengeId,
        lat: guess.lat,
        lng: guess.lng,
        hints_used: hintsUsed,
      }),
    }
  );
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`submit-round failed: ${res.status} ${detail.slice(0, 200)}`);
  }
  const json = (await res.json()) as {
    score: number;
    distance_km: number;
    hint_penalty: number;
  };
  return {
    score: json.score,
    distanceKm: json.distance_km,
    hintPenalty: json.hint_penalty,
    official: true,
  };
}

/** Local-mode submission: same formula as the server, computed in-browser. */
export function submitRoundLocal(
  challenge: { lat: number; lng: number },
  guess: Guess,
  hintsUsed: number
): SubmitRoundResponse {
  const { distanceKm, score, hintPenalty } = evaluateGuess(challenge, guess, hintsUsed);
  return { score, distanceKm, hintPenalty, official: false };
}

/** Daily leaderboard for a day number. Empty in local mode. */
export async function fetchDailyLeaderboard(
  dayNumber: number
): Promise<{ official: boolean; rows: DailyLeaderboardRow[] }> {
  const supabase = getSupabase();
  if (!supabase) return { official: false, rows: [] };
  const { data, error } = await supabase
    .from("daily_leaderboard")
    .select("player_id, display_name, total_score, total_distance_km, hints_used, rounds_completed")
    .eq("day_number", dayNumber)
    .order("total_score", { ascending: false })
    .order("total_distance_km", { ascending: true })
    .order("hints_used", { ascending: true })
    .limit(100);
  if (error || !data) return { official: true, rows: [] };
  return {
    official: true,
    rows: data.map((r) => ({
      playerId: r.player_id,
      displayName: r.display_name,
      totalScore: r.total_score,
      totalDistanceKm: r.total_distance_km,
      hintsUsed: r.hints_used,
      roundsCompleted: r.rounds_completed,
    })),
  };
}

/** Weekly leaderboard. Empty in local mode. */
export async function fetchWeeklyLeaderboard(
  weekStart: string
): Promise<{ official: boolean; rows: WeeklyLeaderboardRow[] }> {
  const supabase = getSupabase();
  if (!supabase) return { official: false, rows: [] };
  const { data, error } = await supabase
    .from("weekly_leaderboard")
    .select("player_id, display_name, total_score, days_completed")
    .eq("week_start", weekStart)
    .order("total_score", { ascending: false })
    .limit(100);
  if (error || !data) return { official: true, rows: [] };
  return {
    official: true,
    rows: data.map((r) => ({
      playerId: r.player_id,
      displayName: r.display_name,
      totalScore: r.total_score,
      daysCompleted: r.days_completed,
    })),
  };
}

/** A stable id for highlighting "me" in a leaderboard. */
export async function getMyPlayerId(): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return getIdentity().localId;
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

export const backendMode: "official" | "local" = isSupabaseConfigured ? "official" : "local";

export type { RoundResult };
