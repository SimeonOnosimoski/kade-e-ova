# Supabase setup — КАДЕ Е ОВА? 🇲🇰

Supabase е **опционален**: играта целосно функционира без неа (локален режим —
резултатите се во localStorage, без официјални ранг-листи). Со Supabase се
добиваат: анонимен идентитет, официјални дневни/неделни ранг-листи и
синхронизирани постигнувања.

## Чекори

1. **Креирај проект** на [supabase.com](https://supabase.com) (free tier е доволен).

2. **Примени ја шемата** (миграции 0001 + 0002 — 0002 дава table grants на
   service_role за sync и Edge Function-от):
   - SQL Editor → вметни `supabase/migrations/0001_init.sql` па
     `supabase/migrations/0002_fix_service_role_permissions.sql` → Run,
   - или со CLI: `supabase link --project-ref <ref>` па `supabase db push`.

3. **Овозможи Anonymous sign-ins**:
   Dashboard → Authentication → Providers → Anonymous → Enable.
   (Ова им дава на играчите траен идентитет без регистрација.)

4. **Деплојирај го Edge Function-от**:
   ```bash
   supabase functions deploy submit-round
   ```
   (Потребен е `supabase login` претходно.)

5. **Синхронизирај ја содржината** (координатите одат само на серверот):
   ```bash
   cp .env.example .env.local   # пополни SUPABASE_URL + SUPABASE_SECRET_KEY
   npm run supabase:sync
   ```
   Скриптата генерира 400 дневни слотови (1–400) кои циклично ги користат
   верификуваните предизвици. `.env.local` се вчитува автоматски преку
   `@next/env` — нема потреба од рачен export.

6. **Конфигурирај го клиентот** (`.env.local`):
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
   ```
   Secret клучот никогаш не завршува во браузерот (`NEXT_PUBLIC_` не му го
   префиксира). Проектот користи само модерни клучеви (publishable/secret).

7. **Рестартирај dev/production серверот.** Хедерот сега прикажува режим
   „официјално“, а РАНГ-ЛИСТА ги влече официјалните ранг-листи.

## Безбедносен модел

- Координатите живеат во `challenge_locations`, на која **нема SELECT RLS
  policy** — клиентот не може да ги прочита пред да одговори.
- `submit-round` Edge Function е единствениот write пат: автентицира играч од
  JWT, валидира дека `day_number` е денешниот ден (Europe/Skopje), ја влече
  локацијата со secret клучот (SUPABASE_SECRET_KEYS → default), ги пресметува растојание/казни/поени на
  серверот и вметнува во `player_round_results`.
- `unique (player_id, day_number, round_index)` физички забранува втор
  официјален обид за иста рунда.
- Клиентот никогаш не праќа score; `daily_player_results` се агрегираат од
  server-валидирани редови.
- Имињата се менуваат само преку `update_display_name()` (security definer);
  `profiles` нема директна UPDATE policy.

## Пријателски предизвици (архитектура, следен чекор)

Моделот е подготвен за friend challenges: `daily_player_results` веќе содржи
сè што треба за споредба (player_id + day_number + totals). Следна
имплементација:

1. Табела `friend_challenges (id, creator_id, invitee_id, day_number,
   status)` со RLS (учесниците читаат, креирачот вметнува).
2. Deep-link `/ предизвик/<id>` што го отвора дневниот предизвик и по
   завршување покажува споредба од `daily_player_results`.
3. Опционално: push/notification преку Edge Function.
