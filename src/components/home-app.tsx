"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { appUi, homeCopy } from "@/data/app-copy";
import { FEATURED_CARDS, FEATURED_REPORTS } from "@/lib/bigfive/featured";
import { extractResultId } from "@/lib/bigfive/parse";
import { useLanguage } from "@/lib/i18n";
import { useHasTestDraft } from "@/lib/test-draft";
import { SiteHeader } from "@/components/site-header";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mark } from "@/components/report/art";
import { ui, footer } from "@/data/copy";

export function HomeApp() {
  const { t } = useLanguage();
  const router = useRouter();
  const [link, setLink] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const hasDraft = useHasTestDraft();

  async function onImport(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const id = extractResultId(link);
    if (id && FEATURED_REPORTS[id]) {
      router.push(`/result/${id}`);
      return;
    }
    if (!link.trim()) {
      setError(t(appUi.importError));
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input: link }),
      });
      const data = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !data.id) {
        setError(data.error ? data.error : t(appUi.importError));
        return;
      }
      router.push(`/result/${data.id}`);
    } catch {
      setError(t(appUi.importError));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <section className="relative overflow-hidden bg-[#163f45] text-[#f6efe3]">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -left-24 top-10 size-[28rem] rounded-full bg-[#c9862a]/25 blur-3xl" />
          <div className="absolute right-0 bottom-0 size-[22rem] rounded-full bg-[#c45c6a]/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-xs tracking-[0.28em] text-[#e8d7b0] uppercase">
            {t(homeCopy.kicker)}
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl leading-[0.95] font-medium tracking-tight sm:text-6xl">
            {t(homeCopy.title)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f6efe3]/82">
            {t(homeCopy.lead)}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/test"
              className={buttonVariants({
                size: "lg",
                className: "h-11 rounded-full px-5",
              })}
            >
              {t(hasDraft ? appUi.continueTest : appUi.takeTest)}
            </Link>
            <Link
              href="/compare"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "h-11 rounded-full border-[#f6efe3]/30 bg-transparent px-5 text-[#f6efe3] hover:bg-[#f6efe3]/10 hover:text-[#f6efe3]",
              })}
            >
              {t(appUi.compare)}
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-[#fffaf2] shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-2xl">
                {t(homeCopy.testCardTitle)}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-7 text-foreground/75">{t(homeCopy.testCardBody)}</p>
              <Link href="/test" className={buttonVariants({ className: "rounded-full" })}>
                {t(hasDraft ? appUi.continueTest : appUi.takeTest)}
              </Link>
            </CardContent>
          </Card>
          <Card className="bg-[#fffaf2] shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-2xl">
                {t(homeCopy.importCardTitle)}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-foreground/75">{t(homeCopy.importCardBody)}</p>
              <form onSubmit={onImport} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Input
                  value={link}
                  onChange={(event) => setLink(event.target.value)}
                  placeholder={t(appUi.importPlaceholder)}
                  aria-label={t(appUi.importLink)}
                  className="h-10 flex-1 bg-background"
                />
                <Button type="submit" disabled={pending} className="h-10 rounded-full">
                  {pending ? t(appUi.importing) : t(appUi.importAction)}
                </Button>
              </form>
              {error ? (
                <p className="mt-3 text-sm text-rose-900" role="alert">
                  {error}
                </p>
              ) : null}
            </CardContent>
          </Card>
        </div>

        <section>
          <p className="mb-3 text-xs tracking-[0.28em] text-teal-900/70 uppercase">
            {t(appUi.featured)}
          </p>
          <h2 className="font-display max-w-3xl text-3xl font-medium tracking-tight sm:text-4xl">
            {t(homeCopy.featuredLead)}
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {FEATURED_CARDS.map((card) => (
              <Link key={card.id} href={card.href} className="group">
                <Card className="h-full bg-[#fffaf2] shadow-sm transition group-hover:-translate-y-0.5 group-hover:shadow-md">
                  <CardHeader>
                    <p className="font-mono text-xs tracking-[0.22em] text-teal-900/70">
                      {card.code}
                    </p>
                    <CardTitle className="font-display text-3xl">{t(card.name)}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="leading-7 text-foreground/75">{t(card.tagline)}</p>
                    <div className="flex flex-wrap gap-2">
                      {card.chips.map((chip) => (
                        <span
                          key={chip.en}
                          className="rounded-full bg-foreground/5 px-3 py-1 text-xs tracking-wide uppercase"
                        >
                          {t(chip)}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-foreground/8 bg-[#1a3d40] px-4 py-10 text-[#f6efe3] sm:px-6">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Mark className="size-6" />
              {t(ui.brand)}
            </div>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#f6efe3]/72">
              {t(footer.note)}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
