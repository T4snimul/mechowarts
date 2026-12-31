import "server-only";
import { rollName } from "@/lib/deleted-roll";
import { asc, eq } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { memories } from "@/db/schema";
import { guestMode } from "@/lib/guest-rules";
import { canEditSeries, type ScheduleAccess } from "@/lib/schedule/access";
import { fileLink, storageReady } from "@/lib/storage";
import { studentDirectory } from "@/lib/student-directory";
import { classPhotos } from "./class-photos";
import { pictureKeys, type Memory } from "./words";

/**
 * An album is only for the series itself, to look at and to add to. The
 * administrator sees the others too, to take away what should not be there, but
 * only while admin editing is on: ask with `getDashboardAccess`.
 */
export const canSeeAlbum = (access: ScheduleAccess, code: string) =>
  access.configuredSeriesCodes.includes(code) &&
  (access.isAdmin || access.ownSeries === code);

/** Links to both pictures. They open for anyone who has them, so ask first. */
async function links(id: string) {
  const { small, large } = pictureKeys(id);
  const [first, second] = await Promise.all([fileLink(small), fileLink(large)]);
  return { small: first, large: second };
}

async function classPhoto(code: string): Promise<Memory[]> {
  const photo = classPhotos[code];
  if (!photo) return [];
  return [
    {
      ...photo,
      ...(await links("class-" + code)),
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
  if (!canSeeAlbum(access, code) || guestMode() || !storageReady()) return [];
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
    ...(await classPhoto(code)),
    ...(await Promise.all(
      rows.map(async ({ roll: by, ...row }): Promise<Memory> => ({
        ...row,
        ...(await links(row.id)),
        by: names.get(by) ?? rollName(by),
        mine: runs || by === roll,
      })),
    )),
  ];
}
