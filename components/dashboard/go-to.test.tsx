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
import { prepare, rank } from "./go-to-find";
import { forgetIndex } from "./go-to-index";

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
const setTheme = vi.hoisted(() => vi.fn());
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme }),
}));
const route = vi.hoisted(() => ({ path: "", query: "", push: vi.fn() }));
vi.mock("next/navigation", () => ({
  usePathname: () => route.path,
  useRouter: () => ({ refresh: vi.fn(), push: route.push }),
  useSearchParams: () => new URLSearchParams(route.query),
}));

const lesson = (title: string, course = "Control Systems", other = false) => ({
  kind: "lesson",
  title,
  detail: course + " · 8 min",
  words: "EEE 2297 Laplace transform",
  code: "EEE 2297",
  href:
    "/dashboard/theories?course=EEE%202297&lesson=" +
    title.toLowerCase().replaceAll(" ", "-"),
  ...(other && { other }),
});
const found = {
  courses: [
    { id: "c1", code: "EEE 2297", title: "Control Systems", type: "theory" },
    {
      id: "c2",
      code: "MTE 2206",
      title: "Instrumentation Sessional",
      type: "lab",
    },
  ],
  next: [] as object[],
  found: [
    lesson("Old root locus", "Signals", true),
    lesson("Root locus rules"),
    ...[1, 2, 3, 4, 5].map((n) => lesson("Bode plot " + n)),
    {
      kind: "material",
      title: "Lecture 4",
      detail: "Slides · Control Systems",
      words: "EEE 2297",
      code: "EEE 2297",
      url: "https://drive.google.com/file/d/abc/preview",
    },
    {
      kind: "person",
      title: "Rafi Karim",
      detail: "Message · 2408031",
      words: "student chat 24-08-031",
      href: "/dashboard/chat?thread=2408031",
    },
  ],
};
const answer = vi.fn<() => Promise<Response>>();
const asked = vi.fn();
beforeAll(() => {
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
beforeEach(() => {
  vi.clearAllMocks();
  forgetIndex();
  localStorage.clear();
  route.path = "/dashboard";
  route.query = "";
  answer.mockImplementation(async () => Response.json(found));
  vi.stubGlobal("fetch", (url: string) => {
    if (url !== "/api/go-to")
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
  const input = screen.getByRole("combobox", { name: "What to find" });
  await user.type(input, "eee2297");
  expect(options()[0]).toBe("Control SystemsEEE 2297");
  await user.clear(input);
  await user.type(input, "cgpa");
  expect(options()[0]).toBe("All semestersYour results and your CGPA");
  await user.keyboard("{Enter}");
  expect(route.push).toHaveBeenCalledWith("/dashboard/semesters");
});

it("says when nothing is found, and closes with the same keys", async () => {
  const user = show();
  const row = within(
    screen.getAllByRole("navigation", { name: "Main menu" })[0],
  ).getByRole("button", { name: "Go to a lesson, course, person or page" });
  await user.click(row);
  await dialog();
  await user.type(screen.getByRole("combobox"), "zzz");
  expect(await screen.findByText("Nothing here is called “zzz”.")).toBeTruthy();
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
  expect(
    screen.getByText("Loading your lessons, courses and people…"),
  ).toBeTruthy();
  await user.type(screen.getByRole("combobox"), "to");
  expect(chosen()).toBe("Today");
  come(Response.json(found));
  await waitFor(() =>
    expect(
      screen.queryByText("Loading your lessons, courses and people…"),
    ).toBeNull(),
  );
  expect(chosen()).toBe("Today");
});

it("still finds pages when the courses can't be loaded, and asks again", async () => {
  answer.mockResolvedValueOnce(new Response(null, { status: 500 }));
  const user = show();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  expect(await screen.findByText(/could not be loaded/)).toBeTruthy();
  expect(screen.getByRole("option", { name: /^Leagues/ })).toBeTruthy();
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
  expect(screen.getByRole("option", { name: /^Profile/ })).toBeTruthy();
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
  expect(found).toContain("All courses");
  for (const closed of ["Chat", "Students", "Question bank", "Profile"])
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

it("is in the top bar on phones, which has the focus again afterwards", async () => {
  const user = show();
  const field = within(screen.getByRole("banner")).getByRole("button", {
    name: "Go to a lesson, course, person or page",
  });
  await user.click(field);
  const goTo = await dialog();
  await waitFor(() => expect(goTo.contains(document.activeElement)).toBe(true));
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await waitFor(() => expect(document.activeElement).toBe(field));
});

const openAnd = async (text: string) => {
  const user = show();
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  await screen.findByRole("option", { name: /Control Systems/ });
  const input = screen.getByRole("combobox");
  if (text) await user.type(input, text);
  return { user, input };
};

it("finds a lesson by its name or topic, this semester's first", async () => {
  const { user, input } = await openAnd("root loc");
  expect(options().slice(0, 2)).toEqual([
    "Root locus rulesControl Systems · 8 min",
    "Old root locusSignals · 8 min",
  ]);
  await user.clear(input);
  await user.type(input, "laplace");
  expect(screen.getAllByRole("option", { name: /8 min/ })).toHaveLength(4);
  await user.clear(input);
  await user.type(input, "root locus r{Enter}");
  expect(route.push).toHaveBeenCalledWith(
    "/dashboard/theories?course=EEE%202297&lesson=root-locus-rules",
  );
});

it("shows the best few of a group, and the rest after one more press", async () => {
  const { user } = await openAnd("bode");
  expect(screen.getAllByRole("option", { name: /Bode/ })).toHaveLength(4);
  await user.click(screen.getByRole("option", { name: "Show all 5" }));
  expect(screen.getAllByRole("option", { name: /Bode/ })).toHaveLength(5);
  expect(chosen()).toContain("Bode plot 4");
});

it("finds a person by roll, and a part of a course by its name", async () => {
  const { user, input } = await openAnd("2408031");
  expect(options()[0]).toContain("Rafi Karim");
  await user.clear(input);
  await user.type(input, "control");
  expect(options().join()).not.toContain("Materials, ");
  await user.type(input, " slides{Enter}");
  expect(route.push).toHaveBeenCalledWith(
    "/dashboard/theories?course=EEE%202297&tab=materials",
  );
});

it("opens a slide in a new tab, and keeps the last things on the device", async () => {
  const away = vi.spyOn(window, "open").mockReturnValue(null);
  const { user } = await openAnd("lecture 4{Enter}");
  expect(away).toHaveBeenCalledWith(
    "https://drive.google.com/file/d/abc/preview",
    "_blank",
    "noopener,noreferrer",
  );
  expect(route.push).not.toHaveBeenCalled();
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  expect(options()[0]).toContain("Lecture 4");
  await user.click(screen.getByRole("option", { name: "Clear this list" }));
  expect(options().join()).not.toContain("Lecture 4");
  expect(localStorage).toHaveLength(0);
  away.mockRestore();
});

it("works out a sum, and copies it", async () => {
  const { user } = await openAnd("12*12");
  expect(chosen()).toContain("= 144");
  await user.keyboard("{Enter}");
  expect(await screen.findByText("Copied")).toBeTruthy();
  expect(await navigator.clipboard.readText()).toBe("144");
  expect(screen.getByRole("dialog")).toBeTruthy();
});

it("starts at the next class, without what is over", async () => {
  const coming = (title: string, ends: number) => ({
    title,
    detail: "Class · 10:50 – 11:40 AM",
    href: "/dashboard/theories?course=" + title,
    code: "EEE 2297",
    ends,
  });
  answer.mockImplementation(async () =>
    Response.json({
      ...found,
      next: [
        coming("Over", Date.now() - 1000),
        coming("Machines", Date.now() + 3_600_000),
      ],
    }),
  );
  await openAnd("");
  expect(options()[0]).toContain("Machines");
  expect(options().join()).not.toContain("Over");
  await waitFor(() => expect(chosen()).toContain("Machines"));
});

it("turns dark mode on, and searches the questions for the rest", async () => {
  const { user } = await openAnd("dark mode{Enter}");
  expect(setTheme).toHaveBeenCalledWith("dark");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  await user.keyboard("{Control>}k{/Control}");
  await dialog();
  await user.type(screen.getByRole("combobox"), "nyquist{Enter}");
  expect(route.push).toHaveBeenCalledWith("/dashboard/questions?q=nyquist");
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
  const score = (search: string, title: string, ...others: string[]) =>
    rank(search, prepare(title, others));
  const about = "Where graduates work, on a map";
  const order = [
    score("calendar", "Calendar"),
    score("cal", "Calendar"),
    score("sys con", "Control Systems"),
    score("cs", "Control Systems"),
    score("cal", "Electrical Machines"),
    score("alumni map", "Alumni", about),
  ];
  expect(order).toEqual(order.toSorted((a, b) => b - a));
  expect(new Set(order).size).toBe(order.length);
  expect(score("map", "Alumni", about)).toBeGreaterThan(0);
  expect(score("opamp", "The op-amp")).toBeGreaterThan(0);
  expect(score("০৮", "2408031")).toBeGreaterThan(0);
  expect(score("exam", "Alumni", about)).toBe(0);
  expect(score("?", "Alumni", about)).toBe(0);
});
