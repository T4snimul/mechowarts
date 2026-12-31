"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  Check,
  ChevronDown,
  LogOut,
  MessageSquare,
} from "lucide-react";
import NotificationMenu from "@/components/notifications/notification-menu";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import { TopBarToolsSlot } from "@/components/shared/toolbar";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { StudentProfile } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import { openToGuests } from "@/lib/guest-rules";
import GoToButton from "./go-to-button";
import OwnStats, { LevelBadge, type StatsPromise } from "./own-stats";
import { profilePlace, tabHref, type Place, type Tab } from "./places";
import SignOut from "./sign-out";
import QuickSwitches, { type QuickProps } from "./quick-switches";

/**
 * The same bar on every page: the main pages of this place on the left with the
 * others under More, then chat and notifications. Phones keep the pages in a menu under the page's name, and
 * open Profile, the student's numbers and the quick switches from their picture.
 * The sidebar holds them on desktop.
 * The search and filters of the Family pages join them. A full width page, such
 * as the calendar, has a `Toolbar` instead, which takes the place of the pages.
 * One button switches between the two, so there is never a second bar.
 */
export default function DashboardHeader({
  place,
  tab,
  opened,
  params,
  can,
  guest = false,
  profile,
  stats,
  quick,
  navigating,
  onNavigate,
  onGoTo,
  onReachGoTo,
}: {
  place: Place | undefined;
  tab: Tab | undefined;
  /** The names of the pages last opened from More. */
  opened: string[];
  params: URLSearchParams;
  can: Record<NonNullable<Tab["only"]>, boolean>;
  guest?: boolean;
  profile: StudentProfile | null;
  stats?: StatsPromise;
  quick: QuickProps;
  /** Another page is loading, so this page's tools no longer apply. */
  navigating: boolean;
  onNavigate: (href: string) => void;
  /** Opens "Go to". Afterwards the focus is on what is given here. */
  onGoTo: (from: HTMLElement | null) => void;
  onReachGoTo: () => void;
}) {
  const [open, setOpen] = useState(false);
  // It stays as the student left it while they move between pages.
  const [toolsFirst, setToolsFirst] = useState(true);
  const [more, setMore] = useState(false);
  const [yours, setYours] = useState(false);
  const picture = useRef<HTMLButtonElement>(null);
  const chat = place?.href === "/dashboard/chat";
  const own = place === profilePlace;
  const tabs =
    place?.tabs.filter(
      (item) =>
        (!item.only || can[item.only]) && (!guest || openToGuests(item.href)),
    ) ?? [];
  // The boards share one page, so its title can't follow them by itself.
  useEffect(() => {
    if (tab?.board) document.title = tab.label + " | Mechowarts";
  }, [tab]);
  const many = tabs.length > 1;
  const main = tabs.filter((item) => !item.more);
  const rest = tabs.filter((item) => item.more);
  const kept = tab?.more
    ? tab
    : rest.find(({ label }) => opened.includes(label));
  const leave = (href: string) => {
    setYours(false);
    onNavigate(href);
  };
  const name = place?.label ?? "Mechowarts";
  const title = tab?.label ?? name;

  const links = (list: Tab[], inMenu: boolean) =>
    list.map((item) => {
      const active = item === tab;
      const href = tabHref(place!, item, params);
      return (
        <WarmLink
          key={item.label}
          href={href}
          onNavigate={(event) => {
            setOpen(false);
            setMore(false);
            // Boards share one page that is already loaded.
            if (tab?.board && item.board) {
              event.preventDefault();
              window.history.pushState(null, "", href);
            } else onNavigate(href);
          }}
          aria-current={active ? "page" : undefined}
          className={cn(
            "flex items-center text-base",
            inMenu
              ? "min-h-11 gap-2 rounded-lg px-3 py-1.5"
              : "shrink-0 border-b-2 pt-0.5 whitespace-nowrap -outline-offset-2",
            inMenu
              ? active
                ? "bg-selected text-action font-semibold"
                : "text-ink hover:bg-muted"
              : active
                ? "border-action text-ink font-semibold"
                : "text-muted-foreground hover:text-ink border-transparent",
          )}
        >
          {inMenu ? (
            <span className="min-w-0 flex-1">
              {item.label}
              {item.more && (
                <span className="text-muted-foreground block text-sm font-normal">
                  {item.more}
                </span>
              )}
            </span>
          ) : (
            item.label
          )}
          {inMenu && active && <Check aria-hidden className="size-4" />}
        </WarmLink>
      );
    });

  return (
    <header
      // `theme.css` hides the other side, if the page has any tools.
      data-side={toolsFirst && !navigating ? "tools" : "pages"}
      className="border-line bg-sheet workspace-bar relative z-40 flex shrink-0 items-center gap-1 border-b px-4.5 lg:gap-4 lg:px-7.5"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        // It keeps its place between two pages with tools, so nothing jumps.
        hidden={navigating && !tab?.href.startsWith("/dashboard/schedule/")}
        aria-label={
          toolsFirst ? title + ", show all pages" : "Tools for " + title
        }
        title={toolsFirst ? "Show all pages" : "Show the tools"}
        className="bar-switch text-muted-foreground relative -ml-2 max-lg:mr-1 lg:-mr-2 lg:-ml-3"
        onClick={() => setToolsFirst(!toolsFirst)}
      >
        <ArrowLeftRight className="size-5" aria-hidden />
        <span
          aria-hidden
          className="bar-unread bg-action ring-sheet absolute top-1 right-1 size-3 rounded-full ring-2"
        />
      </Button>
      <div className="bar-pages flex min-w-0 flex-1 self-stretch">
        {many ? (
          <>
            <nav
              aria-label={name + " pages"}
              className="flex gap-6 max-lg:hidden"
            >
              {links(kept ? [...main, kept] : main, false)}
              {rest.length > (kept ? 1 : 0) && (
                <Popover open={more} onOpenChange={setMore}>
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      aria-label={"More in " + name}
                      className="text-muted-foreground hover:text-ink flex shrink-0 items-center gap-1 text-base -outline-offset-2"
                    >
                      More
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-4 transition-transform",
                          more && "rotate-180",
                        )}
                      />
                    </button>
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="w-72 p-2 max-lg:hidden"
                  >
                    <nav aria-label={"More in " + name} className="grid gap-1">
                      {links(
                        rest.filter((item) => item !== kept),
                        true,
                      )}
                    </nav>
                  </PopoverContent>
                </Popover>
              )}
            </nav>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label={title + ", " + name + " pages"}
                  className="text-section text-ink -ml-2 flex min-h-11 min-w-0 items-center gap-1 self-center rounded-lg pl-2 lg:hidden"
                >
                  <span className="truncate">{title}</span>
                  <ChevronDown
                    aria-hidden
                    className={cn(
                      "text-muted-foreground size-4 shrink-0 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-72 p-2 lg:hidden">
                <nav aria-label={name + " pages"} className="grid gap-1">
                  {links(main, true)}
                  {rest.length > 0 && (
                    <hr className="border-line -mx-2 my-1 border-t" />
                  )}
                  {links(rest, true)}
                </nav>
              </PopoverContent>
            </Popover>
          </>
        ) : (
          <p className="text-section text-ink self-center truncate">{name}</p>
        )}
      </div>
      <TopBarToolsSlot hidden={navigating} />
      <div
        hidden={guest}
        className={cn(
          "bar-account flex shrink-0 items-center lg:gap-1",
          guest && "hidden",
        )}
      >
        <Button
          asChild
          variant="ghost"
          size="icon-lg"
          className={chat ? "bg-selected text-action" : "text-muted-foreground"}
        >
          <WarmLink
            href="/dashboard/chat"
            onNavigate={() => onNavigate("/dashboard/chat")}
            aria-label="Chat"
            aria-current={chat ? "page" : undefined}
            title="Chat"
          >
            <MessageSquare className="size-5" aria-hidden />
          </WarmLink>
        </Button>
        {!guest && <NotificationMenu onNavigate={onNavigate} />}
        <Popover open={yours} onOpenChange={setYours}>
          <PopoverTrigger asChild>
            <button
              ref={picture}
              type="button"
              data-guide="you"
              aria-label="Your profile and stats"
              className={cn(
                "relative grid size-11 place-items-center rounded-lg lg:hidden",
                own && "bg-selected",
              )}
            >
              <PersonAvatar
                name={profile?.fullName ?? "Student"}
                photo={profile?.imageUrl ?? undefined}
              />
              {stats && quick.chosen?.includes("level") && (
                <LevelBadge stats={stats} />
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-64 gap-2 p-2 lg:hidden">
            <WarmLink
              href={profilePlace.href}
              onNavigate={() => leave(profilePlace.href)}
              aria-current={own ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center justify-between gap-2 rounded-lg px-2 text-base font-semibold",
                own ? "bg-selected text-action" : "hover:bg-muted",
              )}
            >
              <span className="min-w-0 truncate">
                {profile?.fullName ?? "Your profile"}
              </span>
              <span className="text-action shrink-0 text-sm">Profile</span>
            </WarmLink>
            <GoToButton
              onOpen={() => {
                setYours(false);
                onGoTo(picture.current);
              }}
              onReach={onReachGoTo}
            />
            <div className="border-line grid gap-1 border-t pt-2">
              {stats && (
                <OwnStats
                  stats={stats}
                  chosen={quick.chosen ?? []}
                  onNavigate={leave}
                  guest={guest}
                />
              )}
              <QuickSwitches {...quick} side="bottom" />
            </div>
            {profile && !guest && (
              <div className="border-line border-t pt-2">
                <SignOut
                  google={!profile.roll}
                  className="hover:bg-muted flex min-h-11 w-full items-center gap-3 rounded-lg px-2 text-left text-base"
                >
                  <LogOut
                    aria-hidden
                    className="text-muted-foreground size-5 shrink-0"
                  />
                  Sign out
                </SignOut>
              </div>
            )}
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
