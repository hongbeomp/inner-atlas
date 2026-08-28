import {
  RESULT_ID as RLOAI_ID,
  SOURCE_URL as RLOAI_URL,
  domains as rloaiDomains,
  signatureHigh as rloaiHigh,
  signatureLow as rloaiLow,
} from "@/data/profile";
import {
  community,
  domainCopy,
  facetCopy,
  hero,
  life,
  portrait,
  sources,
  strengths,
  tensions,
} from "@/data/copy";
import {
  RCOAN_ID,
  RCOAN_URL,
  rcoanDomains,
  rcoanOverlay,
} from "@/data/featured-rcoan";
import { generateReport, type ReportModel } from "@/lib/bigfive/generate";
import type { DomainId } from "@/data/profile";

function rloaiReport(): ReportModel {
  const base = generateReport(rloaiDomains, {
    id: RLOAI_ID,
    url: RLOAI_URL,
    kind: "featured",
  });

  const domainReads = Object.fromEntries(
    (Object.keys(domainCopy) as DomainId[]).map((id) => [
      id,
      {
        site: domainCopy[id].site,
        fit: domainCopy[id].fit,
        yourRead: domainCopy[id].yourRead,
        highLooks: domainCopy[id].highLooks,
      },
    ]),
  ) as ReportModel["domainReads"];

  const facetYou = Object.fromEntries(
    Object.entries(facetCopy).map(([id, value]) => [id, value.you]),
  );

  return {
    ...base,
    signatureHigh: rloaiHigh,
    signatureLow: rloaiLow,
    hero: {
      kicker: hero.kicker,
      name: hero.name,
      code: hero.code,
      role: hero.role,
      tagline: hero.tagline,
      rarity: hero.rarity,
      nearby: hero.nearby,
      letters: [...hero.letters],
    },
    portrait,
    domainReads,
    facetYou,
    tensions,
    strengths,
    life,
    community,
    sources,
  };
}

function rcoanReport(): ReportModel {
  const base = generateReport(rcoanDomains, {
    id: RCOAN_ID,
    url: RCOAN_URL,
    kind: "featured",
  });
  return {
    ...base,
    ...rcoanOverlay,
    kind: "featured",
    sourceUrl: RCOAN_URL,
  };
}

export const FEATURED_IDS = {
  rloai: RLOAI_ID,
  rcoan: RCOAN_ID,
} as const;

export const FEATURED_REPORTS: Record<string, ReportModel> = {
  [RLOAI_ID]: rloaiReport(),
  [RCOAN_ID]: rcoanReport(),
};

export const FEATURED_CARDS = [
  {
    id: RLOAI_ID,
    href: `/result/${RLOAI_ID}`,
    sourceUrl: RLOAI_URL,
    code: "RLOAI",
    name: { en: "The Careful Idealist", ko: "신중한 이상주의자" },
    tagline: {
      en: "Quiet joy, a high ethical bar, and a mind that rehearses every risk.",
      ko: "조용한 기쁨, 높은 원칙, 위험을 세 번 점검하는 마음.",
    },
    chips: [
      { en: "High sensitivity", ko: "높은 민감성" },
      { en: "Cheerful introvert", ko: "쾌활한 내향" },
      { en: "Careful postponement", ko: "신중한 미루기" },
    ],
  },
  {
    id: RCOAN_ID,
    href: `/result/${RCOAN_ID}`,
    sourceUrl: RCOAN_URL,
    code: "RCOAN",
    name: { en: "The Steady Steward", ko: "든든한 관리인" },
    tagline: {
      en: "Calm hands, a practical mind, and a duty list that actually gets done.",
      ko: "차분한 손, 실용적인 머리, 실제로 끝나는 의무 목록.",
    },
    chips: [
      { en: "Unflappable", ko: "흔들리지 않음" },
      { en: "Feeling without fantasy", ko: "환상 없는 감정" },
      { en: "Near-max duty", ko: "거의 만점의 의무" },
    ],
  },
] as const;
