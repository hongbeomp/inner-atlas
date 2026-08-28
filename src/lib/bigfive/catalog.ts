import type { DomainId, Level } from "@/data/profile";

export const DOMAIN_MAX = 120;
export const FACET_MAX = 20;

export const FACET_ORDER = [
  "anxiety",
  "anger",
  "depression",
  "selfConsciousness",
  "immoderation",
  "vulnerability",
  "friendliness",
  "gregariousness",
  "assertiveness",
  "activityLevel",
  "excitementSeeking",
  "cheerfulness",
  "imagination",
  "artisticInterests",
  "emotionality",
  "adventurousness",
  "intellect",
  "liberalism",
  "trust",
  "morality",
  "altruism",
  "cooperation",
  "modesty",
  "sympathy",
  "selfEfficacy",
  "orderliness",
  "dutifulness",
  "achievementStriving",
  "selfDiscipline",
  "cautiousness",
] as const;

export type FacetId = (typeof FACET_ORDER)[number];

export const DOMAIN_META: Record<
  DomainId,
  {
    code: "N" | "E" | "O" | "A" | "C";
    color: string;
    typicalPct: number;
    facets: FacetId[];
  }
> = {
  neuroticism: {
    code: "N",
    color: "#c45c6a",
    typicalPct: 50,
    facets: ["anxiety", "anger", "depression", "selfConsciousness", "immoderation", "vulnerability"],
  },
  extraversion: {
    code: "E",
    color: "#c9862a",
    typicalPct: 62,
    facets: [
      "friendliness",
      "gregariousness",
      "assertiveness",
      "activityLevel",
      "excitementSeeking",
      "cheerfulness",
    ],
  },
  openness: {
    code: "O",
    color: "#6b4f9e",
    typicalPct: 58,
    facets: [
      "imagination",
      "artisticInterests",
      "emotionality",
      "adventurousness",
      "intellect",
      "liberalism",
    ],
  },
  agreeableness: {
    code: "A",
    color: "#2a7a74",
    typicalPct: 62,
    facets: ["trust", "morality", "altruism", "cooperation", "modesty", "sympathy"],
  },
  conscientiousness: {
    code: "C",
    color: "#3d5a80",
    typicalPct: 58,
    facets: [
      "selfEfficacy",
      "orderliness",
      "dutifulness",
      "achievementStriving",
      "selfDiscipline",
      "cautiousness",
    ],
  },
};

export const FACET_BY_CODE: Record<string, FacetId[]> = {
  N: DOMAIN_META.neuroticism.facets,
  E: DOMAIN_META.extraversion.facets,
  O: DOMAIN_META.openness.facets,
  A: DOMAIN_META.agreeableness.facets,
  C: DOMAIN_META.conscientiousness.facets,
};

export const DOMAIN_BY_CODE: Record<"N" | "E" | "O" | "A" | "C", DomainId> = {
  N: "neuroticism",
  E: "extraversion",
  O: "openness",
  A: "agreeableness",
  C: "conscientiousness",
};

export function levelFromAverage(average: number): Level {
  if (average > 3) return "high";
  if (average < 3) return "low";
  return "neutral";
}

export function levelFromFacet(score: number): Level {
  return levelFromAverage(score / 4);
}

export function levelFromDomain(score: number): Level {
  return levelFromAverage(score / 24);
}
