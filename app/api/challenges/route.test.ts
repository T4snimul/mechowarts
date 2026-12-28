import { beforeEach, expect, it, vi } from "vitest";
import { challengeOptions } from "@/lib/challenges/data";
import { getScheduleAccess } from "@/lib/schedule/access";
import { GET } from "./route";

vi.mock("@/lib/schedule/access", () => ({ getScheduleAccess: vi.fn() }));
vi.mock("@/lib/challenges/data", () => ({
  challengeOptions: vi.fn(async () => ({ courses: [], classmates: [] })),
}));
beforeEach(() => void vi.clearAllMocks());

it("answers only somebody who is signed in, and is never kept", async () => {
  vi.mocked(getScheduleAccess).mockResolvedValueOnce(null);
  const closed = await GET();
  expect(closed.status).toBe(401);
  expect(challengeOptions).not.toHaveBeenCalled();

  const access = { ownSeries: "24" } as never;
  vi.mocked(getScheduleAccess).mockResolvedValueOnce(access);
  const open = await GET();
  expect(await open.json()).toEqual({ courses: [], classmates: [] });
  expect(challengeOptions).toHaveBeenCalledWith(access);
  expect(open.headers.get("cache-control")).toBe("private, no-store");
});
