# Каде е ова? (Where is this?)

A daily geography game about North Macedonia. Every day all players get the same three photos and
mark on a map where each one was taken. The closer the guess, the more points. The game UI is in Macedonian.

**Tech stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Leaflet + OpenStreetMap,
Supabase (optional: Postgres, anonymous auth, Edge Functions)

## Features

- Three rounds per day, the same for everyone (day boundary in the `Europe/Skopje` timezone)
- Up to 5,000 points per round, based only on distance: `round(5000 · e^(−km/20))`
- Progress is saved, so a refresh does not give a second attempt on the same device
- Streaks, achievements, statistics and a practice archive of past days
- Optional daily and weekly leaderboards, with scores computed on the server
- 60 locations (20 days before the rotation repeats)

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
| `npm run test:logic` | Checks for dates, scoring, content and persistence |
| `npm run photos:download` | Downloads any missing photos from Wikimedia Commons |

## Leaderboards (optional, Supabase)

Copy `.env.example` to `.env.local` and follow [supabase/README.md](supabase/README.md)
(in Macedonian). In this mode an Edge Function computes the official score, and a database
constraint allows one submission per player, round and day.

## Project structure

```
src/app/           Next.js pages and layout
src/components/    Game screens, map, photo panel, leaderboard, stats, archive
src/lib/           Daily rotation, scoring, storage, Supabase client
src/data/          The challenge list
supabase/          Database migrations and the submit-round Edge Function
scripts/           Logic checks and content tools
```

## Known limitations

- Answer coordinates are shipped to the browser in both modes, so a technical player can find them.
- Player identity is anonymous. Another device or cleared storage counts as a new player.

## Photo credits

Photos come from Wikimedia Commons and keep their own licenses. The author, license and source of
each one are recorded in `src/data/challenges.ts`; see also [content/PHOTO-CATALOG.md](content/PHOTO-CATALOG.md).
Map data © OpenStreetMap contributors.
