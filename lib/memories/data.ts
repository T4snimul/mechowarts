import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { getImageProps } from "next/image";
import { getScheduleDb } from "@/db";
import { memories } from "@/db/schema";
import { canEditSeries, type ScheduleAccess } from "@/lib/schedule/access";
import { studentDirectory } from "@/lib/student-directory";
import { classPhotos } from "./class-photos";
import type { Memory } from "./words";

/**
 * An album is only for the series itself, to look at and to add to. The
 * administrator sees them all, to take away what should not be there.
 */
export const canSeeAlbum = (access: ScheduleAccess, code: string) =>
  access.configuredSeriesCodes.includes(code) &&
  (access.isAdmin || access.ownSeries === code);

function classPhoto(code: string): Memory[] {
  const photo = classPhotos[code];
  if (!photo) return [];
  return [
    {
      ...photo,
      id: "class-" + code,
      // Twice this size, which is sharp on every screen.
      small: getImageProps({ src: photo.src, alt: "", width: 540, height: 304 })
        .props.src,
      large: photo.src,
      caption: `Mechatronics, ${code} Series`,
      takenOn: null,
      by: null,
      mine: false,
    },
  ];
}

/** The album of a series, from the class photo and the first day to the last. */
export async function loadAlbum(access: ScheduleAccess, code: string) {
  if (!canSeeAlbum(access, code)) return [];
  const roll = access.studentId.slice(8);
  const [rows, { people }] = await Promise.all([
    getScheduleDb()
      .select({
        id: memories.id,
        roll: memories.roll,
        caption: memories.caption,
        takenOn: memories.takenOn,
        width: memories.width,
        height: memories.height,
        blur: memories.blur,
      })
      .from(memories)
      .where(eq(memories.seriesCode, code))
      .orderBy(asc(memories.takenOn), asc(memories.createdAt)),
    studentDirectory(),
  ]);
  const names = new Map(people.map((person) => [person.roll, person.name]));
  const runs = canEditSeries(access, code);
  return [
    ...classPhoto(code),
    ...rows.map(({ roll: by, ...row }): Memory => ({
      ...row,
      small: `/api/memories/${row.id}/small`,
      large: `/api/memories/${row.id}/large`,
      by: names.get(by) ?? by,
      mine: runs || by === roll,
    })),
  ];
}

/** One picture. Only its own column is read, so nothing loads for nothing. */
export async function loadPicture(
  access: ScheduleAccess,
  id: string,
  size: "small" | "large",
) {
  const [row] = await getScheduleDb()
    .select({ data: memories[size], code: memories.seriesCode })
    .from(memories)
    .where(
      and(
        eq(memories.id, id),
        access.isAdmin ? undefined : eq(memories.seriesCode, access.ownSeries),
      ),
    );
  return row && canSeeAlbum(access, row.code) ? row.data : undefined;
}
