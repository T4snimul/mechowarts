import { courseHref } from "@/lib/schedule/machines";
import type { Chapter } from "@/lib/schedule/topics";
import type { SemesterData } from "@/lib/schedule/types";
import { lessonsOf, STEPS, type RecordedLesson, type Step } from "./lessons";
import { aboutIn, topicsIn } from "./names";

type Steps = ReadonlyMap<string, Step[]>;

export const finishedLesson = (steps: Steps, { id }: RecordedLesson) =>
  steps.get(id)?.length === STEPS.length;

/** The lessons about a topic. */
type About = {
  /** In the order of the course. */
  lessons: Set<RecordedLesson>;
  /** Those that name the whole topic. One of them is enough to know it. */
  whole: RecordedLesson[];
  /** Those that name a part of it. It takes one for each part. */
  parts: Map<string, RecordedLesson[]>;
};

/** The topics of the syllabus that a lesson is about, its main one first. */
export const topicsOf = (lesson: RecordedLesson, chapters: Chapter[]) => [
  ...new Set(
    aboutIn(lesson, topicsIn(chapters)).flatMap(({ topics }) => topics),
  ),
];

/**
 * The lessons about each topic of a syllabus, by the key of the topic. Lessons
 * name their topics in the words of the syllabus. Where a missing full stop
 * joined two topics, a name is only a part of the longer one.
 */
export function lessonsByTopic(course: string, chapters: Chapter[]) {
  const topics = topicsIn(chapters);
  const about = new Map<string, About>();
  for (const lesson of lessonsOf(course))
    for (const { name, topics: named } of aboutIn(lesson, topics))
      for (const { key, words } of named) {
        const one: About = about.get(key) ?? {
          lessons: new Set(),
          whole: [],
          parts: new Map(),
        };
        one.lessons.add(lesson);
        if (words === name) one.whole.push(lesson);
        else one.parts.set(name, [...(one.parts.get(name) ?? []), lesson]);
        about.set(key, one);
      }
  return about;
}

/** How many more lessons it takes to know a topic. */
function missing({ whole, parts }: About, steps: Steps) {
  const done = (lessons: RecordedLesson[]) =>
    lessons.some((one) => finishedLesson(steps, one));
  if (done(whole)) return 0;
  const left = [...parts.values()].filter((lessons) => !done(lessons)).length;
  return whole.length && (left || !parts.size) ? 1 : left;
}

/** The topics that a finished lesson taught. */
export function topicsLearned(
  lesson: RecordedLesson,
  chapters: Chapter[],
  steps: Steps,
) {
  if (!finishedLesson(steps, lesson)) return [];
  const about = lessonsByTopic(lesson.course, chapters);
  return chapters
    .flatMap((chapter) => chapter.topics)
    .filter(({ key }) => {
      const one = about.get(key);
      return one?.lessons.has(lesson) && !missing(one, steps);
    });
}

/**
 * How far the topics of a finished lesson are: the one that needs the fewest
 * other lessons, unless the student knows them all. Only a topic that is really
 * two needs more than one.
 */
export function lessonsLeft(
  lesson: RecordedLesson,
  chapters: Chapter[],
  steps: Steps,
  known?: ReadonlySet<string>,
) {
  const about = lessonsByTopic(lesson.course, chapters);
  return chapters
    .flatMap((chapter) => chapter.topics)
    .flatMap(({ key, text }) => {
      const one = about.get(key);
      if (!one?.lessons.has(lesson) || known?.has(key)) return [];
      const lessons = missing(one, steps);
      return lessons ? [{ topic: text.replace(/\.$/, ""), lessons }] : [];
    })
    .toSorted((a, b) => a.lessons - b.lessons)[0];
}

type Course = SemesterData["courses"][number];

/** Lessons about a topic that are not finished. Those of class tests first. */
function openLessons(course: Course, key: string, steps: Steps) {
  const about = lessonsByTopic(course.code, course.chapters ?? []).get(key);
  return [...(about?.lessons ?? [])]
    .filter((one) => !finishedLesson(steps, one))
    .toSorted((a, b) => Number(testsAsk(b)) - Number(testsAsk(a)));
}
const testsAsk = ({ past }: RecordedLesson) => !!past?.test.length;

/** There is a lesson to do about this topic that class tests ask for. */
export const askedInTests = (course: Course, key: string, steps: Steps) =>
  openLessons(course, key, steps).some(testsAsk);

/**
 * Where a student can learn a topic before a class test: a lesson about it that
 * is not finished, else its slide, else its place in the syllabus.
 */
export function whereToLearn(course: Course, key: string, steps: Steps) {
  const href = courseHref(course);
  const [lesson] = openLessons(course, key, steps);
  if (lesson) return href + "&lesson=" + lesson.id;
  const slide = course.teachers
    .flatMap((teacher) => teacher.slides ?? [])
    .find(({ topicKeys }) => topicKeys.includes(key));
  return href + (slide ? "&slide=" + slide.id : "&topic=" + key);
}
