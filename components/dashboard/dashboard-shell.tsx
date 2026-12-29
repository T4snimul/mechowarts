"use client";

import dynamic from "next/dynamic";
import { usePathname, useSearchParams } from "next/navigation";
import {
  memo,
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useOptimistic,
  useRef,
  useState,
  type ReactNode,
} from "react";
import DashboardLoading from "@/app/dashboard/loading";
import { guideName } from "@/components/guide/guides";
import PageGuide from "@/components/guide/page-guide";
import { ToolbarProvider, TopBarProvider } from "@/components/shared/toolbar";
import type { StudentProfile } from "@/lib/student-session";
import type { ColoursId } from "@/lib/donations/colours";
import { cn } from "@/lib/utils";
import DashboardHeader from "./dashboard-header";
import DashboardSidebar, { TabBar } from "./dashboard-sidebar";
import { loadCourses } from "./go-to-courses";
import GuestBar from "./guest-bar";
import type { StatsPromise } from "./own-stats";
import {
  locate,
  OPENED_COOKIE,
  withOpened,
  writeOpened,
  type Tab,
} from "./places";
import { SIDEBAR_COOKIE } from "./sidebar-cookie";
import {
  readStats,
  STATS_COOKIE,
  writeStats,
  type StatKey,
} from "./stat-choice";

const Sidebar = memo(DashboardSidebar);
const BottomTabs = memo(TabBar);

// These pages fill the screen and scroll inside themselves.
const FULL_SCREEN = [
  "/dashboard/schedule/class-routine",
  "/dashboard/schedule/exam-schedule",
  "/dashboard/chat",
];

const NONE: string[] = [];

// Most visits never open it, so its code waits until somebody reaches for it.
const loadGoTo = () => import("./go-to");
const GoTo = dynamic(loadGoTo, { ssr: false });

/** Ctrl K, or Command K. A Bangla keyboard has another letter on that key. */
const isGoToKey = (event: KeyboardEvent) =>
  (event.ctrlKey || event.metaKey) &&
  !event.altKey &&
  !event.shiftKey &&
  (/^[a-z]$/i.test(event.key)
    ? event.key.toLowerCase() === "k"
    : event.code === "KeyK");

/** Something is open that a jump to another page would take away. */
const inTheWay = () =>
  !!document.querySelector(
    '[role="dialog"], [role="alertdialog"], [role="listbox"], [role="menu"], [data-test-running]',
  );

/** Keeps a choice on this device, where the layout finds it next time. */
function remember(cookie: string, value: string) {
  document.cookie = `${cookie}=${value}; path=/dashboard; max-age=31536000; samesite=lax`;
}

export default function DashboardShell({
  children,
  profile,
  can,
  stats,
  defaultStats,
  colours,
  editing,
  toggleEditing,
  guest = false,
  defaultCollapsed = false,
  defaultOpened = NONE,
}: Readonly<{
  children: ReactNode;
  profile: StudentProfile | null;
  /** Which pages this student may open besides the usual ones. */
  can: Record<NonNullable<Tab["only"]>, boolean>;
  /** Their own numbers, which stay in view on every page. */
  stats?: StatsPromise;
  /** Which of them this student chose on this device. */
  defaultStats?: StatKey[];
  /** The colours a donor chose. `styles/colours.css` looks for them. */
  colours?: ColoursId;
  /** Whether an administrator is editing. Undefined for everyone else. */
  editing?: boolean;
  toggleEditing?: () => Promise<void>;
  /** The guest copy: made-up people, and only some of the pages. */
  guest?: boolean;
  defaultCollapsed?: boolean;
  /** The pages last opened from More on this device. */
  defaultOpened?: string[];
}>) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const current = pathname + (query && "?" + query);
  // Show the chosen page as open while it loads.
  const [address, setAddress] = useOptimistic(current);
  const navigating = address !== current;
  const { place, tab, params } = locate(address);
  const guide = guideName(current);
  const fullScreen = FULL_SCREEN.includes(pathname);

  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const onNavigate = useCallback(
    (href: string) => startTransition(() => setAddress(href)),
    [setAddress],
  );
  const toggleCollapse = useCallback(() => {
    setCollapsed(!collapsed);
    remember(SIDEBAR_COOKIE, collapsed ? "0" : "1");
  }, [collapsed]);

  const [opened, setOpened] = useState(defaultOpened);
  const nowOpened = withOpened(opened, place, tab);
  if (nowOpened !== opened) setOpened(nowOpened);
  useEffect(() => {
    if (opened !== defaultOpened) remember(OPENED_COOKIE, writeOpened(opened));
  }, [opened, defaultOpened]);

  // Nothing until it is opened for the first time.
  const [finding, setFinding] = useState<boolean>();
  const finder = useRef<HTMLElement>(null);
  const openGoTo = useCallback((from?: HTMLElement | null) => {
    const active = document.activeElement;
    finder.current = from ?? (active instanceof HTMLElement ? active : null);
    setFinding(true);
  }, []);
  const openFromSidebar = useCallback(() => openGoTo(), [openGoTo]);
  const reachGoTo = useCallback(() => {
    void loadGoTo();
    // It says so itself when they can't be loaded.
    if (!guest) loadCourses().catch(() => {});
  }, [guest]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!isGoToKey(event) || (!finding && inTheWay())) return;
      event.preventDefault();
      if (finding) setFinding(false);
      else openGoTo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finding, openGoTo]);

  const [chosen, setChosen] = useState(defaultStats ?? readStats(undefined));
  const quick = useMemo(
    () => ({
      editing,
      toggleEditing,
      chosen: stats && chosen,
      onChoose: (next: StatKey[]) => {
        setChosen(next);
        remember(STATS_COOKIE, writeStats(next));
      },
    }),
    [editing, toggleEditing, stats, chosen],
  );

  return (
    <div data-colours={colours} className="bg-page text-ink flex h-dvh">
      <a
        href="#main"
        className="focus:bg-sheet focus:text-action sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:p-3"
      >
        Skip to content
      </a>
      <Sidebar
        current={place?.label}
        onNavigate={onNavigate}
        profile={profile}
        stats={stats}
        quick={quick}
        guest={guest}
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
        onGoTo={openFromSidebar}
        onReachGoTo={reachGoTo}
      />
      <TopBarProvider>
        <div className="flex min-w-0 flex-1 flex-col">
          {guest && <GuestBar />}
          <DashboardHeader
            place={place}
            tab={tab}
            opened={opened}
            params={params}
            can={can}
            guest={guest}
            profile={profile}
            stats={stats}
            quick={quick}
            navigating={navigating}
            onNavigate={onNavigate}
            onGoTo={openGoTo}
            onReachGoTo={reachGoTo}
          />
          {navigating && (
            <div className="min-h-0 flex-1 overflow-hidden px-4.5 py-6 lg:px-7.5">
              <DashboardLoading address={address} />
            </div>
          )}
          {/* `relative` contains absolutely positioned descendants, such as
            Radix's hidden form selects, so they can't scroll the page. */}
          <main
            id="main"
            tabIndex={-1}
            hidden={navigating}
            className={cn(
              "relative min-h-0 min-w-0 flex-1 outline-none",
              fullScreen
                ? "overflow-hidden"
                : "overflow-x-clip overflow-y-auto px-4.5 pt-6 pb-[calc(1.5rem+var(--timer-room))] lg:px-7.5",
            )}
          >
            {fullScreen && (
              <h1 className="sr-only">{tab?.label ?? place?.label}</h1>
            )}
            <ToolbarProvider>{children}</ToolbarProvider>
          </main>
          <BottomTabs
            current={place?.label}
            onNavigate={onNavigate}
            guest={guest}
          />
        </div>
      </TopBarProvider>
      {finding !== undefined && (
        <GoTo
          open={finding}
          onOpenChange={setFinding}
          returnTo={finder}
          place={place}
          tab={tab}
          params={params}
          can={can}
          guest={guest}
          onNavigate={onNavigate}
        />
      )}
      <PageGuide key={guide} name={guide} ready={!navigating} />
    </div>
  );
}
