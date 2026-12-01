export interface ChallengeImage {
  /** Direct image URL (Wikimedia Commons thumbnail). */
  url: string;
  /** Alt text for accessibility. */
  alt: string;
  /** Author as stated on the Commons file page. */
  author: string;
  /** License as stated on the Commons file page. */
  license: string;
  /** URL of the Commons file page. */
  sourceUrl: string;
}

/** One location (= one round of a daily challenge). */
export interface Challenge {
  /** Stable unique id, e.g. "skopsko-kale". */
  id: string;
  /** Name shown after the answer is revealed. */
  nameMk: string;
  /** English name, used for reference / sources. */
  nameEn: string;
  lat: number;
  lng: number;
  image: ChallengeImage;
  /** Three progressively revealing hints. */
  hints: [string, string, string];
  /** Short description shown after the reveal. */
  description: string;
  /** Reference URLs backing the coordinates and facts. */
  sources: string[];
}

export interface Guess {
  lat: number;
  lng: number;
}

/** A submitted (final) attempt for one round. */
export interface RoundResult {
  roundIndex: number;
  challengeId: string;
  guess: Guess;
  /** Number of hints that were revealed before submitting. */
  hintsUsed: number;
  distanceKm: number;
  score: number;
  /** ISO timestamp of the submission. */
  submittedAt: string;
}

/** All submitted rounds for one daily challenge. */
export interface DailyResult {
  dayNumber: number;
  rounds: RoundResult[];
  completedAt: string | null;
}

export interface GameStats {
  gamesPlayed: number;
  averageScore: number;
  bestScore: number;
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  perfectCount: number;
}

export interface DailyLeaderboardRow {
  playerId: string;
  displayName: string;
  totalScore: number;
  totalDistanceKm: number;
  hintsUsed: number;
  roundsCompleted: number;
}

export interface WeeklyLeaderboardRow {
  playerId: string;
  displayName: string;
  totalScore: number;
  daysCompleted: number;
}
