import { createHash } from "node:crypto";
import {
  addDays,
  DHAKA_TIME_ZONE,
  formatTime12,
  minutesToTime,
  normalizeTime,
  timeToMinutes,
} from "@/lib/schedule/dates";
import type { Half } from "@/lib/schedule/groups";
import { dayHref } from "@/lib/notifications/schedule-news";
import {
  assessments,
  classesOf,
  type Assessment,
} from "@/lib/schedule/overview";
import { shortName } from "@/lib/schedule/teachers";
import type { SemesterData, Vacation } from "@/lib/schedule/types";
import { siteUrl } from "@/lib/site";
import { isDueDuring } from "@/lib/submissions/list";

type Moment = { date: string } | { dateTime: string; timeZone: string };

/** An event as Google takes it. */
export type CalendarEvent = {
  status: "confirmed";
  summary: string;
  description: string;
  location: string;
  start: Moment;
  end: Moment;
  /** A vacation or a deadline does not make anybody busy. */
  transparency?: "transparent";
  /** Only the app sees these. The hash tells if an event has changed. */
  extendedProperties: { private: { semester: string; hash: string } };
};

const sha = (text: string) => createHash("sha256").update(text).digest("hex");

/** The same item always has the same id, so it is never there twice. */
export const eventId = (semesterId: string, key: string) =>
  sha(semesterId + ":" + key).slice(0, 40);

const EXAMS = "/dashboard/schedule/exam-schedule?board=";
const boards: Record<string, string> = {
  "Class test": "test",
  "Semester exam": "final",
  "Lab final": "lab-finals",
  Viva: "lab-finals",
};
const linkTo = ({ kind, date, href }: Assessment) =>
  href ?? (boards[kind] ? EXAMS + boards[kind] : dayHref(date));

/** A deadline is the end of a short event, so a reminder comes before it. */
const DUE_MINUTES = 30;

function times({ date, time, end, kind, due }: Assessment) {
  // Nobody has set the time of this test yet.
  if (kind === "Class test" && !end)
    return { start: { date }, end: { date: addDays(date, 1) } };
  const at = (clock: string) => ({
    dateTime: `${date}T${normalizeTime(clock)}:00+06:00`,
    timeZone: DHAKA_TIME_ZONE,
  });
  if (due)
    return {
      start: at(minutesToTime(timeToMinutes(time) - DUE_MINUTES)),
      end: at(time),
    };
  // Only the start of the viva is known.
  return {
    start: at(time),
    end: at(end || minutesToTime(timeToMinutes(time) + 60)),
  };
}

/** Google reads it as HTML, and would drop what looks like a tag. */
const describe = (lines: (string | null | undefined)[], href: string) =>
  [...lines, "Open in Mechowarts: " + new URL(href, siteUrl).href]
    .filter((line): line is string => !!line)
    .map((line) => line.replaceAll("<", "&lt;"))
    .join("\n");

/** What stands before the course. A class has nothing. */
const labels: Record<string, string> = {
  Lab: "Lab: ",
  "Class test": "CT: ",
  "Semester exam": "Final: ",
  "Lab final": "Lab final: ",
};

/**
 * Short, because a phone shows only the start: "CT: EEE 2287 MZH". What is due
 * in a class comes after it: "EEE 2287 MZH + Assignment".
 */
function nameOf(
  { kind, code, title, teachers, due }: Assessment,
  work: Assessment[],
) {
  if (kind === "Viva") return kind;
  if (due) return `Due: ${code} ${title}`;
  const who = kind === "Class" || kind === "Class test" ? teachers : [];
  return [
    (labels[kind] ?? "") +
      [code, who.map(shortName).join(", ")].join(" ").trim(),
    ...new Set(work.map((item) => item.due)),
  ].join(" + ");
}

type Content = Omit<CalendarEvent, "extendedProperties">;

function contentOf(item: Assessment, work: Assessment[]): Content {
  const { kind, changed, due } = item;
  const viva = kind === "Viva";
  return {
    status: "confirmed",
    summary: nameOf(item, work),
    description: describe(
      [
        viva
          ? "Of all labs. Only the time it starts is known."
          : due
            ? `${kind} at ${formatTime12(item.time)}.`
            : item.title,
        changed && changed[0].toUpperCase() + changed.slice(1),
        item.teachers.map((t) => t.teacherName).join(", "),
        item.topics && "Topics: " + item.topics,
        ...work.map(
          ({ title, time }) => `To submit by ${formatTime12(time)}: ${title}`,
        ),
      ],
      linkTo(item),
    ),
    location: item.room,
    ...times(item),
    ...(due && { transparency: "transparent" as const }),
  };
}

const vacationContent = ({ name, start, end }: Vacation): Content => ({
  status: "confirmed",
  summary: name,
  description: describe(["No classes"], dayHref(start)),
  location: "",
  start: { date: start },
  // Google does not count the last day itself.
  end: { date: addDays(end, 1) },
  transparency: "transparent",
});

function eventOf(content: Content, semester: string): CalendarEvent {
  return {
    ...content,
    extendedProperties: {
      private: { semester, hash: sha(JSON.stringify(content)) },
    },
  };
}

/** Every event that belongs in the calendar of one half, by its id. */
export function calendarEvents(data: SemesterData, group: Half) {
  const { id, vacations, routinePublishedAt } = data.semester;
  // Tests and exams first, so they are there when a sync stops halfway. A lab
  // final is among the classes too, with the same key.
  const items = new Map<string, Content>();
  const list = [...assessments(data, group), ...classesOf(data, group)];
  const work = list.filter(({ due }) => due);
  /** What is due in a class of the same course is part of that class. */
  const holds = (item: Assessment, due: Assessment) =>
    !item.due &&
    item.code === due.code &&
    isDueDuring(due, { date: item.date, start: item.time, end: item.end });
  for (const item of list)
    if (
      !items.has(item.id) &&
      !(item.due && list.some((other) => holds(other, item)))
    )
      items.set(
        item.id,
        contentOf(
          item,
          work.filter((due) => holds(item, due)),
        ),
      );
  if (routinePublishedAt)
    for (const vacation of vacations ?? [])
      items.set("vacation:" + vacation.start, vacationContent(vacation));
  return new Map(
    [...items].map(([key, content]) => [
      eventId(id, key),
      eventOf(content, id),
    ]),
  );
}
