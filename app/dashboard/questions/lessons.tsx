import Link from "next/link";
import { Check, Play } from "lucide-react";
import LessonRow from "@/components/lessons/lesson-row";
import { ListSection } from "@/components/shared/list-row";
import type { Step } from "@/lib/lessons/lessons";
import {
  lessonShelves,
  studyPlan,
  type StudyLesson,
  type StudyPlan,
} from "@/lib/lessons/study-plan";
import type { PracticeCourse } from "@/lib/questions/practice";
import { courseHref } from "@/lib/schedule/machines";
import type { Chapter } from "@/lib/schedule/topics";

type Course = Pick<PracticeCourse, "code" | "type" | "level">;

const lessonHref = (course: Course, { id }: StudyLesson) =>
  `${courseHref(course)}&level=${course.level}&lesson=${id}`;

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

/** The lessons of a course, to learn a topic before practising it. */
export function Lessons({
  course,
  chapters,
  steps,
}: {
  course: Course;
  chapters: Chapter[];
  steps: ReadonlyMap<string, Step[]>;
}) {
  const shelves = lessonShelves(course.code, chapters, steps);
  if (!shelves.length)
    return (
      <p className="text-muted-foreground max-w-prose text-base">
        This course has no lessons yet.
      </p>
    );
  return shelves.map(({ title, lessons }) => (
    <ListSection key={title} title={title}>
      {lessons.map((lesson) => (
        <LessonRow
          key={lesson.id}
          href={lessonHref(course, lesson)}
          title={lesson.title}
          detail={[
            lesson.rare && lesson.rare[0].toUpperCase() + lesson.rare.slice(1),
            ...lesson.topics.map(({ text }) => text),
          ]
            .filter(Boolean)
            .join(" · ")}
          aside={
            lesson.done === lesson.steps ? (
              <span className="flex items-center gap-1.5">
                <Check aria-hidden className="size-4" /> Done
              </span>
            ) : lesson.done ? (
              `${lesson.done} of ${lesson.steps} steps`
            ) : (
              lesson.minutes + " min"
            )
          }
        />
      ))}
    </ListSection>
  ));
}

/** More than this is no help while practising. */
const MOST = 3;

/** Where to learn what is being practised, below the question. */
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
    <p className="border-line flex flex-wrap items-start gap-x-4 gap-y-1 border-t pt-4 text-base">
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
    </p>
  );
}
