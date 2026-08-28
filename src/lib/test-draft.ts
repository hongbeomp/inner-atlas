"use client";

import { useSyncExternalStore } from "react";

export const TEST_DRAFT_KEY = "inner-atlas-answers";

export type TestDraft = {
  index: number;
  answers: Record<string, number>;
};

const empty: TestDraft = { index: 0, answers: {} };
let draft: TestDraft = empty;
const listeners = new Set<() => void>();

function readStorage(): TestDraft {
  try {
    const raw = window.localStorage.getItem(TEST_DRAFT_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as TestDraft;
    return {
      index: typeof parsed.index === "number" ? parsed.index : 0,
      answers: parsed.answers ?? {},
    };
  } catch {
    return empty;
  }
}

function getClientDraft(): TestDraft {
  if (draft === empty) draft = readStorage();
  return draft;
}

function emit() {
  for (const listener of listeners) listener();
}

export function writeTestDraft(next: TestDraft) {
  draft = next;
  try {
    if (Object.keys(next.answers).length === 0) {
      window.localStorage.removeItem(TEST_DRAFT_KEY);
    } else {
      window.localStorage.setItem(TEST_DRAFT_KEY, JSON.stringify(next));
    }
  } catch {
    /* ignore */
  }
  emit();
}

export function clearTestDraft() {
  writeTestDraft(empty);
}

export function useTestDraft() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => getClientDraft(),
    () => empty,
  );
}

export function useHasTestDraft() {
  const current = useTestDraft();
  return Object.keys(current.answers).length > 0;
}
