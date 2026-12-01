"use client";

import { useEffect, useState } from "react";
import type { DailyLeaderboardRow, WeeklyLeaderboardRow } from "@/lib/types";
import {
  backendMode,
  fetchDailyLeaderboard,
  fetchWeeklyLeaderboard,
  getMyPlayerId,
} from "@/lib/backend";
import { formatScore, MAX_DAILY_SCORE } from "@/lib/geo";
import { currentWeekStart, todayDayNumber } from "@/lib/daily";
import { computeWeeklySummary } from "@/lib/storage";

const MEDALS = ["🥇", "🥈", "🥉"];

function Position({ index }: { index: number }) {
  return <span>{index < 3 ? MEDALS[index] : `${index + 1}.`}</span>;
}

/** Daily + weekly leaderboards. In local mode: own results only. */
export default function LeaderboardView() {
  const [tab, setTab] = useState<"daily" | "weekly">("daily");
  const [dailyRows, setDailyRows] = useState<DailyLeaderboardRow[]>([]);
  const [weeklyRows, setWeeklyRows] = useState<WeeklyLeaderboardRow[]>([]);
  const [official, setOfficial] = useState(backendMode === "official");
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
      setOfficial(backendMode === "official");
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
            ["daily", "ДНЕВНА"],
            ["weekly", "НЕДЕЛНА"],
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

      {!official && (
        <div className="rounded-xl bg-surface2 px-4 py-3 text-sm text-fg-muted ring-1 ring-border">
          🔒 Официјалните ранг-листи бараат поврзан Supabase backend (види
          <code className="mx-1 rounded bg-bg px-1.5 py-0.5 text-xs">supabase/README.md</code>).
          Долу е само твојот личен резултат — никому друг не му се прикажуваат
          локални резултати.
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
        </div>
      ) : tab === "daily" ? (
        <DailyBoard rows={dailyRows} me={me} official={official} dayNumber={dayNumber} />
      ) : (
        <WeeklyBoard rows={weeklyRows} me={me} official={official} />
      )}
    </div>
  );
}

function DailyBoard({
  rows,
  me,
  official,
  dayNumber,
}: {
  rows: DailyLeaderboardRow[];
  me: string | null;
  official: boolean;
  dayNumber: number;
}) {
  return (
    <div className="space-y-2">
      <h2 className="text-center text-sm font-semibold text-fg-muted">
        Ден #{String(dayNumber).padStart(3, "0")} · максимум{" "}
        {formatScore(MAX_DAILY_SCORE)} поени
      </h2>
      {rows.length === 0 && official ? (
        <p className="py-8 text-center text-sm text-fg-muted">
          Сè уште нема завршени предизвици денес. Биди прв! 🚀
        </p>
      ) : rows.length === 0 ? (
        <LocalOnlyPlaceholder max={MAX_DAILY_SCORE} />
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
                <span className="text-fg-muted">{row.hintsUsed} 💡</span>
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
  official,
}: {
  rows: WeeklyLeaderboardRow[];
  me: string | null;
  official: boolean;
}) {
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
              Твој неделив збир
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-fg">
              {summary.daysCompleted}/7
            </div>
            <div className="text-[11px] uppercase tracking-wider text-fg-muted">
              Дена завршени
            </div>
          </div>
          <div>
            <div className="text-lg font-bold text-fg">
              {summary.daysRemaining}
            </div>
            <div className="text-[11px] uppercase tracking-wider text-fg-muted">
              Дена до крај
            </div>
          </div>
        </div>
      </div>
      <h2 className="text-center text-sm font-semibold text-fg-muted">
        Недела почнува {summary.weekStart} · максимум 105.000 поени
      </h2>
      {rows.length === 0 && official ? (
        <p className="py-8 text-center text-sm text-fg-muted">
          Сè уште нема завршени денови оваа недела.
        </p>
      ) : rows.length === 0 ? (
        <LocalOnlyPlaceholder max={105000} />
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
                <span className="text-fg-muted">{row.daysCompleted}/7 дена</span>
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

function LocalOnlyPlaceholder({ max }: { max: number }) {
  return (
    <p className="py-8 text-center text-sm text-fg-muted">
      Официјалното рангирање не е достапно во локален режим. Твоите резултати
      се чуваат само локално (максимум {formatScore(max)} поени) и никому
      друг не му се прикажуваат.
    </p>
  );
}
