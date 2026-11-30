"use client";

import { Modal } from "./StatsModal";
import { loadState } from "@/lib/storage";
import { todayDayNumber } from "@/lib/daily";
import { formatScore } from "@/lib/geo";
import type { AnswerRecord } from "@/lib/types";

interface ArchiveModalProps {
  open: boolean;
  onClose: () => void;
  onSelectDay: (dayNumber: number) => void;
}

/** List of past daily challenges. Selecting one opens practice mode. */
export default function ArchiveModal({ open, onClose, onSelectDay }: ArchiveModalProps) {
  if (!open) return null;
  const today = todayDayNumber();
  const { answers, practice } = loadState();

  const days: Array<{ day: number; official?: AnswerRecord; practice?: AnswerRecord }> = [];
  for (let day = today - 1; day >= Math.max(1, today - 30); day--) {
    days.push({
      day,
      official: answers[String(day)],
      practice: practice[String(day)],
    });
  }

  return (
    <Modal open={open} onClose={onClose} title="🗓️ Архива">
      <p className="mb-4 text-xs text-fg-muted">
        Претходните предизвици се достапни за вежбање. Тие не го менуваат
        официјалниот резултат.
      </p>
      {days.length === 0 ? (
        <p className="py-6 text-center text-sm text-fg-muted">
          Архивата ќе се пополни по првиот ден од играта.
        </p>
      ) : (
        <ul className="space-y-2">
          {days.map(({ day, official, practice: prac }) => {
            const dayLabel = String(day).padStart(3, "0");
            return (
              <li key={day}>
                <button
                  onClick={() => {
                    onSelectDay(day);
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-xl bg-surface2 px-4 py-3 text-left ring-1 ring-border transition hover:ring-accent/50"
                >
                  <span className="font-semibold text-fg">Ден #{dayLabel}</span>
                  <span className="flex items-center gap-2 text-xs text-fg-muted">
                    {official ? (
                      <span className="rounded-full bg-accent/15 px-2.5 py-1 font-semibold text-accent">
                        {formatScore(official.score)} ⭐
                      </span>
                    ) : null}
                    {prac && !official ? (
                      <span className="rounded-full bg-fg-muted/15 px-2.5 py-1 font-semibold text-fg-muted">
                        вежбано
                      </span>
                    ) : null}
                    {!official && !prac ? <span>играј →</span> : null}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </Modal>
  );
}
