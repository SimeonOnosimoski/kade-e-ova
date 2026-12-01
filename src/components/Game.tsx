"use client";

import { useCallback, useEffect, useState } from "react";
import { todayChallenge, dailyChallengeForDayNumber, todayDayNumber, type DailyChallenge } from "@/lib/rotation";
import {
  getDailyResult,
  getPracticeResult,
} from "@/lib/storage";
import { ensurePlayer, backendMode } from "@/lib/backend";
import { computeStreaks } from "@/lib/storage";
import PlayFlow from "./PlayFlow";
import PreLaunchView from "./PreLaunchView";
import LeaderboardView from "./LeaderboardView";
import StatsView from "./StatsView";
import ArchiveView from "./ArchiveView";

type View = "play" | "leaderboard" | "stats" | "archive";

export default function Game() {
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View>("play");
  const [dayNumber, setDayNumber] = useState(1);
  const [officialResult, setOfficialResult] = useState<ReturnType<typeof getDailyResult>>(null);
  const [practiceDay, setPracticeDay] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

  const refreshOfficial = useCallback(() => {
    const dn = todayDayNumber();
    setDayNumber(dn);
    setOfficialResult(getDailyResult(dn));
    setStreak(computeStreaks().current);
  }, []);

  // Mount + hydration-safe load. Identity (incl. anonymous Supabase auth)
  // is ensured in the background; the game is playable either way.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- localStorage must be read after hydration */
    refreshOfficial();
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (backendMode === "official") {
      ensurePlayer();
    }
  }, [refreshOfficial]);

  const startNewDay = useCallback(() => {
    setPracticeDay(null);
    refreshOfficial();
  }, [refreshOfficial]);

  if (!mounted) {
    return <GameSkeleton />;
  }

  const daily: DailyChallenge = todayChallenge();
  const inPractice = practiceDay !== null;
  const practiceDaily = inPractice ? dailyChallengeForDayNumber(practiceDay) : null;
  const practiceResult = inPractice ? getPracticeResult(practiceDay) : null;
  const dailyComplete = Boolean(officialResult && officialResult.rounds.length >= 3);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        dayNumber={dayNumber}
        streak={streak}
        view={view}
        onNavigate={setView}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-5 sm:px-6">
        {view === "play" && (dayNumber < 1 && !inPractice ? (
          <PreLaunchView />
        ) : (
          <>
            {inPractice && practiceDaily ? (
              <div className="mx-auto mb-4 max-w-xl flex items-center justify-between rounded-xl bg-surface2 px-4 py-2.5 text-sm ring-1 ring-border">
                <span className="text-fg-muted">
                  🗓️ Практика — Ден #{String(practiceDay).padStart(3, "0")}
                </span>
                <button
                  onClick={startNewDay}
                  className="font-semibold text-accent hover:underline"
                >
                  ← Назад на денешниот предизвик
                </button>
              </div>
            ) : dailyComplete ? (
              <p className="mx-auto mb-4 max-w-xl rounded-xl bg-accent/10 px-4 py-2.5 text-center text-sm text-accent ring-1 ring-accent/30">
                ✓ Денешниот предизвик е завршен. Резултатот е подолу — новиот
                доаѓа во полноќ (Скопје).
              </p>
            ) : null}

            {inPractice && practiceDaily ? (
              <PlayFlow
                key={`practice-${practiceDay}`}
                daily={practiceDaily}
                officialResult={practiceResult}
                isPractice
                streak={0}
              />
            ) : (
              <PlayFlow
                key={`official-${dayNumber}`}
                daily={daily}
                officialResult={officialResult}
                isPractice={false}
                onOfficialChange={refreshOfficial}
                streak={streak}
              />
            )}
          </>
        ))}

        {view === "leaderboard" && <LeaderboardView />}
        {view === "stats" && <StatsView />}
        {view === "archive" && (
          <ArchiveView
            onSelectDay={(day) => {
              setPracticeDay(day);
              setView("play");
            }}
          />
        )}
      </main>

      <footer className="border-t border-border py-4 text-center text-[11px] text-fg-muted/70">
        Мапа © OpenStreetMap contributors · Слики: Wikimedia Commons ·{" "}
        {backendMode === "official" ? "Официјален режим 🌐" : "Локален режим 💾"}
      </footer>
    </div>
  );
}

const NAV_ITEMS: Array<[View, string]> = [
  ["play", "ИГРАЈ"],
  ["leaderboard", "РАНГ-ЛИСТА"],
  ["stats", "СТАТИСТИКА"],
  ["archive", "АРХИВА"],
];

function Header({
  dayNumber,
  streak,
  view,
  onNavigate,
}: {
  dayNumber: number;
  streak: number;
  view: View;
  onNavigate: (v: View) => void;
}) {
  return (
    <header className="sticky top-0 z-[600] border-b border-border bg-bg/85 backdrop-blur">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 pt-3">
          <div className="flex items-baseline gap-2.5">
            <span className="text-lg font-extrabold tracking-tight text-fg sm:text-xl">
              КАДЕ Е ОВА? <span className="text-accent">🇲🇰</span>
            </span>
            <span className="hidden text-xs font-semibold text-fg-muted sm:inline">
              {dayNumber < 1 ? "" : `Ден #${String(dayNumber).padStart(3, "0")}`}
            </span>
          </div>
          <span className="rounded-full bg-surface2 px-3 py-1.5 text-xs font-semibold text-fg ring-1 ring-border">
            🔥 {streak}
          </span>
        </div>
        <nav className="mt-2 flex gap-1 overflow-x-auto pb-2">
          {NAV_ITEMS.map(([key, label]) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold tracking-wide transition sm:text-sm ${
                view === key
                  ? "bg-accent/15 text-accent ring-1 ring-accent/40"
                  : "text-fg-muted hover:bg-surface2 hover:text-fg"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function GameSkeleton() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4">
      <span className="text-2xl font-extrabold tracking-tight text-fg">
        КАДЕ Е ОВА? 🇲🇰
      </span>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
    </div>
  );
}
