import { isDueDuring, submissionsOf } from "@/lib/submissions/list";
import { submissionKinds } from "@/lib/submissions/words";
import { courseSessions, ownClasses } from "./attendance";
import {
  matchesFilters,
  overviewWeeks,
  teachingWeekStarts,
  type CalendarFilters,
  type CalendarView,
} from "./calendar";
import { addDays, dayNameForDate, isSchoolDay } from "./dates";
import { alternatingLab, groupsOverlap, type Half } from "./groups";
import { courseHref, courseTopics, submissionsHref } from "./machines";
import { buildWeekEntries, cancelledEntries, entryTimes } from "./routine";
import type { SemesterData } from "./types";

/** What somebody looks at in the calendar. */
export type CalendarShown = {
  view: CalendarView;
  /** The day of the day view, or any day of the week or month. */
  date: string;
  weekStart: string;
  filters: CalendarFilters;
  /** The half whose classes show, or everyone's. */
  group: Half | null;
  /** The half of the student, for attendance and marks. */
  own: Half | null;
  today: string;
  /** In milliseconds. */
  now: number;
};

/**
 * Everything the calendar draws. The server makes it for whoever reads it, and
 * the browser for whoever edits it, with the changes that are not saved yet.
 */
export function calendarGrid(
  data: SemesterData,
  { view, date, weekStart, filters, group, own, today, now }: CalendarShown,
) {
  const weeks = overviewWeeks(data, view, date);
  const teaching = teachingWeekStarts(data);
  const starts = weeks.length ? weeks.map((w) => w.week) : [weekStart];
  const all = starts.flatMap((start) => {
    const entries = buildWeekEntries(start, data, teaching);
    return [...entries, ...cancelledEntries(start, data, entries, teaching)];
  });
  const place = {
    series: data.semester.seriesCode,
    level: data.semester.level,
  };
  const personal = own && data.semester.routinePublishedAt ? own : null;
  const time = new Date(now);
  const entries = all.filter(
    (e) =>
      matchesFilters(e, filters) &&
      groupsOverlap(group, e.labGroup) &&
      (view !== "day" || e.date === date),
  );
  const deadlines = submissionsOf(data, {
    group,
    now: time,
    own: personal,
  }).flatMap((submission) => {
    const { courseId, kind, dueDate, dueTime, labGroup } = submission;
    const course = data.courses.find((c) => c.id === courseId);
    /** The class it is due in, if the course has one at that time. */
    const on = entries
      .filter((e) => {
        const { start, end } = entryTimes(e);
        return (
          !e.cancelled &&
          e.courseId === courseId &&
          groupsOverlap(labGroup, e.labGroup) &&
          isDueDuring(
            { date: dueDate, time: dueTime },
            { date: e.date, start, end },
          )
        );
      })
      .map((e) => e.key);
    if (
      !course ||
      !starts.some((week) => week <= dueDate && dueDate <= addDays(week, 6)) ||
      (view === "day" && dueDate !== date) ||
      (filters.kind && filters.kind !== "due" && !on.length) ||
      (filters.course && course.id !== filters.course) ||
      (filters.teacher &&
        !course.teachers.some((t) => t.teacherName === filters.teacher))
    )
      return [];
    return {
      key: submission.key,
      code: course.code,
      kind: submissionKinds[kind],
      title: submission.title,
      details: submission.details,
      files: submission.files,
      date: dueDate,
      time: dueTime,
      group: labGroup,
      mark: submission.mark,
      on,
      href: submissionsHref(course) + "&" + new URLSearchParams(place),
    };
  });
  // Attendance is about the classes of their own half, whoever is shown.
  const classes = personal ? ownClasses(data, personal) : [];
  const active = data.semester.state === "active";
  const marks = new Map(
    data.results.map((result) => [result.classTestId, result]),
  );
  const grid = {
    weekStart,
    today,
    view,
    date,
    weeks,
    // Nobody misses a deadline because the weekend is hidden.
    weekends:
      filters.weekends ||
      deadlines.some(({ date }) => !isSchoolDay(dayNameForDate(date))),
    deadlines,
    courseInfo: Object.fromEntries(
      data.courses.map((c) => [
        c.id,
        {
          href: courseHref(c) + "&" + new URLSearchParams(place),
          credits: c.credits,
          semesterId: personal && active ? data.semester.id : undefined,
          sessions: courseSessions(data, c.id, classes, time),
          periods: data.weeklyMeetings
            .filter(
              (meeting) =>
                meeting.courseId === c.id &&
                (alternatingLab(c) ||
                  c.labSwitchAfterWeek ||
                  groupsOverlap(own ?? group, meeting.labGroup)),
            )
            .map(
              (meeting) =>
                meeting.day +
                " · P" +
                meeting.firstPeriod +
                (meeting.periodCount > 1
                  ? "–P" + (meeting.firstPeriod + meeting.periodCount - 1)
                  : ""),
            ),
          tests: data.classTests
            .filter(
              (test) => test.courseId === c.id && test.state !== "cancelled",
            )
            .map((test) => ({
              id: test.id,
              slot: test.slotNumber,
              teacher:
                c.teachers.length > 1
                  ? c.teachers.find((t) => t.id === test.teacherAssignmentId)
                      ?.teacherName
                  : undefined,
              date: test.confirmedDate,
              week: test.plannedWeek,
              topics: test.topics,
              topicNames: courseTopics(c)
                .filter(({ key }) => test.topicKeys?.includes(key))
                .map(({ text }) => text.replace(/\.$/, "")),
              slideCount: test.slideCount ?? null,
              result: marks.get(test.id) ?? null,
              canMark:
                !!personal &&
                active &&
                !!(test.published || data.semester.testsPublishedAt) &&
                test.state === "confirmed" &&
                !!test.confirmedDate &&
                test.confirmedDate <= today,
            })),
          photos: Object.fromEntries(
            c.teachers.map((t) => [t.teacherName, t.photo]),
          ),
          letters: Object.fromEntries(
            c.teachers.map((t) => [t.teacherName, t.shortName]),
          ),
        },
      ]),
    ),
    exams: data.finalExams.flatMap((exam) => {
      const course = data.courses.find((c) => c.id === exam.courseId);
      if (
        !course ||
        (filters.kind && filters.kind !== "final") ||
        (filters.course && course.id !== filters.course) ||
        (filters.teacher &&
          !course.teachers.some((t) => t.teacherName === filters.teacher))
      )
        return [];
      return [
        {
          id: exam.id,
          code: course.code,
          href: courseHref(course) + "&" + new URLSearchParams(place),
          date: exam.examDate,
          startTime: exam.startTime,
          endTime: exam.endTime,
          room: exam.room,
        },
      ];
    }),
    vacations: data.semester.vacations ?? [],
    entries,
  };
  return {
    grid,
    hasGroups: all.some(
      (e) => e.labGroup === "first" || e.labGroup === "second",
    ),
  };
}
