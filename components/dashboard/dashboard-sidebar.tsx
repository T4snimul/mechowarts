"use client";

import { useState, type Ref } from "react";
import { PanelLeftClose, PanelLeftOpen, Settings } from "lucide-react";
import FocusBadge from "@/components/focus/focus-badge";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import Brand from "@/components/shared/brand";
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
import { StatLine, type StatsPromise } from "./own-stats";
import PlaceLinks from "./place-links";
import {
  chat,
  managePlace,
  openTabs,
  places,
  profilePlace,
  type Can,
  type Place,
  type Tab,
} from "./places";
import type { QuickProps } from "./quick-switches";
import YouMenu from "./you-menu";

const placesFor = (guest?: boolean) =>
  places.filter((place) => !guest || openToGuests(place.href));

const chosen = "bg-selected text-action font-semibold";

/**
 * The places down the side of large screens, with the pages of the open one
 * under its name. Chat and the bell follow. Your profile, and a gear with your
 * numbers, dark mode and the way out, are at the foot.
 */
export default function DashboardSidebar({
  place: here,
  tab,
  params,
  can,
  bellRef,
  onNavigate,
  guest,
  profile,
  stats,
  quick,
  collapsed,
  onToggleCollapse,
  onGoTo,
  onReachGoTo,
}: {
  place: Place | undefined;
  tab: Tab | undefined;
  params: URLSearchParams;
  can: Can;
  /** Where the notifications put their bell. */
  bellRef: Ref<HTMLDivElement>;
  onNavigate: (href: string) => void;
  guest?: boolean;
  profile: StudentProfile | null;
  stats?: StatsPromise;
  quick: QuickProps;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onGoTo: (from: HTMLElement) => void;
  onReachGoTo: () => void;
}) {
  const [yours, setYours] = useState(false);
  const own = here === profilePlace;
  const name = profile?.fullName ?? profilePlace.label;
  const account = profile?.email || profile?.roll;

  const row = (place: Place) => {
    const { label, icon: Icon } = place;
    const tabs = openTabs(place, can, guest);
    const href = place === managePlace ? tabs[0].href : place.href;
    const active = place === here;
    const open = active && !collapsed && tabs.length > 1;
    return (
      <div key={label}>
        <WarmLink
          href={href}
          onNavigate={() => onNavigate(href)}
          aria-label={collapsed ? label : undefined}
          title={collapsed ? label : undefined}
          // With its pages below it, one of those is the page on screen.
          aria-current={active ? (open ? "true" : "page") : undefined}
          className={cn(
            "flex min-h-11 items-center gap-3 rounded-lg px-3 text-base",
            collapsed && "flex-col justify-center gap-0.5 px-0",
            open
              ? "text-action hover:bg-muted font-semibold"
              : active
                ? chosen
                : "text-ink hover:bg-muted",
          )}
        >
          {Icon && <Icon className="size-5 shrink-0" aria-hidden />}
          {!collapsed && <span className="flex-1">{label}</span>}
          {label === "Practice" && <FocusBadge />}
        </WarmLink>
        {open && (
          <nav
            aria-label={label + " pages"}
            className="border-line my-1 ml-5.5 grid gap-0.5 border-l pl-2"
          >
            <PlaceLinks
              place={place}
              tabs={tabs}
              current={tab}
              params={params}
              look="side"
              onNavigate={onNavigate}
            />
          </nav>
        )}
      </div>
    );
  };

  return (
    <aside
      className={cn(
        "border-line bg-page hidden h-dvh shrink-0 flex-col border-r lg:flex",
        collapsed ? "w-18" : "w-60",
      )}
    >
      <div
        className={cn(
          "workspace-bar flex shrink-0 items-center",
          collapsed ? "justify-center" : "justify-between gap-2 pr-3 pl-5",
        )}
      >
        {collapsed ? (
          // There is only room for one, so the logo opens the sidebar.
          <button
            type="button"
            aria-label="Expand sidebar"
            title="Expand sidebar"
            onClick={onToggleCollapse}
            className="group relative grid size-11 cursor-pointer place-items-center rounded-lg"
          >
            <Brand compact />
            <span className="bg-primary text-primary-foreground absolute inset-1.5 grid place-items-center rounded-md opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <PanelLeftOpen className="size-4" aria-hidden />
            </span>
          </button>
        ) : (
          <>
            <WarmLink
              cold
              href="/dashboard"
              aria-label="Mechowarts, go to Today"
            >
              <Brand />
            </WarmLink>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              onClick={onToggleCollapse}
              className="text-muted-foreground shrink-0"
            >
              <PanelLeftClose className="size-5" aria-hidden />
            </Button>
          </>
        )}
      </div>
      <nav aria-label="Main menu" className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
          <div className="mb-2">
            <GoToButton
              look={collapsed ? "narrow" : "side"}
              onOpen={onGoTo}
              onReach={onReachGoTo}
            />
          </div>
          {placesFor(guest).map(row)}
          {openTabs(managePlace, can, guest).length > 0 && row(managePlace)}
          {!guest && (
            <div className="border-line mt-2 grid gap-1 border-t pt-2">
              {row(chat)}
              <div ref={bellRef} />
            </div>
          )}
        </div>
        <div
          data-guide="own-stats"
          className={cn(
            "border-line flex items-center gap-1 border-t p-3",
            collapsed && "flex-col",
          )}
        >
          <WarmLink
            href={profilePlace.href}
            onNavigate={() => onNavigate(profilePlace.href)}
            aria-label={"Profile, " + name}
            title={[name, account].filter(Boolean).join("\n")}
            aria-current={own ? "page" : undefined}
            className={cn(
              "flex min-h-13 min-w-0 items-center gap-2.5 rounded-lg px-2",
              collapsed ? "w-full justify-center px-0" : "flex-1",
              own ? "bg-selected" : "hover:bg-muted",
              guest && "hidden",
            )}
          >
            <PersonAvatar name={name} photo={profile?.imageUrl ?? undefined} />
            {!collapsed && (
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate text-base",
                    own ? "text-action font-semibold" : "text-ink",
                  )}
                >
                  {name}
                </span>
                <span className="text-muted-foreground block truncate text-sm tabular-nums">
                  {stats ? (
                    <StatLine
                      stats={stats}
                      chosen={quick.chosen ?? []}
                      otherwise={account}
                    />
                  ) : (
                    account
                  )}
                </span>
              </span>
            )}
          </WarmLink>
          <Popover open={yours} onOpenChange={setYours}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Your stats and settings"
                title={
                  quick.editing
                    ? "Your stats and settings. Editing is on."
                    : "Your stats and settings"
                }
                className={cn(
                  "shrink-0",
                  quick.editing
                    ? "bg-selected text-action"
                    : "text-muted-foreground",
                )}
              >
                <Settings className="size-5" aria-hidden />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              side="right"
              align="end"
              className="grid w-64 gap-2 p-2 max-lg:hidden"
            >
              <YouMenu
                profile={profile}
                stats={stats}
                quick={quick}
                guest={guest}
                side="right"
                onNavigate={(href) => {
                  setYours(false);
                  onNavigate(href);
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </nav>
    </aside>
  );
}

/** The same places along the bottom of phones and tablets. */
export function TabBar({
  current,
  onNavigate,
  guest,
}: {
  /** The label of the place on screen. */
  current: string | undefined;
  onNavigate: (href: string) => void;
  guest?: boolean;
}) {
  return (
    <nav
      aria-label="Main menu"
      className="border-line bg-sheet z-40 grid shrink-0 auto-cols-fr grid-flow-col gap-1 border-t p-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      {placesFor(guest).map(({ label, href, icon: Icon }) => {
        const active = label === current;
        return (
          <WarmLink
            key={href}
            href={href}
            onNavigate={() => onNavigate(href)}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-13 flex-col items-center justify-center gap-0.5 rounded-lg text-xs -outline-offset-2",
              active ? chosen : "bg-sheet text-muted-foreground",
            )}
          >
            {Icon && <Icon className="size-5 shrink-0" aria-hidden />}
            {label === "Practice" && (
              // A running timer takes the place of the name.
              <span className="peer contents">
                <FocusBadge />
              </span>
            )}
            <span className="peer-has-[span]:sr-only">{label}</span>
          </WarmLink>
        );
      })}
    </nav>
  );
}
