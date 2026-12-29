import "server-only";
import { and, inArray, ne } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { studentBadges } from "@/db/schema";
import { namedDonors } from "@/lib/donations/donors";
import {
  isProfileVisibility,
  profileFieldVisible,
  type ProfileVisibility,
} from "@/lib/student-profile";
import { badges, type BadgeId } from "./list";

/**
 * The badges of these people that the viewer may see. They are private until a
 * student shares them. Supporter shows by itself, except for whoever gave
 * without a name.
 */
export async function shownBadges(
  /** What each of them shares, from `directoryRows`. */
  rows: { roll: string; fieldKey: string; visibility: string }[],
  viewer: string,
): Promise<Map<string, BadgeId[]>> {
  const audience = new Map<string, ProfileVisibility>();
  for (const { roll, fieldKey, visibility } of rows)
    if (fieldKey === "badges" && isProfileVisibility(visibility))
      audience.set(roll, visibility);
  const open = [...audience]
    .filter(
      ([roll, visibility]) =>
        visibility !== "private" &&
        profileFieldVisible(viewer, roll, visibility),
    )
    .map(([roll]) => roll);
  const [donors, earned] = await Promise.all([
    namedDonors(),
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

/** Who may see a student's own badges. Only they, until they choose. */
export const badgeAudience = (
  rows: { fieldKey: string; visibility: string }[],
): ProfileVisibility => {
  const saved = rows.find(({ fieldKey }) => fieldKey === "badges")?.visibility;
  return isProfileVisibility(saved) ? saved : "private";
};
