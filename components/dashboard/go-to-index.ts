import type { GoToIndex } from "@/lib/go-to/types";

/** What can be found rarely changes, so an answer is good for a while. */
const FRESH = 10 * 60_000;
let kept: { at: number; index: Promise<GoToIndex> } | undefined;

async function ask(): Promise<GoToIndex> {
  const response = await fetch("/api/go-to");
  if (!response.ok) throw new Error("No answer.");
  return response.json();
}

/** What to find. Nobody who does not use "Go to" loads it. */
export function loadIndex() {
  if (kept && Date.now() - kept.at < FRESH) return kept.index;
  const now = { at: Date.now(), index: ask() };
  kept = now;
  // A failure is not kept, so the next time asks again.
  now.index.catch(() => {
    if (kept === now) kept = undefined;
  });
  return now.index;
}

/** For tests, which must not see the answer of the one before. */
export const forgetIndex = () => void (kept = undefined);
