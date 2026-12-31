"use server";

import { getScheduleDb } from "@/db";
import { studentProfileFields } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { isProfileVisibility } from "@/lib/student-profile";

/** Who may see the student's badges on Students. */
export const shareBadges = async (visibility: string) =>
  runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    if (!isProfileVisibility(visibility))
      throw new ActionError("Choose who may see your badges.");
    await getScheduleDb()
      .insert(studentProfileFields)
      .values({
        roll: access.studentId.slice("student:".length),
        fieldKey: "badges",
        visibility,
      })
      .onConflictDoUpdate({
        target: [studentProfileFields.roll, studentProfileFields.fieldKey],
        set: { visibility, updatedAt: new Date() },
      });
  });
