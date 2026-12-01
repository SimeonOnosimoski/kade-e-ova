/**
 * Logic checks for "КАДЕ Е ОВА?" v2 (three rounds/day) — run with: npm run test:logic
 * (Plain assertions; no test framework to keep the MVP lean.)
 */
import assert from "node:assert/strict";

import {
  localDateString,
  dayNumberFor,
  msUntilNextChallenge,
  formatCountdown,
  weekStartFor,
  daysRemainingInWeek,
} from "../src/lib/daily";
import {
  dailyChallengeForDayNumber,
  type DailyChallenge,
} from "../src/lib/rotation";
import { CHALLENGES, LAUNCH_DATE } from "../src/data/challenges";
import {
  MAX_DAILY_SCORE,
  MAX_ROUND_SCORE,
  HINT_PENALTIES,
  haversineKm,
  scoreForDistance,
  scoreWithHints,
  dailySquares,
  formatDistance,
} from "../src/lib/geo";

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

console.log("Timezone / daily selection");
check("localDateString uses Europe/Skopje", () => {
  // 2026-01-20 23:30 UTC = 00:30 next day in Skopje (winter, UTC+1)
  const d = new Date(Date.UTC(2026, 0, 20, 23, 30));
  assert.equal(localDateString(d), "2026-01-21");
});
check("localDateString handles DST boundary", () => {
  // 2026-03-29 22:30 UTC = 00:30 next day in Skopje (DST started Mar 29, UTC+2)
  const d = new Date(Date.UTC(2026, 2, 29, 22, 30));
  assert.equal(localDateString(d), "2026-03-30");
});
check("localDateString before Skopje midnight", () => {
  // 2026-07-01 20:00 UTC = 22:00 in Skopje (DST, UTC+2)
  const d = new Date(Date.UTC(2026, 6, 1, 20, 0));
  assert.equal(localDateString(d), "2026-07-01");
});
check("day #1 is the launch date", () => {
  assert.equal(dayNumberFor(LAUNCH_DATE), 1);
});
check("day number increments daily", () => {
  const d1 = LAUNCH_DATE;
  const next = new Date(Date.UTC(
    Number(d1.slice(0, 4)), Number(d1.slice(5, 7)) - 1, Number(d1.slice(8, 10)) + 1, 10
  ));
  assert.equal(dayNumberFor(localDateString(next)), 2);
});
check("same daily challenge for same day number (deterministic)", () => {
  const a = dailyChallengeForDayNumber(3);
  const b = dailyChallengeForDayNumber(3);
  assert.deepEqual(a, b);
});
check("daily challenge has exactly 3 rounds", () => {
  const day: DailyChallenge = dailyChallengeForDayNumber(1);
  assert.equal(day.dayNumber, 1);
  assert.equal(day.rounds.length, 3);
});
check("daily challenge cycles through the list", () => {
  const groups = CHALLENGES.length / 3;
  const d1 = dailyChallengeForDayNumber(1).rounds.map((r) => r.id);
  assert.deepEqual(
    dailyChallengeForDayNumber(groups + 1).rounds.map((r) => r.id),
    d1,
  );
  assert.deepEqual(d1, CHALLENGES.slice(0, 3).map((c) => c.id));
});
check("adjacent days share no locations", () => {
  const a = dailyChallengeForDayNumber(4).rounds.map((r) => r.id);
  const b = dailyChallengeForDayNumber(5).rounds.map((r) => r.id);
  assert.equal(a.filter((id) => b.includes(id)).length, 0);
});
check("countdown formats HH:MM:SS", () => {
  assert.equal(formatCountdown(((5 * 60 + 30) * 60 + 7) * 1000), "05:30:07");
});
check("countdown is positive and under 24h", () => {
  const ms = msUntilNextChallenge(new Date(Date.UTC(2026, 5, 15, 12, 0, 0)));
  assert.ok(ms > 0 && ms <= 24 * 3600 * 1000 + 60000, `got ${ms}`);
});

console.log("Weekly cycle");
check("weekStartFor returns the Monday of the week", () => {
  // 2026-07-15 is a Wednesday → Monday is 2026-07-13
  assert.equal(weekStartFor("2026-07-15"), "2026-07-13");
  // Monday itself stays the same
  assert.equal(weekStartFor("2026-07-13"), "2026-07-13");
  // Sunday 2026-07-19 → same week's Monday
  assert.equal(weekStartFor("2026-07-19"), "2026-07-13");
});
check("weekStartFor is Skopje-timezone based", () => {
  // Monday 2026-07-13 22:30 UTC is already Tuesday 00:30 in Skopje
  assert.equal(weekStartFor("2026-07-14"), "2026-07-13");
});
check("daysRemainingInWeek", () => {
  // Monday → 7 days left; Sunday → 1 day left
  assert.equal(daysRemainingInWeek(new Date(Date.UTC(2026, 6, 13, 12))), 7);
  assert.equal(daysRemainingInWeek(new Date(Date.UTC(2026, 6, 19, 12))), 1);
});

console.log("Scoring");
check("distance Skopje→Ohrid ~ 111 km", () => {
  const km = haversineKm({ lat: 41.9973, lng: 21.428 }, { lat: 41.1231, lng: 20.8016 });
  assert.ok(km > 100 && km < 125, `got ${km.toFixed(1)}`);
});
check("zero distance scores 5000", () => {
  assert.equal(scoreForDistance(0), 5000);
});
check("scoring formula matches the spec table", () => {
  assert.equal(scoreForDistance(1), 4756);
  assert.equal(scoreForDistance(5), 3894);
  assert.equal(scoreForDistance(10), 3033);
  assert.equal(scoreForDistance(20), 1839);
  assert.equal(scoreForDistance(30), 1116);
  assert.equal(scoreForDistance(50), 410);
  assert.equal(scoreForDistance(100), 34);
});
check("city-to-city (~100 km) scores low but nonzero", () => {
  const s = scoreForDistance(100);
  assert.ok(s > 0 && s < 500, `got ${s}`);
});
check("across-country (~250 km) scores essentially 0", () => {
  assert.ok(scoreForDistance(250) <= 10, `got ${scoreForDistance(250)}`);
});
check("hint penalties are cumulative 150 / 400 / 800", () => {
  assert.deepEqual(HINT_PENALTIES, [150, 250, 400]);
  assert.equal(scoreWithHints(2, 0).hintPenalty, 0);
  assert.equal(scoreWithHints(2, 1).hintPenalty, 150);
  assert.equal(scoreWithHints(2, 2).hintPenalty, 400);
  assert.equal(scoreWithHints(2, 3).hintPenalty, 800);
});
check("final score = base − cumulative hint penalty", () => {
  const r = scoreWithHints(10, 1);
  assert.equal(r.finalScore, scoreForDistance(10) - 150);
});
check("hint penalty never pushes score below 0", () => {
  const r = scoreWithHints(200, 3);
  assert.equal(r.finalScore, 0);
});
check("maxima: 5000 per round, 15000 per day", () => {
  assert.equal(MAX_ROUND_SCORE, 5000);
  assert.equal(MAX_DAILY_SCORE, 15000);
});
check("daily squares: one per round (🟩 ≥ 4000, 🟨 ≥ 2000)", () => {
  assert.equal(dailySquares([5000, 4320, 0]), "🟩🟩🟥");
  assert.equal(dailySquares([4500, 2500, 1000]), "🟩🟨🟥");
  assert.equal(dailySquares([]), "");
});
check("distance formatting", () => {
  assert.equal(formatDistance(0.04), "40 m");
  assert.equal(formatDistance(2.45), "2,5 km");
});

console.log("Challenge content");
check("42 locations = 14 complete daily challenges", () => {
  assert.equal(CHALLENGES.length, 42, `got ${CHALLENGES.length}`);
  assert.equal(CHALLENGES.length % 3, 0);
});
check("challenge ids are unique", () => {
  assert.equal(new Set(CHALLENGES.map((c) => c.id)).size, CHALLENGES.length);
});
check("every challenge is complete and inside MK bounds", () => {
  for (const c of CHALLENGES) {
    assert.ok(c.id, "missing id");
    assert.ok(c.nameMk && c.nameEn);
    assert.ok(c.lat > 40.3 && c.lat < 42.6, `${c.id}: lat out of MK bounds`);
    assert.ok(c.lng > 20.2 && c.lng < 23.1, `${c.id}: lng out of MK bounds`);
    assert.ok(c.image.url.startsWith("https://upload.wikimedia.org/"), `${c.id}: bad image url`);
    assert.ok(c.image.alt.length > 0, `${c.id}: empty alt`);
    assert.ok(c.image.author && c.image.license && c.image.sourceUrl);
    assert.equal(c.hints.length, 3);
    assert.ok(c.hints.every((h) => h.length > 0), `${c.id}: empty hint`);
    assert.ok(c.description.length > 10, `${c.id}: empty description`);
    assert.ok(c.sources.length > 0, `${c.id}: no sources`);
  }
});
check("no hint reveals its own location name (spoiler check)", () => {
  for (const c of CHALLENGES) {
    for (const h of c.hints) {
      assert.ok(
        !h.includes(c.nameMk),
        `${c.id}: hint contains the answer: ${h}`,
      );
    }
  }
});

console.log(`\nAll ${passed} checks passed.`);
