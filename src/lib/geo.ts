import type { Challenge, Guess } from "./types";

export const MAX_ROUND_SCORE = 5000;
export const MAX_DAILY_SCORE = 15000;
export const ROUNDS_PER_DAY = 3;

/** Distance scale (km) for the exponential decay curve. */
const SCORE_SCALE_KM = 20;

/** Haversine great-circle distance in kilometres. */
export function haversineKm(a: Guess, b: Guess): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** score = max(0, round(5000 * exp(-distance_km / 20))) */
export function scoreForDistance(distanceKm: number): number {
  return Math.max(0, Math.round(MAX_ROUND_SCORE * Math.exp(-distanceKm / SCORE_SCALE_KM)));
}

export function roundResultMessage(score: number): string {
  if (score >= 4900) return "Перфектно! Точно сте на местото! 🎯";
  if (score >= 4000) return "Феноменално! Скоро погодок во срцето! 🌟";
  if (score >= 3000) return "Многу добро! Отлично познавање! 👏";
  if (score >= 2000) return "Не лошо! Во правец сте! 🙂";
  if (score >= 1000) return "Погодок, но на добро растојание! 🤔";
  if (score > 0) return "Далечен погодок — следната е поблиску! 😅";
  return "Целосно промашено! Македонија е поголема отколку што изгледа! 😄";
}

/**
 * One square per round of the daily challenge:
 * 🟩 ≥ 4000, 🟨 ≥ 2000, 🟥 otherwise.
 */
export function dailySquares(roundScores: number[]): string {
  return roundScores
    .map((s) => (s >= 4000 ? "🟩" : s >= 2000 ? "🟨" : "🟥"))
    .join("");
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1).replace(".", ",")} km`;
}

export function formatScore(n: number): string {
  return n.toLocaleString("mk-MK").replace(/\u00a0/g, ".");
}

/** True if the guess was close enough to be a "perfect or near-perfect" hit. */
export function isNearPerfect(distanceKm: number): boolean {
  return distanceKm <= 1;
}

export function evaluateGuess(
  challenge: Pick<Challenge, "lat" | "lng">,
  guess: Guess
): { distanceKm: number; score: number } {
  const distanceKm = haversineKm(guess, {
    lat: challenge.lat,
    lng: challenge.lng,
  });
  return { distanceKm, score: scoreForDistance(distanceKm) };
}

/** Total score across all submitted rounds of a day. */
export function totalDailyScore(result: { rounds: Array<{ score: number }> }): number {
  return result.rounds.reduce((sum, r) => sum + r.score, 0);
}

/** Total distance across all submitted rounds of a day. */
export function totalDailyDistance(result: { rounds: Array<{ distanceKm: number }> }): number {
  return result.rounds.reduce((sum, r) => sum + r.distanceKm, 0);
}

/** Streak achievement tiers (name shown, days required). */
export const ACHIEVEMENTS: Array<{ id: string; name: string; days: number; emoji: string }> = [
  { id: "streak-3", name: "Почетник", days: 3, emoji: "🌱" },
  { id: "streak-7", name: "Истражувач", days: 7, emoji: "🧭" },
  { id: "streak-30", name: "Познавач на Македонија", days: 30, emoji: "🏅" },
  { id: "streak-100", name: "Легенда", days: 100, emoji: "👑" },
  { id: "streak-365", name: "Македонија во мал прст", days: 365, emoji: "💎" },
];

export function achievementsForStreak(streak: number): string[] {
  return ACHIEVEMENTS.filter((a) => streak >= a.days).map((a) => a.id);
}
