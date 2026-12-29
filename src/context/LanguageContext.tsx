import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "../lib/motion";

type Lang = "en" | "fr";
/** The same text as [English, French]. */
export type Pair = [en: string, fr: string];

const STORAGE_KEY = "lang";
const TITLES: Record<Lang, string> = {
  en: "Rayyan Oumlil — Software Engineer",
  fr: "Rayyan Oumlil — Développeur logiciel",
};

/** The visitor's last choice, else the browser's language. */
function firstLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fr") return saved;
  } catch {
    // storage is blocked: the choice lasts until the page closes
  }
  return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (en: string, fr: string) => string;
  tr: (pair: Pair) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: (en) => en,
  tr: ([en]) => en,
});

/** `title` replaces the home page's title, for pages that have their own. */
export const LanguageProvider = ({ children, title }: { children: React.ReactNode; title?: string }) => {
  const [lang, setLangState] = useState<Lang>(firstLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = title ?? TITLES[lang];
    // Text length differs between languages, so pinned sections must re-measure.
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [lang, title]);
  const value = useMemo(() => {
    const t = (en: string, fr: string) => (lang === "fr" ? fr : en);
    const setLang = (next: Lang) => {
      setLangState(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage is blocked */ }
    };
    return { lang, setLang, t, tr: ([en, fr]: Pair) => t(en, fr) };
  }, [lang]);
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);
