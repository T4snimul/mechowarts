import { randomUUID } from "node:crypto";
import { and, eq, isNull, lt, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { wallPhotos } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { keepPicture } from "@/lib/memories/pictures";
import { noAccessReason } from "@/lib/schedule/access";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { deleteFiles, NO_STORAGE, saveFile, storageReady } from "@/lib/storage";
import {
  MOST_FREE_BYTES,
  MOST_UPLOAD_BYTES,
  photoKeys,
  UPLOAD_HEADER,
} from "@/lib/wall/rules";
import { freeBytes, storageOf } from "@/lib/wall/storage";

const refuse = (status: number, error: string, full = false) =>
  Response.json({ error, ...(full && { full }) }, { status });

/** A photo whose post was never sent is thrown away after this long. */
const FORGOTTEN_MS = 60 * 60_000;

async function clearForgotten(roll: string) {
  await getScheduleDb().transaction(async (tx) => {
    const gone = await tx
      .delete(wallPhotos)
      .where(
        and(
          eq(wallPhotos.roll, roll),
          isNull(wallPhotos.postId),
          lt(wallPhotos.createdAt, new Date(Date.now() - FORGOTTEN_MS)),
        ),
      )
      .returning({ id: wallPhotos.id });
    await deleteFiles(gone.flatMap(({ id }) => Object.values(photoKeys(id))));
  });
}

/** Keeps one photo for a post that is sent right after it. */
export async function POST(request: Request) {
  try {
    const access = await getDashboardAccess();
    if (!access) return refuse(401, await noAccessReason());
    if (guestMode()) return refuse(403, NOT_FOR_GUESTS);
    if (!storageReady()) return refuse(503, NO_STORAGE);
    if (!request.headers.get(UPLOAD_HEADER))
      return refuse(403, "Add photos from the Wall.");
    if (Number(request.headers.get("content-length")) > MOST_UPLOAD_BYTES * 1.1)
      return refuse(413, "This photo is too big.");
    const photo = (await request.formData()).get("photo");
    if (!(photo instanceof File)) return refuse(400, "Choose a photo.");
    if (photo.size > MOST_UPLOAD_BYTES)
      return refuse(413, "This photo is too big.");
    const roll = access.studentId.slice(8);
    await clearForgotten(roll);
    const picture = await keepPicture(Buffer.from(await photo.arrayBuffer()));
    if (!picture) return refuse(415, "This is not a photo we can read.");
    const { small, large, ...facts } = picture;
    const id = randomUUID();
    const keys = photoKeys(id);
    let added = false;
    try {
      await Promise.all([
        saveFile(keys.small, small, "image/webp"),
        saveFile(keys.large, large, "image/webp"),
      ]);
      const full = await getScheduleDb().transaction(async (tx) => {
        // One at a time, so two uploads can't both take the last free space.
        await tx.execute(sql`select pg_advisory_xact_lock(hashtext('wall'))`);
        const { used, limit, boughtMb } = await storageOf(roll, tx);
        if (used + facts.bytes > limit)
          return "Your storage is full. Delete a post with photos, or get more storage.";
        // Whoever paid for room gets it.
        if (!boughtMb && (await freeBytes(tx)) + facts.bytes > MOST_FREE_BYTES)
          return "The free storage of all students is full right now. Tell the administrator, or get storage of your own.";
        await tx.insert(wallPhotos).values({ ...facts, id, roll });
      });
      if (full) return refuse(409, full, true);
      added = true;
    } finally {
      if (!added) await deleteFiles(Object.values(keys)).catch(() => {});
    }
    return Response.json({ id });
  } catch (error) {
    console.error(
      "Adding a photo to the Wall failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return refuse(500, "This photo could not be saved.");
  }
}
