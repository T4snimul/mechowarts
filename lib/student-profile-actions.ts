"use server";
import { revalidatePath } from "next/cache";
import { sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { studentProfileFields } from "@/db/schema";
import { isGender } from "@/lib/gender";
import { correctGender, firstGender, genderOf } from "@/lib/gender-data";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { whyNoAccess } from "@/lib/signed-out";
import { getStudentSession } from "@/lib/student-session";
import { studentRoll } from "@/lib/student-directory";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import {
  PROFILE_FIELD_KEYS,
  PROFILE_SAVED,
  audienceKeyOf,
  detailIssue,
  isProfileVisibility,
  tidyDetail,
} from "./student-profile";
import { getProfileFieldRows } from "./student-profile-data";

const GENDER_SET =
  "Your gender is saved already. Ask the administrator if it is wrong.";

/**
 * Saves the gender of a student once. It decides whose pictures they see, so
 * only the administrator can change it afterwards.
 */
export async function saveOwnGender(form: FormData): Promise<string> {
  if (guestMode()) return NOT_FOR_GUESTS;
  const session = await getStudentSession();
  if (!session?.allowed || session.pendingApproval || !session.profile)
    return whyNoAccess(session);
  const roll = studentRoll(session.profile);
  if (form.get("roll") !== roll)
    return "Someone else is signed in now. Load the page again.";
  const gender = form.get("gender");
  if (!isGender(gender)) return "Choose male or female.";
  try {
    const db = getScheduleDb();
    await firstGender(db, roll, gender);
    if ((await genderOf(db, roll)) !== gender) return GENDER_SET;
  } catch {
    return "Could not save it. Please try again.";
  }
  revalidatePath("/dashboard", "layout");
  return PROFILE_SAVED;
}

/** What a new student fills in after their first visit, all at once. */
export async function saveWelcome(previous: string, form: FormData) {
  if (form.has("gender")) {
    const result = await saveOwnGender(form);
    if (result !== PROFILE_SAVED) return result;
  }
  return form.has("audience-profile")
    ? saveStudentProfile(previous, form)
    : PROFILE_SAVED;
}

/** Puts a wrong gender right. */
export const setStudentGender = async (input: {
  roll: string;
  gender: string;
}) =>
  runAction(async (access) => {
    if (!access.isAdmin)
      throw new ActionError("Only the administrator can do this.");
    const { roll, gender } = input;
    if (!/^\d{2}08\d{3}$/.test(roll) || !isGender(gender))
      throw new ActionError("Choose male or female.");
    await correctGender(getScheduleDb(), roll, gender);
    return undefined;
  });

export async function saveStudentProfile(_previous: string, form: FormData) {
  if (guestMode()) return NOT_FOR_GUESTS;
  const session = await getStudentSession();
  if (!session?.allowed || session.pendingApproval || !session.profile)
    return whyNoAccess(session);
  const roll = studentRoll(session.profile);
  if (form.get("roll") !== roll)
    return "Someone else is signed in now. Load the page again.";
  try {
    const saved = new Map(
      (await getProfileFieldRows(roll)).map((row) => [row.fieldKey, row.value]),
    );
    const rows: (typeof studentProfileFields.$inferInsert)[] = [];
    for (const fieldKey of ["profile", ...PROFILE_FIELD_KEYS] as const) {
      const shown = fieldKey === "profile" ? fieldKey : audienceKeyOf(fieldKey);
      const visibility = form.get("audience-" + shown);
      const raw =
        fieldKey === "profile"
          ? ""
          : // A page that was open before there was a box for places.
            (form.get(fieldKey) ??
            (shown === fieldKey ? null : (saved.get(fieldKey) ?? "")));
      if (
        !isProfileVisibility(visibility) ||
        typeof raw !== "string" ||
        raw.length > 160
      )
        return "Check your entries and visibility settings.";
      // What was saved before these checks may stay as it is.
      const issue =
        fieldKey !== "profile" &&
        raw.trim() !== (saved.get(fieldKey) ?? "") &&
        detailIssue(fieldKey, raw);
      if (issue) return issue;
      const value = fieldKey === "profile" ? "" : tidyDetail(fieldKey, raw);
      rows.push({ roll, fieldKey, visibility, value: value || null });
    }
    await getScheduleDb()
      .insert(studentProfileFields)
      .values(rows)
      .onConflictDoUpdate({
        target: [studentProfileFields.roll, studentProfileFields.fieldKey],
        set: {
          value: sql`excluded.value`,
          visibility: sql`excluded.visibility`,
          updatedAt: sql`now()`,
        },
      });
  } catch {
    return "Could not save your profile. Please try again.";
  }
  revalidatePath("/dashboard/profile");
  revalidatePath("/dashboard/family/students");
  return PROFILE_SAVED;
}
