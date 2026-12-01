"use client";

import { useEffect, useState } from "react";
import { formatCountdown, msUntilLaunch, TIMEZONE } from "@/lib/daily";
import { LAUNCH_DATE } from "@/data/challenges";

/**
 * Shown when the game is opened before LAUNCH_DATE (day number < 1):
 * no challenge is playable yet, so nothing from the daily sequence,
 * scoring or submission flow is activated.
 */
export default function PreLaunchView() {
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
      <h2 className="mt-4 text-xl font-bold">Играта започнува наскоро</h2>
      <p className="mt-2 text-sm text-fg-muted">
        Првиот дневен предизвик излегува на{" "}
        <span className="font-semibold text-fg">
          {LAUNCH_DATE.slice(8, 10)}.{LAUNCH_DATE.slice(5, 7)}.
          {LAUNCH_DATE.slice(0, 4)}
        </span>{" "}
        во полноќ ({TIMEZONE}).
      </p>
      <p className="mt-6 text-xs font-medium uppercase tracking-widest text-fg-muted">
        До првиот предизвик
      </p>
      <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-accent">
        {ms === null ? "--:--:--" : formatCountdown(ms)}
      </p>
      <p className="mt-6 text-xs text-fg-muted">
        Секој ден по ред три нови локации низ Македонија. Врати се на денот на
        стартување!
      </p>
    </div>
  );
}
