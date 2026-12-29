import { beforeEach, expect, it, vi } from "vitest";
import { getScheduleAccess } from "@/lib/schedule/access";
import { ownCourses } from "@/lib/schedule/own-courses";
import { GET } from "./route";

vi.mock("@/lib/schedule/access", () => ({ getScheduleAccess: vi.fn() }));
vi.mock("@/lib/schedule/own-courses", () => ({
  ownCourses: vi.fn(async () => []),
}));
beforeEach(() => void vi.clearAllMocks());

it("answers only somebody who is signed in, and is never kept", async () => {
  vi.mocked(getScheduleAccess).mockResolvedValueOnce(null);
  const closed = await GET();
  expect(closed.status).toBe(401);
  expect(ownCourses).not.toHaveBeenCalled();

  const access = { ownSeries: "24" } as never;
  vi.mocked(getScheduleAccess).mockResolvedValueOnce(access);
  const open = await GET();
  expect(await open.json()).toEqual([]);
  expect(ownCourses).toHaveBeenCalledWith(access);
  expect(open.headers.get("cache-control")).toBe("private, no-store");
});
