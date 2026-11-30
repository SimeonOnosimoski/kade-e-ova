"use client";

import { useEffect, useState } from "react";
import { formatCountdown, msUntilNextChallenge } from "@/lib/daily";

/** Live countdown to 00:00 Europe/Skopje. Renders only after mount. */
export default function Countdown({ onExpire }: { onExpire?: () => void }) {
  const [seconds, setSeconds] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setSeconds(Math.ceil(msUntilNextChallenge() / 1000));
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (seconds !== null && seconds <= 0) onExpire?.();
  }, [seconds, onExpire]);

  if (seconds === null) {
    return <span className="tabular-nums">--:--:--</span>;
  }
  return (
    <span className="tabular-nums font-semibold tracking-wide">
      {formatCountdown(seconds * 1000)}
    </span>
  );
}
