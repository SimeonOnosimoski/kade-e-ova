# КАДЕ Е ОВА? 🇲🇰

Дневна географска игра за Македонија. Секој ден, сите играчи добиваат **три
локации** (три рунди). Задача во секоја рунда: обележи каде е на мапата —
до 5.000 поени по рунда, максимум 15.000 поени на ден.

## Поместување и градење

```bash
npm install
npm run photos:download   # прв пат: презема фотографии од Wikimedia Commons во public/challenges/
npm run dev        # развоен сервер на http://localhost:3000
npm run build      # производствена градба (Turbopack)
npm run start      # производствен сервер
npm run lint       # ESLint
npm run test:logic # проверки на логиката (timezone, поени, содржина)
```

## Како функционира играта

- **Три рунди на ден**: Ден #1 е `LAUNCH_DATE` во `src/data/challenges.ts`,
  според timezone `Europe/Skopje`. Три локации за денот:
  `CHALLENGES[(ден − 1) * 3 … +3]` (`src/lib/rotation.ts`) — детерминистички,
  иста за сите играчи, не се менува при refresh.
- **Поени по рунда**: `round(5000 · e^(−км/20))` — зависи исклучиво од
  географското растојание (мин. 0, макс. 5.000; без казни и бонуси).
- **Напредок**: секоја завршена рунда се запишува трајно (localStorage во
  локален режим, Supabase во официјален). Затворање/refresh не дозволува
  повторување — играта продолжува од следната рунда.
- **Серии и достигнувања**: серијата расте само со завршени сите три рунди
  во еден ден; достигнувања на 3/7/30/100/365 дена.
- **Архивата** нуди вежбање за минати денови — не влијае на официјалниот
  резултат ниту на рангирањето.

## Ранг-листи (Supabase — официјален режим)

Без конфигурација, играта работи во **локален режим** (localStorage, без
ранг-листи). За дневни и неделни ранг-листи:

1. Креирај проект на [supabase.com](https://supabase.com).
2. Пушти ја миграцијата: SQL-от од `supabase/migrations/0001_init.sql`
   (SQL Editor).
3. Овозможи **Anonymous sign-ins** (Authentication → Providers → Anonymous).
4. Деплојирај ја edge функцијата:
   `supabase functions deploy submit-round --project-ref <REF>` (после
   `supabase login`).
5. Синхронизирај ги предизвиците во базата:
   `SUPABASE_URL=... SUPABASE_SECRET_KEY=... npm run supabase:sync`.
6. Копирај `.env.example` во `.env.local` и пополни:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<REF>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable key>
   ```

Повеќе детали (безбедносен модел, шема, пријателски предизвици): види
`supabase/README.md`.

Безбедност: координатите не се испорачуваат до прелистувачот пред одговор
(таблицата `challenge_locations` нема SELECT RLS политика), официјалните
поени се пресметуваат server-side во edge функцијата, и уникатен индекс
`(player_id, day_number, round_index)` спречува повеќекратни обиди.

## Додавање нови предизвици

Види `content/ADDING-CHALLENGES.md`. Содржината е целосно одвоена од логиката:
само додај тројка во `src/data/challenges.ts` и пушти `npm run test:logic`.

## Архитектура

```
src/
  data/challenges.ts    ← содржина: 42 верификувани локации = 14 дена × 3 рунди
  lib/
    types.ts            ← типови
    geo.ts              ← Haversine, поени (само растојание), квадрати, пораки
    daily.ts            ← Europe/Skopje датум, дневен број, недели, countdown
    rotation.ts         ← дневен предизвик (3 локации) = f(ден)
    storage.ts          ← localStorage: одговори, практика, статистика, серии
    backend.ts          ← локален/официјален режим, праќање, ранг-листи
    supabase.ts         ← опционален Supabase клиент (NEXT_PUBLIC_* променливи)
    share.ts            ← текст за споделување (Web Share API / клипборд)
  components/           ← Game (shell), PlayFlow (3 рунди), GameMap (Leaflet),
                           PhotoPanel, RoundResultPanel,
                           DailyResultsView, LeaderboardView, StatsView,
                           ArchiveView, Countdown
  app/                  ← Next.js App Router (layout, page, стилови)
supabase/
  migrations/0001_init.sql   ← шема, RLS, ранг-листа views
  functions/submit-round/    ← server-side пресметка на поени
scripts/
  test-logic.ts              ← npm run test:logic
  sync-challenges.ts         ← npm run supabase:sync
  download-photos.mjs        ← npm run photos:download
```

Технологии: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
Leaflet + OpenStreetMap, @supabase/supabase-js. Фотографиите се од Wikimedia
Commons (1920px) со наведено авторство и лиценца. Се чуваат локално во
`public/challenges/`; ако недостасуваат, `npm run photos:download` ги презема
според `src/data/challenges.ts`.

Игра без индиции: играчот гледа само фотографија и мапа. Точната локација
се прикажува на мапата (маркер + линија + име + растојание) исклучиво по
потврда на одговорот.

Безбедносна напомена: во локалниот режим предизвиците (со точните
координати) се статички спакувани во client bundle-от — технички
оспособен играч може да ги прочита преку devtools. Ова е познато
ограничување; комплетно сокривање на координатите бара Supabase режимот,
каде што координатите живеат само server-side (таблица без SELECT RLS).

## Ограничувања

- Во локален режим нема ранг-листи — намерно: никогаш не се измислуваат
  резултати од податоци само од прелистувачот.
- localStorage не може да спречи повеќекратни обиди на разни уреди; ова го
  спроведува Supabase (официјален режим).
- Пријателските предизвици се само подготвени архитектурно (види
  `supabase/README.md`).
