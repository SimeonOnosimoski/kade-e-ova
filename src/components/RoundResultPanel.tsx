"use client";

import type { Challenge, RoundResult } from "@/lib/types";
import {
  MAX_ROUND_SCORE,
  formatDistance,
  formatScore,
  roundResultMessage,
} from "@/lib/geo";
import { pickLang, useLanguage } from "@/lib/useLanguage";

interface RoundResultPanelProps {
  record: RoundResult;
  challenge: Challenge;
  roundNumber: number;
  totalRounds: number;
  isPractice: boolean;
  onNext: () => void;
}

/** Per-round result shown between rounds (and after the final round). */
export default function RoundResultPanel({
  record,
  challenge,
  roundNumber,
  totalRounds,
  isPractice,
  onNext,
}: RoundResultPanelProps) {
  const { t, lang } = useLanguage();
  const isLast = roundNumber === totalRounds;
  const scorePct = Math.round((record.score / MAX_ROUND_SCORE) * 100);

  return (
    <div className="animate-rise space-y-5">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          {t.play.locationProgress(roundNumber, totalRounds)}
        </p>
        <div className="mt-2 text-4xl font-extrabold tracking-tight text-accent sm:text-5xl">
          {formatScore(record.score)}
          <span className="text-lg font-semibold text-fg-muted sm:text-xl">
            {" "}
            / 5.000
          </span>
        </div>
        <p className="mt-2 text-base font-medium text-fg">
          {roundResultMessage(record.score, lang)}
        </p>
        {isPractice && (
          <p className="mt-1 text-xs text-fg-muted">
            {t.result.practiceNote}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            {t.result.distance}
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">
            {formatDistance(record.distanceKm)}
          </div>
        </div>
        <div className="rounded-xl bg-surface2 px-2 py-3 ring-1 ring-border">
          <div className="text-[11px] uppercase tracking-wider text-fg-muted">
            {t.result.accuracy}
          </div>
          <div className="mt-0.5 text-lg font-bold text-fg">{scorePct}%</div>
        </div>
      </div>

      <div className="rounded-xl bg-surface2 px-4 py-3 text-center ring-1 ring-border">
        <p className="text-sm font-semibold text-fg">
          {pickLang(lang, challenge.nameMk, challenge.nameEn)}
        </p>
        <p className="mt-0.5 text-[11px] uppercase tracking-wider text-fg-muted">
          {t.result.region}: {pickLang(lang, challenge.regionMk, challenge.regionEn)}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
          {pickLang(lang, challenge.descriptionMk, challenge.descriptionEn)}
        </p>
        <p className="mt-2 text-[11px] text-fg-muted/80">
          {challenge.image.sourceUrl ? (
            <>
              📷 {challenge.image.author} · {challenge.image.license} ·{" "}
              <a
                href={challenge.image.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-fg-muted/40 underline-offset-2 hover:text-fg"
              >
                Wikimedia Commons
              </a>
            </>
          ) : (
            // Author's own photo (no Commons page): credit, but no link.
            <>{t.photo.creditPrefix} {challenge.image.author}</>
          )}
        </p>
      </div>

      <button
        onClick={onNext}
        className="w-full rounded-xl bg-accent px-6 py-4 text-lg font-bold text-bg shadow-lg shadow-accent/20 transition hover:brightness-110 active:scale-[0.99]"
      >
        {isLast ? t.result.seeFinal : t.result.next}
      </button>
    </div>
  );
}
