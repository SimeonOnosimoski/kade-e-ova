import { describe, expect, it } from "vitest";
import { dailyChallengeForDayNumber } from "@/lib/rotation";
import { ROUNDS_PER_DAY } from "@/lib/geo";

const SAMPLE_DAYS = [1, 2, 3, 4, 5, 7, 10, 21, 50, 399, 400, 401];

describe("dailyChallengeForDayNumber", () => {
  it("always returns three distinct challenges", () => {
    for (const dayNumber of SAMPLE_DAYS) {
      const daily = dailyChallengeForDayNumber(dayNumber);
      expect(daily.rounds).toHaveLength(ROUNDS_PER_DAY);
      const ids = daily.rounds.map((c) => c.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("returns the same three challenges for the same day number", () => {
    for (const dayNumber of SAMPLE_DAYS) {
      const first = dailyChallengeForDayNumber(dayNumber).rounds.map((c) => c.id);
      const second = dailyChallengeForDayNumber(dayNumber).rounds.map((c) => c.id);
      expect(second).toEqual(first);
    }
  });

  it("keeps the day number on the result", () => {
    expect(dailyChallengeForDayNumber(42).dayNumber).toBe(42);
  });
});
