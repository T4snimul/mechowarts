// @vitest-environment jsdom
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ComponentProps } from "react";
import DashboardShell from "./dashboard-shell";
import { rank } from "./go-to";
import { forgetCourses } from "./go-to-courses";

vi.mock("@/lib/roll-actions", () => ({ rollLogout: vi.fn() }));
vi.mock("@/lib/notifications/actions", () => ({
  savePushSubscription: vi.fn(),
  removePushSubscription: vi.fn(),
  sendTestNotification: vi.fn(),
  updateNotifications: vi.fn(),
}));
vi.mock("@/lib/schedule/attendance-action", () => ({
  recordAttendance: vi.fn(),
}));
vi.mock("@/lib/schedule/actions", () => ({
  savePrivateResultAction: vi.fn(),
}));
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme: vi.fn() }),
}));
const route = vi.hoisted(() => ({ path: "", query: "", push: vi.fn() }));
vi.mock("next/navigation", () => ({
  usePathname: () => route.path,
  useRouter: () => ({ refresh: vi.fn(), push: route.push }),
  useSearchParams: () => new URLSearchParams(route.query),
}));

const courses = [
  { code: "EEE 2297", title: "Control Systems", type: "theory" },
  { code: "MTE 2206", title: "Instrumentation Sessional", type: "lab" },
];
const answer = vi.fn<() => Promise<Response>>();
const asked = vi.fn();
beforeAll(() => {
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
beforeEach(() => {
  vi.clearAllMocks();
  forgetCourses();
  route.path = "/dashboard";
  route.query = "";
  answer.mockImplementation(async () => Response.json(courses));
  vi.stubGlobal("fetch", (url: string) => {
    if (url !== "/api/courses")
      return Promise.resolve(Response.json({ now: 0, notes: [] }));
    asked();
    return answer();
  });
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const show = (props: Partial<ComponentProps<typeof DashboardShell>> = {}) => {
  render(
    <DashboardShell
      profile={null}
      can={{ managers: false, content: false, admin: false }}
      {...props}
    >
      {props.children ?? <p>Today</p>}
    </DashboardShell>,
  );
  return userEvent.setup({ pointerEventsCheck: 0 });
};
const dialog = () => screen.findByRole("dialog", { name: "Go to" });
const options = () =>
  screen.getAllByRole("option").map((option) => option.textContent);
const chosen = () => screen.getByRole("option", { selected: true }).textContent;

it("opens with Ctrl K, starts at the student's courses, and goes there", async () => {
  const user = show();
  // Nobody who does not use it loads anything for it.
  expect(asked).not.toHaveBeenCalled();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  await screen.findByRole("option", { name: /Control Systems/ });
  expect(options().slice(0, 3)).toEqual([
    "Control SystemsEEE 2297",
    "Instrumentation SessionalMTE 2206",
    "Today",
  ]);
  expect(chosen()).toBe("Control SystemsEEE 2297");
  await user.keyboard("{ArrowDown}{Enter}");
  expect(route.push).toHaveBeenCalledWith(
    "/dashboard/sessionals?course=MTE%202206",
  );
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("finds a course by its code, and a page by what it is for", async () => {
  const user = show();
  await user.keyboard("{Meta>}k{/Meta}");
  await dialog();
  await screen.findByRole("option", { name: /Control Systems/ });
  const input = screen.getByRole("combobox", { name: "Page or course" });
  await user.type(input, "eee2297");
  expect(options()).toEqual(["Control SystemsEEE 2297"]);
  await user.clear(input);
  await user.type(input, "cgpa");
  expect(options()).toEqual(["All semestersYour results and your CGPA"]);
  await user.keyboard("{Enter}");
  expect(route.push).toHaveBeenCalledWith("/dashboard/semesters");
});

it("says when nothing is found, and closes with the same keys", async () => {
  const user = show();
  const row = within(
    screen.getAllByRole("navigation", { name: "Main menu" })[0],
  ).getByRole("button", { name: "Go to a page or course" });
  await user.click(row);
  await dialog();
  await user.type(screen.getByRole("combobox"), "zzz");
  expect(screen.getByText("No page or course has that name.")).toBeTruthy();
  await user.keyboard("{Control>}k{/Control}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await waitFor(() => expect(document.activeElement).toBe(row));
});

it("does not move the choice of somebody who already typed", async () => {
  let come: (answer: Response) => void = () => {};
  answer.mockReturnValue(new Promise((resolve) => (come = resolve)));
  const user = show();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  expect(screen.getByText("Loading your courses…")).toBeTruthy();
  await user.type(screen.getByRole("combobox"), "to");
  expect(chosen()).toBe("Today");
  come(Response.json(courses));
  await waitFor(() =>
    expect(screen.queryByText("Loading your courses…")).toBeNull(),
  );
  expect(chosen()).toBe("Today");
});

it("still finds pages when the courses can't be loaded, and asks again", async () => {
  answer.mockResolvedValueOnce(new Response(null, { status: 500 }));
  const user = show();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  expect(await screen.findByText(/could not be loaded/)).toBeTruthy();
  expect(screen.getByRole("option", { name: /Leagues/ })).toBeTruthy();
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await user.keyboard("{Control>}k{/Control}");
  expect(
    await screen.findByRole("option", { name: /Control Systems/ }),
  ).toBeTruthy();
});

it("shows the admin pages only to people who can open them", async () => {
  const user = show();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  expect(screen.queryByRole("option", { name: /Course teachers/ })).toBeNull();
  expect(screen.getByRole("option", { name: /My profile/ })).toBeTruthy();
  cleanup();
  const manager = show({
    can: { managers: true, content: false, admin: false },
  });
  await manager.keyboard("{Control>}k{/Control}");
  await dialog();
  expect(screen.getByRole("option", { name: /Course teachers/ })).toBeTruthy();
  expect(screen.queryByRole("option", { name: /^Questions/ })).toBeNull();
});

it("only offers guests what is open to them, and asks for no courses", async () => {
  const user = show({ guest: true });
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  const found = options().join();
  expect(found).toContain("Theories");
  for (const closed of ["Chat", "Students", "Question bank", "My profile"])
    expect(found).not.toContain(closed);
  expect(asked).not.toHaveBeenCalled();
});

it("stays closed over a running test and over another dialog", async () => {
  show({ children: <div data-test-running>Question 1</div> });
  const press = () =>
    fireEvent.keyDown(document.body, { key: "k", ctrlKey: true });
  // Not taken from the browser either.
  expect(press()).toBe(true);
  expect(screen.queryByRole("dialog")).toBeNull();
  cleanup();
  show({ children: <div role="dialog">Edit class</div> });
  expect(press()).toBe(true);
  expect(screen.getAllByRole("dialog")).toHaveLength(1);
});

it("opens with the same key on a Bangla keyboard, and not with others", async () => {
  show();
  const press = (init: KeyboardEventInit) =>
    fireEvent.keyDown(document.body, init);
  expect(press({ key: "k", code: "KeyK" })).toBe(true);
  expect(press({ key: "K", code: "KeyK", ctrlKey: true, shiftKey: true })).toBe(
    true,
  );
  // Where another letter is on that key, that letter counts.
  expect(press({ key: "t", code: "KeyK", ctrlKey: true })).toBe(true);
  expect(press({ key: "ক", code: "KeyK", ctrlKey: true })).toBe(false);
  await dialog();
});

it("is behind the picture on phones, which has the focus again afterwards", async () => {
  const user = show();
  const picture = screen.getByRole("button", {
    name: "Your profile and stats",
  });
  await user.click(picture);
  await user.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: "Go to a page or course",
    }),
  );
  const goTo = await dialog();
  await waitFor(() => expect(goTo.contains(document.activeElement)).toBe(true));
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await waitFor(() => expect(document.activeElement).toBe(picture));
});

it("switches between routine boards without loading, and keeps the semester", async () => {
  route.path = "/dashboard/schedule/exam-schedule";
  route.query = "series=24&semester=s1&board=classes";
  const move = vi.spyOn(window.history, "pushState");
  const user = show();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  await user.type(screen.getByRole("combobox"), "lab finals{Enter}");
  expect(move).toHaveBeenCalledWith(
    null,
    "",
    "/dashboard/schedule/exam-schedule?series=24&semester=s1&board=lab-finals",
  );
  expect(route.push).not.toHaveBeenCalled();
  move.mockRestore();
});

it("puts names before descriptions", () => {
  const about = ["Where graduates work, on a map"];
  expect(rank("cal", "Calendar", [])).toBe(1);
  expect(rank("sys con", "Control Systems", [])).toBe(1);
  expect(rank("cal", "Electrical Machines", [])).toBe(0.7);
  expect(rank("map", "Alumni", about)).toBe(0.4);
  expect(rank("alumni map", "Alumni", about)).toBe(0.4);
  expect(rank("exam", "Alumni", about)).toBe(0);
});
