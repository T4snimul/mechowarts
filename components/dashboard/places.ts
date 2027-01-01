import {
  BookOpen,
  CalendarDays,
  House,
  MessageSquare,
  Target,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { openToGuests } from "@/lib/guest-rules";

export type Tab = {
  label: string;
  href: string;
  board?: string;
  /** Who sees it: people who run a series, look after its content, or the
   * administrator. */
  only?: "managers" | "content" | "admin";
  /** What a page is for, in a few words, where its name doesn't say it. */
  about?: string;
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
      {
        label: "All courses",
        href: "/dashboard/theories",
        about: "Theory and sessional courses by semester",
      },
      {
        label: "All semesters",
        href: "/dashboard/semesters",
        about: "Your results and your CGPA",
      },
      {
        label: "Report cover",
        href: "/dashboard/report-cover",
        about: "The first page of a lab report",
      },
      {
        label: "Course access",
        href: "/dashboard/course-access",
        about: "Unlock a course, or a full semester",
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
        about: "One test for your series, each Friday",
      },
      {
        label: "Leagues",
        href: "/dashboard/leagues",
        about: "This week’s XP, beside your series",
      },
      {
        label: "Stats",
        href: "/dashboard/pomodoro/stats",
        about: "Where your focus time went",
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
        about: "A normal week, without the changes",
      },
      { label: "Class tests", href: ROUTINE, board: "test" },
      {
        label: "Lab finals",
        href: ROUTINE,
        board: "lab-finals",
        about: "The dates of both groups",
      },
      {
        label: "Semester exams",
        href: ROUTINE,
        board: "final",
        about: "The dates, and the days left",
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
        about: "Who teaches here, and how to reach them",
      },
      {
        label: "Staff",
        href: "/dashboard/family/staff",
        about: "The office and the labs",
      },
      {
        label: "Alumni",
        href: "/dashboard/family/alumni",
        about: "Where graduates work, on a map",
      },
      {
        label: "Memories",
        href: "/dashboard/family/memories",
        about: "The photos of your series",
      },
      {
        label: "Storage",
        href: "/dashboard/family/storage",
        about: "Room for your photos on the Wall",
      },
      {
        label: "Donate",
        href: "/dashboard/donate",
        about: "What the app costs, and how to help",
      },
    ],
  },
];

/**
 * What runs the app, for those who may. It stands below the five places, and
 * behind the student's picture on phones.
 */
export const managePlace: Place = {
  label: "Manage",
  href: "/dashboard/admin/semesters",
  icon: Wrench,
  tabs: [
    {
      label: "Semesters",
      href: "/dashboard/admin/semesters",
      about: "Dates, courses and their teachers",
      only: "managers",
    },
    {
      label: "Users",
      href: "/dashboard/admin/roll-access",
      about: "New students, and who runs a series",
      only: "managers",
    },
    {
      label: "Questions",
      href: "/dashboard/admin/questions",
      about: "The question bank and its reports",
      only: "content",
    },
    {
      label: "Course teachers",
      href: "/dashboard/admin/teachers",
      about: "Names, initials and RUET profiles",
      only: "managers",
    },
    {
      label: "Payments",
      href: "/dashboard/course-access/manage",
      about: "Who paid, and every price",
      only: "admin",
    },
  ],
};

/** Opened from the student's own picture, so it isn't in the list of places. */
export const profilePlace: Place = {
  label: "Profile",
  href: "/dashboard/profile",
  tabs: [],
};

// Below the places in the sidebar, and in the top bar on phones.
export const chat: Place = {
  label: "Chat",
  href: "/dashboard/chat",
  icon: MessageSquare,
  tabs: [],
};

/** Which pages a student may open besides the usual ones. */
export type Can = Record<NonNullable<Tab["only"]>, boolean>;

/** The pages of a place that this student may open. */
export const openTabs = (place: Place, can: Can, guest = false) =>
  place.tabs.filter(
    ({ only, href }) => (!only || can[only]) && (!guest || openToGuests(href)),
  );

/** The place and tab for an address such as "/dashboard/theories?level=2-2". */
export function locate(address: string) {
  const [path, query = ""] = address.split("?");
  const pathname =
    path === "/dashboard/sessionals" ? "/dashboard/theories" : path;
  const params = new URLSearchParams(query);
  for (const place of [...places, managePlace, profilePlace, chat]) {
    const here = place.tabs.filter((tab) => tab.href === pathname);
    // A page with several boards opens the first one for an unknown name.
    const tab =
      here.find((tab) => tab.board === params.get("board")) ?? here[0];
    if (tab || place.href === pathname) return { place, tab, params };
  }
  return { place: undefined, tab: undefined, params };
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
