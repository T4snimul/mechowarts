import "server-only";
import { getScheduleDb } from "@/db";
import { workplaces } from "@/db/schema";
import type { BadgeId } from "@/lib/badges/list";
import { shownBadges } from "@/lib/badges/shown";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { seriesOfStudents } from "@/lib/schedule/admin-data";
import { studentDirectory } from "@/lib/student-directory";
import { visibleDetails } from "@/lib/student-profile";
import {
  directoryRows,
  type ProfileFieldRow,
} from "@/lib/student-profile-data";
import type { Work } from "./words";

export type Graduate = {
  roll: string;
  name: string;
  image: string | null;
  series: string;
  /** Without one, the name was written down by the administrator. */
  account: boolean;
  work: Work | null;
  /** What they share on their profile. */
  fields: NonNullable<ReturnType<typeof visibleDetails>>;
  badges: BadgeId[];
};

/**
 * The graduates this student may see: who is on the map, since everyone there
 * chose to be, and who shares their profile. One always sees oneself.
 */
export async function loadGraduates(access: ScheduleAccess, viewer: string) {
  if (!access.graduatedSeries.length)
    return { graduates: [], incomplete: false };
  const [{ people, incomplete }, rows, seriesOf, works] = await Promise.all([
    studentDirectory(viewer),
    directoryRows(),
    seriesOfStudents(),
    getScheduleDb()
      .select({
        roll: workplaces.roll,
        name: workplaces.name,
        company: workplaces.company,
        job: workplaces.job,
        city: workplaces.city,
        country: workplaces.country,
        lat: workplaces.lat,
        lng: workplaces.lng,
      })
      .from(workplaces),
  ]);
  const badges = await shownBadges(rows, viewer);
  const shared = Map.groupBy(rows, (row: ProfileFieldRow) => row.roll);
  const work = new Map(
    works.map(({ roll, name, ...work }) => [roll, { name, work }]),
  );
  const known = new Set(people.map(({ roll }) => roll));
  const everyone = [
    ...people.map((person) => ({ ...person, account: true })),
    ...works
      .filter(({ roll }) => !known.has(roll))
      .map(({ roll, name }) => ({ roll, name, image: null, account: false })),
  ];
  const graduates = everyone.flatMap((person): Graduate[] => {
    const { roll } = person;
    const series = seriesOf(roll);
    if (!access.graduatedSeries.includes(series)) return [];
    const fields = visibleDetails(shared.get(roll) ?? [], viewer, roll);
    const own = work.get(roll)?.work ?? null;
    if (!fields && !own && roll !== viewer) return [];
    return [
      {
        ...person,
        series,
        work: own,
        fields: fields ?? [],
        badges: badges.get(roll) ?? [],
      },
    ];
  });
  return {
    graduates: graduates.sort(
      (a, b) =>
        b.series.localeCompare(a.series) || a.name.localeCompare(b.name),
    ),
    incomplete,
  };
}
