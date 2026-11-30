"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { AnswerRecord, Challenge, Guess } from "@/lib/types";
import {
  challengeForDayNumber,
  todayChallenge,
  todayDayNumber,
} from "@/lib/rotation";
import {
  getOfficialAnswer,
  getPracticeAnswer,
  saveOfficialAnswer,
  savePracticeAnswer,
} from "@/lib/storage";
import { evaluateGuess } from "@/lib/geo";
import PhotoPanel from "./PhotoPanel";
import HintsPanel from "./HintsPanel";
import ResultPanel from "./ResultPanel";
import Countdown from "./Countdown";
import StatsModal from "./StatsModal";
import ArchiveModal from "./ArchiveModal";

const GameMap = dynamic(() => import("./GameMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center rounded-2xl bg-surface2 text-sm text-fg-muted">
      Се вчитува мапата…
    </div>
  ),
});

export default function Game() {
  const [mounted, setMounted] = useState(false);
  const [dayNumber, setDayNumber] = useState(1);
  const [practiceDay, setPracticeDay] = useState<number | null>(null);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [officialAnswer, setOfficialAnswer] = useState<AnswerRecord | null>(null);
  const [practiceAnswer, setPracticeAnswer] = useState<AnswerRecord | null>(null);
  const [showStats, setShowStats] = useState(false);
  const [showArchive, setShowArchive] = useState(false);

  // Mount + hydration-safe load of today's state from localStorage.
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- localStorage must be read after hydration */
    const { dayNumber: dn } = todayChallenge();
    setDayNumber(dn);
    setOfficialAnswer(getOfficialAnswer(dn));
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const activeDay = practiceDay ?? dayNumber;
  const challenge: Challenge = challengeForDayNumber(activeDay);
  const isOfficial = practiceDay === null;
  const answered = isOfficial ? officialAnswer : practiceAnswer;

  const startNewDay = useCallback(() => {
    const dn = todayDayNumber();
    setDayNumber(dn);
    setOfficialAnswer(getOfficialAnswer(dn));
    setPracticeDay(null);
    setPracticeAnswer(null);
    setGuess(null);
    setHintsUsed(0);
  }, []);

  const revealHint = (index: number) => {
    setHintsUsed((h) => Math.max(h, index + 1));
  };

  const submit = () => {
    if (!guess) return;
    const { distanceKm, score } = evaluateGuess(challenge, guess, hintsUsed);
    const record: AnswerRecord = {
      dayIndex: activeDay,
      guess,
      hintsUsed,
      distanceKm,
      score,
      submittedAt: new Date().toISOString(),
    };
    if (isOfficial) {
      saveOfficialAnswer(record);
      setOfficialAnswer(record);
    } else {
      savePracticeAnswer(record);
      setPracticeAnswer(record);
    }
  };

  const openPracticeDay = (day: number) => {
    setPracticeDay(day);
    setPracticeAnswer(getPracticeAnswer(day));
    setGuess(null);
    setHintsUsed(0);
  };

  if (!mounted) {
    return <GameSkeleton />;
  }

  const streakDays = computeCurrentStreak();

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        dayNumber={dayNumber}
        streak={streakDays}
        onStats={() => setShowStats(true)}
        onArchive={() => setShowArchive(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-5 sm:px-6">
        {!isOfficial && (
          <div className="mb-4 flex items-center justify-between rounded-xl bg-surface2 px-4 py-2.5 text-sm ring-1 ring-border">
            <span className="text-fg-muted">
              🗓️ Практика — Ден #{String(activeDay).padStart(3, "0")}
            </span>
            <button
              onClick={startNewDay}
              className="font-semibold text-accent hover:underline"
            >
              ← Назад на денешниот предизвик
            </button>
          </div>
        )}

        {answered ? (
          /* ---------- RESULT VIEW ---------- */
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <h2 className="text-lg font-bold text-fg sm:text-xl">
                  {challenge.nameMk}
                </h2>
                <span className="text-sm font-semibold text-fg-muted">
                  Ден #{String(activeDay).padStart(3, "0")}
                </span>
              </div>
              <PhotoPanel challenge={challenge} revealed />
              <div className="h-[320px] sm:h-[420px]">
                <GameMap
                  guess={answered.guess}
                  actual={{ lat: challenge.lat, lng: challenge.lng }}
                  interactive={false}
                />
              </div>
            </div>
            <div className="lg:pt-9">
              <ResultPanel record={answered} challenge={challenge} isOfficial={isOfficial} />
              {isOfficial && (
                <div className="mt-6 rounded-2xl bg-surface px-5 py-4 text-center ring-1 ring-border">
                  <p className="text-xs uppercase tracking-wider text-fg-muted">
                    Следен предизвик за
                  </p>
                  <p className="mt-1 text-2xl font-bold text-fg">
                    <Countdown onExpire={startNewDay} />
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ---------- PLAY VIEW ---------- */
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Денешен предизвик
                  </p>
                  <h1 className="text-lg font-bold text-fg sm:text-xl">
                    Каде е ова во Северна Македонија?
                  </h1>
                </div>
                <div className="text-right text-sm text-fg-muted">
                  Нов предизвик за <Countdown onExpire={startNewDay} />
                </div>
              </div>
              <PhotoPanel challenge={challenge} revealed={false} />
              <div>
                <h3 className="mb-2 text-sm font-semibold text-fg-muted">Совети</h3>
                <HintsPanel
                  hints={challenge.hints}
                  revealed={hintsUsed}
                  onReveal={revealHint}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:pt-9">
              <div className="h-[340px] sm:h-[420px]">
                <GameMap
                  guess={guess}
                  actual={null}
                  interactive
                  onGuessChange={setGuess}
                />
              </div>
              <button
                onClick={submit}
                disabled={!guess}
                className="w-full rounded-xl bg-accent px-6 py-4 text-lg font-bold text-bg shadow-lg shadow-accent/20 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                Потврди го одговорот
              </button>
              <p className="text-center text-xs text-fg-muted">
                Имаш само еден обид. Можеш слободно да ја поместуваш ознаката
                пред да потврдиш.
              </p>
            </div>
          </div>
        )}
      </main>

      <StatsModal open={showStats} onClose={() => setShowStats(false)} />
      <ArchiveModal
        open={showArchive}
        onClose={() => setShowArchive(false)}
        onSelectDay={openPracticeDay}
      />
    </div>
  );
}

function computeCurrentStreak(): number {
  // Lightweight streak readout for the header.
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem("kade-e-ova:v1");
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { answers?: Record<string, unknown> };
    const today = todayDayNumber();
    const answered = (n: number) => Boolean(parsed.answers?.[String(n)]);
    let streak = 0;
    let start = answered(today) ? today : today - 1;
    while (answered(start)) {
      streak++;
      start--;
    }
    return streak;
  } catch {
    return 0;
  }
}

function Header({
  dayNumber,
  streak,
  onStats,
  onArchive,
}: {
  dayNumber: number;
  streak: number;
  onStats: () => void;
  onArchive: () => void;
}) {
  return (
    <header className="sticky top-0 z-[600] border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-baseline gap-2.5">
          <span className="text-lg font-extrabold tracking-tight text-fg sm:text-xl">
            КАДЕ Е ОВА? <span className="text-accent">🇲🇰</span>
          </span>
          <span className="hidden text-xs font-semibold text-fg-muted sm:inline">
            Ден #{String(dayNumber).padStart(3, "0")}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="mr-1 rounded-full bg-surface2 px-3 py-1.5 text-xs font-semibold text-fg ring-1 ring-border">
            🔥 {streak}
          </span>
          <HeaderButton onClick={onArchive} label="Архива">
            🗓️
          </HeaderButton>
          <HeaderButton onClick={onStats} label="Статистика">
            📊
          </HeaderButton>
        </div>
      </div>
    </header>
  );
}

function HeaderButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="rounded-full p-2 text-base transition hover:bg-surface2"
    >
      {children}
    </button>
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
