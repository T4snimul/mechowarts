import { badgeIcons } from "@/components/shared/badge-icons";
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

/** Plates of a machine: solid brass when earned, a dashed outline until then. */
export default function Badges({
  badges,
  audience,
}: {
  badges: Awaited<ReturnType<typeof loadBadges>>;
  /** Who else sees them on People. */
  audience: ProfileVisibility;
}) {
  const earned = badges.filter((badge) => badge.earnedAt).length;
  const donated = badges.some(
    ({ id, earnedAt }) => id === "supporter" && earnedAt,
  );
  return (
    <section
      aria-labelledby="badges-title"
      data-guide="badges"
      className="grid gap-4"
    >
      <div className="grid gap-1">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 id="badges-title" className="text-section">
            Badges
          </h2>
          <BadgeAudience audience={audience} />
        </div>
        <p className="text-muted-foreground text-base tabular-nums">
          {earned} of {badges.length}
          {donated &&
            ". Supporter shows with a profile you share, unless you donated without your name."}
        </p>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(8.5rem,100%),1fr))] gap-2">
        {badges.map(({ id, name, todo, earnedAt }) => {
          const Drawing = badgeIcons[id];
          return (
            <li
              key={id}
              className={cn(
                "flex flex-col gap-2 rounded-sm border-[1.5px] p-3",
                earnedAt
                  ? // Black is the one ink that reads on brass in both themes.
                    // The line inside is the engraved edge of a plate.
                    "border-earned bg-earned text-black outline -outline-offset-5 outline-black/50"
                  : "border-dash border-dashed",
              )}
            >
              <Drawing
                aria-hidden
                className={cn("size-6", !earnedAt && "text-muted-foreground")}
              />
              <p className="text-base leading-tight font-semibold">{name}</p>
              {earnedAt ? (
                <p className="text-sm tabular-nums">
                  <span className="sr-only">Earned on </span>
                  <time dateTime={earnedAt.toISOString()}>
                    {day.format(earnedAt)}
                  </time>
                </p>
              ) : (
                <p className="text-muted-foreground text-sm">{todo}</p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
