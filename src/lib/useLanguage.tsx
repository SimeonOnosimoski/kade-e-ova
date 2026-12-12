"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_LANGUAGE, getDictionary, type Dictionary, type Language } from "./i18n";

/** localStorage key for the chosen UI language. */
export const LANGUAGE_STORAGE_KEY = "kade-e-ova:language:v1";

interface LanguageValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageValue | null>(null);

function readStoredLanguage(): Language {
  if (typeof window === "undefined") return DEFAULT_LANGUAGE;
  try {
    const raw = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return raw === "en" || raw === "mk" ? raw : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

/** Holds the UI language and keeps it in localStorage. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(DEFAULT_LANGUAGE);

  // The stored language is read after mount (localStorage is not available
  // during server rendering).
  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- stored language is only known after hydration */
    setLangState(readStoredLanguage());
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Storage unavailable — the choice lasts for this session only.
    }
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({ lang, setLang, t: getDictionary(lang) }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Current UI language, its setter and the matching dictionary. */
export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return value;
}

/** Macedonian or English value, picked by the active language. */
export function pickLang(lang: Language, mkValue: string, enValue: string): string {
  return lang === "en" ? enValue : mkValue;
}
