"use client";

import Link from "next/link";
import { compareCopy } from "@/data/app-copy";
import { domainCopy, ui } from "@/data/copy";
import type { ReportModel } from "@/lib/bigfive/generate";
import { pct } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DomainBar } from "@/components/report/score-bar";
import { TraitRadar } from "@/components/report/radar";

export function CompareApp({
  left,
  right,
}: {
  left: ReportModel;
  right: ReportModel;
}) {
  const { t } = useLanguage();

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 sm:py-16">
        <div>
          <p className="mb-3 text-xs tracking-[0.28em] text-teal-900/70 uppercase">
            {t(ui.reportOf)}
          </p>
          <h1 className="font-display max-w-3xl text-4xl font-medium tracking-tight sm:text-5xl">
            {t(compareCopy.title)}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-foreground/70">
            {t(compareCopy.lead)}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {[left, right].map((model) => (
            <Card key={model.id} className="bg-[#fffaf2] shadow-sm">
              <CardHeader>
                <p className="font-mono text-xs tracking-[0.22em] text-teal-900/70">
                  {model.hero.code}
                </p>
                <CardTitle className="font-display text-3xl">
                  <Link href={`/result/${model.id}`} className="hover:underline">
                    {t(model.hero.name)}
                  </Link>
                </CardTitle>
                <p className="leading-7 text-foreground/70">{t(model.hero.tagline)}</p>
              </CardHeader>
              <CardContent className="flex justify-center">
                <TraitRadar domains={model.domains} />
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-[#fffaf2] shadow-sm">
          <CardHeader>
            <CardTitle className="font-display text-2xl">{t(ui.nav.traits)}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {left.domains.map((domain, index) => {
              const other = right.domains[index];
              return (
                <div key={domain.id} className="grid gap-4 lg:grid-cols-[160px_1fr_1fr]">
                  <div>
                    <div className="font-medium">{t(domainCopy[domain.id].name)}</div>
                    <div className="text-xs tracking-wide text-foreground/50 uppercase">
                      {t(domainCopy[domain.id].alias)}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-mono text-teal-900/70">{left.hero.code}</p>
                    <DomainBar
                      value={pct(domain.score, domain.max)}
                      typical={domain.typicalPct}
                      color={domain.color}
                      label={`${domain.score}/${domain.max} · ${t(ui[domain.level])}`}
                    />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-mono text-teal-900/70">{right.hero.code}</p>
                    <DomainBar
                      value={pct(other.score, other.max)}
                      typical={other.typicalPct}
                      color={other.color}
                      label={`${other.score}/${other.max} · ${t(ui[other.level])}`}
                    />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
