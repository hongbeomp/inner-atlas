export type Level = "high" | "neutral" | "low";

export type Facet = {
  id: string;
  score: number;
  max: 20;
  level: Level;
};

export type DomainId =
  | "neuroticism"
  | "extraversion"
  | "openness"
  | "agreeableness"
  | "conscientiousness";

export type Domain = {
  id: DomainId;
  score: number;
  max: 120;
  level: Level;
  color: string;
  letter: "R" | "L" | "O" | "A" | "I" | "S" | "C" | "U" | "E" | "N";
  sloanLabel: string;
  typicalPct: number;
  facets: Facet[];
};

export const RESULT_ID = "6a8fdfa692740cec54360b70";
export const RESULT_DATE = "2026-08-27";
export const SOURCE_URL = `https://bigfive-test.com/result/${RESULT_ID}`;
export const SLOAN = "RLOAI";
export const DOMAIN_MAX = 120;
export const FACET_MAX = 20;

export const domains: Domain[] = [
  {
    id: "neuroticism",
    score: 78,
    max: 120,
    level: "high",
    color: "#c45c6a",
    letter: "L",
    sloanLabel: "Limbic",
    typicalPct: 50,
    facets: [
      { id: "anxiety", score: 17, max: 20, level: "high" },
      { id: "anger", score: 12, max: 20, level: "neutral" },
      { id: "depression", score: 14, max: 20, level: "high" },
      { id: "selfConsciousness", score: 15, max: 20, level: "high" },
      { id: "immoderation", score: 7, max: 20, level: "low" },
      { id: "vulnerability", score: 13, max: 20, level: "high" },
    ],
  },
  {
    id: "extraversion",
    score: 61,
    max: 120,
    level: "low",
    color: "#c9862a",
    letter: "R",
    sloanLabel: "Reserved",
    typicalPct: 62,
    facets: [
      { id: "friendliness", score: 9, max: 20, level: "low" },
      { id: "gregariousness", score: 9, max: 20, level: "low" },
      { id: "assertiveness", score: 8, max: 20, level: "low" },
      { id: "activityLevel", score: 9, max: 20, level: "low" },
      { id: "excitementSeeking", score: 11, max: 20, level: "low" },
      { id: "cheerfulness", score: 15, max: 20, level: "high" },
    ],
  },
  {
    id: "openness",
    score: 85,
    max: 120,
    level: "high",
    color: "#6b4f9e",
    letter: "I",
    sloanLabel: "Inquisitive",
    typicalPct: 58,
    facets: [
      { id: "imagination", score: 17, max: 20, level: "high" },
      { id: "artisticInterests", score: 13, max: 20, level: "high" },
      { id: "emotionality", score: 16, max: 20, level: "high" },
      { id: "adventurousness", score: 13, max: 20, level: "high" },
      { id: "intellect", score: 12, max: 20, level: "neutral" },
      { id: "liberalism", score: 14, max: 20, level: "high" },
    ],
  },
  {
    id: "agreeableness",
    score: 79,
    max: 120,
    level: "high",
    color: "#2a7a74",
    letter: "A",
    sloanLabel: "Accommodating",
    typicalPct: 62,
    facets: [
      { id: "trust", score: 9, max: 20, level: "low" },
      { id: "morality", score: 18, max: 20, level: "high" },
      { id: "altruism", score: 13, max: 20, level: "high" },
      { id: "cooperation", score: 17, max: 20, level: "high" },
      { id: "modesty", score: 12, max: 20, level: "neutral" },
      { id: "sympathy", score: 10, max: 20, level: "low" },
    ],
  },
  {
    id: "conscientiousness",
    score: 76,
    max: 120,
    level: "high",
    color: "#3d5a80",
    letter: "O",
    sloanLabel: "Organized",
    typicalPct: 58,
    facets: [
      { id: "selfEfficacy", score: 14, max: 20, level: "high" },
      { id: "orderliness", score: 8, max: 20, level: "low" },
      { id: "dutifulness", score: 15, max: 20, level: "high" },
      { id: "achievementStriving", score: 13, max: 20, level: "high" },
      { id: "selfDiscipline", score: 7, max: 20, level: "low" },
      { id: "cautiousness", score: 19, max: 20, level: "high" },
    ],
  },
];

export function pct(score: number, max: number) {
  return Math.round((score / max) * 100);
}

export const signatureHigh = [
  { id: "cautiousness", score: 19 },
  { id: "morality", score: 18 },
  { id: "imagination", score: 17 },
  { id: "anxiety", score: 17 },
  { id: "cooperation", score: 17 },
  { id: "emotionality", score: 16 },
];

export const signatureLow = [
  { id: "immoderation", score: 7 },
  { id: "selfDiscipline", score: 7 },
  { id: "orderliness", score: 8 },
  { id: "assertiveness", score: 8 },
  { id: "trust", score: 9 },
  { id: "friendliness", score: 9 },
];
