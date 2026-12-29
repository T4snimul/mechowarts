import { randomUUID } from "node:crypto";
import { eq, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { memories } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { canSeeAlbum } from "@/lib/memories/data";
import { keepPicture } from "@/lib/memories/pictures";
import { memoryInput } from "@/lib/memories/rules";
import {
  MOST_BYTES,
  MOST_SERIES_BYTES,
  MOST_UPLOAD_BYTES,
  pictureKeys,
  UPLOAD_HEADER,
} from "@/lib/memories/words";
import { noAccessReason } from "@/lib/schedule/access";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { deleteFiles, NO_STORAGE, saveFile, storageReady } from "@/lib/storage";

const refuse = (status: number, error: string) =>
  Response.json({ error }, { status });

/** Adds one picture to the album of a series. */
export async function POST(request: Request) {
  try {
    const access = await getDashboardAccess();
    if (!access) return refuse(401, await noAccessReason());
    if (guestMode()) return refuse(403, NOT_FOR_GUESTS);
    if (!storageReady()) return refuse(503, NO_STORAGE);
    if (!request.headers.get(UPLOAD_HEADER))
      return refuse(403, "Add photos from the Memories page.");
    if (Number(request.headers.get("content-length")) > MOST_UPLOAD_BYTES * 1.1)
      return refuse(413, "This photo is too big.");
    const form = await request.formData();
    const code = String(form.get("series") ?? "");
    if (!canSeeAlbum(access, code))
      return refuse(403, "You can only add photos to your own series.");
    const read = memoryInput.safeParse({
      caption: form.get("caption") ?? "",
      takenOn: form.get("takenOn"),
    });
    if (!read.success) return refuse(400, read.error.issues[0].message);
    const photo = form.get("photo");
    if (!(photo instanceof File)) return refuse(400, "Choose a photo.");
    if (photo.size > MOST_UPLOAD_BYTES)
      return refuse(413, "This photo is too big.");
    const picture = await keepPicture(Buffer.from(await photo.arrayBuffer()));
    if (!picture) return refuse(415, "This is not a photo we can read.");
    const { small, large, ...facts } = picture;
    const id = randomUUID();
    const keys = pictureKeys(id);
    let added = false;
    try {
      await Promise.all([
        saveFile(keys.small, small, "image/webp"),
        saveFile(keys.large, large, "image/webp"),
      ]);
      const full = await getScheduleDb().transaction(async (tx) => {
        // One at a time, so two uploads can't both take the last free space.
        await tx.execute(
          sql`select pg_advisory_xact_lock(hashtext('memories'))`,
        );
        const total = sql<number>`coalesce(sum(${memories.bytes}), 0)`.mapWith(
          Number,
        );
        const [used] = await tx
          .select({
            all: total,
            here: sql<number>`coalesce(sum(${memories.bytes}) filter (where ${eq(memories.seriesCode, code)}), 0)`.mapWith(
              Number,
            ),
          })
          .from(memories);
        if (used.here + facts.bytes > MOST_SERIES_BYTES)
          return `The album of ${code} Series is full. Delete some photos first.`;
        if (used.all + facts.bytes > MOST_BYTES)
          return "There is no room for more photos right now. Tell the administrator.";
        await tx.insert(memories).values({
          ...read.data,
          ...facts,
          id,
          seriesCode: code,
          roll: access.studentId.slice(8),
        });
      });
      if (full) return refuse(409, full);
      added = true;
    } finally {
      if (!added) await deleteFiles(Object.values(keys)).catch(() => {});
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error(
      "Adding a memory failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return refuse(500, "This photo could not be saved.");
  }
}
