import { LAUNCH_DATE } from "@/data/challenges";

/** Timezone used to decide "which day is today". */
export const TIMEZONE = "Europe/Skopje";

/**
 * The daily challenge sequence starts on this date (YYYY-MM-DD, in the
 * challenge timezone). Day #1 = LAUNCH_DATE.
 */
export { LAUNCH_DATE };

/** "YYYY-MM-DD" for the given instant, in the challenge timezone. */
export function localDateString(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function dateFromDayString(dateStr: string, utcHours = 12): Date {
  return new Date(
    Date.UTC(
      Number(dateStr.slice(0, 4)),
      Number(dateStr.slice(5, 7)) - 1,
      Number(dateStr.slice(8, 10)),
      utcHours
    )
  );
}

function daysFromEpoch(dateStr: string, epochStr: string): number {
  const a = Date.UTC(
    Number(dateStr.slice(0, 4)),
    Number(dateStr.slice(5, 7)) - 1,
    Number(dateStr.slice(8, 10))
  );
  const b = Date.UTC(
    Number(epochStr.slice(0, 4)),
    Number(epochStr.slice(5, 7)) - 1,
    Number(epochStr.slice(8, 10))
  );
  return Math.round((a - b) / 86_400_000);
}

/** Day number (1-based) for a calendar date in the challenge timezone. */
export function dayNumberFor(dateStr: string): number {
  return daysFromEpoch(dateStr, LAUNCH_DATE) + 1;
}

/** Today's day number (1-based), Europe/Skopje. */
export function todayDayNumber(now: Date = new Date()): number {
  return dayNumberFor(localDateString(now));
}

/** Milliseconds until the next 00:00 in the challenge timezone. */
export function msUntilNextChallenge(now: Date = new Date()): number {
  const dateStr = localDateString(now);
  const [y, m, d] = dateStr.split("-").map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1));
  const nextDateStr = localDateString(next);
  // Local midnight is at some UTC hour between 20:00 and 23:59 depending on
  // DST; probe candidate instants until the local date rolls over.
  for (let hour = 20; hour <= 24; hour++) {
    const candidate = Date.UTC(y, m - 1, d + 1, 0, 0, 0) - (24 - hour) * 3_600_000;
    if (candidate > now.getTime() && localDateString(new Date(candidate)) === nextDateStr) {
      return candidate - now.getTime();
    }
  }
  // Fallback: should be unreachable.
  return Date.UTC(y, m - 1, d + 1) - now.getTime();
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

/**
 * Milliseconds until the launch date's 00:00 in the challenge timezone.
 * Returns 0 once the launch date has been reached (or passed).
 */
export function msUntilLaunch(now: Date = new Date()): number {
  const [y, m, d] = LAUNCH_DATE.split("-").map(Number);
  // Local midnight of the launch date falls between 20:00 and 23:59 UTC on
  // the previous day depending on DST; probe candidate instants.
  for (let hour = 20; hour <= 24; hour++) {
    const candidate = Date.UTC(y, m - 1, d, 0, 0, 0) - (24 - hour) * 3_600_000;
    if (candidate > now.getTime() && localDateString(new Date(candidate)) === LAUNCH_DATE) {
      return candidate - now.getTime();
    }
  }
  return 0;
}

/**
 * The Monday (YYYY-MM-DD, challenge timezone) that starts the week
 * containing the given date. Weeks run Mon 00:00 → Sun 23:59 Skopje.
 */
export function weekStartFor(dateStr: string): string {
  const date = dateFromDayString(dateStr);
  // getUTCDay: 0 = Sunday … 6 = Saturday; map to days since Monday.
  const dow = date.getUTCDay();
  const sinceMonday = dow === 0 ? 6 : dow - 1;
  const monday = new Date(date);
  monday.setUTCDate(monday.getUTCDate() - sinceMonday);
  return localDateString(monday);
}

/** The week start (Monday) for today, challenge timezone. */
export function currentWeekStart(now: Date = new Date()): string {
  return weekStartFor(localDateString(now));
}

/** Days 1..7 of the week as YYYY-MM-DD strings. */
export function weekDays(weekStart: string): string[] {
  const start = dateFromDayString(weekStart);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setUTCDate(d.getUTCDate() + i);
    return localDateString(d);
  });
}

/** Number of days still remaining in the week (including today). */
export function daysRemainingInWeek(now: Date = new Date()): number {
  const today = localDateString(now);
  const days = weekDays(currentWeekStart(now));
  return days.filter((d) => d >= today).length;
}
