"use client";

import { useEffect, useState } from "react";
import type { DailyLeaderboardRow, WeeklyLeaderboardRow } from "@/lib/types";
import {
  fetchDailyLeaderboard,
  fetchWeeklyLeaderboard,
  getMyPlayerId,
} from "@/lib/backend";
import { formatScore, MAX_DAILY_SCORE } from "@/lib/geo";
import { currentWeekStart, todayDayNumber } from "@/lib/daily";
import { computeWeeklySummary } from "@/lib/storage";
import { useLanguage } from "@/lib/useLanguage";

const MEDALS = ["🥇", "🥈", "🥉"];
const WEEKLY_MAX_SCORE = 105_000;

function Position({ index }: { index: number }) {
  return <span>{index < 3 ? MEDALS[index] : `${index + 1}.`}</span>;
}

/** Daily + weekly leaderboards. In local mode: own results only. */
export default function LeaderboardView() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"daily" | "weekly">("daily");
  const [dailyRows, setDailyRows] = useState<DailyLeaderboardRow[]>([]);
  const [weeklyRows, setWeeklyRows] = useState<WeeklyLeaderboardRow[]>([]);
  const [me, setMe] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const dayNumber = todayDayNumber();
  const weekStart = currentWeekStart();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const [daily, weekly, myId] = await Promise.all([
        fetchDailyLeaderboard(dayNumber),
        fetchWeeklyLeaderboard(weekStart),
        getMyPlayerId(),
      ]);
      if (cancelled) return;
      setDailyRows(daily.rows);
      setWeeklyRows(weekly.rows);
      setMe(myId);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [dayNumber, weekStart]);

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-surface p-1 ring-1 ring-border">
        {(
          [
            ["daily", t.leaderboard.dailyTab],
            ["weekly", t.leaderboard.weeklyTab],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`rounded-lg px-4 py-2.5 text-sm font-bold transition ${
              tab === key ? "bg-accent text-bg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
        </div>
      ) : tab === "daily" ? (
        <DailyBoard rows={dailyRows} me={me} dayNumber={dayNumber} />
      ) : (
        <WeeklyBoard rows={weeklyRows} me={me} />
      )}
    </div>
  );
}

function DailyBoard({
  rows,
  me,
  dayNumber,
}: {
  rows: DailyLeaderboardRow[];
  me: string | null;
  dayNumber: number;
}) {
  const { t } = useLanguage();
  return (
    <div className="space-y-2">
      <h2 className="text-center text-sm font-semibold text-fg-muted">
        {t.leaderboard.dayHeading(dayNumber, formatScore(MAX_DAILY_SCORE))}
      </h2>
      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-fg-muted">
          {t.leaderboard.emptyDaily}
        </p>
      ) : (
        <ul className="space-y-2">
          {rows.map((row, i) => (
            <li
              key={row.playerId}
              className={`flex items-center justify-between rounded-xl px-4 py-3 ring-1 ${
                row.playerId === me
                  ? "bg-accent/10 ring-accent/50"
                  : "bg-surface2 ring-border"
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="w-8 text-center font-bold text-fg">
                  <Position index={i} />
                </span>
                <span className="truncate font-semibold text-fg">
                  {row.displayName}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3 text-sm">
                <span className="font-bold text-accent">
                  {formatScore(row.totalScore)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function WeeklyBoard({
  rows,
  me,
}: {
  rows: WeeklyLeaderboardRow[];
  me: string | null;
}) {
  const { t } = useLanguage();
  const summary = computeWeeklySummary();
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-surface2 px-4 py-3 ring-1 ring-border">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-lg font-bold text-accent">
              {formatScore(summary.totalScore)}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-fg-muted">
              {t.leaderboard.weeklyTotal}
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-fg">
              {summary.daysCompleted}/7
            </div>
            <div className="text-[11px] uppercase tracking-wider text-fg-muted">
              {summary.daysCompleted === 1
                ? t.leaderboard.daysCompletedOne
                : t.leaderboard.daysCompleted}
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-fg">
              {summary.daysRemaining}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-fg-muted">
              {summary.daysRemaining === 1
                ? t.leaderboard.daysLeftOne
                : t.leaderboard.daysLeft}
            </div>
          </div>
        </div>
      </div>
      <h2 className="text-center text-sm font-semibold text-fg-muted">
        {t.leaderboard.weekStarts(summary.weekStart, formatScore(WEEKLY_MAX_SCORE))}
      </h2>
      {rows.length === 0 ? (
        <p className="py-8 text-center text-sm text-fg-muted">
          {t.leaderboard.emptyWeekly}
        </p>
      ) : (
        <ul className="space-y-2">
          {rows.map((row, i) => (
            <li
              key={row.playerId}
              className={`flex items-center justify-between rounded-xl px-4 py-3 ring-1 ${
                row.playerId === me
                  ? "bg-accent/10 ring-accent/50"
                  : "bg-surface2 ring-border"
              }`}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="w-8 text-center font-bold text-fg">
                  <Position index={i} />
                </span>
                <span className="truncate font-semibold text-fg">
                  {row.displayName}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3 text-sm">
                <span className="text-fg-muted">{t.leaderboard.rowDays(row.daysCompleted)}</span>
                <span className="font-bold text-accent">
                  {formatScore(row.totalScore)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
