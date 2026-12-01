"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { DailyResult, Guess, RoundResult } from "@/lib/types";
import type { DailyChallenge } from "@/lib/rotation";
import {
  getRoundResult,
  saveRoundResult,
} from "@/lib/storage";
import { submitRoundLocal, submitRoundOfficial, backendMode } from "@/lib/backend";
import PhotoPanel from "./PhotoPanel";
import RoundResultPanel from "./RoundResultPanel";
import DailyResultsView from "./DailyResultsView";

const GameMap = dynamic(() => import("./GameMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center rounded-2xl bg-surface2 text-sm text-fg-muted">
      Се вчитува мапата…
    </div>
  ),
});

interface PlayFlowProps {
  daily: DailyChallenge;
  /** Official result so far (resume support). */
  officialResult: DailyResult | null;
  isPractice: boolean;
  /** Called when the official daily state changes (to refresh the shell). */
  onOfficialChange?: () => void;
  streak: number;
}

/**
 * One full daily challenge flow: three rounds of photo → hints → marker →
 * submit → round result, then the final daily results screen. Completed
 * rounds are persisted, so closing the browser resumes at the next round.
 */
export default function PlayFlow({
  daily,
  officialResult,
  isPractice,
  onOfficialChange,
  streak,
}: PlayFlowProps) {
  const [result, setResult] = useState<DailyResult | null>(officialResult);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [lastRecord, setLastRecord] = useState<RoundResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const roundsDone = result?.rounds.length ?? 0;
  const isComplete = roundsDone >= daily.rounds.length;
  const currentRoundIndex = roundsDone;

  // The component remounts per day (see `key` in Game.tsx), so initial state
  // covers resume; a stored practice round for the CURRENT round is derived
  // during render. In practice mode a previously played round shows its result.
  const storedPracticeRecord =
    isPractice && !isComplete
      ? getRoundResult(daily.dayNumber, currentRoundIndex, true)
      : null;
  const activeRecord = lastRecord ?? storedPracticeRecord;

  const submit = async () => {
    if (!guess || submitting) return;
    const challenge = daily.rounds[currentRoundIndex];
    setSubmitting(true);
    setSubmitError(null);
    try {
      let score: number;
      let distanceKm: number;
      if (backendMode === "official" && !isPractice) {
        const res = await submitRoundOfficial(
          daily.dayNumber,
          currentRoundIndex,
          challenge.id,
          guess
        );
        ({ score, distanceKm } = res);
      } else {
        const res = submitRoundLocal(challenge, guess);
        ({ score, distanceKm } = res);
      }
      const record: RoundResult = {
        roundIndex: currentRoundIndex,
        challengeId: challenge.id,
        guess,
        distanceKm,
        score,
        submittedAt: new Date().toISOString(),
      };
      saveRoundResult(daily.dayNumber, record, isPractice);
      setLastRecord(record);
      setResult((prev) => ({
        dayNumber: daily.dayNumber,
        rounds: [...(prev?.rounds ?? []).filter((r) => r.roundIndex !== record.roundIndex), record].sort(
          (a, b) => a.roundIndex - b.roundIndex
        ),
        completedAt: prev?.completedAt ?? null,
      }));
      if (!isPractice) onOfficialChange?.();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? `Грешка при праќање: ${err.message.slice(0, 120)}`
          : "Грешка при праќање на одговорот."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const nextRound = () => {
    setGuess(null);
    setLastRecord(null);
  };

  const currentChallenge = daily.rounds[Math.min(currentRoundIndex, daily.rounds.length - 1)];

  if (isComplete) {
    return (
      <DailyResultsView
        result={result!}
        streak={streak}
        isPractice={isPractice}
      />
    );
  }

  if (activeRecord) {
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-bold text-fg sm:text-xl">
              {currentChallenge.nameMk}
            </h2>
            <span className="text-sm font-semibold text-fg-muted">
              Локација {currentRoundIndex + 1} / {daily.rounds.length}
            </span>
          </div>
          <PhotoPanel
            photoUrl={currentChallenge.image.url}
            alt={currentChallenge.image.alt}
            revealed
            author={currentChallenge.image.author}
            license={currentChallenge.image.license}
            sourceUrl={currentChallenge.image.sourceUrl}
          />
          <div className="h-[320px] sm:h-[420px]">
            <GameMap
              key={`reveal-${currentRoundIndex}`}
              guess={activeRecord.guess}
              actual={{ lat: currentChallenge.lat, lng: currentChallenge.lng }}
              interactive={false}
            />
          </div>
        </div>
        <div className="lg:pt-9">
          <RoundResultPanel
            record={activeRecord}
            challenge={currentChallenge}
            roundNumber={currentRoundIndex + 1}
            totalRounds={daily.rounds.length}
            isPractice={isPractice}
            onNext={nextRound}
          />
        </div>
      </div>
    );
  }

  /* ---------- PLAY PHASE ---------- */
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Денешен предизвик · Локација {currentRoundIndex + 1} / {daily.rounds.length}
            </p>
            <h1 className="text-lg font-bold text-fg sm:text-xl">
              Каде е ова во Македонија?
            </h1>
          </div>
          {/* Round progress dots */}
          <div className="flex items-center gap-1.5">
            {daily.rounds.map((_, i) => (
              <span
                key={i}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i < roundsDone
                    ? "bg-accent"
                    : i === currentRoundIndex
                      ? "bg-accent/50 ring-2 ring-accent"
                      : "bg-surface2 ring-1 ring-border"
                }`}
                title={`Локација ${i + 1}`}
              />
            ))}
          </div>
        </div>
        {/* Pre-submission: only the photograph — no name, no coordinates,
            no description, no source link. The photo is the only clue. */}
        <PhotoPanel
          photoUrl={currentChallenge.image.url}
          alt="Загадочна локација во Македонија"
          revealed={false}
          license={currentChallenge.image.license}
        />
      </div>

      <div className="flex flex-col gap-3 lg:pt-9">
        <div className="h-[340px] sm:h-[420px]">
          {/* Keyed per round: a fresh map instance guarantees the previous
              round's correct marker can never survive into this round. */}
          <GameMap
            key={`play-${currentRoundIndex}`}
            guess={guess}
            actual={null}
            interactive
            onGuessChange={setGuess}
          />
        </div>
        <button
          onClick={submit}
          disabled={!guess || submitting}
          className="w-full rounded-xl bg-accent px-6 py-4 text-lg font-bold text-bg shadow-lg shadow-accent/20 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
        >
          {submitting
            ? "Се праќа…"
            : `Потврди го одговорот (Локација ${currentRoundIndex + 1})`}
        </button>
        {submitError && (
          <p className="text-center text-sm text-danger">{submitError}</p>
        )}
        <p className="text-center text-xs text-fg-muted">
          Имаш само еден обид по локација. Ознаката може слободно да се поместува
          пред потврда; потоа е конечна.
        </p>
      </div>
    </div>
  );
}
