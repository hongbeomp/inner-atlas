"use client";

import { createContext, useContext } from "react";
import Link from "next/link";
import { pct } from "@/data/profile";
import { domainCopy, facetCopy, footer, ui } from "@/data/copy";
import type { ReportModel } from "@/lib/bigfive/generate";
import { useLanguage } from "@/lib/i18n";
import { Mark, PortraitEmblem } from "./art";
import { DomainBar, FacetBar, LevelChip } from "./score-bar";
import { TraitRadar } from "./radar";
import { SiteHeader } from "@/components/site-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ReportContext = createContext<ReportModel | null>(null);

function useReport() {
  const model = useContext(ReportContext);
  if (!model) throw new Error("useReport must be used within ReportApp");
  return model;
}

export function ReportApp({ model }: { model: ReportModel }) {
  const { t } = useLanguage();
  const nav = [
    { href: "#portrait", label: ui.nav.portrait },
    { href: "#traits", label: ui.nav.traits },
    { href: "#facets", label: ui.nav.facets },
    { href: "#signature", label: ui.nav.tensions },
    { href: "#strengths", label: ui.nav.strengths },
    { href: "#life", label: ui.nav.life },
    ...(model.community ? [{ href: "#voices", label: ui.nav.community }] : []),
  ];

  return (
    <ReportContext.Provider value={model}>
      <div className="min-h-dvh bg-background text-foreground">
        <SiteHeader nav={nav} />
        <Hero />
        <main className="mx-auto max-w-6xl space-y-24 px-4 py-16 sm:px-6 sm:py-24">
          <PortraitSection />
          <TraitsSection />
          <FacetsSection />
          <SignatureSection />
          <StrengthsSection />
          <LifeSection />
          {model.community ? <VoicesSection /> : null}
          <SourcesSection />
        </main>

        <footer className="border-t border-foreground/8 bg-[#1a3d40] px-4 py-10 text-[#f6efe3] sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium">
                <Mark className="size-6" />
                {t(ui.brand)}
              </div>
              <p className="mt-3 max-w-lg text-sm leading-6 text-[#f6efe3]/72">
                {t(footer.note)}
              </p>
            </div>
            <p className="font-mono text-xs text-[#f6efe3]/50">{model.id}</p>
          </div>
        </footer>
      </div>
    </ReportContext.Provider>
  );
}

function Hero() {
  const { t } = useLanguage();
  const { hero, domains } = useReport();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#163f45] text-[#f6efe3]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-24 top-10 size-[28rem] rounded-full bg-[#c9862a]/25 blur-3xl" />
        <div className="absolute right-0 bottom-0 size-[22rem] rounded-full bg-[#c45c6a]/20 blur-3xl" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div>
          <p className="text-xs tracking-[0.28em] text-[#e8d7b0] uppercase">
            {t(hero.kicker)}
          </p>
          <h1 className="font-display mt-4 text-5xl leading-[0.95] font-medium tracking-tight sm:text-7xl">
            {t(hero.name)}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#f6efe3]/82 sm:text-xl">
            {t(hero.tagline)}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full border border-[#e8d7b0]/40 px-3 py-1 font-mono tracking-[0.22em]">
              {hero.code}
            </span>
            <span className="text-[#e8d7b0]">{t(hero.role)}</span>
          </div>
          <p className="mt-3 text-sm text-[#f6efe3]/60">{t(hero.nearby)}</p>
          <p className="text-sm text-[#f6efe3]/60">{t(hero.rarity)}</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {hero.letters.map((item) => (
              <div
                key={item.letter}
                className="rounded-2xl border border-[#f6efe3]/12 bg-[#f6efe3]/6 p-3"
              >
                <div className="font-display text-3xl">{item.letter}</div>
                <div className="mt-1 text-[11px] tracking-wide text-[#e8d7b0] uppercase">
                  {t(item.name)}
                </div>
                <p className="mt-2 hidden text-xs leading-5 text-[#f6efe3]/68 sm:block">
                  {t(item.meaning)}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <PortraitEmblem className="w-full max-w-[380px] drop-shadow-2xl" />
        </div>
      </div>
      <div className="relative border-t border-[#f6efe3]/10 bg-[#12282c]/40">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-5 sm:px-6">
          {domains.map((domain) => (
            <div key={domain.id} className="space-y-2">
              <div className="flex items-center justify-between text-[11px] tracking-wide uppercase">
                <span className="text-[#e8d7b0]">{t(domainCopy[domain.id].name)}</span>
                <span className="tabular-nums">{pct(domain.score, domain.max)}%</span>
              </div>
              <DomainBar
                value={pct(domain.score, domain.max)}
                typical={domain.typicalPct}
                color={domain.color}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortraitSection() {
  const { t } = useLanguage();
  const { portrait } = useReport();

  return (
    <section id="portrait" className="scroll-mt-28">
      <SectionKicker>{t(portrait.title)}</SectionKicker>
      <h2 className="font-display max-w-4xl text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
        {t(portrait.lead)}
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5 text-base leading-8 text-foreground/80 sm:text-lg">
          {portrait.paragraphs.map((paragraph) => (
            <p key={paragraph.en}>{t(paragraph)}</p>
          ))}
        </div>
        <Card className="h-fit bg-[#fffaf2] shadow-sm">
          <CardHeader>
            <CardTitle className="font-display text-xl">
              {t(portrait.rememberTitle)}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {portrait.remember.map((item, index) => (
              <div key={item.en} className="flex gap-3">
                <span className="font-display text-2xl text-teal-800/70">
                  0{index + 1}
                </span>
                <p className="leading-6 text-foreground/80">{t(item)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function TraitsSection() {
  const { t } = useLanguage();
  const { domains, domainReads } = useReport();

  return (
    <section id="traits" className="scroll-mt-28">
      <SectionKicker>{t(ui.nav.traits)}</SectionKicker>
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row">
        <h2 className="font-display max-w-xl text-3xl font-medium tracking-tight sm:text-4xl">
          {t({
            en: "Five sliders, not a single box.",
            ko: "하나의 상자가 아니라 다섯 개의 슬라이더.",
          })}
        </h2>
        <TraitRadar domains={domains} />
      </div>
      <div className="mt-10 space-y-6">
        {domains.map((domain) => {
          const copy = domainCopy[domain.id];
          const value = pct(domain.score, domain.max);
          return (
            <Card key={domain.id} className="bg-[#fffaf2] py-0 shadow-sm">
              <div className="grid lg:grid-cols-[220px_1fr]">
                <div
                  className="flex flex-col justify-between px-6 py-6 text-[#f6efe3] lg:rounded-l-xl"
                  style={{ background: domain.color }}
                >
                  <div>
                    <p className="text-xs tracking-[0.22em] uppercase opacity-80">
                      {t(copy.alias)}
                    </p>
                    <h3 className="font-display mt-2 text-3xl">{t(copy.name)}</h3>
                    <p className="mt-3 text-sm leading-6 opacity-90">{t(copy.blurb)}</p>
                  </div>
                  <div className="mt-6">
                    <div className="font-display text-5xl tabular-nums">{value}</div>
                    <div className="text-xs tracking-wide uppercase opacity-80">
                      {t(ui.ofScale)} · {domain.score}/{domain.max}
                    </div>
                    <div className="mt-3">
                      <LevelChip level={domain.level} />
                    </div>
                  </div>
                </div>
                <CardContent className="space-y-5 py-6">
                  <DomainBar
                    value={value}
                    typical={domain.typicalPct}
                    color={domain.color}
                    label={`${t(ui.you)}  ·  ${t(ui.typical)} ${domain.typicalPct}%`}
                  />
                  <p className="leading-7 text-foreground/80">{t(domainReads[domain.id].site)}</p>
                  <p className="leading-7 text-foreground/70">{t(domainReads[domain.id].fit)}</p>
                  <p className="rounded-xl bg-foreground/4 px-4 py-3 leading-7">
                    {t(domainReads[domain.id].yourRead)}
                  </p>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

function FacetsSection() {
  const { t } = useLanguage();
  const { domains, signatureHigh, signatureLow, facetYou } = useReport();

  return (
    <section id="facets" className="scroll-mt-28">
      <SectionKicker>{t(ui.nav.facets)}</SectionKicker>
      <h2 className="font-display max-w-3xl text-3xl font-medium tracking-tight sm:text-4xl">
        {t({
          en: "The 30-facet fingerprint. This is where the type becomes a person.",
          ko: "30개 하위 특성의 지문. 유형이 사람이 되는 곳입니다.",
        })}
      </h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <FingerprintCard
          title={t({ en: "Highest notes", ko: "가장 높은 음" })}
          items={signatureHigh}
        />
        <FingerprintCard
          title={t({ en: "Lowest notes", ko: "가장 낮은 음" })}
          items={signatureLow}
        />
      </div>
      <div className="mt-8 space-y-4">
        {domains.map((domain) => (
          <Card key={domain.id} className="bg-[#fffaf2] shadow-sm">
            <CardHeader className="border-b">
              <CardTitle className="flex items-center justify-between gap-3">
                <span className="font-display text-2xl">{t(domainCopy[domain.id].name)}</span>
                <span className="text-sm font-normal text-muted-foreground">
                  {t(domainCopy[domain.id].alias)}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion multiple className="w-full">
                {domain.facets.map((facet) => (
                  <AccordionItem key={facet.id} value={facet.id}>
                    <AccordionTrigger className="items-center hover:no-underline">
                      <div className="grid w-full grid-cols-[1fr_auto] items-center gap-4 pr-3 sm:grid-cols-[160px_1fr_auto_auto]">
                        <span className="text-left font-medium">
                          {t(facetCopy[facet.id].name)}
                        </span>
                        <div className="hidden sm:block">
                          <FacetBar
                            score={facet.score}
                            max={facet.max}
                            color={domain.color}
                            level={facet.level}
                          />
                        </div>
                        <span className="tabular-nums text-sm text-muted-foreground">
                          {facet.score}/{facet.max}
                        </span>
                        <LevelChip level={facet.level} />
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/75">
                      <p className="leading-7">{t(facetCopy[facet.id].meaning)}</p>
                      <p className="mt-3 leading-7">{t(facetYou[facet.id] ?? facetCopy[facet.id].you)}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function FingerprintCard({
  title,
  items,
}: {
  title: string;
  items: { id: string; score: number }[];
}) {
  const { t } = useLanguage();

  return (
    <Card className="bg-[#fffaf2] shadow-sm">
      <CardHeader>
        <CardTitle className="font-display text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-3">
            <span>{t(facetCopy[item.id].name)}</span>
            <span className="font-mono text-sm tabular-nums text-muted-foreground">
              {item.score}/20
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function SignatureSection() {
  const { t } = useLanguage();
  const { tensions } = useReport();

  return (
    <section id="signature" className="scroll-mt-28">
      <SectionKicker>{t(ui.nav.tensions)}</SectionKicker>
      <h2 className="font-display max-w-3xl text-3xl font-medium tracking-tight sm:text-4xl">
        {t(tensions.title)}
      </h2>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-foreground/70">
        {t(tensions.lead)}
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {tensions.items.map((item) => (
          <Card key={item.title.en} className="bg-[#fffaf2] shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-2xl">{t(item.title)}</CardTitle>
              <p className="text-xs tracking-wide text-teal-900/70 uppercase">
                {t(item.a)}  ·  {t(item.b)}
              </p>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-foreground/75">{t(item.text)}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function StrengthsSection() {
  const { t } = useLanguage();
  const { strengths } = useReport();

  return (
    <section id="strengths" className="scroll-mt-28">
      <SectionKicker>{t(ui.nav.strengths)}</SectionKicker>
      <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
        {t(strengths.title)}
      </h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl">{t(strengths.strengthsTitle)}</h3>
          <div className="mt-4 space-y-3">
            {strengths.strengths.map((item) => (
              <Card key={item.title.en} className="bg-[#eef6f3] shadow-none ring-teal-900/10">
                <CardHeader>
                  <CardTitle>{t(item.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-foreground/75 leading-7">
                  {t(item.text)}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display text-2xl">{t(strengths.frictionTitle)}</h3>
          <div className="mt-4 space-y-3">
            {strengths.frictions.map((item) => (
              <Card key={item.title.en} className="bg-[#f8eee8] shadow-none ring-rose-950/10">
                <CardHeader>
                  <CardTitle>{t(item.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-foreground/75 leading-7">
                  {t(item.text)}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LifeSection() {
  const { t } = useLanguage();
  const { life } = useReport();

  return (
    <section id="life" className="scroll-mt-28">
      <SectionKicker>{t(ui.nav.life)}</SectionKicker>
      <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
        {t(life.title)}
      </h2>
      <div className="mt-10 space-y-12">
        <div>
          <h3 className="font-display text-2xl">{t(life.workTitle)}</h3>
          <p className="mt-2 max-w-2xl leading-7 text-foreground/70">{t(life.workLead)}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {life.workGood.map((item) => (
              <Card key={item.title.en} className="bg-[#fffaf2] shadow-sm">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="font-display text-xl">{t(item.title)}</CardTitle>
                    <span className="font-mono text-sm text-teal-800">{item.match}%</span>
                  </div>
                </CardHeader>
                <CardContent className="text-foreground/75 leading-7">
                  {t(item.text)}
                </CardContent>
              </Card>
            ))}
          </div>
          <h4 className="mt-8 text-sm tracking-wide text-foreground/50 uppercase">
            {t(life.workPoorTitle)}
          </h4>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {life.workPoor.map((item) => (
              <Card key={item.title.en} className="bg-[#f8eee8] shadow-none">
                <CardHeader>
                  <CardTitle>{t(item.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-foreground/70">
                  {t(item.text)}
                </CardContent>
              </Card>
            ))}
          </div>
          <h4 className="mt-8 text-sm tracking-wide text-foreground/50 uppercase">
            {t(life.workEnvTitle)}
          </h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {life.workEnv.map((item) => (
              <li
                key={item.en}
                className="rounded-xl bg-foreground/4 px-4 py-3 text-sm leading-6"
              >
                {t(item)}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-[#fffaf2] shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-2xl">{t(life.loveTitle)}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground/75 leading-7">
              {life.love.map((item) => (
                <p key={item.en}>{t(item)}</p>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-[#fffaf2] shadow-sm">
            <CardHeader>
              <CardTitle className="font-display text-2xl">{t(life.friendsTitle)}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-foreground/75 leading-7">
              {life.friends.map((item) => (
                <p key={item.en}>{t(item)}</p>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <h3 className="font-display text-2xl">{t(life.stressTitle)}</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {life.stress.map((item) => (
              <Card key={item.title.en} className="bg-[#fffaf2] shadow-sm">
                <CardHeader>
                  <CardTitle>{t(item.title)}</CardTitle>
                </CardHeader>
                <CardContent className="text-foreground/75 leading-7">
                  {t(item.text)}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VoicesSection() {
  const { t } = useLanguage();
  const community = useReport().community;
  if (!community) return null;

  return (
    <section id="voices" className="scroll-mt-28">
      <SectionKicker>{t(ui.nav.community)}</SectionKicker>
      <h2 className="font-display max-w-3xl text-3xl font-medium tracking-tight sm:text-4xl">
        {t(community.title)}
      </h2>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-foreground/70">
        {t(community.lead)}
      </p>
      <div className="mt-8 space-y-4">
        {community.items.map((item) => (
          <Card key={item.source} className="bg-[#fffaf2] shadow-sm">
            <CardHeader>
              <p className="text-xs tracking-wide text-teal-900/70 uppercase">
                {item.source}
                <span className="text-foreground/40"> · {t(item.sourceNote)}</span>
              </p>
              <CardTitle className="font-display text-xl leading-8 text-balance">
                “{t(item.quote)}”
              </CardTitle>
            </CardHeader>
            <CardContent className="text-foreground/75 leading-7">
              {t(item.take)}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function SourcesSection() {
  const { t } = useLanguage();
  const { sources, sourceUrl } = useReport();

  return (
    <section id="sources" className="scroll-mt-28">
      <SectionKicker>{t(sources.title)}</SectionKicker>
      <p className="mb-4 text-sm text-foreground/60">
        {t(ui.basedOn)}{" "}
        {sourceUrl ? (
          <Link href={sourceUrl} className="underline underline-offset-4" target="_blank">
            bigfive-test.com
          </Link>
        ) : (
          "this result"
        )}
      </p>
      <ul className="space-y-2 text-sm">
        {sources.items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              target="_blank"
              className="text-foreground/70 underline-offset-4 hover:text-foreground hover:underline"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SectionKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-xs tracking-[0.28em] text-teal-900/70 uppercase">
      {children}
    </p>
  );
}
