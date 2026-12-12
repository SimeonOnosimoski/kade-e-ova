"use client";

import { useEffect, useState } from "react";
import { formatCountdown, msUntilLaunch } from "@/lib/daily";
import { LAUNCH_DATE } from "@/data/challenges";
import { useLanguage } from "@/lib/useLanguage";

/**
 * Shown when the game is opened before LAUNCH_DATE (day number < 1):
 * no challenge is playable yet, so nothing from the daily sequence,
 * scoring or submission flow is activated.
 */
export default function PreLaunchView() {
  const { t } = useLanguage();
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setMs(msUntilLaunch());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-8 text-center">
      <p className="text-4xl">🇲🇰</p>
      <h2 className="mt-4 text-xl font-bold">{t.prelaunch.title}</h2>
      <p className="mt-2 text-sm text-fg-muted">
        {t.prelaunch.leadBefore}{" "}
        <span className="font-semibold text-fg">
          {LAUNCH_DATE.slice(8, 10)}.{LAUNCH_DATE.slice(5, 7)}.
          {LAUNCH_DATE.slice(0, 4)}
        </span>{" "}
        {t.prelaunch.leadAfter}
      </p>
      <p className="mt-6 text-xs font-medium uppercase tracking-widest text-fg-muted">
        {t.prelaunch.countdown}
      </p>
      <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-accent">
        {ms === null ? "--:--:--" : formatCountdown(ms)}
      </p>
      <p className="mt-6 text-xs text-fg-muted">
        {t.prelaunch.note}
      </p>
    </div>
  );
}
