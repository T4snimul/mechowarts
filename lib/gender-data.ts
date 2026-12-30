import "server-only";
import { and, eq, sql } from "drizzle-orm";
import { cache } from "react";
import { getScheduleDb } from "@/db";
import { studentProfileFields } from "@/db/schema";
import { GENDER_FIELD, isGender, type Gender } from "./gender";

const field = () => eq(studentProfileFields.fieldKey, GENDER_FIELD);

/** The gender of everyone who told it, by their roll. */
export const genders = cache(async () => {
  const rows = await getScheduleDb()
    .select({
      roll: studentProfileFields.roll,
      value: studentProfileFields.value,
    })
    .from(studentProfileFields)
    .where(field());
  return new Map<string, Gender>(
    rows.flatMap(({ roll, value }) => (isGender(value) ? [[roll, value]] : [])),
  );
});

type Db = Pick<ReturnType<typeof getScheduleDb>, "insert" | "select">;

/** Saves it for the first time. What is there already stays. */
export async function firstGender(db: Db, roll: string, gender: Gender) {
  await db
    .insert(studentProfileFields)
    .values({
      roll,
      fieldKey: GENDER_FIELD,
      value: gender,
      visibility: "private",
    })
    .onConflictDoNothing();
}

/** What is saved for one student. */
export async function genderOf(db: Db, roll: string) {
  const [row] = await db
    .select({ value: studentProfileFields.value })
    .from(studentProfileFields)
    .where(and(eq(studentProfileFields.roll, roll), field()));
  return isGender(row?.value) ? row.value : null;
}

/** Puts a mistake right. Only for the administrator. */
export async function correctGender(db: Db, roll: string, gender: Gender) {
  await db
    .insert(studentProfileFields)
    .values({
      roll,
      fieldKey: GENDER_FIELD,
      value: gender,
      visibility: "private",
    })
    .onConflictDoUpdate({
      target: [studentProfileFields.roll, studentProfileFields.fieldKey],
      set: { value: gender, updatedAt: sql`now()` },
    });
}
