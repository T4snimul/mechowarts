import "server-only";
import { asc, eq } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { courses } from "@/db/schema";
import type { ScheduleAccess } from "./access";
import { getSemesterOptions } from "./queries";

/** The courses of the semester a student is in now, the theories first. */
export async function ownCourses(access: ScheduleAccess) {
  if (!access.ownSeriesConfigured) return [];
  const options = await getSemesterOptions(access.ownSeries, false);
  const active = options.find(({ state }) => state === "active");
  if (!active) return [];
  return getScheduleDb()
    .select({ code: courses.code, title: courses.title, type: courses.type })
    .from(courses)
    .where(eq(courses.semesterId, active.id))
    .orderBy(asc(courses.type), asc(courses.code));
}
export type OwnCourse = Awaited<ReturnType<typeof ownCourses>>[number];
