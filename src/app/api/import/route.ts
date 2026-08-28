import { NextResponse } from "next/server";
import { encodeFacetScores } from "@/lib/bigfive/codec";
import { FEATURED_REPORTS } from "@/lib/bigfive/featured";
import { englishResultUrl, extractResultId, parseBigFiveHtml } from "@/lib/bigfive/parse";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { input?: string };
    const input = body.input ?? "";
    const id = extractResultId(input);
    if (!id) {
      return NextResponse.json({ error: "Paste a bigfive-test.com result link." }, { status: 400 });
    }
    if (FEATURED_REPORTS[id]) {
      return NextResponse.json({ id, featured: true });
    }

    const response = await fetch(englishResultUrl(id), {
      headers: { Accept: "text/html" },
      cache: "no-store",
    });
    if (!response.ok) {
      return NextResponse.json(
        { error: "That result page could not be opened." },
        { status: 404 },
      );
    }
    const html = await response.text();
    const scores = parseBigFiveHtml(html);
    if (!scores) {
      return NextResponse.json(
        { error: "Could not read 30 facet scores from that page." },
        { status: 422 },
      );
    }
    return NextResponse.json({
      id: encodeFacetScores(scores),
      sourceId: id,
    });
  } catch {
    return NextResponse.json({ error: "Could not import that result." }, { status: 400 });
  }
}
