import { Check } from "lucide-react";
import Block from "@/components/shared/block";
import CoursePart, { hueOf } from "@/components/shared/course-part";
import StayLink from "@/components/shared/stay-link";
import {
  daysBetween,
  formatShortDate,
  weekStartFor,
} from "@/lib/schedule/dates";
import { classTestPlacement, classTestWeeks } from "@/lib/schedule/exam-table";
import type { ClassTestView, SemesterData } from "@/lib/schedule/types";
import { cn } from "@/lib/utils";

type Mark = { test: ClassTestView; state: "done" | "dated" | "planned" };
const words = { done: "done", dated: "has a date", planned: "only planned" };

/** What comes besides the classes: the class tests by week, then the exams. */
export default function SemesterAhead({
  data,
  today,
  over,
  hrefOf,
}: {
  data: SemesterData;
  today: string;
  /** The tests that took place, by id. */
  over: Set<string>;
  /** The address of another board. */
  hrefOf: (board: "test" | "final") => string;
}) {
  const weeks = classTestWeeks(data);
  const theories = data.courses.filter(({ type }) => type === "theory");
  const byId = new Map(theories.map((course) => [course.id, course]));
  const marks = new Map<string, Mark[]>();
  for (const test of data.classTests) {
    if (test.state === "cancelled" || !byId.has(test.courseId)) continue;
    const week =
      classTestPlacement(test, weeks)?.week ??
      weeks.find(({ number }) => number && number === test.plannedWeek)?.week;
    if (!week) continue;
    const key = test.courseId + week;
    marks.set(key, [
      ...(marks.get(key) ?? []),
      {
        test,
        state: !test.confirmedDate
          ? "planned"
          : over.has(test.id)
            ? "done"
            : "dated",
      },
    ]);
  }
  const exams = data.finalExams
    .filter(({ courseId }) => byId.has(courseId))
    .sort((a, b) => a.examDate.localeCompare(b.examDate));
  const coming = exams.filter(({ examDate }) => examDate >= today);
  const shown = (coming.length ? coming : exams).slice(0, 5);
  const days = coming.length ? daysBetween(today, coming[0].examDate) : 0;
  const thisWeek = weekStartFor(today);
  const columns = {
    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
  };
  const row =
    "grid gap-x-3 gap-y-1 @2xl:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] @2xl:items-center";
  return (
    <div className="rail">
      <Block
        title="Class tests this semester"
        className="@container"
        aside={
          <StayLink className="section-link" href={hrefOf("test")}>
            Open class tests
          </StayLink>
        }
      >
        {marks.size === 0 ? (
          <p className="text-muted-foreground text-base">
            No class test is planned yet.
          </p>
        ) : (
          <>
            <div aria-hidden className={cn(row, "text-sm tabular-nums")}>
              <span className="text-muted-foreground">Week</span>
              <span className="grid" style={columns}>
                {weeks.map(({ week, number }) => (
                  <span
                    key={week}
                    className={cn(
                      "rounded-sm py-0.5 text-center",
                      week === thisWeek
                        ? "bg-ink text-sheet font-semibold"
                        : "text-muted-foreground",
                    )}
                  >
                    {number ?? "–"}
                  </span>
                ))}
              </span>
            </div>
            <ul className="mt-2 grid gap-2.5 @2xl:gap-1.5">
              {theories.map((course) => {
                const all = weeks.flatMap(({ week, number }) =>
                  (marks.get(course.id + week) ?? []).map((mark) => ({
                    ...mark,
                    number,
                  })),
                );
                return (
                  <li key={course.id} className={row}>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <CoursePart code={course.code} size="sm" />
                      <span className="truncate text-sm font-semibold">
                        {course.title}
                      </span>
                    </span>
                    <span className="sr-only">
                      {all.length
                        ? all
                            .map(
                              ({ test, state, number }) =>
                                `CT ${test.slotNumber} in ${number ? "week " + number : "another week"}, ${words[state]}`,
                            )
                            .join(". ")
                        : "No class test yet"}
                    </span>
                    <span
                      aria-hidden
                      {...hueOf(course.code)}
                      className="grid h-8"
                      style={columns}
                    >
                      {weeks.map(({ week }) => {
                        const here = marks.get(course.id + week) ?? [];
                        return (
                          <span
                            key={week}
                            className="border-line flex items-center justify-center gap-0.5 border-l first:border-l-0"
                          >
                            {here.map(({ test, state }) => (
                              <span
                                key={test.id}
                                title={`CT ${test.slotNumber}, ${test.confirmedDate ? formatShortDate(test.confirmedDate) : "no date yet"}`}
                                className={cn(
                                  "grid size-4 place-items-center rounded-xs",
                                  here.length === 1 && "@2xl:size-5",
                                  state === "done"
                                    ? "bg-earned text-sheet"
                                    : state === "dated"
                                      ? "bg-hue"
                                      : "border-hue border border-dashed",
                                )}
                              >
                                {state === "done" && (
                                  <Check className="size-3" />
                                )}
                              </span>
                            ))}
                          </span>
                        );
                      })}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="text-muted-foreground mt-3 text-sm">
              Brass is done, solid has a date, dashed is only planned.
            </p>
          </>
        )}
      </Block>
      <Block
        title="Semester exams"
        aside={
          <StayLink className="section-link" href={hrefOf("final")}>
            Open exams
          </StayLink>
        }
      >
        {!shown.length ? (
          <p className="text-muted-foreground text-base">
            No semester exam has a date yet.
          </p>
        ) : (
          <>
            <p className="flex items-baseline gap-2 text-base">
              {coming.length === 0 ? (
                "All of them are over."
              ) : days === 0 ? (
                "The next one is today."
              ) : (
                <>
                  <strong className="text-title tabular-nums">{days}</strong>
                  {days === 1 ? "day" : "days"} until the{" "}
                  {coming.length === exams.length ? "first" : "next"}
                </>
              )}
            </p>
            <ul className="divide-line border-line mt-2 divide-y border-t">
              {shown.map((exam) => {
                const course = byId.get(exam.courseId)!;
                return (
                  <li key={exam.id} className="flex items-center gap-3 py-2">
                    <CoursePart code={course.code} size="sm" />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                      {course.title}
                    </span>
                    <span className="text-sm whitespace-nowrap tabular-nums">
                      {formatShortDate(exam.examDate)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Block>
    </div>
  );
}
