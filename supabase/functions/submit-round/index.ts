// Supabase Edge Function: submit-round
//
// The single official write path for round results. Receives only the
// player's guess; the coordinates, distance and score are all computed
// here from server-side content. The unique
// constraint on (player_id, day_number, round_index) makes a second official
// attempt for the same round impossible.
//
// Deploy: supabase functions deploy submit-round
// The function authenticates the caller itself via auth.getUser(token), so the
// platform-level JWT gate is left on (the default).

import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2";

/**
 * The hosted Edge Function runtime provides SUPABASE_SECRET_KEYS as a JSON
 * dictionary of named secret keys. Only the "default" key is used, for the
 * privileged admin client. The value is never logged or returned.
 */
function createAdminClient(): SupabaseClient | null {
  const raw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    const defaultKey =
      typeof parsed === "object" && parsed !== null && "default" in parsed
        ? (parsed as Record<string, unknown>)["default"]
        : undefined;
    if (typeof defaultKey !== "string" || defaultKey.length === 0) return null;
    return createClient(Deno.env.get("SUPABASE_URL")!, defaultKey);
  } catch {
    // Malformed secret configuration — treated as missing, never logged.
    return null;
  }
}

const CORS = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const MAX_ROUND_SCORE = 5000;
const SCORE_SCALE_KM = 20;
// The day the challenge sequence started (Europe/Skopje).
const LAUNCH_DATE = "2026-12-02";

function skopjeDateStr(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Skopje",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function dayNumberFor(dateStr: string): number {
  const a = Date.UTC(+dateStr.slice(0, 4), +dateStr.slice(5, 7) - 1, +dateStr.slice(8, 10));
  const b = Date.UTC(+LAUNCH_DATE.slice(0, 4), +LAUNCH_DATE.slice(5, 7) - 1, +LAUNCH_DATE.slice(8, 10));
  return Math.round((a - b) / 86400000) + 1;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS });
  }

  try {
    const supabaseAdmin = createAdminClient();
    if (!supabaseAdmin) {
      return new Response(JSON.stringify({ error: "server_configuration" }), {
        status: 500,
        headers: { ...CORS, "Content-Type": "application/json" },
      });
    }

    // Authenticate the player from the request JWT.
    const authHeader = req.headers.get("Authorization") ?? "";
    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: authError } = await supabaseAdmin.auth.getUser(token);
    if (authError || !userData.user) {
      return new Response(JSON.stringify({ error: "unauthenticated" }), {
        status: 401,
        headers: { ...CORS, "Content-Type": "application/json" },
      });
    }
    const playerId = userData.user.id;

    const body = await req.json();
    const dayNumber = Number(body.day_number);
    const roundIndex = Number(body.round_index);
    const lat = Number(body.lat);
    const lng = Number(body.lng);

    if (
      !Number.isInteger(dayNumber) ||
      !Number.isInteger(roundIndex) || roundIndex < 0 || roundIndex > 2 ||
      !Number.isFinite(lat) || lat < -90 || lat > 90 ||
      !Number.isFinite(lng) || lng < -180 || lng > 180
    ) {
      return new Response(JSON.stringify({ error: "invalid_arguments" }), {
        status: 400,
        headers: { ...CORS, "Content-Type": "application/json" },
      });
    }

    // The submission must belong to the CURRENT active daily challenge.
    const todayNumber = dayNumberFor(skopjeDateStr());
    if (dayNumber !== todayNumber) {
      return new Response(JSON.stringify({ error: "challenge_not_active" }), {
        status: 409,
        headers: { ...CORS, "Content-Type": "application/json" },
      });
    }

    // Coordinates live only server-side.
    const { data: location, error: locError } = await supabaseAdmin
      .from("challenge_locations")
      .select("lat, lng, challenge_id")
      .eq("day_number", dayNumber)
      .eq("round_index", roundIndex)
      .maybeSingle();
    if (locError || !location) {
      return new Response(JSON.stringify({ error: "location_not_found" }), {
        status: 404,
        headers: { ...CORS, "Content-Type": "application/json" },
      });
    }

    // Official score: computed here, never trusted from the client.
    const distanceKm = haversineKm(lat, lng, location.lat, location.lng);
    const score = Math.max(
      0,
      Math.min(MAX_ROUND_SCORE, Math.round(MAX_ROUND_SCORE * Math.exp(-distanceKm / SCORE_SCALE_KM)))
    );

    // One official attempt per player per round per day (unique constraint).
    const { error: insertError } = await supabaseAdmin
      .from("player_round_results")
      .insert({
        player_id: playerId,
        day_number: dayNumber,
        round_index: roundIndex,
        guess_lat: lat,
        guess_lng: lng,
        distance_km: distanceKm,
        score,
      });
    if (insertError) {
      if (insertError.code === "23505") {
        return new Response(JSON.stringify({ error: "already_submitted" }), {
          status: 409,
          headers: { ...CORS, "Content-Type": "application/json" },
        });
      }
      throw insertError;
    }

    // Re-aggregate the day's totals from server-validated round rows.
    const { data: rounds } = await supabaseAdmin
      .from("player_round_results")
      .select("distance_km, score")
      .eq("player_id", playerId)
      .eq("day_number", dayNumber);

    const all = rounds ?? [];
    const totals = {
      total_score: all.reduce((s, r) => s + r.score, 0),
      total_distance_km: all.reduce((s, r) => s + r.distance_km, 0),
      rounds_completed: all.length,
      completed_at: all.length >= 3 ? new Date().toISOString() : null,
    };
    const { error: upsertError } = await supabaseAdmin
      .from("daily_player_results")
      .upsert(
        { player_id: playerId, day_number: dayNumber, ...totals },
        { onConflict: "player_id,day_number" }
      );
    if (upsertError) throw upsertError;

    // Streak achievements (server-side, based on completed days).
    if (all.length >= 3) {
      const { data: completedDates } = await supabaseAdmin
        .from("daily_player_results")
        .select("day_number")
        .eq("player_id", playerId)
        .eq("rounds_completed", 3)
        .order("day_number", { ascending: false })
        .limit(400);
      const days = new Set((completedDates ?? []).map((r) => r.day_number));
      // Count the current consecutive run ending today.
      let streak = 0;
      while (days.has(todayNumber - streak)) streak++;
      const tiers: Array<[string, number]> = [
        ["streak-3", 3],
        ["streak-7", 7],
        ["streak-30", 30],
        ["streak-100", 100],
        ["streak-365", 365],
      ];
      const earned = tiers.filter(([, d]) => streak >= d).map(([id]) => id);
      if (earned.length > 0) {
        await supabaseAdmin.from("player_achievements").upsert(
          earned.map((id) => ({ player_id: playerId, achievement_id: id })),
          { onConflict: "player_id,achievement_id" }
        );
      }
    }

    return new Response(
      JSON.stringify({
        score,
        distance_km: distanceKm,
      }),
      { headers: { ...CORS, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "internal", detail: String(err).slice(0, 300) }),
      { status: 500, headers: { ...CORS, "Content-Type": "application/json" } }
    );
  }
});
