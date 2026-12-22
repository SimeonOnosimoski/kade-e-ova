/**
 * UI translations. Macedonian is the default; English is the second language.
 * Every player-facing string lives here so components never hard-code copy.
 */

export type Language = "mk" | "en";

export const DEFAULT_LANGUAGE: Language = "mk";

/**
 * License value used for the author's own photos. It is stored as data in
 * challenges.ts, so it never changes with the UI language.
 */
export const OWN_PHOTO_LICENSE = "Авторска фотографија";

const mk = {
  languageName: { mk: "МК", en: "EN" },

  nav: {
    play: "ИГРАЈ",
    leaderboard: "РАНГ-ЛИСТА",
    stats: "СТАТИСТИКА",
    archive: "АРХИВА",
  },

  header: {
    /** Visible title next to the flag. */
    brand: "КАДЕ Е ОВА?",
    day: (n: number) => `Ден #${String(n).padStart(3, "0")}`,
    streakTitle: "Тековна серија",
  },

  mode: {
    official: "Официјален режим 🌐",
    local: "Локален режим 💾",
    officialShort: "официјален 🌐",
    localShort: "локален 💾",
  },

  footer: {
    map: "Мапа © OpenStreetMap contributors",
    photos: "Слики: Wikimedia Commons",
  },

  play: {
    practiceBanner: (day: number) => `🗓️ Практика — Ден #${String(day).padStart(3, "0")}`,
    backToToday: "← Назад на денешниот предизвик",
    dayComplete:
      "✓ Денешниот предизвик е завршен. Резултатот е подолу — новиот доаѓа на полноќ.",
    todayLabel: "Денешен предизвик",
    locationProgress: (n: number, total: number) => `Локација ${n} / ${total}`,
    question: "Каде е ова во Македонија?",
    mysteryAlt: "Загадочна локација во Македонија",
    submit: (n: number) => `Потврди го одговорот (Локација ${n})`,
    submitting: "Се испраќа…",
    submitError: (detail: string) => `Грешка при испраќање: ${detail}`,
    submitErrorShort: "Грешка при испраќање на одговорот.",
    oneTryHint:
      "Имаш само еден обид по локација. Ознаката може слободно да се поместува пред потврда; потоа е конечна.",
  },

  result: {
    practiceNote: "Практика — ова не влијае врз официјалната статистика.",
    distance: "Растојание",
    accuracy: "Прецизност",
    region: "Регион",
    next: "Следна локација →",
    seeFinal: "Види го финалниот резултат →",
    messages: [
      { min: 4900, text: "Перфектно! Точно сте на местото! 🎯" },
      { min: 4000, text: "Феноменално! Речиси совршено! 🌟" },
      { min: 3000, text: "Многу добро! Одлично познавање! 👏" },
      { min: 2000, text: "Не е лошо! На добар пат сте! 🙂" },
      { min: 1000, text: "Погодок, но доста далеку! 🤔" },
      { min: 1, text: "Далечен погодок — следната локација е поблиску! 😅" },
      { min: 0, text: "Целосно промашено! Македонија е поголема отколку што изгледа! 😄" },
    ],
  },

  daily: {
    title: (day: number) => `Дневен предизвик #${String(day).padStart(3, "0")}`,
    locationLabel: (n: number) => `ЛОКАЦИЈА ${n}`,
    totalDistance: "Вкупно растојание",
    squares: "Резултат",
    nextIn: "Следен предизвик за:",
    share: "Сподели резултат",
    copied: "Копирано ✓",
    shareFailed: "Не успеа — обиди се повторно",
  },

  stats: {
    gamesPlayed: "Одиграни денови",
    averageScore: "Просечен дневен резултат",
    bestDay: "Најдобар ден",
    totalPoints: "Вкупно поени",
    currentStreak: "Тековна серија",
    longestStreak: "Најдолга серија",
    perfectHits: "Прецизни погодоци",
    mode: "Режим",
    achievements: "Постигнувања",
    daysInRow: (n: number) => `${n} дена по ред`,
    nameLabel: "Твоето име (за ранг-листата)",
    namePlaceholder: "напр. GeoMaster",
    defaultName: "Играч",
    save: "Зачувај",
    saved: "Зачувано ✓",
  },

  leaderboard: {
    dailyTab: "ДНЕВНА",
    weeklyTab: "НЕДЕЛНА",
    dayHeading: (day: number, max: string) =>
      `Ден #${String(day).padStart(3, "0")} · максимум ${max} поени`,
    emptyDaily: "Сѐ уште нема завршени предизвици денес. Биди прв! 🚀",
    weeklyTotal: "Твој неделен збир",
    daysCompletedOne: "Ден завршен",
    daysCompleted: "Дена завршени",
    daysLeftOne: "Ден до крај",
    daysLeft: "Дена до крај",
    weekStarts: (weekStart: string, max: string) =>
      `Неделата почнува на ${weekStart} · максимум ${max} поени`,
    emptyWeekly: "Сѐ уште нема завршени денови оваа недела.",
    rowDays: (n: number) => `${n}/7 дена`,
  },

  archive: {
    intro:
      "Претходните предизвици се достапни за вежбање. Тие не го менуваат официјалниот резултат ниту рангирањето.",
    empty: "Архивата ќе се пополни по првиот ден од играта.",
    practiced: "вежбано",
  },

  prelaunch: {
    title: "Играта започнува наскоро",
    leadBefore: "Првиот дневен предизвик излегува на",
    leadAfter: "на полноќ.",
    countdown: "До првиот предизвик",
    note: "Секој ден по ред, три нови локации низ Македонија. Врати се на денот на стартувањето!",
  },

  map: {
    loading: "Се вчитува мапата…",
    hint: "Кликни на мапата за да ја обележиш локацијата",
    attribution: "OpenStreetMap contributors",
  },

  photo: {
    failed: "Сликата не може да се вчита.",
    openOnCommons: "Отвори на Wikimedia Commons",
    creditPrefix: "Фото:",
    ownPhoto: "Авторска фотографија",
    commons: "Wikimedia Commons",
  },

  share: {
    title: "КАДЕ Е ОВА? 🇲🇰",
    subtitle: (day: number) => `ДНЕВЕН ПРЕДИЗВИК #${String(day).padStart(3, "0")}`,
    callToAction: "Можеш ли подобро?",
  },

  achievements: {
    "streak-3": "Почетник",
    "streak-7": "Истражувач",
    "streak-30": "Познавач на Македонија",
    "streak-100": "Легенда",
    "streak-365": "Македонија во мал прст",
  } as Record<string, string>,
};

const en: typeof mk = {
  languageName: { mk: "МК", en: "EN" },

  nav: {
    play: "PLAY",
    leaderboard: "LEADERBOARD",
    stats: "STATS",
    archive: "ARCHIVE",
  },

  header: {
    brand: "WHERE IS THIS?",
    day: (n: number) => `Day #${String(n).padStart(3, "0")}`,
    streakTitle: "Current streak",
  },

  mode: {
    official: "Official mode 🌐",
    local: "Local mode 💾",
    officialShort: "official 🌐",
    localShort: "local 💾",
  },

  footer: {
    map: "Map © OpenStreetMap contributors",
    photos: "Photos: Wikimedia Commons",
  },

  play: {
    practiceBanner: (day: number) => `🗓️ Practice — Day #${String(day).padStart(3, "0")}`,
    backToToday: "← Back to today's challenge",
    dayComplete: "✓ Today's challenge is finished. The result is below — the next one starts at midnight.",
    todayLabel: "Today's challenge",
    locationProgress: (n: number, total: number) => `Location ${n} / ${total}`,
    question: "Where is this in Macedonia?",
    mysteryAlt: "A mystery location in Macedonia",
    submit: (n: number) => `Confirm answer (Location ${n})`,
    submitting: "Sending…",
    submitError: (detail: string) => `Send error: ${detail}`,
    submitErrorShort: "Could not send the answer.",
    oneTryHint:
      "You have one try per location. You can move the marker freely before you confirm; after that it is final.",
  },

  result: {
    practiceNote: "Practice — this does not affect your official stats.",
    distance: "Distance",
    accuracy: "Accuracy",
    region: "Region",
    next: "Next location →",
    seeFinal: "See the final result →",
    messages: [
      { min: 4900, text: "Perfect! Right on the spot! 🎯" },
      { min: 4000, text: "Amazing! Almost perfect! 🌟" },
      { min: 3000, text: "Very good! Excellent knowledge! 👏" },
      { min: 2000, text: "Not bad! You are on the right track! 🙂" },
      { min: 1000, text: "You hit it, but far away! 🤔" },
      { min: 1, text: "A distant hit — the next one will be closer! 😅" },
      { min: 0, text: "A complete miss! Macedonia is bigger than it looks! 😄" },
    ],
  },

  daily: {
    title: (day: number) => `Daily challenge #${String(day).padStart(3, "0")}`,
    locationLabel: (n: number) => `LOCATION ${n}`,
    totalDistance: "Total distance",
    squares: "Score",
    nextIn: "Next challenge in:",
    share: "Share result",
    copied: "Copied ✓",
    shareFailed: "Failed — try again",
  },

  stats: {
    gamesPlayed: "Days played",
    averageScore: "Average daily score",
    bestDay: "Best day",
    totalPoints: "Total points",
    currentStreak: "Current streak",
    longestStreak: "Longest streak",
    perfectHits: "Near-perfect hits",
    mode: "Mode",
    achievements: "Achievements",
    daysInRow: (n: number) => `${n} days in a row`,
    nameLabel: "Your name (for the leaderboard)",
    namePlaceholder: "e.g. GeoMaster",
    defaultName: "Player",
    save: "Save",
    saved: "Saved ✓",
  },

  leaderboard: {
    dailyTab: "DAILY",
    weeklyTab: "WEEKLY",
    dayHeading: (day: number, max: string) =>
      `Day #${String(day).padStart(3, "0")} · maximum ${max} points`,
    emptyDaily: "No finished challenges today yet. Be the first! 🚀",
    weeklyTotal: "Your weekly total",
    daysCompletedOne: "Day finished",
    daysCompleted: "Days finished",
    daysLeftOne: "Day left",
    daysLeft: "Days left",
    weekStarts: (weekStart: string, max: string) =>
      `Week starts on ${weekStart} · maximum ${max} points`,
    emptyWeekly: "No finished days this week yet.",
    rowDays: (n: number) => `${n}/7 days`,
  },

  archive: {
    intro:
      "Past challenges are open for practice. They do not change your official score or your rank.",
    empty: "The archive fills up after the first day of the game.",
    practiced: "practiced",
  },

  prelaunch: {
    title: "The game starts soon",
    leadBefore: "The first daily challenge appears on",
    leadAfter: "at midnight.",
    countdown: "Until the first challenge",
    note: "Three new locations across Macedonia every day. Come back on launch day!",
  },

  map: {
    loading: "Loading the map…",
    hint: "Click the map to mark the location",
    attribution: "OpenStreetMap contributors",
  },

  photo: {
    failed: "The image could not be loaded.",
    openOnCommons: "Open on Wikimedia Commons",
    creditPrefix: "Photo:",
    ownPhoto: "Own photo",
    commons: "Wikimedia Commons",
  },

  share: {
    title: "WHERE IS THIS? 🇲🇰",
    subtitle: (day: number) => `DAILY CHALLENGE #${String(day).padStart(3, "0")}`,
    callToAction: "Can you do better?",
  },

  achievements: {
    "streak-3": "Beginner",
    "streak-7": "Explorer",
    "streak-30": "Knows Macedonia",
    "streak-100": "Legend",
    "streak-365": "Macedonia in a Nutshell",
  } as Record<string, string>,
};

export type Dictionary = typeof mk;

export const translations: Record<Language, Dictionary> = { mk, en };

export function getDictionary(language: Language): Dictionary {
  return translations[language];
}
