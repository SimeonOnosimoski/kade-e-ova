import type { DailyResult } from "./types";
import {
  MAX_DAILY_SCORE,
  dailySquares,
  formatScore,
  totalDailyScore,
} from "./geo";
import { getDictionary, type Language } from "./i18n";

/**
 * Builds the shareable text. Only ever called AFTER the full daily
 * challenge is completed — locations are deliberately never included.
 */
export function buildShareText(result: DailyResult, lang: Language = "mk"): string {
  const t = getDictionary(lang).share;
  const scores = result.rounds.map((r) => r.score);
  return [
    t.title,
    t.subtitle(result.dayNumber),
    "",
    `⭐ ${formatScore(totalDailyScore(result))} / ${formatScore(MAX_DAILY_SCORE)}`,
    "",
    dailySquares(scores),
    "",
    t.callToAction,
  ].join("\n");
}

export async function shareResult(
  result: DailyResult,
  lang: Language = "mk"
): Promise<"shared" | "copied" | "failed"> {
  const text = buildShareText(result, lang);
  const title = getDictionary(lang).share.title;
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
