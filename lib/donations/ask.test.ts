import { expect, it } from "vitest";
import { progressWords, whatToAsk } from "./ask";
import { upgradeOf } from "./upgrades";

const now = new Date("2026-12-29T12:00:00Z");
const ago = (days: number) => new Date(now.getTime() - days * 86_400_000);
const next = upgradeOf("neon");
const open = { number: "01700000000", left: 190, own: [] };

it("asks for what the next upgrade still needs", () => {
  const ask = whatToAsk(open, next, now);
  expect(progressWords(ask!)).toBe("190 of 400 taka for Neon Launch");
  expect(whatToAsk({ ...open, left: -50 }, next, now)?.left).toBe(0);
});

it("does not ask without a reason", () => {
  expect(whatToAsk({ ...open, number: null }, next, now)).toBeNull();
  expect(whatToAsk({ ...open, left: 400 }, next, now)).toBeNull();
  expect(whatToAsk(open, undefined, now)).toBeNull();
});

it("leaves alone whoever gave in the last 60 days", () => {
  const own = (state: string, days: number) => ({
    ...open,
    own: [{ state, at: ago(days) }],
  });
  expect(whatToAsk(own("verified", 59), next, now)).toBeNull();
  expect(whatToAsk(own("waiting", 1), next, now)).toBeNull();
  expect(whatToAsk(own("verified", 61), next, now)).not.toBeNull();
  expect(whatToAsk(own("refused", 1), next, now)).not.toBeNull();
});
