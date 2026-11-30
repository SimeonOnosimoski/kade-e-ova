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

/** A submitted (final) attempt for one daily challenge. */
export interface AnswerRecord {
  dayIndex: number;
  guess: Guess;
  /** Number of hints that were revealed before submitting. */
  hintsUsed: number;
  distanceKm: number;
  score: number;
  /** ISO timestamp of the submission. */
  submittedAt: string;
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
