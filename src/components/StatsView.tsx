"use client";

import { useEffect, useState } from "react";
import { computeStats, getAchievements, ALL_ACHIEVEMENTS, getIdentity } from "@/lib/storage";
import { formatScore } from "@/lib/geo";
import { backendMode, updatePlayerName } from "@/lib/backend";
import { pickLang, useLanguage } from "@/lib/useLanguage";

/** Statistics + achievements + display name. */
export default function StatsView() {
  const { t, lang } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState<ReturnType<typeof computeStats> | null>(null);
  const [unlocked, setUnlocked] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- localStorage must be read after hydration */
    setStats(computeStats());
    setUnlocked(getAchievements());
    setName(getIdentity().displayName);
    setMounted(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (!mounted || !stats) {
    return (
      <div className="flex justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
      </div>
    );
  }

  const onSaveName = async () => {
    await updatePlayerName(name.trim() || t.stats.defaultName);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const items: Array<[string, string]> = [
    [t.stats.gamesPlayed, String(stats.gamesPlayed)],
    [t.stats.averageScore, formatScore(stats.averageScore)],
    [t.stats.bestDay, formatScore(stats.bestScore)],
    [t.stats.totalPoints, formatScore(stats.totalPoints)],
    [t.stats.currentStreak, `${stats.currentStreak} 🔥`],
    [t.stats.longestStreak, `${stats.longestStreak} 🔥`],
    [t.stats.perfectHits, String(stats.perfectCount)],
    [
      t.stats.mode,
      backendMode === "official" ? t.mode.officialShort : t.mode.localShort,
    ],
  ];

  return (
    <div className="mx-auto max-w-xl space-y-6">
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

      <div>
        <h3 className="mb-3 text-center text-sm font-semibold uppercase tracking-widest text-fg-muted">
          {t.stats.achievements}
        </h3>
        <div className="space-y-2">
          {ALL_ACHIEVEMENTS.map((a) => {
            const isUnlocked = unlocked.includes(a.id);
            return (
              <div
                key={a.id}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 ring-1 transition ${
                  isUnlocked
                    ? "bg-accent/10 ring-accent/40"
                    : "bg-surface2 opacity-55 ring-border"
                }`}
              >
                <span className={`text-2xl ${isUnlocked ? "" : "grayscale"}`}>
                  {a.emoji}
                </span>
                <div className="flex-1">
                  <div className="font-bold text-fg">
                    {pickLang(lang, a.nameMk, a.nameEn)}
                  </div>
                  <div className="text-xs text-fg-muted">
                    {t.stats.daysInRow(a.days)}
                  </div>
                </div>
                {isUnlocked && <span className="text-accent">✓</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl bg-surface p-4 ring-1 ring-border">
        <label className="text-sm font-semibold text-fg" htmlFor="display-name">
          {t.stats.nameLabel}
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="display-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.stats.namePlaceholder}
            maxLength={24}
            className="min-w-0 flex-1 rounded-xl bg-surface2 px-3.5 py-2.5 text-sm text-fg ring-1 ring-border outline-none transition focus:ring-accent/60"
          />
          <button
            onClick={onSaveName}
            className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-bg transition hover:brightness-110"
          >
            {saved ? t.stats.saved : t.stats.save}
          </button>
        </div>
      </div>
    </div>
  );
}
