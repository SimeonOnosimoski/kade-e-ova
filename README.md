# КАДЕ Е ОВА? 🇲🇰

Дневна географска игра за Северна Македонија. Секој ден, сите играчи добиваат
иста фотографија на локација од Северна Македонија. Задача: обележи каде е на
мапата, на 5.000 поени.

## Поместување и градење

```bash
npm install
npm run dev        # развоен сервер на http://localhost:3000
npm run build      # производствена градба (Turbopack)
npm run start      # производствен сервер
npm run lint       # ESLint
npm run test:logic # проверки на логиката (timezone, поени, содржина)
```

## Како работи дневниот систем

- Ден #1 е `LAUNCH_DATE` во `src/data/challenges.ts`, според timezone
  `Europe/Skopje`.
- Дневниот број се пресметува од денешниот датум во Скопје (`src/lib/daily.ts`).
- Предизвик: `CHALLENGES[(ден − 1) % CHALLENGES.length]` (`src/lib/rotation.ts`)
  — детерминистички, ист за сите играчи, не се менува при refresh.
- Официјалниот обид (еден на ден) се чува во `localStorage`
  (`src/lib/storage.ts`). После потврда се прикажува само резултат.
- Архивата нуди практика за минати денови — не влијае на официјалната
  статистика.

## Додавање нови предизвици

Види `content/ADDING-CHALLENGES.md`. Содржината е целосно одвоена од логиката:
само додади entry во `src/data/challenges.ts` и пушти `npm run test:logic`.

## Архитектура

```
src/
  data/challenges.ts    ← содржина: 14 верификувани локации (координати, слики,
                           наводоци, авторства, извори)
  lib/
    types.ts            ← типови
    geo.ts              ← Haversine, поени, пораки, споделувачки квадрати
    daily.ts            ← Europe/Skopje датум, дневен број, countdown
    rotation.ts         ← дневен предизвик = f(ден)
    storage.ts          ← localStorage: одговори, практика, статистика, серии
    share.ts            ← текст за споделување (Web Share API / клипборд)
    shareCard.ts        ← PNG картичка за споделување (canvas)
  components/           ← Game, GameMap (Leaflet), PhotoPanel, HintsPanel,
                           ResultPanel, Countdown, StatsModal, ArchiveModal
  app/                  ← Next.js App Router (layout, page, стилови)
```

Технологии: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
Leaflet + OpenStreetMap. Без API клучеви. Сликите се hot-link од Wikimedia
Commons (1920px thumbnails) со наведено авторство и лиценца.

## Ограничувања на MVP

- Еден обид на ден се спроведува само во рамки на еден прелистувач
  (localStorage). За cross-device спроведување, рангирања и сметки е
  предвидено надградба на Supabase — persistence слојот (`src/lib/storage.ts`)
  е единственото место што треба да се замени.
