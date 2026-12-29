import { beforeEach, expect, it, vi } from "vitest";
import { badgeAudience, shownBadges } from "./shown";

const mocks = vi.hoisted(() => ({
  donors: [] as string[],
  saved: [] as [roll: string, badge: string][],
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/donations/donors", () => ({
  namedDonors: async () => mocks.donors,
}));
// Writes the real SQL, and answers it from the rows above.
vi.mock("@/db", async () => {
  const { drizzle } = await import("drizzle-orm/pg-proxy");
  const db = drizzle(async (_query, params) => ({
    rows: mocks.saved.filter(
      ([roll, badge]) => params.includes(roll) && !params.includes(badge),
    ),
  }));
  return { getScheduleDb: () => db };
});

const [me, mate, junior, senior] = ["2408001", "2408002", "2508001", "2308001"];
const shares = (roll: string, visibility: string, fieldKey = "badges") => ({
  roll,
  fieldKey,
  visibility,
});
beforeEach(() => {
  mocks.donors = [];
  mocks.saved = [
    [mate, "champion"],
    [mate, "supporter"],
    [mate, "first-fit"],
    [senior, "titanium"],
  ];
});

it("keeps badges private until they are shared", async () => {
  expect(badgeAudience([])).toBe("private");
  expect(await shownBadges([], me)).toEqual(new Map());
  // Sharing the profile, or another detail, does not share the badges.
  const rows = [shares(mate, "public", "profile"), shares(mate, "private")];
  expect(await shownBadges(rows, me)).toEqual(new Map());
});

it("shows them to whom they were shared with, in the order of the list", async () => {
  const rows = [shares(mate, "series"), shares(senior, "series_and_juniors")];
  expect(await shownBadges(rows, me)).toEqual(
    new Map([
      [mate, ["first-fit", "champion"]],
      [senior, ["titanium"]],
    ]),
  );
  expect(await shownBadges(rows, junior)).toEqual(
    new Map([[senior, ["titanium"]]]),
  );
});

it("puts Supporter first, and only for donors who show it", async () => {
  mocks.donors = [mate, junior];
  expect(await shownBadges([shares(mate, "public")], me)).toEqual(
    new Map([
      [mate, ["supporter", "first-fit", "champion"]],
      [junior, ["supporter"]],
    ]),
  );
  // They have the badge, but asked not to show that they donated.
  mocks.donors = [];
  const shown = await shownBadges([shares(mate, "public")], me);
  expect(shown.get(mate)).not.toContain("supporter");
});
