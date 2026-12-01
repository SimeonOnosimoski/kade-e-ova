import type { DailyResult, GameStats, RoundResult } from "./types";
import { isNearPerfect, ACHIEVEMENTS, achievementsForStreak } from "./geo";
import { todayDayNumber, currentWeekStart, weekDays, localDateString, LAUNCH_DATE, dateFromDayString } from "./daily";

const STORAGE_KEY = "kade-e-ova:v2";
const VERSION = 2;

export interface PlayerIdentity {
  /** Stable local id (used as fallback id when Supabase is unavailable). */
  localId: string;
  displayName: string;
}

interface PersistedState {
  version: number;
  /** Official daily results, keyed by day number (1-based). */
  daily: Record<string, DailyResult>;
  /** Practice (archive) results, keyed by day number. Not part of stats. */
  practice: Record<string, DailyResult>;
  identity: PlayerIdentity | null;
  /** Unlocked achievement ids. */
  achievements: string[];
}

function emptyState(): PersistedState {
  return {
    version: VERSION,
    daily: {},
    practice: {},
    identity: null,
    achievements: [],
  };
}

export function loadState(): PersistedState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (parsed.version !== VERSION) return emptyState(); // pre-3-rounds data
    return {
      version: VERSION,
      daily: parsed.daily ?? {},
      practice: parsed.practice ?? {},
      identity: parsed.identity ?? null,
      achievements: parsed.achievements ?? [],
    };
  } catch {
    return emptyState();
  }
}

function saveState(state: PersistedState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable — the game still works, progress just
    // won't persist.
  }
}

/* ── Identity ──────────────────────────────────────────────────────────── */

function randomId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `p_${Date.now()}_${Math.floor(Math.random() * 1e9)}`;
}

export function getIdentity(): PlayerIdentity {
  const state = loadState();
  if (state.identity) return state.identity;
  const identity: PlayerIdentity = {
    localId: randomId(),
    displayName: "",
  };
  const fresh = loadState();
  fresh.identity = identity;
  saveState(fresh);
  return identity;
}

export function setDisplayName(name: string): void {
  const state = loadState();
  state.identity = { ...(state.identity ?? { localId: randomId() }), displayName: name };
  saveState(state);
}

/* ── Daily results ─────────────────────────────────────────────────────── */

export function getDailyResult(dayNumber: number): DailyResult | null {
  return loadState().daily[String(dayNumber)] ?? null;
}

export function getPracticeResult(dayNumber: number): DailyResult | null {
  return loadState().practice[String(dayNumber)] ?? null;
}

export function getRoundResult(
  dayNumber: number,
  roundIndex: number,
  practice: boolean
): RoundResult | null {
  const result = practice ? getPracticeResult(dayNumber) : getDailyResult(dayNumber);
  return result?.rounds.find((r) => r.roundIndex === roundIndex) ?? null;
}

/**
 * Persist one finished round. Appends to the day's result; a round can only
 * ever be written once per (mode, day, round) — retries are ignored, so a
 * refresh can never create a second official attempt.
 */
export function saveRoundResult(
  dayNumber: number,
  round: RoundResult,
  practice: boolean
): void {
  const state = loadState();
  const bucket = practice ? state.practice : state.daily;
  const key = String(dayNumber);
  const existing: DailyResult = bucket[key] ?? {
    dayNumber,
    rounds: [],
    completedAt: null,
  };
  if (existing.rounds.some((r) => r.roundIndex === round.roundIndex)) return;
  existing.rounds.push(round);
  existing.rounds.sort((a, b) => a.roundIndex - b.roundIndex);
  if (!practice && existing.rounds.length >= 3) {
    existing.completedAt = new Date().toISOString();
  }
  bucket[key] = existing;
  saveState(state);

  if (!practice && existing.rounds.length >= 3) {
    unlockStreakAchievements();
  }
}

export function totalScoreFor(result: DailyResult | null): number {
  return result?.rounds.reduce((sum, r) => sum + r.score, 0) ?? 0;
}

/* ── Streaks & achievements ────────────────────────────────────────────── */

function completedDays(): number[] {
  const { daily } = loadState();
  return Object.values(daily)
    .filter((r) => r.rounds.length >= 3)
    .map((r) => r.dayNumber);
}

export function computeStreaks(): { current: number; longest: number } {
  const answered = new Set(completedDays());
  const today = todayDayNumber();

  let current = 0;
  let start = answered.has(today) ? today : today - 1;
  while (answered.has(start)) {
    current++;
    start--;
  }

  const sorted = [...answered].sort((a, b) => a - b);
  let longest = 0;
  let run = 0;
  let prev = Number.NaN;
  for (const day of sorted) {
    run = day === prev + 1 ? run + 1 : 1;
    prev = day;
    longest = Math.max(longest, run);
  }

  return { current, longest };
}

function unlockStreakAchievements(): void {
  const state = loadState();
  const { current } = computeStreaks();
  const earned = achievementsForStreak(current);
  const fresh = earned.filter((id) => !state.achievements.includes(id));
  if (fresh.length > 0) {
    state.achievements.push(...fresh);
    saveState(state);
  }
}

/* ── Stats ─────────────────────────────────────────────────────────────── */

export function computeStats(): GameStats {
  const { daily } = loadState();
  const results = Object.values(daily).filter((r) => r.rounds.length >= 3);
  const gamesPlayed = results.length;
  const dailyTotals = results.map((r) => totalScoreFor(r));
  const totalPoints = dailyTotals.reduce((sum, s) => sum + s, 0);
  const perfectCount = results.reduce(
    (count, r) => count + r.rounds.filter((round) => isNearPerfect(round.distanceKm)).length,
    0
  );
  const { current, longest } = computeStreaks();

  return {
    gamesPlayed,
    averageScore: gamesPlayed ? Math.round(totalPoints / gamesPlayed) : 0,
    bestScore: dailyTotals.reduce((max, s) => Math.max(max, s), 0),
    totalPoints,
    currentStreak: current,
    longestStreak: longest,
    perfectCount,
  };
}

export function getAchievements(): string[] {
  // Unlocked achievements stay unlocked even if the streak later breaks;
  // re-check in case the stored list is stale.
  const state = loadState();
  const { current } = computeStreaks();
  const earned = new Set([...state.achievements, ...achievementsForStreak(current)]);
  return [...earned];
}

/* ── Weekly summary (local view) ───────────────────────────────────────── */

export interface WeeklySummary {
  weekStart: string;
  totalScore: number;
  daysCompleted: number;
  daysRemaining: number;
  perDay: Array<{ dayNumber: number; date: string; score: number | null }>;
}

export function computeWeeklySummary(now: Date = new Date()): WeeklySummary {
  const state = loadState();
  const weekStart = currentWeekStart(now);
  const days = weekDays(weekStart);
  const todayDate = localDateString(now);
  const remaining = days.filter((d) => d >= todayDate).length;

  const perDay = days.map((date) => {
    const dayNumber = Object.values(state.daily).find(
      (r) => dateFromResult(r) === date
    )?.dayNumber;
    const result = dayNumber ? state.daily[String(dayNumber)] : undefined;
    return {
      dayNumber: dayNumber ?? 0,
      date,
      score: result && result.rounds.length >= 3 ? totalScoreFor(result) : null,
    };
  });

  return {
    weekStart,
    totalScore: perDay.reduce((sum, d) => sum + (d.score ?? 0), 0),
    daysCompleted: perDay.filter((d) => d.score !== null).length,
    daysRemaining: remaining,
    perDay,
  };
}

function dateFromResult(result: DailyResult): string {
  // Derive the calendar date from the day number (deterministic, timezone-safe).
  const epoch = dateFromDayString(LAUNCH_DATE);
  epoch.setUTCDate(epoch.getUTCDate() + result.dayNumber - 1);
  return localDateString(epoch);
}

export const ALL_ACHIEVEMENTS = ACHIEVEMENTS;
