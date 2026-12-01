import type { DailyResult } from "./types";
import {
  MAX_DAILY_SCORE,
  dailySquares,
  formatScore,
  totalDailyScore,
} from "./geo";

/**
 * Builds the shareable text. Only ever called AFTER the full daily
 * challenge is completed — locations are deliberately never included.
 */
export function buildShareText(result: DailyResult, streak: number): string {
  const day = String(result.dayNumber).padStart(3, "0");
  const scores = result.rounds.map((r) => r.score);
  const lines = [
    "КАДЕ Е ОВА? 🇲🇰",
    `ДНЕВЕН ПРЕДИЗВИК #${day}`,
    "",
    `⭐ ${formatScore(totalDailyScore(result))} / ${formatScore(MAX_DAILY_SCORE)}`,
    "",
    dailySquares(scores),
  ];
  if (streak > 0) {
    lines.push("", `🔥 ${streak} ДЕНА СЕРИЈА`);
  }
  lines.push("", "Можеш ли подобро?", "kadeeova.mk");
  return lines.join("\n");
}

export async function shareResult(
  result: DailyResult,
  streak: number
): Promise<"shared" | "copied" | "failed"> {
  const text = buildShareText(result, streak);
  const title = "КАДЕ Е ОВА? 🇲🇰";
  if (typeof navigator !== "undefined" && navigator.share) {
    try {
      await navigator.share({ title, text });
      return "shared";
    } catch (err) {
      // User cancelled or share failed — fall through to clipboard.
      if (err instanceof Error && err.name === "AbortError") return "failed";
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "failed";
  }
}
