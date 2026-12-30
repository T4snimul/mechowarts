import "server-only";
import { and, asc, count, eq, ne, type SQL } from "drizzle-orm";
import { z } from "zod";
import { visibleQuestion } from "@/lib/course-access/data";
import { getScheduleDb } from "@/db";
import {
  challenges,
  curriculum,
  questions,
  studentPlacements,
} from "@/db/schema";
import { clock } from "@/lib/clock";
import { rollOf } from "@/lib/questions/change";
import { topicsOf } from "@/lib/questions/data";
import { practiceLevel } from "@/lib/questions/semester";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { studentDirectory } from "@/lib/student-directory";
import { partOf, peopleByRoll, readChallenges } from "./read";
import { seenBy, SIZES } from "./rules";
import { isDue, settleChallenge } from "./settle";

/** Everyone who studies with the same series, but not the student themselves. */
export async function classmates(access: ScheduleAccess) {
  const [{ people }, placed] = await Promise.all([
    studentDirectory(),
    getScheduleDb()
      .select({
        roll: studentPlacements.roll,
        series: studentPlacements.seriesCode,
      })
      .from(studentPlacements),
  ]);
  // After a re-add it is not the series of their roll.
  const moved = new Map(placed.map(({ roll, series }) => [roll, series]));
  return people
    .filter(
      ({ roll }) =>
        roll !== rollOf(access) &&
        (moved.get(roll) ?? roll.slice(0, 2)) === access.ownSeries,
    )
    .map(({ roll, name }) => ({ roll, name }));
}

/**
 * The courses of the student's semester that have enough short questions, and
 * how many of them each topic has.
 */
async function challengeCourses(access: ScheduleAccess) {
  const level = await practiceLevel(access);
  if (level === null) return [];
  const db = getScheduleDb();
  const [courses, rows] = await Promise.all([
    db
      .select({
        code: curriculum.code,
        title: curriculum.title,
        syllabus: curriculum.syllabus,
      })
      .from(curriculum)
      .where(eq(curriculum.level, level))
      .orderBy(asc(curriculum.code)),
    db
      .select({
        code: questions.courseCode,
        topic: questions.topicKey,
        count: count(),
      })
      .from(questions)
      .innerJoin(curriculum, eq(curriculum.code, questions.courseCode))
      .where(
        and(
          eq(curriculum.level, level),
          ne(questions.state, "retired"),
          visibleQuestion(access),
          ne(questions.kind, "written"),
        ),
      )
      .groupBy(questions.courseCode, questions.topicKey),
  ]);
  return courses.flatMap(({ code, title, syllabus }) => {
    const own = rows.filter((row) => row.code === code);
    const all = own.reduce((sum, row) => sum + row.count, 0);
    if (all < SIZES[0]) return [];
    const topics = new Map<string, number>();
    for (const { key, text } of topicsOf({ syllabus })) {
      const here = own.find((row) => row.topic === key)?.count;
      if (here) topics.set(text, (topics.get(text) ?? 0) + here);
    }
    return [
      {
        code,
        title,
        count: all,
        topics: [...topics].map(([name, count]) => ({ name, count })),
      },
    ];
  });
}

/** Everything the panel of a new challenge lets the student choose from. */
export async function challengeOptions(access: ScheduleAccess) {
  const [courses, people] = await Promise.all([
    challengeCourses(access),
    classmates(access),
  ]);
  return { courses, classmates: people };
}
export type ChallengeOptions = Awaited<ReturnType<typeof challengeOptions>>;

async function load(roll: string, which?: SQL) {
  const read = () => readChallenges(and(partOf(roll), which));
  let found = await read();
  const due = found.filter((challenge) => isDue(challenge, clock().getTime()));
  if (due.length) {
    for (const { id } of due) await settleChallenge(id, roll);
    found = await read();
  }
  if (!found.length) return [];
  const people = await peopleByRoll(roll);
  const now = clock().getTime();
  return found.map((challenge) => seenBy(challenge, roll, people, now));
}

/** The newest challenges a student is part of. */
export const listChallenges = (access: ScheduleAccess) => load(rollOf(access));

/** One of them, or nothing when they are not a player. */
export async function loadChallenge(access: ScheduleAccess, id: string) {
  if (!z.uuid().safeParse(id).success) return null;
  return (await load(rollOf(access), eq(challenges.id, id))).at(0) ?? null;
}
