import { beforeEach, expect, it, vi } from "vitest";
import { goToIndex } from "@/lib/go-to/data";
import { getScheduleAccess } from "@/lib/schedule/access";
import { GET } from "./route";

vi.mock("@/lib/schedule/access", () => ({ getScheduleAccess: vi.fn() }));
vi.mock("@/lib/go-to/data", () => ({
  goToIndex: vi.fn(async () => ({ courses: [], next: [], found: [] })),
}));
beforeEach(() => void vi.clearAllMocks());

it("answers only somebody who is signed in, and is never kept", async () => {
  vi.mocked(getScheduleAccess).mockResolvedValueOnce(null);
  const closed = await GET();
  expect(closed.status).toBe(401);
  expect(goToIndex).not.toHaveBeenCalled();

  const access = { ownSeries: "24" } as never;
  vi.mocked(getScheduleAccess).mockResolvedValueOnce(access);
  const open = await GET();
  expect(await open.json()).toEqual({ courses: [], next: [], found: [] });
  expect(goToIndex).toHaveBeenCalledWith(access);
  expect(open.headers.get("cache-control")).toBe("private, no-store");
});
