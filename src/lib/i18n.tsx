"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

export type Locale = "en" | "ko";

type Tx = { en: string; ko: string };

const listeners = new Set<() => void>();

function readLocale(): Locale {
  const stored = window.localStorage.getItem("locale");
  return stored === "ko" ? "ko" : "en";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (value: Tx | string) => string;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(subscribe, readLocale, () => "en" as Locale);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  const locale = ready ? stored : "en";

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale;
  }, [locale, ready]);

  const setLocale = useCallback((next: Locale) => {
    window.localStorage.setItem("locale", next);
    document.documentElement.lang = next;
    listeners.forEach((listener) => listener());
  }, []);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (value: Tx | string) => (typeof value === "string" ? value : value[locale]),
    }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export type { Tx };
