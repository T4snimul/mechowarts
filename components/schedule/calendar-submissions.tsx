import { occurrenceId } from "@/lib/schedule/attendance";
import { teachingWeekStarts } from "@/lib/schedule/calendar";
import type { CalendarShown } from "@/lib/schedule/calendar-grid";
import { groupsOverlap } from "@/lib/schedule/groups";
import { entryTimes } from "@/lib/schedule/routine";
import type {
  RoutineGridEntry,
  SemesterData,
  Submission,
} from "@/lib/schedule/types";
import {
  classTimes,
  isDueDuring,
  reportOptions,
  submissionsOf,
} from "@/lib/submissions/list";
import CourseSubmissions from "./course-submissions";

/** A class can collect a previous report and set the next one. */
export default function CalendarSubmissions({
  data,
  shown,
  target,
}: {
  data: SemesterData;
  shown: Pick<CalendarShown, "group" | "own" | "now">;
  target: RoutineGridEntry | string;
}) {
  const { semester } = data;
  const now = new Date(shown.now);
  const visible = submissionsOf(data, {
    group: shown.group,
    own: semester.routinePublishedAt ? shown.own : null,
    now,
  });
  const entry = typeof target === "string" ? undefined : target;
  const deadline = !entry
    ? visible.find(({ key }) => key === target)
    : undefined;
  const courseId = entry?.courseId ?? deadline?.courseId;
  const course = data.courses.find(({ id }) => id === courseId);
  if (!course || (!entry && !deadline)) return null;

  const slot = entry && { date: entry.date, ...entryTimes(entry) };
  const belongs = (item: Submission) =>
    !!entry &&
    !!slot &&
    item.courseId === course.id &&
    groupsOverlap(item.labGroup, shown.group) &&
    groupsOverlap(item.labGroup, entry.labGroup) &&
    (item.lab === occurrenceId(entry) ||
      isDueDuring({ date: item.dueDate, time: item.dueTime }, slot));
  const options = entry?.kind === "lab" && reportOptions(data, course.id, now);
  return (
    <CourseSubmissions
      type={course.type}
      now={shown.now}
      editor={{
        semesterId: semester.id,
        seriesCode: semester.seriesCode,
        courseId: course.id,
      }}
      defaultDeadline={
        slot
          ? { date: slot.date, time: slot.start }
          : { date: deadline!.dueDate, time: deadline!.dueTime }
      }
      weeks={teachingWeekStarts(data)}
      classes={classTimes(data)}
      submissions={deadline ? [deadline] : visible.filter(belongs)}
      reports={
        options
          ? {
              upcoming: options.upcoming.filter(belongs),
              removed: options.removed.filter(belongs),
            }
          : undefined
      }
    />
  );
}
