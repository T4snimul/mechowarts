import { expect, it } from "vitest";
import { readStats, statKeys, writeStats } from "./stat-choice";

it("keeps the chosen numbers in their own order", () => {
  expect(readStats(undefined)).toEqual(["level", "league", "cgpa", "focus"]);
  expect(readStats("focus.cgpa.unknown")).toEqual(["cgpa", "focus"]);
  for (const some of [statKeys, ["today" as const], []])
    expect(readStats(writeStats(some))).toEqual(some);
});
