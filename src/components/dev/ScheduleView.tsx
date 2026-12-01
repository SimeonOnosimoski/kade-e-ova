"use client";

import { useEffect, useState } from "react";
import { CHALLENGES, LAUNCH_DATE } from "@/data/challenges";
import { ROUNDS_PER_DAY } from "@/lib/geo";
import { dailyChallengeForDayNumber, todayDayNumber } from "@/lib/rotation";
import { dateFromDayString, TIMEZONE } from "@/lib/daily";

const DIFFICULTY = ["Лесна", "Средна", "Тешка"] as const;

/** Calendar date (YYYY-MM-DD, challenge timezone) assigned to a day number. */
function dateForDayNumber(dayNumber: number): string {
  const d = dateFromDayString(LAUNCH_DATE);
  d.setUTCDate(d.getUTCDate() + (dayNumber - 1));
  return d.toISOString().slice(0, 10);
}

export default function ScheduleView() {
  const groups = Math.floor(CHALLENGES.length / ROUNDS_PER_DAY);
  // Time-dependent parts render only after mount (hydration-safe).
  const [activeDay, setActiveDay] = useState<number | null>(null);
  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- current day is only known after hydration */
    setActiveDay(todayDayNumber());
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-fg-muted">
         DEV · САМО ЛОКАЛНО
        </p>
        <h1 className="mt-1 text-2xl font-bold">Распоред на дневните предизвици</h1>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-4">
            <dt className="text-fg-muted">Стартување (Ден #1, 00:00 {TIMEZONE})</dt>
            <dd className="mt-1 font-semibold">{LAUNCH_DATE}</dd>
          </div>
          <div className="rounded-xl border border-border bg-surface p-4">
            <dt className="text-fg-muted">Активен предизвик денес</dt>
            <dd className="mt-1 font-semibold">
              {activeDay === null
                ? "…"
                : `Ден #${String(activeDay).padStart(3, "0")} — ${dateForDayNumber(activeDay)}`}
            </dd>
          </div>
        </dl>
        <div className="mt-3 rounded-xl border border-border bg-surface p-4 text-sm">
          <p className="text-fg-muted">
            Циклус: {groups} дена уникална содржина ({CHALLENGES.length} локации, по {ROUNDS_PER_DAY} на ден).
          </p>
          <p className="mt-1">
            По Ден #{groups}: содржината се <strong>повторува од Ден #1</strong> —{" "}
            <code className="text-accent">
              dailyChallengeForDayNumber → (dayNumber − 1) % {groups}
            </code>{" "}
            во <code>src/lib/rotation.ts</code>. Денот брои понатаму бесконечно
            (Ден #15 = содржина на Ден #1, но со нов календарски датум), така
            што играта никогаш не се запира. За официјалниот режим, базата е
            претходно синхронизирана за 400 дена преку <code>npm run supabase:sync</code>.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        {Array.from({ length: groups }, (_, g) => {
          const dayNumber = g + 1;
          const daily = dailyChallengeForDayNumber(dayNumber);
          const date = dateForDayNumber(dayNumber);
          const isActive = activeDay === dayNumber;
          return (
            <section
              key={dayNumber}
              className={`rounded-2xl border bg-surface p-4 ${
                isActive ? "border-accent" : "border-border"
              }`}
            >
              <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold">
                Ден #{String(dayNumber).padStart(3, "0")}
                <span className="text-sm font-normal text-fg-muted">{date}</span>
                {isActive && (
                  <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-bg">
                    АКТИВЕН
                  </span>
                )}
              </h2>
              <ul className="mt-3 space-y-3">
                {daily.rounds.map((c, i) => (
                  <li
                    key={c.id}
                    className="flex items-center gap-4 rounded-xl border border-border bg-surface2 p-3"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.image.url}
                      alt={c.image.alt}
                      loading="lazy"
                      width={112}
                      height={72}
                      className="h-[72px] w-[112px] shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 text-sm">
                      <p className="font-semibold">
                        Рунда {i + 1}/{ROUNDS_PER_DAY} ·{" "}
                        <span className="text-accent">{DIFFICULTY[i]}</span>
                      </p>
                      <p className="mt-0.5 truncate">
                        {c.nameMk} <span className="text-fg-muted">({c.nameEn})</span>
                      </p>
                      <p className="mt-0.5 truncate text-fg-muted">
                        {c.image.url.replace("/challenges/", "")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
}
