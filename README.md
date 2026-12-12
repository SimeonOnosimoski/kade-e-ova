# Каде е ова? (Where is this?)

A daily geography game about Macedonia. Every day all players get the same three photos and
mark on a map where each one was taken. The closer the guess, the more points.

The game is fully bilingual: Macedonian is the default, English is one click away with the
`MK | EN` toggle in the header. The toggle covers the whole UI, and all 63 landmark names (to be expanded),
regions and descriptions.

**Tech stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Leaflet + OpenStreetMap,
Supabase (optional: Postgres, anonymous auth, Edge Functions)

## Features

- Three rounds per day, the same for everyone (day boundary in the `Europe/Skopje` timezone)
- Up to 5,000 points per round, based only on distance: `round(5000 · e^(−km/20))`
- Full bilingual UI (`MK | EN`): labels, results, stats, achievements and archive, plus all
  63 landmark names, regions and descriptions in both languages
- Progress is saved, so a refresh does not give a second attempt on the same device
- Streaks, achievements, statistics and a practice archive of past days
- Optional daily and weekly leaderboards, with scores computed on the server
- 63 locations (21 days before the rotation repeats)

## Running it locally

Requires Node.js 20+.

```bash
npm install
npm run dev          # http://localhost:3000
```

No configuration is needed. Without Supabase the game runs in local mode, with no leaderboards.

| Script | What it does |
| --- | --- |
| `npm run build` / `npm run start` | Production build and server |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests for distance, scoring and rotation |
| `npm run test:logic` | 45 assertions over dates, scoring, content, reveal-after-submit and persistence |
| `npm run photos:download` | Downloads any missing photos from Wikimedia Commons |
| `npm run verify:photos` | Checks the downloaded photos against the challenge list |
| `npm run catalog:gen` | Regenerates `content/PHOTO-CATALOG.md` |
| `npm run supabase:sync` | Pushes the challenge list and 400 day slots to Supabase |

## Testing & CI

```bash
npm test             # Vitest unit tests
npm run test:logic   # dataset and contract checks
```

- `npm test` — Vitest unit tests for the Haversine distance (`haversineKm`), the exponential
  scoring curve (`scoreForDistance`) and the deterministic daily rotation
  (`dailyChallengeForDayNumber`).
- `npm run test:logic` — dataset integrity checks: 45 assertions over dates, scoring, content
  fields, reveal-after-submit and persistence.
- `.github/workflows/ci.yml` — GitHub Actions CI on every push and pull request to `main`. It
  runs `npm ci`, `npx next typegen`, `npx tsc --noEmit`, `npm run lint`, `npm run test:logic`
  and `npm test`.

## Leaderboards (optional, Supabase)

Copy `.env.example` to `.env.local` and follow [supabase/README.md](supabase/README.md)
(in Macedonian). In this mode an Edge Function computes the official score, and a database
constraint allows one submission per player, round and day.

## How it works

```
  browser
  ┌───────────────────────────────────────────────────────────────┐
  │ Game.tsx → PlayFlow.tsx → GameMap.tsx (Leaflet + OSM tiles)   │
  │   │                                                           │
  │   ├─ rotation.ts   day number → 3 challenges (deterministic)  │
  │   ├─ geo.ts        haversine + scoreForDistance               │
  │   └─ storage.ts    one record per round, official/practice    │
  └────────┬──────────────────────────────────────┬───────────────┘
           │ local mode                           │ official mode
           │ score computed in-browser            │ POST guess only
           ▼                                      ▼
      localStorage                    ┌───────────────────────────┐
                                      │ Edge Function submit-round│
                                      │  JWT → player id          │
                                      │  day must be today        │
                                      │  read coords (service role)│
                                      │  haversine → score        │
                                      │  insert round result      │
                                      │  upsert daily totals      │
                                      │  upsert streak badges     │
                                      └────────┬──────────────────┘
                                               ▼
                               Postgres  (RLS on every table)
                                 ├─ challenge_locations  no SELECT policy
                                 ├─ player_round_results own rows only
                                 ├─ daily_player_results public read
                                 └─ daily/weekly_leaderboard views
                                    (security_invoker = true)
```

**Why the score is distance-only.** No hints, no time bonus, no partial credit for the right
region: `score = round(5000 · e^(−km/20))`, so a 0 km guess is 5,000 and the curve halves
roughly every 14 km. It is one formula the player can learn, and it is identical in local
mode (`geo.ts`) and on the server (`submit-round`), so a local-mode player is not
disadvantaged when leaderboards are switched on.

**Why the day boundary is computed, not stored.** `daily.ts` derives the day number from
`LAUNCH_DATE` and the current date in `Europe/Skopje` using `Intl.DateTimeFormat`, and
probes candidate UTC instants to find local midnight across DST. Both the client and the
Edge Function run the same derivation, so a client clock skew cannot move a player into a
different day — the server rejects any `day_number` that is not today.

**Why rotation is deterministic.** `dailyChallengeForDayNumber` groups the master list into
triplets (easy → hard) and indexes by `(day − 1) mod groups`. No schedule table, no
per-player randomness: the same day number yields the same three locations for everyone,
and appending triplets extends the rotation without touching game code.

**Why the language lives in one place.** `src/lib/i18n.ts` holds every player-facing string
for both languages. `src/lib/useLanguage.tsx` provides the current language and saves the
choice in `localStorage` under `kade-e-ova:language:v1`. Data fields are paired:
`nameMk`/`nameEn`, `regionMk`/`regionEn` and `descriptionMk`/`descriptionEn`.

**Local mode is not a fake leaderboard.** `backend.ts` returns empty rows and
`official: false` when Supabase is absent; nothing is fabricated locally.

## Project structure

```
src/app/           Next.js pages and layout
src/components/    Game screens, map, photo panel, leaderboard, stats, archive
src/lib/           Daily rotation, scoring, storage, Supabase client, i18n
src/lib/__tests__/ Vitest unit tests
src/data/          The challenge list
supabase/          Database migrations and the submit-round Edge Function
scripts/           Logic checks and content tools
content/           Authoring rules and the photo catalog
.github/workflows/ CI workflow
```

## Known limitations

- **Answer coordinates are shipped to the browser in both modes**, because local mode and
  the post-guess reveal both read `src/data/challenges.ts`. A technical player can read them
  from DevTools before guessing. Supabase RLS keeps the database from being the leak, and
  the Edge Function computes the official score server-side, but neither hides the answers
  from the client. Removing this would mean serving the reveal from the server after
  submission.
- **Player identity is anonymous.** Another device or cleared storage counts as a new
  player, so the one-submission-per-round constraint is per identity, not per person.
- **400-day horizon.** `npm run supabase:sync` writes 400 day slots and the streak query
  reads at most 400 completed days; re-run the sync before day 400.
- **`/dev/photos` and `/dev/schedule` exist in the production route table** and are
  prerendered as 404s. They are enabled by `DEV_TOOLS=1` at build time — never set that in
  a deployed build.
- **Tests cover the pure logic only.** `npm test` covers distance, scoring and rotation;
  `npm run test:logic` covers the dataset and checks component source text for the
  reveal-after-submit contract. There are no component or end-to-end tests.

## Photo credits

Photos come from Wikimedia Commons and keep their own licenses. The author, license and source of
each one are recorded in `src/data/challenges.ts`; see also [content/PHOTO-CATALOG.md](content/PHOTO-CATALOG.md).
Map data © OpenStreetMap contributors.
