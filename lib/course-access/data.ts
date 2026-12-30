import "server-only";
import { and, eq, sql, isNotNull } from "drizzle-orm";
import { cache } from "react";
import { getScheduleDb } from "@/db";
import { coursePrices, curriculum, donations, questions } from "@/db/schema";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { lessonsOf } from "@/lib/lessons/lessons";
import {
  defaultPrice,
  FREE_QUESTIONS,
  included,
  hasPaidContent,
} from "./rules";

export const purchases = cache(async (roll: string) => {
  const rows = await getScheduleDb()
    .select({ course: donations.course })
    .from(donations)
    .where(
      and(
        eq(donations.roll, roll),
        eq(donations.state, "verified"),
        isNotNull(donations.course),
      ),
    );
  return new Set(rows.map((r) => r.course));
});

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
    select p.course_code from ${donations} p where p.roll=${access.studentId.slice(8)}
      and p.course_code is not null and p.state='verified'
  ) or ${questions.id} in (
    select id from (
      select id, row_number() over (partition by course_code order by created_at,id) as position
      from ${questions} where state <> 'retired'
    ) samples where position <= ${FREE_QUESTIONS}
  ))`;
}

export const offerings = cache(async () => {
  const rows = await getScheduleDb()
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
    .orderBy(curriculum.level, curriculum.code);
  // Never collect a payment if the free sample already contains everything.
  return rows
    .map((row) => ({ ...row, lessonCount: lessonsOf(row.code).length }))
    .filter(hasPaidContent)
    .map((row) => ({
      ...row,
      amount: row.price ?? defaultPrice(row.credits),
    }));
});
