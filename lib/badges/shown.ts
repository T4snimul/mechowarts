import "server-only";
import { and, inArray, ne } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { studentBadges } from "@/db/schema";
import { shownSupporters } from "@/lib/donations/donors";
import {
  isProfileVisibility,
  profileFieldVisible,
  type ProfileVisibility,
} from "@/lib/student-profile";
import { badges, type BadgeId } from "./list";

/**
 * Who may see a student's badges: whoever sees their profile, until they choose
 * something else beside the badges.
 */
export const badgeAudience = (
  rows: { fieldKey: string; visibility: string }[],
): ProfileVisibility => {
  const saved = (key: string) =>
    rows.find(({ fieldKey }) => fieldKey === key)?.visibility;
  const audience = saved("badges") ?? saved("profile");
  return isProfileVisibility(audience) ? audience : "private";
};

/**
 * The badges of these people that the viewer may see. Supporter shows by
 * itself, except for whoever gave without a name.
 */
export async function shownBadges(
  /** What each of them shares, from `directoryRows`. */
  rows: { roll: string; fieldKey: string; visibility: string }[],
  viewer: string,
): Promise<Map<string, BadgeId[]>> {
  const open = [...Map.groupBy(rows, ({ roll }) => roll)].flatMap(
    ([roll, own]) => {
      const audience = badgeAudience(own);
      return audience !== "private" &&
        profileFieldVisible(viewer, roll, audience)
        ? [roll]
        : [];
    },
  );
  const [donors, earned] = await Promise.all([
    shownSupporters(),
    open.length
      ? getScheduleDb()
          .select({ roll: studentBadges.roll, badge: studentBadges.badge })
          .from(studentBadges)
          .where(
            and(
              inArray(studentBadges.roll, open),
              ne(studentBadges.badge, "supporter"),
            ),
          )
      : [],
  ]);
  const shown = new Map<string, BadgeId[]>(
    donors.map((roll) => [roll, ["supporter"]]),
  );
  // In the order of the list, whatever order they were earned in.
  for (const { id } of badges)
    for (const { roll, badge } of earned)
      if (badge === id) shown.set(roll, [...(shown.get(roll) ?? []), id]);
  return shown;
}
