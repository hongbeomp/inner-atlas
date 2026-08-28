"use client";

import Link from "next/link";
import { ui } from "@/data/copy";
import { appUi } from "@/data/app-copy";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Mark } from "@/components/report/art";

export function LocaleToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full bg-foreground/5 p-1 text-xs font-medium">
      <button
        type="button"
        data-locale="en"
        aria-label="Switch to English"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={cn(
          "rounded-full px-2.5 py-1 transition",
          locale === "en" && "bg-background text-foreground shadow-sm",
          locale !== "en" && "text-foreground/55",
        )}
      >
        EN
      </button>
      <button
        type="button"
        data-locale="ko"
        aria-label="한국어로 보기"
        aria-pressed={locale === "ko"}
        onClick={() => setLocale("ko")}
        className={cn(
          "rounded-full px-2.5 py-1 transition",
          locale === "ko" && "bg-background text-foreground shadow-sm",
          locale !== "ko" && "text-foreground/55",
        )}
      >
        한국어
      </button>
    </div>
  );
}

export function SiteHeader({
  nav,
}: {
  nav?: Array<{ href: string; label: { en: string; ko: string } }>;
}) {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/8 bg-[#f6efe3]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium">
          <Mark className="size-7 text-teal-800" />
          <span className="tracking-wide">{t(ui.brand)}</span>
        </Link>
        {nav ? (
          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 text-xs tracking-wide text-foreground/70 uppercase transition hover:bg-foreground/5 hover:text-foreground"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-4 text-sm sm:flex">
            <Link href="/test" className="text-foreground/70 hover:text-foreground">
              {t(appUi.takeTest)}
            </Link>
            <Link href="/compare" className="text-foreground/70 hover:text-foreground">
              {t(appUi.compare)}
            </Link>
          </nav>
        )}
        <LocaleToggle />
      </div>
      {nav ? (
        <div className="flex gap-2 overflow-x-auto border-t border-foreground/6 px-4 py-2 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full bg-foreground/5 px-3 py-1 text-[11px] tracking-wide text-foreground/70 uppercase"
            >
              {t(item.label)}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
