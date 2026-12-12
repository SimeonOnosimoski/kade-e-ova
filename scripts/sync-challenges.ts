/**
 * Pushes the verified challenge content from src/data/challenges.ts into
 * Supabase (daily_challenges + challenge_locations). Server-side only —
 * uses the secret key and must NEVER run in the browser.
 *
 * Usage:
 *   SUPABASE_URL=https://<project>.supabase.co \
 *   SUPABASE_SECRET_KEY=<secret-key> \
 *   npm run supabase:sync
 *
 * Environment loading: a standalone Node/tsx script does not read Next.js
 * .env.local automatically, so it is loaded explicitly via @next/env.
 */
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

import { createClient } from "@supabase/supabase-js";
import { CHALLENGES, LAUNCH_DATE } from "../src/data/challenges";
import { ROUNDS_PER_DAY } from "../src/lib/geo";
import { weekStartFor } from "../src/lib/daily";
import { dateFromDayString } from "../src/lib/daily";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error(
    "Set SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local (or the environment). See supabase/README.md."
  );
  process.exit(1);
}

const DAYS_TO_GENERATE = 400; // pre-generate over a year of daily slots

const supabase = createClient(url, key);

const groupCount = Math.floor(CHALLENGES.length / ROUNDS_PER_DAY);
if (groupCount * ROUNDS_PER_DAY !== CHALLENGES.length) {
  console.error(`CHALLENGES.length (${CHALLENGES.length}) must be a multiple of ${ROUNDS_PER_DAY}.`);
  process.exit(1);
}

const challenges: Array<Record<string, unknown>> = [];
const locations: Array<Record<string, unknown>> = [];

for (let offset = 0; offset < DAYS_TO_GENERATE; offset++) {
  const dayNumber = offset + 1;
  const challengeDate = (() => {
    const d = dateFromDayString(LAUNCH_DATE);
    d.setUTCDate(d.getUTCDate() + offset);
    return d.toISOString().slice(0, 10);
  })();
  challenges.push({ day_number: dayNumber, challenge_date: challengeDate, week_start: weekStartFor(challengeDate) });

  const groupIndex = offset % groupCount;
  for (let round = 0; round < ROUNDS_PER_DAY; round++) {
    const c = CHALLENGES[groupIndex * ROUNDS_PER_DAY + round];
    locations.push({
      day_number: dayNumber,
      round_index: round,
      challenge_id: c.id,
      name_mk: c.nameMk,
      name_en: c.nameEn,
      lat: c.lat,
      lng: c.lng,
      description: c.descriptionMk,
      image_url: c.image.url,
      image_alt: c.image.alt,
      image_author: c.image.author,
      image_license: c.image.license,
      // DB column is NOT NULL; "" marks the author's own photos (no Commons
      // page) — the UI treats an empty source URL as "no link to show".
      image_source_url: c.image.sourceUrl ?? "",
      sources: c.sources,
    });
  }
}

// Chunked upserts (Supabase has row limits per request).
async function upsertAll(table: string, rows: Array<Record<string, unknown>>, conflict: string) {
  for (let i = 0; i < rows.length; i += 200) {
    const chunk = rows.slice(i, i + 200);
    const { error } = await supabase.from(table).upsert(chunk, { onConflict: conflict });
    if (error) throw new Error(`${table}: ${error.message}`);
  }
  console.log(`✓ ${table}: ${rows.length} rows`);
}

async function main() {
  await upsertAll("daily_challenges", challenges, "day_number");
  await upsertAll("challenge_locations", locations, "day_number,round_index");
  console.log(`Done. Days 1–${DAYS_TO_GENERATE} (${groupCount} unique challenges cycling).`);
}

main().catch((err: unknown) => {
  console.error("Sync failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
