import type { Challenge } from "@/lib/types";

/**
 * First day of the daily challenge sequence (Europe/Skopje).
 * Day #1 = this date; the challenge list cycles from here.
 */
export const LAUNCH_DATE = "2026-12-01";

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
  /* ── Ден 1 ─────────────────────────────────────────────────────────── */
  {
    id: "kamen-most",
    nameMk: "Камен Мост",
    nameEn: "Stone Bridge (Skopje)",
    lat: 41.996992,
    lng: 21.433071,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Sundown_on_Kamen_Most_(Stone_Bridge)_-_Skopje_-_Macedonia.jpg/1920px-Sundown_on_Kamen_Most_(Stone_Bridge)_-_Skopje_-_Macedonia.jpg",
      alt: "Камен Мост во Скопје при зајдисонце",
      author: "Adam Jones, Ph.D.",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sundown_on_Kamen_Most_(Stone_Bridge)_-_Skopje_-_Macedonia.jpg",
    },
    hints: [
      "Пешачка премина над голема река во главен град на Балканот.",
      "Го поврзува најголемиот градски плоштад со стариот османлиски пазар.",
      "Камен мост од XV век со 12 лакови, прикажан на грбот и знамето на градот во кој стои.",
    ],
    description:
      "Камен Мост е мост од масивни камени блокови преку реката Вардар во Скопје, долг 214 метри и потпрен на 12 полукружни лакови. Сегашниот мост е изграден во периодот 1451–1469 година. Се смета за симбол на Скопје и го поврзува плоштадот Македонија со Старата чаршија.",
    sources: [
      "https://en.wikipedia.org/wiki/Stone_Bridge_(Skopje)",
      "https://commons.wikimedia.org/wiki/File:Sundown_on_Kamen_Most_(Stone_Bridge)_-_Skopje_-_Macedonia.jpg",
    ],
  },
  {
    id: "mavrovsko-ezero",
    nameMk: "Мавровско Езеро",
    nameEn: "Mavrovo Lake",
    lat: 41.7,
    lng: 20.76666667,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/LakeMavrovo.jpg/1920px-LakeMavrovo.jpg",
      alt: "Мавровското Езеро меѓу шумовити планини",
      author: "Ishai Bar (Headrock)",
      license: "Public domain",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:LakeMavrovo.jpg",
    },
    hints: [
      "Планинско вештачко езеро на над 1.000 метри надморска височина.",
      "Лете плажи, зиме скијање во околината; се наоѓа во северозападниот дел на земјата.",
      "Кај истоимениот град во национален парк; покрај патот за Галичник.",
    ],
    description:
      "Мавровското Езеро е вештачко езеро во северозападниот дел на земјата. Се наоѓа на 1.200 метри надморска височина, меѓу шумовити и високи планини, во рамките на националниот парк Маврово.",
    sources: [
      "https://mk.wikipedia.org/wiki/Мавровско_Езеро",
      "https://commons.wikimedia.org/wiki/File:LakeMavrovo.jpg",
    ],
  },
  {
    id: "dufski-vodopad",
    nameMk: "Дуфски водопад",
    nameEn: "Duf Waterfall",
    lat: 41.60330556,
    lng: 20.59483333,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG/1920px-Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG",
      alt: "Дуфскиот водопад кај Ростуше",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG",
    },
    hints: [
      "Природна атракција скриена во клисура во западниот дел на земјата.",
      "Висок е околу 23 метри; на реката што го носи името на селото покрај кое тече.",
      "Кај мијачкото село Ростуше, во општина Маврово и Ростуше.",
    ],
    description:
      "Дуфскиот водопад се наоѓа по течението на Ростушка Река, во близината на селото Ростуше. Висок е околу 23,5 метри и е една од најпознатите природни атракции во мијачкиот крај.",
    sources: [
      "https://mk.wikipedia.org/wiki/Дуфски_водопад",
      "https://commons.wikimedia.org/wiki/File:Duf_Waterfalls_in_Rostu%C5%A1e_12.JPG",
    ],
  },

  /* ── Ден 2 ─────────────────────────────────────────────────────────── */
  {
    id: "sirok-sokak",
    nameMk: "Широк Сокак",
    nameEn: "Širok Sokak",
    lat: 41.0289,
    lng: 21.335,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Bitola%2C_ulice_%C5%A0irok_Sokak.jpg/1920px-Bitola%2C_ulice_%C5%A0irok_Sokak.jpg",
      alt: "Пешачката улица Широк Сокак",
      author: "Aktron",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Bitola,_ulice_%C5%A0irok_Sokak.jpg",
    },
    hints: [
      "Оваа улица е срцето на вториот најголем град во земјата, сместен во подножјето на планината Баба.",
      "Градот е познат по Саат-кулата, старата чаршија и античката Хераклеја во близина.",
      "Локалните ја викаат „битолското корзо“ — главната улица за прошетка во градот на конзулите.",
    ],
    description:
      "Широк Сокак е најпознатата пешачка улица во центарот на Битола, исполнета со неокласични згради, дуќани и кафулиња. Се протега од плоштадот Магнолија до градскиот парк, а во 1905 година браќата Манаки тука го отвориле своето познато фотоателје.",
    sources: [
      "https://mk.wikipedia.org/wiki/Широк_Сокак",
      "https://commons.wikimedia.org/wiki/Category:Širok_Sokak",
    ],
  },
  {
    id: "samoilova-tvrdina",
    nameMk: "Самоилова тврдина",
    nameEn: "Samuil's Fortress",
    lat: 41.115,
    lng: 20.791,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Samuil's_Fortress_and_Ohrid_Lake.JPG/1920px-Samuil's_Fortress_and_Ohrid_Lake.JPG",
      alt: "Самоиловата тврдина и Охридското Езеро",
      author: "Pudelek (Marcin Szala)",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Samuil's_Fortress_and_Ohrid_Lake.JPG",
    },
    hints: [
      "Тврдина што доминира над град на големо езеро.",
      "Постоечки утврдувања датираат уште од времето на Филип II Македонски; денес е симбол на градот.",
      "Наречена по средновековниот цар чијашто држава имаше центар овде; од ѕидините се гледа целото езеро.",
    ],
    description:
      "Самоиловата тврдина е средновековна тврдина во градот Охрид, првично изградена во времето на кралот Филип II Македонски, а подоцна наречена по царот Самоил. Таа е најпрепознатливото обележје на градот.",
    sources: [
      "https://mk.wikipedia.org/wiki/Самоилова_тврдина",
      "https://commons.wikimedia.org/wiki/File:Samuil's_Fortress_and_Ohrid_Lake.JPG",
    ],
  },
  {
    id: "tresonce",
    nameMk: "Тресонче",
    nameEn: "Tresonče",
    lat: 41.56083333,
    lng: 20.72305556,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg/1920px-%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg",
      alt: "Селото Тресонче со мијачка архитектура",
      author: "Petrovskyz",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg",
    },
    hints: [
      "Мало планинско село со камени куќи во длабока речна долина, во западниот дел.",
      "Лежи на реката што го носи неговото име, во областа Мала Река.",
      "На Тресонечка Река — меѓу Галичник и дебарскиот крај, во Општина Маврово и Ростуше.",
    ],
    description:
      "Тресонче е село во Општина Маврово и Ростуше, во областа Мала Река. Селото се наоѓа на Тресонечка Река, која извира во близина на селото, и е познато по зачуваната мијачка архитектура.",
    sources: [
      "https://mk.wikipedia.org/wiki/Тресонче",
      "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BE_%D0%A2%D1%80%D0%B5%D1%81%D0%BE%D0%BD%D1%87%D0%B5_(2).jpg",
    ],
  },

  /* ── Ден 3 ─────────────────────────────────────────────────────────── */
  {
    id: "skopsko-kale",
    nameMk: "Скопско Кале",
    nameEn: "Skopje Fortress (Kale)",
    lat: 42.0,
    lng: 21.4344,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Kale%2C_Skopje.JPG/1920px-Kale%2C_Skopje.JPG",
      alt: "Скопско Кале — тврдина на рид над Вардар",
      author: "Veraumka",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kale,_Skopje.JPG",
    },
    hints: [
      "Стои на возвишение над најголемата река во земјата, во нејзиниот главен град.",
      "Од него се простира поглед кон старата чаршија и кон мостот што е симбол на градот.",
      "Утврдување чија историја датира од VI век — името кај месните жители значи само „тврдина“.",
    ],
    description:
      "Скопско Кале е тврдина на рид над реката Вардар во централното градско подрачје на Скопје. Првите утврдувања датираат од VI век, а тврдината била доизградувана во X и XI век. Прикажана е на грбот на градот Скопје.",
    sources: [
      "https://en.wikipedia.org/wiki/Skopje_Fortress",
      "https://commons.wikimedia.org/wiki/File:Kale,_Skopje.JPG",
    ],
  },
  {
    id: "stobi",
    nameMk: "Стоби",
    nameEn: "Stobi",
    lat: 41.55222222,
    lng: 21.97555556,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Stobi.jpg/1920px-Stobi.jpg",
      alt: "Античкиот град Стоби",
      author: "Vaurien",
      license: "CC BY-SA 3.0 de",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Stobi.jpg",
    },
    hints: [
      "Антички град со мозаици, портики и театар, кај најголемата река во земјата.",
      "Се наоѓа на устието на Црна Река во Вардар, во централниот дел на земјата.",
      "Бил главен град на римската провинција Македонија; кај селото Градско.",
    ],
    description:
      "Стоби е древен град чиј урбан дел се наоѓа на три тераси што се спуштаат кон Црна Река, на устието меѓу Црна Река и Вардар. Археолошкото наоѓалиште е едно од најзначајните во земјата.",
    sources: [
      "https://mk.wikipedia.org/wiki/Стоби",
      "https://commons.wikimedia.org/wiki/File:Stobi.jpg",
    ],
  },
  {
    id: "pesna",
    nameMk: "Пешна",
    nameEn: "Pešna Cave",
    lat: 41.54388889,
    lng: 21.24972222,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Pe%C5%A1na_13.JPG/1920px-Pe%C5%A1na_13.JPG",
      alt: "Влезот на пештерата Пешна",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Pe%C5%A1na_13.JPG",
    },
    hints: [
      "Монументална пештера во централно-западниот дел на земјата.",
      "Прогласена е за споменик на културата; наоѓа се во областа Порече.",
      "Во Порече; до неа се стигнува од градот Македонски Брод.",
    ],
    description:
      "Пешна е пештера во Порече, прогласена за споменик на културата. Со својот монументален влез таа е една од највпечатливите пештери во земјата.",
    sources: [
      "https://mk.wikipedia.org/wiki/Пешна_(пештера)",
      "https://commons.wikimedia.org/wiki/File:Pe%C5%A1na_13.JPG",
    ],
  },

  /* ── Ден 4 ─────────────────────────────────────────────────────────── */
  {
    id: "sv-jovan-kaneo",
    nameMk: "Црква „Св. Јован Канео“",
    nameEn: "St. John Kaneo Church",
    lat: 41.110833,
    lng: 20.788611,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Ohrid%2C_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg/1920px-Ohrid%2C_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg",
      alt: "Црквата Св. Јован Канео на карпа над Охридското Езеро",
      author: "Sharon Hahn Darlin",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ohrid,_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg",
    },
    hints: [
      "Мала камена црква што стои сама на карпа крај големо езеро.",
      "Се наоѓа во најпознатиот туристички град на езеро во југозападниот дел на земјата.",
      "Нејзиниот силует над водата е симбол на Охрид; црквата гледа кон плажа со исто име.",
    ],
    description:
      "Црквата „Св. Јован Канео“ е мала средновековна православна црква од XIII век, посветена на Свети Јован Богослов. Таа стои на карпа над плажата Канео и Охридското Езеро. Едно од најфотографираните места во земјата.",
    sources: [
      "https://ru.wikipedia.org/wiki/Церковь_Святого_Иоанна_Канео",
      "https://commons.wikimedia.org/wiki/File:Ohrid,_North_Macedonia_Church_September_2022_-_Saint_John_the_Theologian.jpg",
    ],
  },
  {
    id: "herakleja-linkestis",
    nameMk: "Хераклеја Линкестис",
    nameEn: "Heraclea Lyncestis",
    lat: 41.01108333,
    lng: 21.3425,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg/1920px-2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg",
      alt: "Античката Хераклеја Линкестис",
      author: "Marcin Konsek",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg",
    },
    hints: [
      "Антички археолошки локалитет со театар и мозаици, во јужниот дел на земјата.",
      "Основан е од Филип II Македонски; лежи веднаш до вториот најголем град.",
      "Градот на конзулите — локалитетот е на самата работ на Битола.",
    ],
    description:
      "Хераклеја Линкестис е градска населба од старомакедонско време до средниот век. Основана е кон средината на IV век пред н.е. од кралот Филип II Македонски како важен стратегиски пункт. Остатоците се веднаш до Битола.",
    sources: [
      "https://mk.wikipedia.org/wiki/Хераклеја_Линкестис",
      "https://commons.wikimedia.org/wiki/File:2011_Bitola%2C_Heraclea_Lyncestis_(07).jpg",
    ],
  },
  {
    id: "kalishta",
    nameMk: "Калишта",
    nameEn: "Kališta",
    lat: 41.15333333,
    lng: 20.64916667,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Kalishta-monastery-complex.jpg/960px-Kalishta-monastery-complex.jpg",
      alt: "Манастирскиот комплекс кај Калишта",
      author: "anicapetkoska",
      license: "CC BY-SA 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Kalishta-monastery-complex.jpg",
    },
    hints: [
      "Село со манастир на брегот на големо езеро, во југозападниот дел.",
      "Се наоѓа во областа Дримкол, долж езерскиот пат од Струга кон манастирот Св. Наум.",
      "На северозападниот брег, веднаш до манастирот Св. Богородица, по езерскиот пат од Струга.",
    ],
    description:
      "Калишта е село во областа Дримкол, во Општина Струга, сместено на северозападниот брег на Охридското Езеро. Познато е по манастирот Св. Богородица, сместен веднаш до езерото.",
    sources: [
      "https://mk.wikipedia.org/wiki/Калишта",
      "https://commons.wikimedia.org/wiki/File:Kalishta-monastery-complex.jpg",
    ],
  },

  /* ── Ден 5 ─────────────────────────────────────────────────────────── */
  {
    id: "mileniumski-krst",
    nameMk: "Милениумски Крст",
    nameEn: "Millennium Cross (Vodno)",
    lat: 41.965098,
    lng: 21.394549,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Cruz_Milenaria%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_01.JPG/1920px-Cruz_Milenaria%2C_Skopie%2C_Macedonia%2C_2014-04-17%2C_DD_01.JPG",
      alt: "Милениумскиот Крст на врвот на Водно",
      author: "Diego Delso",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Cruz_Milenaria,_Skopie,_Macedonia,_2014-04-17,_DD_01.JPG",
    },
    hints: [
      "Огромен споменик на врв над главен град, видлив од многу далечина.",
      "Подигнат е во раните години на XXI век по повод голема годишнина за христијанството.",
      "Висок 66 метри; до него се стигнува и со жичара од градот.",
    ],
    description:
      "Милениумскиот Крст е висок 66 метри и стои на врвот на планината Водно, над главниот град. Изграден е во 2002 година како споменик на 2.000 години христијанство на овие простори и е еден од највисоките крстови во светот.",
    sources: [
      "https://en.wikipedia.org/wiki/Millennium_Cross",
      "https://commons.wikimedia.org/wiki/File:Cruz_Milenaria,_Skopie,_Macedonia,_2014-04-17,_DD_01.JPG",
    ],
  },
  {
    id: "arabati-baba-teke",
    nameMk: "Арабат Баба Теќе",
    nameEn: "Arabati Baba Teḱe",
    lat: 42.004109,
    lng: 20.957567,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Arabati_Baba_Tekke.jpg/1920px-Arabati_Baba_Tekke.jpg",
      alt: "Арабат Баба Теќе во Тетово",
      author: "Vaurien",
      license: "CC BY-SA 3.0 de",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Arabati_Baba_Tekke.jpg",
    },
    hints: [
      "Голем дервишки комплекс во подножјето на позната планина во северозападниот дел.",
      "Изграден во втората половина на XVIII век од Реџеп паша; најголем комплекс од ваков вид во земјата.",
      "На излезот од градот познат по шарената џамија, кон Гостивар.",
    ],
    description:
      "Арабат Баба (Серсем Али Баба) теќе е дервишко теќе на излезот од Тетово кон Гостивар, во подножјето на планината Шара. Изградено е во втората половина на XVIII век од Реџеп паша.",
    sources: [
      "https://mk.wikipedia.org/wiki/Арабати_Баба_Теќе",
      "https://commons.wikimedia.org/wiki/File:Arabati_Baba_Tekke.jpg",
    ],
  },
  {
    id: "lazaropole",
    nameMk: "Лазарополе",
    nameEn: "Lazaropole",
    lat: 41.53583333,
    lng: 20.69361111,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lazaropole%2C_august_2012_(55).JPG/1920px-Lazaropole%2C_august_2012_(55).JPG",
      alt: "Селото Лазарополе",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Lazaropole%2C_august_2012_(55).JPG",
    },
    hints: [
      "Мал планински град-село со мијачка архитектура, во западниот дел на земјата.",
      "Сместено на висорамнина на планината Бистра, во областа Мијачија.",
      "На висорамнина на Бистра; меѓу Галичник и мавровскиот крај.",
    ],
    description:
      "Лазарополе е село во Општина Маврово и Ростуше, сместено во областа Мијачија, на висорамнина на планината Бистра. Познато е по зачуваната мијачка архитектура.",
    sources: [
      "https://mk.wikipedia.org/wiki/Лазарополе",
      "https://commons.wikimedia.org/wiki/File:Lazaropole%2C_august_2012_(55).JPG",
    ],
  },

  /* ── Ден 6 ─────────────────────────────────────────────────────────── */
  {
    id: "kanjon-matka",
    nameMk: "Кањон Матка",
    nameEn: "Matka Canyon",
    lat: 41.94,
    lng: 21.3,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Kanjon_Matka.jpg/1920px-Kanjon_Matka.jpg",
      alt: "Кањонот Матка — стрмни карпи над мирна река",
      author: "Miljovska",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kanjon_Matka.jpg",
    },
    hints: [
      "Драматичен природен предел на само неколку километри од главниот град.",
      "Високите карпи се издигаат над мирна река по која пловат чамци за разгледување.",
      "Во овој кањон се наоѓаат пештерата Врело и манастирот Свети Андреа.",
    ],
    description:
      "Кањонот Матка се наоѓа западно од централното градско подрачје на Скопје и покрива околу 5.000 хектари. Низ него тече реката Треска, а во околината се наоѓаат средновековни манастири и пештери. Едно од најпопуларните места за излети во земјата.",
    sources: [
      "https://en.wikipedia.org/wiki/Matka_Canyon",
      "https://commons.wikimedia.org/wiki/File:Kanjon_Matka.jpg",
    ],
  },
  {
    id: "skopski-akvadukt",
    nameMk: "Скопски аквадукт",
    nameEn: "Skopje Aqueduct",
    lat: 42.02351667,
    lng: 21.41873333,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG/1920px-Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG",
      alt: "Скопскиот аквадукт кај Визбегово",
      author: "Pudelek",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG",
    },
    hints: [
      "Ретко зачувано градителско дело од стари времиња, во полето кај главниот град.",
      "Изграден од тули и камен со повеќе лакови; единствен зачуван во земјата.",
      "Кај селото Визбегово, северно од Скопје.",
    ],
    description:
      "Скопскиот аквадукт е аквадукт и археолошко наоѓалиште кое се наоѓа кај Визбегово, во непосредна близина на градот Скопје. Единствениот зачуван аквадукт во земјата.",
    sources: [
      "https://mk.wikipedia.org/wiki/Скопски_аквадукт",
      "https://commons.wikimedia.org/wiki/File:Skopje_(%D0%A1%D0%BA%D0%BE%D0%BF%D1%98%D0%B5%2C_Shkupi)_-_aqueduct.JPG",
    ],
  },
  {
    id: "galicnik",
    nameMk: "Галичник",
    nameEn: "Galičnik",
    lat: 41.59416667,
    lng: 20.65305556,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Galichnik-View-Northern-Slope.jpg/1920px-Galichnik-View-Northern-Slope.jpg",
      alt: "Поглед кон Галичник",
      author: "Мико",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Galichnik-View-Northern-Slope.jpg",
    },
    hints: [
      "Планинско село познато по архаичната архитектура и по големото свадбарско славење секое лето.",
      "Сместено е на падините на планината Бистра, во областа Мијачија.",
      "Високо над Мавровското Езеро, кај Лазарополе; најпознатото мијачко село, на патот кон врвот Солунска Глава.",
    ],
    description:
      "Галичник е село во Општина Маврово и Ростуше, во областа Долна Река. Сместено е на падините на планината Бистра, во центарот на областа Мијачија, и е туристичка знаменитост поради автентичната архитектура и Галичката свадба.",
    sources: [
      "https://mk.wikipedia.org/wiki/Галичник",
      "https://commons.wikimedia.org/wiki/File:Galichnik-View-Northern-Slope.jpg",
    ],
  },

  /* ── Ден 7 ─────────────────────────────────────────────────────────── */
  {
    id: "manastir-sv-naum",
    nameMk: "Манастир „Св. Наум“",
    nameEn: "Monastery of Saint Naum",
    lat: 40.91389,
    lng: 20.7405,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg/1920px-Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg",
      alt: "Манастирот Св. Наум на брегот на Охридското Езеро",
      author: "Güldem Üstün",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg",
    },
    hints: [
      "Манастирски комплекс крај големо езеро, речиси на самата граница со соседна земја.",
      "Се наоѓа на најјужниот крај на езерото, на околу 29 километри од Охрид.",
      "Основан е околу 905 година од светец — ученик на Кирил и Методиј — кој е погребан тука.",
    ],
    description:
      "Манастирот „Св. Наум“ е православен манастир на брегот на Охридското Езеро, на 29 километри јужно од Охрид. Основан е во 905 година од Свети Наум Охридски, кој е погребан во манастирската црква.",
    sources: [
      "https://en.wikipedia.org/wiki/Monastery_of_Saint_Naum",
      "https://commons.wikimedia.org/wiki/File:Macedonia_(Struga)_St.Naum_Monastery_(27327440830).jpg",
    ],
  },
  {
    id: "kratovo",
    nameMk: "Кратово",
    nameEn: "Kratovo",
    lat: 42.06666667,
    lng: 22.18333333,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG/1920px-%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG",
      alt: "Една од кулите во Кратово",
      author: "Cibrev",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG",
    },
    hints: [
      "Мал град изграден во кратер на изгаснат вулкан, во североисточниот дел.",
      "Познат по кулите, старите мостови и крашните извори.",
      "Градот на кулите — меѓу Куманово и Кочани.",
    ],
    description:
      "Кратово е град во Североисточна Македонија, сместен во грлото на изгаснат вулкан. Претставува еден од најстарите градови во земјата и на Балканот, познат по своите средновековни кули и мостови.",
    sources: [
      "https://mk.wikipedia.org/wiki/Кратово",
      "https://commons.wikimedia.org/wiki/File:%D0%95%D0%B4%D0%BD%D0%B0_%D0%BE%D0%B4_%D0%BA%D1%83%D0%BB%D0%B8%D1%82%D0%B5_%D0%B2%D0%BE_%D0%9A%D1%80%D0%B0%D1%82%D0%BE%D0%B2%D0%BE.JPG",
    ],
  },
  {
    id: "mechkin-kamen",
    nameMk: "Мечкин Камен",
    nameEn: "Mečkin Kamen",
    lat: 41.3375,
    lng: 21.258,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG/1920px-%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG",
      alt: "Споменикот Мечкин Камен кај Крушево",
      author: "BlazeMKD86",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG",
    },
    hints: [
      "Монументален споменик на рид над мал град во западниот дел на земјата.",
      "Посветен е на востаниците од големото востание од 1903 година; до него води пат од градот на Македониум.",
      "Се гледа од целиот град; до него води патека од центарот на градот на Македониум.",
    ],
    description:
      "Мечкин Камен е споменик во близина на градот Крушево. Претставува востаник со високо подигната карпа над главата и го прикажува последниот очајнички миг во борбата на востаниците од Одредот на Питу Гули.",
    sources: [
      "https://mk.wikipedia.org/wiki/Мечкин_Камен",
      "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B5%D1%87%D0%BA%D0%B8%D0%BD_%D0%9A%D0%B0%D0%BC%D0%B5%D0%BD_(%D1%81%D0%BF%D0%BE%D0%BC%D0%B5%D0%BD%D0%B8%D0%BA)%2C_%D0%9A%D1%80%D1%83%D1%88%D0%B5%D0%B2%D0%BE.JPG",
    ],
  },

  /* ── Ден 8 ─────────────────────────────────────────────────────────── */
  {
    id: "sv-bogorodica-perivlepta",
    nameMk: "Црква „Св. Богородица Перивлепта“",
    nameEn: "Church of the Theotokos Peribleptos",
    lat: 41.1125,
    lng: 20.791111,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg/1920px-Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg",
      alt: "Црквата Св. Богородица Перивлепта во Охрид",
      author: "Ancienzed",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg",
    },
    hints: [
      "Средновековна црква на рид над град на големо езеро.",
      "Се наоѓа во најпознатиот град на тоа езеро, на неколку минути од Самоиловата тврдина.",
      "Посветена е на Богородица; во Охрид, позната и како Св. Климент.",
    ],
    description:
      "Црквата „Св. Богородица Перивлепта“ е православна црква во Охрид, посветена на Богородица. Се наоѓа во источниот дел на градот, веднаш под Самоиловата тврдина, и е позната по вредните фрески од XIII век.",
    sources: [
      "https://en.wikipedia.org/wiki/Church_of_the_Theotokos_Peribleptos_(Ohrid)",
      "https://commons.wikimedia.org/wiki/File:Sveta-Bogorodica-Perivlepta-Ohrid-MK.jpg",
    ],
  },
  {
    id: "bigorski-manastir",
    nameMk: "Бигорски манастир",
    nameEn: "Bigorski Monastery",
    lat: 41.619459,
    lng: 20.608239,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Monastery_Sveti_Jovan_Bigorski_Church.JPG/1920px-Monastery_Sveti_Jovan_Bigorski_Church.JPG",
      alt: "Црквата на Бигорскиот манастир",
      author: "Mazbln",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Monastery_Sveti_Jovan_Bigorski_Church.JPG",
    },
    hints: [
      "Манастир во клисура на дива река, во западниот дел на земјата.",
      "Познат по својот монументален резбан иконостас; главната црква е посветена на Св. Јован Крстител.",
      "Се наоѓа по течението на Радика, кај селото Ростуше.",
    ],
    description:
      "Бигорскиот манастир е манастир посветен на Св. Јован Крстител, сместен по течението на реката Радика, кај Ростуше. Познат е по својот монументален резбан иконостас.",
    sources: [
      "https://mk.wikipedia.org/wiki/Бигорски_манастир",
      "https://commons.wikimedia.org/wiki/File:Monastery_Sveti_Jovan_Bigorski_Church.JPG",
    ],
  },
  {
    id: "sv-djorgi-staro-nagoricane",
    nameMk: "Црква „Св. Ѓорѓи“ — Старо Нагоричане",
    nameEn: "St. George's Church (Staro Nagoričane)",
    lat: 42.19827778,
    lng: 21.82816667,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg/1920px-The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg",
      alt: "Црквата Св. Ѓорѓи во Старо Нагоричане",
      author: "BrankaVV",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg",
    },
    hints: [
      "Средновековна црква во средиштето на село во североисточниот дел на земјата.",
      "Мала, но позната по средновековните фрески; во атарот на Куманово.",
      "Селото лежи во општината со мегалитската опсерваторија, кај Куманово.",
    ],
    description:
      "Црквата „Св. Ѓорѓи“ е средновековна црква во средиштето на селото Старо Нагоричане, во Кумановско.",
    sources: [
      "https://mk.wikipedia.org/wiki/Црква_„Св._Ѓорѓи“_-_Старо_Нагоричане",
      "https://commons.wikimedia.org/wiki/File:The_Church_of_Saint_George%2C_Staro_Nagoricane%2C_Macedonia.jpg",
    ],
  },

  /* ── Ден 9 ─────────────────────────────────────────────────────────── */
  {
    id: "markovi-kuli",
    nameMk: "Маркови Кули",
    nameEn: "Marko's Towers",
    lat: 41.33,
    lng: 21.54,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/%D0%9C%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B8_%D0%9A%D1%83%D0%BB%D0%B8.jpg/1920px-%D0%9C%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B8_%D0%9A%D1%83%D0%BB%D0%B8.jpg",
      alt: "Маркови Кули над Прилеп",
      author: "Ehrlichkong",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B8_%D0%9A%D1%83%D0%BB%D0%B8.jpg",
    },
    hints: [
      "Природно-утврден масив од карпи што се издигаат над голем град во Пелагонија.",
      "Наречени се по легендарниот средновековен крал; на нив стоеле стари кули.",
      "Се гледаат од градот на Саат-кулата; по нив води пат до стариот утврден град.",
    ],
    description:
      "Маркови Кули е природно-утврден предел кај Прилеп. Наречени се по кралот Марко, чиешто име е поврзано со стариот утврден град на карпите.",
    sources: [
      "https://mk.wikipedia.org/wiki/Маркови_Кули",
      "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B8_%D0%9A%D1%83%D0%BB%D0%B8.jpg",
    ],
  },
  {
    id: "crkva-sv-spas-skopje",
    nameMk: "Црква „Св. Спас“ — Скопје",
    nameEn: "Church of the Ascension of Christ (Skopje)",
    lat: 42.000833,
    lng: 21.435833,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Church_of_the_Ascension_of_Christ_Skopje_2.jpg/1920px-Church_of_the_Ascension_of_Christ_Skopje_2.jpg",
      alt: "Црквата Св. Спас во Скопје",
      author: "Radosław Botev",
      license: "CC0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Church_of_the_Ascension_of_Christ_Skopje_2.jpg",
    },
    hints: [
      "Скромна црква скриена во стариот дел на главниот град, источно од тврдината.",
      "Заштитен споменик на културата; во неа се служи само за големиот празник Спасовден.",
      "Во нејзиниот двор се наоѓа гробот на Гоце Делчев; веднаш до Кале.",
    ],
    description:
      "Црквата „Св. Спас“ е еден од најзначајните споменици на културата во Скопје, сместена источно од тврдината Кале. Заштитена е со закон, а богослужба се одржува само за Спасовден.",
    sources: [
      "https://mk.wikipedia.org/wiki/Црква_„Св._Спас“_-_Скопје",
      "https://commons.wikimedia.org/wiki/File:Church_of_the_Ascension_of_Christ_Skopje_2.jpg",
    ],
  },
  {
    id: "lesnovski-manastir",
    nameMk: "Лесновски манастир",
    nameEn: "Lesnovo Monastery",
    lat: 42.01333333,
    lng: 22.22833333,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg/1920px-%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg",
      alt: "Лесновскиот манастир",
      author: "Petrovskyz",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg",
    },
    hints: [
      "Манастир скриен во шумовита клисура во источниот дел на земјата.",
      "Главната црква е посветена на Светите архангели Михаил и Гаврил.",
      "Кај селото Лесново, во Пробиштипско.",
    ],
    description:
      "Лесновскиот манастир е манастир во селото Лесново, во Пробиштипско. Главната црква е посветена на Светите архангели Михаил и Гаврил.",
    sources: [
      "https://mk.wikipedia.org/wiki/Лесновски_манастир",
      "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%B3%D0%BB%D0%B5%D0%B4_%D0%BD%D0%B0_%D0%9B%D0%B5%D1%81%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%BE%D1%82_%D0%BC%D0%B0%D0%BD%D0%B0%D1%81%D1%82%D0%B8%D1%80.jpg",
    ],
  },

  /* ── Ден 10 ────────────────────────────────────────────────────────── */
  {
    id: "kokino",
    nameMk: "Кокино",
    nameEn: "Kokino",
    lat: 42.260278,
    lng: 22.023889,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Kokino_Observatory.jpg/1920px-Kokino_Observatory.jpg",
      alt: "Мегалитската опсерваторија Кокино",
      author: "Stojanov Ilija",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Kokino_Observatory.jpg",
    },
    hints: [
      "Древно мегалитско место на висок рид, во североисточниот дел на земјата.",
      "Се користел за набљудување на сонцето и месечината; стар околу 3.800 години.",
      "Мегалитската опсерваторија во општина Старо Нагоричане, кај Куманово; меѓу најстарите слични места во светот.",
    ],
    description:
      "Кокино е бронзено време археолошко наоѓалиште и древна опсерваторија во североисточниот дел на земјата, старо околу 3.800 години. Откриено е во 2001 година и е меѓу најстарите мегалитски опсерватории во светот.",
    sources: [
      "https://en.wikipedia.org/wiki/Kokino",
      "https://commons.wikimedia.org/wiki/File:Kokino_Observatory.jpg",
    ],
  },
  {
    id: "mustafa-pasina-dzamija",
    nameMk: "Мустафа-пашина џамија",
    nameEn: "Mustafa Pasha Mosque",
    lat: 42.00194444,
    lng: 21.43541667,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Mustafa-Pasha-Mosque-Skopje.jpg/1920px-Mustafa-Pasha-Mosque-Skopje.jpg",
      alt: "Мустафа-пашина џамија во Скопје",
      author: "Svilen Enev",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Mustafa-Pasha-Mosque-Skopje.jpg",
    },
    hints: [
      "Османлиско свето место од крајот на XV век, во главниот град.",
      "Изградена е во 1492 година од везирот Мустафа-паша; веднаш до Кале и црквата Св. Спас.",
      "Сместена е во стариот дел на главниот град, на возвишение веднаш до Кале.",
    ],
    description:
      "Мустафа-пашина џамија е џамија во Скопје, сместена меѓу Куршумли ан, црквата Св. Спас и Кале. Изградена е во 1492 година од везирот Мустафа-паша.",
    sources: [
      "https://mk.wikipedia.org/wiki/Мустафа-пашина_џамија",
      "https://commons.wikimedia.org/wiki/File:Mustafa-Pasha-Mosque-Skopje.jpg",
    ],
  },
  {
    id: "tetovsko-kale",
    nameMk: "Тетовско Кале",
    nameEn: "Tetovo Fortress",
    lat: 42.02555556,
    lng: 20.95583333,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG/1920px-%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG",
      alt: "Тетовското Кале на ридот Балтепе",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG",
    },
    hints: [
      "Остатоци од тврдина на рид над град во подножјето на Шара.",
      "Ридот се вика Балтепе; под него се наоѓа познатото дервишко теќе.",
      "Над градот на Арабат Баба — тврдината со поглед кон Шара.",
    ],
    description:
      "Тетовско Кале е тврдина на ридот Балтепе, веднаш над градот Тетово, 2 километри северозападно од центарот.",
    sources: [
      "https://mk.wikipedia.org/wiki/Тетовско_Кале",
      "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B5%D1%82%D0%BE%D0%B2%D1%81%D0%BA%D0%BE_%D0%9A%D0%B0%D0%BB%D0%B5_(53).JPG",
    ],
  },

  /* ── Ден 11 ────────────────────────────────────────────────────────── */
  {
    id: "makedonium",
    nameMk: "Македониум",
    nameEn: "Makedonium (Kruševo)",
    lat: 41.377363,
    lng: 21.244,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Makedonium_22.jpg/1920px-Makedonium_22.jpg",
      alt: "Споменикот Македониум во Крушево",
      author: "Krispy1289",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Makedonium_22.jpg",
    },
    hints: [
      "Кружен споменик со витка природна форма, на рид над мал планински град.",
      "Посветен е на Илинденското востание; стои над градот на Крушевската република.",
      "Изграден е во 1974 година; до него води патека од највисокиот град на Балканот.",
    ],
    description:
      "Македониум е споменик посветен на борците од Илинденското востание од 1903 година. Се наоѓа на рид над Крушево, градот на Крушевската република, и е отворен во 1974 година.",
    sources: [
      "https://en.wikipedia.org/wiki/Makedonium",
      "https://commons.wikimedia.org/wiki/File:Makedonium_22.jpg",
    ],
  },
  {
    id: "crn-drim-struga",
    nameMk: "Црн Дрим во Струга",
    nameEn: "Crn Drim in Struga",
    lat: 41.16666667,
    lng: 20.66666667,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Drim_01.JPG/1920px-Drim_01.JPG",
      alt: "Реката Црн Дрим низ Струга",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Drim_01.JPG",
    },
    hints: [
      "Река што тече низ град на големо езеро, во југозападниот дел на земјата.",
      "Единствениот истек на едно од најстарите езера во Европа поминува низ овој град.",
      "Тече низ градот на браќата Миладиновци; во него се наоѓа Спомен-куќата на Миладиновци.",
    ],
    description:
      "Црн Дрим е реката што истекува од Охридското Езеро. Струга лежи на двата нејзини брега, а градскиот центар е изграден крај самата река.",
    sources: [
      "https://mk.wikipedia.org/wiki/Црн_Дрим",
      "https://commons.wikimedia.org/wiki/File:Drim_01.JPG",
    ],
  },
  {
    id: "sv-pantelejmon-nerezi",
    nameMk: "Црква „Св. Пантелејмон“ — Горно Нерези",
    nameEn: "St. Panteleimon's Church (Nerezi)",
    lat: 41.97694444,
    lng: 21.37388889,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Church_of_St._Panteleimon_(Nerezi).jpg/1920px-Church_of_St._Panteleimon_(Nerezi).jpg",
      alt: "Црквата Св. Пантелејмон во Горно Нерези",
      author: "Dominik.Tefert at German Wikipedia",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Church_of_St._Panteleimon_(Nerezi).jpg",
    },
    hints: [
      "Средновековен манастир на планина над главниот град.",
      "Познат по исклучително вредните средновековни фрески; особено сцената на оплакувањето.",
      "Селото е на планината Водно, југозападно од главниот град; патот од него продолжува кон Милениумскиот Крст.",
    ],
    description:
      "Црквата „Св. Пантелејмон“ е манастирска црква во селото Горно Нерези, на планината Водно, осум километри југозападно од Скопје. Манастирскиот комплекс е ограден со високи ѕидови, а црквата е изградена во македонски стил.",
    sources: [
      "https://en.wikipedia.org/wiki/St._Panteleimon's_Church_(Nerezi)",
      "https://commons.wikimedia.org/wiki/File:Church_of_St._Panteleimon_(Nerezi).jpg",
    ],
  },

  /* ── Ден 12 ────────────────────────────────────────────────────────── */
  {
    id: "vevchani",
    nameMk: "Вевчани",
    nameEn: "Vevčani",
    lat: 41.24,
    lng: 20.593,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Vevchani_Village_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg/1920px-Vevchani_Village_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg",
      alt: "Поглед кон Вевчани",
      author: "Bgag",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Vevchani_Village_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg",
    },
    hints: [
      "Село познато по извори, старата архитектура и по еден необичен карневал во јануари.",
      "Сместено е во подножјето на Јабланица, во југозападниот дел на земјата.",
      "Во Општина Струга; над селото изворите градат мали водопади и брзаци.",
    ],
    description:
      "Вевчани е село во Општина Струга, сместено во подножјето на планината Јабланица. Познато е по Вевчанските извори и по карневалот што се одржува секоја година на 13 и 14 јануари.",
    sources: [
      "https://en.wikipedia.org/wiki/Vev%C4%8Dani",
      "https://commons.wikimedia.org/wiki/File:Vevchani_Village_%D0%92%D0%B5%D0%B2%D1%87%D0%B0%D0%BD%D0%B8.jpg",
    ],
  },
  {
    id: "plaoshnik",
    nameMk: "Плаошник",
    nameEn: "Plaošnik",
    lat: 41.11273611,
    lng: 20.79124444,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Sv._Kliment_i_Pantelejmon_Plao%C5%A1nik_01.JPG/1920px-Sv._Kliment_i_Pantelejmon_Plao%C5%A1nik_01.JPG",
      alt: "Црквата Св. Климент и Пантелејмон на Плаошник",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sv._Kliment_i_Pantelejmon_Plao%C5%A1nik_01.JPG",
    },
    hints: [
      "Археолошко-црковен комплекс во најпознатиот град на големо езеро.",
      "На неколку стотици метри од Самоиловата тврдина; посветен на ученикот на Кирил и Методиј.",
      "Тука било седиштето на првиот словенски университет; црквата е посветена на Св. Климент и Пантелејмон.",
    ],
    description:
      "Плаошник е месност на јужната страна од ридот на стариот град Охрид, на околу 250 метри јужно од Самоиловата тврдина. На неа се наоѓа црквата Св. Климент и Пантелејмон.",
    sources: [
      "https://mk.wikipedia.org/wiki/Плаошник",
      "https://commons.wikimedia.org/wiki/File:Sv._Kliment_i_Pantelejmon_Plao%C5%A1nik_01.JPG",
    ],
  },
  {
    id: "saat-kula-prilep",
    nameMk: "Саат Кула — Прилеп",
    nameEn: "Clock Tower (Prilep)",
    lat: 41.345875,
    lng: 21.55502778,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg/1920px-Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg",
      alt: "Саат Кулата во Прилеп",
      author: "Делфина",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg",
    },
    hints: [
      "Висока камена кула во центарот на град во Пелагонија.",
      "Градена е во 1825/26 година; висока е околу 40 метри, а со конусот до 55.",
      "Саат-кулата во Прилеп.",
    ],
    description:
      "Саат Кулата во Прилеп е споменик на културата. Градена е во 1825/26 година од Саид-ага, а висока е околу 40 метри (55 м со столбовите и конусот).",
    sources: [
      "https://mk.wikipedia.org/wiki/Саат_Кула_(Прилеп)",
      "https://commons.wikimedia.org/wiki/File:Clock_Tower_%2C_Saat_Kula_Prilep_1.jpg",
    ],
  },

  /* ── Ден 13 ────────────────────────────────────────────────────────── */
  {
    id: "golem-grad",
    nameMk: "Голем Град",
    nameEn: "Golem Grad",
    lat: 40.908889,
    lng: 20.966389,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Golem_Grad_2.jpg/1920px-Golem_Grad_2.jpg",
      alt: "Островот Голем Град на Преспанското Езеро",
      author: "Финч",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Golem_Grad_2.jpg",
    },
    hints: [
      "Изолирано место, достапно само по вода, во југозападниот дел на земјата.",
      "Остров на големо езеро; покрај него е островот Мал Град.",
      "На Преспанското Езеро, кај Преспа; месните го нарекуваат и „Змијски остров“.",
    ],
    description:
      "Голем Град е остров на Преспанското Езеро, недалеку од островот Мал Град. Познат е и како Змијски остров и е достапен само со брод.",
    sources: [
      "https://mk.wikipedia.org/wiki/Голем_Град",
      "https://commons.wikimedia.org/wiki/File:Golem_Grad_2.jpg",
    ],
  },
  {
    id: "np-galicica",
    nameMk: "Национален парк Галичица",
    nameEn: "Galičica National Park",
    lat: 40.9,
    lng: 20.8,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Ohrid_from_Galicica_National_Park_01.jpg/1920px-Ohrid_from_Galicica_National_Park_01.jpg",
      alt: "Поглед кон Охрид од НП Галичица",
      author: "Explorer1940",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ohrid_from_Galicica_National_Park_01.jpg",
    },
    hints: [
      "Планински масив што одвојува две големи езера.",
      "Национален парк од 1958 година; од врвовите се гледаат и двете езера.",
      "Се издига над градот на Св. Климент; преку нејзиниот превој води стариот пат за Преспа.",
    ],
    description:
      "Националниот парк Галичица е прогласен во 1958 година и опфаќа делови од масивот Галичица, со крајбрежјата на Охридското и Преспанското Езеро.",
    sources: [
      "https://mk.wikipedia.org/wiki/Национален_парк_Галичица",
      "https://commons.wikimedia.org/wiki/File:Ohrid_from_Galicica_National_Park_01.jpg",
    ],
  },
  {
    id: "tikveshko-ezero",
    nameMk: "Тиквешко Езеро",
    nameEn: "Tikveš Lake",
    lat: 41.35,
    lng: 21.97,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/6/62/Tikvesh_lake_2.jpg",
      alt: "Тиквешкото Езеро на Црна Река",
      author: "Zoran dimitrusev",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Tikvesh_lake_2.jpg",
    },
    hints: [
      "Големо вештачко езеро во кањон, во централно-јужниот дел на земјата.",
      "Создадено е во 1968 година со брана висока 104 метри.",
      "На Црна Река, 12 километри југозападно од градот на винарската област со исто име.",
    ],
    description:
      "Тиквешкото Езеро е вештачко езеро на Црна Река, на 12 километри југозападно од Кавадарци. Настанато е во 1968 година со брана висока 104 метри.",
    sources: [
      "https://mk.wikipedia.org/wiki/Тиквешко_Езеро",
      "https://commons.wikimedia.org/wiki/File:Tikvesh_lake_2.jpg",
    ],
  },

  /* ── Ден 14 ────────────────────────────────────────────────────────── */
  {
    id: "stara-skopska-charshija",
    nameMk: "Старата скопска чаршија",
    nameEn: "Old Town (Skopje Bazaar)",
    lat: 42.000756,
    lng: 21.436955,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Skopje_OldBazaar.jpg/1920px-Skopje_OldBazaar.jpg",
      alt: "Старата скопска чаршија",
      author: "Nikkyb",
      license: "Public domain",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Skopje_OldBazaar.jpg",
    },
    hints: [
      "Османлиска трговска населба во главниот град, една од најголемите зачувани на Балканот.",
      "Се протега од Камениот мост до Бит-пазар.",
      "На десниот брег на Вардар; во неа дуќаните работат непрекинато од османлиското време.",
    ],
    description:
      "Старата скопска чаршија е трговски и културно-историски дел во Скопје. Се протега од Камениот мост до Бит-пазар и од Кале до реката Серава.",
    sources: [
      "https://mk.wikipedia.org/wiki/Стара_скопска_чаршија",
      "https://commons.wikimedia.org/wiki/File:Skopje_OldBazaar.jpg",
    ],
  },
  {
    id: "debarsko-ezero",
    nameMk: "Дебарско Езеро",
    nameEn: "Debar Lake",
    lat: 41.521,
    lng: 20.525,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Debar_Lake_1.jpg/1920px-Debar_Lake_1.jpg",
      alt: "Дебарското Езеро меѓу планини",
      author: "Mujo.babatov",
      license: "CC BY-SA 4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Debar_Lake_1.jpg",
    },
    hints: [
      "Големо вештачко езеро на река во западниот дел на земјата.",
      "Се наоѓа во котлина меѓу Шара и Стогово; околу него е град со исто име.",
      "Дебарското Езеро — на Црн Дрим, кај градот Дебар.",
    ],
    description:
      "Дебарското Езеро е големо вештачко езеро на Црн Дрим, кај градот Дебар, во западниот дел на земјата.",
    sources: [
      "https://mk.wikipedia.org/wiki/Дебарско_Езеро",
      "https://commons.wikimedia.org/wiki/File:Debar_Lake_1.jpg",
    ],
  },
  {
    id: "dojransko-ezero",
    nameMk: "Дојранско Езеро",
    nameEn: "Dojran Lake",
    lat: 41.21,
    lng: 22.74,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dojran_Lake_14.jpg/1920px-Dojran_Lake_14.jpg",
      alt: "Дојранското Езеро",
      author: "Ksenija Putilin",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Dojran_Lake_14.jpg",
    },
    hints: [
      "Најмалото од трите големи природни езера во земјата, на крајниот југоисток.",
      "Дели се со соседна Грција; над него стои град со исто име.",
      "Источно од Валандово; над северниот брег стои местото Стар Дојран.",
    ],
    description:
      "Дојранското Езеро е мало природно езеро на југоисточниот дел од земјата, на границата со Грција, кај градот Дојран.",
    sources: [
      "https://mk.wikipedia.org/wiki/Дојранско_Езеро",
      "https://commons.wikimedia.org/wiki/File:Dojran_Lake_14.jpg",
    ],
  },
];
