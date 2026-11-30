import { CHALLENGES } from "@/data/challenges";
import { todayDayNumber } from "@/lib/daily";

export { todayDayNumber };

/** Deterministic daily challenge: same day → same challenge for everyone. */
export function challengeForDayNumber(dayNumber: number) {
  const len = CHALLENGES.length;
  const index = (((dayNumber - 1) % len) + len) % len;
  return CHALLENGES[index];
}

export function todayChallenge(now: Date = new Date()): {
  dayNumber: number;
  challenge: (typeof CHALLENGES)[number];
} {
  const dayNumber = todayDayNumber(now);
  return { dayNumber, challenge: challengeForDayNumber(dayNumber) };
}
