import { courseHref, type LearnedTopics } from "@/lib/schedule/machines";
import { formatDayPhrase, utcMilliseconds } from "@/lib/schedule/dates";
import type { AgendaItem } from "@/lib/schedule/overview";
import type { SemesterData } from "@/lib/schedule/types";
import { lessonsOf, STEPS, type RecordedLesson, type Step } from "./lessons";
import { nextLesson } from "./study-plan";
import { finishedLesson } from "./topics";

/** More than this is a list to choose from, not a recommendation. */
const MOST = 2;

export type LessonToLearn = {
  href: string;
  title: string;
  course: string;
  code: string;
  /** Why it is here, such as "Class tomorrow". */
  why?: string;
  minutes: number;
  /** How many of its steps are finished, and how many there are. */
  done: number;
  steps: number;
};

/**
 * What to learn next: the lesson that was begun last, then the next one of each
 * course. The course they learned from last comes first, then the one that has
 * a class soonest.
 */
export function lessonsToLearn({
  data,
  learned,
  steps,
  today,
  now,
  agenda,
  next,
}: {
  data: SemesterData;
  learned: LearnedTopics;
  /** What is finished of each lesson. The lesson of the last step comes first. */
  steps: ReadonlyMap<string, Step[]>;
  today: string;
  now: number;
  agenda: AgendaItem[];
  next: { date: string; items: AgendaItem[] } | null;
}): LessonToLearn[] {
  // A class that is over is no reason to learn something today.
  const left = agenda.filter(
    (item) => utcMilliseconds(today, item.end || item.time) > now,
  );
  /** The next class of a course, today or on the next day with classes. */
  const soon = (code: string) => {
    const at = left.findIndex((item) => item.code === code);
    if (at >= 0) return { order: at, kind: left[at].kind, date: today };
    const later = next?.items.findIndex((item) => item.code === code) ?? -1;
    return next && later >= 0
      ? {
          order: left.length + later,
          kind: next.items[later].kind,
          date: next.date,
        }
      : undefined;
  };
  const recent = [...steps.keys()];
  const courses = data.courses.flatMap((course) => {
    const lessons = lessonsOf(course.code);
    if (!lessons.length) return [];
    const touched = recent.findIndex((id) =>
      lessons.some((lesson) => lesson.id === id),
    );
    return [{ course, lessons, touched, soon: soon(course.code) }];
  });
  type Course = (typeof courses)[number];
  const line = (
    { course, soon }: Course,
    lesson: RecordedLesson,
  ): LessonToLearn => ({
    href: courseHref(course) + "&lesson=" + lesson.id,
    title: lesson.title,
    course: course.title,
    code: course.code,
    why: soon && soon.kind + " " + formatDayPhrase(today, soon.date),
    minutes: Math.max(1, Math.round(lesson.track.seconds / 60)),
    done: steps.get(lesson.id)?.length ?? 0,
    steps: STEPS.length,
  });

  const begun = recent.flatMap((id) => {
    const one = courses.find(({ lessons }) =>
      lessons.some((lesson) => lesson.id === id),
    );
    const lesson = one?.lessons.find((lesson) => lesson.id === id);
    return one && lesson && !finishedLesson(steps, lesson)
      ? [{ one, lesson }]
      : [];
  })[0];
  const last = (at?: number) => (at === undefined || at < 0 ? Infinity : at);
  const rest = courses
    .filter((one) => one !== begun?.one)
    .sort((a, b) => {
      const [first, second] = [last(a.touched), last(b.touched)];
      if (first !== second) return first < second ? -1 : 1;
      const [early, late] = [last(a.soon?.order), last(b.soon?.order)];
      return early === late ? 0 : early < late ? -1 : 1;
    })
    .flatMap((one) => {
      const { code, id, chapters = [] } = one.course;
      const lesson = nextLesson(code, chapters, steps, learned.get(id));
      return lesson ? [line(one, lesson)] : [];
    });
  return [...(begun ? [line(begun.one, begun.lesson)] : []), ...rest].slice(
    0,
    MOST,
  );
}
