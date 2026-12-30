import { afterEach, expect, it, vi } from "vitest";
import { hasPerks, shownSupporters } from "./donors";

const mocks = vi.hoisted(() => ({
  donors: [] as [roll: string, amount: number, hidden: boolean][],
}));
vi.mock("server-only", () => ({}));
// Writes the real SQL, and answers it from the rows above.
vi.mock("@/db", async () => {
  const { drizzle } = await import("drizzle-orm/pg-proxy");
  const db = drizzle(async (query, params) => ({
    rows: query.includes("group by")
      ? mocks.donors
      : ([
          { count: mocks.donors.filter(([r]) => params.includes(r)).length },
        ] as never[]),
  }));
  return { getScheduleDb: () => db };
});

const [admin, donor, other] = ["2408001", "2408002", "2408003"];
const asAdmin = () =>
  vi.stubEnv("SCHEDULE_ADMIN_EMAIL", admin + "@student.ruet.ac.bd");
afterEach(() => {
  vi.unstubAllEnvs();
  mocks.donors = [];
});

it("gives the perks to donors and the administrator, and nobody else", async () => {
  mocks.donors = [[donor, 100, false]];
  expect(await hasPerks(admin)).toBe(false);
  asAdmin();
  expect(await hasPerks(admin)).toBe(true);
  expect(await hasPerks(donor)).toBe(true);
  expect(await hasPerks(other)).toBe(false);
});

it("shows the badge of the administrator, unless they gave without a name", async () => {
  mocks.donors = [
    [donor, 100, false],
    [other, 50, true],
  ];
  expect(await shownSupporters()).toEqual([donor]);
  asAdmin();
  expect(await shownSupporters()).toEqual([donor, admin]);
  mocks.donors = [[admin, 20, true]];
  expect(await shownSupporters()).toEqual([]);
  mocks.donors = [[admin, 20, false]];
  expect(await shownSupporters()).toEqual([admin]);
});
