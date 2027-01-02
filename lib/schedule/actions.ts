"use server";

import { classTestIssue, marksIssue, testDate } from "./class-tests";
import { splitSyllabus, unwrapLines } from "./syllabus";
import { statuses, type TopicStudyStatus, type TopicStatus } from "./topics";
import {
  and,
  asc,
  desc,
  eq,
  inArray,
  or,
  sql,
  type SQLWrapper,
} from "drizzle-orm";

import { getScheduleDb } from "@/db";
import {
  topicProgress,
  calendarChanges,
  classTests,
  courses,
  curriculum,
  championships,
  memories,
  teachers,
  finalExams,
  privateResults,
  privateFinalResults,
  rollAccounts,
  semesters,
  series,
  seriesRepresentatives,
  studentPlacements,
  studentRoles,
  teacherAssignments,
  weeklyMeetings,
  courseBooks,
  lectureSlides,
  privateSlideProgress,
  privateSubmissions,
  submissionFiles,
  submissions,
} from "@/db/schema";
import { deleteFiles } from "@/lib/storage";
import { isReportOf, labReports } from "@/lib/submissions/list";
import {
  LONGEST_DETAILS,
  submissionKey,
  submissionKinds,
} from "@/lib/submissions/words";
import { rollPattern } from "@/lib/roll-credentials";
import { approvedRoll, verifiedClerkStudent } from "@/lib/student-directory";
import { notifySchedulePublished } from "@/lib/notifications/events";
import { forgetRoleNews, tellRoleTaken } from "@/lib/notifications/role-news";
import { queueCalendarSync, queuePerson } from "@/lib/google-calendar/sync";
import { tellSemester } from "@/lib/notifications/tell";

import { canEditContent, type ScheduleAccess } from "./access";
import { parseScoreToCents, roundedScoreCentsToNumeric } from "./average";
import { seriesLabel } from "./config";
import {
  addDays,
  isDateString,
  isTimeString,
  normalizeTime,
  todayInDhaka,
} from "./dates";
import { placeOf } from "./groups";
import { timetableIssue } from "./timetable";
import { moveCourseTopics, moveQuestionTopics } from "./move-topics";
import { codeKey, findTeacher, nameKey, tidy } from "./names";
import { firstDayIssue, MOST_CREDITS, sessionIssue } from "./semester-rules";
import { lookForBadges, writeTopicStudy } from "./topic-study";
import { optionalText, requireText } from "./checks";
import { applyEdit, isSameSchedule, type Edit } from "./edits";
import { writeDraft } from "./save-draft";
import {
  ActionError,
  changedMeanwhile,
  errorCode,
  runAction,
} from "./run-action";
import {
  canonicalDriveUrl,
  driveLinkIssue,
  parseDriveLink,
  webLink,
} from "./drive";
import type {
  ActionResult,
  CalendarChangeAction,
  ClassTestState,
  CourseType,
  LabGroup,
  Placement,
  RoleAssignment,
  SemesterData,
  SemesterState,
  StudyStatus,
  SubmissionKind,
} from "./types";

function requireAdmin(access: ScheduleAccess) {
  if (!access.isAdmin) {
    throw new ActionError("Only the schedule administrator can do that.");
  }
}

function requireEditor(access: ScheduleAccess, seriesCode: string) {
  if (!access.isAdmin && !access.editableSeries.includes(seriesCode)) {
    throw new ActionError(
      "You can only change schedules for your assigned series.",
    );
  }
}

// Content managers can change slides, books and topic progress, nothing else.
function requireContentEditor(access: ScheduleAccess, seriesCode: string) {
  if (!canEditContent(access, seriesCode)) {
    throw new ActionError(
      "You can only change course content for your assigned series.",
    );
  }
}

type ScheduleDb = ReturnType<typeof getScheduleDb>;
type ScheduleTx = Parameters<Parameters<ScheduleDb["transaction"]>[0]>[0];

/** Every change of a series starts here, so its Google calendar follows. */
async function lockSeries(tx: ScheduleTx, seriesCode: string) {
  queueCalendarSync(seriesCode);
  await tx.execute(
    sql`select pg_advisory_xact_lock(hashtext(${`schedule-series:${seriesCode}`}))`,
  );
}

async function getSemesterForEdit(
  tx: ScheduleTx,
  semesterId: string,
  seriesCode: string,
  /** Nothing for slides, books and topics. The timetable does not touch them. */
  expectedVersion: number | null,
  /** Only to bring it back. Nothing in an archived semester can change. */
  allowArchived = false,
) {
  const [semester] = await tx
    .select()
    .from(semesters)
    .where(
      and(eq(semesters.id, semesterId), eq(semesters.seriesCode, seriesCode)),
    )
    .limit(1);
  if (!semester) {
    throw new ActionError("That semester was not found for this series.");
  }
  if (semester.state === "archived" && !allowArchived) {
    throw new ActionError("Archived semesters are read only.");
  }
  if (expectedVersion !== null && semester.version !== expectedVersion) {
    throw changedMeanwhile("Somebody changed this schedule meanwhile.");
  }
  return semester;
}

/**
 * Says that a semester changed. Call it after every change to its courses,
 * teachers, classes, tests or exams, or students keep seeing the old ones.
 */
async function bumpSemesterVersion(
  tx: ScheduleTx,
  semesterId: string | SQLWrapper,
) {
  await tx
    .update(semesters)
    .set({
      version: sql`${semesters.version} + 1`,
      updatedAt: new Date(),
    })
    .where(
      inArray(
        semesters.id,
        typeof semesterId === "string" ? [semesterId] : semesterId,
      ),
    );
}

/**
 * Remembers the schedule before a change. Call what it returns once the change
 * is saved, so that the bell tells students what is different for them.
 */
async function watchSchedule(
  tx: ScheduleTx,
  semester: { id: string; state: SemesterState },
  access: ScheduleAccess,
) {
  if (semester.state !== "active") return async () => undefined;
  const before = await loadSemesterDataFromTx(tx, semester.id);
  return async () =>
    tellSemester(
      tx,
      before,
      await loadSemesterDataFromTx(tx, semester.id),
      access.studentId.slice("student:".length),
    );
}

async function loadSemesterDataFromTx(
  tx: ScheduleTx,
  semesterId: string,
): Promise<SemesterData> {
  const [semesterRow] = await tx
    .select()
    .from(semesters)
    .where(eq(semesters.id, semesterId))
    .limit(1);
  if (!semesterRow) {
    throw new ActionError("That semester was not found.");
  }
  const courseRows = await tx
    .select()
    .from(courses)
    .where(eq(courses.semesterId, semesterId))
    .orderBy(asc(courses.code));
  const courseIds = courseRows.map((row) => row.id);
  const teacherRows =
    courseIds.length > 0
      ? await tx
          .select()
          .from(teacherAssignments)
          .where(inArray(teacherAssignments.courseId, courseIds))
      : [];
  const meetingRows =
    courseIds.length > 0
      ? await tx
          .select()
          .from(weeklyMeetings)
          .where(inArray(weeklyMeetings.courseId, courseIds))
      : [];
  const changeRows = await tx
    .select()
    .from(calendarChanges)
    .where(eq(calendarChanges.semesterId, semesterId));
  const testRows =
    courseIds.length > 0
      ? await tx
          .select()
          .from(classTests)
          .where(inArray(classTests.courseId, courseIds))
      : [];
  const finalRows =
    courseIds.length > 0
      ? await tx
          .select()
          .from(finalExams)
          .where(inArray(finalExams.courseId, courseIds))
      : [];

  return {
    semester: {
      id: semesterRow.id,
      seriesCode: semesterRow.seriesCode,
      level: semesterRow.level,
      academicSession: semesterRow.academicSession,
      firstTeachingDate: semesterRow.firstTeachingDate,
      labFinals: semesterRow.labFinals,
      vacations: semesterRow.vacations,
      targetTeachingWeeks: semesterRow.targetTeachingWeeks,
      state: semesterRow.state as SemesterState,
      routinePublishedAt: semesterRow.routinePublishedAt
        ? semesterRow.routinePublishedAt.toISOString()
        : null,
      testsPublishedAt: semesterRow.testsPublishedAt
        ? semesterRow.testsPublishedAt.toISOString()
        : null,
      finalsPublishedAt: semesterRow.finalsPublishedAt
        ? semesterRow.finalsPublishedAt.toISOString()
        : null,
      version: semesterRow.version,
    },
    courses: courseRows.map((course) => ({
      id: course.id,
      code: course.code,
      title: course.title,
      type: course.type as CourseType,
      credits: course.credits,
      labSwitchAfterWeek: course.labSwitchAfterWeek,
      contact: course.contact,
      syllabus: course.syllabus,
      chapters: splitSyllabus(course.syllabus ?? null),
      teachers: teacherRows
        .filter((teacher) => teacher.courseId === course.id)
        .map((teacher) => ({
          id: teacher.id,
          courseId: teacher.courseId,
          teacherName: teacher.teacherName,
        })),
    })),
    weeklyMeetings: meetingRows.map((row) => ({
      secondTeacherAssignmentId: row.secondTeacherAssignmentId,
      switchWeek: row.switchWeek,
      id: row.id,
      courseId: row.courseId,
      teacherAssignmentId: row.teacherAssignmentId,
      labGroup: row.labGroup,
      day: row.day,
      firstPeriod: row.firstPeriod,
      periodCount: row.periodCount,
      room: row.room,
    })),
    calendarChanges: changeRows.map((row) => ({
      id: row.id,
      targetDate: row.targetDate,
      originalDate: row.originalDate,
      replacesMeetingId: row.replacesMeetingId,
      secondTeacherAssignmentId: row.secondTeacherAssignmentId,
      weekStartDate: row.weekStartDate,
      action: row.action as CalendarChangeAction,
      weeklyMeetingId: row.weeklyMeetingId,
      courseId: row.courseId,
      teacherAssignmentId: row.teacherAssignmentId,
      labGroup: row.labGroup,
      day: row.day,
      customStartTime: normalizeTime(row.customStartTime),
      customEndTime: normalizeTime(row.customEndTime),
      firstPeriod: row.firstPeriod,
      periodCount: row.periodCount,
      room: row.room,
    })),
    classTests: testRows.map((row) => ({
      id: row.id,
      courseId: row.courseId,
      teacherAssignmentId: row.teacherAssignmentId,
      slotNumber: row.slotNumber,
      plannedDay: row.plannedDay,
      plannedWeek: row.plannedWeek,
      confirmedDate: row.confirmedDate,
      periodStart: row.periodStart,
      periodCount: row.periodCount,
      customStartTime: normalizeTime(row.customStartTime),
      customEndTime: normalizeTime(row.customEndTime),
      room: row.room,
      topics: row.topics,
      topicKeys: row.topicKeys ?? [],
      slideCount: row.slideCount ?? null,
      slideIds: row.slideIds,
      published: row.published,
      state: row.state as ClassTestState,
      cancellationNotice: row.cancellationNotice,
      version: row.version,
    })),
    finalExams: finalRows.map((row) => ({
      id: row.id,
      courseId: row.courseId,
      examDate: row.examDate,
      published: row.published,
      startTime: normalizeTime(row.startTime) ?? "00:00",
      endTime: normalizeTime(row.endTime) ?? "00:00",
      room: row.room,
      syllabus: row.syllabus,
      version: row.version,
    })),
    results: [],
  };
}

async function getCourseForSemester(
  tx: ScheduleTx,
  courseId: string,
  semesterId: string,
) {
  const [course] = await tx
    .select()
    .from(courses)
    .where(and(eq(courses.id, courseId), eq(courses.semesterId, semesterId)))
    .limit(1);
  if (!course)
    throw new ActionError("That course was not found in this semester.");
  return course;
}

/** Where the PDFs of these courses are. Ask before their rows are gone. */
async function submissionKeys(
  tx: ScheduleTx,
  courseIds: string[] | SQLWrapper,
) {
  const files = await tx
    .select({ id: submissionFiles.id })
    .from(submissionFiles)
    .innerJoin(submissions, eq(submissions.id, submissionFiles.submissionId))
    .where(inArray(submissions.courseId, courseIds));
  return files.map(({ id }) => submissionKey(id));
}

async function getTeacherForCourse(
  tx: ScheduleTx,
  teacherId: string,
  courseId: string,
) {
  const [teacher] = await tx
    .select()
    .from(teacherAssignments)
    .where(
      and(
        eq(teacherAssignments.id, teacherId),
        eq(teacherAssignments.courseId, courseId),
      ),
    )
    .limit(1);
  if (!teacher) {
    throw new ActionError(
      "That teacher is not assigned to the selected course.",
    );
  }
  return teacher;
}

/* ─────────────────────────── Administrator actions ─────────────────────────── */

export async function createSeriesAction(input: {
  code: string;
}): Promise<ActionResult<{ code: string; label: string }>> {
  return runAction(async (access) => {
    requireAdmin(access);
    const code = String(input.code ?? "").trim();
    const last = Number(todayInDhaka().slice(2, 4)) + 1;
    if (!/^\d{2}$/.test(code) || Number(code) < 10 || Number(code) > last) {
      throw new ActionError(
        `Use the first two digits of the roll numbers, from 10 to ${last}.`,
      );
    }
    const db = getScheduleDb();
    try {
      await db.insert(series).values({ code });
    } catch (error) {
      if (errorCode(error) === "23505") {
        throw new ActionError(`Series ${code} already exists.`);
      }
      throw error;
    }
    return { code, label: seriesLabel(code) };
  });
}

/** Only a series that was added by mistake, with nothing in it. */
export async function deleteSeriesAction(input: {
  code: string;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    const code = String(input.code ?? "").trim();
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, code);
      const holds = [
        ["a semester", semesters],
        ["an account", rollAccounts],
        ["a role", studentRoles],
        ["a student of another series", studentPlacements],
        ["a role", seriesRepresentatives],
        ["a championship", championships],
        ["a picture in Memories", memories],
      ] as const;
      for (const [what, table] of holds) {
        const [row] = await tx
          .select({ code: table.seriesCode })
          .from(table)
          .where(eq(table.seriesCode, code))
          .limit(1);
        if (row)
          throw new ActionError(
            `Series ${code} has ${what}, so it can’t be deleted.`,
          );
      }
      await tx.delete(series).where(eq(series.code, code));
    });
    return undefined;
  });
}

function requireRollAndSeries(input: { roll: string; seriesCode: string }) {
  const roll = String(input.roll ?? "").trim();
  if (!rollPattern.test(roll))
    throw new ActionError("Enter a seven-digit Mechatronics roll number.");
  const seriesCode = String(input.seriesCode ?? "").trim();
  if (!/^\d{2}$/.test(seriesCode))
    throw new ActionError("Choose a valid series.");
  return { roll, seriesCode };
}

function requireRoleInput(input: RoleAssignment): RoleAssignment {
  const known = requireRollAndSeries(input);
  if (input.role !== "cr" && input.role !== "cm")
    throw new ActionError("Choose a role.");
  return { ...known, role: input.role };
}

/** A series that exists, and a student who can sign in. */
async function requireStudentOf(
  db: ReturnType<typeof getScheduleDb>,
  { roll, seriesCode }: { roll: string; seriesCode: string },
) {
  const [seriesRow] = await db
    .select({ code: series.code })
    .from(series)
    .where(eq(series.code, seriesCode))
    .limit(1);
  if (!seriesRow) throw new ActionError("That series does not exist.");
  if (await approvedRoll(roll)) return;
  const google = await verifiedClerkStudent(roll).catch(() => {
    throw new ActionError(
      "Could not check that roll with Google sign-in right now. Please try again.",
    );
  });
  if (!google)
    throw new ActionError(
      "No approved student uses this roll. Ask them to register, then approve their account.",
    );
}

export async function assignRoleAction(
  input: RoleAssignment,
): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    const assignment = requireRoleInput(input);
    const db = getScheduleDb();
    await requireStudentOf(db, assignment);
    await db
      .insert(studentRoles)
      .values({ ...assignment, assignedBy: access.userId })
      .onConflictDoNothing();
    await forgetRoleNews(db, assignment);
    return undefined;
  });
}

export async function removeRoleAction(
  input: RoleAssignment,
): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    const held = requireRoleInput(input);
    const { roll, seriesCode, role } = held;
    await getScheduleDb().transaction(async (tx) => {
      const removed = await tx
        .delete(studentRoles)
        .where(
          and(
            eq(studentRoles.roll, roll),
            eq(studentRoles.seriesCode, seriesCode),
            eq(studentRoles.role, role),
          ),
        )
        .returning({ roll: studentRoles.roll });
      if (removed.length) await tellRoleTaken(tx, held);
    });
    return undefined;
  });
}

/** Puts a student in the semester of a series, and in one half of it. */
export async function placeStudentAction(
  input: Placement,
): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    const { roll, seriesCode } = requireRollAndSeries(input);
    const { labGroup } = input;
    if (labGroup !== "first" && labGroup !== "second")
      throw new ActionError("Choose the 1st or the 2nd 30.");
    const db = getScheduleDb();
    await requireStudentOf(db, { roll, seriesCode });
    const usual = placeOf(roll);
    if (seriesCode === usual.seriesCode && labGroup === usual.labGroup)
      await db
        .delete(studentPlacements)
        .where(eq(studentPlacements.roll, roll));
    else {
      const place = { seriesCode, labGroup, assignedBy: access.userId };
      await db
        .insert(studentPlacements)
        .values({ roll, ...place })
        .onConflictDoUpdate({
          target: studentPlacements.roll,
          set: { ...place, createdAt: new Date() },
        });
    }
    queuePerson(roll);
    return undefined;
  });
}

/* ──────────────────────────── Semester setup actions ───────────────────────── */

function requireSession(value: unknown) {
  const session = requireText(value, "Academic session", 9);
  const issue = sessionIssue(session);
  if (issue) throw new ActionError(issue);
  return session;
}

/** A new semester can't start before the one the series is in. */
async function checkFirstDay(
  tx: ScheduleTx,
  seriesCode: string,
  date: string,
  semesterId?: string,
) {
  const [current] = await tx
    .select({ id: semesters.id, first: semesters.firstTeachingDate })
    .from(semesters)
    .where(
      and(eq(semesters.seriesCode, seriesCode), eq(semesters.state, "active")),
    );
  const issue = firstDayIssue(
    date,
    todayInDhaka(),
    current && current.id !== semesterId ? current.first : null,
  );
  if (issue) throw new ActionError(issue);
}

export async function createSemesterAction(input: {
  seriesCode: string;
  level: string;
  academicSession: string;
  firstTeachingDate: string;
  targetTeachingWeeks: number;
  electiveCode?: string;
}): Promise<ActionResult<{ semesterId: string }>> {
  return runAction(async (access) => {
    const seriesCode = String(input.seriesCode ?? "").trim();
    requireEditor(access, seriesCode);
    const level = requireText(input.level, "Level", 3);
    if (!/^[1-4]-[12]$/.test(level)) {
      throw new ActionError("Level should look like 1-1 or 3-2.");
    }
    const academicSession = requireSession(input.academicSession);
    if (input.targetTeachingWeeks !== 13 && input.targetTeachingWeeks !== 14) {
      throw new ActionError("Target teaching weeks must be 13 or 14.");
    }
    const db = getScheduleDb();
    const semesterId = await db.transaction(async (tx) => {
      await lockSeries(tx, seriesCode);
      const [seriesRow] = await tx
        .select()
        .from(series)
        .where(eq(series.code, seriesCode))
        .limit(1);
      if (!seriesRow) throw new ActionError("That series does not exist.");
      await checkFirstDay(tx, seriesCode, input.firstTeachingDate);
      const [existing] = await tx
        .select()
        .from(semesters)
        .where(
          and(
            eq(semesters.seriesCode, seriesCode),
            eq(semesters.level, level),
            eq(semesters.academicSession, academicSession),
          ),
        )
        .limit(1);
      if (existing) {
        throw new ActionError(
          `${seriesCode} Series already has a semester ${level} for ${academicSession}. Open it from the list.`,
        );
      }
      const [created] = await tx
        .insert(semesters)
        .values({
          seriesCode,
          level,
          academicSession,
          firstTeachingDate: input.firstTeachingDate,
          targetTeachingWeeks: input.targetTeachingWeeks,
          state: "draft",
        })
        .returning({ id: semesters.id });
      const newSemesterId = created.id;

      const available = await tx
        .select()
        .from(curriculum)
        .where(eq(curriculum.level, level));
      if (!available.length)
        throw new ActionError(
          "The curriculum for this level has not been imported.",
        );
      if (
        available.some((c) => c.elective) &&
        !available.some((c) => c.elective && c.code === input.electiveCode)
      ) {
        throw new ActionError("Choose one elective for this semester.");
      }
      await tx.insert(courses).values(
        available
          .filter((c) => !c.elective || c.code === input.electiveCode)
          .map(({ code, title, type, credits, contact, syllabus }) => ({
            semesterId: newSemesterId,
            code,
            title,
            type,
            credits,
            contact,
            syllabus,
          })),
      );
      return newSemesterId;
    });
    return { semesterId };
  });
}

export async function updateSemesterAction(input: {
  semesterId: string;
  seriesCode: string;
  academicSession: string;
  firstTeachingDate: string;
  targetTeachingWeeks: number;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const academicSession = requireSession(input.academicSession);
    if (input.targetTeachingWeeks !== 13 && input.targetTeachingWeeks !== 14) {
      throw new ActionError("Target teaching weeks must be 13 or 14.");
    }
    const db = getScheduleDb();
    await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const semester = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      if (input.firstTeachingDate !== semester.firstTeachingDate)
        await checkFirstDay(
          tx,
          input.seriesCode,
          input.firstTeachingDate,
          semester.id,
        );
      const [duplicate] = await tx
        .select()
        .from(semesters)
        .where(
          and(
            eq(semesters.seriesCode, input.seriesCode),
            eq(semesters.level, semester.level),
            eq(semesters.academicSession, academicSession),
          ),
        )
        .limit(1);
      if (duplicate && duplicate.id !== semester.id) {
        throw new ActionError(
          `There is another semester ${semester.level} for ${academicSession} already.`,
        );
      }
      await tx
        .update(semesters)
        .set({
          academicSession,
          firstTeachingDate: input.firstTeachingDate,
          targetTeachingWeeks: input.targetTeachingWeeks,
          version: sql`${semesters.version} + 1`,
          updatedAt: new Date(),
        })
        .where(eq(semesters.id, semester.id));
    });
    return undefined;
  });
}

/** Makes a draft the current semester, or brings an archived one back. */
export async function activateSemesterAction(input: {
  semesterId: string;
  seriesCode: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const semester = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
        true,
      );
      if (semester.state === "active")
        throw new ActionError("This is the current semester already.");
      const [current] = await tx
        .select({
          id: semesters.id,
          published: semesters.routinePublishedAt,
        })
        .from(semesters)
        .where(
          and(
            eq(semesters.seriesCode, input.seriesCode),
            eq(semesters.state, "active"),
          ),
        );
      // One that was made current by mistake goes back to being a draft.
      if (current)
        await setSemesterState(
          tx,
          current.id,
          semester.state === "archived" && !current.published
            ? "draft"
            : "archived",
        );
      await setSemesterState(tx, semester.id, "active");
    });
    return undefined;
  });
}

async function setSemesterState(
  tx: ScheduleTx,
  semesterId: string,
  state: SemesterState,
) {
  await tx
    .update(semesters)
    .set({
      state,
      version: sql`${semesters.version} + 1`,
      updatedAt: new Date(),
    })
    .where(eq(semesters.id, semesterId));
}

/** Archives the current semester when there is no new one yet. */
export async function endSemesterAction(input: {
  semesterId: string;
  seriesCode: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const semester = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      if (semester.state !== "active")
        throw new ActionError("Only the current semester can be ended.");
      await setSemesterState(tx, semester.id, "archived");
    });
    return undefined;
  });
}

/** Deletes a draft with everything in it, so a wrong one is not in the way. */
export async function deleteSemesterAction(input: {
  semesterId: string;
  seriesCode: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const { id, state } = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      if (state !== "draft")
        throw new ActionError("Only a draft can be deleted.");
      const own = tx
        .select({ id: courses.id })
        .from(courses)
        .where(eq(courses.semesterId, id));
      // It may have been the current semester for a while.
      const testMarks = await tx
        .select({ id: privateResults.classTestId })
        .from(privateResults)
        .innerJoin(classTests, eq(classTests.id, privateResults.classTestId))
        .where(inArray(classTests.courseId, own))
        .limit(1);
      const finalMarks = await tx
        .select({ id: privateFinalResults.finalExamId })
        .from(privateFinalResults)
        .innerJoin(
          finalExams,
          eq(finalExams.id, privateFinalResults.finalExamId),
        )
        .where(inArray(finalExams.courseId, own))
        .limit(1);
      if (testMarks.length || finalMarks.length)
        throw new ActionError(
          "Students saved marks in this semester, so it can’t be deleted.",
        );
      await tx
        .delete(calendarChanges)
        .where(eq(calendarChanges.semesterId, id));
      for (const table of [
        weeklyMeetings,
        classTests,
        finalExams,
        teacherAssignments,
      ])
        await tx.delete(table).where(inArray(table.courseId, own));
      const files = await submissionKeys(tx, own);
      await tx.delete(courses).where(eq(courses.semesterId, id));
      await tx.delete(semesters).where(eq(semesters.id, id));
      await deleteFiles(files);
    });
    return undefined;
  });
}

type Details = { credits: string; contact: string; syllabus: string };
function courseDetails(input: Details) {
  const credits = input.credits.trim();
  if (
    credits &&
    (!/^\d{1,2}(\.\d{1,2})?$/.test(credits) || Number(credits) <= 0)
  )
    throw new ActionError(
      "Enter a positive credit value with up to two decimal places.",
    );
  if (Number(credits) > MOST_CREDITS)
    throw new ActionError(
      `A course has at most ${MOST_CREDITS} credits. Check the number.`,
    );
  return {
    credits: credits || null,
    contact: input.contact.trim()
      ? requireText(input.contact, "Contact time", 80)
      : null,
    syllabus: input.syllabus.trim()
      ? unwrapLines(requireText(input.syllabus, "Syllabus", 30000))
      : null,
  };
}

export async function updateCurriculumAction(
  input: Details & { code: string; title: string; expectedVersion: number },
): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    const { credits, contact, syllabus } = courseDetails(input);
    if (!credits || !contact || !syllabus)
      throw new ActionError("Enter credits, contact time and a syllabus.");
    const title = requireText(input.title, "Title", 160);
    await getScheduleDb().transaction(async (tx) => {
      const [course] = await tx
        .select()
        .from(curriculum)
        .where(eq(curriculum.code, input.code))
        .for("update");
      if (!course || course.version !== input.expectedVersion)
        throw changedMeanwhile("Somebody changed this course meanwhile.");
      await moveQuestionTopics(tx, course.code, course.syllabus, syllabus);
      await tx
        .update(curriculum)
        .set({
          credits,
          contact,
          syllabus,
          title,
          updatedAt: new Date(),
          version: course.version + 1,
        })
        .where(eq(curriculum.code, course.code));
    });
    return undefined;
  });
}

export async function updateTeacherProfileAction(input: {
  ruetProfile?: string | null;
  name: string;
  fullName: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    if (input.ruetProfile != null) {
      const { default: faculty } = await import("@/data/ruet-faculty.json");
      if (!faculty.some((p) => p.profile === input.ruetProfile))
        throw new ActionError("Select a RUET faculty profile.");
    }
    await getScheduleDb().transaction(async (tx) => {
      const [saved] = await tx
        .update(teachers)
        .set({
          ruetProfile: input.ruetProfile,
          fullName: requireText(input.fullName, "Full name", 160),
          updatedAt: new Date(),
          version: input.expectedVersion + 1,
        })
        .where(
          and(
            eq(teachers.name, input.name),
            eq(teachers.version, input.expectedVersion),
          ),
        )
        .returning({ name: teachers.name });
      if (!saved)
        throw changedMeanwhile("Somebody changed this teacher meanwhile.");
      // Their name shows in every semester they teach.
      await bumpSemesterVersion(
        tx,
        tx
          .select({ id: courses.semesterId })
          .from(courses)
          .innerJoin(
            teacherAssignments,
            eq(teacherAssignments.courseId, courses.id),
          )
          .where(eq(teacherAssignments.teacherName, input.name)),
      );
    });
    return undefined;
  });
}

/** Only a teacher that no course uses, such as a name with a slip in it. */
export async function deleteTeacherProfileAction(input: {
  name: string;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireAdmin(access);
    await getScheduleDb().transaction(async (tx) => {
      const [used] = await tx
        .select({ id: teacherAssignments.id })
        .from(teacherAssignments)
        .where(eq(teacherAssignments.teacherName, input.name))
        .limit(1);
      if (used)
        throw new ActionError(
          `${input.name} teaches a course, so the name can’t be deleted.`,
        );
      await tx.delete(teachers).where(eq(teachers.name, input.name));
    });
    return undefined;
  });
}

/** The course with this code in the semester, however the code is written. */
async function courseWithCode(
  tx: ScheduleTx,
  semesterId: string,
  code: string,
) {
  const rows = await tx
    .select({ id: courses.id, code: courses.code })
    .from(courses)
    .where(eq(courses.semesterId, semesterId));
  return rows.find((row) => codeKey(row.code) === codeKey(code));
}

export async function addCourseAction(input: {
  semesterId: string;
  seriesCode: string;
  code: string;
  /** Not used when the shared curriculum has the course. */
  title: string;
  type: CourseType;
  expectedVersion: number;
}): Promise<ActionResult<{ courseId: string }>> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const code = tidy(requireText(input.code, "Course code", 24));
    const db = getScheduleDb();
    const known = (await db.select().from(curriculum)).find(
      (course) => codeKey(course.code) === codeKey(code),
    );
    if (!known && input.type !== "theory" && input.type !== "lab") {
      throw new ActionError("Choose Theory or Sessional.");
    }
    const values = known
      ? {
          code: known.code,
          title: known.title,
          type: known.type,
          credits: known.credits,
          contact: known.contact,
          syllabus: known.syllabus,
        }
      : {
          code,
          title: requireText(input.title, "Course title", 160),
          type: input.type,
        };
    const courseId = await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      const same = await courseWithCode(tx, input.semesterId, code);
      if (same)
        throw new ActionError(`${same.code} is in this semester already.`);
      const [created] = await tx
        .insert(courses)
        .values({ semesterId: input.semesterId, ...values })
        .returning({ id: courses.id });
      await bumpSemesterVersion(tx, input.semesterId);
      return created.id;
    });
    return { courseId };
  });
}

export async function updateCourseAction(
  input: Details & {
    courseId: string;
    semesterId: string;
    seriesCode: string;
    code: string;
    title: string;
    type: CourseType;
    expectedVersion: number;
  },
): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const code = tidy(requireText(input.code, "Course code", 24));
    const title = requireText(input.title, "Course title", 160);
    const details = courseDetails(input);
    if (input.type !== "theory" && input.type !== "lab") {
      throw new ActionError("Choose Theory or Sessional.");
    }
    const db = getScheduleDb();
    await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      const course = await getCourseForSemester(
        tx,
        input.courseId,
        input.semesterId,
      );
      const same = await courseWithCode(tx, input.semesterId, code);
      if (code !== course.code && same && same.id !== course.id)
        throw new ActionError(`${same.code} is in this semester already.`);
      if (input.type !== course.type) {
        const [meeting] = await tx
          .select({ id: weeklyMeetings.id })
          .from(weeklyMeetings)
          .where(eq(weeklyMeetings.courseId, course.id))
          .limit(1);
        const [change] = await tx
          .select({ id: calendarChanges.id })
          .from(calendarChanges)
          .where(eq(calendarChanges.courseId, course.id))
          .limit(1);
        if (meeting || change)
          throw new ActionError(
            "Remove the scheduled classes before changing the course type.",
          );
      }
      if (input.type === "lab") {
        const tests = await tx
          .select({ id: classTests.id })
          .from(classTests)
          .where(eq(classTests.courseId, course.id));
        if (tests.length > 0) {
          throw new ActionError(
            "Labs have no class tests. Remove this course's class tests before changing it to a lab.",
          );
        }
      }
      await moveCourseTopics(tx, course.id, course.syllabus, details.syllabus);
      await tx
        .update(courses)
        .set({
          code,
          title,
          type: input.type,
          ...details,
          version: sql`${courses.version} + 1`,
          updatedAt: new Date(),
        })
        .where(eq(courses.id, course.id));
      await bumpSemesterVersion(tx, input.semesterId);
    });
    return undefined;
  });
}

export async function deleteCourseAction(input: {
  courseId: string;
  semesterId: string;
  seriesCode: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const db = getScheduleDb();
    const notify = await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const semester = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      const tell = await watchSchedule(tx, semester, access);
      const course = await getCourseForSemester(
        tx,
        input.courseId,
        input.semesterId,
      );
      const tests = await tx
        .select({ id: classTests.id })
        .from(classTests)
        .where(eq(classTests.courseId, course.id));
      const testIds = tests.map((test) => test.id);
      if (testIds.length > 0) {
        const results = await tx
          .select({ classTestId: privateResults.classTestId })
          .from(privateResults)
          .where(inArray(privateResults.classTestId, testIds))
          .limit(1);
        if (results.length > 0) {
          throw new ActionError(
            "Students saved marks in this course, so it can’t be deleted.",
          );
        }
      }
      const teacherIds = (
        await tx
          .select({ id: teacherAssignments.id })
          .from(teacherAssignments)
          .where(eq(teacherAssignments.courseId, course.id))
      ).map((row) => row.id);
      const meetingIds = (
        await tx
          .select({ id: weeklyMeetings.id })
          .from(weeklyMeetings)
          .where(eq(weeklyMeetings.courseId, course.id))
      ).map((row) => row.id);
      await tx
        .delete(calendarChanges)
        .where(eq(calendarChanges.courseId, course.id));
      if (teacherIds.length > 0) {
        await tx
          .delete(calendarChanges)
          .where(inArray(calendarChanges.teacherAssignmentId, teacherIds));
      }
      if (meetingIds.length > 0) {
        await tx
          .delete(calendarChanges)
          .where(inArray(calendarChanges.weeklyMeetingId, meetingIds));
      }
      await tx
        .delete(weeklyMeetings)
        .where(eq(weeklyMeetings.courseId, course.id));
      if (testIds.length > 0) {
        await tx
          .delete(privateResults)
          .where(inArray(privateResults.classTestId, testIds));
        await tx.delete(classTests).where(eq(classTests.courseId, course.id));
      }
      const [savedFinal] = await tx
        .select({ id: finalExams.id })
        .from(finalExams)
        .innerJoin(
          privateFinalResults,
          eq(privateFinalResults.finalExamId, finalExams.id),
        )
        .where(eq(finalExams.courseId, course.id))
        .limit(1);
      if (savedFinal)
        throw new ActionError(
          "Students saved marks in this course, so it can’t be deleted.",
        );
      await tx.delete(finalExams).where(eq(finalExams.courseId, course.id));
      await tx
        .delete(teacherAssignments)
        .where(eq(teacherAssignments.courseId, course.id));
      const files = await submissionKeys(tx, [course.id]);
      await tx.delete(courses).where(eq(courses.id, course.id));
      const notify = await tell();
      await bumpSemesterVersion(tx, input.semesterId);
      await deleteFiles(files);
      return notify;
    });
    notify?.();
    return undefined;
  });
}

/** The name in the directory, so one teacher never gets two. */
async function teacherToAssign(
  tx: ScheduleTx,
  courseId: string,
  text: string,
  isNew = false,
) {
  const directory = await tx
    .select({ name: teachers.name, fullName: teachers.fullName })
    .from(teachers);
  const name = findTeacher(directory, text)?.name ?? tidy(text);
  if (!directory.some((teacher) => teacher.name === name)) {
    // A slip of the hand must not make a teacher for the whole department.
    if (!isNew)
      throw new ActionError(
        `${name} is not in the teacher list. Choose somebody from it, or add a new teacher.`,
      );
    await tx.insert(teachers).values({ name });
  }
  const [assigned] = await tx
    .select({ id: teacherAssignments.id })
    .from(teacherAssignments)
    .where(
      and(
        eq(teacherAssignments.courseId, courseId),
        eq(teacherAssignments.teacherName, name),
      ),
    );
  if (assigned) throw new ActionError(`${name} teaches this course already.`);
  return name;
}

export async function addTeacherAction(input: {
  courseId: string;
  semesterId: string;
  seriesCode: string;
  teacherName: string;
  /** Somebody who is not in the directory yet. */
  isNew?: boolean;
  expectedVersion: number;
}): Promise<ActionResult<{ teacherId: string }>> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const text = requireText(input.teacherName, "Teacher name", 160);
    const db = getScheduleDb();
    const teacherId = await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      await getCourseForSemester(tx, input.courseId, input.semesterId);
      const teacherName = await teacherToAssign(
        tx,
        input.courseId,
        text,
        input.isNew,
      );
      const [created] = await tx
        .insert(teacherAssignments)
        .values({ courseId: input.courseId, teacherName })
        .returning({ id: teacherAssignments.id });
      await bumpSemesterVersion(tx, input.semesterId);
      return created.id;
    });
    return { teacherId };
  });
}

export async function updateTeacherAction(input: {
  teacherId: string;
  courseId: string;
  semesterId: string;
  seriesCode: string;
  teacherName: string;
  isNew?: boolean;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const text = requireText(input.teacherName, "Teacher name", 160);
    const db = getScheduleDb();
    await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      await getCourseForSemester(tx, input.courseId, input.semesterId);
      const teacher = await getTeacherForCourse(
        tx,
        input.teacherId,
        input.courseId,
      );
      const teacherName = await teacherToAssign(
        tx,
        input.courseId,
        text,
        input.isNew,
      );
      await tx
        .update(teacherAssignments)
        .set({ teacherName, updatedAt: new Date() })
        .where(eq(teacherAssignments.id, teacher.id));
      await bumpSemesterVersion(tx, input.semesterId);
    });
    return undefined;
  });
}

export async function deleteTeacherAction(input: {
  teacherId: string;
  semesterId: string;
  seriesCode: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const db = getScheduleDb();
    await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      const [teacher] = await tx
        .select()
        .from(teacherAssignments)
        .where(eq(teacherAssignments.id, input.teacherId))
        .limit(1);
      if (!teacher) throw new ActionError("That teacher was not found.");
      await getCourseForSemester(tx, teacher.courseId, input.semesterId);
      const usedByMeetings = await tx
        .select({ id: weeklyMeetings.id })
        .from(weeklyMeetings)
        .where(
          or(
            eq(weeklyMeetings.teacherAssignmentId, teacher.id),
            eq(weeklyMeetings.secondTeacherAssignmentId, teacher.id),
          ),
        )
        .limit(1);
      const usedByTests = await tx
        .select({ id: classTests.id })
        .from(classTests)
        .where(eq(classTests.teacherAssignmentId, teacher.id))
        .limit(1);
      const usedByChanges = await tx
        .select({ id: calendarChanges.id })
        .from(calendarChanges)
        .where(
          or(
            eq(calendarChanges.teacherAssignmentId, teacher.id),
            eq(calendarChanges.secondTeacherAssignmentId, teacher.id),
          ),
        )
        .limit(1);
      if (usedByMeetings.length || usedByTests.length || usedByChanges.length) {
        throw new ActionError(
          "This teacher still has classes or tests of this course. Give them to somebody else with Replace, or remove them first.",
        );
      }
      await tx
        .delete(teacherAssignments)
        .where(eq(teacherAssignments.id, teacher.id));
      await bumpSemesterVersion(tx, input.semesterId);
    });
    return undefined;
  });
}

/* ─────────────────────────── Routine edit actions ─────────────────────────── */

export async function publishSectionAction(input: {
  semesterId: string;
  seriesCode: string;
  section: "routine" | "tests" | "finals";
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    if (!["routine", "tests", "finals"].includes(input.section)) {
      throw new ActionError("Choose a section to publish.");
    }
    const db = getScheduleDb();
    const newlyPublished = await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const semester = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        input.expectedVersion,
      );
      const alreadyPublished =
        input.section === "routine"
          ? semester.routinePublishedAt
          : input.section === "tests"
            ? semester.testsPublishedAt
            : semester.finalsPublishedAt;
      if (alreadyPublished) return false;
      const publishedAt = new Date();
      if (input.section === "routine") {
        const issue = timetableIssue(
          await loadSemesterDataFromTx(tx, semester.id),
        );
        if (issue) throw new ActionError(issue);
        await tx
          .update(semesters)
          .set({
            routinePublishedAt: publishedAt,
            version: sql`${semesters.version} + 1`,
            updatedAt: new Date(),
          })
          .where(eq(semesters.id, semester.id));
      } else if (input.section === "tests") {
        const issue = classTestIssue(
          await loadSemesterDataFromTx(tx, semester.id),
        );
        if (issue) throw new ActionError(issue);
        await tx
          .update(semesters)
          .set({
            testsPublishedAt: publishedAt,
            version: sql`${semesters.version} + 1`,
            updatedAt: new Date(),
          })
          .where(eq(semesters.id, semester.id));
      } else {
        await tx
          .update(semesters)
          .set({
            finalsPublishedAt: publishedAt,
            version: sql`${semesters.version} + 1`,
            updatedAt: new Date(),
          })
          .where(eq(semesters.id, semester.id));
      }
      return true;
    });
    if (newlyPublished) {
      notifySchedulePublished(input.section, input.seriesCode);
    }
    return undefined;
  });
}

/* ──────────────────── Calendar, timetable, tests and exams ──────────────────── */

const MOST_EDITS = 500;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The slides each teacher has, which a class test can ask for. */
async function withSlides(
  tx: ScheduleTx,
  data: SemesterData,
): Promise<SemesterData> {
  if (!data.courses.length) return data;
  const slides = await tx
    .select({
      id: lectureSlides.id,
      title: lectureSlides.title,
      driveUrl: lectureSlides.driveUrl,
      topicKeys: lectureSlides.topicKeys,
      teacherId: lectureSlides.teacherAssignmentId,
    })
    .from(lectureSlides)
    .where(
      inArray(
        lectureSlides.courseId,
        data.courses.map(({ id }) => id),
      ),
    );
  return {
    ...data,
    courses: data.courses.map((course) => ({
      ...course,
      teachers: course.teachers.map((teacher) => ({
        ...teacher,
        slides: slides.filter(({ teacherId }) => teacherId === teacher.id),
      })),
    })),
  };
}

/**
 * Saves everything that somebody planned in the calendar, the timetable, the
 * class tests and the exams: all of it or nothing. The edits were tried on a
 * draft in the browser, and run again here on what the database has now.
 */
export async function saveScheduleAction(input: {
  semesterId: string;
  seriesCode: string;
  expectedVersion: number;
  edits: Edit[];
}): Promise<ActionResult<{ version: number }>> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const { edits } = input;
    if (
      !Array.isArray(edits) ||
      edits.some((edit) => typeof edit?.id !== "string" || !uuid.test(edit.id))
    )
      throw new ActionError("These changes could not be read.");
    if (edits.length > MOST_EDITS)
      throw new ActionError(
        `You can save ${MOST_EDITS} changes at once. Undo some of them first.`,
      );
    const { version, notify } = await getScheduleDb().transaction(
      async (tx) => {
        await lockSeries(tx, input.seriesCode);
        const semester = await getSemesterForEdit(
          tx,
          input.semesterId,
          input.seriesCode,
          input.expectedVersion,
        );
        const loaded = await loadSemesterDataFromTx(tx, semester.id);
        const before = edits.some(({ type }) => type === "saveTest")
          ? await withSlides(tx, loaded)
          : loaded;
        const after = edits.reduce(applyEdit, before);
        if (isSameSchedule(before, after))
          return { version: semester.version, notify: undefined };
        await writeDraft(tx, before, after);
        const notify = await tellSemester(
          tx,
          before,
          after,
          access.studentId.slice("student:".length),
        );
        return { version: semester.version + 1, notify };
      },
    );
    notify?.();
    return { version };
  });
}

/* ─────────────────────────────── Submissions ─────────────────────────────── */

/** Far enough for a semester that takes longer than planned. */
const LATEST_DEADLINE_DAYS = 730;

/** The report of a lab that nobody has changed yet, so it has no row. */
type UnsavedReport = { lab: string; labGroup: LabGroup | null };

/** The same report as the timetable has it, if no row took its place. */
async function findReport(
  tx: ScheduleTx,
  semesterId: string,
  courseId: string,
  { lab, labGroup }: UnsavedReport,
) {
  const its = { courseId, lab, labGroup };
  const rows = await tx
    .select({
      courseId: submissions.courseId,
      lab: submissions.lab,
      labGroup: submissions.labGroup,
      removed: submissions.removed,
    })
    .from(submissions)
    .where(eq(submissions.courseId, courseId));
  const report = labReports(
    await loadSemesterDataFromTx(tx, semesterId),
    rows,
  ).find((report) => isReportOf(its, report) && report.labGroup === labGroup);
  if (!report)
    throw new ActionError(
      "This lab or its group has changed. Refresh the page.",
    );
  if (rows.some((row) => isReportOf(row, report)))
    throw changedMeanwhile("Somebody changed this submission meanwhile.");
  return report;
}

/**
 * Adds something to hand in, or changes it. Its PDFs come after it, one by one,
 * through `app/api/submissions`.
 */
export async function saveSubmissionAction(input: {
  courseId: string;
  semesterId: string;
  seriesCode: string;
  id?: string;
  /** The version this person last saw. */
  version?: number;
  /** Instead of an id, for a report that gets its row now. */
  report?: UnsavedReport;
  kind: SubmissionKind;
  title: string;
  details: string;
  dueDate: string;
  dueTime: string;
  /** PDFs to take away. */
  removeFiles: string[];
}): Promise<ActionResult<{ id: string; version: number }>> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    if (!Object.hasOwn(submissionKinds, input.kind))
      throw new ActionError("Choose what students hand in.");
    const { kind, dueDate, dueTime, removeFiles } = input;
    const title = requireText(input.title, "Title", 160);
    if (typeof dueDate !== "string" || !isDateString(dueDate))
      throw new ActionError("Choose the day of the deadline.");
    if (typeof dueTime !== "string" || !isTimeString(dueTime))
      throw new ActionError("Choose the time of the deadline.");
    if (
      !Array.isArray(removeFiles) ||
      removeFiles.some((id) => typeof id !== "string" || !uuid.test(id))
    )
      throw new ActionError("These PDFs could not be read.");
    const fields = {
      kind,
      title,
      details: optionalText(input.details, LONGEST_DETAILS),
      dueDate,
      dueTime,
    };
    return getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const { firstTeachingDate: first } = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        null,
      );
      if (dueDate < first || dueDate > addDays(first, LATEST_DEADLINE_DAYS))
        throw new ActionError("This deadline is not in this semester.");
      await getCourseForSemester(tx, input.courseId, input.semesterId);
      // The calendar shows it, and keeps the semester until its version changes.
      await bumpSemesterVersion(tx, input.semesterId);
      /** Whether the deadline is still the next lab, and goes where that goes. */
      const isNextLab = (report?: { dueDate: string; dueTime: string }) =>
        report?.dueDate === dueDate && report.dueTime === dueTime;
      if (!input.id) {
        const report =
          input.report &&
          (await findReport(
            tx,
            input.semesterId,
            input.courseId,
            input.report,
          ));
        const [added] = await tx
          .insert(submissions)
          .values({
            ...fields,
            courseId: input.courseId,
            ...(report && {
              lab: report.lab,
              labGroup: report.labGroup,
              atNextLab: isNextLab(report),
            }),
          })
          .returning({ id: submissions.id, version: submissions.version });
        return added;
      }
      const its = and(
        eq(submissions.id, input.id),
        eq(submissions.courseId, input.courseId),
      );
      const [old] = await tx.select().from(submissions).where(its);
      if (!old || old.removed)
        throw new ActionError("Somebody deleted this submission meanwhile.");
      if (old.version !== input.version)
        throw changedMeanwhile("Somebody changed this submission meanwhile.");
      const atNextLab =
        !!old.lab &&
        isNextLab(
          labReports(await loadSemesterDataFromTx(tx, input.semesterId)).find(
            (report) => isReportOf(old, report),
          ),
        );
      const [saved] = await tx
        .update(submissions)
        .set({
          ...fields,
          atNextLab,
          version: old.version + 1,
          updatedAt: new Date(),
        })
        .where(its)
        .returning({ id: submissions.id, version: submissions.version });
      if (removeFiles.length) {
        const gone = await tx
          .delete(submissionFiles)
          .where(
            and(
              eq(submissionFiles.submissionId, saved.id),
              inArray(submissionFiles.id, removeFiles),
            ),
          )
          .returning({ id: submissionFiles.id });
        await deleteFiles(gone.map(({ id }) => submissionKey(id)));
      }
      return saved;
    });
  });
}

/** Drop only a deletion marker. The timetable supplies the report again. */
export async function restoreLabReportAction(input: {
  courseId: string;
  semesterId: string;
  seriesCode: string;
  id: string;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    const { seriesCode, semesterId, courseId, id } = input;
    requireEditor(access, seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, seriesCode);
      await getSemesterForEdit(tx, semesterId, seriesCode, null);
      await getCourseForSemester(tx, courseId, semesterId);
      const [removed] = await tx
        .delete(submissions)
        .where(
          and(
            eq(submissions.id, id),
            eq(submissions.courseId, courseId),
            eq(submissions.removed, true),
          ),
        )
        .returning({ id: submissions.id });
      if (!removed)
        throw changedMeanwhile("Somebody already restored this report.");
      await bumpSemesterVersion(tx, semesterId);
    });
    return undefined;
  });
}

export async function deleteSubmissionAction(input: {
  courseId: string;
  semesterId: string;
  seriesCode: string;
  id?: string;
  /** Instead of an id, for a report without a row. */
  report?: UnsavedReport;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireEditor(access, input.seriesCode);
    const { id, report, courseId, semesterId } = input;
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(tx, semesterId, input.seriesCode, null);
      await getCourseForSemester(tx, courseId, semesterId);
      await bumpSemesterVersion(tx, semesterId);
      if (!id) {
        if (!report) throw new ActionError("Choose a submission.");
        const { kind, title, dueDate, dueTime, lab, labGroup } =
          await findReport(tx, semesterId, courseId, report);
        // The timetable still has the lab, so a row keeps its report away.
        await tx.insert(submissions).values({
          courseId,
          kind,
          title,
          dueDate,
          dueTime,
          lab,
          labGroup,
          removed: true,
        });
        return;
      }
      const its = and(
        eq(submissions.id, id),
        eq(submissions.courseId, courseId),
      );
      const [old] = await tx.select().from(submissions).where(its);
      if (!old || old.removed)
        throw new ActionError("Somebody already deleted this submission.");
      const files = await tx
        .delete(submissionFiles)
        .where(eq(submissionFiles.submissionId, id))
        .returning({ id: submissionFiles.id });
      if (old.lab)
        await tx
          .update(submissions)
          .set({
            removed: true,
            details: null,
            version: old.version + 1,
            updatedAt: new Date(),
          })
          .where(its);
      else {
        await tx.delete(submissions).where(its);
        await tx
          .delete(privateSubmissions)
          .where(
            and(
              eq(privateSubmissions.courseId, courseId),
              eq(privateSubmissions.item, id),
            ),
          );
      }
      await deleteFiles(files.map(({ id }) => submissionKey(id)));
    });
    return undefined;
  });
}

/* ─────────────────────────── Slides, books and topics ─────────────────────────── */

function syllabusTopicTextByKey(syllabus: string | null) {
  const map = new Map<string, string>();
  for (const chapter of splitSyllabus(syllabus ?? null)) {
    for (const topic of chapter.topics) {
      map.set(topic.key, topic.text);
    }
  }
  return map;
}

/** A topic that is not taught any more is not taught on any slide either. */
async function clearCoverage(tx: ScheduleTx, courseId: string, keys: string[]) {
  const gone = new Set(keys);
  const slides = await tx
    .select({ id: lectureSlides.id, keys: lectureSlides.taughtTopicKeys })
    .from(lectureSlides)
    .where(eq(lectureSlides.courseId, courseId));
  for (const slide of slides) {
    const remaining = slide.keys.filter((key) => !gone.has(key));
    if (remaining.length !== slide.keys.length)
      await tx
        .update(lectureSlides)
        .set({ taughtTopicKeys: remaining, updatedAt: new Date() })
        .where(eq(lectureSlides.id, slide.id));
  }
}

/** Remembers what was taught by itself, so that it outlives its slide. */
async function keepTaught(tx: ScheduleTx, courseId: string, keys: string[]) {
  if (!keys.length) return;
  await tx
    .insert(topicProgress)
    .values(
      keys.map((topicKey) => ({
        courseId,
        topicKey,
        status: "Taught" as const,
      })),
    )
    .onConflictDoUpdate({
      target: [topicProgress.courseId, topicProgress.topicKey],
      set: { status: "Taught" },
    });
}

export async function changeCourseBookAction(
  input: {
    courseId: string;
    semesterId: string;
    seriesCode: string;
  } & (
    | { remove: true; id: string }
    | {
        remove: false;
        id?: string;
        title: string;
        author: string;
        url: string;
        /** What the book said when this person last saw it. */
        seen?: Pick<
          typeof courseBooks.$inferSelect,
          "title" | "author" | "url"
        >;
      }
  ),
): Promise<ActionResult<void>> {
  return runAction(async (access) => {
    requireContentEditor(access, input.seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(tx, input.semesterId, input.seriesCode, null);
      await getCourseForSemester(tx, input.courseId, input.semesterId);
      const scope = (id: string) =>
        and(eq(courseBooks.id, id), eq(courseBooks.courseId, input.courseId));
      if (input.remove === true) {
        const [removed] = await tx
          .delete(courseBooks)
          .where(scope(input.id))
          .returning({ id: courseBooks.id });
        if (!removed)
          throw new ActionError("Somebody already removed this book.");
      } else {
        const title = requireText(input.title, "Book title", 200);
        const author = optionalText(input.author, 200);
        const url = webLink(optionalText(input.url, 2048));
        if (
          url &&
          (!URL.canParse(url) || !/^https?:$/.test(new URL(url).protocol))
        )
          throw new ActionError(
            "That is not a link. Copy it from the address bar of your browser.",
          );
        const fields = { title, author, url };
        const books = await tx
          .select()
          .from(courseBooks)
          .where(eq(courseBooks.courseId, input.courseId));
        const { id, seen } = input;
        const book = id && books.find((book) => book.id === id);
        if (id && !book)
          throw new ActionError("Somebody removed this book meanwhile.");
        if (
          book &&
          seen &&
          (["title", "author", "url"] as const).some(
            (key) => seen[key] !== book[key],
          )
        )
          throw changedMeanwhile("Somebody changed this book meanwhile.");
        const nameOf = (book: { title: string; author: string | null }) =>
          nameKey(book.title) + "\n" + nameKey(book.author ?? "");
        if (
          books.some(
            (other) => other !== book && nameOf(other) === nameOf(fields),
          )
        )
          throw new ActionError("This book is already in the course.");
        if (book)
          await tx.update(courseBooks).set(fields).where(scope(book.id));
        else
          await tx
            .insert(courseBooks)
            .values({ ...fields, courseId: input.courseId });
      }
    });
  });
}

export async function saveLectureSlideAction(input: {
  id?: string;
  semesterId: string;
  seriesCode: string;
  courseId: string;
  teacherAssignmentId: string;
  title: string;
  driveUrl: string;
  topicKeys?: string[];
  /** This teacher also gets the topics that belong to another one. */
  takeTopics?: boolean;
  /** The version of the slide that was edited. */
  version?: number;
}): Promise<ActionResult<{ id: string }>> {
  return runAction(async (access) => {
    requireContentEditor(access, input.seriesCode);
    const title = requireText(input.title, "Slide title", 160);
    const parsedLink = parseDriveLink(input.driveUrl);
    if (!parsedLink) throw new ActionError(driveLinkIssue(input.driveUrl)!);
    const driveUrl = canonicalDriveUrl(parsedLink);
    const db = getScheduleDb();
    const savedId = await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(tx, input.semesterId, input.seriesCode, null);
      const course = await getCourseForSemester(
        tx,
        input.courseId,
        input.semesterId,
      );
      await getTeacherForCourse(tx, input.teacherAssignmentId, input.courseId);
      const others = await tx
        .select({
          id: lectureSlides.id,
          title: lectureSlides.title,
          driveUrl: lectureSlides.driveUrl,
          teacherId: lectureSlides.teacherAssignmentId,
          topicKeys: lectureSlides.topicKeys,
        })
        .from(lectureSlides)
        .where(eq(lectureSlides.courseId, course.id));
      const same = others.find(
        (slide) =>
          slide.id !== input.id &&
          parseDriveLink(slide.driveUrl)?.fileId === parsedLink.fileId,
      );
      if (same)
        throw new ActionError(
          "This file is already in the course, as “" + same.title + "”.",
        );
      const topicTextByKey = syllabusTopicTextByKey(course.syllabus);
      const requestedKeys = input.topicKeys ?? [];
      if (!Array.isArray(requestedKeys)) {
        throw new ActionError("Choose topics from this course's syllabus.");
      }
      const seenKeys = new Set<string>();
      const topicKeys: string[] = [];
      for (const key of requestedKeys) {
        if (typeof key !== "string" || !topicTextByKey.has(key)) {
          throw new ActionError("Choose topics from this course's syllabus.");
        }
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        topicKeys.push(key);
      }
      if (topicKeys.length) {
        const owners = await tx
          .select({
            key: topicProgress.topicKey,
            teacherId: topicProgress.teacherId,
          })
          .from(topicProgress)
          .where(
            and(
              eq(topicProgress.courseId, course.id),
              inArray(topicProgress.topicKey, topicKeys),
            ),
          );
        const taken = owners.flatMap(({ key, teacherId }) =>
          teacherId && teacherId !== input.teacherAssignmentId ? [key] : [],
        );
        if (taken.length && !input.takeTopics)
          throw new ActionError(
            "Some of these topics belong to another teacher now. What you typed is still here.",
            true,
          );
        const holder = others.find(
          (slide) =>
            slide.id !== input.id &&
            slide.teacherId !== input.teacherAssignmentId &&
            slide.topicKeys.some((key) => taken.includes(key)),
        );
        if (holder)
          throw new ActionError(
            `“${topicTextByKey.get(taken.find((key) => holder.topicKeys.includes(key))!)}” is also on “${holder.title}”, which belongs to another teacher. Take it off one of the two slides first.`,
          );
        await tx
          .insert(topicProgress)
          .values(
            topicKeys.map((topicKey) => ({
              courseId: course.id,
              topicKey,
              teacherId: input.teacherAssignmentId,
            })),
          )
          .onConflictDoUpdate({
            target: [topicProgress.courseId, topicProgress.topicKey],
            set: { teacherId: input.teacherAssignmentId },
          });
      }
      if (input.id) {
        const [slide] = await tx
          .select()
          .from(lectureSlides)
          .where(eq(lectureSlides.id, input.id))
          .limit(1);
        if (!slide)
          throw new ActionError("Somebody removed this slide meanwhile.");
        if (slide.courseId !== input.courseId) {
          throw new ActionError(
            "That lecture slide belongs to a different course.",
          );
        }
        if (input.version !== undefined && slide.version !== input.version)
          throw changedMeanwhile("Somebody changed this slide meanwhile.");
        await keepTaught(
          tx,
          course.id,
          slide.taughtTopicKeys.filter(
            (key) => topicTextByKey.has(key) && !topicKeys.includes(key),
          ),
        );
        await tx
          .update(lectureSlides)
          .set({
            teacherAssignmentId: input.teacherAssignmentId,
            version: sql`${lectureSlides.version} + 1`,
            taughtTopicKeys: slide.taughtTopicKeys.filter((key) =>
              topicKeys.includes(key),
            ),
            taughtWithoutTopics: !topicKeys.length && slide.taughtWithoutTopics,
            title,
            driveUrl,
            topicKeys,
            updatedAt: new Date(),
          })
          .where(eq(lectureSlides.id, slide.id));
        return slide.id;
      }
      const [existing] = await tx
        .select({ sortOrder: lectureSlides.sortOrder })
        .from(lectureSlides)
        .where(eq(lectureSlides.courseId, input.courseId))
        .orderBy(desc(lectureSlides.sortOrder))
        .limit(1);
      const sortOrder = existing ? existing.sortOrder + 1 : 0;
      const [created] = await tx
        .insert(lectureSlides)
        .values({
          courseId: input.courseId,
          teacherAssignmentId: input.teacherAssignmentId,
          title,
          driveUrl,
          topicKeys,
          sortOrder,
        })
        .returning({ id: lectureSlides.id });
      return created.id;
    });
    return { id: savedId };
  });
}

/** Two slides of a course change places. */
export async function swapSlidesAction(input: {
  seriesCode: string;
  semesterId: string;
  courseId: string;
  slides: [string, string];
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireContentEditor(access, input.seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(tx, input.semesterId, input.seriesCode, null);
      const course = await getCourseForSemester(
        tx,
        input.courseId,
        input.semesterId,
      );
      const rows = await tx
        .select({ id: lectureSlides.id, sortOrder: lectureSlides.sortOrder })
        .from(lectureSlides)
        .where(eq(lectureSlides.courseId, course.id))
        .orderBy(asc(lectureSlides.sortOrder), asc(lectureSlides.createdAt));
      const [a, b] = input.slides.map((id) =>
        rows.findIndex((row) => row.id === id),
      );
      if (!(a >= 0 && b >= 0))
        throw new ActionError("Somebody removed one of these slides.");
      const order = rows.with(a, rows[b]).with(b, rows[a]);
      for (const [place, { id, sortOrder }] of order.entries())
        if (sortOrder !== place)
          await tx
            .update(lectureSlides)
            .set({ sortOrder: place })
            .where(eq(lectureSlides.id, id));
    });
    return undefined;
  });
}

export async function setSlideCoverageAction(input: {
  seriesCode: string;
  semesterId: string;
  courseId: string;
  slideId: string;
  /** Only what this person changed. Others may be marking the same slide. */
  taught: string[];
  planned: string[];
  taughtWithoutTopics: boolean;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireContentEditor(access, input.seriesCode);
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(tx, input.semesterId, input.seriesCode, null);
      const course = await getCourseForSemester(
        tx,
        input.courseId,
        input.semesterId,
      );
      const [slide] = await tx
        .select()
        .from(lectureSlides)
        .where(
          and(
            eq(lectureSlides.id, input.slideId),
            eq(lectureSlides.courseId, course.id),
          ),
        )
        .limit(1);
      if (!slide) throw new ActionError("This slide is no longer available.");
      const syllabus = syllabusTopicTextByKey(course.syllabus);
      const valid = new Set(slide.topicKeys.filter((key) => syllabus.has(key)));
      const { taught, planned, taughtWithoutTopics } = input;
      if (
        !Array.isArray(taught) ||
        !Array.isArray(planned) ||
        typeof taughtWithoutTopics !== "boolean"
      )
        throw new ActionError("Choose only topics linked to this slide.");
      if (
        [...taught, ...planned].some((key) => !valid.has(key)) ||
        (valid.size && taughtWithoutTopics)
      )
        throw new ActionError(
          "Somebody changed the topics of this slide meanwhile.",
          true,
        );
      // A topic that is taught is taught everywhere, and the same for one
      // that is not.
      await clearCoverage(tx, course.id, planned);
      if (planned.length)
        await tx
          .update(topicProgress)
          .set({ status: "Planned" })
          .where(
            and(
              eq(topicProgress.courseId, course.id),
              eq(topicProgress.status, "Taught"),
              inArray(topicProgress.topicKey, planned),
            ),
          );
      await keepTaught(tx, course.id, [...new Set(taught)]);
      await tx
        .update(lectureSlides)
        .set({
          taughtTopicKeys: [
            ...new Set([...slide.taughtTopicKeys, ...taught]),
          ].filter((key) => !planned.includes(key)),
          taughtWithoutTopics,
          updatedAt: new Date(),
        })
        .where(eq(lectureSlides.id, slide.id));
    });
    return undefined;
  });
}

export async function setTopicStudyAction(input: {
  courseId: string;
  topicKey: string;
  status: TopicStudyStatus | null;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    const { courseId, topicKey, status } = input;
    if (status !== null && status !== "Studying" && status !== "Learned")
      throw new ActionError("Invalid topic status.");
    await getScheduleDb().transaction(async (tx) => {
      const [course] = await tx
        .select({ syllabus: courses.syllabus })
        .from(courses)
        .innerJoin(semesters, eq(semesters.id, courses.semesterId))
        .where(
          and(
            eq(courses.id, courseId),
            eq(semesters.seriesCode, access.ownSeries),
            eq(semesters.state, "active"),
          ),
        )
        .for("share");
      if (!course || !syllabusTopicTextByKey(course.syllabus).has(topicKey))
        throw new ActionError("Choose a topic in your active semester.");
      await writeTopicStudy(tx, access.studentId, courseId, [topicKey], status);
    });
    if (status === "Learned") lookForBadges(access);
    return undefined;
  });
}

export async function setStudyProgressAction(input: {
  slideId: string;
  status: StudyStatus | null;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    const { slideId, status } = input;
    if (status !== null && status !== "In progress" && status !== "Done")
      throw new ActionError("Invalid study status.");
    await getScheduleDb().transaction(async (tx) => {
      const [slide] = await tx
        .select({
          courseId: lectureSlides.courseId,
          keys: lectureSlides.topicKeys,
          syllabus: courses.syllabus,
        })
        .from(lectureSlides)
        .innerJoin(courses, eq(courses.id, lectureSlides.courseId))
        .innerJoin(semesters, eq(semesters.id, courses.semesterId))
        .where(
          and(
            eq(lectureSlides.id, slideId),
            eq(semesters.seriesCode, access.ownSeries),
            eq(semesters.state, "active"),
          ),
        )
        .limit(1)
        .for("share");
      if (!slide)
        throw new ActionError("Choose a slide in your active semester.");
      const userId = access.studentId;
      const syllabus = syllabusTopicTextByKey(slide.syllabus);
      const keys = [
        ...new Set(slide.keys.filter((key) => syllabus.has(key))),
      ].sort();
      if (keys.length) {
        await writeTopicStudy(
          tx,
          userId,
          slide.courseId,
          keys,
          status === "Done"
            ? "Learned"
            : status === "In progress"
              ? "Studying"
              : null,
          true,
        );
        return;
      }
      if (status === null) {
        await tx
          .delete(privateSlideProgress)
          .where(
            and(
              eq(privateSlideProgress.userId, userId),
              eq(privateSlideProgress.slideId, slideId),
            ),
          );
      } else {
        await tx
          .insert(privateSlideProgress)
          .values({ userId, slideId, status })
          .onConflictDoUpdate({
            target: [privateSlideProgress.userId, privateSlideProgress.slideId],
            set: { status },
          });
      }
    });
    if (status === "Done") lookForBadges(access);
    return undefined;
  });
}

export async function deleteLectureSlideAction(input: {
  id: string;
  semesterId: string;
  seriesCode: string;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireContentEditor(access, input.seriesCode);
    const db = getScheduleDb();
    await db.transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      await getSemesterForEdit(tx, input.semesterId, input.seriesCode, null);
      const [slide] = await tx
        .select()
        .from(lectureSlides)
        .where(eq(lectureSlides.id, input.id))
        .limit(1);
      if (!slide) throw new ActionError("Somebody already removed this slide.");
      const [course] = await tx
        .select({ id: courses.id, syllabus: courses.syllabus })
        .from(courses)
        .where(
          and(
            eq(courses.id, slide.courseId),
            eq(courses.semesterId, input.semesterId),
          ),
        )
        .limit(1);
      if (!course)
        throw new ActionError(
          "That lecture slide was not found in this semester.",
        );
      const syllabus = syllabusTopicTextByKey(course.syllabus);
      await keepTaught(
        tx,
        course.id,
        slide.taughtTopicKeys.filter((key) => syllabus.has(key)),
      );
      await tx.delete(lectureSlides).where(eq(lectureSlides.id, slide.id));
    });
    return undefined;
  });
}

/* ─────────────────────────── Private result actions ────────────────────────── */

export async function savePrivateResultAction(input: {
  kind: "test" | "final";
  assessmentId: string;
  state: "score" | "absent";
  score: string | null;
  expectedVersion: number;
}): Promise<ActionResult<{ version: number }>> {
  return runAction(async (access) => {
    if (input.state !== "score" && input.state !== "absent") {
      throw new ActionError("Choose a score or Absent.");
    }
    if (input.kind !== "test" && input.kind !== "final")
      throw new ActionError("Invalid assessment.");
    const final = input.kind === "final";
    let scoreCents: number | null = null;
    if (input.state === "score") {
      const parsed = parseScoreToCents(
        String(input.score ?? ""),
        final ? 9999.99 : 20,
      );
      if (parsed === null) {
        throw new ActionError(
          final
            ? "Enter a non-negative mark with up to four digits and two decimal places."
            : "Enter a score from 0 to 20 with up to two decimal places, or mark the test Absent.",
        );
      }
      scoreCents = parsed;
    }

    const db = getScheduleDb();
    const version = await db.transaction(async (tx) => {
      await tx.execute(
        sql`select pg_advisory_xact_lock(hashtext(${`result:${access.studentId}:${input.assessmentId}`}))`,
      );

      const assessment = final ? finalExams : classTests;
      const [row] = await tx
        .select({
          semester: semesters,
          published: assessment.published,
          examDate: final ? finalExams.examDate : classTests.confirmedDate,
          plannedWeek: final ? sql<null>`null` : classTests.plannedWeek,
          plannedDay: final ? sql<null>`null` : classTests.plannedDay,
          cancelled: final
            ? sql<boolean>`false`
            : eq(classTests.state, "cancelled"),
        })
        .from(assessment)
        .innerJoin(courses, eq(courses.id, assessment.courseId))
        .innerJoin(semesters, eq(semesters.id, courses.semesterId))
        .where(eq(assessment.id, input.assessmentId))
        .limit(1)
        .for("share");
      if (
        !row ||
        row.semester.seriesCode !== access.ownSeries ||
        (!row.published &&
          !(final
            ? row.semester.finalsPublishedAt
            : row.semester.testsPublishedAt))
      )
        throw new ActionError("That assessment is unavailable.");
      if (row.semester.state !== "active")
        throw new ActionError(
          "Results can only be saved for the active semester.",
        );
      if (row.cancelled)
        throw new ActionError("Cancelled tests do not accept marks.");
      const issue = marksIssue(
        row.examDate ??
          testDate(await loadSemesterDataFromTx(tx, row.semester.id), {
            confirmedDate: null,
            plannedWeek: row.plannedWeek,
            plannedDay: row.plannedDay,
          }),
        todayInDhaka(),
      );
      if (issue) throw new ActionError(issue);
      const table = final ? privateFinalResults : privateResults;
      const idColumn = final
        ? privateFinalResults.finalExamId
        : privateResults.classTestId;
      const where = and(
        eq(table.clerkUserId, access.studentId),
        eq(idColumn, input.assessmentId),
      );
      const [existing] = await tx
        .select({ version: table.version })
        .from(table)
        .where(where)
        .limit(1);
      const current = existing?.version ?? 0;
      if (current !== input.expectedVersion)
        throw changedMeanwhile(
          "You changed these marks on another page or device.",
        );
      const values = {
        clerkUserId: access.studentId,
        state: input.state,
        score:
          scoreCents === null ? null : roundedScoreCentsToNumeric(scoreCents),
        version: current + 1,
        updatedAt: new Date(),
      };
      if (existing) await tx.update(table).set(values).where(where);
      else if (final)
        await tx
          .insert(privateFinalResults)
          .values({ ...values, finalExamId: input.assessmentId });
      else
        await tx
          .insert(privateResults)
          .values({ ...values, classTestId: input.assessmentId });
      return values.version;
    });
    return { version };
  });
}

/** Takes a saved mark away, for one that was typed under the wrong test. */
export async function deletePrivateResultAction(input: {
  kind: "test" | "final";
  assessmentId: string;
  expectedVersion: number;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    const final = input.kind === "final";
    const table = final ? privateFinalResults : privateResults;
    const idColumn = final
      ? privateFinalResults.finalExamId
      : privateResults.classTestId;
    const assessment = final ? finalExams : classTests;
    const db = getScheduleDb();
    const [row] = await db
      .select({ state: semesters.state })
      .from(assessment)
      .innerJoin(courses, eq(courses.id, assessment.courseId))
      .innerJoin(semesters, eq(semesters.id, courses.semesterId))
      .where(eq(assessment.id, input.assessmentId))
      .limit(1);
    if (row?.state !== "active")
      throw new ActionError(
        "Results can only be changed in the active semester.",
      );
    const [removed] = await db
      .delete(table)
      .where(
        and(
          eq(table.clerkUserId, access.studentId),
          eq(idColumn, input.assessmentId),
          eq(table.version, input.expectedVersion),
        ),
      )
      .returning({ version: table.version });
    if (!removed)
      throw changedMeanwhile(
        "You changed these marks on another page or device.",
      );
    return undefined;
  });
}

export async function updateTopicsAction(input: {
  seriesCode: string;
  semesterId: string;
  courseId: string;
  keys: string[];
  teacherId?: string | null;
  status?: TopicStatus;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    requireContentEditor(access, input.seriesCode);
    const { courseId, teacherId, status, keys } = input;
    if (
      (status === undefined && teacherId === undefined) ||
      (status !== undefined && !statuses.includes(status))
    )
      throw new ActionError("Choose a valid topic update.");
    await getScheduleDb().transaction(async (tx) => {
      await lockSeries(tx, input.seriesCode);
      const semester = await getSemesterForEdit(
        tx,
        input.semesterId,
        input.seriesCode,
        null,
      );
      const options = await tx
        .select()
        .from(semesters)
        .where(eq(semesters.seriesCode, input.seriesCode))
        .orderBy(desc(semesters.firstTeachingDate));
      const current =
        options.find((s) => s.state === "active") ??
        options.find((s) => s.state === "draft");
      if (current?.id !== semester.id)
        throw new ActionError("Only the current semester can be changed.");
      const course = await getCourseForSemester(tx, courseId, semester.id);
      if (teacherId != null) await getTeacherForCourse(tx, teacherId, courseId);
      const valid = new Set(
        splitSyllabus(course.syllabus).flatMap((c) =>
          c.topics.map((t) => t.key),
        ),
      );
      if (
        !Array.isArray(keys) ||
        !keys.length ||
        keys.length > valid.size ||
        keys.some((k) => !valid.has(k))
      )
        throw changedMeanwhile("Somebody changed the syllabus meanwhile.");
      if (teacherId !== undefined) {
        const selected = new Set(keys);
        const linked = await tx
          .select({
            title: lectureSlides.title,
            teacher: lectureSlides.teacherAssignmentId,
            keys: lectureSlides.topicKeys,
          })
          .from(lectureSlides)
          .where(eq(lectureSlides.courseId, courseId));
        const conflict = linked.find(
          (slide) =>
            slide.teacher !== teacherId &&
            slide.keys.some((key) => selected.has(key)),
        );
        if (conflict)
          throw new ActionError(
            "Remove the selected topics from “" +
              conflict.title +
              "” before changing their teacher.",
          );
      }
      if (status && status !== "Taught")
        await clearCoverage(tx, courseId, keys);
      await tx
        .insert(topicProgress)
        .values(
          keys.map((topicKey) => ({ courseId, topicKey, teacherId, status })),
        )
        .onConflictDoUpdate({
          target: [topicProgress.courseId, topicProgress.topicKey],
          set: { teacherId, status },
        });
    });
    return undefined;
  });
}
