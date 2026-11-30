import type { AnswerRecord, Challenge } from "@/lib/types";
import { formatDistance, formatScore, scoreSquares } from "./geo";

const W = 1080;
const H = 1350;

/**
 * Renders a downloadable result card (PNG) on a canvas.
 * Wikimedia Commons sends permissive CORS headers, so the photo can be
 * drawn without tainting the canvas.
 */
export async function buildCardImage(
  record: AnswerRecord,
  challenge: Challenge
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  // Background gradient.
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#101623");
  grad.addColorStop(1, "#0a0d13");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Photo panel.
  const img = await loadImage(challenge.image.url).catch(() => null);
  const pad = 64;
  if (img) {
    const photoH = 460;
    const scale = Math.max(W / img.width, photoH / img.height);
    const iw = img.width * scale;
    const ih = img.height * scale;
    ctx.save();
    roundRect(ctx, pad, pad, W - pad * 2, photoH, 28);
    ctx.clip();
    ctx.drawImage(img, pad + (W - pad * 2 - iw) / 2, pad + (photoH - ih) / 2, iw, ih);
    ctx.restore();
  }

  ctx.textAlign = "center";
  let y = img ? pad + 460 + 120 : pad + 120;

  // Title.
  ctx.fillStyle = "#eef1f6";
  ctx.font = "700 84px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("КАДЕ Е ОВА? 🇲🇰", W / 2, y);
  y += 64;

  // Day.
  ctx.fillStyle = "#8b94a3";
  ctx.font = "500 44px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(`Ден #${String(record.dayIndex).padStart(3, "0")}`, W / 2, y);
  y += 140;

  // Score.
  ctx.fillStyle = "#f2c14e";
  ctx.font = "800 140px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(formatScore(record.score), W / 2, y);
  y += 56;
  ctx.fillStyle = "#8b94a3";
  ctx.font = "500 40px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("од 5.000 поени", W / 2, y);
  y += 130;

  // Distance.
  ctx.fillStyle = "#eef1f6";
  ctx.font = "600 56px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText(`📍 ${formatDistance(record.distanceKm)} оддалеченост!`, W / 2, y);
  y += 120;

  // Squares.
  ctx.font = "64px system-ui";
  ctx.fillText(scoreSquares(record.score).split("").join(" "), W / 2, y);
  y += 150;

  // Footer.
  ctx.fillStyle = "#8b94a3";
  ctx.font = "500 42px 'Segoe UI', system-ui, sans-serif";
  ctx.fillText("Можеш ли подобро?", W / 2, y);

  return await toBlob(canvas);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function toBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("toBlob failed"))),
      "image/png"
    );
  });
}
