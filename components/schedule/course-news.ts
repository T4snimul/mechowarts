import type { RoutineGridEntry, SemesterData } from "@/lib/schedule/types";
import type { Submission } from "@/lib/schedule/types";
import {
  courseSessions,
  finishedBy,
  startedBy,
  type Session,
} from "@/lib/schedule/attendance";
import { calendarFinals, teachingWeekStarts } from "@/lib/schedule/calendar";
import {
  formatDayPhrase,
  formatTime12,
  periodStartTime,
  todayInDhaka,
  utcMilliseconds,
} from "@/lib/schedule/dates";

const capital = (text: string) => text[0].toUpperCase() + text.slice(1);

/** How much of a semester is learned, in words for a title. */
export function learnedTitle(done: number, total: number, level: string) {
  const part = done / total;
  if (part === 1) return `All of ${level} is learned`;
  const words =
    part >= 0.75
      ? "Most"
      : part > 0.5
        ? "More than half"
        : part === 0.5
          ? "Half"
          : part >= 0.45
            ? "Almost half"
            : part >= 0.25
              ? "More than a quarter"
              : "";
  return words ? `${words} of ${level} is learned` : `You have begun ${level}`;
}

/** The week and the first final, for the title block. */
export function semesterFacts(data: SemesterData, today: string) {
  const week = teachingWeekStarts(data).filter((start) => start <= today);
  const [final] = calendarFinals(data, false)
    .map(({ examDate }) => examDate)
    .sort();
  return [
    ...(week.length
      ? [
          {
            label: "Week",
            value: `${week.length} of ${data.semester.targetTeachingWeeks}`,
          },
        ]
      : []),
    ...(final
      ? [
          {
            label: "Finals",
            value: new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "long",
              timeZone: "UTC",
            }).format(new Date(final + "T00:00:00Z")),
          },
        ]
      : []),
  ];
}

/** The class that is on, or else the next one. */
export const nextClass = (classes: RoutineGridEntry[], now: Date) =>
  classes
    .filter((entry) => !finishedBy(entry, now))
    .sort(
      (a, b) => a.date.localeCompare(b.date) || a.firstPeriod - b.firstPeriod,
    )
    .at(0);

/** "Today, 10:50 AM" */
export function classTime(entry: RoutineGridEntry, now: Date) {
  const day = formatDayPhrase(todayInDhaka(now), entry.date);
  return startedBy(entry, now)
    ? "Now"
    : `${capital(day.replace(/^on /, ""))}, ${formatTime12(periodStartTime(entry.firstPeriod))}`;
}

/** The news of the sessionals: when and where the next lab is. */
export function labTitle(entry: RoutineGridEntry, now: Date) {
  const room = entry.room ? " in " + entry.room : "";
  if (startedBy(entry, now)) return `Your lab is on now${room}`;
  const day = formatDayPhrase(todayInDhaka(now), entry.date);
  return `Next lab ${day === "today" ? "" : day + " "}at ${formatTime12(periodStartTime(entry.firstPeriod))}${room}`;
}

export type LabMark = "attended" | "missed" | "next" | "later";

/** What became of each lab, or that it is still to come. */
export function labMarks(
  data: SemesterData,
  courseId: string,
  classes: RoutineGridEntry[],
  now: Date,
): LabMark[] {
  const labs = courseSessions(
    data,
    courseId,
    classes.filter((entry) => !entry.labFinal),
    now,
  ).sort((a, b) => a.date.localeCompare(b.date));
  const first = labs.find((lab) => !lab.finished);
  const mark = (lab: Session): LabMark =>
    !lab.finished
      ? lab === first
        ? "next"
        : "later"
      : lab.present === false
        ? "missed"
        : "attended";
  return labs.map(mark);
}

/** The report to hand in next, or how many are late. */
export function reportNews(list: Submission[], now: Date) {
  const open = list.filter(({ mark }) => mark && mark.status !== "submitted");
  const ahead = open.filter(
    ({ dueDate, dueTime }) => utcMilliseconds(dueDate, dueTime) > now.getTime(),
  );
  const late = open.length - ahead.length;
  const [next] = ahead;
  const today = todayInDhaka(now);
  return {
    ahead: ahead.length,
    late,
    next: next && {
      text: `${next.title} is due ${formatDayPhrase(today, next.dueDate)}`,
      close: next.dueDate === today,
    },
  };
}
