"use client";

import { useEffect, useState } from "react";
import { loadState, totalScoreFor } from "@/lib/storage";
import { todayDayNumber } from "@/lib/daily";
import { formatScore } from "@/lib/geo";
import { dailyChallengeForDayNumber } from "@/lib/rotation";
import { pickLang, useLanguage } from "@/lib/useLanguage";

interface ArchiveViewProps {
  /** Opens the selected past day in practice mode. */
  onSelectDay: (dayNumber: number) => void;
}

/** List of past daily challenges; each can be replayed as practice. */
export default function ArchiveView({ onSelectDay }: ArchiveViewProps) {
  const { t, lang } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [rows, setRows] = useState<Array<{ day: number; official: boolean; practice: boolean; score: number | null }>>([]);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- localStorage must be read after hydration */
    const today = todayDayNumber();
    const state = loadState();
    const list: Array<{ day: number; official: boolean; practice: boolean; score: number | null }> = [];
    for (let day = today - 1; day >= Math.max(1, today - 30); day--) {
      const official = state.daily[String(day)];
      const practice = state.practice[String(day)];
      list.push({
        day,
        official: Boolean(official && official.rounds.length >= 3),
        practice: Boolean(practice),
        score: official && official.rounds.length >= 3 ? totalScoreFor(official) : null,
      });
    }
    setRows(list);
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (!mounted) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-3">
      <p className="text-center text-xs text-fg-muted">
        {t.archive.intro}
      </p>
      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm text-fg-muted">
          {t.archive.empty}
        </p>
      ) : (
        <ul className="space-y-2">
          {rows.map(({ day, practice, score }) => {
            const names = dailyChallengeForDayNumber(day).rounds.map((c) =>
              pickLang(lang, c.nameMk, c.nameEn)
            );
            return (
            <li key={day}>
              <button
                onClick={() => onSelectDay(day)}
                className="flex w-full items-center justify-between gap-3 rounded-xl bg-surface2 px-4 py-3 text-left ring-1 ring-border transition hover:ring-accent/50"
              >
                <span className="min-w-0">
                  <span className="block font-semibold text-fg">
                    {t.header.day(day)}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-fg-muted">
                    {names.join(" · ")}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2 text-xs">
                  {score !== null ? (
                    <span className="rounded-full bg-accent/15 px-2.5 py-1 font-semibold text-accent">
                      {formatScore(score)} ⭐
                    </span>
                  ) : null}
                  {practice ? (
                    <span className="rounded-full bg-fg-muted/15 px-2.5 py-1 font-semibold text-fg-muted">
                      {t.archive.practiced}
                    </span>
                  ) : null}
                  <span className="text-fg-muted">→</span>
                </span>
              </button>
            </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
