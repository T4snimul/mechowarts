import {
  BookOpen,
  CalendarDays,
  House,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Tab = {
  label: string;
  href: string;
  board?: string;
  /** Who sees it: people who run a series, look after its content, or the
   * administrator. */
  only?: "managers" | "content" | "admin";
  /**
   * What a page is for, in a few words. A page with this waits under More, so
   * that a place starts with the two pages students use most.
   */
  more?: string;
};
export type Place = {
  label: string;
  href: string;
  icon?: LucideIcon;
  tabs: Tab[];
  /** Filters that should survive a move between this place's tabs. */
  keep?: string[];
};

const ROUTINE = "/dashboard/schedule/exam-schedule";

/** The five places in the menu. Each page is a place, or one tab inside it. */
export const places: Place[] = [
  { label: "Today", href: "/dashboard", icon: House, tabs: [] },
  {
    label: "Courses",
    href: "/dashboard/theories",
    icon: BookOpen,
    tabs: [
      { label: "Theories", href: "/dashboard/theories" },
      { label: "Sessionals", href: "/dashboard/sessionals" },
      {
        label: "Payments and prices",
        href: "/dashboard/course-access/manage",
        only: "admin",
      },
      {
        label: "All semesters",
        href: "/dashboard/semesters",
        more: "Your results and your CGPA",
      },
      {
        label: "Report cover",
        href: "/dashboard/report-cover",
        more: "The first page of a lab report",
      },
      {
        label: "Course access",
        href: "/dashboard/course-access",
        more: "Unlock a course, or a full semester",
      },
    ],
    keep: ["series", "level"],
  },
  {
    label: "Practice",
    href: "/dashboard/pomodoro",
    icon: Target,
    tabs: [
      { label: "Focus timer", href: "/dashboard/pomodoro" },
      { label: "Question bank", href: "/dashboard/questions" },
      {
        label: "Championship",
        href: "/dashboard/championship",
        more: "One test for your series, each Friday",
      },
      {
        label: "Leagues",
        href: "/dashboard/leagues",
        more: "This week’s XP, beside your series",
      },
      {
        label: "Stats",
        href: "/dashboard/pomodoro/stats",
        more: "Where your focus time went",
      },
    ],
  },
  {
    label: "Calendar",
    href: "/dashboard/schedule/class-routine",
    icon: CalendarDays,
    tabs: [
      { label: "Calendar", href: "/dashboard/schedule/class-routine" },
      {
        label: "Timetable",
        href: ROUTINE,
        board: "classes",
        more: "A normal week, without the changes",
      },
      { label: "Class tests", href: ROUTINE, board: "test" },
      {
        label: "Lab finals",
        href: ROUTINE,
        board: "lab-finals",
        more: "The dates of both groups",
      },
      {
        label: "Semester exams",
        href: ROUTINE,
        board: "final",
        more: "The dates, and the days left",
      },
    ],
    keep: ["series", "semester"],
  },
  {
    label: "Family",
    href: "/dashboard/family/wall",
    icon: Users,
    tabs: [
      { label: "Wall", href: "/dashboard/family/wall" },
      { label: "Students", href: "/dashboard/family/students" },
      {
        label: "Teachers",
        href: "/dashboard/family/teachers",
        more: "Who teaches here, and how to reach them",
      },
      {
        label: "Staff",
        href: "/dashboard/family/staff",
        more: "The office and the labs",
      },
      {
        label: "Alumni",
        href: "/dashboard/family/alumni",
        more: "Where graduates work, on a map",
      },
      {
        label: "Memories",
        href: "/dashboard/family/memories",
        more: "The photos of your series",
      },
      {
        label: "Storage",
        href: "/dashboard/family/storage",
        more: "Room for your photos on the Wall",
      },
      {
        label: "Donate",
        href: "/dashboard/donate",
        more: "What the app costs, and how to help",
      },
    ],
  },
];

/** Opened from the student's own picture, so it isn't in the list of places. */
export const profilePlace: Place = {
  label: "Profile",
  href: "/dashboard/profile",
  tabs: [
    { label: "My profile", href: "/dashboard/profile" },
    {
      label: "Semesters",
      href: "/dashboard/admin/semesters",
      only: "managers",
    },
    { label: "Users", href: "/dashboard/admin/roll-access", only: "managers" },
    { label: "Questions", href: "/dashboard/admin/questions", only: "content" },
    {
      label: "Course teachers",
      href: "/dashboard/admin/teachers",
      only: "managers",
    },
  ],
};

// Reached from the top bar instead of the main menu.
export const chat: Place = { label: "Chat", href: "/dashboard/chat", tabs: [] };

/** The place and tab for an address such as "/dashboard/theories?level=2-2". */
export function locate(address: string) {
  const [pathname, query = ""] = address.split("?");
  const params = new URLSearchParams(query);
  for (const place of [...places, profilePlace, chat]) {
    const here = place.tabs.filter((tab) => tab.href === pathname);
    // A page with several boards opens the first one for an unknown name.
    const tab =
      here.find((tab) => tab.board === params.get("board")) ?? here[0];
    if (tab || place.href === pathname) return { place, tab, params };
  }
  return { place: undefined, tab: undefined, params };
}

// Read by the layout, so the bar is right on first paint.
export const OPENED_COOKIE = "opened-pages";
export const readOpened = (saved: string | undefined) =>
  saved ? saved.split(".") : [];
export const writeOpened = (opened: string[]) =>
  encodeURIComponent(opened.join("."));

/**
 * The page last opened from the More of each place, with this one. It stays in
 * the bar, so what a student uses often is one press away.
 */
export function withOpened(
  opened: string[],
  place: Place | undefined,
  tab: Tab | undefined,
) {
  if (!place || !tab?.more || opened.includes(tab.label)) return opened;
  const others = opened.filter(
    (label) => !place.tabs.some((other) => other.label === label),
  );
  return [...others, tab.label];
}

/** A tab's address, with the filters its place keeps. */
export function tabHref(place: Place, tab: Tab, params: URLSearchParams) {
  const query = new URLSearchParams();
  for (const key of place.keep ?? []) {
    const value = params.get(key);
    if (value) query.set(key, value);
  }
  if (tab.board) query.set("board", tab.board);
  return tab.href + (query.size ? "?" + query : "");
}
