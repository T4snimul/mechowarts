import { beforeEach, expect, it, vi } from "vitest";
import { cookies } from "next/headers";
import { getScheduleAccess, type ScheduleAccess } from "./access";
import {
  dashboardEditing,
  getDashboardAccess,
  toggleDashboardEdit,
} from "./dashboard-access";

vi.mock("server-only", () => ({}));
vi.mock("./access", () => ({ getScheduleAccess: vi.fn() }));
vi.mock("next/headers", () => ({ cookies: vi.fn() }));

const student = {
  isAdmin: false,
  editableSeries: [],
  contentSeries: [],
} as unknown as ScheduleAccess;
const set = vi.fn();
beforeEach(() => {
  let value: string | undefined;
  set.mockReset().mockImplementation((_key, next) => {
    value = next;
  });
  vi.mocked(cookies).mockResolvedValue({
    get: () => value && { value },
    set,
  } as unknown as Awaited<ReturnType<typeof cookies>>);
});

it.each([
  ["administrator", true, ["23", "24"], ["23", "24"]],
  ["representative", false, ["24"], ["24"]],
  ["content manager", false, [], ["23"]],
  ["both roles", false, ["24"], ["23", "24"]],
] as const)(
  "toggles only the assigned controls for a %s",
  async (_, isAdmin, editable, content) => {
    const access = {
      ...student,
      isAdmin,
      editableSeries: [...editable],
      contentSeries: [...content],
    };
    vi.mocked(getScheduleAccess).mockResolvedValue(access);
    const jar = await cookies();
    expect(dashboardEditing(access, jar)).toBe(false);
    const off = await getDashboardAccess();
    expect(off).toMatchObject({
      isAdmin: false,
      readsAll: isAdmin,
      editableSeries: [],
      contentSeries: [],
    });
    await toggleDashboardEdit();
    expect(dashboardEditing(access, jar)).toBe(true);
    expect(await getDashboardAccess()).toEqual(access);
    await toggleDashboardEdit();
    expect(await getDashboardAccess()).toEqual(off);
  },
);

it("does not offer a switch or grant permissions without an editing role", async () => {
  for (const access of [null, student]) {
    vi.mocked(getScheduleAccess).mockResolvedValue(access);
    expect(dashboardEditing(access, await cookies())).toBeUndefined();
    await toggleDashboardEdit();
    expect(await getDashboardAccess()).toEqual(access);
  }
  expect(set).not.toHaveBeenCalled();
});
