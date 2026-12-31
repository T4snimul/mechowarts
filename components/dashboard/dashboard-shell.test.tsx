// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { startTransition, type ComponentProps } from "react";
import { userEvent } from "@testing-library/user-event";
import Toolbar, { ToolbarActions } from "@/components/shared/toolbar";
import DashboardShell from "./dashboard-shell";
import { places } from "./places";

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
const navigate = vi.fn<() => Promise<void>>();
vi.mock("next/link", () => ({
  default: ({
    onNavigate,
    ...props
  }: Omit<ComponentProps<"a">, "onNavigate"> & {
    onNavigate?: (event: { preventDefault: () => void }) => void;
  }) => (
    <a
      {...props}
      onClick={(event) => {
        props.onClick?.(event);
        event.preventDefault();
        let stopped = false;
        onNavigate?.({ preventDefault: () => (stopped = true) });
        if (!stopped) startTransition(() => navigate());
      }}
    />
  ),
}));
const leave = vi.hoisted(() => ({ google: vi.fn(), roll: vi.fn() }));
vi.mock("@clerk/nextjs", () => ({
  useClerk: () => ({ signOut: leave.google }),
}));
vi.mock("@/lib/roll-actions", () => ({ rollLogout: leave.roll }));
const setTheme = vi.hoisted(() => vi.fn());
vi.mock("next-themes", () => ({
  useTheme: () => ({ resolvedTheme: "light", setTheme }),
}));
const route = vi.hoisted(() => ({ path: "", query: "" }));
vi.mock("next/navigation", () => ({
  usePathname: () => route.path,
  useRouter: () => ({ refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(route.query),
}));

beforeEach(() => {
  route.path = "/dashboard/schedule/class-routine";
  route.query = "";
  vi.clearAllMocks();
  vi.stubGlobal("fetch", async () => Response.json({ now: 0, notes: [] }));
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

type Props = Partial<ComponentProps<typeof DashboardShell>>;
const shell = (props: Props = {}) => (
  <DashboardShell
    profile={null}
    can={{ managers: false, content: false, admin: false }}
    {...props}
  >
    {props.children ?? <p>Schedule content</p>}
  </DashboardShell>
);
const rollStudent = {
  id: "roll:1",
  fullName: "Md. Arif Hasan",
  email: "",
  imageUrl: "",
  roll: "2408001",
};
// jsdom has no screen size, so the side menu and the bottom bar are both in
// the page. The first is the desktop one.
const menus = () => screen.getAllByRole("navigation", { name: "Main menu" });
const tabs = () =>
  within(screen.getByRole("navigation", { name: "Calendar pages" }));

it("offers the same five places on large and small screens", () => {
  render(shell());
  expect(menus()).toHaveLength(2);
  for (const menu of menus()) {
    expect(
      within(menu)
        .getAllByRole("link")
        .map((link) => link.textContent)
        .slice(0, 5),
    ).toEqual(["Today", "Courses", "Practice", "Calendar", "People"]);
    expect(
      within(menu)
        .getByRole("link", { name: "Calendar" })
        .getAttribute("aria-current"),
    ).toBe("page");
  }
});

it("opens your profile from the sidebar's foot and the phone's top bar", async () => {
  route.path = "/dashboard/profile";
  render(shell({ profile: rollStudent }));
  const own = within(menus()[0]).getByRole("link", { name: /^Profile/ });
  expect(own.textContent).toContain("Md. Arif Hasan2408001");
  expect(own.getAttribute("aria-current")).toBe("page");
  const bar = within(screen.getByRole("banner"));
  const you = bar.getByRole("button", { name: "Your profile and stats" });
  expect(you.className).toContain("lg:hidden");
  await userEvent.setup().click(you);
  const link = within(screen.getByRole("dialog")).getByRole("link");
  expect(link.getAttribute("href")).toBe("/dashboard/profile");
  expect(
    within(menus()[1]).queryByRole("link", { name: /Profile/ }),
  ).toBeNull();
  cleanup();
  // A Google account shows its email instead.
  const email = "2408001@student.ruet.ac.bd";
  render(shell({ profile: { ...rollStudent, roll: undefined, email } }));
  expect(within(menus()[0]).getByText(email)).toBeTruthy();
});

it("signs out from the sidebar's foot and behind your picture on phones", async () => {
  const user = userEvent.setup();
  render(shell({ profile: rollStudent }));
  await user.click(
    within(menus()[0]).getByRole("button", { name: "Sign out" }),
  );
  expect(leave.roll).toHaveBeenCalledTimes(1);
  await user.click(
    screen.getByRole("button", { name: "Your profile and stats" }),
  );
  await user.click(
    within(screen.getByRole("dialog")).getByRole("button", {
      name: "Sign out",
    }),
  );
  expect(leave.roll).toHaveBeenCalledTimes(2);
  expect(leave.google).not.toHaveBeenCalled();
  cleanup();
  const email = "2408001@student.ruet.ac.bd";
  render(shell({ profile: { ...rollStudent, roll: undefined, email } }));
  await user.click(
    within(menus()[0]).getByRole("button", { name: "Sign out" }),
  );
  expect(leave.google).toHaveBeenCalledWith({ redirectUrl: "/sign-in" });
  cleanup();
  render(shell({ profile: rollStudent, guest: true }));
  expect(
    within(menus()[0]).queryByRole("button", { name: "Sign out" }),
  ).toBeNull();
});

it("keeps your numbers in the sidebar, and behind your picture on phones", async () => {
  const user = userEvent.setup();
  const stats = {
    level: 7,
    xp: 2360,
    done: 260,
    size: 700,
    tier: 2,
    place: 3,
    weekXp: 340,
    cgpa: 362,
    focusMinutes: 200,
    focusToday: 25,
  };
  const draw = (props: Props) =>
    act(async () => {
      render(shell({ profile: rollStudent, ...props }));
    });
  const rows = (list: HTMLElement) =>
    within(list)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
  const side = () =>
    within(menus()[0]).getByRole("list", { name: "Your stats" });

  await draw({ stats: Promise.resolve(stats) });
  // One number until they choose more.
  expect(rows(side())).toEqual([["Level 72,360 XP", "/dashboard/profile"]]);
  cleanup();

  await draw({
    stats: Promise.resolve(stats),
    defaultStats: ["level", "league", "cgpa", "focus"],
  });
  const all = [
    ["Level 72,360 XP", "/dashboard/profile"],
    ["League3rd in Steel", "/dashboard/leagues"],
    ["CGPA3.62", "/dashboard/semesters"],
    ["Focus this week3 h 20 min", "/dashboard/pomodoro/stats"],
  ];
  expect(rows(side())).toEqual(all);
  const you = screen.getByRole("button", { name: "Your profile and stats" });
  expect(you.textContent).toContain("Level 7");
  await user.click(you);
  const panel = within(screen.getByRole("dialog"));
  expect(rows(panel.getByRole("list", { name: "Your stats" }))).toEqual(all);
  await user.keyboard("{Escape}");
  // A narrow sidebar has no room for them, and keeps the switches.
  await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
  const narrow = within(menus()[0]);
  expect(narrow.queryByRole("list", { name: "Your stats" })).toBeNull();
  expect(
    narrow.queryByRole("button", { name: "Choose your stats" }),
  ).toBeNull();
  expect(narrow.getByRole("switch", { name: "Dark mode" })).toBeTruthy();
  await user.click(screen.getByRole("button", { name: "Expand sidebar" }));
  expect(rows(side())).toEqual(all);
  cleanup();

  const fresh = { ...stats, tier: 1, place: undefined, cgpa: undefined };
  await draw({
    stats: Promise.resolve(fresh),
    defaultStats: ["league", "cgpa"],
  });
  expect(rows(side()).map(([text]) => text)).toEqual(
    expect.arrayContaining(["LeagueAluminium", "CGPANo results yet"]),
  );
  cleanup();

  // The menu is there without them.
  await draw({ stats: Promise.resolve(null) });
  expect(screen.queryByRole("list", { name: "Your stats" })).toBeNull();
  expect(within(menus()[0]).getByRole("link", { name: "People" })).toBeTruthy();
});

it("lets a student choose which numbers stay in view", async () => {
  const user = userEvent.setup();
  const stats = Promise.resolve({
    level: 7,
    xp: 2360,
    done: 260,
    size: 700,
    tier: 2,
    place: 3,
    weekXp: 340,
    cgpa: 362,
    focusMinutes: 200,
    focusToday: 25,
  });
  await act(async () => {
    render(shell({ profile: rollStudent, stats, defaultStats: ["level"] }));
  });
  const side = within(menus()[0]);
  const kept = vi.spyOn(document, "cookie", "set");
  const shown = () =>
    within(side.getByRole("list", { name: "Your stats" }))
      .getAllByRole("link")
      .map((link) => link.textContent);
  expect(shown()).toEqual(["Level 72,360 XP"]);
  const you = screen.getByRole("button", { name: "Your profile and stats" });
  expect(you.textContent).toContain("Level 7");

  await user.click(side.getByRole("button", { name: "Choose your stats" }));
  const box = (name: string) => screen.getByRole("checkbox", { name });
  await user.click(box("Focus today"));
  await user.click(box("XP this week"));
  await user.click(box("Level and XP"));
  expect(shown()).toEqual(["XP this week340", "Focus today25 min"]);
  // The level is not on the picture either.
  expect(you.textContent).not.toContain("Level 7");
  expect(kept.mock.lastCall?.[0]).toMatch(/^sidebar-stats=week\.today;/);

  await user.click(box("Focus today"));
  await user.click(box("XP this week"));
  expect(kept.mock.lastCall?.[0]).toMatch(/^sidebar-stats=none;/);
  expect(side.queryByRole("list", { name: "Your stats" })).toBeNull();
  // The way back stays.
  expect(side.getByRole("button", { name: "Choose your stats" })).toBeTruthy();
});

it("keeps dark mode and editing controls within reach of every page", async () => {
  const user = userEvent.setup();
  render(shell({ profile: rollStudent }));
  const side = () => within(menus()[0]);
  await user.click(side().getByRole("switch", { name: "Dark mode" }));
  expect(setTheme).toHaveBeenCalledWith("dark");
  // Students without an editing role have no switch.
  expect(side().queryByRole("switch", { name: "Editing controls" })).toBeNull();
  cleanup();

  const toggleEditing = vi.fn(async () => {});
  render(shell({ profile: rollStudent, editing: false, toggleEditing }));
  const admin = side().getByRole("switch", { name: "Editing controls" });
  expect(admin.getAttribute("aria-checked")).toBe("false");
  expect(admin.textContent).toBe("");
  expect(admin.querySelector("svg.lucide-shield")).toBeTruthy();
  await user.hover(admin);
  expect((await screen.findByRole("tooltip")).textContent).toBe(
    "Show editing controls for your role",
  );
  await user.click(admin);
  expect(toggleEditing).toHaveBeenCalledTimes(1);
  // Phones have them behind the student's picture.
  await user.click(
    screen.getByRole("button", { name: "Your profile and stats" }),
  );
  const panel = within(screen.getByRole("dialog"));
  expect(panel.getByRole("switch", { name: "Dark mode" })).toBeTruthy();
  expect(panel.getByRole("switch", { name: "Editing controls" })).toBeTruthy();
});

it("puts chat and notifications in the bar of every page", () => {
  for (const path of ["/dashboard", "/dashboard/theories", "/dashboard/chat"]) {
    route.path = path;
    render(shell());
    const bar = within(screen.getByRole("banner"));
    expect(bar.getByRole("link", { name: "Chat" })).toBeTruthy();
    expect(bar.getByRole("button", { name: "Notifications" })).toBeTruthy();
    cleanup();
  }
});

const names = (links: HTMLElement[]) => links.map((link) => link.textContent);

it("starts a place with its two main pages, and says what the others are for", async () => {
  const user = userEvent.setup();
  for (const place of places) {
    if (!place.tabs.length) continue;
    route.path = place.href;
    render(shell());
    const bar = within(
      screen.getByRole("navigation", { name: place.label + " pages" }),
    );
    expect(names(bar.getAllByRole("link"))).toEqual(
      place.tabs
        .filter(({ more, only }) => !more && !only)
        .map(({ label }) => label),
    );
    expect(bar.getAllByRole("link")).toHaveLength(2);
    await user.click(
      bar.getByRole("button", { name: "More in " + place.label }),
    );
    // Together they are every page, so nothing is out of reach.
    expect(
      names(within(screen.getByRole("dialog")).getAllByRole("link")),
    ).toEqual(
      // One of them is only for the administrator.
      place.tabs.flatMap(({ label, more, only }) =>
        more && !only ? [label + more] : [],
      ),
    );
    cleanup();
  }
});

it("shows the administrator the payments beside the courses", () => {
  route.path = "/dashboard/theories";
  render(shell({ can: { managers: true, content: true, admin: true } }));
  const bar = within(screen.getByRole("navigation", { name: "Courses pages" }));
  expect(names(bar.getAllByRole("link"))).toEqual([
    "Theories",
    "Sessionals",
    "Payments and prices",
  ]);
});

it("keeps the page last opened from More in the bar, on this device", () => {
  const kept = vi.spyOn(document, "cookie", "set");
  route.path = "/dashboard/leagues";
  const { rerender } = render(
    shell({ defaultOpened: ["Championship", "Staff"] }),
  );
  const bar = () =>
    names(
      within(
        screen.getByRole("navigation", { name: "Practice pages" }),
      ).getAllByRole("link"),
    );
  expect(bar()).toEqual(["Focus timer", "Question bank", "Leagues"]);
  // Those of other places stay as they were.
  expect(kept.mock.lastCall?.[0]).toMatch(/^opened-pages=Staff\.Leagues;/);
  route.path = "/dashboard/pomodoro";
  rerender(shell({ defaultOpened: ["Championship", "Staff"] }));
  expect(bar()).toEqual(["Focus timer", "Question bank", "Leagues"]);
  expect(
    screen.getByRole("link", { name: "Leagues" }).getAttribute("aria-current"),
  ).toBeNull();
});

it("switches between routine boards without loading a page", async () => {
  route.path = "/dashboard/schedule/exam-schedule";
  route.query = "series=24";
  const push = vi.spyOn(window.history, "pushState");
  render(shell());
  const user = userEvent.setup();
  await user.click(tabs().getByRole("button", { name: "More in Calendar" }));
  await user.click(screen.getByRole("link", { name: /^Lab finals/ }));
  expect(push).toHaveBeenCalledWith(
    null,
    "",
    "/dashboard/schedule/exam-schedule?series=24&board=lab-finals",
  );
  expect(navigate).not.toHaveBeenCalled();
});

it.each(["Courses", "Practice", "People", /^Profile/])(
  "opens %s in the menu while its page is loading",
  async (name) => {
    let finish!: () => void;
    const pending = new Promise<void>((resolve) => {
      finish = resolve;
    });
    navigate.mockReturnValueOnce(pending);
    render(shell());
    const side = within(menus()[0]);
    const target = side.getByRole("link", { name });
    await userEvent.setup().click(target);
    try {
      expect(target.getAttribute("aria-current")).toBe("page");
      expect(screen.getByRole("status", { name: "Loading page" })).toBeTruthy();
    } finally {
      await act(async () => {
        finish();
        await pending;
      });
    }
    expect(screen.queryByRole("status", { name: "Loading page" })).toBeNull();
  },
);

it("has one bar, where a button switches between the tools and the pages", async () => {
  const user = userEvent.setup();
  const children = (
    <>
      <Toolbar>
        <button>Pick a week</button>
      </Toolbar>
      <ToolbarActions>
        <button>Add entry</button>
      </ToolbarActions>
    </>
  );
  const { container, rerender } = render(shell({ children }));
  expect(container.querySelector("main .page-toolbar")).toBeNull();
  const header = screen.getByRole("banner");
  const bar = within(header);
  const toolbar = header.querySelector<HTMLElement>(".page-toolbar")!;
  expect(within(toolbar).getByText("Pick a week")).toBeTruthy();
  expect(within(toolbar).getByText("Add entry")).toBeTruthy();

  // What a page is opened for comes first.
  expect(header.dataset.side).toBe("tools");
  await user.click(
    bar.getByRole("button", { name: "Calendar, show all pages" }),
  );
  expect(header.dataset.side).toBe("pages");
  // It stays on the pages while the student looks around.
  route.path = "/dashboard/schedule/exam-schedule";
  route.query = "board=test";
  rerender(shell({ children }));
  expect(header.dataset.side).toBe("pages");
  await user.click(bar.getByRole("button", { name: "Tools for Class tests" }));
  expect(header.dataset.side).toBe("tools");
});

it("shows the pages while the next page is loading", async () => {
  let finish!: () => void;
  const pending = new Promise<void>((resolve) => {
    finish = resolve;
  });
  navigate.mockReturnValueOnce(pending);
  render(shell());
  const header = screen.getByRole("banner");
  await userEvent
    .setup()
    .click(tabs().getByRole("link", { name: "Class tests" }));
  expect(header.dataset.side).toBe("pages");
  await act(async () => {
    finish();
    await pending;
  });
  expect(header.dataset.side).toBe("tools");
});

it("keeps the pages of a place in a menu under its name on phones", async () => {
  const user = userEvent.setup();
  route.path = "/dashboard/schedule/exam-schedule";
  route.query = "series=24&board=test";
  render(shell());
  await user.click(
    screen.getByRole("button", { name: "Class tests, Calendar pages" }),
  );
  const menu = within(screen.getByRole("dialog"));
  expect(
    menu
      .getByRole("link", { name: "Class tests" })
      .getAttribute("aria-current"),
  ).toBe("page");
  // The main pages come first, and all of them are there.
  expect(menu.getAllByRole("link").map((link) => link.textContent)).toEqual([
    "Calendar",
    "Class tests",
    expect.stringMatching(/^Timetable/),
    expect.stringMatching(/^Lab finals/),
    expect.stringMatching(/^Semester exams/),
  ]);
  await user.click(menu.getByRole("link", { name: /^Semester exams/ }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("shows the admin pages only to people who can manage something", () => {
  route.path = "/dashboard/profile";
  render(shell({ profile: rollStudent }));
  const bar = () => within(screen.getByRole("banner"));
  expect(bar().getByText("Profile")).toBeTruthy();
  expect(bar().queryByRole("navigation")).toBeNull();
  expect(bar().queryByRole("button", { name: /Profile pages/ })).toBeNull();
  const tabs = () =>
    within(bar().getByRole("navigation", { name: "Profile pages" }))
      .getAllByRole("link")
      .map((link) => link.textContent);
  cleanup();
  render(
    shell({
      profile: rollStudent,
      can: { managers: true, content: true, admin: false },
    }),
  );
  expect(tabs()).toEqual([
    "My profile",
    "Semesters",
    "Users",
    "Questions",
    "Course teachers",
  ]);
  cleanup();
  render(
    shell({
      profile: rollStudent,
      can: { managers: false, content: true, admin: false },
    }),
  );
  expect(tabs()).toEqual(["My profile", "Questions"]);
});

it("fills the screen on the calendar and pads ordinary pages", () => {
  render(shell());
  expect(screen.getByRole("main").className).toContain("overflow-hidden");
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Calendar",
  );
  cleanup();
  route.path = "/dashboard/theories";
  render(shell());
  expect(screen.getByRole("main").className).toContain(
    "px-4.5 pt-6 pb-[calc(1.5rem+var(--timer-room))] lg:px-7.5",
  );
});

it("remembers a collapsed sidebar for the next visit", async () => {
  const user = userEvent.setup();
  render(shell());
  await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
  // The names stay available to screen readers when only icons are left.
  expect(within(menus()[0]).getByRole("link", { name: "People" })).toBeTruthy();
  // The logo is the button that opens it again.
  await user.click(screen.getByRole("button", { name: "Expand sidebar" }));
  expect(
    screen.getByRole("link", { name: "Mechowarts, go to Today" }),
  ).toBeTruthy();
  cleanup();
  render(shell({ defaultCollapsed: true }));
  expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeTruthy();
});
