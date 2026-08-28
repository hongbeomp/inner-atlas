import { decodeFacetScores, isEncodedResultId } from "@/lib/bigfive/codec";
import { FEATURED_REPORTS } from "@/lib/bigfive/featured";
import { generateReport, type ReportModel } from "@/lib/bigfive/generate";
import { extractResultId } from "@/lib/bigfive/parse";
import { domainsFromFacetScores } from "@/lib/bigfive/score";

export function resolveReport(id: string, sourceUrl?: string): ReportModel | null {
  const featured = FEATURED_REPORTS[id];
  if (featured) return featured;

  if (isEncodedResultId(id)) {
    const scores = decodeFacetScores(id);
    if (!scores) return null;
    return generateReport(domainsFromFacetScores(scores), {
      id,
      url: sourceUrl,
      kind: "generated",
    });
  }

  return null;
}

export function resolveFromInput(input: string): { id: string; featured: boolean } | null {
  const extracted = extractResultId(input);
  if (extracted && FEATURED_REPORTS[extracted]) {
    return { id: extracted, featured: true };
  }
  if (extracted) return { id: extracted, featured: false };
  if (isEncodedResultId(input.trim())) return { id: input.trim(), featured: false };
  return null;
}
