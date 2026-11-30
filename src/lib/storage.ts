import type { AnswerRecord, GameStats } from "./types";
import { isNearPerfect } from "./geo";
import { todayDayNumber } from "./daily";

const STORAGE_KEY = "kade-e-ova:v1";
const VERSION = 1;

interface PersistedState {
  version: number;
  /** Official daily answers, keyed by day number (1-based). */
  answers: Record<string, AnswerRecord>;
  /** Practice (archive) answers, keyed by day number. Not part of stats. */
  practice: Record<string, AnswerRecord>;
}

function emptyState(): PersistedState {
  return { version: VERSION, answers: {}, practice: {} };
}

export function loadState(): PersistedState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as PersistedState;
    if (parsed.version !== VERSION || typeof parsed !== "object") return emptyState();
    return {
      version: VERSION,
      answers: parsed.answers ?? {},
      practice: parsed.practice ?? {},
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

export function getOfficialAnswer(dayNumber: number): AnswerRecord | null {
  return loadState().answers[String(dayNumber)] ?? null;
}

export function getPracticeAnswer(dayNumber: number): AnswerRecord | null {
  return loadState().practice[String(dayNumber)] ?? null;
}

/** Save an official daily answer. The record is immutable once stored. */
export function saveOfficialAnswer(record: AnswerRecord): void {
  const state = loadState();
  const key = String(record.dayIndex);
  if (state.answers[key]) return; // already answered — never overwrite
  state.answers[key] = record;
  saveState(state);
}

/** Save a practice (archive) answer. Overwrites freely. */
export function savePracticeAnswer(record: AnswerRecord): void {
  const state = loadState();
  state.practice[String(record.dayIndex)] = record;
  saveState(state);
}

export function computeStats(): GameStats {
  const { answers } = loadState();
  const records = Object.values(answers);
  const gamesPlayed = records.length;
  const totalPoints = records.reduce((sum, r) => sum + r.score, 0);
  const bestScore = records.reduce((max, r) => Math.max(max, r.score), 0);
  const perfectCount = records.filter((r) => isNearPerfect(r.distanceKm)).length;

  const today = todayDayNumber();
  const answered = new Set(Object.keys(answers).map(Number));

  // Current streak: consecutive days ending today (or yesterday, since today
  // may not be played yet).
  let currentStreak = 0;
  let start = answered.has(today) ? today : today - 1;
  while (answered.has(start)) {
    currentStreak++;
    start--;
  }

  // Longest streak across all answered days.
  const sorted = [...answered].sort((a, b) => a - b);
  let longestStreak = 0;
  let run = 0;
  let prev = Number.NaN;
  for (const day of sorted) {
    run = day === prev + 1 ? run + 1 : 1;
    prev = day;
    longestStreak = Math.max(longestStreak, run);
  }

  return {
    gamesPlayed,
    averageScore: gamesPlayed ? Math.round(totalPoints / gamesPlayed) : 0,
    bestScore,
    totalPoints,
    currentStreak,
    longestStreak,
    perfectCount,
  };
}
