declare module "@alheimsins/bigfive-calculate-score" {
  export type ScoreAnswer = {
    domain: string;
    facet?: string | number;
    score: number;
  };

  export type FactorResult = {
    score: number;
    count: number;
    result: string;
    facet: Record<string, { score: number; count: number; result: string }>;
  };

  export default function calculate(data: {
    answers: ScoreAnswer[];
    calculateResult?: (score: number, count: number) => string;
  }): Record<string, FactorResult>;
}
