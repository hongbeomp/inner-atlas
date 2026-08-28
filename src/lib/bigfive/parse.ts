import { FACET_ORDER, type FacetId } from "@/lib/bigfive/catalog";
import type { FacetScores } from "@/lib/bigfive/score";

const FACET_ALIASES: Record<string, FacetId> = {
  anxiety: "anxiety",
  anger: "anger",
  depression: "depression",
  "self-consciousness": "selfConsciousness",
  selfconsciousness: "selfConsciousness",
  immoderation: "immoderation",
  vulnerability: "vulnerability",
  friendliness: "friendliness",
  gregariousness: "gregariousness",
  assertiveness: "assertiveness",
  "activity level": "activityLevel",
  activitylevel: "activityLevel",
  "excitement-seeking": "excitementSeeking",
  excitementseeking: "excitementSeeking",
  cheerfulness: "cheerfulness",
  imagination: "imagination",
  "artistic interests": "artisticInterests",
  artisticinterests: "artisticInterests",
  emotionality: "emotionality",
  adventurousness: "adventurousness",
  intellect: "intellect",
  liberalism: "liberalism",
  trust: "trust",
  morality: "morality",
  altruism: "altruism",
  cooperation: "cooperation",
  modesty: "modesty",
  sympathy: "sympathy",
  "self-efficacy": "selfEfficacy",
  selfefficacy: "selfEfficacy",
  orderliness: "orderliness",
  dutifulness: "dutifulness",
  "achievement-striving": "achievementStriving",
  achievementstriving: "achievementStriving",
  "self-discipline": "selfDiscipline",
  selfdiscipline: "selfDiscipline",
  cautiousness: "cautiousness",
};

const RESULT_ID_RE = /(?:bigfive-test\.com\/(?:[a-z]{2}\/)?result\/)?([a-f0-9]{24})/i;

export function extractResultId(input: string): string | null {
  const match = input.trim().match(RESULT_ID_RE);
  return match?.[1]?.toLowerCase() ?? null;
}

export function englishResultUrl(id: string) {
  return `https://bigfive-test.com/result/${id}`;
}

export function parseBigFiveHtml(html: string): FacetScores | null {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ");

  const scores = {} as Partial<FacetScores>;
  const pattern =
    /(Anxiety|Anger|Depression|Self-Consciousness|Immoderation|Vulnerability|Friendliness|Gregariousness|Assertiveness|Activity Level|Excitement-Seeking|Cheerfulness|Imagination|Artistic Interests|Emotionality|Adventurousness|Intellect|Liberalism|Trust|Morality|Altruism|Cooperation|Modesty|Sympathy|Self-Efficacy|Orderliness|Dutifulness|Achievement-Striving|Self-Discipline|Cautiousness)\s*(?:\n|\s)+score:\s*(\d+)/gi;

  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    const key = match[1].toLowerCase().replace(/\s+/g, " ");
    const id = FACET_ALIASES[key];
    if (id) scores[id] = Number(match[2]);
  }

  const found = FACET_ORDER.filter((id) => typeof scores[id] === "number");
  if (found.length < 30) return null;
  return scores as FacetScores;
}
