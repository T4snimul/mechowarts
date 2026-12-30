"use client";

import { LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import FocusBadge from "@/components/focus/focus-badge";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import Brand from "@/components/shared/brand";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import type { StudentProfile } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import { openToGuests } from "@/lib/guest-rules";
import GoToButton from "./go-to-button";
import OwnStats, { type StatsPromise } from "./own-stats";
import { places, profilePlace } from "./places";
import QuickSwitches, { type QuickProps } from "./quick-switches";
import SignOut from "./sign-out";

type MenuProps = {
  /** The label of the place on screen. */
  current: string | undefined;
  onNavigate: (href: string) => void;
  guest?: boolean;
};

const shown = (guest?: boolean) =>
  places.filter((place) => !guest || openToGuests(place.href));

const chosen = "bg-selected text-action font-semibold";

/**
 * The places down the side of large screens. Your numbers, the switches you use
 * most, your profile and the way out are at the foot.
 */
export default function DashboardSidebar({
  current,
  onNavigate,
  guest,
  profile,
  stats,
  quick,
  collapsed,
  onToggleCollapse,
  onGoTo,
  onReachGoTo,
}: MenuProps & {
  profile: StudentProfile | null;
  stats?: StatsPromise;
  quick: QuickProps;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onGoTo: () => void;
  onReachGoTo: () => void;
}) {
  const own = current === profilePlace.label;
  const name = profile?.fullName ?? profilePlace.label;
  const account = profile?.email || profile?.roll;
  return (
    <aside
      className={cn(
        "border-line bg-sheet hidden h-dvh shrink-0 flex-col border-r lg:flex",
        collapsed ? "w-18" : "w-56",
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
              narrow={collapsed}
              onOpen={onGoTo}
              onReach={onReachGoTo}
            />
          </div>
          {shown(guest).map(({ label, href, icon: Icon }) => {
            const active = label === current;
            return (
              <WarmLink
                key={href}
                href={href}
                onNavigate={() => onNavigate(href)}
                aria-label={collapsed ? label : undefined}
                title={collapsed ? label : undefined}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-base",
                  collapsed && "flex-col justify-center gap-0.5 px-0",
                  active ? chosen : "text-ink hover:bg-muted",
                )}
              >
                {Icon && <Icon className="size-5 shrink-0" aria-hidden />}
                {!collapsed && <span className="flex-1">{label}</span>}
                {label === "Practice" && <FocusBadge />}
              </WarmLink>
            );
          })}
        </div>
        <div
          data-guide="own-stats"
          className={cn(
            "border-line grid gap-1 border-t",
            collapsed ? "p-1" : "p-3",
          )}
        >
          {stats && !collapsed && (
            <OwnStats
              stats={stats}
              chosen={quick.chosen ?? []}
              onNavigate={onNavigate}
              guest={guest}
            />
          )}
          <QuickSwitches
            {...quick}
            // There are no stats to choose while it is narrow.
            chosen={collapsed ? undefined : quick.chosen}
            narrow={collapsed}
            side="right"
          />
        </div>
        <div
          className={cn(
            "border-line flex items-center gap-1 border-t p-3",
            collapsed && "flex-col",
            guest && "hidden",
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
                {account && (
                  <span className="text-muted-foreground block truncate text-sm tabular-nums">
                    {account}
                  </span>
                )}
              </span>
            )}
          </WarmLink>
          {profile && !guest && (
            <SignOut
              google={!profile.roll}
              label="Sign out"
              className="text-muted-foreground hover:bg-muted hover:text-ink grid size-10 shrink-0 place-items-center rounded-lg"
            >
              <LogOut aria-hidden className="size-4.5" />
            </SignOut>
          )}
        </div>
      </nav>
    </aside>
  );
}

/** The same places along the bottom of phones and tablets. */
export function TabBar({ current, onNavigate, guest }: MenuProps) {
  return (
    <nav
      aria-label="Main menu"
      className="border-line bg-sheet z-40 grid shrink-0 auto-cols-fr grid-flow-col gap-1 border-t p-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      {shown(guest).map(({ label, href, icon: Icon }) => {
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
