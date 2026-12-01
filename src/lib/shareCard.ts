import type { DailyResult } from "@/lib/types";
import {
  MAX_DAILY_SCORE,
  dailySquares,
  formatScore,
  totalDailyScore,
} from "./geo";

const W = 1080;
const H = 1350;

/**
 * Renders a downloadable daily result card (PNG) on a canvas.
 * Deliberately contains no photo and no location names.
 */
export async function buildDailyCardImage(
  result: DailyResult,
  streak: number
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#111827");
  grad.addColorStop(1, "#0a0d13");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle sun rays accent (nod to the flag).
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#f2c14e";
  ctx.beginPath();
  ctx.arc(W / 2, 260, 340, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.textAlign = "center";
  let y = 150;

  ctx.fillStyle = "#eef1f6";
  ctx.font = "700 84px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("КАДЕ Е ОВА? 🇲🇰", W / 2, y);
  y += 66;

  ctx.fillStyle = "#8b94a3";
  ctx.font = "600 46px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(`ДНЕВЕН ПРЕДИЗВИК #${String(result.dayNumber).padStart(3, "0")}`, W / 2, y);
  y += 170;

  ctx.fillStyle = "#f2c14e";
  ctx.font = "800 150px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(formatScore(totalDailyScore(result)), W / 2, y);
  y += 60;
  ctx.fillStyle = "#8b94a3";
  ctx.font = "500 42px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(`од ${formatScore(MAX_DAILY_SCORE)} поени`, W / 2, y);
  y += 160;

  // Per-round breakdown.
  ctx.font = "600 44px 'Segoe UI', system-ui, sans-serif";
  result.rounds.forEach((round, i) => {
    ctx.fillStyle = "#eef1f6";
    ctx.fillText(
      `ЛОКАЦИЈА ${i + 1}:  ${formatScore(round.score)} / 5.000`,
      W / 2,
      y + i * 62
    );
  });
  y += result.rounds.length * 62 + 60;

  // Squares.
  ctx.font = "80px system-ui";
  ctx.fillText(dailySquares(result.rounds.map((r) => r.score)).split("").join(" "), W / 2, y);
  y += 140;

  if (streak > 0) {
    ctx.fillStyle = "#eef1f6";
    ctx.font = "600 52px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText(`🔥 ${streak} ДЕНА СЕРИЈА`, W / 2, y);
    y += 120;
  }

  ctx.fillStyle = "#8b94a3";
  ctx.font = "500 44px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("Можеш ли подобро?", W / 2, y);
  y += 80;
  ctx.fillStyle = "#f2c14e";
  ctx.font = "600 40px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("kadeeova.mk", W / 2, y);

  return await toBlob(canvas);
}

function toBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("toBlob failed"))),
      "image/png"
    );
  });
}
