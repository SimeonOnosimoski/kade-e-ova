import { CHALLENGES } from "@/data/challenges";
import { todayDayNumber } from "@/lib/daily";
import { ROUNDS_PER_DAY } from "@/lib/geo";
import type { Challenge, RoundResult } from "@/lib/types";

export { todayDayNumber };

export interface DailyChallenge {
  dayNumber: number;
  /** Exactly ROUNDS_PER_DAY locations, ordered easy → hard. */
  rounds: Challenge[];
}

/**
 * Deterministic daily challenge: the master list is grouped into days of
 * ROUNDS_PER_DAY locations (easy → hard), cycling after it is exhausted.
 * Same day → same three locations for every player.
 */
export function dailyChallengeForDayNumber(dayNumber: number): DailyChallenge {
  const groups = Math.floor(CHALLENGES.length / ROUNDS_PER_DAY);
  const groupIndex = (((dayNumber - 1) % groups) + groups) % groups;
  const start = groupIndex * ROUNDS_PER_DAY;
  return {
    dayNumber,
    rounds: CHALLENGES.slice(start, start + ROUNDS_PER_DAY),
  };
}

export function todayChallenge(now: Date = new Date()): DailyChallenge {
  return dailyChallengeForDayNumber(todayDayNumber(now));
}

/**
 * The challenge belonging to a SUBMITTED round result — resolved by the
 * record's own challengeId (fallback: the record's own roundIndex), never
 * by the next playable round index. This is what a result screen displays.
 */
export function challengeForRoundRecord(
  daily: DailyChallenge,
  record: Pick<RoundResult, "roundIndex" | "challengeId">
): Challenge {
  return (
    daily.rounds.find((c) => c.id === record.challengeId) ??
    daily.rounds[Math.min(record.roundIndex, daily.rounds.length - 1)]
  );
}
