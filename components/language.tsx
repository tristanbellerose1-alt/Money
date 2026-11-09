"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { copy, type Copy, type Lang } from "@/lib/copy";

const storageKey = "money-lang";
let current: Lang = "fr";
const listeners = new Set<() => void>();

if (typeof window !== "undefined") {
  const stored = window.localStorage.getItem(storageKey);
  if (stored === "en") current = "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function publish(next: Lang) {
  current = next;
  listeners.forEach((listener) => listener());
}

const LanguageContext = createContext<{
  lang: Lang;
  t: Copy;
  setLang: (lang: Lang) => void;
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, () => current, (): Lang => "fr");

  useEffect(() => {
    const t = copy[lang];
    document.documentElement.lang = lang;
    const path = window.location.pathname;
    if (path.startsWith("/about")) document.title = t.meta.aboutTitle;
    else if (path.startsWith("/contact")) document.title = t.meta.contactTitle;
    else document.title = t.meta.homeTitle;
  }, [lang]);

  function setLang(next: Lang) {
    window.localStorage.setItem(storageKey, next);
    publish(next);
  }

  return (
    <LanguageContext.Provider value={{ lang, t: copy[lang], setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useCopy() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useCopy must be used within LanguageProvider");
  return value;
}

export function LanguageSwitch() {
  const { lang, setLang, t } = useCopy();

  return (
    <div className="flex items-center gap-1.5 px-2 font-mono text-[11px] tracking-[0.16em]" role="group" aria-label={t.nav.language}>
      {(["en", "fr"] as const).map((item, index) => (
        <span key={item} className="inline-flex items-center gap-1.5">
          {index === 1 ? (
            <span className="text-mist" aria-hidden>
              /
            </span>
          ) : null}
          <button
            type="button"
            aria-pressed={lang === item}
            onClick={() => setLang(item)}
            className={lang === item ? "text-blue" : "text-mist transition-colors hover:text-ivory"}
          >
            {item.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

export function SkipLink() {
  const { t } = useCopy();
  return (
    <a className="skip-link" href="#content">
      {t.skip}
    </a>
  );
}
