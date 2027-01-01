import { ChevronDown } from "lucide-react";
import { badgeIcons } from "@/components/shared/badge-icons";
import Block from "@/components/shared/block";
import type { BadgeId } from "@/lib/badges/list";
import type { loadBadges } from "@/lib/badges/data";
import { DHAKA_TIME_ZONE } from "@/lib/schedule/dates";
import type { ProfileVisibility } from "@/lib/student-profile";
import { cn } from "@/lib/utils";
import BadgeAudience from "./badge-audience";

const day = new Intl.DateTimeFormat("en-GB", {
  timeZone: DHAKA_TIME_ZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** What is earned stands in front, the rest and how to earn it behind a press. */
export default function Badges({
  badges,
  audience,
}: {
  badges: Awaited<ReturnType<typeof loadBadges>>;
  /** Who else sees them on Students. */
  audience: ProfileVisibility;
}) {
  const earned = badges.filter((badge) => badge.earnedAt);
  const open = badges.filter((badge) => !badge.earnedAt);
  const donated = earned.some(({ id }) => id === "supporter");
  const list = (some: typeof badges) => (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(7rem,100%),1fr))] gap-x-2 gap-y-5 pt-1">
      {some.map(({ id, name, todo, earnedAt }) => (
        <li key={id} className="flex flex-col items-center gap-1 text-center">
          <Medal id={id} earned={!!earnedAt} />
          <p
            className={cn(
              "mt-1 text-base leading-tight font-semibold",
              earnedAt ? "text-ink" : "text-muted-foreground",
            )}
          >
            {name}
          </p>
          {earnedAt ? (
            <p className="text-muted-foreground text-sm tabular-nums">
              <span className="sr-only">Earned on </span>
              <time dateTime={earnedAt.toISOString()}>
                {day.format(earnedAt)}
              </time>
            </p>
          ) : (
            <p className="text-muted-foreground text-sm">{todo}</p>
          )}
        </li>
      ))}
    </ul>
  );
  return (
    <Block
      id="badges"
      title={`${earned.length} of ${badges.length} badges`}
      guide="badges"
      className="scroll-mt-4"
      aside={
        <div className="flex flex-wrap items-center gap-x-2">
          Shown to
          <BadgeAudience audience={audience} />
        </div>
      }
    >
      {earned.length > 0 && list(earned)}
      {open.length > 0 && (
        <details
          open={!earned.length}
          className={cn("group", earned.length && "border-line mt-5 border-t")}
        >
          <summary className="text-action flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 pt-1 text-base font-medium [&::-webkit-details-marker]:hidden">
            <span>
              {earned.length
                ? `See the other ${open.length}, and how to earn them`
                : "How to earn them"}
            </span>
            <ChevronDown
              aria-hidden
              className="size-5 shrink-0 transition-transform group-open:rotate-180"
            />
          </summary>
          {list(open)}
        </details>
      )}
      {donated && (
        <p className="text-muted-foreground mt-3 text-sm">
          Supporter shows with a profile you share, unless you donated without
          your name.
        </p>
      )}
    </Block>
  );
}

/** A turned disc of brass when it is earned, a dashed circle until then. */
function Medal({ id, earned }: { id: BadgeId; earned: boolean }) {
  const Drawing = badgeIcons[id];
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-19 place-items-center rounded-full",
        earned
          ? // Black is the one ink that reads on brass in both themes.
            "bg-earned text-black"
          : "border-dash text-muted-foreground border-[1.5px] border-dashed",
      )}
    >
      {earned && (
        <svg viewBox="0 0 76 76" className="absolute inset-0 size-full">
          <circle
            cx="38"
            cy="38"
            r="33.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            pathLength="144"
            strokeDasharray="1 5"
            opacity="0.55"
          />
          <circle
            cx="38"
            cy="38"
            r="29.5"
            stroke="currentColor"
            strokeOpacity="0.55"
            className="fill-earned-soft"
          />
        </svg>
      )}
      <Drawing className="relative size-7" />
    </span>
  );
}
