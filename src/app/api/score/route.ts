import { NextResponse } from "next/server";
import { encodeFacetScores } from "@/lib/bigfive/codec";
import { facetScoresFromAnswers, type RawAnswer } from "@/lib/bigfive/score";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { answers?: RawAnswer[] };
    const answers = body.answers ?? [];
    if (answers.length < 120) {
      return NextResponse.json(
        { error: "Answer all 120 items before scoring." },
        { status: 400 },
      );
    }
    const scores = facetScoresFromAnswers(answers);
    return NextResponse.json({ id: encodeFacetScores(scores) });
  } catch {
    return NextResponse.json({ error: "Could not score those answers." }, { status: 400 });
  }
}
