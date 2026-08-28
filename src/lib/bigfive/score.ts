import type { Domain, DomainId, Facet, Level } from "@/data/profile";
import {
  DOMAIN_BY_CODE,
  DOMAIN_META,
  FACET_BY_CODE,
  FACET_MAX,
  DOMAIN_MAX,
  type FacetId,
  levelFromDomain,
  levelFromFacet,
} from "@/lib/bigfive/catalog";

const SLOAN_LETTER: Record<
  DomainId,
  { high: Domain["letter"]; low: Domain["letter"]; highLabel: string; lowLabel: string }
> = {
  extraversion: { high: "S", low: "R", highLabel: "Social", lowLabel: "Reserved" },
  neuroticism: { high: "L", low: "C", highLabel: "Limbic", lowLabel: "Calm" },
  conscientiousness: { high: "O", low: "U", highLabel: "Organized", lowLabel: "Unstructured" },
  agreeableness: { high: "A", low: "E", highLabel: "Accommodating", lowLabel: "Egocentric" },
  openness: { high: "I", low: "N", highLabel: "Inquisitive", lowLabel: "Non-curious" },
};

export type FacetScores = Record<FacetId, number>;

export type RawAnswer = {
  domain: "N" | "E" | "O" | "A" | "C" | string;
  facet: number | string;
  score: number;
};

export function clampScore(score: number, max: number) {
  if (!Number.isFinite(score)) return 0;
  return Math.max(0, Math.min(max, Math.round(score)));
}

export function emptyFacetScores(): FacetScores {
  return Object.fromEntries(
    Object.values(FACET_BY_CODE)
      .flat()
      .map((id) => [id, 0]),
  ) as FacetScores;
}

export function facetScoresFromAnswers(answers: RawAnswer[]): FacetScores {
  const totals = emptyFacetScores();
  for (const answer of answers) {
    const code = answer.domain as keyof typeof FACET_BY_CODE;
    const facets = FACET_BY_CODE[code];
    if (!facets) continue;
    const index = Number(answer.facet) - 1;
    const id = facets[index];
    if (!id) continue;
    totals[id] = clampScore((totals[id] ?? 0) + Number(answer.score || 0), FACET_MAX);
  }
  return totals;
}

export function domainsFromFacetScores(scores: FacetScores | Record<string, number>): Domain[] {
  const order: DomainId[] = [
    "neuroticism",
    "extraversion",
    "openness",
    "agreeableness",
    "conscientiousness",
  ];

  return order.map((id) => {
    const meta = DOMAIN_META[id];
    const facets: Facet[] = meta.facets.map((facetId) => {
      const score = clampScore(Number(scores[facetId] ?? 0), FACET_MAX);
      return { id: facetId, score, max: 20, level: levelFromFacet(score) };
    });
    const score = clampScore(
      facets.reduce((sum, facet) => sum + facet.score, 0),
      DOMAIN_MAX,
    );
    const level = levelFromDomain(score);
    const letter = level === "high" ? SLOAN_LETTER[id].high : SLOAN_LETTER[id].low;
    const sloanLabel = level === "high" ? SLOAN_LETTER[id].highLabel : SLOAN_LETTER[id].lowLabel;
    return {
      id,
      score,
      max: 120,
      level,
      color: meta.color,
      letter,
      sloanLabel,
      typicalPct: meta.typicalPct,
      facets,
    };
  });
}

export function signatureNotes(domains: Domain[], take = 6) {
  const facets = domains.flatMap((domain) => domain.facets);
  const high = [...facets].sort((a, b) => b.score - a.score).slice(0, take);
  const low = [...facets].sort((a, b) => a.score - b.score).slice(0, take);
  return {
    high: high.map((facet) => ({ id: facet.id, score: facet.score })),
    low: low.map((facet) => ({ id: facet.id, score: facet.score })),
  };
}

export function levelLabel(level: Level): Level {
  return level;
}

export function facetMap(domains: Domain[]): Record<string, Facet> {
  return Object.fromEntries(
    domains.flatMap((domain) => domain.facets.map((facet) => [facet.id, facet])),
  );
}

export function domainMap(domains: Domain[]): Record<DomainId, Domain> {
  return Object.fromEntries(domains.map((domain) => [domain.id, domain])) as Record<
    DomainId,
    Domain
  >;
}
