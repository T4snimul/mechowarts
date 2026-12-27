import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { and, asc, eq } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { memories } from "@/db/schema";
import { canEditSeries, type ScheduleAccess } from "@/lib/schedule/access";
import { studentDirectory } from "@/lib/student-directory";
import { classPhotos } from "./class-photos";
import type { Memory } from "./words";

/**
 * An album is only for the series itself, to look at and to add to. The
 * administrator sees the others too, to take away what should not be there, but
 * only while admin editing is on: ask with `getDashboardAccess`.
 */
export const canSeeAlbum = (access: ScheduleAccess, code: string) =>
  access.configuredSeriesCodes.includes(code) &&
  (access.isAdmin || access.ownSeries === code);

const address = (id: string) => ({
  small: `/api/memories/${id}/small`,
  large: `/api/memories/${id}/large`,
});

function classPhoto(code: string): Memory[] {
  const photo = classPhotos[code];
  if (!photo) return [];
  return [
    {
      ...photo,
      ...address("class-" + code),
      id: "class-" + code,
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
      ...address(row.id),
      by: names.get(by) ?? by,
      mine: runs || by === roll,
    })),
  ];
}

/** One picture, if this person may see its album. */
export async function loadPicture(
  access: ScheduleAccess,
  id: string,
  size: "small" | "large",
) {
  const code = /^class-(\d\d)$/.exec(id)?.[1];
  if (code) {
    if (!classPhotos[code] || !canSeeAlbum(access, code)) return;
    const [end, type] =
      size === "small" ? [".webp", "image/webp"] : [".jpg", "image/jpeg"];
    const file = join(
      process.cwd(),
      "data/class-photos",
      `${code}-${size}${end}`,
    );
    return { data: await readFile(file), type };
  }
  if (!z.uuid().safeParse(id).success) return;
  // Only its own column is read, so nothing loads for nothing.
  const [row] = await getScheduleDb()
    .select({ data: memories[size], code: memories.seriesCode })
    .from(memories)
    .where(
      and(
        eq(memories.id, id),
        access.isAdmin ? undefined : eq(memories.seriesCode, access.ownSeries),
      ),
    );
  if (row && canSeeAlbum(access, row.code))
    return { data: row.data, type: "image/webp" };
}
