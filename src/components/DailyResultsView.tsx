"use client";

import { useState } from "react";
import type { DailyResult } from "@/lib/types";
import {
  MAX_DAILY_SCORE,
  dailySquares,
  formatDistance,
  formatScore,
  totalDailyDistance,
  totalDailyHints,
  totalDailyScore,
} from "@/lib/geo";
import { shareResult } from "@/lib/share";
import { buildDailyCardImage } from "@/lib/shareCard";
import Countdown from "./Countdown";

interface DailyResultsViewProps {
  result: DailyResult;
  streak: number;
  isPractice: boolean;
}

/** Final results screen after all three rounds are completed. */
export default function DailyResultsView({
  result,
  streak,
  isPractice,
}: DailyResultsViewProps) {
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed" | "busy">("idle");
  const [cardBusy, setCardBusy] = useState(false);
  const total = totalDailyScore(result);

  const onShare = async () => {
    setShareState("busy");
    const res = await shareResult(result, streak);
    if (res === "copied") {
      setShareState("copied");
      window.setTimeout(() => setShareState("idle"), 2500);
    } else if (res === "failed") {
      setShareState("failed");
      window.setTimeout(() => setShareState("idle"), 2500);
    } else {
      setShareState("idle");
    }
  };

  const onDownload = async () => {
    setCardBusy(true);
    try {
      const blob = await buildDailyCardImage(result, streak);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `kade-e-ova-den-${String(result.dayNumber).padStart(3, "0")}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setCardBusy(false);
    }
  };

  return (
    <div className="animate-rise mx-auto max-w-xl space-y-6">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          Дневен предизвик #{String(result.dayNumber).padStart(3, "0")}
        </p>
        <div className="mt-3 text-5xl font-extrabold tracking-tight text-accent sm:text-6xl">
          {formatScore(total)}
          <span className="text-xl font-semibold text-fg-muted sm:text-2xl">
            {" "}
            / {formatScore(MAX_DAILY_SCORE)}
          </span>
        </div>
        {!isPractice && (
          <p className="mt-3 text-lg font-bold text-fg">
            🔥 {streak} {streak === 1 ? "ден" : "дена"} серија
          </p>
        )}
        {isPractice && (
          <p className="mt-2 text-sm text-fg-muted">
            Практика — ова не влијае на официјалната статистика.
          </p>
        )}
      </div>

      <div className="space-y-2">
        {result.rounds.map((round, i) => (
          <div
            key={round.roundIndex}
            className="flex items-center justify-between rounded-xl bg-surface2 px-4 py-3 ring-1 ring-border"
          >
            <span className="text-sm font-semibold text-fg-muted">
              ЛОКАЦИЈА {i + 1}
            </span>
            <span className="flex items-center gap-3">
              <span className="text-sm text-fg-muted">
                {formatDistance(round.distanceKm)}
              </span>
              <span className="text-lg font-bold text-fg">
                {formatScore(round.score)}
                <span className="text-xs font-medium text-fg-muted"> / 5.000</span>
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            Вкупно растојание
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {formatDistance(totalDailyDistance(result))}
          </div>
        </div>
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            Индиции
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {totalDailyHints(result)}/9
          </div>
        </div>
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            Резултат
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {dailySquares(result.rounds.map((r) => r.score))}
          </div>
        </div>
      </div>

      {!isPractice && (
        <div className="rounded-2xl bg-surface px-5 py-4 text-center ring-1 ring-border">
          <p className="text-xs uppercase tracking-wider text-fg-muted">
            Следен предизвик за
          </p>
          <p className="mt-1 text-2xl font-bold text-fg">
            <Countdown />
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          onClick={onShare}
          disabled={shareState === "busy"}
          className="flex-1 rounded-xl bg-accent px-5 py-3.5 text-base font-bold text-bg shadow-lg shadow-accent/20 transition hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
        >
          {shareState === "copied"
            ? "Копирано во клипборд ✓"
            : shareState === "failed"
              ? "Не успеа — обиди се повторно"
              : "Сподели резултат"}
        </button>
        <button
          onClick={onDownload}
          disabled={cardBusy}
          className="rounded-xl border border-border bg-surface px-5 py-3.5 text-base font-semibold text-fg transition hover:border-accent/50 active:scale-[0.98] disabled:opacity-60"
        >
          {cardBusy ? "Се генерира…" : "🖼️ Преземи картичка"}
        </button>
      </div>
    </div>
  );
}
