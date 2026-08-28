"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { appUi } from "@/data/app-copy";
import type { TestQuestion } from "@/lib/bigfive/questions";
import { useLanguage } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Progress, ProgressLabel } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "inner-atlas-answers";

type Props = { questions: TestQuestion[] };

export function TestApp({ questions }: Props) {
  const { t } = useLanguage();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { index?: number; answers?: Record<string, number> };
        if (parsed.answers) setAnswers(parsed.answers);
        if (typeof parsed.index === "number") {
          setIndex(Math.min(Math.max(parsed.index, 0), questions.length - 1));
        }
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [questions.length]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ index, answers }));
    } catch {
      /* ignore */
    }
  }, [answers, index, ready]);

  const question = questions[index];
  const answeredCount = useMemo(
    () => questions.filter((item) => answers[item.id] != null).length,
    [answers, questions],
  );
  const progress = Math.round((answeredCount / questions.length) * 100);

  function choose(score: number) {
    if (!question) return;
    setError(null);
    setAnswers((current) => ({ ...current, [question.id]: score }));
    if (index < questions.length - 1) {
      window.setTimeout(() => setIndex((value) => value + 1), 80);
    }
  }

  async function finish() {
    if (answeredCount < questions.length) {
      const firstMissing = questions.findIndex((item) => answers[item.id] == null);
      if (firstMissing >= 0) {
        setIndex(firstMissing);
        setError(t(appUi.unanswered));
      }
      return;
    }
    setPending(true);
    setError(null);
    try {
      const payload = questions.map((item) => ({
        domain: item.domain,
        facet: item.facet,
        score: answers[item.id],
      }));
      const response = await fetch("/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: payload }),
      });
      const data = (await response.json()) as { id?: string; error?: string };
      if (!response.ok || !data.id) {
        setError(data.error ?? t(appUi.importError));
        return;
      }
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      router.push(`/result/${data.id}`);
    } catch {
      setError(t(appUi.importError));
    } finally {
      setPending(false);
    }
  }

  function restart() {
    if (!window.confirm(t(appUi.restartConfirm))) return;
    setAnswers({});
    setIndex(0);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }

  if (!question) return null;

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
        <Progress value={progress} className="mb-8">
          <ProgressLabel>{t(appUi.questionOf)}</ProgressLabel>
          <span className="ml-auto text-sm text-muted-foreground tabular-nums">
            {index + 1} {t(appUi.of)} {questions.length}
          </span>
        </Progress>
        <p className="text-sm text-foreground/60">{t(appUi.inventoryNote)}</p>
        <Card className="mt-6 bg-[#fffaf2] shadow-sm">
          <CardContent className="space-y-8 py-8">
            <h1 className="font-display text-2xl leading-snug font-medium tracking-tight sm:text-3xl">
              {t(question.text)}
            </h1>
            <div className="grid gap-2">
              {question.choices.map((choice) => {
                const selected = answers[question.id] === choice.score;
                return (
                  <button
                    key={`${question.id}-${choice.color}`}
                    type="button"
                    onClick={() => choose(choice.score)}
                    className={cn(
                      "rounded-2xl border px-4 py-3 text-left text-sm leading-6 transition sm:text-base",
                      selected
                        ? "border-teal-900/40 bg-[#eef6f3] text-foreground"
                        : "border-foreground/10 bg-background/60 hover:border-foreground/25 hover:bg-background",
                    )}
                  >
                    {t(choice.text)}
                  </button>
                );
              })}
            </div>
            {error ? (
              <p className="text-sm text-rose-900" role="alert">
                {error}
              </p>
            ) : null}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="ghost"
                disabled={index === 0}
                onClick={() => setIndex((value) => Math.max(0, value - 1))}
              >
                {t(appUi.back)}
              </Button>
              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={restart}>
                  {t(appUi.restart)}
                </Button>
                {index === questions.length - 1 ? (
                  <Button type="button" onClick={finish} disabled={pending}>
                    {pending ? t(appUi.scoring) : t(appUi.seeReport)}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={() => setIndex((value) => Math.min(questions.length - 1, value + 1))}
                  >
                    {t(appUi.next)}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
