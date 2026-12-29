"use server";
import { and, eq, inArray, or } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { memories } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { deleteFiles } from "@/lib/storage";
import { memoryInput } from "./rules";
import { pictureKeys } from "./words";

/** This picture, if the person added it or runs its series. */
function changeable(access: ScheduleAccess, id: string) {
  if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
  if (!z.uuid().safeParse(id).success) throw new ActionError(GONE);
  if (access.isAdmin) return eq(memories.id, id);
  return and(
    eq(memories.id, id),
    or(
      eq(memories.roll, access.studentId.slice(8)),
      inArray(memories.seriesCode, access.editableSeries),
    ),
  );
}
const GONE = "This photo is no longer here, or it is not yours to change.";

export async function changeMemory(input: {
  id: string;
  caption: string;
  takenOn: string;
}) {
  return runAction(async (access) => {
    const own = changeable(access, input.id);
    const read = memoryInput.safeParse(input);
    if (!read.success) throw new ActionError(read.error.issues[0].message);
    const changed = await getScheduleDb()
      .update(memories)
      .set({ ...read.data, updatedAt: new Date() })
      .where(own)
      .returning({ id: memories.id });
    if (!changed.length) throw new ActionError(GONE);
  });
}

export async function deleteMemory(input: { id: string }) {
  return runAction(async (access) => {
    const own = changeable(access, input.id);
    await getScheduleDb().transaction(async (tx) => {
      const [gone] = await tx
        .delete(memories)
        .where(own)
        .returning({ id: memories.id });
      if (!gone) throw new ActionError(GONE);
      // If this fails the photo stays in the album, and can be deleted again.
      await deleteFiles(Object.values(pictureKeys(gone.id)));
    });
  });
}
