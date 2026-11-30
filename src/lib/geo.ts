import type { Challenge, Guess } from "./types";

export const MAX_SCORE = 5000;
/** Points deducted per revealed hint. */
export const HINT_PENALTY = 250;
/** Distance scale (km) for the exponential decay curve. */
const SCORE_SCALE_KM = 30;
/** Guesses at least this close (km) count as a perfect 5,000. */
const PERFECT_RADIUS_KM = 0.15;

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

/**
 * Exponential decay curve: 5,000 points at 0 km, halves roughly every
 * ~21 km, approaching 0 at country-wide distances (~300 km).
 */
export function scoreForDistance(distanceKm: number): number {
  if (distanceKm <= PERFECT_RADIUS_KM) return MAX_SCORE;
  const raw = MAX_SCORE * Math.exp(-distanceKm / SCORE_SCALE_KM);
  return Math.max(0, Math.min(MAX_SCORE, Math.round(raw)));
}

export function scoreWithHints(
  distanceKm: number,
  hintsUsed: number
): { baseScore: number; hintPenalty: number; finalScore: number } {
  const baseScore = scoreForDistance(distanceKm);
  const hintPenalty = Math.min(hintsUsed * HINT_PENALTY, baseScore);
  return { baseScore, hintPenalty, finalScore: baseScore - hintPenalty };
}

export function resultMessage(score: number): string {
  if (score >= MAX_SCORE) return "Перфектно! Точно сте на местото! 🎯";
  if (score >= 4000) return "Феноменално! Скоро погодок во срцето! 🌟";
  if (score >= 3000) return "Многу добро! Отлично познавање! 👏";
  if (score >= 2000) return "Не лошо! Во правец сте! 🙂";
  if (score >= 1000) return "Погодок, но на добро растојание! 🤔";
  if (score > 0) return "Далечен погодок — пробај повторно утре! 😅";
  return "Целосно промашено! Северна Македонија е поголема отколку што изгледа! 😄";
}

/** Five emoji squares visualising the score in 1,000-point bands. */
export function scoreSquares(score: number): string {
  let squares = "";
  for (let i = 0; i < 5; i++) {
    const bandStart = i * 1000;
    if (score >= bandStart + 999) squares += "🟩";
    else if (score >= bandStart + 200) squares += "🟨";
    else squares += "🟥";
  }
  return squares;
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
  challenge: Challenge,
  guess: Guess,
  hintsUsed: number
): { distanceKm: number; score: number; hintPenalty: number } {
  const distanceKm = haversineKm(guess, {
    lat: challenge.lat,
    lng: challenge.lng,
  });
  const { hintPenalty, finalScore } = scoreWithHints(distanceKm, hintsUsed);
  return { distanceKm, score: finalScore, hintPenalty };
}
