import type { ChallengeOptions } from "@/lib/challenges/data";

const FRESH = 60_000;
let kept: { at: number; options: Promise<ChallengeOptions> } | undefined;

async function ask(): Promise<ChallengeOptions> {
  const response = await fetch("/api/challenges");
  if (!response.ok) throw new Error("No answer.");
  return response.json();
}

/**
 * What there is to choose from in a new challenge. The button asks for it as
 * soon as somebody reaches for it, so the panel seldom has to wait, and the
 * pages that have the button don't load it for everyone.
 */
export function loadOptions() {
  if (kept && Date.now() - kept.at < FRESH) return kept.options;
  const now = { at: Date.now(), options: ask() };
  kept = now;
  // A failure is not kept, so the next try asks again.
  now.options.catch(() => {
    if (kept === now) kept = undefined;
  });
  return now.options;
}

/** For tests, which must not see the answer of the one before. */
export const forgetOptions = () => void (kept = undefined);
