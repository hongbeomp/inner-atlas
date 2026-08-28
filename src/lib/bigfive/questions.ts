import { getItems, type Question } from "@alheimsins/b5-johnson-120-ipip-neo-pi-r";
import type { Locale } from "@/lib/i18n";

export type TestQuestion = {
  id: string;
  num: number;
  text: Record<Locale, string>;
  domain: string;
  facet: number;
  keyed: string;
  choices: Array<{ text: Record<Locale, string>; score: number; color: number }>;
};

export function loadQuestions(): TestQuestion[] {
  const en = getItems("en", false);
  const ko = getItems("ko", false);
  const koById = new Map(ko.map((item) => [item.id, item]));

  return en.map((item, index) => {
    const localized = koById.get(item.id);
    return {
      id: item.id,
      num: index + 1,
      text: { en: item.text, ko: localized?.text ?? item.text },
      domain: item.domain,
      facet: item.facet,
      keyed: item.keyed,
      choices: item.choices.map((choice, choiceIndex) => ({
        text: {
          en: choice.text,
          ko: localized?.choices[choiceIndex]?.text ?? choice.text,
        },
        score: choice.score,
        color: choice.color,
      })),
    };
  });
}

export function toAnswers(
  questions: Array<Pick<Question, "domain" | "facet">>,
  scoresById: Record<string, number>,
  ids: string[],
) {
  return ids.flatMap((id, index) => {
    const question = questions[index];
    const score = scoresById[id];
    if (!question || score == null) return [];
    return [{ domain: question.domain, facet: question.facet, score }];
  });
}
