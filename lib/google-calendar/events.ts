import { createHash } from "node:crypto";
import {
  addDays,
  DHAKA_TIME_ZONE,
  minutesToTime,
  normalizeTime,
  timeToMinutes,
} from "@/lib/schedule/dates";
import type { Half } from "@/lib/schedule/groups";
import { assessments, type Assessment } from "@/lib/schedule/overview";
import type { SemesterData } from "@/lib/schedule/types";
import { siteUrl } from "@/lib/site";

type Moment = { date: string } | { dateTime: string; timeZone: string };

/** An event as Google takes it. */
export type CalendarEvent = {
  status: "confirmed";
  summary: string;
  description: string;
  location: string;
  start: Moment;
  end: Moment;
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
};

function times({ date, time, end, kind }: Assessment) {
  // Nobody has set the time of this test yet.
  if (kind === "Class test" && !end)
    return { start: { date }, end: { date: addDays(date, 1) } };
  const at = (clock: string) => ({
    dateTime: `${date}T${normalizeTime(clock)}:00+06:00`,
    timeZone: DHAKA_TIME_ZONE,
  });
  // Only the start of the viva is known.
  return {
    start: at(time),
    end: at(end || minutesToTime(timeToMinutes(time) + 60)),
  };
}

function eventOf(item: Assessment, semester: string): CalendarEvent {
  const { kind } = item;
  const viva = kind === "Viva";
  const content = {
    status: "confirmed" as const,
    summary: viva ? "Viva" : `${item.code} ${kind.toLowerCase()}`,
    description: [
      viva ? "Of all labs. Only the time it starts is known." : item.title,
      item.teachers.map((t) => t.teacherName).join(", "),
      item.topics && "Topics: " + item.topics,
      "Open in Mechowarts: " +
        new URL(EXAMS + (boards[kind] ?? "lab-finals"), siteUrl).href,
    ]
      .filter((line): line is string => !!line)
      // Google reads it as HTML, and would drop what looks like a tag.
      .map((line) => line.replaceAll("<", "&lt;"))
      .join("\n"),
    location: item.room,
    ...times(item),
  };
  return {
    ...content,
    extendedProperties: {
      private: { semester, hash: sha(JSON.stringify(content)) },
    },
  };
}

/** Every event that belongs in the calendar of one half, by its id. */
export function calendarEvents(data: SemesterData, group: Half) {
  const { id } = data.semester;
  return new Map(
    assessments(data, group).map((item) => [
      eventId(id, item.id),
      eventOf(item, id),
    ]),
  );
}
