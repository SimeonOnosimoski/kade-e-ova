"use client";

import { useState } from "react";
import type { DailyResult } from "@/lib/types";
import {
  MAX_DAILY_SCORE,
  dailySquares,
  formatDistance,
  formatScore,
  totalDailyDistance,
  totalDailyScore,
} from "@/lib/geo";
import { shareResult } from "@/lib/share";
import { dailyChallengeForDayNumber } from "@/lib/rotation";
import { pickLang, useLanguage } from "@/lib/useLanguage";
import Countdown from "./Countdown";

interface DailyResultsViewProps {
  result: DailyResult;
  isPractice: boolean;
}

/** Final results screen after all three rounds are completed. */
export default function DailyResultsView({
  result,
  isPractice,
}: DailyResultsViewProps) {
  const { t, lang } = useLanguage();
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed" | "busy">("idle");
  const total = totalDailyScore(result);
  const rounds = dailyChallengeForDayNumber(result.dayNumber).rounds;

  const onShare = async () => {
    setShareState("busy");
    const res = await shareResult(result, lang);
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

  return (
    <div className="animate-rise mx-auto max-w-xl space-y-6">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">
          {t.daily.title(result.dayNumber)}
        </p>
        <div className="mt-3 text-5xl font-extrabold tracking-tight text-accent sm:text-6xl">
          {formatScore(total)}
          <span className="text-xl font-semibold text-fg-muted sm:text-2xl">
            {" "}
            / {formatScore(MAX_DAILY_SCORE)}
          </span>
        </div>
        {isPractice && (
          <p className="mt-2 text-sm text-fg-muted">
            {t.result.practiceNote}
          </p>
        )}
      </div>

      <div className="space-y-2">
        {result.rounds.map((round, i) => {
          const challenge =
            rounds.find((c) => c.id === round.challengeId) ?? rounds[i];
          return (
          <div
            key={round.roundIndex}
            className="flex items-center justify-between gap-3 rounded-xl bg-surface2 px-4 py-3 ring-1 ring-border"
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
                {t.daily.locationLabel(i + 1)}
              </span>
              {challenge && (
                <span className="block truncate text-sm font-semibold text-fg">
                  {pickLang(lang, challenge.nameMk, challenge.nameEn)}
                </span>
              )}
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
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            {t.daily.totalDistance}
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {formatDistance(totalDailyDistance(result))}
          </div>
        </div>
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            {t.daily.squares}
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {dailySquares(result.rounds.map((r) => r.score))}
          </div>
        </div>
      </div>

      {!isPractice && (
        <div className="rounded-2xl bg-surface px-5 py-4 text-center ring-1 ring-border">
          <p className="text-xs uppercase tracking-wider text-fg-muted">
            {t.daily.nextIn}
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
            ? t.daily.copied
            : shareState === "failed"
              ? t.daily.shareFailed
              : t.daily.share}
        </button>
      </div>
    </div>
  );
}
