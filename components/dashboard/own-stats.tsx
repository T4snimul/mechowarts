"use client";

import Link from "next/link";
import { Suspense, use } from "react";
import ProgressTrack from "@/components/shared/progress-track";
import { duration } from "@/lib/focus/format";
import { openToGuests } from "@/lib/guest-rules";
import { ordinal, tierName } from "@/lib/leagues/rules";
import { showGpa } from "@/lib/results/grades";
import type { Stats } from "@/lib/stats";
import { cn } from "@/lib/utils";

/** Loads beside the page. Nothing when it could not be loaded. */
export type StatsPromise = Promise<Stats | null>;

type Props = {
  stats: StatsPromise;
  onNavigate: (href: string) => void;
  guest?: boolean;
  /** Only the values, for the narrow sidebar. */
  narrow?: boolean;
};

const lines = ({ level, xp, tier, place, cgpa, focusMinutes }: Stats) => [
  {
    href: "/dashboard/profile",
    label: "Level " + level,
    value: xp.toLocaleString("en-US") + " XP",
    short: ["Level", level],
  },
  {
    href: "/dashboard/leagues",
    label: "League",
    value: (place ? ordinal(place) + " in " : "") + tierName(tier),
    short: ["League", place ? ordinal(place) : tierName(tier)],
  },
  {
    href: "/dashboard/semesters",
    label: "CGPA",
    value: cgpa === undefined ? "No results yet" : showGpa(cgpa),
    short: ["CGPA", cgpa === undefined ? "None" : showGpa(cgpa)],
  },
  {
    href: "/dashboard/pomodoro/stats",
    label: "Focus this week",
    value: duration(focusMinutes),
    short: ["Focus", duration(focusMinutes)],
  },
];

/** A student's level, league, CGPA and focus time, each a way to its page. */
export default function OwnStats(props: Props) {
  return (
    // It is as tall as the lines, so nothing moves when they arrive.
    <Suspense fallback={<div className={props.narrow ? "h-47" : "h-40"} />}>
      <Lines {...props} />
    </Suspense>
  );
}

function Lines({ stats, onNavigate, guest, narrow }: Props) {
  const own = use(stats);
  if (!own) return null;
  return (
    <ul aria-label="Your stats" className="grid tabular-nums">
      {lines(own).map(({ href, label, value, short: [name, brief] }, i) => {
        const content = narrow ? (
          <>
            <span className="text-muted-foreground">{name}</span>
            <span className="text-ink text-center font-semibold">{brief}</span>
          </>
        ) : (
          <>
            <span className="flex items-baseline justify-between gap-2">
              <span className="text-muted-foreground">{label}</span>
              <span className="text-ink text-right font-semibold">{value}</span>
            </span>
            {!i && <ProgressTrack plain done={own.done} total={own.size} />}
          </>
        );
        const look = narrow
          ? "min-h-11 items-center gap-0 py-1 text-xs leading-tight"
          : "min-h-9 gap-1.5 px-2 py-1 text-sm max-lg:min-h-11";
        const row = cn("flex flex-col justify-center rounded-lg", look);
        return (
          <li key={href}>
            {guest && !openToGuests(href) ? (
              <div className={row}>{content}</div>
            ) : (
              <Link
                href={href}
                onNavigate={() => onNavigate(href)}
                title={narrow ? `${label}, ${value}` : undefined}
                className={cn(row, "hover:bg-muted")}
              >
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The level on a student's picture, where there is no room for the rest. */
export function LevelBadge({ stats }: { stats: StatsPromise }) {
  return (
    <Suspense>
      <Level stats={stats} />
    </Suspense>
  );
}

function Level({ stats }: { stats: StatsPromise }) {
  const own = use(stats);
  return (
    own && (
      <span className="border-line bg-sheet text-ink absolute right-0 bottom-0 grid h-5 min-w-5 place-items-center rounded-full border px-1 text-xs font-semibold tabular-nums">
        <span className="sr-only">Level </span>
        {own.level}
      </span>
    )
  );
}
