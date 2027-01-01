import Link from "next/link";
import { ChevronDown } from "lucide-react";
import Block from "@/components/shared/block";
import PageHeader from "@/components/shared/page-header";
import { getScheduleDb } from "@/db";
import { loadDegree, savedResults } from "@/lib/results/data";
import { results, showGpa } from "@/lib/results/grades";
import { getScheduleAccess } from "@/lib/schedule/access";
import { counted } from "@/lib/schedule/names";
import { levels } from "@/lib/schedule/topics";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import CgpaLine from "./cgpa-line";
import ResultSheet from "./result-sheet";

export const metadata = { title: "All semesters" };

export default async function SemestersPage() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access) return null;
  const [{ courses, finished, current }, saved] = await Promise.all([
    loadDegree(access),
    savedResults(getScheduleDb(), access.studentId.slice(8)),
  ]);
  const grades = new Map(saved.map((row) => [row.level, row.grades]));
  const rows = results(courses, grades);
  const cgpa = rows.at(-1)?.cgpa;
  const missing = finished.filter((level) => !grades.has(level)).length;
  const earned = rows.reduce((sum, { level }) => sum + creditsOf(of(level)), 0);
  const best = rows.reduce<(typeof rows)[number] | undefined>(
    (top, row) => (top && top.gpa >= row.gpa ? top : row),
    undefined,
  );
  const later = levels.filter(
    (level) =>
      !finished.includes(level) &&
      (!current || levels.indexOf(level) > levels.indexOf(current)),
  );
  const shown = levels.filter((level) => !later.includes(level));
  return (
    <div className="stack page-width">
      <PageHeader
        title={
          cgpa === undefined
            ? "Eight semesters"
            : `Your CGPA is ${showGpa(cgpa)}`
        }
        detail={
          cgpa === undefined
            ? "Add the results of the ones you finished to see your CGPA. Only you can see them."
            : (missing
                ? `${missing} finished ${missing === 1 ? "semester has" : "semesters have"} no results yet. `
                : "") + "Only you can see your results."
        }
        facts={
          best && [
            {
              label: "Credits",
              value: `${earned} of ${levels.reduce((sum, level) => sum + creditsOf(of(level)), 0)}`,
            },
            { label: "Best", value: `${showGpa(best.gpa)} in ${best.level}` },
          ]
        }
      />
      {rows.length > 1 && (
        <Block title="How it went">
          <CgpaLine rows={rows} current={current} />
        </Block>
      )}
      <Block aria-label="Semesters">
        <div
          aria-hidden
          className={cn(
            columns,
            "border-ink text-muted-foreground hidden border-b pb-3 text-sm sm:grid",
          )}
        >
          {["Semester", "Courses", "Credits", "GPA", "CGPA"].map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <ul className="divide-line divide-y">{shown.map(semester)}</ul>
        {later.length > 0 && (
          <details className="group/later border-line border-t">
            <summary className="text-muted-foreground hover:text-ink flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-base sm:px-3 [&::-webkit-details-marker]:hidden">
              <span className="tabular-nums">
                {later.length > 1
                  ? `${later[0]} to ${later.at(-1)}, `
                  : later[0] + ", "}
                {summary(later.flatMap((level) => taken(of(level))))}
              </span>
              <ChevronDown
                aria-hidden
                className="size-5 shrink-0 transition-transform group-open/later:rotate-180"
              />
            </summary>
            <ul className="divide-line border-line divide-y border-t">
              {later.map(semester)}
            </ul>
          </details>
        )}
      </Block>
    </div>
  );

  function of(level: string) {
    return courses.filter((course) => course.level === level);
  }

  function semester(level: string) {
    const list = of(level);
    const row = rows.find((result) => result.level === level);
    const over = finished.includes(level);
    const now = level === current && !over;
    return (
      <li
        key={level}
        data-guide="semester-row"
        className={cn(
          columns,
          "grid items-center gap-y-3 py-3 text-base tabular-nums max-sm:grid-cols-[minmax(0,1fr)_auto]",
          now && "bg-selected max-sm:-mx-4 max-sm:px-4",
        )}
      >
        <Link
          href={"/dashboard/theories?level=" + level}
          className="group flex min-h-10 min-w-0 flex-col justify-center"
        >
          <span className="text-ink font-semibold group-hover:underline group-hover:underline-offset-4">
            <span className="sm:sr-only">Semester </span>
            {level}
          </span>
          <span className="text-muted-foreground block text-sm sm:hidden">
            {summary(taken(list))}
          </span>
        </Link>
        <span className="max-sm:hidden">{taken(list).length || ""}</span>
        <span className="max-sm:hidden">{creditsOf(list) || ""}</span>
        {row ? (
          <dl className="col-span-2 row-start-2 flex gap-x-8 sm:contents">
            {figure("GPA", row.gpa)}
            {figure("CGPA", row.cgpa)}
          </dl>
        ) : (
          <span className="text-muted-foreground col-span-2 max-sm:row-start-2 max-sm:text-sm max-sm:empty:hidden">
            {over ? "No results yet" : null}
          </span>
        )}
        {over ? (
          <ResultSheet level={level} courses={list} saved={grades.get(level)} />
        ) : (
          <span
            className={cn(
              "justify-self-end max-sm:col-start-2 max-sm:row-start-1",
              now ? "text-ink font-semibold" : "text-muted-foreground text-sm",
            )}
          >
            {now ? "Now" : "Later"}
          </span>
        )}
      </li>
    );
  }
}

const columns =
  "sm:grid-cols-[minmax(5rem,1.2fr)_1fr_1fr_1fr_1fr_8.5rem] sm:gap-x-4 sm:px-3";

type Courses = { credits: number; elective: boolean }[];

/** What a student studies. Only one of the optional courses is taken. */
function taken(courses: Courses) {
  const optional = courses.find((course) => course.elective);
  return [
    ...courses.filter((course) => !course.elective),
    ...(optional ? [optional] : []),
  ];
}
const sum = (courses: Courses) =>
  courses.reduce((sum, course) => sum + course.credits, 0);
const creditsOf = (courses: Courses) => sum(taken(courses));

function summary(courses: Courses) {
  if (!courses.length) return "No courses yet";
  return `${counted(courses.length, "course")} · ${counted(sum(courses), "credit")}`;
}

function figure(label: string, value: number) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="text-muted-foreground text-sm sm:sr-only">{label}</dt>
      <dd className="text-ink font-semibold">{showGpa(value)}</dd>
    </div>
  );
}
