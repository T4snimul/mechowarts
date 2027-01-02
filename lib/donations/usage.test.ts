import { afterEach, beforeEach, expect, test, vi } from "vitest";

const state = vi.hoisted(() => ({
  count: vi.fn(),
  kept: false,
  answers: new Map<string, unknown>(),
}));
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: vi.fn() }));
vi.mock("@/lib/storage", () => ({
  storageReady: () => false,
  storageSize: vi.fn(),
}));
// Simulate a stale cache: an answer that was kept is given for ever, however old it is.
vi.mock("next/cache", () => ({
  unstable_cache:
    (load: () => Promise<unknown>, parts: string[]) => async () => {
      const key = JSON.stringify(parts);
      if (state.answers.has(key)) return state.answers.get(key);
      state.kept = true;
      try {
        const answer = await load();
        state.answers.set(key, answer);
        return answer;
      } finally {
        state.kept = false;
      }
    },
}));
vi.mock("@clerk/nextjs/server", () => ({
  // What Next does when the headers are read inside an answer that is kept.
  clerkClient: async () => {
    if (state.kept) throw new Error("used `headers()` inside unstable_cache()");
    return { users: { getCount: state.count } };
  },
  createClerkClient: () => ({ users: { getCount: state.count } }),
}));

import { loadUsage } from "./usage";

beforeEach(() => {
  vi.unstubAllEnvs();
  vi.stubEnv("GUEST_DEMO", "");
  vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "pk_test_x");
  state.count.mockReset();
  state.answers.clear();
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.useRealTimers();
});

test("never compares lifetime accounts to monthly retained users", async () => {
  state.count.mockResolvedValue(7);
  vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "pk_test_x");
  expect((await loadUsage("clerk"))?.meters).toMatchObject([
    { used: 7, limit: 100 },
  ]);
  state.answers.clear();
  vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "pk_live_x");
  expect(await loadUsage("clerk")).toBeNull();
  expect(state.count).toHaveBeenCalledTimes(1);
});

test("a service that is away or not connected leaves the page standing", async () => {
  state.count.mockRejectedValue(new Error("away"));
  vi.stubEnv("USAGE_NEON_KEY", "");
  expect(
    await Promise.all(
      (["clerk", "render", "neon", "cloudflare"] as const).map(loadUsage),
    ),
  ).toEqual([null, null, null, null]);
});

test("asks again after half an hour, and at once in a new deployment", async () => {
  vi.useFakeTimers({ now: new Date("2027-01-01T10:01:00Z") });
  const used = async () => (await loadUsage("clerk"))?.meters[0].used;
  state.count.mockResolvedValue(7);
  expect(await used()).toBe(7);
  state.count.mockResolvedValue(8);
  vi.setSystemTime(new Date("2027-01-01T10:29:00Z"));
  expect(await used()).toBe(7);
  vi.setSystemTime(new Date("2027-01-01T10:31:00Z"));
  expect(await used()).toBe(8);
  state.count.mockResolvedValue(9);
  vi.stubEnv("RENDER_GIT_COMMIT", "dpl_new");
  expect(await used()).toBe(9);
});
