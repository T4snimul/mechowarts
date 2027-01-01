"use client";

import { LogOut } from "lucide-react";
import type { StudentProfile } from "@/lib/student-session";
import OwnStats, { type StatsPromise } from "./own-stats";
import QuickSwitches, { type QuickProps } from "./quick-switches";
import SignOut from "./sign-out";

/**
 * A student's numbers, the switches they use most and the way out. The gear in
 * the sidebar opens it, and their picture on phones.
 */
export default function YouMenu({
  profile,
  stats,
  quick,
  guest,
  side,
  onNavigate,
}: {
  profile: StudentProfile | null;
  stats?: StatsPromise;
  quick: QuickProps;
  guest?: boolean;
  /** Where the list of stats opens, so that it covers nothing. */
  side: "right" | "bottom";
  onNavigate: (href: string) => void;
}) {
  return (
    <>
      <div className="grid gap-1">
        {stats && (
          <OwnStats
            stats={stats}
            chosen={quick.chosen ?? []}
            onNavigate={onNavigate}
            guest={guest}
          />
        )}
        <QuickSwitches {...quick} side={side} />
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
    </>
  );
}
