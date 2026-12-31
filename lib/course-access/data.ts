import "server-only";
import { and, desc, eq, isNotNull, or, sql } from "drizzle-orm";
import { cache } from "react";
import { getScheduleDb } from "@/db";
import {
  coursePrices,
  courseSettings,
  curriculum,
  donations,
  questions,
  semesterDiscounts,
} from "@/db/schema";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { lessonsOf } from "@/lib/lessons/lessons";
import {
  DEFAULTS,
  defaultPrice,
  included,
  hasPaidContent,
  semesterOffer,
} from "./rules";

export const loadSettings = cache(async () => {
  const [row] = await getScheduleDb().select().from(courseSettings);
  return row ?? DEFAULTS;
});

/** The courses of a student. A semester opens every course in it. */
export const purchases = cache(async (roll: string) => {
  const rows = await getScheduleDb()
    .select({ course: curriculum.code })
    .from(donations)
    .innerJoin(
      curriculum,
      or(
        eq(curriculum.code, donations.course),
        eq(curriculum.level, donations.semester),
      ),
    )
    .where(and(eq(donations.roll, roll), eq(donations.state, "verified")));
  return new Set(rows.map((r) => r.course));
});

/** What a student sent for courses and semesters, the latest first. */
export const ownPayments = (roll: string) =>
  getScheduleDb()
    .select({
      id: donations.id,
      course: donations.course,
      semester: donations.semester,
      trxId: donations.trxId,
      state: donations.state,
      amount: donations.amount,
    })
    .from(donations)
    .where(
      and(
        eq(donations.roll, roll),
        or(isNotNull(donations.course), isNotNull(donations.semester)),
      ),
    )
    .orderBy(desc(donations.createdAt));

export async function unlocked(access: ScheduleAccess, course: string) {
  return (
    included(access) || (await purchases(access.studentId.slice(8))).has(course)
  );
}

// Apply the same sample to searches, direct links and solutions. Filtering
// first by topic or search text would let each search expose ten more.
export function visibleQuestion(access: ScheduleAccess) {
  if (included(access)) return undefined;
  // Rank once per query. A correlated LIMIT would sort a course for every row.
  return sql`(${questions.courseCode} in (
    select c.code from ${donations} p
      join ${curriculum} c on c.code = p.course_code or c.level = p.semester
      where p.roll=${access.studentId.slice(8)} and p.state='verified'
  ) or ${questions.id} in (
    select id from (
      select id, row_number() over (partition by course_code order by created_at,id) as position
      from ${questions} where state <> 'retired'
    ) samples where position <= coalesce(
      (select free_questions from ${courseSettings}), ${DEFAULTS.freeQuestions}::int)
  ))`;
}

export const offerings = cache(async () => {
  const [settings, rows] = await Promise.all([
    loadSettings(),
    getScheduleDb()
      .select({
        code: curriculum.code,
        title: curriculum.title,
        level: curriculum.level,
        type: curriculum.type,
        credits: curriculum.credits,
        price: coursePrices.amount,
        questionCount:
          sql<number>`(select count(*) from ${questions} q where q.course_code=${curriculum.code} and q.state<>'retired')`.mapWith(
            Number,
          ),
      })
      .from(curriculum)
      .leftJoin(coursePrices, eq(coursePrices.course, curriculum.code))
      .orderBy(curriculum.level, curriculum.code),
  ]);
  // Never collect a payment if the free sample already contains everything.
  return rows
    .map((row) => ({ ...row, lessonCount: lessonsOf(row.code).length }))
    .filter((row) => hasPaidContent(row, settings))
    .map((row) => ({
      ...row,
      amount: row.price ?? defaultPrice(row.credits, settings.perCredit),
    }));
});

/** Each semester with something to buy, and what it costs this student. */
export async function semesterOffers(owned: {
  has: (code: string) => boolean;
}) {
  const [settings, courses, own] = await Promise.all([
    loadSettings(),
    offerings(),
    getScheduleDb().select().from(semesterDiscounts),
  ]);
  return [...new Set(courses.map(({ level }) => level))].map((level) => {
    const all = courses.filter((course) => course.level === level);
    /** Empty when it follows the discount for all semesters. */
    const ownPercent = own.find((row) => row.level === level)?.percent ?? null;
    const percent = ownPercent ?? settings.semesterPercent;
    return {
      level,
      courses: all,
      ownPercent,
      percent,
      ...semesterOffer(all, owned, percent),
    };
  });
}
