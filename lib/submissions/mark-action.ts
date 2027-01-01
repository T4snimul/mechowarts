"use server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { privateSubmissions } from "@/db/schema";
import { getScheduleAccess, noAccessReason } from "@/lib/schedule/access";
import { getSemesterOptions, loadSemesterData } from "@/lib/schedule/queries";
import type { ActionResult, SubmittedMark } from "@/lib/schedule/types";
import { submissionsOf } from "./list";

const schema = z.object({
  semesterId: z.uuid(),
  courseId: z.uuid(),
  item: z.string().min(1).max(120),
  status: z.enum(["todo", "ready", "submitted"]),
});

/** Keeps what a student says about their own work. Nobody else sees it. */
export async function markSubmittedAction(
  input: SubmittedMark,
): Promise<ActionResult> {
  const access = await getScheduleAccess();
  if (!access) return { ok: false, error: await noAccessReason() };
  const parsed = schema.safeParse(input);
  if (!access.ownSeriesConfigured || !parsed.success)
    return { ok: false, error: "This is unavailable for this account." };
  const { semesterId, courseId, item, status } = parsed.data;
  const semester = (await getSemesterOptions(access.ownSeries, false)).find(
    ({ id, state }) => id === semesterId && state === "active",
  );
  if (!semester) return { ok: false, error: "This semester is not open." };
  const data = await loadSemesterData(semester, null, true);
  const known = submissionsOf(data, {
    group: access.ownGroup,
    now: new Date(),
    own: access.ownGroup,
  }).some(({ mark }) => mark?.item === item && mark.courseId === courseId);
  if (!known)
    return {
      ok: false,
      error: "This submission is not there any more. Refresh the page.",
    };
  const row = { userId: access.studentId, courseId, item };
  const db = getScheduleDb();
  if (status !== "todo") {
    const submitted = status === "submitted";
    await db
      .insert(privateSubmissions)
      .values({ ...row, submitted })
      .onConflictDoUpdate({
        target: [
          privateSubmissions.userId,
          privateSubmissions.courseId,
          privateSubmissions.item,
        ],
        set: { submitted },
      });
  } else
    await db
      .delete(privateSubmissions)
      .where(
        and(
          eq(privateSubmissions.userId, row.userId),
          eq(privateSubmissions.courseId, courseId),
          eq(privateSubmissions.item, item),
        ),
      );
  return { ok: true };
}
