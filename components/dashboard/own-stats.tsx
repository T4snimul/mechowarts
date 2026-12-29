"use client";

import { Suspense, use } from "react";
import ProgressTrack from "@/components/shared/progress-track";
import WarmLink from "@/components/shared/warm-link";
import { duration } from "@/lib/focus/format";
import { openToGuests } from "@/lib/guest-rules";
import { ordinal, tierName } from "@/lib/leagues/rules";
import { showGpa } from "@/lib/results/grades";
import type { Stats } from "@/lib/stats";
import { cn } from "@/lib/utils";
import type { StatKey } from "./stat-choice";

/** Loads beside the page. Nothing when it could not be loaded. */
export type StatsPromise = Promise<Stats | null>;

type Props = {
  stats: StatsPromise;
  /** Which of them the student wants to see. */
  chosen: StatKey[];
  onNavigate: (href: string) => void;
  guest?: boolean;
  /** Only the values, for the narrow sidebar. */
  narrow?: boolean;
};

type Line = {
  href: string;
  label: string;
  value: string;
  short: [name: string, value: string | number];
};
const lines = ({
  level,
  xp,
  tier,
  place,
  weekXp,
  cgpa,
  focusMinutes,
  focusToday,
}: Stats): Record<StatKey, Line> => ({
  level: {
    href: "/dashboard/profile",
    label: "Level " + level,
    value: xp.toLocaleString("en-US") + " XP",
    short: ["Level", level],
  },
  league: {
    href: "/dashboard/leagues",
    label: "League",
    value: (place ? ordinal(place) + " in " : "") + tierName(tier),
    short: ["League", place ? ordinal(place) : tierName(tier)],
  },
  week: {
    href: "/dashboard/leagues",
    label: "XP this week",
    value: weekXp.toLocaleString("en-US"),
    short: ["This week", weekXp.toLocaleString("en-US")],
  },
  cgpa: {
    href: "/dashboard/semesters",
    label: "CGPA",
    value: cgpa === undefined ? "No results yet" : showGpa(cgpa),
    short: ["CGPA", cgpa === undefined ? "None" : showGpa(cgpa)],
  },
  today: {
    href: "/dashboard/pomodoro/stats",
    label: "Focus today",
    value: duration(focusToday),
    short: ["Today", duration(focusToday)],
  },
  focus: {
    href: "/dashboard/pomodoro/stats",
    label: "Focus this week",
    value: duration(focusMinutes),
    short: ["Focus", duration(focusMinutes)],
  },
});

/** The numbers a student chose to see, each a way to its page. */
export default function OwnStats(props: Props) {
  const { chosen, narrow } = props;
  if (!chosen.length) return null;
  // It is as tall as the lines, so nothing moves when they arrive.
  const height = narrow
    ? chosen.length * 46
    : chosen.length * 36 + (chosen.includes("level") ? 6 : 0);
  return (
    <Suspense fallback={<div style={{ height }} />}>
      <Lines {...props} />
    </Suspense>
  );
}

function Lines({ stats, chosen, onNavigate, guest, narrow }: Props) {
  const own = use(stats);
  if (!own) return null;
  const all = lines(own);
  return (
    <ul aria-label="Your stats" className="grid tabular-nums">
      {chosen.map((key) => {
        const {
          href,
          label,
          value,
          short: [name, brief],
        } = all[key];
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
            {key === "level" && (
              <ProgressTrack plain done={own.done} total={own.size} />
            )}
          </>
        );
        const look = narrow
          ? "min-h-11 items-center gap-0 py-1 text-xs leading-tight"
          : "min-h-9 gap-1.5 px-2 py-1 text-sm max-lg:min-h-11";
        const row = cn("flex flex-col justify-center rounded-lg", look);
        return (
          <li key={key}>
            {guest && !openToGuests(href) ? (
              <div className={row}>{content}</div>
            ) : (
              <WarmLink
                href={href}
                onNavigate={() => onNavigate(href)}
                title={narrow ? `${label}, ${value}` : undefined}
                className={cn(row, "hover:bg-muted")}
              >
                {content}
              </WarmLink>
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
