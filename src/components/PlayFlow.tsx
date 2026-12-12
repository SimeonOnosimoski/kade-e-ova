"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { DailyResult, Guess, RoundResult } from "@/lib/types";
import type { DailyChallenge } from "@/lib/rotation";
import { challengeForRoundRecord } from "@/lib/rotation";
import {
  getRoundResult,
  saveRoundResult,
} from "@/lib/storage";
import { submitRoundLocal, submitRoundOfficial, backendMode } from "@/lib/backend";
import { pickLang, useLanguage } from "@/lib/useLanguage";
import PhotoPanel from "./PhotoPanel";
import RoundResultPanel from "./RoundResultPanel";
import DailyResultsView from "./DailyResultsView";

function MapLoading() {
  const { t } = useLanguage();
  return (
    <div className="flex h-full items-center justify-center rounded-2xl bg-surface2 text-sm text-fg-muted">
      {t.map.loading}
    </div>
  );
}

const GameMap = dynamic(() => import("./GameMap"), {
  ssr: false,
  loading: () => <MapLoading />,
});

interface PlayFlowProps {
  daily: DailyChallenge;
  /** Official result so far (resume support). */
  officialResult: DailyResult | null;
  isPractice: boolean;
  /** Called when the official daily state changes (to refresh the shell). */
  onOfficialChange?: () => void;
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
}: PlayFlowProps) {
  const { t, lang } = useLanguage();
  const [result, setResult] = useState<DailyResult | null>(officialResult);
  const [guess, setGuess] = useState<Guess | null>(null);
  const [lastRecord, setLastRecord] = useState<RoundResult | null>(null);
  /** challengeId of the result screen the player has dismissed ("Next location"). */
  const [dismissedId, setDismissedId] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const roundsDone = result?.rounds.length ?? 0;
  const isComplete = roundsDone >= daily.rounds.length;
  /** Next PLAYABLE round — never used for the result screen's data. */
  const playIndex = roundsDone;

  // The component remounts per day (see `key` in Game.tsx), so initial state
  // covers resume. The record shown on a result screen comes from the stored
  // submission — NOT from the playable index — so a refresh (or a just-made
  // submission) restores exactly that round's result. A dismissed record is
  // filtered by its challengeId so the player advances to the next round.
  const shownRecord =
    [
      lastRecord,
      isPractice ? getRoundResult(daily.dayNumber, playIndex, true) : null,
      !isPractice && roundsDone > 0 && !isComplete
        ? getRoundResult(daily.dayNumber, playIndex - 1, false)
        : null,
    ].find((r) => r && r.challengeId !== dismissedId) ?? null;
  const activeRecord = shownRecord;

  /**
   * The challenge belonging to the DISPLAYED result — resolved by the
   * record's own challengeId, never by the next playable round index.
   */
  const shownChallenge = shownRecord
    ? challengeForRoundRecord(daily, shownRecord)
    : null;

  /**
   * Mobile UX: whenever the PLAYING phase moves to a new location, bring the
   * page back to the top so the new photo is immediately visible. The result
   * screen keeps its position; scrolling happens only after it is dismissed
   * (or when the playable round changes while no result is shown).
   */
  const playChallengeId = daily.rounds[playIndex]?.id;
  const activeRecordId = activeRecord?.challengeId ?? null;
  useEffect(() => {
    if (!activeRecordId && playChallengeId) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [playChallengeId, activeRecordId]);

  const submit = async () => {
    if (!guess || submitting) return;
    const challenge = daily.rounds[playIndex];
    setSubmitting(true);
    setSubmitError(null);
    try {
      let score: number;
      let distanceKm: number;
      if (backendMode === "official" && !isPractice) {
        const res = await submitRoundOfficial(
          daily.dayNumber,
          playIndex,
          challenge.id,
          guess
        );
        ({ score, distanceKm } = res);
      } else {
        const res = submitRoundLocal(challenge, guess);
        ({ score, distanceKm } = res);
      }
      const record: RoundResult = {
        roundIndex: playIndex,
        challengeId: challenge.id,
        guess,
        distanceKm,
        score,
        submittedAt: new Date().toISOString(),
      };
      saveRoundResult(daily.dayNumber, record, isPractice);
      setLastRecord(record);
      setDismissedId(null);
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
          ? t.play.submitError(err.message.slice(0, 120))
          : t.play.submitErrorShort
      );
    } finally {
      setSubmitting(false);
    }
  };

  const nextRound = () => {
    setGuess(null);
    if (activeRecord) setDismissedId(activeRecord.challengeId);
    // Mobile UX: the next round starts at the top of the page.
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  if (activeRecord && shownChallenge) {
    // Result screen for the SUBMITTED round only. Every piece of round data
    // (name, photo, coordinates) comes from shownChallenge — resolved from
    // the record's challengeId — never from the next playable round.
    return (
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-bold text-fg sm:text-xl">
              {pickLang(lang, shownChallenge.nameMk, shownChallenge.nameEn)}
            </h2>
            <span className="text-sm font-semibold text-fg-muted">
              {t.play.locationProgress(shownRecord!.roundIndex + 1, daily.rounds.length)}
            </span>
          </div>
          <PhotoPanel
            photoUrl={shownChallenge.image.url}
            alt={pickLang(
              lang,
              shownChallenge.image.alt,
              `${shownChallenge.nameEn} — ${shownChallenge.regionEn}`
            )}
            revealed
            author={shownChallenge.image.author}
            license={shownChallenge.image.license}
            sourceUrl={shownChallenge.image.sourceUrl}
          />
          <div className="h-[320px] sm:h-[420px]">
            <GameMap
              key={`reveal-${shownChallenge.id}`}
              guess={activeRecord.guess}
              actual={{ lat: shownChallenge.lat, lng: shownChallenge.lng }}
              interactive={false}
            />
          </div>
        </div>
        <div className="lg:pt-9">
          <RoundResultPanel
            record={activeRecord}
            challenge={shownChallenge}
            roundNumber={shownRecord!.roundIndex + 1}
            totalRounds={daily.rounds.length}
            isPractice={isPractice}
            onNext={nextRound}
          />
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <DailyResultsView
        result={result!}
        isPractice={isPractice}
      />
    );
  }

  const playChallenge = daily.rounds[playIndex];

  /* ---------- PLAY PHASE ---------- */
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              {t.play.todayLabel} · {t.play.locationProgress(playIndex + 1, daily.rounds.length)}
            </p>
            <h1 className="text-lg font-bold text-fg sm:text-xl">
              {t.play.question}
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
                    : i === playIndex
                      ? "bg-accent/50 ring-2 ring-accent"
                      : "bg-surface2 ring-1 ring-border"
                }`}
                title={t.play.locationProgress(i + 1, daily.rounds.length)}
              />
            ))}
          </div>
        </div>
        {/* Pre-submission: only the photograph — no name, no coordinates,
            no description, no source link. The photo is the only clue. */}
        <PhotoPanel
          photoUrl={playChallenge.image.url}
          alt={t.play.mysteryAlt}
          revealed={false}
          license={playChallenge.image.license}
        />
      </div>

      <div className="flex flex-col gap-3 lg:pt-9">
        <div className="h-[340px] sm:h-[420px]">
          {/* Keyed per round: a fresh map instance guarantees the previous
              round's correct marker can never survive into this round. */}
          <GameMap
            key={`play-${playIndex}`}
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
          {submitting ? t.play.submitting : t.play.submit(playIndex + 1)}
        </button>
        {submitError && (
          <p className="text-center text-sm text-danger">{submitError}</p>
        )}
        <p className="text-center text-xs text-fg-muted">
          {t.play.oneTryHint}
        </p>
      </div>
    </div>
  );
}
