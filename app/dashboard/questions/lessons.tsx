import Link from "next/link";
import { Play } from "lucide-react";
import {
  studyPlan,
  type StudyLesson,
  type StudyPlan,
} from "@/lib/lessons/study-plan";
import type { Exam } from "@/lib/questions/marking";
import type { PracticeCourse } from "@/lib/questions/practice";
import { courseHref } from "@/lib/schedule/machines";
import type { Chapter } from "@/lib/schedule/topics";

type Course = Pick<PracticeCourse, "code" | "type" | "level">;

const lessonHref = (course: Course, { id }: StudyLesson) =>
  `${courseHref(course)}&level=${course.level}&lesson=${id}`;

/** The lessons of a course, on its own page. */
export const lessonsHref = (course: Course) =>
  `${courseHref(course)}&level=${course.level}&tab=lessons`;

/** The questions of a course on its own page, or those of one kind of exam. */
export const courseQuestionsHref = (course: Course, asked?: Exam) =>
  `${courseHref(course)}&level=${course.level}&tab=questions${asked ? "&asked=" + asked : ""}`;

/** Every topic of a course with the lessons about it. */
const topicsOf = ({ chapters }: StudyPlan) =>
  chapters.flatMap(({ units }) =>
    units.flatMap(({ topics, lessons }) =>
      topics.map(({ key }) => ({ key, lessons })),
    ),
  );

/** How many lessons there are about each topic, by its key. */
export const lessonCounts = (course: string, chapters: Chapter[]) =>
  new Map(
    topicsOf(studyPlan(course, chapters, [], new Map())).map(
      ({ key, lessons }) => [key, lessons.length],
    ),
  );

/** More than this is no help while practising. */
const MOST = 3;

/** Where to learn what is being practised, along the bottom of its sheet. */
export function LearnFrom({
  course,
  chapters,
  keys,
}: {
  course: Course;
  chapters: Chapter[];
  /** The topics on the page. */
  keys: string[];
}) {
  const lessons = new Map(
    topicsOf(studyPlan(course.code, chapters, [], new Map()))
      .filter(({ key }) => keys.includes(key))
      .flatMap(({ lessons }) => lessons.map((one) => [one.id, one] as const)),
  );
  if (!lessons.size) return null;
  return (
    <div className="bg-page border-line -mx-4 -mb-4 flex flex-wrap items-start gap-x-4 gap-y-1 rounded-b-xl border-t px-4 py-3 text-base sm:-mx-5 sm:-mb-5 sm:px-5">
      <span className="text-muted-foreground">
        {lessons.size === 1 ? "Lesson on this topic" : "Lessons on this"}
      </span>
      {[...lessons.values()].slice(0, MOST).map((lesson) => (
        <Link
          key={lesson.id}
          href={lessonHref(course, lesson)}
          className="text-action flex items-start gap-1.5 font-semibold hover:underline"
        >
          <Play aria-hidden className="mt-1 size-4 shrink-0" />
          {lesson.title}
        </Link>
      ))}
    </div>
  );
}
