import { badgeIcons } from "@/components/shared/badge-icons";
import FoldSection from "@/components/shared/fold";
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
  /** Who else sees them on Students. */
  audience: ProfileVisibility;
}) {
  const earned = badges.filter((badge) => badge.earnedAt).length;
  const donated = badges.some(
    ({ id, earnedAt }) => id === "supporter" && earnedAt,
  );
  return (
    <FoldSection
      id="badges"
      name="profile-badges"
      title="Badges"
      note={`${earned} of ${badges.length}`}
      guide="badges"
      className="grid gap-4 pt-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <p className="text-muted-foreground text-base tabular-nums">
          {earned} of {badges.length}
          {donated &&
            ". Supporter shows with a profile you share, unless you donated without your name."}
        </p>
        <BadgeAudience audience={audience} />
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
    </FoldSection>
  );
}
