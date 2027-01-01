"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  ChevronDown,
  MessageSquare,
  Wrench,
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
import GoToButton from "./go-to-button";
import { LevelBadge, type StatsPromise } from "./own-stats";
import PlaceLinks from "./place-links";
import {
  managePlace,
  openTabs,
  profilePlace,
  type Can,
  type Place,
  type Tab,
} from "./places";
import type { QuickProps } from "./quick-switches";
import YouMenu from "./you-menu";

/**
 * On phones and tablets, the same bar on every page: the name of the page, which
 * opens the other pages of its place, then chat, notifications and the
 * student's picture. The sidebar has all of that on wide screens, so there the
 * bar only appears for the tools of a page: a search with its filters, or the
 * `Toolbar` of a full width page such as the calendar. A phone has no room for
 * such a `Toolbar` beside the name, so a button switches between the two.
 */
export default function DashboardHeader({
  place,
  tab,
  bell,
  params,
  can,
  guest = false,
  profile,
  stats,
  quick,
  narrow,
  navigating,
  onNavigate,
  onGoTo,
  onReachGoTo,
}: {
  place: Place | undefined;
  tab: Tab | undefined;
  /** Where the sidebar shows the bell. */
  bell: HTMLElement | null;
  params: URLSearchParams;
  can: Can;
  guest?: boolean;
  profile: StudentProfile | null;
  stats?: StatsPromise;
  quick: QuickProps;
  /** The sidebar has only room for icons. */
  narrow: boolean;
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
  const [yours, setYours] = useState(false);
  const picture = useRef<HTMLButtonElement>(null);
  const chat = place?.href === "/dashboard/chat";
  const own = place === profilePlace;
  const tabs = place ? openTabs(place, can, guest) : [];
  const manage = openTabs(managePlace, can, guest);
  // The boards share one page, so its title can't follow them by itself.
  useEffect(() => {
    if (tab?.board) document.title = tab.label + " | Mechowarts";
  }, [tab]);
  const leave = (href: string) => {
    setYours(false);
    onNavigate(href);
  };
  const name = place?.label ?? "Mechowarts";
  const title = tab?.label ?? name;

  return (
    <header
      // `theme.css` hides the other side, if the page has any tools.
      data-side={toolsFirst && !navigating ? "tools" : "pages"}
      className="page-bar border-line bg-sheet workspace-bar relative z-40 flex shrink-0 items-center gap-1 border-b px-4.5 lg:px-7.5"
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
        className="bar-switch text-muted-foreground relative mr-1 -ml-2 lg:hidden"
        onClick={() => setToolsFirst(!toolsFirst)}
      >
        <ArrowLeftRight className="size-5" aria-hidden />
        <span
          aria-hidden
          className="bar-unread bg-action ring-sheet absolute top-1 right-1 size-3 rounded-full ring-2"
        />
      </Button>
      <div className="bar-pages flex min-w-0 flex-1 self-stretch lg:hidden">
        {place && tabs.length > 1 ? (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label={title + ", " + name + " pages"}
                className="text-section text-ink -ml-2 flex min-h-11 min-w-0 items-center gap-1 self-center rounded-lg pl-2"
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
                <PlaceLinks
                  place={place}
                  tabs={tabs}
                  current={tab}
                  params={params}
                  look="menu"
                  onNavigate={onNavigate}
                  onDone={() => setOpen(false)}
                />
              </nav>
            </PopoverContent>
          </Popover>
        ) : (
          <p className="text-section text-ink self-center truncate">{title}</p>
        )}
      </div>
      <TopBarToolsSlot hidden={navigating} />
      <div
        hidden={guest}
        className={cn(
          "bar-account flex shrink-0 items-center lg:hidden",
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
        {!guest && (
          <NotificationMenu
            onNavigate={onNavigate}
            side={bell}
            narrow={narrow}
          />
        )}
        <Popover open={yours} onOpenChange={setYours}>
          <PopoverTrigger asChild>
            <button
              ref={picture}
              type="button"
              data-guide="you"
              aria-label="Your profile and stats"
              className={cn(
                "relative grid size-11 place-items-center rounded-lg",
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
            {manage.length > 0 && (
              <WarmLink
                href={manage[0].href}
                onNavigate={() => leave(manage[0].href)}
                aria-current={place === managePlace ? "true" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-2 text-base",
                  place === managePlace
                    ? "bg-selected text-action font-semibold"
                    : "hover:bg-muted",
                )}
              >
                <Wrench aria-hidden className="size-5 shrink-0" />
                Manage
              </WarmLink>
            )}
            <div className="border-line grid gap-2 border-t pt-2">
              <YouMenu
                profile={profile}
                stats={stats}
                quick={quick}
                guest={guest}
                side="bottom"
                onNavigate={leave}
              />
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
