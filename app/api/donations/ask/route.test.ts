import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "./route";

const state = vi.hoisted(() => ({
  access: null as object | null,
  session: null as object | null,
}));
vi.mock("@/lib/schedule/access", () => ({
  getScheduleAccess: async () => state.access,
}));
vi.mock("@/lib/focus/data", () => ({
  activeTimer: async () => ({ session: state.session, now: 0 }),
}));
vi.mock("@/lib/donations/data", () => ({
  loadDonations: async () => ({
    number: "01700000000",
    left: 190,
    own: [],
    votes: { neon: 1 },
    costs: [],
  }),
}));

beforeEach(() => {
  state.access = { studentId: "student:2408001" };
  state.session = null;
});

it("says what to ask for", async () => {
  const response = await GET();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    ask: { goal: "Neon Launch", left: 190, cost: 400 },
  });
});

it("does not ask during a focus session, or without an account", async () => {
  state.session = { id: "a" };
  expect((await GET()).status).toBe(204);
  state.access = null;
  expect((await GET()).status).toBe(401);
});
