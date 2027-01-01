import type { ReactNode } from "react";
import { ArrowRight, FileText, Play } from "lucide-react";
import Link from "next/link";
import CoursePart, { CourseTag, hueOf } from "@/components/shared/course-part";
import FoldSection from "@/components/shared/fold";
import { counted } from "@/lib/schedule/names";
import ProgressTrack from "@/components/shared/progress-track";
import Tag from "@/components/shared/tag";
import { Button } from "@/components/ui/button";
import type { ShownTeacher } from "@/lib/schedule/teachers";
import { cn } from "@/lib/utils";
import type { LabMark } from "./course-news";
import TeacherNames from "./teacher-names";

/** A track with more parts than this has no room for them on a phone. */
const MOST_PARTS = 30;

export type CourseLine = {
  code: string;
  title: string;
  href: string;
  /** The code, the credits and the number of lessons. */
  facts: string;
  teachers: ShownTeacher[];
  /** How far it is, when there is something to count. */
  count?: { done: number; total: number; text: string };
  /** What to say when there is not. */
  note?: string;
  /** When its next class or lab is. */
  when?: string;
  /** The tools of whoever runs the course. */
  tools?: ReactNode;
};
export type TheoryLine = CourseLine & {
  /** The lesson to go on with. */
  lesson?: { title: string; href: string };
};
export type LabLine = CourseLine & {
  marks?: LabMark[];
  /** The report that is due, or those that are late. */
  report?: { text: string; tone: "plain" | "test" | "danger" };
};

/** All of a card opens the course, except for what lies above this link. */
function CourseLink({ title, href }: Pick<CourseLine, "title" | "href">) {
  return (
    <Link
      href={href}
      data-guide="course"
      className="group-hover/course:underline group-hover/course:underline-offset-4 after:absolute after:inset-0 after:rounded-xl"
    >
      {title}
    </Link>
  );
}

const Tools = ({ children }: { children?: ReactNode }) =>
  children && <div className="relative z-10 ml-auto shrink-0">{children}</div>;

/** The theories as cards, with the one to work on first in the large one. */
export function TheoryCards({
  lead,
  courses,
}: {
  lead?: {
    course: TheoryLine;
    /** When its class test is. */
    test?: string;
    /** How many topics of the test are ready. */
    ready?: string;
    button: { label: string; href: string };
  };
  courses: TheoryLine[];
}) {
  return (
    <FoldSection
      unframed
      name="courses-theory"
      title="Theory"
      note={counted(courses.length + (lead ? 1 : 0), "course")}
      className="stack @container pt-4"
    >
      {lead && <Lead {...lead} />}
      <ul className="grid gap-[1.125rem] empty:hidden @2xl:grid-cols-2">
        {courses.map((course) => (
          <li
            key={course.code}
            className="sheet group/course hover:border-dash relative flex min-w-0 flex-col gap-4"
          >
            <div className="flex items-start gap-4">
              <CoursePart code={course.code} size="lg" />
              <div className="min-w-0 flex-1">
                <h3 className="text-section leading-snug wrap-anywhere">
                  <CourseLink {...course} />
                </h3>
                <p className="text-muted-foreground mt-0.5 text-sm tabular-nums">
                  {course.facts}
                </p>
                <TeacherNames
                  teachers={course.teachers}
                  empty=""
                  className="text-muted-foreground mt-1.5 text-sm"
                />
              </div>
              <Tools>{course.tools}</Tools>
            </div>
            <div className="mt-auto grid gap-2">
              {course.count && <ProgressTrack plain {...course.count} />}
              <div className="flex min-h-7 flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm tabular-nums">
                <span className={cn(!course.count && "text-muted-foreground")}>
                  {course.count?.text ?? course.note}
                </span>
                {course.when && <Tag>{course.when}</Tag>}
              </div>
            </div>
            {course.lesson && (
              <Link
                href={course.lesson.href}
                className="group/next border-line relative z-10 -mb-2 flex min-h-12 items-center gap-3 border-t pt-2"
              >
                <span className="border-action text-action grid size-7 shrink-0 place-items-center rounded-full border-[1.5px]">
                  <Play aria-hidden className="size-3.5" />
                </span>
                <span className="text-muted-foreground min-w-0 flex-1 text-sm wrap-anywhere">
                  <span className="text-action text-base font-semibold group-hover/next:underline">
                    {course.lesson.title}
                  </span>{" "}
                  next lesson
                </span>
                <ArrowRight
                  aria-hidden
                  className="text-action size-4 shrink-0"
                />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </FoldSection>
  );
}

function Lead({
  course,
  test,
  ready,
  button,
}: NonNullable<Parameters<typeof TheoryCards>[0]["lead"]>) {
  const { code, count } = course;
  return (
    <section
      {...hueOf(code)}
      className="sheet group/course hover:border-dash relative grid overflow-hidden p-0 @2xl:grid-cols-[12.5rem_minmax(0,1fr)]"
    >
      <div className="course-paper grid place-items-center py-4 @2xl:py-8">
        <CoursePart code={code} size="xl" className="max-sm:size-20" />
      </div>
      <div className="grid min-w-0 content-center gap-3 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <CourseTag code={code} />
          {test ? (
            <Tag tone="test">Class test {test}</Tag>
          ) : (
            course.when && <Tag>{course.when}</Tag>
          )}
          <Tools>{course.tools}</Tools>
        </div>
        <div>
          <h3 className="text-ink text-xl leading-snug font-semibold wrap-anywhere sm:text-2xl">
            <CourseLink {...course} />
          </h3>
          <p className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums">
            {/* The code stands above already. */}
            {course.facts.replace(code + " · ", "")}
            <TeacherNames teachers={course.teachers} empty="" />
          </p>
        </div>
        {count && <ProgressTrack {...count} plain={count.total > MOST_PARTS} />}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="min-w-0 flex-[1_1_16rem] text-base wrap-anywhere tabular-nums">
            {count ? count.text + "." : course.note} {ready}
            {course.lesson && (
              <span className="text-muted-foreground block text-sm">
                Next lesson: {course.lesson.title}
              </span>
            )}
          </p>
          <Button
            asChild
            className="relative z-10 max-w-full whitespace-normal @max-2xl:w-full"
          >
            <Link href={button.href}>
              {button.href.includes("&lesson=") && <Play aria-hidden />}
              {button.label}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const marks: Record<LabMark, string> = {
  attended: "border-earned bg-earned",
  missed: "border-danger",
  next: "border-action bg-selected",
  later: "border-dash border-dashed",
};

/** The sessionals, each with one mark for every lab and what comes next. */
export function LabSection({
  courses,
  next,
  summary,
  lesson,
}: {
  courses: LabLine[];
  next?: string;
  summary?: string;
  lesson?: string;
}) {
  return (
    <FoldSection
      unframed
      id="sessionals"
      name="courses-sessionals"
      title="Sessionals"
      note={counted(courses.length, "course")}
      className="stack @container pt-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        {(next || summary) && (
          <div className="min-w-0 flex-[1_1_18rem]">
            {next && <p className="mt-1 wrap-anywhere">{next}</p>}
            {summary && (
              <p className="text-muted-foreground mt-1 text-sm tabular-nums">
                {summary}
              </p>
            )}
          </div>
        )}
        <div className="grid w-full gap-2 @sm:flex @sm:w-auto">
          <Button asChild variant="outline">
            <Link href="/dashboard/report-cover">
              <FileText aria-hidden />
              Make a report cover
            </Link>
          </Button>
          {lesson && (
            <Button asChild variant="outline">
              <Link href={lesson}>
                <Play aria-hidden />
                Watch the next lesson
              </Link>
            </Button>
          )}
        </div>
      </div>
      <LabRows courses={courses} />
    </FoldSection>
  );
}

function LabRows({ courses }: { courses: LabLine[] }) {
  return (
    <ul className="stack @container">
      {courses.map((course) => (
        <li
          key={course.code}
          className="sheet group/course hover:border-dash relative grid gap-x-5 gap-y-4 @3xl:grid-cols-[minmax(0,1fr)_15rem]"
        >
          <div className="flex min-w-0 items-start gap-4 sm:gap-5">
            <CoursePart
              code={course.code}
              lab
              size="lg"
              className="sm:size-18 @3xl:self-center"
            />
            <div className="grid min-w-0 flex-1 gap-2">
              <div>
                <h3 className="text-section leading-snug wrap-anywhere">
                  <CourseLink {...course} />
                </h3>
                <p className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm tabular-nums">
                  {course.facts}
                  <TeacherNames teachers={course.teachers} empty="" />
                </p>
              </div>
              {course.marks && <LabTrack marks={course.marks} />}
              {course.note && (
                <p className="text-muted-foreground text-sm">{course.note}</p>
              )}
            </div>
            <Tools>{course.tools}</Tools>
          </div>
          {(course.when || course.report) && (
            <div className="border-line flex min-w-0 items-center gap-3 @max-3xl:border-t @max-3xl:pt-3 @3xl:border-l @3xl:pl-6">
              <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-4 gap-y-2 @3xl:flex-col @3xl:items-start">
                {course.when && (
                  <p className="text-ink text-base font-semibold tabular-nums">
                    <span className="text-muted-foreground block text-sm font-normal">
                      {course.when === "Now" ? "Lab" : "Next lab"}
                    </span>
                    {course.when}
                  </p>
                )}
                {course.report && (
                  <Tag
                    tone={course.report.tone}
                    className="max-w-full wrap-anywhere whitespace-normal"
                  >
                    {course.report.text}
                  </Tag>
                )}
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Attended in brass, missed in red, the next one marked, the rest dashed. */
function LabTrack({ marks: all }: { marks: LabMark[] }) {
  const count = (...kinds: LabMark[]) =>
    all.filter((mark) => kinds.includes(mark)).length;
  const missed = count("missed");
  return (
    <>
      <span aria-hidden className="flex gap-[3px] sm:gap-1">
        {all.map((mark, i) => (
          <span
            key={i}
            className={cn(
              "h-3 min-w-0 flex-1 rounded-xs border-[1.5px]",
              marks[mark],
            )}
          />
        ))}
      </span>
      <p className="text-sm tabular-nums">
        {count("attended")} attended
        {missed > 0 && (
          <>
            , <span className="text-danger font-semibold">{missed} missed</span>
          </>
        )}
        , {count("next", "later")} to come
      </p>
    </>
  );
}
