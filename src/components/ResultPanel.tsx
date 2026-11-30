"use client";

import { useState } from "react";
import type { AnswerRecord, Challenge } from "@/lib/types";
import {
  MAX_SCORE,
  formatDistance,
  formatScore,
  resultMessage,
  scoreSquares,
} from "@/lib/geo";
import { shareResult } from "@/lib/share";
import { buildCardImage } from "@/lib/shareCard";

interface ResultPanelProps {
  record: AnswerRecord;
  challenge: Challenge;
  isOfficial: boolean;
}

export default function ResultPanel({
  record,
  challenge,
  isOfficial,
}: ResultPanelProps) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");
  const scorePct = Math.round((record.score / MAX_SCORE) * 100);

  const onShare = async () => {
    const res = await shareResult(record);
    if (res === "copied") {
      setShareState("copied");
      window.setTimeout(() => setShareState("idle"), 2500);
    } else if (res === "failed") {
      setShareState("failed");
      window.setTimeout(() => setShareState("idle"), 2500);
    }
  };

  return (
    <div className="animate-rise space-y-5">
      <div className="text-center">
        <div className="text-4xl font-extrabold tracking-tight text-accent sm:text-5xl">
          {formatScore(record.score)}
          <span className="text-lg font-semibold text-fg-muted sm:text-xl">
            {" "}
            / 5.000
          </span>
        </div>
        <p className="mt-2 text-base font-medium text-fg">{resultMessage(record.score)}</p>
        {!isOfficial && (
          <p className="mt-1 text-xs text-fg-muted">
            Практика — ова не влијае на официјалната статистика.
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            Растојание
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {formatDistance(record.distanceKm)}
          </div>
        </div>
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            Прецизност
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">{scorePct}%</div>
        </div>
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            Локација
          </div>
          <div className="mt-0.5 truncate text-lg font-bold text-fg" title={challenge.nameMk}>
            {challenge.nameMk}
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-surface2 px-4 py-3 text-center ring-1 ring-border">
        <p className="text-sm text-fg">{scoreSquares(record.score)}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
          {challenge.description}
        </p>
        <p className="mt-2 text-[11px] text-fg-muted/80">
          📷 {challenge.image.author} · {challenge.image.license} ·{" "}
          <a
            href={challenge.image.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-fg-muted/40 underline-offset-2 hover:text-fg"
          >
            Wikimedia Commons
          </a>
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          onClick={onShare}
          className="flex-1 rounded-xl bg-accent px-5 py-3.5 text-base font-bold text-bg shadow-lg shadow-accent/20 transition hover:brightness-110 active:scale-[0.98]"
        >
          {shareState === "copied"
            ? "Копирано во клипборд ✓"
            : shareState === "failed"
              ? "Не успеа — обиди се повторно"
              : "Сподели резултат"}
        </button>
        <DownloadCardButton record={record} challenge={challenge} />
      </div>
    </div>
  );
}

function DownloadCardButton({
  record,
  challenge,
}: {
  record: AnswerRecord;
  challenge: Challenge;
}) {
  const [busy, setBusy] = useState(false);
  const onDownload = async () => {
    setBusy(true);
    try {
      const blob = await buildCardImage(record, challenge);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `kade-e-ova-den-${String(record.dayIndex).padStart(3, "0")}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };
  return (
    <button
      onClick={onDownload}
      disabled={busy}
      className="rounded-xl border border-border bg-surface px-5 py-3.5 text-base font-semibold text-fg transition hover:border-accent/50 active:scale-[0.98] disabled:opacity-60"
    >
      {busy ? "Се генерира…" : "🖼️ Преземи картичка"}
    </button>
  );
}
