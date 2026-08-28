import { CompareApp } from "@/components/compare-app";
import { FEATURED_CARDS, FEATURED_REPORTS } from "@/lib/bigfive/featured";

export const metadata = {
  title: "Compare · Inner Atlas",
  description:
    "Two featured Big Five results side by side: the Careful Idealist and the Steady Steward.",
};

export default function ComparePage() {
  const left = FEATURED_REPORTS[FEATURED_CARDS[0].id];
  const right = FEATURED_REPORTS[FEATURED_CARDS[1].id];
  return <CompareApp left={left} right={right} />;
}
