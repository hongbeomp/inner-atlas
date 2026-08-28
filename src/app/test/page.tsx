import { TestApp } from "@/components/test-app";
import { loadQuestions } from "@/lib/bigfive/questions";

export const metadata = {
  title: "Take the Big Five test · Inner Atlas",
};

export default function TestPage() {
  const questions = loadQuestions();
  return <TestApp questions={questions} />;
}
