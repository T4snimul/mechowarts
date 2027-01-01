import { submissionKinds } from "@/lib/submissions/words";
import { submissionsOf } from "@/lib/submissions/list";
import { everyEntry, ownClasses } from "./attendance";
import { groupsOverlap, type Half } from "./groups";
import { calendarFinals, teachingWeekStarts } from "./calendar";
import { courseHref, submissionsHref } from "./machines";
import { buildWeekEntries, entryTimes } from "./routine";
import {
  addDays,
  classTestTimeRange,
  weekStartFor,
  periodStartTime,
} from "./dates";
import { namedTeachers, type ShownTeacher } from "./teachers";
import type { RoutineGridEntry, SemesterData, SubmittedMark } from "./types";

export type AgendaItem = {
  id: string;
  code: string;
  title: string;
  kind: string;
  /** 24-hour times. The end is empty when nobody set one. */
  time: string;
  end: string;
  room: string;
  teachers: ShownTeacher[];
  /** Its own page, for something that is not a class or an exam. */
  href?: string;
  /** The page of its course. A viva is about all of them, so it has none. */
  course?: string;
};

export type Assessment = AgendaItem & {
  date: string;
  topics?: string | null;
  /** What to hand in until `time`, such as "Assignment". Nothing takes place. */
  due?: string;
  /** Whether this student handed it in, for the button that changes it. */
  mark?: SubmittedMark;
  /** What is not as usual on this day, such as "Moved from Mon 8:00 AM". */
  changed?: string;
};

// Long enough to look past a weekend and a one-week vacation.
const LOOK_AHEAD_DAYS = 14;

const routineKinds = { class: "Class", lab: "Lab", test: "Class test" };

const courseOf = (data: SemesterData, id: string) =>
  data.courses.find((c) => c.id === id);

/** The page of a course, about one of its class tests if there is one. */
function coursePage(data: SemesterData, id: string, test?: string) {
  const course = courseOf(data, id);
  return course && courseHref(course) + (test ? "&test=" + test : "");
}

/** The class tests a student may see. */
export function visibleTests(data: SemesterData) {
  if (!data.semester.routinePublishedAt) return [];
  return data.classTests.filter(
    (test) => data.semester.testsPublishedAt || test.published,
  );
}

/** The data with only what a student may see, once there is a timetable. */
const shown = (data: SemesterData | null) =>
  data?.semester.routinePublishedAt
    ? { ...data, classTests: visibleTests(data) }
    : null;

/**
 * The tests, exams and deadlines that one half of a series may see. Today and
 * Google Calendar both use this list. What a student handed in is not in it.
 */
export function assessments(
  data: SemesterData | null,
  group: Half,
  visible = shown(data),
  classes = visible ? ownClasses(visible, group) : [],
  /** Without it, also the reports of labs that are still to come. */
  now?: Date,
): Assessment[] {
  if (!data) return [];
  const course = (id: string) => courseOf(data, id);
  const list: Assessment[] = calendarFinals(data, false).map((e) => ({
    id: e.id,
    date: e.examDate,
    time: e.startTime,
    end: e.endTime,
    code: course(e.courseId)?.code ?? "",
    title: course(e.courseId)?.title ?? "",
    kind: "Semester exam",
    room: e.room ?? "",
    teachers: course(e.courseId)?.teachers ?? [],
    topics: e.syllabus,
    course: coursePage(data, e.courseId),
  }));
  const viva = visible?.semester.labFinals?.viva;
  if (viva)
    list.push({
      id: "viva",
      date: viva.date,
      time: viva[group],
      end: "",
      code: "All labs",
      title: "Viva",
      kind: "Viva",
      room: viva.room,
      teachers: [],
    });
  for (const t of visible?.classTests ?? [])
    if (t.state === "confirmed" && t.confirmedDate) {
      const range = classTestTimeRange(t);
      list.push({
        id: "test:" + t.id,
        date: t.confirmedDate,
        time: range?.startTime ?? periodStartTime(1),
        end: range?.endTime ?? "",
        code: course(t.courseId)?.code ?? "",
        title: course(t.courseId)?.title ?? "",
        kind: routineKinds.test,
        room: t.room ?? "",
        teachers:
          course(t.courseId)?.teachers.filter(
            (teacher) => teacher.id === t.teacherAssignmentId,
          ) ?? [],
        topics: t.topics,
        course: coursePage(data, t.courseId, t.id),
      });
    }
  const work = visible
    ? submissionsOf(visible, { group, now, own: group })
    : [];
  for (const s of work) {
    const its = course(s.courseId);
    if (!its || s.mark?.status === "submitted") continue;
    const due = submissionKinds[s.kind];
    list.push({
      id: "submission:" + s.key,
      date: s.dueDate,
      time: s.dueTime,
      end: "",
      code: its.code,
      title: s.title,
      kind: due + " due",
      room: "",
      teachers: [],
      href: submissionsHref(its),
      due,
      mark: s.mark,
    });
  }
  for (const e of classes)
    if (e.labFinal) list.push({ ...routineItem(e, data), date: e.date });
  return list;
}

/**
 * Every class and lab of one half, also the ones added for a day after the
 * teaching weeks. A class that gives way to a test is not among them.
 */
export function classesOf(data: SemesterData, group: Half): Assessment[] {
  const visible = shown(data);
  if (!visible) return [];
  return everyEntry(visible)
    .filter((e) => e.kind !== "test" && groupsOverlap(group, e.labGroup))
    .map((e) => ({
      ...routineItem(e, visible),
      date: e.date,
      changed: e.changed,
    }));
}

function routineItem(e: RoutineGridEntry, data: SemesterData): AgendaItem {
  const { start, end } = entryTimes(e);
  return {
    id: e.key,
    code: e.courseCode,
    title: e.courseTitle,
    kind: e.labFinal ? "Lab final" : routineKinds[e.kind],
    time: start,
    end,
    room: e.room,
    teachers: namedTeachers(
      e.teacherNames,
      courseOf(data, e.courseId)?.teachers,
    ),
    course: coursePage(
      data,
      e.courseId,
      e.kind === "test" ? e.key.replace(/^test:/, "") : undefined,
    ),
  };
}

/**
 * Today and the next day with classes or exams. What is not handed in
 * yet is a list of its own, however far off its deadline is, or how long over.
 */
export function overview(
  data: SemesterData | null,
  group: Half,
  today: string,
  now = new Date(),
) {
  const visible = shown(data);
  const classes = visible ? ownClasses(visible, group) : [];
  const all = assessments(data, group, visible, classes, now);
  const exams = all.filter(({ due }) => !due);
  const submissions = all.filter(({ due }) => due);

  const teaching = visible ? teachingWeekStarts(visible) : [];
  const weeks = new Map<string, RoutineGridEntry[]>();
  function week(start: string) {
    let entries = weeks.get(start);
    if (!entries) {
      entries = visible ? buildWeekEntries(start, visible, teaching) : [];
      weeks.set(start, entries);
    }
    return entries;
  }
  function agendaFor(date: string): AgendaItem[] {
    const routine = week(weekStartFor(date))
      .filter((e) => e.date === date && groupsOverlap(group, e.labGroup))
      .map((e) => routineItem(e, visible!));
    const listed = new Set(routine.map((e) => e.id));
    return [
      ...routine,
      ...exams.filter((e) => e.date === date && !listed.has(e.id)),
    ].sort((a, b) => a.time.localeCompare(b.time));
  }
  let next: { date: string; items: AgendaItem[] } | null = null;
  for (let i = 1; i <= LOOK_AHEAD_DAYS && !next; i++) {
    const date = addDays(today, i);
    const items = agendaFor(date);
    if (items.length) next = { date, items };
  }

  return { group, agenda: agendaFor(today), next, submissions, classes };
}
