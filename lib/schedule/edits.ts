import { hasTestSlot, TESTS_PER_TEACHER } from "./class-tests";
import {
  ActionError,
  optionalText,
  requireInteger,
  requireText,
} from "./checks";
import {
  classTestTimeRange,
  dayNameForDate,
  formatDateLabel,
  isDateString,
  isSchoolDay,
  isTimeString,
  normalizeTime,
  periodLabel,
  timeRangeToPeriods,
  timeToMinutes,
  timeRangesOverlap,
  utcMilliseconds,
  validatePeriodSpan,
  weekStartFor,
} from "./dates";
import { splitLab } from "./groups";
import { labFinalIssue, labFinalOptions } from "./lab-finals";
import { buildRoutineBaseEntries, sameAsWeekly, samePlace } from "./routine";
import { examTimeIssue, semesterDayIssue } from "./semester-rules";
import {
  meetingsConflict,
  remainingLabGroup,
  validLabSlot,
  weeklySlotAvailable,
} from "./timetable";
import type {
  CalendarChangeView,
  ClassTestState,
  ClassTestView,
  CourseType,
  CourseView,
  FinalExamView,
  LabFinals,
  LabGroup,
  RoutineGridEntry,
  ScheduleDayName,
  SemesterData,
  WeeklyMeetingView,
} from "./types";

/**
 * Every change to the calendar, the timetable, the class tests and the exams.
 * Each takes a semester and gives the semester after it, or says what is wrong.
 * The browser runs them on a draft that only its editor sees, and the server
 * runs the same ones again when the draft is saved. So nothing here may ask a
 * database, and nothing may be changed in place.
 *
 * `newId` is the id of the row that an edit adds. Once that row is there, the
 * same edit changes it instead, so an answer that got lost adds nothing twice.
 */

const SPAN_ISSUE =
  "Choose periods that stay within P1 through P9 and do not cross break or lunch.";

function courseIn(data: SemesterData, id: string) {
  const course = data.courses.find((one) => one.id === id);
  if (!course)
    throw new ActionError("That course was not found in this semester.");
  return course;
}

function checkTeacher(course: CourseView, id: string) {
  if (!course.teachers.some((teacher) => teacher.id === id))
    throw new ActionError(
      "That teacher is not assigned to the selected course.",
    );
}

function secondTeacher(course: CourseView, first: string, id?: string | null) {
  if (!id) return null;
  if (id === first) throw new ActionError("Choose two different teachers.");
  checkTeacher(course, id);
  return id;
}

function periods(first: unknown, count: unknown) {
  const firstPeriod = requireInteger(first, "First period", 1, 9);
  const periodCount = requireInteger(count, "Period count", 1, 9);
  if (!validatePeriodSpan(firstPeriod, periodCount))
    throw new ActionError(SPAN_ISSUE);
  return { firstPeriod, periodCount };
}

function checkLabGroup(group: LabGroup | null | undefined, type: CourseType) {
  if (group == null) return null;
  if (type !== "lab" || !["first", "second", "pending"].includes(group))
    throw new ActionError("Choose a valid lab group.");
  return group;
}

/** The rows with this one in its old place, or at the end when it is new. */
const put = <T extends { id: string }>(rows: T[], row: T) =>
  rows.some(({ id }) => id === row.id)
    ? rows.map((old) => (old.id === row.id ? row : old))
    : [...rows, row];

const without = <T extends { id: string }>(rows: T[], id: string) =>
  rows.filter((row) => row.id !== id);

/* ─────────────────────────── The weekly timetable ─────────────────────────── */

function saveMeeting(
  data: SemesterData,
  input: {
    id?: string;
    courseId: string;
    teacherAssignmentId: string;
    secondTeacherAssignmentId?: string | null;
    switchWeek?: number | null;
    labGroup?: LabGroup | null;
    /** Left out, the halves keep the week in which they swap. */
    labSwitchAfterWeek?: number | null;
    day: string;
    firstPeriod: number;
    periodCount: number;
    room: string;
  },
  newId: string,
): SemesterData {
  const { day } = input;
  if (!isSchoolDay(day))
    throw new ActionError(
      "Classes can only be scheduled Saturday through Wednesday.",
    );
  const { firstPeriod, periodCount } = periods(
    input.firstPeriod,
    input.periodCount,
  );
  const room = requireText(input.room, "Room", 80);
  const weeks = data.semester.targetTeachingWeeks;
  const course = courseIn(data, input.courseId);
  if (course.type === "lab" && !validLabSlot(firstPeriod, periodCount))
    throw new ActionError(
      "Labs take three periods and must start at P1, P4 or P7.",
    );
  const labGroup = checkLabGroup(input.labGroup, course.type);
  checkTeacher(course, input.teacherAssignmentId);
  const second = secondTeacher(
    course,
    input.teacherAssignmentId,
    input.secondTeacherAssignmentId,
  );
  const switchWeek =
    input.switchWeek == null
      ? null
      : requireInteger(input.switchWeek, "The week of the switch", 2, weeks);
  if (switchWeek && (!second || course.type !== "theory"))
    throw new ActionError("A teacher switch requires two theory teachers.");

  const id = input.id ?? newId;
  if (input.id && !data.weeklyMeetings.some((one) => one.id === id))
    throw new ActionError("That class was not found in this semester.");
  const others = without(data.weeklyMeetings, id);
  const siblings = others.filter((one) => one.courseId === course.id);
  if (!weeklySlotAvailable(course, others))
    throw new ActionError(
      course.code + " already has its maximum number of weekly slots.",
    );
  const requiredGroup = remainingLabGroup(course, siblings);
  if (requiredGroup && labGroup !== requiredGroup)
    throw new ActionError(
      `Choose the other group. ${course.code} has a class for this one.`,
    );

  let swap = course.labSwitchAfterWeek ?? null;
  if (
    splitLab(course) &&
    (labGroup === null || input.labSwitchAfterWeek !== undefined)
  )
    swap =
      labGroup === null || input.labSwitchAfterWeek == null
        ? null
        : requireInteger(
            input.labSwitchAfterWeek,
            "The week of the swap",
            1,
            weeks - 1,
          );
  const swapped = swap !== (course.labSwitchAfterWeek ?? null);
  const meeting: WeeklyMeetingView = {
    id,
    courseId: course.id,
    teacherAssignmentId: input.teacherAssignmentId,
    secondTeacherAssignmentId: second,
    switchWeek,
    labGroup,
    day,
    firstPeriod,
    periodCount,
    room,
  };
  const next: SemesterData = {
    ...data,
    courses: swapped
      ? put(data.courses, { ...course, labSwitchAfterWeek: swap })
      : data.courses,
    weeklyMeetings: put(data.weeklyMeetings, meeting),
  };

  const byId = new Map(next.courses.map((one) => [one.id, one]));
  for (const slot of swapped ? [...siblings, meeting] : [meeting]) {
    const clash = next.weeklyMeetings.find(
      (other) =>
        other.id !== slot.id && meetingsConflict(slot, other, byId, weeks),
    );
    if (clash)
      throw new ActionError(
        `This overlaps ${byId.get(clash.courseId)?.code}, ${clash.day} ${periodLabel(clash.firstPeriod, clash.periodCount)}.`,
      );
    for (const change of next.calendarChanges) {
      if (change.action !== "add" || change.day !== slot.day) continue;
      const week = change.weekStartDate ?? weekStartFor(change.targetDate!);
      const entries = buildRoutineBaseEntries(week, next);
      const there = entries.find((entry) => entry.weeklyMeetingId === slot.id);
      const added = entries.find(
        (entry) => entry.key === "change:" + change.id,
      );
      if (there && added && samePlace(there, added))
        throw new ActionError(
          `This overlaps ${byId.get(change.courseId ?? "")?.code ?? "a class"} on ${formatDateLabel(there.date)}, which was added in the Calendar.`,
        );
    }
  }
  return next;
}

/** Takes a class off every week, with what was changed about it. */
function removeMeeting(data: SemesterData, { id }: { id: string }) {
  if (!data.weeklyMeetings.some((one) => one.id === id)) return data;
  return {
    ...data,
    weeklyMeetings: without(data.weeklyMeetings, id),
    calendarChanges: data.calendarChanges
      .filter((change) => change.weeklyMeetingId !== id)
      .map((change) =>
        change.replacesMeetingId === id
          ? { ...change, replacesMeetingId: null }
          : change,
      ),
  };
}

/* ───────────────────────────── One day or week ───────────────────────────── */

/** Something else at the same time as this class, on the same day. */
const overlapping = (entries: RoutineGridEntry[], own: RoutineGridEntry) =>
  entries.find((entry) => entry.key !== own.key && samePlace(entry, own));

/** Adds a class for one day, or changes a weekly class on one day. */
function saveDayClass(
  data: SemesterData,
  input: {
    /** The class of one day that is there already. */
    replaceId?: string;
    /** The weekly class that is different, and on which day. */
    weeklyMeetingId?: string;
    originalDate?: string;
    targetDate: string;
    courseId: string;
    teacherAssignmentId: string;
    secondTeacherAssignmentId?: string | null;
    labGroup?: LabGroup | null;
    customStartTime?: string | null;
    customEndTime?: string | null;
    firstPeriod: number;
    periodCount: number;
    room: string;
  },
  newId: string,
): SemesterData {
  const { targetDate } = input;
  if (typeof targetDate !== "string" || !isDateString(targetDate))
    throw new ActionError("Choose a valid date.");
  const id = input.replaceId ?? newId;
  const previous = data.calendarChanges.find(
    (change) => change.id === id && change.action === "add",
  );
  if (input.replaceId && !previous)
    throw new ActionError("That calendar entry no longer exists.");
  const course = courseIn(data, input.courseId);
  checkTeacher(course, input.teacherAssignmentId);
  const second = secondTeacher(
    course,
    input.teacherAssignmentId,
    input.secondTeacherAssignmentId,
  );

  let replacesMeetingId = previous?.replacesMeetingId ?? null;
  let originalDate =
    previous?.originalDate ?? previous?.targetDate ?? targetDate;
  if (!previous && input.weeklyMeetingId) {
    if (!input.originalDate || !isDateString(input.originalDate))
      throw new ActionError("Choose a valid class date.");
    const source = buildRoutineBaseEntries(
      weekStartFor(input.originalDate),
      data,
    ).some(
      (entry) =>
        entry.weeklyMeetingId === input.weeklyMeetingId &&
        entry.date === input.originalDate,
    );
    if (!source)
      throw new ActionError("That class is no longer scheduled on this date.");
    replacesMeetingId = input.weeklyMeetingId;
    originalDate = input.originalDate;
  }

  const custom =
    input.customStartTime != null || input.customEndTime != null
      ? customTimes(input.customStartTime, input.customEndTime)
      : null;
  if (custom) {
    const issue = examTimeIssue(custom.customStartTime, custom.customEndTime);
    if (issue) throw new ActionError(issue);
  }
  const span = custom
    ? (timeRangeToPeriods(custom.customStartTime, custom.customEndTime) ?? {
        firstPeriod: 0,
        periodCount: 0,
      })
    : periods(input.firstPeriod, input.periodCount);
  const room = requireText(input.room, "Room", 80);
  const day = dayNameForDate(targetDate);
  if (!isSchoolDay(day))
    throw new ActionError(
      "Thursday and Friday are not teaching days. Choose Saturday through Wednesday.",
    );
  const dayIssue =
    targetDate !== previous?.targetDate && semesterDayIssue(data, targetDate);
  if (dayIssue) throw new ActionError(dayIssue);

  const change: CalendarChangeView = {
    id,
    action: "add",
    targetDate,
    weekStartDate: null,
    originalDate,
    replacesMeetingId,
    weeklyMeetingId: null,
    courseId: course.id,
    teacherAssignmentId: input.teacherAssignmentId,
    secondTeacherAssignmentId: second,
    labGroup: checkLabGroup(input.labGroup, course.type),
    day,
    ...span,
    ...custom,
    room,
  };
  const usual = {
    ...data,
    calendarChanges: without(data.calendarChanges, id),
  };
  const weekly =
    replacesMeetingId &&
    buildRoutineBaseEntries(weekStartFor(originalDate), usual).find(
      (entry) =>
        entry.weeklyMeetingId === replacesMeetingId &&
        entry.date === originalDate,
    );
  // With the change in it, because it can also move the teaching weeks.
  const next = {
    ...data,
    calendarChanges: put(data.calendarChanges, change),
  };
  const entries = buildRoutineBaseEntries(weekStartFor(targetDate), next);
  const own = entries.find((entry) => entry.key === "change:" + id);
  const conflict = own && overlapping(entries, own);
  if (conflict)
    throw new ActionError(
      "This class overlaps " + conflict.courseCode + " on that day.",
    );
  // Back in its own place there is no change to keep.
  if (weekly && sameAsWeekly(weekly, change)) return previous ? usual : data;
  return next;
}

/** Calls a weekly class off in one week. */
function cancelClass(
  data: SemesterData,
  input: { weeklyMeetingId: string; date: string },
  newId: string,
): SemesterData {
  if (typeof input.date !== "string" || !isDateString(input.date))
    throw new ActionError("Choose a valid date.");
  if (!data.weeklyMeetings.some(({ id }) => id === input.weeklyMeetingId))
    throw new ActionError("That class was not found in this semester.");
  return {
    ...data,
    calendarChanges: put(
      data.calendarChanges,
      cancelled(newId, input.weeklyMeetingId, input.date),
    ),
  };
}

const cancelled = (
  id: string,
  weeklyMeetingId: string,
  date: string,
): CalendarChangeView => ({
  id,
  action: "remove",
  weeklyMeetingId,
  weekStartDate: weekStartFor(date),
  targetDate: null,
  originalDate: null,
  replacesMeetingId: null,
  courseId: null,
  teacherAssignmentId: null,
  secondTeacherAssignmentId: null,
  labGroup: null,
  day: null,
  firstPeriod: null,
  periodCount: null,
  room: null,
});

/** Takes a change back, so the class is as in the weekly timetable again. */
function undoDayChange(
  data: SemesterData,
  input: {
    id: string;
    /** A moved class does not take place at all, instead of going back. */
    cancel?: boolean;
  },
  newId: string,
): SemesterData {
  const change = data.calendarChanges.find(({ id }) => id === input.id);
  if (!change) return data;
  const next = {
    ...data,
    calendarChanges: without(data.calendarChanges, change.id),
  };
  const date = change.originalDate ?? change.targetDate ?? change.weekStartDate;
  if (input.cancel && change.replacesMeetingId && date)
    return {
      ...next,
      calendarChanges: put(
        next.calendarChanges,
        cancelled(newId, change.replacesMeetingId, date),
      ),
    };
  const meetingId = change.replacesMeetingId ?? change.weeklyMeetingId;
  if (!meetingId || !date) return next;
  const entries = buildRoutineBaseEntries(weekStartFor(date), next);
  const back = entries.find((entry) => entry.weeklyMeetingId === meetingId);
  const other = back && overlapping(entries, back);
  if (other)
    throw new ActionError(
      `${other.courseCode} is at that time now. Move it first.`,
    );
  return next;
}

function saveVacation(
  data: SemesterData,
  input: {
    name: string;
    start: string;
    end: string;
    /** The first day it had until now. Left out for a new one. */
    originalStart?: string;
  },
): SemesterData {
  const { start, end, originalStart } = input;
  if (!isDateString(String(start)) || !isDateString(String(end)))
    throw new ActionError("Choose the first and the last day.");
  if (end < start)
    throw new ActionError("The last day can’t be before the first day.");
  const name = requireText(input.name, "Vacation name", 80);
  const all = data.semester.vacations ?? [];
  // The answer of an earlier save got lost, and it is there already.
  if (
    all.some(
      (one) => one.start === start && one.end === end && one.name === name,
    )
  )
    return data;
  const others = all.filter((one) => one.start !== originalStart);
  if (originalStart !== undefined && others.length === all.length)
    throw new ActionError("That vacation no longer exists.");
  if (others.some((one) => one.start <= end && start <= one.end))
    throw new ActionError("Another vacation has some of these days already.");
  return {
    ...data,
    semester: {
      ...data.semester,
      vacations: [...others, { start, end, name }].sort((a, b) =>
        a.start.localeCompare(b.start),
      ),
    },
  };
}

function removeVacation(
  data: SemesterData,
  { start }: { start: string },
): SemesterData {
  const all = data.semester.vacations ?? [];
  if (!all.some((one) => one.start === start)) return data;
  return {
    ...data,
    semester: {
      ...data.semester,
      vacations: all.filter((one) => one.start !== start),
    },
  };
}

/* ─────────────────────────── Class tests and exams ─────────────────────────── */

type Assessment = { date: string; startTime: string; endTime: string };

/** One class test, lab quiz or exam a day, and never two at the same time. */
function checkAssessments(
  data: SemesterData,
  candidate: Assessment & { id: string; kind: CourseType | "final" },
) {
  const typeOf = (id: string) =>
    data.courses.find((course) => course.id === id)?.type;
  const overlaps = (other: Assessment) =>
    timeRangesOverlap(
      utcMilliseconds(candidate.date, candidate.startTime),
      utcMilliseconds(candidate.date, candidate.endTime),
      utcMilliseconds(other.date, other.startTime),
      utcMilliseconds(other.date, other.endTime),
    );
  for (const test of data.classTests) {
    const date = test.confirmedDate;
    if (test.id === candidate.id || test.state !== "confirmed" || !date)
      continue;
    if (date === candidate.date && typeOf(test.courseId) === candidate.kind)
      throw new ActionError(
        candidate.kind === "lab"
          ? "A lab quiz is already scheduled for this day."
          : "A class test is already scheduled for this day.",
      );
    const range = classTestTimeRange(test);
    if (range && overlaps({ date, ...range }))
      throw new ActionError(
        "This assessment overlaps another class test in the same series.",
      );
  }
  for (const exam of data.finalExams) {
    if (exam.id === candidate.id) continue;
    if (
      candidate.kind === "final" &&
      exam.examDate === candidate.date &&
      typeOf(exam.courseId) === "theory"
    )
      throw new ActionError(
        "A semester exam is already scheduled for this day.",
      );
    if (overlaps({ ...exam, date: exam.examDate }))
      throw new ActionError(
        "This assessment overlaps another assessment in the same series.",
      );
  }
}

type TestTimes = {
  timeMode: "period" | "custom";
  periodStart: number | null;
  periodCount: number | null;
  customStartTime: string | null;
  customEndTime: string | null;
};

function testTimes(input: TestTimes) {
  const none = {
    periodStart: null,
    periodCount: null,
    customStartTime: null,
    customEndTime: null,
  };
  if (input.timeMode === "period") {
    const periodStart = requireInteger(input.periodStart, "Period start", 1, 9);
    const periodCount = requireInteger(input.periodCount, "Period count", 1, 9);
    if (!validatePeriodSpan(periodStart, periodCount))
      throw new ActionError(SPAN_ISSUE);
    return { ...none, periodStart, periodCount };
  }
  return {
    ...none,
    ...customTimes(input.customStartTime, input.customEndTime),
  };
}
function customTimes(from?: string | null, to?: string | null) {
  const start = normalizeTime(from);
  const end = normalizeTime(to);
  if (!start || !end || !isTimeString(start) || !isTimeString(end))
    throw new ActionError("Enter valid custom start and end times.");
  if (timeToMinutes(end) <= timeToMinutes(start))
    throw new ActionError("Custom end time must be after the start time.");
  return { customStartTime: start, customEndTime: end };
}

/** The same, but a test that is not confirmed does not need a time. */
function looseTestTimes(input: TestTimes) {
  try {
    return testTimes(input);
  } catch (error) {
    if (!(error instanceof ActionError)) throw error;
    return {
      periodStart: null,
      periodCount: null,
      customStartTime: null,
      customEndTime: null,
    };
  }
}

/** Texts without repeats, or what is wrong with the list. */
function uniqueTexts(value: unknown, issue: string) {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string"))
    throw new ActionError(issue);
  return [...new Set(value as string[])];
}

const isSameSet = (a: string[], b: string[]) =>
  a.length === new Set(b).size && a.every((item) => b.includes(item));

function saveTest(
  data: SemesterData,
  input: TestTimes & {
    id?: string;
    courseId: string;
    teacherAssignmentId: string;
    plannedWeek: number | null;
    plannedDay: ScheduleDayName | null;
    state: ClassTestState;
    confirmedDate: string | null;
    room: string | null;
    topicKeys?: string[];
    slideCount?: number | null;
    slideIds?: string[];
    cancellationNotice: string | null;
  },
  newId: string,
): SemesterData {
  const { state } = input;
  if (!["planned", "confirmed", "cancelled"].includes(state))
    throw new ActionError("Choose a valid class test state.");
  const plannedDay = input.plannedDay ?? null;
  if (plannedDay !== null && !isSchoolDay(plannedDay))
    throw new ActionError("Choose a school day.");
  const plannedWeek =
    input.plannedWeek == null
      ? null
      : requireInteger(input.plannedWeek, "Planned week", 1, 60);
  const course = courseIn(data, input.courseId);
  const teacherAssignmentId = input.teacherAssignmentId;
  checkTeacher(course, teacherAssignmentId);
  const id = input.id ?? newId;
  const existing = data.classTests.find((test) => test.id === id);
  if (input.id && !existing)
    throw new ActionError("That class test was not found.");

  const dated =
    typeof input.confirmedDate === "string" && isDateString(input.confirmedDate)
      ? input.confirmedDate
      : null;
  if (state === "confirmed" && !dated)
    throw new ActionError("A confirmed class test needs a valid date.");
  const confirmedDate = state === "planned" ? null : dated;
  const times =
    state === "confirmed" ? testTimes(input) : looseTestTimes(input);

  const topicText = new Map(
    course.chapters?.flatMap(({ topics }) =>
      topics.map(({ key, text }) => [key, text] as const),
    ),
  );
  const knownKeys = existing?.topicKeys ?? [];
  const keys = uniqueTexts(
    input.topicKeys ?? knownKeys,
    "Choose topics from the course syllabus.",
  );
  // A topic that left the syllabus stays on a test until its topics change.
  const sameTopics =
    existing?.courseId === course.id && isSameSet(keys, knownKeys);
  if (
    !sameTopics &&
    keys.some((key) => !topicText.has(key) && !knownKeys.includes(key))
  )
    throw new ActionError("Choose topics from this course’s syllabus.");
  const topicKeys = sameTopics
    ? knownKeys
    : keys.filter((key) => topicText.has(key));

  const knownSlides = existing?.slideIds ?? [];
  let slideIds = uniqueTexts(
    input.slideIds ?? knownSlides,
    "Choose valid lecture slides.",
  );
  const sameSlides = !!existing && isSameSet(slideIds, knownSlides);
  const slides = course.teachers.find(
    (teacher) => teacher.id === teacherAssignmentId,
  )?.slides;
  const available = new Set(slides?.map((slide) => slide.id));
  if (slideIds.some((one) => !available.has(one) && !knownSlides.includes(one)))
    throw new ActionError(
      "Choose slides uploaded for this teacher and course.",
    );
  if (slides) slideIds = slideIds.filter((one) => available.has(one));
  const slideCount = sameSlides
    ? (existing.slideCount ?? null)
    : input.slideIds !== undefined
      ? slideIds.length || null
      : input.slideCount == null
        ? null
        : requireInteger(input.slideCount, "Slides to study", 0, 999);

  if (state === "confirmed" && confirmedDate) {
    const range = classTestTimeRange(times);
    if (!range)
      throw new ActionError("A confirmed class test needs a complete time.");
    const issue =
      (confirmedDate !== existing?.confirmedDate &&
        semesterDayIssue(data, confirmedDate)) ||
      ((range.startTime !== existing?.customStartTime ||
        range.endTime !== existing?.customEndTime) &&
        examTimeIssue(range.startTime, range.endTime));
    if (issue) throw new ActionError(issue);
    checkAssessments(data, {
      id,
      kind: course.type,
      date: confirmedDate,
      startTime: range.startTime,
      endTime: range.endTime,
    });
  }

  const siblings = data.classTests.filter(
    (test) =>
      test.id !== id && test.teacherAssignmentId === teacherAssignmentId,
  );
  if (
    course.type === "theory" &&
    hasTestSlot({ state, confirmedDate, plannedDay, plannedWeek }) &&
    siblings.filter(hasTestSlot).length >= TESTS_PER_TEACHER
  )
    throw new ActionError(
      "This teacher already has two class tests for this course.",
    );
  const test: ClassTestView = {
    version: 1,
    ...existing,
    id,
    courseId: course.id,
    teacherAssignmentId,
    slotNumber:
      existing?.teacherAssignmentId === teacherAssignmentId
        ? existing.slotNumber
        : Math.max(0, ...siblings.map((one) => one.slotNumber)) + 1,
    plannedWeek,
    plannedDay,
    published: course.type === "lab",
    confirmedDate,
    ...times,
    room: optionalText(input.room, 80),
    topics: sameTopics
      ? existing.topics
      : topicKeys.map((key) => topicText.get(key)).join("; ") || null,
    topicKeys,
    slideCount,
    slideIds,
    state,
    cancellationNotice:
      state === "cancelled"
        ? optionalText(input.cancellationNotice, 500)
        : null,
  };
  return { ...data, classTests: put(data.classTests, test) };
}

function removeTest(data: SemesterData, { id }: { id: string }): SemesterData {
  const test = data.classTests.find((one) => one.id === id);
  if (!test) return data;
  if (test.marked)
    throw new ActionError(
      "This test has saved student results and cannot be removed.",
    );
  return { ...data, classTests: without(data.classTests, id) };
}

function saveFinal(
  data: SemesterData,
  input: {
    id?: string;
    courseId: string;
    examDate: string;
    startTime: string;
    endTime: string;
    room: string | null;
  },
  newId: string,
): SemesterData {
  const { examDate } = input;
  if (typeof examDate !== "string" || !isDateString(examDate))
    throw new ActionError("Choose the date of the exam.");
  const startTime = normalizeTime(input.startTime);
  const endTime = normalizeTime(input.endTime);
  if (!startTime || !endTime)
    throw new ActionError("Set when the exam starts and ends.");
  if (timeToMinutes(endTime) <= timeToMinutes(startTime))
    throw new ActionError("The exam must end after it starts.");
  const course = courseIn(data, input.courseId);
  if (course.type !== "theory")
    throw new ActionError(
      "Semester exams are only available for theory courses.",
    );
  const id = input.id ?? newId;
  const existing = data.finalExams.find((exam) => exam.id === id);
  if (input.id && !existing)
    throw new ActionError("That semester exam was not found.");
  if (existing && existing.courseId !== course.id)
    throw new ActionError("This exam belongs to another course.");
  if (
    data.finalExams.some(
      (exam) => exam.id !== id && exam.courseId === course.id,
    )
  )
    throw new ActionError(
      "This course already has an exam. Open it to edit the details.",
    );
  const issue =
    (examDate !== existing?.examDate && semesterDayIssue(data, examDate)) ||
    ((startTime !== existing?.startTime || endTime !== existing?.endTime) &&
      examTimeIssue(startTime, endTime));
  if (issue) throw new ActionError(issue);
  checkAssessments(data, {
    id,
    kind: "final",
    date: examDate,
    startTime,
    endTime,
  });
  const exam: FinalExamView = {
    version: 1,
    syllabus: null,
    ...existing,
    id,
    courseId: course.id,
    examDate,
    startTime,
    endTime,
    published: true,
    room: optionalText(input.room, 80),
  };
  return { ...data, finalExams: put(data.finalExams, exam) };
}

function removeFinal(data: SemesterData, { id }: { id: string }): SemesterData {
  const exam = data.finalExams.find((one) => one.id === id);
  if (!exam) return data;
  if (exam.marked)
    throw new ActionError(
      "This exam has saved student marks and cannot be deleted.",
    );
  return { ...data, finalExams: without(data.finalExams, id) };
}

function saveLabFinals(
  data: SemesterData,
  { plan }: { plan: LabFinals },
): SemesterData {
  const issue = labFinalIssue(labFinalOptions(data), plan);
  if (issue) throw new ActionError(issue);
  const { finals, viva } = plan;
  const vivaIssue =
    viva &&
    ((viva.date !== data.semester.labFinals?.viva?.date &&
      semesterDayIssue(data, viva.date)) ||
      examTimeIssue(viva.first, viva.first) ||
      examTimeIssue(viva.second, viva.second));
  if (vivaIssue) throw new ActionError(vivaIssue);
  return {
    ...data,
    semester: {
      ...data.semester,
      labFinals: {
        finals: finals.map(({ courseId, group, slot }) => ({
          courseId,
          group,
          slot,
        })),
        viva: viva && {
          date: viva.date,
          first: viva.first,
          second: viva.second,
          room: viva.room,
        },
      },
    },
  };
}

/* ───────────────────────────────── Drafts ───────────────────────────────── */

const handlers = {
  saveMeeting,
  removeMeeting,
  saveDayClass,
  cancelClass,
  undoDayChange,
  saveVacation,
  removeVacation,
  saveTest,
  removeTest,
  saveFinal,
  removeFinal,
  saveLabFinals,
};

export type EditType = keyof typeof handlers;
export type EditInput<T extends EditType> = Parameters<(typeof handlers)[T]>[1];
export type Edit = {
  [T in EditType]: { id: string; type: T; input: EditInput<T> };
}[EditType];

/** The semester after one edit. The same object when nothing is different. */
export function applyEdit(data: SemesterData, edit: Edit): SemesterData {
  if (!Object.hasOwn(handlers, edit.type))
    throw new ActionError("This change is not known any more. Leave it out.");
  const handler = handlers[edit.type] as (
    data: SemesterData,
    input: unknown,
    newId: string,
  ) => SemesterData;
  return handler(data, edit.input, edit.id);
}

export type EditProblem = { id: string; message: string };

/**
 * The semester after all edits, one after the other. An edit that does not fit
 * any more, because somebody else saved something, is left out and reported.
 */
export function applyEdits(data: SemesterData, edits: Edit[]) {
  const problems: EditProblem[] = [];
  for (const edit of edits) {
    try {
      data = applyEdit(data, edit);
    } catch (error) {
      if (!(error instanceof ActionError)) throw error;
      problems.push({ id: edit.id, message: error.message });
    }
  }
  return { data, problems };
}

/* ───────────────────────── What a draft changes ───────────────────────── */

/** What the database keeps of each row. */
export const stored = {
  course: ({ labSwitchAfterWeek }: CourseView) => ({
    labSwitchAfterWeek: labSwitchAfterWeek ?? null,
  }),
  meeting: (row: WeeklyMeetingView) => ({
    courseId: row.courseId,
    teacherAssignmentId: row.teacherAssignmentId,
    secondTeacherAssignmentId: row.secondTeacherAssignmentId ?? null,
    switchWeek: row.switchWeek ?? null,
    labGroup: row.labGroup ?? null,
    day: row.day,
    firstPeriod: row.firstPeriod,
    periodCount: row.periodCount,
    room: row.room,
  }),
  change: (row: CalendarChangeView) => ({
    targetDate: row.targetDate,
    originalDate: row.originalDate ?? null,
    replacesMeetingId: row.replacesMeetingId ?? null,
    weekStartDate: row.weekStartDate,
    action: row.action,
    weeklyMeetingId: row.weeklyMeetingId,
    courseId: row.courseId,
    teacherAssignmentId: row.teacherAssignmentId,
    secondTeacherAssignmentId: row.secondTeacherAssignmentId ?? null,
    labGroup: row.labGroup ?? null,
    day: row.day,
    customStartTime: normalizeTime(row.customStartTime),
    customEndTime: normalizeTime(row.customEndTime),
    firstPeriod: row.firstPeriod,
    periodCount: row.periodCount,
    room: row.room,
  }),
  // Not its number: a page counts the tests by date, the database does not.
  test: (row: ClassTestView) => ({
    courseId: row.courseId,
    teacherAssignmentId: row.teacherAssignmentId,
    plannedWeek: row.plannedWeek,
    plannedDay: row.plannedDay ?? null,
    published: !!row.published,
    confirmedDate: row.confirmedDate,
    periodStart: row.periodStart,
    periodCount: row.periodCount,
    customStartTime: row.customStartTime,
    customEndTime: row.customEndTime,
    room: row.room,
    topics: row.topics,
    topicKeys: row.topicKeys ?? [],
    slideCount: row.slideCount ?? null,
    slideIds: row.slideIds ?? [],
    state: row.state,
    cancellationNotice: row.cancellationNotice,
  }),
  final: (row: FinalExamView) => ({
    courseId: row.courseId,
    examDate: row.examDate,
    published: !!row.published,
    startTime: row.startTime,
    endTime: row.endTime,
    room: row.room,
  }),
};

function compareRows<T extends { id: string }>(
  before: T[],
  after: T[],
  values: (row: T) => object,
) {
  const old = new Map(before.map((row) => [row.id, row]));
  const kept = new Set(after.map(({ id }) => id));
  const text = (row: T) => JSON.stringify(values(row));
  return {
    added: after.filter(({ id }) => !old.has(id)),
    changed: after.filter((row) => {
      const was = old.get(row.id);
      return was && was !== row && text(was) !== text(row);
    }),
    removed: before.filter(({ id }) => !kept.has(id)),
  };
}

/** The rows that differ between two versions of one semester. */
export function scheduleDiff(before: SemesterData, after: SemesterData) {
  const differs = (key: "vacations" | "labFinals") =>
    before.semester[key] !== after.semester[key] &&
    JSON.stringify(before.semester[key] ?? null) !==
      JSON.stringify(after.semester[key] ?? null);
  return {
    courses: compareRows(before.courses, after.courses, stored.course),
    meetings: compareRows(
      before.weeklyMeetings,
      after.weeklyMeetings,
      stored.meeting,
    ),
    changes: compareRows(
      before.calendarChanges,
      after.calendarChanges,
      stored.change,
    ),
    tests: compareRows(before.classTests, after.classTests, stored.test),
    finals: compareRows(before.finalExams, after.finalExams, stored.final),
    vacations: differs("vacations"),
    labFinals: differs("labFinals"),
  };
}

export function isSameSchedule(before: SemesterData, after: SemesterData) {
  if (before === after) return true;
  const { vacations, labFinals, ...rows } = scheduleDiff(before, after);
  return (
    !vacations &&
    !labFinals &&
    Object.values(rows).every(
      ({ added, changed, removed }) =>
        !added.length && !changed.length && !removed.length,
    )
  );
}
