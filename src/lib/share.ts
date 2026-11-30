import type { AnswerRecord } from "./types";
import { formatDistance, formatScore, scoreSquares } from "./geo";

/**
 * Builds the shareable text. Only ever called AFTER a challenge is
 * completed — the location name is deliberately never included.
 */
export function buildShareText(record: AnswerRecord): string {
  const day = String(record.dayIndex).padStart(3, "0");
  return [
    "КАДЕ Е ОВА? 🇲🇰",
    `Ден #${day}`,
    "",
    `⭐ ${formatScore(record.score)} / 5.000`,
    `📍 ${formatDistance(record.distanceKm)} оддалеченост!`,
    "",
    scoreSquares(record.score),
    "",
    "Можеш ли подобро?",
  ].join("\n");
}

export async function shareResult(record: AnswerRecord): Promise<"shared" | "copied" | "failed"> {
  const text = buildShareText(record);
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
