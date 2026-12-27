"use server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { series, workplaces } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { rollPattern } from "@/lib/roll-credentials";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { seriesOfStudents } from "@/lib/schedule/admin-data";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { studentDirectory } from "@/lib/student-directory";
import { findPlace } from "./places";

/** Moves the students of a series to the Alumni page, or back again. */
export async function setGraduated(input: {
  code: string;
  graduated: boolean;
}) {
  return runAction(async (access) => {
    if (!access.isAdmin)
      throw new ActionError("Only the administrator can do that.");
    const code = String(input.code);
    const [row] = await getScheduleDb()
      .update(series)
      .set({ graduated: input.graduated === true, updatedAt: new Date() })
      .where(eq(series.code, code))
      .returning({ code: series.code });
    if (!row) throw new ActionError(`Series ${code} was not found.`);
  });
}

const text = (what: string, most = 100) =>
  z
    .string()
    .trim()
    .min(1, `Write ${what}.`)
    .max(most, `Use ${most} letters or fewer for ${what}.`);
const workInput = z.object({
  company: text("where you work"),
  job: z
    .string()
    .trim()
    .max(100, "Use 100 letters or fewer for the job.")
    .default(""),
  /** From the list of cities. Nothing keeps the city that is saved. */
  place: z.string().max(400).optional(),
});
export type WorkInput = z.input<typeof workInput> & {
  /** Only the administrator writes about somebody else. */
  roll?: string;
  /** For a graduate without an account. */
  name?: string;
};

/** Whose workplace this is about, when this person may change it. */
function whose(access: ScheduleAccess, roll: string | undefined) {
  const own = access.studentId.slice(8);
  if (!roll || roll === own) return own;
  if (!access.isAdmin)
    throw new ActionError("You can only change your own workplace.");
  if (!rollPattern.test(roll))
    throw new ActionError("Enter a seven digit Mechatronics roll number.");
  return roll;
}

export async function saveWorkplace(input: WorkInput) {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    const roll = whose(access, input.roll?.trim());
    const read = workInput.safeParse(input);
    if (!read.success) throw new ActionError(read.error.issues[0].message);
    const { place: key, company, job } = read.data;
    const [seriesOf, { people }] = await Promise.all([
      seriesOfStudents(),
      studentDirectory(),
    ]);
    const code = seriesOf(roll);
    if (!access.graduatedSeries.includes(code))
      throw new ActionError(`${code} Series has not graduated yet.`);
    const account = people.find((person) => person.roll === roll);
    const named = account
      ? { success: true as const, data: account.name.slice(0, 100) }
      : text("their name").safeParse(input.name ?? "");
    if (!named.success) throw new ActionError(named.error.issues[0].message);
    const db = getScheduleDb();
    const place = key ? findPlace(key) : undefined;
    const [saved] = place
      ? [place]
      : await db.select().from(workplaces).where(eq(workplaces.roll, roll));
    if (!saved || (key && !place))
      throw new ActionError("Choose the city from the list.");
    const values = {
      name: named.data,
      company,
      job,
      city: saved.city,
      country: saved.country,
      lat: saved.lat,
      lng: saved.lng,
      savedBy: access.studentId.slice(8),
      updatedAt: new Date(),
    };
    await db
      .insert(workplaces)
      .values({ roll, ...values })
      .onConflictDoUpdate({ target: workplaces.roll, set: values });
  });
}

export async function removeWorkplace(input: { roll?: string }) {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    await getScheduleDb()
      .delete(workplaces)
      .where(eq(workplaces.roll, whose(access, input.roll)));
  });
}
