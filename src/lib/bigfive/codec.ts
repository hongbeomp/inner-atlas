import { FACET_ORDER, type FacetId } from "@/lib/bigfive/catalog";
import { clampScore, type FacetScores } from "@/lib/bigfive/score";

const VERSION = 1;

export function isEncodedResultId(id: string) {
  return id.startsWith("s.");
}

export function encodeFacetScores(scores: FacetScores | Record<string, number>): string {
  const bytes = Buffer.from([
    VERSION,
    ...FACET_ORDER.map((id) => clampScore(Number(scores[id] ?? 0), 20)),
  ]);
  return `s.${bytes.toString("base64url")}`;
}

export function decodeFacetScores(id: string): FacetScores | null {
  if (!isEncodedResultId(id)) return null;
  try {
    const bytes = Buffer.from(id.slice(2), "base64url");
    if (bytes.length !== FACET_ORDER.length + 1 || bytes[0] !== VERSION) return null;
    const scores = {} as FacetScores;
    FACET_ORDER.forEach((facetId, index) => {
      scores[facetId] = clampScore(bytes[index + 1], 20);
    });
    return scores;
  } catch {
    return null;
  }
}

export function scoresFromList(values: number[]): FacetScores | null {
  if (values.length !== FACET_ORDER.length) return null;
  return Object.fromEntries(
    FACET_ORDER.map((id, index) => [id, clampScore(values[index], 20)]),
  ) as FacetScores;
}

export function listFromScores(scores: FacetScores | Record<string, number>) {
  return FACET_ORDER.map((id) => clampScore(Number(scores[id] ?? 0), 20));
}

export function encodedResultPath(scores: FacetScores | Record<string, number>) {
  return `/result/${encodeFacetScores(scores)}`;
}

export type { FacetId };
