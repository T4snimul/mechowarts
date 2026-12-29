import {
  everyEntry,
  finishedBy,
  occurrenceId,
} from "@/lib/schedule/attendance";
import { timeToMinutes } from "@/lib/schedule/dates";
import { groupsOverlap, type Half } from "@/lib/schedule/groups";
import { entryTimes } from "@/lib/schedule/routine";
import type {
  LabGroup,
  RoutineGridEntry,
  SavedSubmission,
  SemesterData,
  Submission,
} from "@/lib/schedule/types";

const halves: Half[] = ["first", "second"];

const reportKey = (lab: string, half?: LabGroup | null) =>
  lab + (half ? "/" + half : "");

type LabReport = Submission & {
  lab: string;
  /** The lab itself. Its report is there once it is over. */
  about: RoutineGridEntry;
};

/**
 * The report of every lab, which is due when the next one of the same half
 * starts. They follow the timetable: a cancelled lab has none, and a moved one
 * takes the deadline with it. A lab final needs no report, and the last lab has
 * no next one to hand it in.
 */
export function labReports(data: SemesterData): LabReport[] {
  const { state, routinePublishedAt, testsPublishedAt } = data.semester;
  const courses = data.courses.filter(({ type }) => type === "lab");
  if (state !== "active" || !routinePublishedAt || !courses.length) return [];
  const labs = everyEntry({
    ...data,
    classTests: data.classTests.filter(
      (test) => testsPublishedAt || test.published,
    ),
  })
    .filter(({ kind }) => kind === "lab")
    .sort(
      (a, b) => a.date.localeCompare(b.date) || a.firstPeriod - b.firstPeriod,
    );
  return courses.flatMap(({ id }) => {
    const [first, second] = halves.map((half) => {
      const own = labs.filter(
        (entry) => entry.courseId === id && groupsOverlap(half, entry.labGroup),
      );
      let experiment = 0;
      return own.flatMap((about, index): LabReport[] => {
        if (about.labFinal) return [];
        experiment++;
        const next = own.at(index + 1);
        if (!next) return [];
        const lab = occurrenceId(about);
        return [
          {
            key: reportKey(lab, half),
            courseId: id,
            kind: "report",
            title: `Exp ${experiment} Report`,
            details: null,
            files: [],
            dueDate: next.date,
            dueTime: entryTimes(next).start,
            lab,
            labGroup: half,
            version: 0,
            about,
          },
        ];
      });
    });
    // Both halves together have one report, not one each.
    const same = (a: LabReport, b: LabReport) =>
      a.lab === b.lab &&
      a.title === b.title &&
      a.dueDate === b.dueDate &&
      a.dueTime === b.dueTime;
    return [
      ...first.map((report) =>
        second.some((other) => same(report, other))
          ? { ...report, key: reportKey(report.lab), labGroup: null }
          : report,
      ),
      ...second.filter((report) => !first.some((other) => same(report, other))),
    ];
  });
}

/** Whether somebody saved this report, changed or deleted. */
export const isReportOf = (
  saved: Pick<SavedSubmission, "courseId" | "lab" | "labGroup">,
  report: Pick<LabReport, "courseId" | "lab" | "labGroup">,
) =>
  saved.lab === report.lab &&
  saved.courseId === report.courseId &&
  groupsOverlap(saved.labGroup, report.labGroup);

/** Everything to hand in, the first deadline on top. */
export function submissionsOf(
  data: SemesterData,
  {
    group,
    now,
    own,
  }: {
    /** Whose work it is. Nothing means both halves. */
    group: Half | null;
    /** Only reports of labs that are over by then. Without it, of all labs. */
    now?: Date;
    /** The half of the student who reads it, for their own marks. */
    own?: Half | null;
  },
): Submission[] {
  const saved = data.submissions ?? [];
  const reports = labReports(data);
  const list: Submission[] = [
    ...saved.flatMap(({ atNextLab, removed, ...row }) => {
      if (removed) return [];
      const report =
        atNextLab && reports.find((report) => isReportOf(row, report));
      return {
        ...row,
        // A report keeps its key once it is saved.
        key: row.lab ? reportKey(row.lab, row.labGroup) : row.id,
        ...(report && { dueDate: report.dueDate, dueTime: report.dueTime }),
      };
    }),
    ...reports.flatMap(({ about, ...report }) =>
      (now && !finishedBy(about, now)) ||
      saved.some((row) => isReportOf(row, report))
        ? []
        : report,
    ),
  ];
  const marks = own && data.semester.state === "active" ? own : null;
  return list
    .filter(({ labGroup }) => groupsOverlap(group, labGroup))
    .map((row) => {
      if (!marks || !groupsOverlap(marks, row.labGroup)) return row;
      const item = row.lab ?? row.id!;
      return {
        ...row,
        mark: {
          semesterId: data.semester.id,
          courseId: row.courseId,
          item,
          submitted: !!data.submitted?.includes(item),
        },
      };
    })
    .sort(
      (a, b) =>
        a.dueDate.localeCompare(b.dueDate) ||
        a.dueTime.localeCompare(b.dueTime) ||
        a.title.localeCompare(b.title),
    );
}

/** Whether a deadline is during a class, so that class shows it. */
export function isDueDuring(
  due: { date: string; time: string },
  it: { date: string; start: string; end: string },
) {
  if (due.date !== it.date || !it.end) return false;
  const at = timeToMinutes(due.time);
  return timeToMinutes(it.start) <= at && at < timeToMinutes(it.end);
}
