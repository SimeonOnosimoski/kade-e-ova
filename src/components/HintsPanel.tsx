"use client";

import { HINT_PENALTIES } from "@/lib/geo";

interface HintsPanelProps {
  hints: readonly [string, string, string];
  revealed: number;
  onReveal: (index: number) => void;
  disabled?: boolean;
}

export default function HintsPanel({
  hints,
  revealed,
  onReveal,
  disabled,
}: HintsPanelProps) {
  return (
    <div className="space-y-2">
      {hints.map((hint, i) => {
        const isVisible = i < revealed;
        const isNext = i === revealed;
        return (
          <div key={i}>
            {isVisible ? (
              <div className="flex items-start gap-2.5 rounded-xl bg-surface2 px-3.5 py-2.5 text-sm text-fg ring-1 ring-border animate-rise">
                <span className="mt-px shrink-0 text-accent">{i + 1}.</span>
                <span className="leading-relaxed">{hint}</span>
              </div>
            ) : isNext && !disabled ? (
              <button
                onClick={() => onReveal(i)}
                disabled={disabled}
                className="group flex w-full items-center justify-between rounded-xl border border-dashed border-border px-3.5 py-2.5 text-sm text-fg-muted transition hover:border-accent/50 hover:text-fg"
              >
                <span>📍 Откриј индиција {i + 1}</span>
                <span className="text-xs text-fg-muted/80 transition group-hover:text-accent">
                  (−{HINT_PENALTIES[i]} поени)
                </span>
              </button>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
