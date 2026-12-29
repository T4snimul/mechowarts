import { beforeEach, expect, test, vi } from "vitest";

const state = vi.hoisted(() => ({ count: vi.fn(), kept: false }));
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: vi.fn() }));
vi.mock("@/lib/storage", () => ({
  storageReady: () => false,
  storageSize: vi.fn(),
}));
vi.mock("next/cache", () => ({
  unstable_cache: (load: () => Promise<unknown>) => async () => {
    state.kept = true;
    try {
      return await load();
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
  state.count.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

test("counts the Google accounts, with the limit of the keys in use", async () => {
  state.count.mockResolvedValue(7);
  vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "pk_test_x");
  expect((await loadUsage("clerk"))?.meters).toMatchObject([
    { used: 7, limit: 100 },
  ]);
  vi.stubEnv("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "pk_live_x");
  expect((await loadUsage("clerk"))?.meters).toMatchObject([
    { used: 7, limit: 50_000 },
  ]);
});

test("a service that is away or not connected leaves the page standing", async () => {
  state.count.mockRejectedValue(new Error("away"));
  vi.stubEnv("USAGE_VERCEL_TOKEN", "");
  vi.stubEnv("USAGE_NEON_KEY", "");
  expect(
    await Promise.all(
      (["clerk", "vercel", "neon", "cloudflare"] as const).map(loadUsage),
    ),
  ).toEqual([null, null, null, null]);
});
