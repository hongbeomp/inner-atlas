import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportApp } from "@/components/report/report-app";
import { appUi } from "@/data/app-copy";
import { resolveReport } from "@/lib/bigfive/resolve";
import { englishResultUrl } from "@/lib/bigfive/parse";
import { FEATURED_REPORTS } from "@/lib/bigfive/featured";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ src?: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const model = resolveReport(id);
  if (!model) return { title: "Report not found · Inner Atlas" };
  return {
    title: `${model.hero.name.en} · ${model.hero.code} · Inner Atlas`,
    description: model.hero.tagline.en,
  };
}

export default async function ResultPage({ params, searchParams }: Props) {
  const { id } = await params;
  const query = await searchParams;
  const sourceUrl =
    query.src && FEATURED_REPORTS[query.src]
      ? englishResultUrl(query.src)
      : query.src
        ? englishResultUrl(query.src)
        : undefined;
  const model = resolveReport(id, sourceUrl);
  if (!model) notFound();
  return <ReportApp model={model} />;
}

export function ResultNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl">{appUi.notFoundTitle.en}</h1>
      <p className="mt-4 text-foreground/70">{appUi.notFoundBody.en}</p>
      <Link href="/test" className="mt-6 inline-block underline">
        {appUi.takeOwn.en}
      </Link>
    </div>
  );
}
