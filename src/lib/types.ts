export interface ChallengeImage {
  /** Local image path served from /public, e.g. "/challenges/kamen-most.jpg". */
  url: string;
  /**
   * Original remote image URL (Wikimedia Commons) kept for attribution and
   * restore. OPTIONAL: omitted for the author's own photos, which have no
   * Commons original — the UI must not render a Wikimedia link then.
   */
  originalUrl?: string;
  /** Alt text for accessibility. */
  alt: string;
  /** Author as stated on the Commons file page (or the photo's author). */
  author: string;
  /** License as stated on the Commons file page (or "Авторска фотографија"). */
  license: string;
  /**
   * URL of the Commons file page. OPTIONAL: omitted for the author's own
   * photos — attribution then reads simply "Фото: <author>".
   */
  sourceUrl?: string;
}

/** One location (= one round of a daily challenge). */
export interface Challenge {
  /** Stable unique id, e.g. "skopsko-kale". */
  id: string;
  /** Macedonian name, shown after the answer is revealed. */
  nameMk: string;
  /** English name, shown when the UI language is English. */
  nameEn: string;
  /** Macedonian region label, shown after the reveal. */
  regionMk: string;
  /** English region label. */
  regionEn: string;
  lat: number;
  lng: number;
  image: ChallengeImage;
  /** Macedonian description, shown after the reveal. */
  descriptionMk: string;
  /** English description. */
  descriptionEn: string;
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
  roundsCompleted: number;
}

export interface WeeklyLeaderboardRow {
  playerId: string;
  displayName: string;
  totalScore: number;
  daysCompleted: number;
}
