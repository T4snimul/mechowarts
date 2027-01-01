// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { startTransition, type ComponentProps } from "react";
import { userEvent } from "@testing-library/user-event";
import Toolbar, { ToolbarActions } from "@/components/shared/toolbar";
import DashboardShell from "./dashboard-shell";
import { managePlace, places } from "./places";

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
/** What the gear at the foot of the sidebar opens. */
const openGear = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.click(
    within(menus()[0]).getByRole("button", { name: "Your stats and settings" }),
  );
  return within(screen.getByRole("dialog"));
};
const everything = { managers: true, content: true, admin: true };

it("offers the same five places on large and small screens", () => {
  render(shell());
  expect(menus()).toHaveLength(2);
  for (const menu of menus()) {
    const main = within(menu)
      .getAllByRole("link")
      .filter((link) => !link.closest('[aria-label="Calendar pages"]'));
    expect(main.map((link) => link.textContent).slice(0, 5)).toEqual([
      "Today",
      "Courses",
      "Practice",
      "Calendar",
      "Family",
    ]);
    expect(main[3].getAttribute("aria-current")).toBeTruthy();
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
  expect(you.closest(".bar-account")!.className).toContain("lg:hidden");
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

it("signs out from the gear in the sidebar and behind your picture on phones", async () => {
  const user = userEvent.setup();
  render(shell({ profile: rollStudent }));
  await user.click(
    (await openGear(user)).getByRole("button", { name: "Sign out" }),
  );
  expect(leave.roll).toHaveBeenCalledTimes(1);
  await user.keyboard("{Escape}");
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
    (await openGear(user)).getByRole("button", { name: "Sign out" }),
  );
  expect(leave.google).toHaveBeenCalledWith({ redirectUrl: "/sign-in" });
  cleanup();
  render(shell({ profile: rollStudent, guest: true }));
  expect(
    (await openGear(user)).queryByRole("button", { name: "Sign out" }),
  ).toBeNull();
});

it("keeps your numbers under your name, with all of them behind the gear", async () => {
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
  const own = () =>
    within(menus()[0]).getByRole("link", { name: /^Profile/ }).textContent;
  const rows = (panel: ReturnType<typeof within>) =>
    within(panel.getByRole("list", { name: "Your stats" }))
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);

  await draw({ stats: Promise.resolve(stats) });
  // One number until they choose more.
  expect(own()).toContain("Level 7");
  cleanup();

  await draw({
    stats: Promise.resolve(stats),
    defaultStats: ["level", "league", "cgpa", "focus"],
  });
  // There is room for two.
  expect(own()).toContain("Level 7, Steel");
  expect(own()).not.toContain("CGPA");
  const all = [
    ["Level 72,360 XP", "/dashboard/profile"],
    ["League3rd in Steel", "/dashboard/leagues"],
    ["CGPA3.62", "/dashboard/semesters"],
    ["Focus this week3 h 20 min", "/dashboard/pomodoro/stats"],
  ];
  expect(rows(await openGear(user))).toEqual(all);
  await user.keyboard("{Escape}");
  const you = screen.getByRole("button", { name: "Your profile and stats" });
  expect(you.textContent).toContain("Level 7");
  await user.click(you);
  expect(rows(within(screen.getByRole("dialog")))).toEqual(all);
  await user.keyboard("{Escape}");
  // The gear stays when the sidebar is narrow.
  await user.click(screen.getByRole("button", { name: "Collapse sidebar" }));
  expect(rows(await openGear(user))).toEqual(all);
  cleanup();

  const fresh = { ...stats, tier: 1, place: undefined, cgpa: undefined };
  await draw({
    stats: Promise.resolve(fresh),
    defaultStats: ["league", "cgpa"],
  });
  expect(own()).toContain("Aluminium, No results yet");
  cleanup();

  // The menu is there without them, with the roll instead.
  await draw({ stats: Promise.resolve(null) });
  expect(own()).toContain("2408001");
  expect(within(menus()[0]).getByRole("link", { name: "Family" })).toBeTruthy();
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
  const you = screen.getByRole("button", { name: "Your profile and stats" });
  expect(you.textContent).toContain("Level 7");
  const side = await openGear(user);
  const kept = vi.spyOn(document, "cookie", "set");
  const shown = () =>
    within(side.getByRole("list", { name: "Your stats" }))
      .getAllByRole("link")
      .map((link) => link.textContent);
  expect(shown()).toEqual(["Level 72,360 XP"]);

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
  const plain = await openGear(user);
  await user.click(plain.getByRole("switch", { name: "Dark mode" }));
  expect(setTheme).toHaveBeenCalledWith("dark");
  // Students without an editing role have no switch.
  expect(plain.queryByRole("switch", { name: "Editing controls" })).toBeNull();
  cleanup();

  const toggleEditing = vi.fn(async () => {});
  render(shell({ profile: rollStudent, editing: false, toggleEditing }));
  const gear = await openGear(user);
  const admin = gear.getByRole("switch", { name: "Editing controls" });
  expect(admin.getAttribute("aria-checked")).toBe("false");
  expect(admin.textContent).toBe("");
  expect(admin.querySelector("svg.lucide-shield")).toBeTruthy();
  await user.hover(admin);
  expect((await screen.findByRole("tooltip")).textContent).toBe(
    "Show editing controls for your role",
  );
  await user.click(admin);
  expect(toggleEditing).toHaveBeenCalledTimes(1);
  await user.keyboard("{Escape}");
  await user.keyboard("{Escape}");
  // Phones have them behind the student's picture.
  await user.click(
    screen.getByRole("button", { name: "Your profile and stats" }),
  );
  const panel = within(screen.getByRole("dialog"));
  expect(panel.getByRole("switch", { name: "Dark mode" })).toBeTruthy();
  expect(panel.getByRole("switch", { name: "Editing controls" })).toBeTruthy();
});

it("has chat and notifications in the sidebar and in the bar of phones", async () => {
  const user = userEvent.setup();
  for (const path of ["/dashboard", "/dashboard/theories", "/dashboard/chat"]) {
    route.path = path;
    render(shell());
    for (const part of [menus()[0], screen.getByRole("banner")]) {
      expect(within(part).getByRole("link", { name: "Chat" })).toBeTruthy();
      const bell = within(part).getByRole("button", { name: "Notifications" });
      await user.click(bell);
      expect(
        within(screen.getByRole("dialog")).getByText("Alerts on this device"),
      ).toBeTruthy();
      await user.keyboard("{Escape}");
    }
    cleanup();
  }
});

const names = (links: HTMLElement[]) => links.map((link) => link.textContent);

it("lists every page of the open place in the sidebar, and no others", () => {
  for (const place of [...places, managePlace]) {
    if (!place.tabs.length) continue;
    route.path = place.tabs[0].href;
    render(shell({ can: everything }));
    const list = within(menus()[0]).getAllByRole("navigation");
    expect(list).toHaveLength(1);
    const links = within(list[0]).getAllByRole("link");
    expect(names(links)).toEqual(place.tabs.map(({ label }) => label));
    expect(links[0].getAttribute("aria-current")).toBe("page");
    cleanup();
  }
});

it("switches between routine boards without loading a page", async () => {
  route.path = "/dashboard/schedule/exam-schedule";
  route.query = "series=24";
  const push = vi.spyOn(window.history, "pushState");
  render(shell());
  const user = userEvent.setup();
  await user.click(tabs().getByRole("link", { name: "Lab finals" }));
  expect(push).toHaveBeenCalledWith(
    null,
    "",
    "/dashboard/schedule/exam-schedule?series=24&board=lab-finals",
  );
  expect(navigate).not.toHaveBeenCalled();
});

it.each(["Courses", "Practice", "Family", /^Profile/])(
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
      expect(target.getAttribute("aria-current")).toBeTruthy();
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
  // All of them are there, and say what they are for.
  expect(menu.getAllByRole("link").map((link) => link.textContent)).toEqual([
    "Calendar",
    "TimetableA normal week, without the changes",
    "Class tests",
    expect.stringMatching(/^Lab finals/),
    expect.stringMatching(/^Semester exams/),
  ]);
  await user.click(menu.getByRole("link", { name: /^Semester exams/ }));
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("shows Manage only to people who can manage something", async () => {
  const user = userEvent.setup();
  const manage = () =>
    within(menus()[0]).queryByRole("link", { name: "Manage" });
  render(shell({ profile: rollStudent }));
  expect(manage()).toBeNull();
  await user.click(
    screen.getByRole("button", { name: "Your profile and stats" }),
  );
  expect(screen.queryByRole("link", { name: "Manage" })).toBeNull();
  cleanup();
  // It opens the first page somebody may see.
  const can = { managers: false, content: true, admin: false };
  render(shell({ profile: rollStudent, can }));
  expect(manage()!.getAttribute("href")).toBe("/dashboard/admin/questions");
  // Phones have it behind the picture.
  await user.click(
    screen.getByRole("button", { name: "Your profile and stats" }),
  );
  expect(
    within(screen.getByRole("dialog"))
      .getByRole("link", { name: "Manage" })
      .getAttribute("href"),
  ).toBe("/dashboard/admin/questions");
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
  expect(within(menus()[0]).getByRole("link", { name: "Family" })).toBeTruthy();
  // The logo is the button that opens it again.
  await user.click(screen.getByRole("button", { name: "Expand sidebar" }));
  expect(
    screen.getByRole("link", { name: "Mechowarts, go to Today" }),
  ).toBeTruthy();
  cleanup();
  render(shell({ defaultCollapsed: true }));
  expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeTruthy();
});
