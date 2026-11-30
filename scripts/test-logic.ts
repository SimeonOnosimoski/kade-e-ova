/**
 * Logic checks for "КАДЕ Е ОВА?" — run with: npm run test:logic
 * (Plain assertions; no test framework to keep the MVP lean.)
 */
import assert from "node:assert/strict";

import {
  localDateString,
  dayNumberFor,
  msUntilNextChallenge,
  formatCountdown,
} from "../src/lib/daily";
import { challengeForDayNumber } from "../src/lib/rotation";
import { CHALLENGES, LAUNCH_DATE } from "../src/data/challenges";
import {
  haversineKm,
  scoreForDistance,
  scoreWithHints,
  scoreSquares,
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
check("same challenge for same day number (deterministic)", () => {
  const a = challengeForDayNumber(3);
  const b = challengeForDayNumber(3);
  assert.equal(a.id, b.id);
});
check("challenge cycles through the list", () => {
  assert.equal(challengeForDayNumber(1).id, CHALLENGES[0].id);
  assert.equal(challengeForDayNumber(CHALLENGES.length + 1).id, CHALLENGES[0].id);
});
check("countdown formats HH:MM:SS", () => {
  assert.equal(formatCountdown(((5 * 60 + 30) * 60 + 7) * 1000), "05:30:07");
});
check("countdown is positive and under 24h", () => {
  const ms = msUntilNextChallenge(new Date(Date.UTC(2026, 5, 15, 12, 0, 0)));
  assert.ok(ms > 0 && ms <= 24 * 3600 * 1000 + 60000, `got ${ms}`);
});

console.log("Scoring");
check("distance Skopje→Ohrid ~ 111 km", () => {
  const km = haversineKm({ lat: 41.9973, lng: 21.428 }, { lat: 41.1231, lng: 20.8016 });
  assert.ok(km > 100 && km < 125, `got ${km.toFixed(1)}`);
});
check("zero distance scores 5000", () => {
  assert.equal(scoreForDistance(0), 5000);
});
check("perfect radius scores 5000", () => {
  assert.equal(scoreForDistance(0.1), 5000);
});
check("close guess (~2 km) scores well above 4000", () => {
  const s = scoreForDistance(2);
  assert.ok(s > 4000 && s < 5000, `got ${s}`);
});
check("city-to-city (~100 km) scores low but nonzero", () => {
  const s = scoreForDistance(100);
  assert.ok(s > 0 && s < 500, `got ${s}`);
});
check("across-country (~250 km) scores essentially 0", () => {
  assert.ok(scoreForDistance(250) <= 10, `got ${scoreForDistance(250)}`);
});
check("hint penalty subtracts 250 per hint", () => {
  assert.deepEqual(scoreWithHints(2, 0), { baseScore: scoreForDistance(2), hintPenalty: 0, finalScore: scoreForDistance(2) });
  const one = scoreWithHints(2, 1);
  assert.equal(one.hintPenalty, 250);
  assert.equal(one.finalScore, scoreForDistance(2) - 250);
});
check("hint penalty never goes below 0", () => {
  const r = scoreWithHints(200, 3);
  assert.equal(r.finalScore, 0);
});
check("score squares show bands", () => {
  assert.equal(scoreSquares(5000), "🟩🟩🟩🟩🟩");
  assert.equal(scoreSquares(4320), "🟩🟩🟩🟩🟨");
  assert.equal(scoreSquares(0), "🟥🟥🟥🟥🟥");
});
check("distance formatting", () => {
  assert.equal(formatDistance(0.04), "40 m");
  assert.equal(formatDistance(2.45), "2,5 km");
});

console.log("Challenge content");
check("14 unique challenges", () => {
  assert.equal(CHALLENGES.length >= 14, true);
  assert.equal(new Set(CHALLENGES.map((c) => c.id)).size, CHALLENGES.length);
});
check("every challenge is complete", () => {
  for (const c of CHALLENGES) {
    assert.ok(c.id, `missing id: ${c.id}`);
    assert.ok(c.nameMk && c.nameEn);
    assert.ok(c.lat > 40.3 && c.lat < 42.6, `${c.id}: lat out of MK bounds`);
    assert.ok(c.lng > 20.2 && c.lng < 23.1, `${c.id}: lng out of MK bounds`);
    assert.ok(c.image.url.startsWith("https://upload.wikimedia.org/"), `${c.id}: bad image url`);
    assert.ok(c.image.author && c.image.license && c.image.sourceUrl);
    assert.equal(c.hints.length, 3);
    assert.ok(c.hints.every((h) => h.length > 0), `${c.id}: empty hint`);
    assert.ok(c.description.length > 10, `${c.id}: empty description`);
    assert.ok(c.sources.length > 0, `${c.id}: no sources`);
  }
});

console.log(`\nAll ${passed} checks passed.`);
