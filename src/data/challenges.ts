import type { Challenge } from "@/lib/types";

/**
 * First day of the daily challenge sequence (Europe/Skopje).
 * Day #1 = this date; the challenge list cycles from here.
 */
export const LAUNCH_DATE = "2026-12-01";

/**
 * ── Adding a new challenge ────────────────────────────────────────────────
 * Append a new entry to CHALLENGES. Each day, players get
 * `CHALLENGES[(dayNumber - 1) % CHALLENGES.length]`, so simply appending
 * extends the rotation without touching any game code. See
 * content/ADDING-CHALLENGES.md for the field rules.
 * ───────────────────────────────────────────────────────────────────────────
 */
export const CHALLENGES: Challenge[] = [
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
    id: "sv-bogorodica-perivlepta",
    nameMk: "Црква „Св. Богородица Перивлепта“",
    nameEn: "Church of St. Mary Peribleptos (Ohrid)",
    lat: 41.114167,
    lng: 20.795278,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Sv._Bogorodica_Perivlepta_in_Ohrid_01.jpg/1920px-Sv._Bogorodica_Perivlepta_in_Ohrid_01.jpg",
      alt: "Црквата Св. Богородица Перивлепта во Охрид",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sv._Bogorodica_Perivlepta_in_Ohrid_01.jpg",
    },
    hints: [
      "Средновековна црква на рид во град на големо езеро.",
      "Подигната е на крајот од XIII век и е прогласена за културен споменик.",
      "Се наоѓа во Охрид, а често се нарекува и по Свети Климент Охридски.",
    ],
    description:
      "Црквата „Св. Богородица Перивлепта“ е средновековен православен храм во Охрид, изграден во 1295 година. Позната е и како црква „Св. Климент“. Помеѓу XV и XVIII век служела како втор катедрален храм на Охридската архиепископија.",
    sources: [
      "https://en.wikipedia.org/wiki/Church_of_St._Mary_Peribleptos,_Ohrid",
      "https://commons.wikimedia.org/wiki/File:Sv._Bogorodica_Perivlepta_in_Ohrid_01.jpg",
    ],
  },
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
      "https://en.wikipedia.org/wiki/Širok_Sokak",
      "https://commons.wikimedia.org/wiki/Category:Širok_Sokak",
    ],
  },
  {
    id: "markovi-kuli",
    nameMk: "Маркови Кули",
    nameEn: "Marko's Towers",
    lat: 41.3616,
    lng: 21.5385,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Fortress_Towers_of_Marko_and_the_City.jpg/1920px-Fortress_Towers_of_Marko_and_the_City.jpg",
      alt: "Кулите на тврдината Маркови Кули над Прилеп",
      author: "Prince Roy",
      license: "CC BY 2.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Fortress_Towers_of_Marko_and_the_City.jpg",
    },
    hints: [
      "Тврдината се издига на камените ридови над град во Пелагонија, во јужниот дел на земјата.",
      "Градот под неа е познат по производството на тутун и како роден град на јазичарот Крсте Мисирков.",
      "Името на тврдината е поврзано со легендарниот средновековен владетел опеан во народните песни.",
    ],
    description:
      "Маркови Кули се остатоци од средновековна тврдина на камените ридови над Прилеп. Според легендата, тврдината е изградена или обновена од кралот Марко, чиешто име го носи и денес. Од ридовите се простира поглед кон Пелагониската рамнина.",
    sources: [
      "https://mk.wikipedia.org/wiki/Маркови_Кули_(Прилеп)",
      "https://commons.wikimedia.org/wiki/Category:Marko%27s_Towers",
    ],
  },
  {
    id: "kokino",
    nameMk: "Кокино",
    nameEn: "Kokino",
    lat: 42.2631,
    lng: 21.9539,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Ancient_observatory_Kokino%2C_Macedonia.jpg/1920px-Ancient_observatory_Kokino%2C_Macedonia.jpg",
      alt: "Мегалитската опсерваторија Кокино",
      author: "BrankaVV",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ancient_observatory_Kokino,_Macedonia.jpg",
    },
    hints: [
      "Локалитетот се наоѓа во североисточниот дел на земјата, недалеку од границата со Србија.",
      "Од камените маркери тука биле набљудувани изгревите на Сонцето и Месечината уште во бронзеното време.",
      "НАСА ја наведе како четврта најстара мегалитска опсерваторија во светот; најблискиот град е Куманово.",
    ],
    description:
      "Кокино е мегалитско светилиште и древна опсерваторија на врвот Татиќев камен, на надморска височина од околу 1013 метри. Откриено е во 2001 година и со старост од повеќе од 3800 години се смета за едно од најстарите мегалитски опсерватории во светот.",
    sources: [
      "https://en.wikipedia.org/wiki/Kokino",
      "https://mk.wikipedia.org/wiki/Кокино",
      "https://commons.wikimedia.org/wiki/Category:Kokino_megalithic_observatory",
    ],
  },
  {
    id: "makedonium",
    nameMk: "Македониум (Споменик „Илинден“)",
    nameEn: "Makedonium (Ilinden monument)",
    lat: 41.3774,
    lng: 21.2483,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Krushevo_-_Macedonium_-_P1100266.JPG/1920px-Krushevo_-_Macedonium_-_P1100266.JPG",
      alt: "Споменикот Македониум над Крушево",
      author: "Vmenkov",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Krushevo_-_Macedonium_-_P1100266.JPG",
    },
    hints: [
      "Споменикот стои на рид над највисокиот град во земјата, во западниот дел.",
      "Градот е познат по Карнавалот и по Мечкин Камен, местото на големото востание од почетокот на XX век.",
      "Името на споменикот доаѓа од името на државата на македонски јазик; свечено е отворен на 2 август 1974 година.",
    ],
    description:
      "Македониум е споменик-музеј подигнат во 1974 година на ридот Гумене над Крушево, посветен на Илинденското востание и на АСНОМ. Со својот препознатлив кружен облик со витражи е дело на архитектите Јордан и Искра Грабул.",
    sources: [
      "https://en.wikipedia.org/wiki/Ilinden_(memorial)",
      "https://mk.wikipedia.org/wiki/Споменик_„Илинден“",
      "https://commons.wikimedia.org/wiki/Category:Makedonium",
    ],
  },
  {
    id: "vevchani",
    nameMk: "Вевчани (Вевчански Извори)",
    nameEn: "Vevčani (Vevčani Springs)",
    lat: 41.2403,
    lng: 20.5931,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Vevchani_springs.jpg/1920px-Vevchani_springs.jpg",
      alt: "Вевчанските Извори",
      author: "Silfiriel",
      license: "CC BY-SA 3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Vevchani_springs.jpg",
    },
    hints: [
      "Ова село лежи во подножјето на планината Јабланица, во реонот Дримкол, недалеку од едно познато езеро.",
      "Селото е познато по маските на карневалот во јануари и по изворите со исклучително чиста вода.",
      "По локален референдум, жителите сатирично прогласија „своја република“ со сопствена валута — селото е на патот меѓу Охрид и Струга.",
    ],
    description:
      "Вевчани е познато село во југозападниот дел на земјата, во подножјето на планината Јабланица меѓу Охрид и Струга. Познато е по Вевчанските Извори, сифонски врела со проток од околу 1500 литри во секунда, прогласени за споменик на природата, и по познатиот дводневен карневал околу Василица.",
    sources: [
      "https://mk.wikipedia.org/wiki/Вевчани",
      "https://mk.wikipedia.org/wiki/Вевчански_Извори",
      "https://commons.wikimedia.org/wiki/Category:Vevčani_Springs",
    ],
  },
  {
    id: "golem-grad",
    nameMk: "Голем Град",
    nameEn: "Golem Grad (Snake Island)",
    lat: 40.8687,
    lng: 20.9891,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/%D0%9E%D1%81%D1%82%D1%80%D0%BE%D0%B2_%D0%93%D0%BE%D0%BB%D0%B5%D0%BC_%D0%93%D1%80%D0%B0%D0%B4_-_%D0%9F%D1%80%D0%B5%D1%81%D0%BF%D0%B0%2C_%D0%B2%D0%B8%D0%B4%D0%B5%D0%BD_%D0%BE%D0%B4_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85_1.jpg/1920px-%D0%9E%D1%81%D1%82%D1%80%D0%BE%D0%B2_%D0%93%D0%BE%D0%BB%D0%B5%D0%BC_%D0%93%D1%80%D0%B0%D0%B4_-_%D0%9F%D1%80%D0%B5%D1%81%D0%BF%D0%B0%2C_%D0%B2%D0%B8%D0%B4%D0%B5%D0%BD_%D0%BE%D0%B4_%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85_1.jpg",
      alt: "Островот Голем Град во Преспанското Езеро, снимен од воздух",
      author: "Бојан Тренчевски",
      license: "CC BY-SA 4.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Остров_Голем_Град_-_Преспа,_виден_од_воздух_1.jpg",
    },
    hints: [
      "Овој остров се наоѓа во езеро чиешто крајбрежје го делат три земји.",
      "Денес е ненаселен, но некогаш на него имало манастир со калуѓери и стари цркви.",
      "Локалните го викаат Змиски остров — на него живеат стотици желки, а до него се стигнува само со чамец.",
    ],
    description:
      "Голем Град е единствениот остров во Преспанското Езеро, на неколку километри од границите со Албанија и Грција. Познат е и како Змиски остров, заради бројните змии и желки, а на него се наоѓаат урнатини од антички и средновековни цркви.",
    sources: [
      "https://sr.wikipedia.org/wiki/Голем_Град",
      "https://en.wikipedia.org/wiki/Golem_Grad",
      "https://commons.wikimedia.org/wiki/Category:Golem_Grad",
    ],
  },
  {
    id: "debarsko-ezero",
    nameMk: "Дебарско Езеро",
    nameEn: "Debar Lake (Špilje reservoir)",
    lat: 41.5006,
    lng: 20.5194,
    image: {
      url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Debarsko_Ezero_-_%C5%A0pilje_%283%29.JPG/1920px-Debarsko_Ezero_-_%C5%A0pilje_%283%29.JPG",
      alt: "Дебарското Езеро и браната Шпилје",
      author: "Rašo",
      license: "CC BY-SA 3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Debarsko_Ezero_-_%C5%A0pilje_%283%29.JPG",
    },
    hints: [
      "Оваа вештачка акумулација се наоѓа во западниот дел на земјата, во котлина близу границата со Албанија.",
      "Создадено е со каменонасипна брана висока над сто метри, на местото каде што реката Радика се влева во Црн Дрим.",
      "Името го носи по градот на северниот брег, познат по своите бањи, а браната и хидроелектраната го носат името на месноста Шпилје.",
    ],
    description:
      "Дебарското Езеро е вештачко езеро во западниот дел на земјата, јужно од градот Дебар, создадено со браната Шпилје на реката Црн Дрим, кај устието на Радика. Браната е висока 101 метар, а езерото зафаќа површина од 13,2 км².",
    sources: [
      "https://mk.wikipedia.org/wiki/Дебарско_Езеро",
      "https://commons.wikimedia.org/wiki/Category:Debar_Lake",
    ],
  },
];
