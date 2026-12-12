/**
 * Logic checks for "КАДЕ Е ОВА?" — run with: npm run test:logic
 * (Plain assertions; no test framework to keep the MVP lean.)
 *
 * Sections:
 *  1. Timezone / daily + weekly selection
 *  2. Scoring (distance only — no hints, no bonuses)
 *  3. Challenge content (locations, no hint data)
 *  4. Reveal-after-submit source checks (the UI must not *render* answer data
 *     before the guess is submitted). These are source-text assertions on the
 *     components, not a guarantee about the bundle: `src/data/challenges.ts`
 *     ships every location's coordinates to the browser, so a player who opens
 *     DevTools can read the answers. What these checks protect is the
 *     accidental path — a component that draws the marker or the name early.
 *  5. Persistence (simulated localStorage: one attempt, resume, no replay)
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  localDateString,
  dayNumberFor,
  msUntilNextChallenge,
  formatCountdown,
  weekStartFor,
  daysRemainingInWeek,
} from "../src/lib/daily";
import { ROUNDS_PER_DAY } from "../src/lib/geo";
import {
  challengeForRoundRecord,
  dailyChallengeForDayNumber,
  type DailyChallenge,
} from "../src/lib/rotation";
import { CHALLENGES, LAUNCH_DATE } from "../src/data/challenges";
import {
  MAX_DAILY_SCORE,
  MAX_ROUND_SCORE,
  haversineKm,
  scoreForDistance,
  dailySquares,
  formatDistance,
  evaluateGuess,
} from "../src/lib/geo";
import type { RoundResult } from "../src/lib/types";

const ROOT = path.resolve(
  typeof __dirname !== "undefined" ? __dirname : (import.meta.dirname ?? "."),
  "..",
);
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

async function main() {
let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`  ✓ ${name}`);
}

/* ── 1. Timezone / daily + weekly selection ───────────────────────────── */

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
check("day #1 is the launch date", () => {
  assert.equal(dayNumberFor(LAUNCH_DATE), 1);
});
check("LAUNCH_DATE matches the Edge Function copy (submit-round)", () => {
  const fn = read("supabase/functions/submit-round/index.ts");
  const clientMatch = read("src/data/challenges.ts").match(/LAUNCH_DATE = "(\d{4}-\d{2}-\d{2})"/);
  const fnMatch = fn.match(/const LAUNCH_DATE = "(\d{4}-\d{2}-\d{2})"/);
  assert.ok(clientMatch && fnMatch, "LAUNCH_DATE not found in one of the files");
  assert.equal(clientMatch[1], fnMatch[1], "LAUNCH_DATE mismatch between client data and Edge Function");
});
check("pre-launch day numbers stay below 1 (no day-0 challenge)", () => {
  // The day before launch must compute to day number 0; the UI guards
  // everything < 1 with the pre-launch screen, never a playable challenge.
  const dayBefore = new Date(Date.UTC(
    Number(LAUNCH_DATE.slice(0, 4)), Number(LAUNCH_DATE.slice(5, 7)) - 1,
    Number(LAUNCH_DATE.slice(8, 10)) - 1, 10
  ));
  const dn = dayNumberFor(localDateString(dayBefore));
  assert.ok(dn < 1, `day before launch is ${dn}, expected < 1`);
  const daily = dailyChallengeForDayNumber(dn);
  assert.equal(daily.rounds.length, ROUNDS_PER_DAY); // rotation stays safe pre-launch
});
check("day number increments daily", () => {
  const next = new Date(Date.UTC(
    Number(LAUNCH_DATE.slice(0, 4)), Number(LAUNCH_DATE.slice(5, 7)) - 1,
    Number(LAUNCH_DATE.slice(8, 10)) + 1, 10
  ));
  assert.equal(dayNumberFor(localDateString(next)), 2);
});
check("same daily challenge for same day number (deterministic)", () => {
  assert.deepEqual(dailyChallengeForDayNumber(3), dailyChallengeForDayNumber(3));
});
check("daily challenge has exactly 3 rounds", () => {
  const day = dailyChallengeForDayNumber(1);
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
  assert.equal(weekStartFor("2026-07-15"), "2026-07-13"); // Wednesday
  assert.equal(weekStartFor("2026-07-13"), "2026-07-13"); // Monday
  assert.equal(weekStartFor("2026-07-19"), "2026-07-13"); // Sunday
});
check("daysRemainingInWeek", () => {
  assert.equal(daysRemainingInWeek(new Date(Date.UTC(2026, 6, 13, 12))), 7);
  assert.equal(daysRemainingInWeek(new Date(Date.UTC(2026, 6, 19, 12))), 1);
});

/* ── 2. Scoring: distance ONLY ─────────────────────────────────────────── */

console.log("Scoring (distance only)");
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
check("score depends exclusively on distance (deterministic)", () => {
  assert.equal(scoreForDistance(7.3), scoreForDistance(7.3));
  assert.ok(scoreForDistance(1) > scoreForDistance(10), "closer scores higher");
});
check("evaluateGuess applies no modifiers", () => {
  const { score, distanceKm } = evaluateGuess(
    { lat: 41.6, lng: 21.4 },
    { lat: 41.6, lng: 21.4 },
  );
  assert.equal(distanceKm, 0);
  assert.equal(score, 5000);
});
check("no hint machinery exists anywhere", () => {
  assert.ok(!read("src/lib/geo.ts").includes("HINT_PENALTIES"), "geo.ts");
  assert.ok(!read("src/lib/geo.ts").includes("hintPenalty"), "geo.ts");
  assert.ok(!read("src/lib/backend.ts").includes("hints_used"), "backend.ts");
  assert.ok(!read("supabase/functions/submit-round/index.ts").includes("HINT_PENALTIES"), "edge function");
  assert.ok(!read("supabase/functions/submit-round/index.ts").includes("hint_penalty"), "edge function");
  assert.ok(!read("supabase/migrations/0001_init.sql").includes("hint"), "migration");
});
check("maxima: 5000 per round, 15000 per day", () => {
  assert.equal(MAX_ROUND_SCORE, 5000);
  assert.equal(MAX_DAILY_SCORE, 15000);
});
check("daily squares: one per round (🟩 ≥ 4000, 🟨 ≥ 2000)", () => {
  assert.equal(dailySquares([5000, 4320, 0]), "🟩🟩🟥");
  assert.equal(dailySquares([4500, 2500, 1000]), "🟩🟨🟥");
});
check("distance formatting", () => {
  assert.equal(formatDistance(0.04), "40 m");
  assert.equal(formatDistance(2.45), "2,5 km");
});

/* ── 3. Challenge content ──────────────────────────────────────────────── */

console.log("Challenge content");
check(`${CHALLENGES.length} locations form complete daily challenges`, () => {
  assert.equal(CHALLENGES.length % ROUNDS_PER_DAY, 0);
  assert.ok(CHALLENGES.length >= ROUNDS_PER_DAY, "at least one complete day");
});
check("challenge ids are unique", () => {
  assert.equal(new Set(CHALLENGES.map((c) => c.id)).size, CHALLENGES.length);
});
check("every challenge is complete and inside MK bounds", () => {
  for (const c of CHALLENGES) {
    assert.ok(c.id && c.nameMk && c.nameEn);
    assert.ok(c.lat > 40.3 && c.lat < 42.6, `${c.id}: lat out of MK bounds`);
    assert.ok(c.lng > 20.2 && c.lng < 23.1, `${c.id}: lng out of MK bounds`);
    assert.ok(c.image.url.startsWith("/challenges/"), `${c.id}: image url must be local /challenges/<id>.jpg`);
    // Author's own photos have no Commons original/page: originalUrl and
    // sourceUrl are optional then. When present they must be valid URLs.
    if (c.image.originalUrl) {
      assert.ok(c.image.originalUrl.startsWith("https://upload.wikimedia.org/"), `${c.id}: originalUrl must be a Wikimedia URL`);
    }
    if (c.image.sourceUrl) {
      assert.ok(c.image.sourceUrl.startsWith("https://commons.wikimedia.org/"), `${c.id}: sourceUrl must be a Commons page`);
    }
    assert.ok(fs.existsSync(path.join("public", c.image.url)), `${c.id}: local image file missing`);
    assert.ok(c.image.author && c.image.license, `${c.id}: author and license are always required`);
    assert.ok(c.descriptionMk.length > 10, `${c.id}: empty Macedonian description`);
    assert.ok(c.descriptionEn.length > 10, `${c.id}: empty English description`);
    assert.ok(c.regionMk && c.regionEn, `${c.id}: region labels are required`);
    assert.ok(c.sources.length > 0, `${c.id}: no sources`);
  }
});
check("hint data fully removed from the dataset and types", () => {
  for (const c of CHALLENGES) {
    assert.equal("hints" in c, false, `${c.id} still has hints`);
  }
  assert.ok(!read("src/data/challenges.ts").includes("hints:"), "challenges.ts");
  assert.ok(!read("src/lib/types.ts").includes("hints"), "types.ts");
});
check("HintsPanel component removed", () => {
  assert.equal(fs.existsSync(path.join(ROOT, "src/components/HintsPanel.tsx")), false);
  assert.ok(!read("src/components/PlayFlow.tsx").includes("HintsPanel"), "PlayFlow still references HintsPanel");
});

/* ── 4. Reveal-after-submit source checks ──────────────────────────────── */

console.log("Reveal-after-submit checks");
check("play-phase map receives actual={null} and is keyed per round", () => {
  const playflow = read("src/components/PlayFlow.tsx");
  assert.ok(
    playflow.includes('key={`play-${playIndex}`}'),
    "play map must be keyed per round",
  );
  assert.ok(/actual=\{null\}/.test(playflow), "play map must receive actual={null}");
});
check("correct coords are passed to a map only in the reveal branch", () => {
  const playflow = read("src/components/PlayFlow.tsx");
  const occurrences = (playflow.match(/actual=\{\{ lat: shownChallenge/g) || []).length;
  assert.equal(occurrences, 1, "only the round-result (post-submit) map gets coords");
});
check("pre-submission photo is sanitized (neutral alt, no name/source link)", () => {
  const playflow = read("src/components/PlayFlow.tsx");
  assert.ok(playflow.includes("alt={t.play.mysteryAlt}"), "neutral alt pre-submit");
  assert.ok(read("src/lib/i18n.ts").includes("mysteryAlt:"), "neutral alt text lives in i18n");
  const playCall = playflow.split("PLAY PHASE")[1] ?? "";
  assert.ok(!playCall.includes("sourceUrl"), "pre-submit photo must not link the Commons file page");
  assert.ok(!playCall.includes("nameMk"), "pre-submit tree must not render the location name");
});
check("results read only from submitted records, never raw coordinates", () => {
  const panel = read("src/components/RoundResultPanel.tsx");
  assert.ok(panel.includes("record.score") && panel.includes("record.distanceKm"));
  assert.ok(!panel.includes("challenge.lat") && !panel.includes("challenge.lng"));
});
check("GameMap renders bare markers (no popups/tooltips)", () => {
  const map = read("src/components/GameMap.tsx");
  assert.ok(!map.includes("bindTooltip") && !map.includes("bindPopup"));
});

/* ── 5. Persistence (simulated localStorage) ───────────────────────────── */

console.log("Persistence (one attempt, resume, no replay)");
const store = new Map<string, string>();
(globalThis as unknown as Record<string, unknown>).window = {
  localStorage: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  },
};
const {
  saveRoundResult,
  getDailyResult,
  getRoundResult,
  getPracticeResult,
  totalScoreFor,
  computeStats,
} = await import("../src/lib/storage");

function fakeRound(i: number, score: number): RoundResult {
  return {
    roundIndex: i,
    challengeId: `c${i}`,
    guess: { lat: 41.6, lng: 21.7 },
    distanceKm: 3,
    score,
    submittedAt: new Date().toISOString(),
  };
}
check("round is stored and readable (resume after refresh)", () => {
  saveRoundResult(1, fakeRound(0, 4800), false);
  assert.equal(getRoundResult(1, 0, false)?.score, 4800);
  assert.equal(getDailyResult(1)?.rounds.length, 1);
});
check("duplicate submission for the same round is ignored", () => {
  saveRoundResult(1, fakeRound(0, 100), false); // attempted replay
  assert.equal(getRoundResult(1, 0, false)?.score, 4800, "first attempt is final");
});
check("official and practice buckets are independent", () => {
  saveRoundResult(1, fakeRound(0, 2500), true);
  assert.equal(getDailyResult(1)?.rounds.length, 1, "official unchanged");
  assert.equal(getPracticeResult(1)?.rounds.length, 1, "practice stored separately");
  assert.equal(getRoundResult(1, 0, false)?.score, 4800, "official attempt untouched");
});
check("completing 3 rounds marks the day complete (streak basis)", () => {
  saveRoundResult(1, fakeRound(1, 3000), false);
  saveRoundResult(1, fakeRound(2, 1000), false);
  const res = getDailyResult(1);
  assert.equal(res?.rounds.length, 3);
  assert.ok(res?.completedAt);
});
check("stats count the completed day (total 8800 / 15000)", () => {
  const stats = computeStats();
  assert.equal(stats.gamesPlayed, 1);
  assert.equal(totalScoreFor(getDailyResult(1)), 8800);
  assert.ok(stats.totalPoints >= 8800);
});

/* ── 6. Round isolation (regression: result screen must never reveal the
       next round's correct location) ────────────────────────────────────── */

console.log("Round isolation (result screen shows ONLY the submitted round)");
const daily1: DailyChallenge = dailyChallengeForDayNumber(1);
const [r1c, r2c, r3c] = daily1.rounds;

check("Test A: round-1 result resolves round 1's challenge only", () => {
  const shown = challengeForRoundRecord(daily1, { roundIndex: 0, challengeId: r1c.id });
  assert.equal(shown.id, r1c.id);
  assert.notEqual(shown.id, r2c.id, "must not show round 2");
  assert.notEqual(shown.id, r3c.id, "must not show round 3");
});
check("Tests B–E: each round's record resolves its own challenge, never the next", () => {
  daily1.rounds.forEach((c, i) => {
    const shown = challengeForRoundRecord(daily1, { roundIndex: i, challengeId: c.id });
    assert.equal(shown.id, c.id, `round ${i + 1} result must show round ${i + 1}`);
    daily1.rounds.forEach((other, j) => {
      if (j > i) assert.notEqual(shown.id, other.id, `result ${i + 1} must not reveal round ${j + 1}`);
    });
  });
});
check("a record is resolved by challengeId even after the playable index advanced", () => {
  // Playable index is now 2, but the displayed record belongs to round 2.
  const shown = challengeForRoundRecord(daily1, { roundIndex: 1, challengeId: r2c.id });
  assert.equal(shown.id, r2c.id);
  assert.notEqual(shown.id, r3c.id);
});
check("Test F: refresh restores the submitted round's record (official mode)", () => {
  // Save round 1 with the REAL challenge id (fresh day slot to avoid the
  // fake persistence rounds above).
  const round: RoundResult = {
    roundIndex: 0,
    challengeId: r1c.id,
    guess: { lat: 41.9, lng: 21.5 },
    distanceKm: 5,
    score: scoreForDistance(5),
    submittedAt: new Date().toISOString(),
  };
  saveRoundResult(2, round, false);
  // Simulated fresh load: the component derives the shown record from
  // storage (playIndex - 1 = 0 after one stored round).
  const restored = getRoundResult(2, 0, false);
  assert.ok(restored, "result must survive a refresh");
  const shown = challengeForRoundRecord(daily1, restored);
  assert.equal(shown.id, r1c.id, "restored result must be round 1's");
  assert.notEqual(shown.id, r2c.id, "round 2 must remain hidden after refresh");
  assert.notEqual(shown.id, r3c.id, "round 3 must remain hidden after refresh");
});
check("PlayFlow result branch never touches the playable round", () => {
  const pf = read("src/components/PlayFlow.tsx");
  const resultBranch = pf.slice(
    pf.indexOf("if (activeRecord && shownChallenge)"),
    pf.indexOf("if (isComplete)"),
  );
  assert.ok(!/playIndex|playChallenge/.test(resultBranch), "result branch must not use playable round data");
  assert.ok(resultBranch.includes("actual={{ lat: shownChallenge.lat, lng: shownChallenge.lng }}"),
    "map must receive the submitted round's coordinates");
  assert.ok(resultBranch.includes('key={`reveal-${shownChallenge.id}`}'),
    "reveal map must be keyed by the submitted challenge");
});
check("play map starts empty and never receives coordinates", () => {
  const pf = read("src/components/PlayFlow.tsx");
  const playBranch = pf.slice(pf.indexOf("PLAY PHASE"));
  assert.ok(playBranch.includes("actual={null}"), "play map must receive actual={null}");
  assert.ok(playBranch.includes('key={`play-${playIndex}`}'), "play map must be keyed per round");
});
check("continue button dismisses by challengeId (advance, not replay)", () => {
  const pf = read("src/components/PlayFlow.tsx");
  assert.ok(pf.includes("setDismissedId(activeRecord.challengeId)"));
  assert.ok(pf.includes("r.challengeId !== dismissedId"), "dismissed record is filtered by id");
});

console.log(`\nAll ${passed} checks passed.`);

}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
