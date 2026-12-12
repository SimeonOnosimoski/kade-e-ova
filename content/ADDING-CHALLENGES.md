# Додавање и менување на дневни предизвици

Сите локации живеат во **`src/data/challenges.ts`**, а сите фотографии во
**`public/challenges/<id>.jpg`**. Логиката на играта не се менува за да се
замени слика или да се додаде нов ден.

## Како работи системот

- Ден #1 започнува на `LAUNCH_DATE` (во `src/data/challenges.ts`), во timezone
  `Europe/Skopje`.
- Секој ден сите играчи добиваат **исти три локации**: триплетот на ден
  `CHALLENGES[(дневен број − 1) * 3 … +3]` (види `src/lib/rotation.ts`).
- Редот во рамки на денот е по тешкотија (лесна → средна → тешка), но тоа не се
  прикажува на играчите.
- Кога листата ќе се потроши, циклусот почнува од почеток.

## Строги правила

1. Сите фотографии се локални во `public/challenges/*.jpg`. `originalUrl` е само
   за атрибуција и враќање на оригиналот.
2. Никогаш не се менуваат веќе применетите миграции во `supabase/migrations/`.
3. Не се додаваат hints. Играчот не смее да го види името, авторот или изворот
   пред да кликне Submit.
4. Секој ден има точно **3** рунди (лесна, средна, тешка).
5. Секоја промена на `src/data/challenges.ts` се синхронизира со базата преку
   `npm run supabase:sync`.

---

## A. Замена на постоечка фотографија

1. Најди го ID-то на локацијата во `src/data/challenges.ts` (или отвори
   `/dev/photos` додека работи `npm run dev`).
2. Подготви нова JPG слика, хоризонтална, идеално ширина ≥ 1600 px и < 1,5 MB.
3. Преименувај ја **точно** како постоечката, на пр. `kamen-most.jpg`, и
   прекопирај ја врз `public/challenges/kamen-most.jpg`.
4. Во записот за таа локација во `src/data/challenges.ts` ажурирај ги:
   - `image.author`
   - `image.license`
   - `image.sourceUrl` (Commons страница на файлот)
   - по потреба `image.alt`, `image.originalUrl` и `image.url` (ако смениш
     extension).
5. Изврши ги командите од делот „Задолжителни команди“ подолу.

---

## B. Додавање нов ден (3 нови локации)

1. Избери **3** локации со проверени координати (Wikipedia/Wikidata) и подреди
   ги лесна → средна → тешка.
2. За секоја локација најди слободна фотографија од Wikimedia Commons и
   зачувај ја како `public/challenges/<нов-id>.jpg`.
3. На **крајот** од низата `CHALLENGES` во `src/data/challenges.ts` додај точно
   **3** нови записи (еден ден = 3 рунди):

```ts
{
  id: "unikatno-ime",            // стабилен id (латиница, цртички)
  nameMk: "Име на локацијата",
  nameEn: "English name",
  regionMk: "Регион",
  regionEn: "Region",
  lat: 41.9973, lng: 21.428,     // проверени координати
  image: {
    url: "/challenges/unikatno-ime.jpg", // ЛОКАЛНА датотека
    originalUrl: "https://upload.wikimedia.org/wikipedia/commons/...",
    alt: "Опис на фотографијата",
    author: "Автор",
    license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:...",
  },
  descriptionMk: "2-3 реченици за локацијата.",
  descriptionEn: "2-3 sentences about the location.",
  sources: ["https://mk.wikipedia.org/wiki/..."],
}
```

4. Не менувај го бројот на рунди по ден и не додавај hints.
5. Изврши ги командите од делот „Задолжителни команди“ подолу.

---

## Задолжителни команди

```bash
npm run verify:photos   # JPEG валидност, вишок/недостасувачки фајлови, предупредување за <1000px
npm run catalog:gen     # прегенерира content/PHOTO-CATALOG.md од реалните фајлови
npm run test:logic      # содржина, координати, hints, leak-проверки
npm run supabase:sync   # потребни се конфигурирани Supabase креденцијали
git push origin main
```

Ако `verify:photos` прикаже предупредување за ниска резолуција, замени ја таа
слика (не е грешка што го запира тестот, но е слаба фотографија за играта).
Ако прикаже неискористен фајл или фајл што недостасува, поправи го пред да
продолжиш.

## Рачна проверка

```bash
npm run dev
```

- `/dev/photos` — сите локации, димензии, KB, атрибуција и беџови.
- `/dev/schedule` — распоредот по денови и активниот ден.
