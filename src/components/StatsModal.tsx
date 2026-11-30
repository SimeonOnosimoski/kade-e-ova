"use client";

import { computeStats } from "@/lib/storage";
import { formatScore } from "@/lib/geo";

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="animate-rise max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 ring-1 ring-border sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-fg">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Затвори"
            className="rounded-full p-1.5 text-fg-muted transition hover:bg-surface2 hover:text-fg"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function StatsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;
  const stats = computeStats();

  const items: Array<[string, string]> = [
    ["Одиграни игри", String(stats.gamesPlayed)],
    ["Просечен резултат", formatScore(stats.averageScore)],
    ["Најдобар резултат", formatScore(stats.bestScore)],
    ["Вкупно поени", formatScore(stats.totalPoints)],
    ["Тековна серија", `${stats.currentStreak} 🔥`],
    ["Најдолга серија", `${stats.longestStreak} 🔥`],
    ["Прецизни погодоци", String(stats.perfectCount)],
  ];

  return (
    <Modal open={open} onClose={onClose} title="📊 Статистика">
      {stats.gamesPlayed === 0 ? (
        <p className="py-6 text-center text-sm text-fg-muted">
          Сè уште нема одиграни игри. Играј денешниот предизвик за да почнеш!
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2.5">
          {items.map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl bg-surface2 px-4 py-4 text-center ring-1 ring-border"
            >
              <div className="text-2xl font-extrabold text-fg">{value}</div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-fg-muted">
                {label}
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
