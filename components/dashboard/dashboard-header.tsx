"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, ChevronDown, MessageSquare } from "lucide-react";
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
import OwnStats, { LevelBadge, type StatsPromise } from "./own-stats";
import { profilePlace, tabHref, type Place, type Tab } from "./places";
import QuickSwitches, { type QuickProps } from "./quick-switches";

/**
 * The same bar on every page: the pages of this place on the left, then chat
 * and notifications. Phones keep the pages in a menu under the page's name, and
 * open Profile, the student's numbers and the quick switches from their picture.
 * The sidebar holds them on desktop.
 * Only the search and filters of the People pages join them. Other tools
 * belong in their page.
 */
export default function DashboardHeader({
  place,
  tab,
  params,
  can,
  guest = false,
  profile,
  stats,
  quick,
  navigating,
  onNavigate,
}: {
  place: Place | undefined;
  tab: Tab | undefined;
  params: URLSearchParams;
  can: Record<NonNullable<Tab["only"]>, boolean>;
  guest?: boolean;
  profile: StudentProfile | null;
  stats?: StatsPromise;
  quick: QuickProps;
  /** Another page is loading, so this page's tools no longer apply. */
  navigating: boolean;
  onNavigate: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [yours, setYours] = useState(false);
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
  const leave = (href: string) => {
    setYours(false);
    onNavigate(href);
  };
  const name = place?.label ?? "Mechowarts";

  const links = (row: string, chosen: string, rest: string) =>
    tabs.map((item) => {
      const active = item === tab;
      const href = tabHref(place!, item, params);
      return (
        <WarmLink
          key={item.label}
          href={href}
          onNavigate={(event) => {
            setOpen(false);
            // Boards share one page that is already loaded.
            if (tab?.board && item.board) {
              event.preventDefault();
              window.history.pushState(null, "", href);
            } else onNavigate(href);
          }}
          aria-current={active ? "page" : undefined}
          className={cn("group flex items-center", row, active ? chosen : rest)}
        >
          {item.label}
          <Check
            aria-hidden
            className="ml-auto hidden size-4 group-aria-[current]:max-lg:block"
          />
        </WarmLink>
      );
    });

  return (
    <header className="border-line bg-sheet workspace-bar relative z-40 flex shrink-0 items-center gap-1 border-b px-4.5 lg:gap-4 lg:px-7.5">
      <div className="flex min-w-0 flex-1 self-stretch">
        {many ? (
          <>
            <nav
              aria-label={name + " pages"}
              className="flex gap-6 max-lg:hidden"
            >
              {links(
                "shrink-0 border-b-2 pt-0.5 text-base whitespace-nowrap -outline-offset-2",
                "border-action text-ink font-semibold",
                "text-muted-foreground hover:text-ink border-transparent",
              )}
            </nav>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label={(tab?.label ?? name) + ", " + name + " pages"}
                  className="text-section text-ink -ml-2 flex min-h-11 min-w-0 items-center gap-1 self-center rounded-lg pl-2 lg:hidden"
                >
                  <span className="truncate">{tab?.label ?? name}</span>
                  <ChevronDown
                    aria-hidden
                    className={cn(
                      "text-muted-foreground size-4 shrink-0 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-60 p-2 lg:hidden">
                <nav aria-label={name + " pages"} className="grid gap-1">
                  {links(
                    "min-h-11 rounded-lg px-3 text-base",
                    "bg-selected text-action font-semibold",
                    "text-ink hover:bg-muted",
                  )}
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
        className={cn("flex shrink-0 items-center lg:gap-1", guest && "hidden")}
      >
        <Button
          asChild
          variant="ghost"
          size="icon-lg"
          className={chat ? "bg-selected text-action" : "text-muted-foreground"}
        >
          <Link
            href="/dashboard/chat"
            onNavigate={() => onNavigate("/dashboard/chat")}
            aria-label="Chat"
            aria-current={chat ? "page" : undefined}
            title="Chat"
          >
            <MessageSquare className="size-5" aria-hidden />
          </Link>
        </Button>
        {!guest && <NotificationMenu onNavigate={onNavigate} />}
        <Popover open={yours} onOpenChange={setYours}>
          <PopoverTrigger asChild>
            <button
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
            <Link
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
            </Link>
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
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
