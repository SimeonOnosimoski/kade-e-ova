import type { Challenge } from "@/lib/types";

/**
 * First day of the daily challenge sequence (Europe/Skopje).
 * Day #1 = this date; the challenge list cycles from here.
 */
export const LAUNCH_DATE = "2026-12-02";

/**
 * ── Adding a new challenge ────────────────────────────────────────────────
 * The master list is grouped into days of THREE locations, ordered
 * easy → medium → hard (this ordering is content curation, not shown
 * to players). Each day gets `CHALLENGES[(day − 1) % days]`, so appending
 * new triplets extends the rotation without touching game code.
 * See content/ADDING-CHALLENGES.md for the field rules.
 * ───────────────────────────────────────────────────────────────────────────
 */
export const CHALLENGES: Challenge[] = [
  /* ── Day 1 ─────────────────────────────────────────────────────────── */
  {
    id: "kamen-most",
    nameMk: "Камен Мост",
    nameEn: "Stone Bridge (Skopje)",
    regionMk: "Скопје",
    regionEn: "Skopje",
    lat: 41.996992,
    lng: 21.433071,
    image: {
      url: "/challenges/kamen-most.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Skopje_%E2%80%93_Vardar_Bridge_%282017%29.jpg",
      alt: "Камен Мост во Скопје при зајдисонце",
      author: "Julian Nyča",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Skopje_%E2%80%93_Vardar_Bridge_(2017).jpg",
    },
    descriptionMk:
      "Камен Мост е мост од масивни камени блокови преку реката Вардар во Скопје, долг 214 метри и потпрен на 12 полукружни лакови. Сегашниот мост е изграден во периодот 1451–1469 година. Се смета за симбол на Скопје и го поврзува плоштадот Македонија со Старата чаршија.",
    descriptionEn:
      "The Stone Bridge crosses the Vardar in Skopje. It is 214 metres long, rests on 12 arches, and was built between 1451 and 1469. It links Macedonia Square with the Old Bazaar and is a symbol of the city.",
    sources: [
      "https://en.wikipedia.org/wiki/Stone_Bridge_(Skopje)",
      "https://commons.wikimedia.org/wiki/File:Sundown_on_Kamen_Most_(Stone_Bridge)_-_Skopje_-_Macedonia.jpg",
    ],
  },
  {
    id: "mavrovsko-ezero",
    nameMk: "Мавровско Езеро",
    nameEn: "Mavrovo Lake",
    regionMk: "Маврово",
    regionEn: "Mavrovo",
    lat: 41.7,
    lng: 20.76666667,
    image: {
      url: "/challenges/mavrovsko-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/LakeMavrovo.jpg/1920px-LakeMavrovo.jpg",
      alt: "Мавровското Езеро меѓу шумовити планини",
      author: "Ishai Bar (Headrock)",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:LakeMavrovo.jpg",
    },
    descriptionMk:
      "Мавровското Езеро е вештачко езеро во северозападниот дел на земјата. Се наоѓа на 1.200 метри надморска височина, меѓу шумовити и високи планини, во рамките на националниот парк Маврово.",
    descriptionEn:
      "Mavrovo Lake is an artificial lake in the north-west of the country. It lies at 1,200 metres, among high wooded mountains inside Mavrovo National Park.",
    sources: [
      "https://mk.wikipedia.org/wiki/Мавровско_Езеро",
      "https://commons.wikimedia.org/wiki/File:LakeMavrovo.jpg",
    ],
  },
  {
    id: "dufski-vodopad",
    nameMk: "Дуфски водопад",
    nameEn: "Duf Waterfall",
    regionMk: "Ростуше, Мала Река",
    regionEn: "Rostuše, Mala Reka",
    lat: 41.60330556,
    lng: 20.59483333,
    image: {
      url: "/challenges/dufski-vodopad.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG/1920px-Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG",
      alt: "Дуфскиот водопад кај Ростуше",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG",
    },
    descriptionMk:
      "Дуфскиот водопад се наоѓа по течението на Ростушка Река, во близината на селото Ростуше. Висок е околу 23,5 метри и е една од најпознатите природни атракции во мијачкиот крај.",
    descriptionEn:
      "Duf Waterfall lies along the Rostuška River near the village of Rostuše. It is about 23.5 metres high and is one of the best-known natural sights of the Mijak region.",
    sources: [
      "https://mk.wikipedia.org/wiki/Дуфски_водопад",
      "https://commons.wikimedia.org/wiki/File:Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG",
    ],
  },

  /* ── Day 2 ─────────────────────────────────────────────────────────── */
  {
    id: "sirok-sokak",
    nameMk: "Широк Сокак",
    nameEn: "Širok Sokak",
    regionMk: "Битола",
    regionEn: "Bitola",
    lat: 41.0289,
    lng: 21.335,
    image: {
      url: "/challenges/sirok-sokak.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Bitola%2C_ulice_%C5%A0irok_Sokak.jpg/1920px-Bitola%2C_ulice_%C5%A0irok_Sokak.jpg",
      alt: "Пешачката улица Широк Сокак",
      author: "Aktron",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Bitola,_ulice_%C5%A0irok_Sokak.jpg",
    },
    descriptionMk:
      "Широк Сокак е најпознатата пешачка улица во центарот на Битола, исполнета со неокласични згради, дуќани и кафулиња. Се протега од плоштадот Магнолија до градскиот парк, а во 1905 година браќата Манаки тука го отвориле своето познато фотоателје.",
    descriptionEn:
      "Širok Sokak is the main pedestrian street in the centre of Bitola, lined with neoclassical buildings, shops and cafés. It runs from Magnolia Square to the city park; in 1905 the Manaki brothers opened their famous photo studio here.",
    sources: [
      "https://mk.wikipedia.org/wiki/Широк_Сокак",
      "https://commons.wikimedia.org/wiki/Category:Širok_Sokak",
    ],
  },
  {
    id: "samoilova-tvrdina",
    nameMk: "Самоилова тврдина",
    nameEn: "Samuil's Fortress",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 41.115,
    lng: 20.791,
    image: {
      url: "/challenges/samoilova-tvrdina.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Samuil's_Fortress_and_Ohrid_Lake.JPG/1920px-Samuil's_Fortress_and_Ohrid_Lake.JPG",
      alt: "Самоиловата тврдина и Охридското Езеро",
      author: "Pudelek (Marcin Szala)",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Samuil's_Fortress_and_Ohrid_Lake.JPG",
    },
    descriptionMk:
      "Самоиловата тврдина е средновековна тврдина во градот Охрид, првично изградена во времето на кралот Филип II Македонски, а подоцна наречена по царот Самоил. Таа е најпрепознатливото обележје на градот.",
    descriptionEn:
      "Samuil's Fortress is a medieval fortress in Ohrid. It was first built in the time of King Philip II of Macedon and later named after Tsar Samuil. It is the town's best-known landmark.",
    sources: [
      "https://mk.wikipedia.org/wiki/Самоилова_тврдина",
      "https://commons.wikimedia.org/wiki/File:Samuil's_Fortress_and_Ohrid_Lake.JPG",
    ],
  },
  {
    id: "tresonce",
    nameMk: "Тресонче",
    nameEn: "Tresonče",
    regionMk: "Мала Река",
    regionEn: "Mala Reka",
    lat: 41.56083333,
    lng: 20.72305556,
    image: {
      url: "/challenges/tresonce.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg/1920px-%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg",
      alt: "Селото Тресонче со мијачка архитектура",
      author: "Petrovskyz",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg",
    },
    descriptionMk:
      "Тресонче е село во Општина Маврово и Ростуше, во областа Мала Река. Селото се наоѓа на Тресонечка Река, која извира во близина на селото, и е познато по зачуваната мијачка архитектура.",
    descriptionEn:
      "Tresonče is a village in Mavrovo and Rostuše municipality, in the Mala Reka area. It stands on the Tresonečka River and is known for its preserved Mijak architecture.",
    sources: [
      "https://mk.wikipedia.org/wiki/Тресонче",
      "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg",
    ],
  },

  /* ── Day 3 ─────────────────────────────────────────────────────────── */
  {
    id: "skopsko-kale",
    nameMk: "Скопско Кале",
    nameEn: "Skopje Fortress (Kale)",
    regionMk: "Скопје",
    regionEn: "Skopje",
    lat: 42.0,
    lng: 21.4344,
    image: {
      url: "/challenges/skopsko-kale.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Kale%2C_Skopje.JPG/1920px-Kale%2C_Skopje.JPG",
      alt: "Скопско Кале — тврдина на рид над Вардар",
      author: "Veraumka",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kale,_Skopje.JPG",
    },
    descriptionMk:
      "Скопско Кале е тврдина на рид над реката Вардар во централното градско подрачје на Скопје. Првите утврдувања датираат од VI век, а тврдината била доизградувана во X и XI век. Прикажана е на грбот на градот Скопје.",
    descriptionEn:
      "Skopje Fortress stands on a hill above the Vardar in the centre of Skopje. The first walls date from the 6th century and the fortress was extended in the 10th and 11th centuries. It appears on the city coat of arms.",
    sources: [
      "https://en.wikipedia.org/wiki/Skopje_Fortress",
      "https://commons.wikimedia.org/wiki/File:Kale,_Skopje.JPG",
    ],
  },
  {
    id: "stobi",
    nameMk: "Стоби",
    nameEn: "Stobi",
    regionMk: "Градско, Тиквеш",
    regionEn: "Gradsko, Tikveš",
    lat: 41.55222222,
    lng: 21.97555556,
    image: {
      url: "/challenges/stobi.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Stobi.jpg/1920px-Stobi.jpg",
      alt: "Античкиот град Стоби",
      author: "Vaurien",
      license: "CC BY-SA 3.0 de",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Stobi.jpg",
    },
    descriptionMk:
      "Стоби е древен град чиј урбан дел се наоѓа на три тераси што се спуштаат кон Црна Река, на устието меѓу Црна Река и Вардар. Археолошкото наоѓалиште е едно од најзначајните во земјата.",
    descriptionEn:
      "Stobi is an ancient town whose urban area sits on three terraces above the Crna River, near its confluence with the Vardar. The site is one of the most important archaeological sites in the country.",
    sources: [
      "https://mk.wikipedia.org/wiki/Стоби",
      "https://commons.wikimedia.org/wiki/File:Stobi.jpg",
    ],
  },
  {
    id: "pesna",
    nameMk: "Пешна",
    nameEn: "Pešna Cave",
    regionMk: "Порече",
    regionEn: "Poreče",
    lat: 41.54388889,
    lng: 21.24972222,
    image: {
      url: "/challenges/pesna.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Pe%C5%A1na_13.JPG/1920px-Pe%C5%A1na_13.JPG",
      alt: "Влезот на пештерата Пешна",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pe%C5%A1na_13.JPG",
    },
    descriptionMk:
      "Пешна е пештера во Порече, прогласена за споменик на културата. Со својот монументален влез таа е една од највпечатливите пештери во земјата.",
    descriptionEn:
      "Pešna is a cave in Poreče, declared a monument of culture. Its huge entrance makes it one of the most striking caves in the country.",
    sources: [
      "https://mk.wikipedia.org/wiki/Пешна_(пештера)",
      "https://commons.wikimedia.org/wiki/File:Pe%C5%A1na_13.JPG",
    ],
  },

  /* ── Day 4 ─────────────────────────────────────────────────────────── */
  {
    id: "sv-jovan-kaneo",
    nameMk: "Црква „Св. Јован Канео“",
    nameEn: "St. John Kaneo Church",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 41.110833,
    lng: 20.788611,
    image: {
      url: "/challenges/sv-jovan-kaneo.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Ohrid%2C_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg/1920px-Ohrid%2C_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg",
      alt: "Црквата Св. Јован Канео на карпа над Охридското Езеро",
      author: "Sharon Hahn Darlin",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ohrid,_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg",
    },
    descriptionMk:
      "Црквата „Св. Јован Канео“ е мала средновековна православна црква од XIII век, посветена на Свети Јован Богослов. Таа стои на карпа над плажата Канео и Охридското Езеро. Едно од најфотографираните места во земјата.",
    descriptionEn:
      "St. John Kaneo is a small medieval Orthodox church from the 13th century, dedicated to Saint John the Theologian. It stands on a rock above Kaneo beach and Lake Ohrid, and is one of the most photographed places in the country.",
    sources: [
      "https://ru.wikipedia.org/wiki/Церковь_Святого_Иоанна_Канео",
      "https://commons.wikimedia.org/wiki/File:Ohrid,_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg",
    ],
  },
  {
    id: "herakleja-linkestis",
    nameMk: "Хераклеја Линкестис",
    nameEn: "Heraclea Lyncestis",
    regionMk: "Битола",
    regionEn: "Bitola",
    lat: 41.01108333,
    lng: 21.3425,
    image: {
      url: "/challenges/herakleja-linkestis.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg/1920px-2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg",
      alt: "Античката Хераклеја Линкестис",
      author: "Marcin Konsek",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg",
    },
    descriptionMk:
      "Хераклеја Линкестис е градска населба од старомакедонско време до средниот век. Основана е кон средината на IV век пред н.е. од кралот Филип II Македонски како важен стратегиски пункт. Остатоците се веднаш до Битола.",
    descriptionEn:
      "Heraclea Lyncestis is a town site from the Macedonian era to the Middle Ages. It was founded around the middle of the 4th century BC by King Philip II of Macedon as an important strategic post. The ruins lie next to Bitola.",
    sources: [
      "https://mk.wikipedia.org/wiki/Хераклеја_Линкестис",
      "https://commons.wikimedia.org/wiki/File:2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg",
    ],
  },
  {
    id: "kalishta",
    nameMk: "Калишта",
    nameEn: "Kališta",
    regionMk: "Струга, Дримкол",
    regionEn: "Struga, Drimkol",
    lat: 41.14480556,
    lng: 20.65038889,
    image: {
      url: "/challenges/kalishta.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/0/05/%D0%A6%D1%80%D0%BA%D0%B2%D0%B0_%E2%80%9E%D0%A0%D0%BE%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D0%B2%D0%BE_%D0%BD%D0%B0_%D0%9F%D1%80%D0%B5%D1%81%D0%B2%D0%B5%D1%82%D0%B0_%D0%91%D0%BE%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B8%D1%86%D0%B0%E2%80%9C_-_%D0%9A%D0%B0%D0%BB%D0%B8%D1%88%D1%82%D0%B0.jpg",
      alt: "Манастирскиот комплекс кај Калишта",
      author: "Kiril Simeonovski",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%A6%D1%80%D0%BA%D0%B2%D0%B0_%E2%80%9E%D0%A0%D0%BE%D0%B6%D0%B4%D0%B5%D1%81%D1%82%D0%B2%D0%BE_%D0%BD%D0%B0_%D0%9F%D1%80%D0%B5%D1%81%D0%B2%D0%B5%D1%82%D0%B0_%D0%91%D0%BE%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B8%D1%86%D0%B0%E2%80%9C_-_%D0%9A%D0%B0%D0%BB%D0%B8%D1%88%D1%82%D0%B0.jpg",
    },
    descriptionMk:
      "Калишта е село во областа Дримкол, во Општина Струга, сместено на северозападниот брег на Охридското Езеро. Познато е по манастирот Св. Богородица, сместен веднаш до езерото.",
    descriptionEn:
      "Kališta is a village in the Drimkol area of Struga municipality, on the north-west shore of Lake Ohrid. It is known for the Holy Mother of God monastery right beside the lake.",
    sources: [
      "https://mk.wikipedia.org/wiki/Калишта",
      "https://commons.wikimedia.org/wiki/File:Kalishta-monastery-complex.jpg",
    ],
  },

  /* ── Day 5 ─────────────────────────────────────────────────────────── */
  {
    id: "mileniumski-krst",
    nameMk: "Милениумски Крст",
    nameEn: "Millennium Cross (Vodno)",
    regionMk: "Скопје, Водно",
    regionEn: "Skopje, Vodno",
    lat: 41.965098,
    lng: 21.394549,
    image: {
      url: "/challenges/mileniumski-krst.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Cruz_Milenaria%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_01.JPG/1920px-Cruz_Milenaria%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_01.JPG",
      alt: "Милениумскиот Крст на врвот на Водно",
      author: "Diego Delso",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Cruz_Milenaria,_Skopie,_Macedonia,_2014-04-17,_DD_01.JPG",
    },
    descriptionMk:
      "Милениумскиот Крст е висок 66 метри и стои на врвот на планината Водно, над главниот град. Изграден е во 2002 година како споменик на 2.000 години христијанство на овие простори и е еден од највисоките крстови во светот.",
    descriptionEn:
      "The Millennium Cross is 66 metres tall and stands on the top of Vodno mountain above the capital. It was built in 2002 to mark 2,000 years of Christianity in these lands and is one of the tallest crosses in the world.",
    sources: [
      "https://en.wikipedia.org/wiki/Millennium_Cross",
      "https://commons.wikimedia.org/wiki/File:Cruz_Milenaria,_Skopie,_Macedonia,_2014-04-17,_DD_01.JPG",
    ],
  },
  {
    id: "arabati-baba-teke",
    nameMk: "Арабат Баба Теќе",
    nameEn: "Arabati Baba Teḱe",
    regionMk: "Тетово",
    regionEn: "Tetovo",
    lat: 42.004109,
    lng: 20.957567,
    image: {
      url: "/challenges/arabati-baba-teke.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Arabati_Baba_Tekke.jpg/1920px-Arabati_Baba_Tekke.jpg",
      alt: "Арабат Баба Теќе во Тетово",
      author: "Vaurien",
      license: "CC BY-SA 3.0 de",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Arabati_Baba_Tekke.jpg",
    },
    descriptionMk:
      "Арабат Баба (Серсем Али Баба) теќе е дервишко теќе на излезот од Тетово кон Гостивар, во подножјето на планината Шара. Изградено е во втората половина на XVIII век од Реџеп паша.",
    descriptionEn:
      "Arabati Baba Teḱe is a dervish lodge at the exit of Tetovo towards Gostivar, at the foot of the Šar mountains. It was built in the second half of the 18th century by Redžep Pasha.",
    sources: [
      "https://mk.wikipedia.org/wiki/Арабати_Баба_Теќе",
      "https://commons.wikimedia.org/wiki/File:Arabati_Baba_Tekke.jpg",
    ],
  },
  {
    id: "lazaropole",
    nameMk: "Лазарополе",
    nameEn: "Lazaropole",
    regionMk: "Мијачија",
    regionEn: "Mijačija",
    lat: 41.53583333,
    lng: 20.69361111,
    image: {
      url: "/challenges/lazaropole.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lazaropole%2C_august_2012_(55).JPG/1920px-Lazaropole%2C_august_2012_(55).JPG",
      alt: "Селото Лазарополе",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Lazaropole%2C_august_2012_(55).JPG",
    },
    descriptionMk:
      "Лазарополе е село во Општина Маврово и Ростуше, сместено во областа Мијачија, на висорамнина на планината Бистра. Познато е по зачуваната мијачка архитектура.",
    descriptionEn:
      "Lazaropole is a village in Mavrovo and Rostuše municipality, in the Mijačija area on the Bistra mountain plateau. It is known for its preserved Mijak architecture.",
    sources: [
      "https://mk.wikipedia.org/wiki/Лазарополе",
      "https://commons.wikimedia.org/wiki/File:Lazaropole%2C_august_2012_(55).JPG",
    ],
  },

  /* ── Day 6 ─────────────────────────────────────────────────────────── */
  {
    id: "kanjon-matka",
    nameMk: "Кањон Матка",
    nameEn: "Matka Canyon",
    regionMk: "Скопје, Матка",
    regionEn: "Skopje, Matka",
    lat: 41.94,
    lng: 21.3,
    image: {
      url: "/challenges/kanjon-matka.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Kanjon_Matka.jpg/1920px-Kanjon_Matka.jpg",
      alt: "Кањонот Матка — стрмни карпи над мирна река",
      author: "Miljovska",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kanjon_Matka.jpg",
    },
    descriptionMk:
      "Кањонот Матка се наоѓа западно од централното градско подрачје на Скопје и покрива околу 5.000 хектари. Низ него тече реката Треска, а во околината се наоѓаат средновековни манастири и пештери. Едно од најпопуларните места за излети во земјата.",
    descriptionEn:
      "Matka Canyon lies west of central Skopje and covers about 5,000 hectares. The Treska river runs through it, and medieval monasteries and caves stand nearby. It is one of the most popular outing spots in the country.",
    sources: [
      "https://en.wikipedia.org/wiki/Matka_Canyon",
      "https://commons.wikimedia.org/wiki/File:Kanjon_Matka.jpg",
    ],
  },
  {
    id: "skopski-akvadukt",
    nameMk: "Скопски аквадукт",
    nameEn: "Skopje Aqueduct",
    regionMk: "Скопје, Визбегово",
    regionEn: "Skopje, Vizbegovo",
    lat: 42.02351667,
    lng: 21.41873333,
    image: {
      url: "/challenges/skopski-akvadukt.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG/1920px-Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG",
      alt: "Скопскиот аквадукт кај Визбегово",
      author: "Pudelek",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG",
    },
    descriptionMk:
      "Скопскиот аквадукт е аквадукт и археолошко наоѓалиште кое се наоѓа кај Визбегово, во непосредна близина на градот Скопје. Единствениот зачуван аквадукт во земјата.",
    descriptionEn:
      "The Skopje Aqueduct is an aqueduct and archaeological site near Vizbegovo, just outside Skopje. It is the only preserved aqueduct in the country.",
    sources: [
      "https://mk.wikipedia.org/wiki/Скопски_аквадукт",
      "https://commons.wikimedia.org/wiki/File:Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG",
    ],
  },
  {
    id: "galicnik",
    nameMk: "Галичник",
    nameEn: "Galičnik",
    regionMk: "Долна Река, Мијачија",
    regionEn: "Dolna Reka, Mijačija",
    lat: 41.59416667,
    lng: 20.65305556,
    image: {
      url: "/challenges/galicnik.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Galichnik-View-Northern-Slope.jpg/1920px-Galichnik-View-Northern-Slope.jpg",
      alt: "Поглед кон Галичник",
      author: "Мико",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Galichnik-View-Northern-Slope.jpg",
    },
    descriptionMk:
      "Галичник е село во Општина Маврово и Ростуше, во областа Долна Река. Сместено е на падините на планината Бистра, во центарот на областа Мијачија, и е туристичка знаменитост поради автентичната архитектура и Галичката свадба.",
    descriptionEn:
      "Galičnik is a village in Mavrovo and Rostuše municipality, in the Dolna Reka area. It sits on the slopes of the Bistra mountain in the heart of Mijačija, and is a tourist attraction for its old architecture and the Galičnik wedding.",
    sources: [
      "https://mk.wikipedia.org/wiki/Галичник",
      "https://commons.wikimedia.org/wiki/File:Galichnik-View-Northern-Slope.jpg",
    ],
  },

  /* ── Day 7 ─────────────────────────────────────────────────────────── */
  {
    id: "manastir-sv-naum",
    nameMk: "Манастир „Св. Наум“",
    nameEn: "Monastery of Saint Naum",
    regionMk: "Охрид, Струга",
    regionEn: "Ohrid, Struga",
    lat: 40.91389,
    lng: 20.7405,
    image: {
      url: "/challenges/manastir-sv-naum.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg/1920px-Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg",
      alt: "Манастирот Св. Наум на брегот на Охридското Езеро",
      author: "Güldem Üstün",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg",
    },
    descriptionMk:
      "Манастирот „Св. Наум“ е православен манастир на брегот на Охридското Езеро, на 29 километри јужно од Охрид. Основан е во 905 година од Свети Наум Охридски, кој е погребан во манастирската црква.",
    descriptionEn:
      "The Monastery of Saint Naum is an Orthodox monastery on the shore of Lake Ohrid, 29 kilometres south of Ohrid. Saint Naum of Ohrid founded it in 905 and is buried in its church.",
    sources: [
      "https://en.wikipedia.org/wiki/Monastery_of_Saint_Naum",
      "https://commons.wikimedia.org/wiki/File:Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg",
    ],
  },
  {
    id: "kratovo",
    nameMk: "Кратово",
    nameEn: "Kratovo",
    regionMk: "Кратово",
    regionEn: "Kratovo",
    lat: 42.06666667,
    lng: 22.18333333,
    image: {
      url: "/challenges/kratovo.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG/1920px-%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG",
      alt: "Една од кулите во Кратово",
      author: "Cibrev",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG",
    },
    descriptionMk:
      "Кратово е град во Североисточна Македонија, сместен во грлото на изгаснат вулкан. Претставува еден од најстарите градови во земјата и на Балканот, познат по своите средновековни кули и мостови.",
    descriptionEn:
      "Kratovo is a town in north-east Macedonia, set in the crater of an extinct volcano. It is one of the oldest towns in the country and the Balkans, known for its medieval towers and bridges.",
    sources: [
      "https://mk.wikipedia.org/wiki/Кратово",
      "https://commons.wikimedia.org/wiki/File:%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG",
    ],
  },
  {
    id: "mechkin-kamen",
    nameMk: "Мечкин Камен",
    nameEn: "Mečkin Kamen",
    regionMk: "Крушево",
    regionEn: "Kruševo",
    lat: 41.3375,
    lng: 21.258,
    image: {
      url: "/challenges/mechkin-kamen.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG/1920px-%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG",
      alt: "Споменикот Мечкин Камен кај Крушево",
      author: "BlazeMKD86",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG",
    },
    descriptionMk:
      "Мечкин Камен е споменик во близина на градот Крушево. Претставува востаник со високо подигната карпа над главата и го прикажува последниот очајнички миг во борбата на востаниците од Одредот на Питу Гули.",
    descriptionEn:
      "Mečkin Kamen is a monument near Kruševo. It shows an insurgent holding a rock high above his head, and recalls the last desperate moment in the fight of Pitu Guli's band.",
    sources: [
      "https://mk.wikipedia.org/wiki/Мечкин_Камен",
      "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG",
    ],
  },

  /* ── Day 8 ─────────────────────────────────────────────────────────── */
  {
    id: "sv-bogorodica-perivlepta",
    nameMk: "Црква „Св. Богородица Перивлепта“",
    nameEn: "Church of the Theotokos Peribleptos",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 41.1125,
    lng: 20.791111,
    image: {
      url: "/challenges/sv-bogorodica-perivlepta.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg/1920px-Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg",
      alt: "Црквата Св. Богородица Перивлепта во Охрид",
      author: "Ancienzed",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg",
    },
    descriptionMk:
      "Црквата „Св. Богородица Перивлепта“ е православна црква во Охрид, посветена на Богородица. Се наоѓа во источниот дел на градот, веднаш под Самоиловата тврдина, и е позната по вредните фрески од XIII век.",
    descriptionEn:
      "The Church of the Theotokos Peribleptos is an Orthodox church in Ohrid dedicated to the Mother of God. It stands in the east of the town, just below Samuil's Fortress, and is known for its valuable 13th-century frescoes.",
    sources: [
      "https://en.wikipedia.org/wiki/Church_of_the_Theotokos_Peribleptos_(Ohrid)",
      "https://commons.wikimedia.org/wiki/File:Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg",
    ],
  },
  {
    id: "bigorski-manastir",
    nameMk: "Бигорски манастир",
    nameEn: "Bigorski Monastery",
    regionMk: "Ростуше",
    regionEn: "Rostuše",
    lat: 41.619459,
    lng: 20.608239,
    image: {
      url: "/challenges/bigorski-manastir.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Monastery_Sveti_Jovan_Bigorski_Church.JPG/1920px-Monastery_Sveti_Jovan_Bigorski_Church.JPG",
      alt: "Црквата на Бигорскиот манастир",
      author: "Mazbln",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Monastery_Sveti_Jovan_Bigorski_Church.JPG",
    },
    descriptionMk:
      "Бигорскиот манастир е манастир посветен на Св. Јован Крстител, сместен по течението на реката Радика, кај Ростуше. Познат е по својот монументален резбан иконостас.",
    descriptionEn:
      "Bigorski Monastery is dedicated to St. John the Baptist and stands along the Radika river near Rostuše. It is famous for its huge carved iconostasis.",
    sources: [
      "https://mk.wikipedia.org/wiki/Бигорски_манастир",
      "https://commons.wikimedia.org/wiki/File:Monastery_Sveti_Jovan_Bigorski_Church.JPG",
    ],
  },
  {
    id: "sv-djorgi-staro-nagoricane",
    nameMk: "Црква „Св. Ѓорѓи“ — Старо Нагоричане",
    nameEn: "St. George's Church (Staro Nagoričane)",
    regionMk: "Куманово",
    regionEn: "Kumanovo",
    lat: 42.19827778,
    lng: 21.82816667,
    image: {
      url: "/challenges/sv-djorgi-staro-nagoricane.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg/1920px-The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg",
      alt: "Црквата Св. Ѓорѓи во Старо Нагоричане",
      author: "BrankaVV",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg",
    },
    descriptionMk:
      "Црквата „Св. Ѓорѓи“ е средновековна црква во средиштето на селото Старо Нагоричане, во Кумановско.",
    descriptionEn:
      "St. George's Church is a medieval church in the centre of the village of Staro Nagoričane, near Kumanovo.",
    sources: [
      "https://mk.wikipedia.org/wiki/Црква_„Св._Ѓорѓи“_-_Старо_Нагоричане",
      "https://commons.wikimedia.org/wiki/File:The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg",
    ],
  },

  /* ── Day 9 ─────────────────────────────────────────────────────────── */
  {
    id: "markovi-kuli",
    nameMk: "Маркови Кули",
    nameEn: "Marko's Towers",
    regionMk: "Прилеп",
    regionEn: "Prilep",
    lat: 41.3616,
    lng: 21.538475,
    image: {
      url: "/challenges/markovi-kuli.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/29/Markovi_Kuli_Prilep.JPG",
      alt: "Маркови Кули над Прилеп",
      author: "Risto Rolevski",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Markovi_Kuli_Prilep.JPG",
    },
    descriptionMk:
      "Маркови Кули е природно-утврден предел кај Прилеп. Наречени се по кралот Марко, чиешто име е поврзано со стариот утврден град на карпите.",
    descriptionEn:
      "Marko's Towers is a naturally fortified area near Prilep. It is named after King Marko, whose name is linked to the old fortified town on the rocks.",
    sources: [
      "https://mk.wikipedia.org/wiki/Маркови_Кули",
      "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B8_%D0%9A%D1%83%D0%BB%D0%B8.jpg",
    ],
  },
  {
    id: "crkva-sv-spas-skopje",
    nameMk: "Црква „Св. Спас“ — Скопје",
    nameEn: "Church of the Ascension of Christ (Skopje)",
    regionMk: "Скопје",
    regionEn: "Skopje",
    lat: 42.000833,
    lng: 21.435833,
    image: {
      url: "/challenges/crkva-sv-spas-skopje.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Church_of_the_Ascension_of_Christ_Skopje_2.jpg/1920px-Church_of_the_Ascension_of_Christ_Skopje_2.jpg",
      alt: "Црквата Св. Спас во Скопје",
      author: "Radosław Botev",
      license: "CC0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Church_of_the_Ascension_of_Christ_Skopje_2.jpg",
    },
    descriptionMk:
      "Црквата „Св. Спас“ е еден од најзначајните споменици на културата во Скопје, сместена источно од тврдината Кале. Заштитена е со закон, а богослужба се одржува само за Спасовден.",
    descriptionEn:
      "The Church of the Ascension of Christ, known as St. Spas, is one of the most important cultural monuments in Skopje, east of the Kale fortress. It is protected by law, and a service is held only on Spasovden.",
    sources: [
      "https://mk.wikipedia.org/wiki/Црква_„Св._Спас“_-_Скопје",
      "https://commons.wikimedia.org/wiki/File:Church_of_the_Ascension_of_Christ_Skopje_2.jpg",
    ],
  },
  {
    id: "lesnovski-manastir",
    nameMk: "Лесновски манастир",
    nameEn: "Lesnovo Monastery",
    regionMk: "Пробиштип",
    regionEn: "Probištip",
    lat: 42.01333333,
    lng: 22.22833333,
    image: {
      url: "/challenges/lesnovski-manastir.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg/1920px-%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg",
      alt: "Лесновскиот манастир",
      author: "Petrovskyz",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg",
    },
    descriptionMk:
      "Лесновскиот манастир е манастир во селото Лесново, во Пробиштипско. Главната црква е посветена на Светите архангели Михаил и Гаврил.",
    descriptionEn:
      "Lesnovo Monastery stands in the village of Lesnovo, near Probištip. Its main church is dedicated to the Holy Archangels Michael and Gabriel.",
    sources: [
      "https://mk.wikipedia.org/wiki/Лесновски_манастир",
      "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg",
    ],
  },

  /* ── Day 10 ────────────────────────────────────────────────────────── */
  {
    id: "kokino",
    nameMk: "Кокино",
    nameEn: "Kokino",
    regionMk: "Куманово, Старо Нагоричане",
    regionEn: "Kumanovo, Staro Nagoričane",
    lat: 42.26361111,
    lng: 21.95361111,
    image: {
      url: "/challenges/kokino.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Ancient_observatory_Kokino%2C_Macedonia.jpg",
      alt: "Мегалитската опсерваторија Кокино",
      author: "BrankaVV",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ancient_observatory_Kokino%2C_Macedonia.jpg",
    },
    descriptionMk:
      "Кокино е бронзено време археолошко наоѓалиште и древна опсерваторија во североисточниот дел на земјата, старо околу 3.800 години. Откриено е во 2001 година и е меѓу најстарите мегалитски опсерватории во светот.",
    descriptionEn:
      "Kokino is a Bronze Age archaeological site and ancient observatory in the north-east of the country, about 3,800 years old. It was discovered in 2001 and is among the oldest megalithic observatories in the world.",
    sources: [
      "https://en.wikipedia.org/wiki/Kokino",
      "https://commons.wikimedia.org/wiki/File:Kokino_Observatory.jpg",
    ],
  },
  {
    id: "mustafa-pasina-dzamija",
    nameMk: "Мустафа-пашина џамија",
    nameEn: "Mustafa Pasha Mosque",
    regionMk: "Скопје",
    regionEn: "Skopje",
    lat: 42.00194444,
    lng: 21.43541667,
    image: {
      url: "/challenges/mustafa-pasina-dzamija.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Mustafa-Pasha-Mosque-Skopje.jpg/1920px-Mustafa-Pasha-Mosque-Skopje.jpg",
      alt: "Мустафа-пашина џамија во Скопје",
      author: "Svilen Enev",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Mustafa-Pasha-Mosque-Skopje.jpg",
    },
    descriptionMk:
      "Мустафа-пашина џамија е џамија во Скопје, сместена меѓу Куршумли ан, црквата Св. Спас и Кале. Изградена е во 1492 година од везирот Мустафа-паша.",
    descriptionEn:
      "Mustafa Pasha Mosque is a mosque in Skopje, between the Kuršumli An, the St. Spas church and Kale. Vizier Mustafa Pasha built it in 1492.",
    sources: [
      "https://mk.wikipedia.org/wiki/Мустафа-пашина_џамија",
      "https://commons.wikimedia.org/wiki/File:Mustafa-Pasha-Mosque-Skopje.jpg",
    ],
  },
  {
    id: "tetovsko-kale",
    nameMk: "Тетовско Кале",
    nameEn: "Tetovo Fortress",
    regionMk: "Тетово",
    regionEn: "Tetovo",
    lat: 42.02555556,
    lng: 20.95583333,
    image: {
      url: "/challenges/tetovsko-kale.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG/1920px-%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG",
      alt: "Тетовското Кале на ридот Балтепе",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG",
    },
    descriptionMk:
      "Тетовско Кале е тврдина на ридот Балтепе, веднаш над градот Тетово, 2 километри северозападно од центарот.",
    descriptionEn:
      "Tetovo Fortress stands on the Baltepe hill right above Tetovo, two kilometres north-west of the centre.",
    sources: [
      "https://mk.wikipedia.org/wiki/Тетовско_Кале",
      "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG",
    ],
  },

  /* ── Day 11 ────────────────────────────────────────────────────────── */
  {
    id: "sv-nikole-park",
    nameMk: "Свети Николе парк",
    nameEn: "Sveti Nikole Park",
    regionMk: "Свети Николе, Овче Поле",
    regionEn: "Sveti Nikole, Ovče Pole",
    lat: 41.86478426208376,
    lng: 21.938313915571207,
    image: {
      url: "/challenges/sv-nikole-park.jpg",
      alt: "Градскиот парк во Свети Николе",
      author: "Оносимоски Бобан",
      license: "Авторска фотографија",
    },
    descriptionMk:
      "Градскиот парк во Свети Николе, во средишниот дел на областа Овче Поле. Со уредени патеки, клупи и зелени површини, тој е омилено место за средба, одмор и прошетка на граѓаните.",
    descriptionEn:
      "The town park of Sveti Nikole lies in the middle of the Ovče Pole area. With its paths, benches and green spaces, it is a favourite place for people to meet, rest and walk.",
    sources: [
      "https://mk.wikipedia.org/wiki/Свети_Николе",
      "https://www.sveti-nikole.info/otkrij-go-ovce-pole/gradski-park-sveti-nikole",
    ],
  },
  {
    id: "ovce-pole",
    nameMk: "Железничка станица „Овче Поле“",
    nameEn: "Ovče Pole Railway Station",
    regionMk: "Свети Николе, Овче Поле",
    regionEn: "Sveti Nikole, Ovče Pole",
    lat: 41.805271409242835,
    lng: 22.00951748402329,
    image: {
      url: "/challenges/ovce-pole.jpg",
      alt: "Железничката станица Овче Поле во Амзабегово",
      author: "Оносимоски Бобан",
      license: "Авторска фотографија",
    },
    descriptionMk:
      "Железничка станица „Овче Поле“ е станица на железничката линија Велес–Кочани, во селото Амзабегово, во средишниот дел на Македонија, на околу 10 километри од Свети Николе.",
    descriptionEn:
      "Ovče Pole station is a stop on the Veles to Kočani railway line, in the village of Amzabegovo in central Macedonia, about 10 kilometres from Sveti Nikole.",
    sources: ["https://mk.wikipedia.org/wiki/ЖС_„Овче_Поле“"],
  },
  {
    id: "velesko-ezero",
    nameMk: "Мост кај Езеро Младост",
    nameEn: "Bridge at Lake Mladost",
    regionMk: "Велес",
    regionEn: "Veles",
    lat: 41.77617792222786,
    lng: 21.755212128364075,
    image: {
      url: "/challenges/velesko-ezero.jpg",
      alt: "Мостот кај Езеро Младост",
      author: "Оносимоски Бобан",
      license: "Авторска фотографија",
    },
    descriptionMk:
      "Езерото Младост, познато и како Велешко Езеро, е вештачко езеро северно од Велес. Мостот кај езерото е омилено место за прошетки и поглед кон водата и околните ридови.",
    descriptionEn:
      "Lake Mladost, also called Veles Lake, is an artificial lake north of Veles. The bridge by the lake is a favourite spot for walks and views over the water and the hills.",
    sources: ["https://mk.wikipedia.org/wiki/Младост_(езеро)"],
  },

  /* ── Day 12 ────────────────────────────────────────────────────────── */
  {
    id: "makedonium",
    nameMk: "Македониум",
    nameEn: "Makedonium (Kruševo)",
    regionMk: "Крушево",
    regionEn: "Kruševo",
    lat: 41.3774,
    lng: 21.2484,
    image: {
      url: "/challenges/makedonium.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fe/%D0%9C%D0%B0%D0%BA%D0%B5%D0%B4%D0%BE%D0%BD%D0%B8%D1%83%D0%BC_-_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.jpg",
      alt: "Споменикот Македониум во Крушево",
      author: "Марјан Петковски",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BA%D0%B5%D0%B4%D0%BE%D0%BD%D0%B8%D1%83%D0%BC_-_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.jpg",
    },
    descriptionMk:
      "Македониум е споменик посветен на борците од Илинденското востание од 1903 година. Се наоѓа на рид над Крушево, градот на Крушевската република, и е отворен во 1974 година.",
    descriptionEn:
      "Makedonium is a monument to the fighters of the 1903 Ilinden uprising. It stands on a hill above Kruševo, the town of the Kruševo Republic, and opened in 1974.",
    sources: [
      "https://en.wikipedia.org/wiki/Makedonium",
      "https://commons.wikimedia.org/wiki/File:Makedonium_22.jpg",
    ],
  },
  {
    id: "crn-drim-struga",
    nameMk: "Црн Дрим во Струга",
    nameEn: "Crn Drim in Struga",
    regionMk: "Струга",
    regionEn: "Struga",
    lat: 41.16666667,
    lng: 20.66666667,
    image: {
      url: "/challenges/crn-drim-struga.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Drim_01.JPG/1920px-Drim_01.JPG",
      alt: "Реката Црн Дрим низ Струга",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Drim_01.JPG",
    },
    descriptionMk:
      "Црн Дрим е реката што истекува од Охридското Езеро. Струга лежи на двата нејзини брега, а градскиот центар е изграден крај самата река.",
    descriptionEn:
      "The Crn Drim is the river that flows out of Lake Ohrid. Struga lies on both of its banks, and the town centre stands right beside the river.",
    sources: [
      "https://mk.wikipedia.org/wiki/Црн_Дрим",
      "https://commons.wikimedia.org/wiki/File:Drim_01.JPG",
    ],
  },
  {
    id: "sv-pantelejmon-nerezi",
    nameMk: "Црква „Св. Пантелејмон“ — Горно Нерези",
    nameEn: "St. Panteleimon's Church (Nerezi)",
    regionMk: "Скопје, Горно Нерези",
    regionEn: "Skopje, Gorno Nerezi",
    lat: 41.97694444,
    lng: 21.37388889,
    image: {
      url: "/challenges/sv-pantelejmon-nerezi.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Church_of_St._Panteleimon_(Nerezi).jpg/1920px-Church_of_St._Panteleimon_(Nerezi).jpg",
      alt: "Црквата Св. Пантелејмон во Горно Нерези",
      author: "Dominik.Tefert at German Wikipedia",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Church_of_St._Panteleimon_(Nerezi).jpg",
    },
    descriptionMk:
      "Црквата „Св. Пантелејмон“ е манастирска црква во селото Горно Нерези, на планината Водно, осум километри југозападно од Скопје. Манастирскиот комплекс е ограден со високи ѕидови, а црквата е изградена во македонски стил.",
    descriptionEn:
      "St. Panteleimon is a monastery church in the village of Gorno Nerezi on Vodno mountain, eight kilometres south-west of Skopje. High walls surround the monastery and the church is built in the Macedonian style.",
    sources: [
      "https://en.wikipedia.org/wiki/St._Panteleimon's_Church_(Nerezi)",
      "https://commons.wikimedia.org/wiki/File:Church_of_St._Panteleimon_(Nerezi).jpg",
    ],
  },

  /* ── Day 13 ────────────────────────────────────────────────────────── */
  {
    id: "vevchani",
    nameMk: "Вевчани",
    nameEn: "Vevčani",
    regionMk: "Струга, Вевчани",
    regionEn: "Struga, Vevčani",
    lat: 41.24027778,
    lng: 20.59305556,
    image: {
      url: "/challenges/vevchani.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Vevcani-panorama.jpg",
      alt: "Поглед кон Вевчани",
      author: "MacedonianBoy at English Wikipedia",
      license: "CC BY 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Vevcani-panorama.jpg",
    },
    descriptionMk:
      "Вевчани е село во Општина Струга, сместено во подножјето на планината Јабланица. Познато е по Вевчанските извори и по карневалот што се одржува секоја година на 13 и 14 јануари.",
    descriptionEn:
      "Vevčani is a village in Struga municipality at the foot of the Jablanica mountain. It is known for the Vevčani springs and for the carnival held every year on 13 and 14 January.",
    sources: [
      "https://en.wikipedia.org/wiki/Vev%C4%8Dani",
      "https://commons.wikimedia.org/wiki/File:Vevchani_Village_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg",
    ],
  },
  {
    id: "plaoshnik",
    nameMk: "Плаошник",
    nameEn: "Plaošnik",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 41.11273611,
    lng: 20.79124444,
    image: {
      url: "/challenges/plaoshnik.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/Sv._Kliment_i_Pantelejmon_na_Plao%C5%A1nik_%2810%29.JPG",
      alt: "Црквата Св. Климент и Пантелејмон на Плаошник",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sv._Kliment_i_Pantelejmon_na_Plao%C5%A1nik_(10).JPG",
    },
    descriptionMk:
      "Плаошник е месност на јужната страна од ридот на стариот град Охрид, на околу 250 метри јужно од Самоиловата тврдина. На неа се наоѓа црквата Св. Климент и Пантелејмон.",
    descriptionEn:
      "Plaošnik is a site on the south side of the old town hill of Ohrid, about 250 metres south of Samuil's Fortress. The church of St. Clement and Panteleimon stands there.",
    sources: [
      "https://mk.wikipedia.org/wiki/Плаошник",
      "https://commons.wikimedia.org/wiki/File:Sv._Kliment_i_Pantelejmon_Plao%C5%A1nik_01.JPG",
    ],
  },
  {
    id: "saat-kula-prilep",
    nameMk: "Саат Кула — Прилеп",
    nameEn: "Clock Tower (Prilep)",
    regionMk: "Прилеп",
    regionEn: "Prilep",
    lat: 41.345875,
    lng: 21.55502778,
    image: {
      url: "/challenges/saat-kula-prilep.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg/1920px-Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg",
      alt: "Саат Кулата во Прилеп",
      author: "Делфина",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg",
    },
    descriptionMk:
      "Саат Кулата во Прилеп е споменик на културата. Градена е во 1825/26 година од Саид-ага, а висока е околу 40 метри (55 м со столбовите и конусот).",
    descriptionEn:
      "The Clock Tower of Prilep is a monument of culture. Said Aga built it in 1825/26 and it is about 40 metres tall, or 55 metres with the pillars and cone.",
    sources: [
      "https://mk.wikipedia.org/wiki/Саат_Кула_(Прилеп)",
      "https://commons.wikimedia.org/wiki/File:Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg",
    ],
  },

  /* ── Day 14 ────────────────────────────────────────────────────────── */
  {
    id: "golem-grad",
    nameMk: "Голем Град",
    nameEn: "Golem Grad",
    regionMk: "Преспа",
    regionEn: "Prespa",
    lat: 40.908889,
    lng: 20.966389,
    image: {
      url: "/challenges/golem-grad.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Golem_Grad_2.jpg/1920px-Golem_Grad_2.jpg",
      alt: "Островот Голем Град на Преспанското Езеро",
      author: "Финч",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Golem_Grad_2.jpg",
    },
    descriptionMk:
      "Голем Град е остров на Преспанското Езеро, недалеку од островот Мал Град. Познат е и како Змијски остров и е достапен само со брод.",
    descriptionEn:
      "Golem Grad is an island in Lake Prespa, not far from the small island of Mal Grad. It is also called Snake Island and can be reached only by boat.",
    sources: [
      "https://mk.wikipedia.org/wiki/Голем_Град",
      "https://commons.wikimedia.org/wiki/File:Golem_Grad_2.jpg",
    ],
  },
  {
    id: "np-galicica",
    nameMk: "Национален парк Галичица",
    nameEn: "Galičica National Park",
    regionMk: "Охрид и Преспа",
    regionEn: "Ohrid and Prespa",
    lat: 40.9,
    lng: 20.8,
    image: {
      url: "/challenges/np-galicica.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Ohrid_from_Galicica_National_Park_01.jpg/1920px-Ohrid_from_Galicica_National_Park_01.jpg",
      alt: "Поглед кон Охрид од НП Галичица",
      author: "Explorer1940",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ohrid_from_Galicica_National_Park_01.jpg",
    },
    descriptionMk:
      "Националниот парк Галичица е прогласен во 1958 година и опфаќа делови од масивот Галичица, со крајбрежјата на Охридското и Преспанското Езеро.",
    descriptionEn:
      "Galičica National Park was declared in 1958 and covers parts of the Galičica range, with the shores of Lake Ohrid and Lake Prespa.",
    sources: [
      "https://mk.wikipedia.org/wiki/Национален_парк_Галичица",
      "https://commons.wikimedia.org/wiki/File:Ohrid_from_Galicica_National_Park_01.jpg",
    ],
  },
  {
    id: "tikveshko-ezero",
    nameMk: "Тиквешко Езеро",
    nameEn: "Tikveš Lake",
    regionMk: "Кавадарци",
    regionEn: "Kavadarci",
    lat: 41.35,
    lng: 21.97,
    image: {
      url: "/challenges/tikveshko-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c5/%D0%A2%D0%B8%D0%BA%D0%B2%D0%B5%D1%88%D0%BA%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE_%D0%BE%D0%B4_%D0%9E%D1%80%D0%BB%D0%BE%D0%B2_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD.jpg",
      alt: "Тиквешкото Езеро на Црна Река",
      author: "IMarkovacev",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B8%D0%BA%D0%B2%D0%B5%D1%88%D0%BA%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE_%D0%BE%D0%B4_%D0%9E%D1%80%D0%BB%D0%BE%D0%B2_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD.jpg",
    },
    descriptionMk:
      "Тиквешкото Езеро е вештачко езеро на Црна Река, на 12 километри југозападно од Кавадарци. Настанато е во 1968 година со брана висока 104 метри.",
    descriptionEn:
      "Tikveš Lake is an artificial lake on the Crna River, 12 kilometres south-west of Kavadarci. A 104-metre dam created it in 1968.",
    sources: [
      "https://mk.wikipedia.org/wiki/Тиквешко_Езеро",
      "https://commons.wikimedia.org/wiki/File:Tikvesh_lake_2.jpg",
    ],
  },

  /* ── Day 15 ────────────────────────────────────────────────────────── */
  {
    id: "stara-skopska-charshija",
    nameMk: "Старата скопска чаршија",
    nameEn: "Old Town (Skopje Bazaar)",
    regionMk: "Скопје",
    regionEn: "Skopje",
    lat: 42.000756,
    lng: 21.436955,
    image: {
      url: "/challenges/stara-skopska-charshija.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Skopje_OldBazaar.jpg/1920px-Skopje_OldBazaar.jpg",
      alt: "Старата скопска чаршија",
      author: "Nikkyb",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Skopje_OldBazaar.jpg",
    },
    descriptionMk:
      "Старата скопска чаршија е трговски и културно-историски дел во Скопје. Се протега од Камениот мост до Бит-пазар и од Кале до реката Серава.",
    descriptionEn:
      "The Old Bazaar of Skopje is the trading and cultural-historical quarter of the city. It runs from the Stone Bridge to the Bit Pazar and from Kale to the Serava river.",
    sources: [
      "https://mk.wikipedia.org/wiki/Стара_скопска_чаршија",
      "https://commons.wikimedia.org/wiki/File:Skopje_OldBazaar.jpg",
    ],
  },
  {
    id: "debarsko-ezero",
    nameMk: "Дебарско Езеро",
    nameEn: "Debar Lake",
    regionMk: "Дебар",
    regionEn: "Debar",
    lat: 41.521,
    lng: 20.525,
    image: {
      url: "/challenges/debarsko-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Debar_Lake_1.jpg/1920px-Debar_Lake_1.jpg",
      alt: "Дебарското Езеро меѓу планини",
      author: "Mujo.babatov",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Debar_Lake_1.jpg",
    },
    descriptionMk:
      "Дебарското Езеро е големо вештачко езеро на Црн Дрим, кај градот Дебар, во западниот дел на земјата.",
    descriptionEn:
      "Debar Lake is a large artificial lake on the Crn Drim, by the town of Debar in the west of the country.",
    sources: [
      "https://mk.wikipedia.org/wiki/Дебарско_Езеро",
      "https://commons.wikimedia.org/wiki/File:Debar_Lake_1.jpg",
    ],
  },
  {
    id: "dojransko-ezero",
    nameMk: "Дојранско Езеро",
    nameEn: "Dojran Lake",
    regionMk: "Дојран",
    regionEn: "Dojran",
    lat: 41.21,
    lng: 22.74,
    image: {
      url: "/challenges/dojransko-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dojran_Lake_14.jpg/1920px-Dojran_Lake_14.jpg",
      alt: "Дојранското Езеро",
      author: "Ksenija Putilin",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Dojran_Lake_14.jpg",
    },
    descriptionMk:
      "Дојранското Езеро е мало природно езеро на југоисточниот дел од земјата, на границата со Грција, кај градот Дојран.",
    descriptionEn:
      "Dojran Lake is a small natural lake in the south-east of the country, on the border with Greece, by the town of Dojran.",
    sources: [
      "https://mk.wikipedia.org/wiki/Дојранско_Езеро",
      "https://commons.wikimedia.org/wiki/File:Dojran_Lake_14.jpg",
    ],
  },

  /* ── Day 16 ────────────────────────────────────────────────────────── */
  {
    id: "anticki-teatar-ohrid",
    nameMk: "Антички театар — Охрид",
    nameEn: "Ancient Theatre of Ohrid",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 41.114711,
    lng: 20.793894,
    image: {
      url: "/challenges/anticki-teatar-ohrid.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/62/Ancient_Macedonian_Theatre_of_Ohrid_1.jpg",
      alt: "Античкиот театар во Охрид",
      author: "kallerna",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ancient_Macedonian_Theatre_of_Ohrid_1.jpg",
    },
    descriptionMk:
      "Античкиот театар во Охрид е хеленистички амфитеатар изграден околу 200 година пред н.е., вкопан во ридот под Самоиловата тврдина. Откриен и реставриран во XX век, денес се користи за концерти и фестивали како Охридско лето.",
    descriptionEn:
      "The Ancient Theatre of Ohrid is a Hellenistic amphitheatre built around 200 BC and cut into the hill below Samuil's Fortress. It was found and restored in the 20th century and now hosts concerts and festivals such as Ohrid Summer.",
    sources: [
      "https://en.wikipedia.org/wiki/Ancient_Theatre_of_Ohrid",
      "https://commons.wikimedia.org/wiki/File:Ancient_Macedonian_Theatre_of_Ohrid_1.jpg",
    ],
  },
  {
    id: "sarena-dzamija-tetovo",
    nameMk: "Шарена џамија — Тетово",
    nameEn: "Šarena (Painted) Mosque, Tetovo",
    regionMk: "Тетово",
    regionEn: "Tetovo",
    lat: 42.00583333,
    lng: 20.96666667,
    image: {
      url: "/challenges/sarena-dzamija-tetovo.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Alaca_Cami%2C_exterior_view%2C_July_2025-2.jpg",
      alt: "Шарената џамија во Тетово",
      author: "Sezenkerem",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Alaca_Cami%2C_exterior_view%2C_July_2025-2.jpg",
    },
    descriptionMk:
      "Шарената (Алаџа) џамија во Тетово е изградена во 1438 година, а обновена во 1833 година од Абдурахман-паша. Позната е по шарениот украс на фасадата и внатрешноста, изведен со природни бои.",
    descriptionEn:
      "The Painted (Alaca) Mosque in Tetovo was built in 1438 and renewed in 1833 by Abdurahman Pasha. It is known for the colourful decoration of its facade and interior, painted with natural colours.",
    sources: [
      "https://en.wikipedia.org/wiki/Šarena_Mosque",
      "https://commons.wikimedia.org/wiki/File:Alaca_Cami%2C_exterior_view%2C_July_2025-2.jpg",
    ],
  },
  {
    id: "kuklica",
    nameMk: "Камени Кукли (Куклица)",
    nameEn: "Kuklica Stone Dolls",
    regionMk: "Кратово",
    regionEn: "Kratovo",
    lat: 42.1052,
    lng: 22.0551,
    image: {
      url: "/challenges/kuklica.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/1/17/Stone_dolls_%28Kuklica%2C_Kratovo%29_12.jpg",
      alt: "Камените кукли кај Куклица",
      author: "Geograf208",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Stone_dolls_(Kuklica%2C_Kratovo)_12.jpg",
    },
    descriptionMk:
      "Камените кукли кај Куклица се природни карпести столбови настанати со ерозија на вулкански туф. Според месната легенда тие се скаменета свадба, а локалитетот е меѓу најпознатите природни знаменитости во Кратовско.",
    descriptionEn:
      "The stone dolls of Kuklica are natural rock pillars formed by erosion of volcanic tuff. Local legend calls them a petrified wedding, and the site is one of the best-known natural sights near Kratovo.",
    sources: [
      "https://mk.wikipedia.org/wiki/Камени_Кукли",
      "https://commons.wikimedia.org/wiki/File:Stone_dolls_(Kuklica%2C_Kratovo)_12.jpg",
    ],
  },

  /* ── Day 17 ────────────────────────────────────────────────────────── */
  {
    id: "sv-sofija-ohrid",
    nameMk: "Црква „Св. Софија“ — Охрид",
    nameEn: "Church of Saint Sophia, Ohrid",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 41.11208889,
    lng: 20.79411389,
    image: {
      url: "/challenges/sv-sofija-ohrid.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Ohrid%2C_Church_of_Saint_Sophia_101_8204.jpg",
      alt: "Црквата Св. Софија во Охрид",
      author: "Alex Iva",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ohrid%2C_Church_of_Saint_Sophia_101_8204.jpg",
    },
    descriptionMk:
      "Црквата „Св. Софија“ во Охрид е изградена во XI век како катедрала, а подоцна била претворена во џамија во време на османлиското владеење. Позната е по средновековните фрески и по архитектурата со три кораби.",
    descriptionEn:
      "The Church of Saint Sophia in Ohrid was built in the 11th century as a cathedral and was later turned into a mosque during Ottoman rule. It is known for its medieval frescoes and its three-aisle architecture.",
    sources: [
      "https://en.wikipedia.org/wiki/Church_of_Saint_Sophia,_Ohrid",
      "https://commons.wikimedia.org/wiki/File:Ohrid%2C_Church_of_Saint_Sophia_101_8204.jpg",
    ],
  },
  {
    id: "smolarski-vodopad",
    nameMk: "Смоларски водопад",
    nameEn: "Smolare Waterfall",
    regionMk: "Струмица, Беласица",
    regionEn: "Strumica, Belasica",
    lat: 41.36527778,
    lng: 22.89916667,
    image: {
      url: "/challenges/smolarski-vodopad.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Smolarski_vodopad_18.JPG",
      alt: "Смоларскиот водопад на Беласица",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Smolarski_vodopad_18.JPG",
    },
    descriptionMk:
      "Смоларскиот водопад се наоѓа на планината Беласица, кај селото Смолари во Струмичко. Висок е околу 39 метри и е еден од највпечатливите природни водопади во земјата.",
    descriptionEn:
      "Smolare Waterfall lies on the Belasica mountain near the village of Smolari in the Strumica area. It is about 39 metres high and is one of the most striking waterfalls in the country.",
    sources: [
      "https://en.wikipedia.org/wiki/Smolare_Falls",
      "https://commons.wikimedia.org/wiki/File:Smolarski_vodopad_18.JPG",
    ],
  },
  {
    id: "manastir-treskavec",
    nameMk: "Манастир Трескавец",
    nameEn: "Treskavec Monastery",
    regionMk: "Прилеп",
    regionEn: "Prilep",
    lat: 41.40401667,
    lng: 21.53826111,
    image: {
      url: "/challenges/manastir-treskavec.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/35/Treskavec_Monastery_02.jpg",
      alt: "Манастирот Трескавец над Прилеп",
      author: "Geoff Wong",
      license: "CC BY 2.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Treskavec_Monastery_02.jpg",
    },
    descriptionMk:
      "Манастирот Трескавец лежи високо на падините на планината Златоврв над Прилеп. Основан е во средниот век, а неговата главна црква е посветена на Успението на Пресвета Богородица и е позната по средновековните фрески.",
    descriptionEn:
      "Treskavec Monastery lies high on the slopes of the Zlatovrv mountain above Prilep. It was founded in the Middle Ages, and its main church is dedicated to the Dormition of the Mother of God and is known for its medieval frescoes.",
    sources: [
      "https://en.wikipedia.org/wiki/Treskavec_Monastery",
      "https://commons.wikimedia.org/wiki/File:Treskavec_Monastery_02.jpg",
    ],
  },

  /* ── Day 18 ────────────────────────────────────────────────────────── */
  {
    id: "carevi-kuli-strumica",
    nameMk: "Цареви кули — Струмица",
    nameEn: "Tsar's Towers (Strumica Fortress)",
    regionMk: "Струмица",
    regionEn: "Strumica",
    lat: 41.4323,
    lng: 22.6298,
    image: {
      url: "/challenges/carevi-kuli-strumica.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Czar%27s_Tower_in_Strumica%2C_Macedonia.JPG",
      alt: "Царевите кули над Струмица",
      author: "Тиверополник",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Czar%27s_Tower_in_Strumica%2C_Macedonia.JPG",
    },
    descriptionMk:
      "Царевите кули се остатоци од средновековната тврдина на ридот над Струмица. Локалитетот содржи слоеви од доцноантичко време и средниот век, а името се поврзува со царот Самуил.",
    descriptionEn:
      "Tsar's Towers are the remains of the medieval fortress on the hill above Strumica. The site has layers from late antiquity and the Middle Ages, and its name is linked to Tsar Samuil.",
    sources: [
      "https://en.wikipedia.org/wiki/Strumica_Fortress",
      "https://commons.wikimedia.org/wiki/File:Czar%27s_Tower_in_Strumica%2C_Macedonia.JPG",
    ],
  },
  {
    id: "berovsko-ezero",
    nameMk: "Беровско Езеро",
    nameEn: "Berovo Lake",
    regionMk: "Берово",
    regionEn: "Berovo",
    lat: 41.669,
    lng: 22.906,
    image: {
      url: "/challenges/berovsko-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Berovo_Lake.jpg",
      alt: "Беровското Езеро",
      author: "Krste Vertigo",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Berovo_Lake.jpg",
    },
    descriptionMk:
      "Беровското Езеро е вештачко акумулационо езеро на реката Брегалница над градот Берово. Опкружено со шума, тоа е популарно место за риболов и прошетки.",
    descriptionEn:
      "Berovo Lake is an artificial reservoir on the Bregalnica river above the town of Berovo. Surrounded by forest, it is a popular place for fishing and walks.",
    sources: [
      "https://mk.wikipedia.org/wiki/Беровско_Езеро",
      "https://commons.wikimedia.org/wiki/File:Berovo_Lake.jpg",
    ],
  },
  {
    id: "joakim-osogovski",
    nameMk: "Манастир „Св. Јоаким Осоговски“",
    nameEn: "Joakim Osogovski Monastery",
    regionMk: "Крива Паланка",
    regionEn: "Kriva Palanka",
    lat: 42.20861111,
    lng: 22.36222222,
    image: {
      url: "/challenges/joakim-osogovski.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Monastery_of_St._Joakim_Osogovski_08.jpg",
      alt: "Осоговскиот манастир Св. Јоаким",
      author: "Explorer1940",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Monastery_of_St._Joakim_Osogovski_08.jpg",
    },
    descriptionMk:
      "Осоговскиот манастир „Св. Јоаким Осоговски“ е сместен на планината Осогово над Крива Паланка. Основан е во средниот век и е познат по средновековната црква и по мирната планинска околина.",
    descriptionEn:
      "Joakim Osogovski Monastery sits on the Osogovo mountain above Kriva Palanka. It was founded in the Middle Ages and is known for its medieval church and quiet mountain setting.",
    sources: [
      "https://mk.wikipedia.org/wiki/Осоговски_манастир",
      "https://commons.wikimedia.org/wiki/File:Monastery_of_St._Joakim_Osogovski_08.jpg",
    ],
  },

  /* ── Day 19 ────────────────────────────────────────────────────────── */
  {
    id: "plostad-makedonija-skopje",
    nameMk: "Плоштад Македонија — Скопје",
    nameEn: "Macedonia Square, Skopje",
    regionMk: "Скопје",
    regionEn: "Skopje",
    lat: 41.996123,
    lng: 21.431698,
    image: {
      url: "/challenges/plostad-makedonija-skopje.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/67/Plaza_de_Macedonia%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_70.JPG",
      alt: "Плоштадот Македонија во Скопје",
      author: "Diego Delso",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Plaza_de_Macedonia%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_70.JPG",
    },
    descriptionMk:
      "Плоштадот Македонија е централниот плоштад на Скопје, на десниот брег на Вардар спроти Камениот мост. Познат е по големиот споменик „Воин на коњ“ и фонтаната во неговата основа.",
    descriptionEn:
      "Macedonia Square is the central square of Skopje, on the right bank of the Vardar opposite the Stone Bridge. It is known for the large Warrior on a Horse statue and the fountain at its base.",
    sources: [
      "https://en.wikipedia.org/wiki/Macedonia_Square,_Skopje",
      "https://commons.wikimedia.org/wiki/File:Plaza_de_Macedonia%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_70.JPG",
    ],
  },
  {
    id: "kolesinski-vodopad",
    nameMk: "Колешински водопад",
    nameEn: "Kolešino Waterfall",
    regionMk: "Струмица, Беласица",
    regionEn: "Strumica, Belasica",
    lat: 41.36861111,
    lng: 22.80694444,
    image: {
      url: "/challenges/kolesinski-vodopad.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/3/39/Kole%C5%A1ino_Waterfall_2018_%281%29.jpg",
      alt: "Колешинскиот водопад на Беласица",
      author: "Тиверополник",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Kole%C5%A1ino_Waterfall_2018_(1).jpg",
    },
    descriptionMk:
      "Колешинскиот водопад се наоѓа на планината Беласица, кај селото Колешино во Струмичко. Водата паѓа по карпести тераси во шумска околина и е омилена излетничка цел во југоисточниот дел на земјата.",
    descriptionEn:
      "Kolešino Waterfall lies on the Belasica mountain near the village of Kolešino in the Strumica area. The water falls over rock terraces in a wooded setting and it is a favourite outing in the south-east.",
    sources: [
      "https://mk.wikipedia.org/wiki/Колешински_Водопад",
      "https://commons.wikimedia.org/wiki/File:Kole%C5%A1ino_Waterfall_2018_(1).jpg",
    ],
  },
  {
    id: "manastir-zrze",
    nameMk: "Манастир Зрзе",
    nameEn: "Zrze Monastery",
    regionMk: "Прилеп",
    regionEn: "Prilep",
    lat: 41.52138889,
    lng: 21.34166667,
    image: {
      url: "/challenges/manastir-zrze.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/6/62/%D0%9C%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80_%D0%97%D1%80%D0%B7%D0%B5_-_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D1%81%D0%BA%D0%B8_%D0%BF%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4.JPG",
      alt: "Манастирот Зрзе кај Прилеп",
      author: "Андреја Котески",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80_%D0%97%D1%80%D0%B7%D0%B5_-_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D1%81%D0%BA%D0%B8_%D0%BF%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4.JPG",
    },
    descriptionMk:
      "Манастирот Зрзе е посветен на Преображението Христово и се наоѓа на карпеста висорамнина кај Прилеп. Познат е по средновековната црква со вредни фрески и по впечатливиот поглед кон Пелагонија.",
    descriptionEn:
      "Zrze Monastery is dedicated to the Transfiguration of Christ and stands on a rocky plateau near Prilep. It is known for its medieval church with valuable frescoes and for the fine view over Pelagonia.",
    sources: [
      "https://en.wikipedia.org/wiki/Zrze_Monastery",
      "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80_%D0%97%D1%80%D0%B7%D0%B5_-_%D0%BF%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D1%81%D0%BA%D0%B8_%D0%BF%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4.JPG",
    ],
  },

  /* ── Day 20 ────────────────────────────────────────────────────────── */
  {
    id: "saat-kula-bitola",
    nameMk: "Саат-кула — Битола",
    nameEn: "Clock Tower, Bitola",
    regionMk: "Битола",
    regionEn: "Bitola",
    lat: 41.03083333,
    lng: 21.33388889,
    image: {
      url: "/challenges/saat-kula-bitola.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2c/%D0%A1%D0%B0%D1%85%D0%B0%D1%82_%D0%BA%D1%83%D0%BB%D0%B0_%D0%B2%D0%BE_%D0%91%D0%B8%D1%82%D0%BE%D0%BB%D0%B0_%28Clock_tower%2C_Bitola%29.jpg",
      alt: "Саат-кулата во Битола",
      author: "Petar Milošević",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D1%85%D0%B0%D1%82_%D0%BA%D1%83%D0%BB%D0%B0_%D0%B2%D0%BE_%D0%91%D0%B8%D1%82%D0%BE%D0%BB%D0%B0_(Clock_tower%2C_Bitola).jpg",
    },
    descriptionMk:
      "Саат-кулата во Битола е изградена во XIX век и се издига над старата чаршија. Таа е еден од препознатливите симболи на градот и на културното наследство од османлискиот период.",
    descriptionEn:
      "The Clock Tower of Bitola was built in the 19th century and rises above the old bazaar. It is one of the best-known symbols of the town and of the heritage of the Ottoman period.",
    sources: [
      "https://en.wikipedia.org/wiki/Clock_Tower_(Bitola)",
      "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B0%D1%85%D0%B0%D1%82_%D0%BA%D1%83%D0%BB%D0%B0_%D0%B2%D0%BE_%D0%91%D0%B8%D1%82%D0%BE%D0%BB%D0%B0_(Clock_tower%2C_Bitola).jpg",
    ],
  },
  {
    id: "kozjak-ezero",
    nameMk: "Езеро Козјак",
    nameEn: "Lake Kozjak",
    regionMk: "Скопје, Козјак",
    regionEn: "Skopje, Kozjak",
    lat: 41.8116,
    lng: 21.1661,
    image: {
      url: "/challenges/kozjak-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/2/21/Kozjak_lake.jpg",
      alt: "Езерото Козјак на реката Треска",
      author: "Geograf208",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kozjak_lake.jpg",
    },
    descriptionMk:
      "Езерото Козјак е вештачко акумулационо езеро на реката Треска, во северозападниот дел на земјата. Сместено е длабоко меѓу ридови и е едно од најголемите вештачки езера во Македонија.",
    descriptionEn:
      "Lake Kozjak is an artificial reservoir on the Treska river in the north-west of the country. It lies deep among hills and is one of the largest artificial lakes in Macedonia.",
    sources: [
      "https://mk.wikipedia.org/wiki/Козјак_(езеро)",
      "https://commons.wikimedia.org/wiki/File:Kozjak_lake.jpg",
    ],
  },
  {
    id: "trpejca",
    nameMk: "Трпејца",
    nameEn: "Trpejca",
    regionMk: "Охрид",
    regionEn: "Ohrid",
    lat: 40.96,
    lng: 20.78361111,
    image: {
      url: "/challenges/trpejca.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d5/%D0%A2%D1%80%D0%BF%D0%B5%D1%98%D1%86%D0%B0_%D1%81%D0%BE_%D0%9E%D1%85%D1%80%D0%B8%D0%B4%D1%81%D0%BA%D0%BE%D1%82%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg",
      alt: "Селото Трпејца на Охридското Езеро",
      author: "Kiril Simeonovski",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%80%D0%BF%D0%B5%D1%98%D1%86%D0%B0_%D1%81%D0%BE_%D0%9E%D1%85%D1%80%D0%B8%D0%B4%D1%81%D0%BA%D0%BE%D1%82%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg",
    },
    descriptionMk:
      "Трпејца е мало рибарско село на источниот брег на Охридското Езеро, во подножјето на Галичица. Познато е по старите куќи, тесните улички и каменитата плажа веднаш до езерото.",
    descriptionEn:
      "Trpejca is a small fishing village on the east shore of Lake Ohrid, at the foot of Galičica. It is known for its old houses, narrow streets and pebble beach right by the lake.",
    sources: [
      "https://en.wikipedia.org/wiki/Trpejca",
      "https://commons.wikimedia.org/wiki/File:%D0%A2%D1%80%D0%BF%D0%B5%D1%98%D1%86%D0%B0_%D1%81%D0%BE_%D0%9E%D1%85%D1%80%D0%B8%D0%B4%D1%81%D0%BA%D0%BE%D1%82%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg",
    ],
  },

  /* ── Day 21 ────────────────────────────────────────────────────────── */
  {
    id: "prespansko-ezero",
    nameMk: "Преспанско Езеро",
    nameEn: "Lake Prespa",
    regionMk: "Преспа",
    regionEn: "Prespa",
    lat: 40.9,
    lng: 21.05,
    image: {
      url: "/challenges/prespansko-ezero.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Beautiful_Prespa_lake.JPG",
      alt: "Преспанското Езеро со островот Голем Град",
      author: "Dodi mk",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Beautiful_Prespa_lake.JPG",
    },
    descriptionMk:
      "Преспанското Езеро е големо тектонско езеро што го делат Македонија, Албанија и Грција. На македонскиот брег се наоѓа островот Голем Град, а езерото е опкружено со планините Галичица и Пелистер.",
    descriptionEn:
      "Lake Prespa is a large tectonic lake shared by Macedonia, Albania and Greece. The island of Golem Grad lies on the Macedonian shore, and the Galičica and Pelister mountains surround the lake.",
    sources: [
      "https://en.wikipedia.org/wiki/Lake_Prespa",
      "https://commons.wikimedia.org/wiki/File:Beautiful_Prespa_lake.JPG",
    ],
  },
  {
    id: "spomenik-sloboda-kocani",
    nameMk: "Споменик на слободата — Кочани",
    nameEn: "Freedom Monument, Kočani",
    regionMk: "Кочани",
    regionEn: "Kočani",
    lat: 41.91888889,
    lng: 22.40694444,
    image: {
      url: "/challenges/spomenik-sloboda-kocani.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Monument_to_Freedom_in_Kocani_05.JPG",
      alt: "Споменикот на слободата во Кочани",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Monument_to_Freedom_in_Kocani_05.JPG",
    },
    descriptionMk:
      "Споменикот на слободата во Кочани е подигнат во спомен на борците од овој крај. Сместен е во централното градско подрачје и е еден од препознатливите обележја на Кочани.",
    descriptionEn:
      "The Freedom Monument in Kočani was raised in memory of the fighters of this region. It stands in the town centre and is one of the best-known landmarks of Kočani.",
    sources: [
      "https://mk.wikipedia.org/wiki/Споменик_на_слободата_(Кочани)",
      "https://commons.wikimedia.org/wiki/File:Monument_to_Freedom_in_Kocani_05.JPG",
    ],
  },
  {
    id: "pelisterski-oci",
    nameMk: "Пелистерски Очи",
    nameEn: "Pelister Eyes",
    regionMk: "Битола, Пелистер",
    regionEn: "Bitola, Pelister",
    lat: 40.96777778,
    lng: 21.20472222,
    image: {
      url: "/challenges/pelisterski-oci.jpg",
      originalUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/%D0%93%D0%BE%D0%BB%D0%B5%D0%BC%D0%BE_%D0%9F%D0%B5%D0%BB%D0%B8%D1%81%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg",
      alt: "Големото Езеро на Пелистер",
      author: "Sentimentalna",
      license: "CC0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D0%BB%D0%B5%D0%BC%D0%BE_%D0%9F%D0%B5%D0%BB%D0%B8%D1%81%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg",
    },
    descriptionMk:
      "Пелистерските Очи се леднички езера на планината Баба, во Националниот парк Пелистер. Големото Езеро се наоѓа на околу 2.218 метри надморска височина и е позната планинарска цел.",
    descriptionEn:
      "The Pelister Eyes are glacial lakes on the Baba mountain in Pelister National Park. The Great Lake lies at about 2,218 metres and is a well-known hiking goal.",
    sources: [
      "https://mk.wikipedia.org/wiki/Пелистерски_Очи",
      "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D0%BB%D0%B5%D0%BC%D0%BE_%D0%9F%D0%B5%D0%BB%D0%B8%D1%81%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%BE_%D0%95%D0%B7%D0%B5%D1%80%D0%BE.jpg",
    ],
  },
];
