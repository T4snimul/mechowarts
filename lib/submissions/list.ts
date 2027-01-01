import {
  everyEntry,
  finishedBy,
  occurrenceId,
} from "@/lib/schedule/attendance";
import { timeToMinutes } from "@/lib/schedule/dates";
import { labLabels, groupsOverlap, type Half } from "@/lib/schedule/groups";
import { entryTimes } from "@/lib/schedule/routine";
import type {
  LabGroup,
  RoutineGridEntry,
  SavedSubmission,
  SemesterData,
  Submission,
} from "@/lib/schedule/types";

/** When a class is, and what the choice of a period calls it. */
export type ClassTime = {
  date: string;
  firstPeriod: number;
  periodCount: number;
  name: string;
};

/** Every class with its periods, so that a deadline can be in one of them. */
export const classTimes = (data: SemesterData): ClassTime[] =>
  everyEntry(data).map((entry) => ({
    date: entry.date,
    firstPeriod: entry.firstPeriod,
    periodCount: entry.periodCount,
    name:
      (entry.kind === "test" ? "CT: " : "") +
      entry.courseCode +
      (entry.labGroup ? ` (${labLabels[entry.labGroup]})` : ""),
  }));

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
export function labReports(
  data: SemesterData,
  overrides: Pick<
    SavedSubmission,
    "courseId" | "lab" | "labGroup" | "removed"
  >[] = data.submissions ?? [],
): LabReport[] {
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
    const saved = overrides.filter((row) => row.courseId === id && row.lab);
    const [first, second] = halves.map((half) => {
      const own = labs.filter(
        (entry) => entry.courseId === id && groupsOverlap(half, entry.labGroup),
      );
      let experiment = 0;
      return own.flatMap((about, index): LabReport[] => {
        if (about.labFinal) return [];
        const next = own.at(index + 1);
        if (!next) return [];
        const lab = occurrenceId(about);
        // Keep a removed report available for restoration without using a number.
        const number = experiment + 1;
        if (
          !saved.some(
            (row) =>
              row.removed &&
              row.lab === lab &&
              groupsOverlap(row.labGroup, half),
          )
        )
          experiment = number;
        return [
          {
            key: reportKey(lab, half),
            courseId: id,
            kind: "report",
            title: `Exp ${number} Report`,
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
      !saved.some(
        (row) =>
          row.lab === a.lab &&
          (row.labGroup === "first" || row.labGroup === "second"),
      ) &&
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

function byDeadline(a: Submission, b: Submission) {
  return (
    a.dueDate.localeCompare(b.dueDate) ||
    a.dueTime.localeCompare(b.dueTime) ||
    a.title.localeCompare(b.title)
  );
}

/** Defaults outside the regular list, for editors to manage in advance. */
export function reportOptions(data: SemesterData, courseId: string, now: Date) {
  const upcoming: Submission[] = [];
  const removed: (Submission & { id: string })[] = [];
  for (const { about, ...report } of labReports(data)) {
    if (report.courseId !== courseId) continue;
    const saved = data.submissions?.find((row) => isReportOf(row, report));
    if (saved?.removed) removed.push({ ...report, id: saved.id });
    else if (!saved && !finishedBy(about, now)) upcoming.push(report);
  }
  return {
    upcoming: upcoming.sort(byDeadline),
    removed: removed.sort(byDeadline),
  };
}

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
        row.lab && reports.find((report) => isReportOf(row, report));
      return {
        ...row,
        // A report keeps its key once it is saved.
        key: row.lab ? reportKey(row.lab, row.labGroup) : row.id,
        // Editing details or attaching a PDF can save a default title.
        ...(report &&
          row.kind === "report" &&
          /^Exp [1-9]\d* Report$/.test(row.title) && { title: report.title }),
        ...(report &&
          atNextLab && { dueDate: report.dueDate, dueTime: report.dueTime }),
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
    .map<Submission>((row) => {
      if (!marks || !groupsOverlap(marks, row.labGroup)) return row;
      const item = row.lab ?? row.id!;
      return {
        ...row,
        mark: {
          semesterId: data.semester.id,
          courseId: row.courseId,
          item,
          status: data.submitted?.includes(item)
            ? "submitted"
            : data.readyToSubmit?.includes(item)
              ? "ready"
              : "todo",
        },
      };
    })
    .sort(byDeadline);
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
