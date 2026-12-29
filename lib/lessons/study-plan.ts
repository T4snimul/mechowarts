import type { Chapter, TopicStudy } from "@/lib/schedule/topics";
import type { LectureSlideView } from "@/lib/schedule/types";
import { lessonsOf, STEPS, type RecordedLesson, type Step } from "./lessons";
import { finishedLesson, lessonsByTopic, topicsOf } from "./topics";

type Steps = ReadonlyMap<string, Step[]>;
type Slide = Pick<LectureSlideView, "id" | "title" | "driveUrl" | "topicKeys">;

/** A lesson as a line in a list, without its words and drawings. */
export type StudyLesson = {
  id: string;
  title: string;
  minutes: number;
  /** How many of its steps are finished, and how many there are. */
  done: number;
  steps: number;
  /** Why it can wait: no class test asked for it yet, or no paper at all. */
  rare?: "only finals ask it" | "not asked so far";
};
/** Topics that are learned together, and what there is to learn them from. */
export type StudyUnit = {
  topics: { key: string; text: string }[];
  lessons: StudyLesson[];
  slides: { id: string; title: string; url: string }[];
};
export type StudyChapter = { title: string; units: StudyUnit[] };
export type StudyPlan = {
  chapters: StudyChapter[];
  /** The lesson to go on with. */
  next?: StudyLesson;
};

const lineOf = (lesson: RecordedLesson, steps: Steps): StudyLesson => ({
  id: lesson.id,
  title: lesson.title,
  minutes: Math.max(1, Math.round(lesson.track.seconds / 60)),
  done: steps.get(lesson.id)?.length ?? 0,
  steps: STEPS.length,
  ...(lesson.past &&
    !lesson.past.test.length && {
      rare: lesson.past.final.length
        ? "only finals ask it"
        : "not asked so far",
    }),
});

/** The lessons of one chapter. */
export type Shelf = {
  title: string;
  lessons: (StudyLesson & {
    /** Without a key it is not in the syllabus, such as an experiment. */
    topics: { key?: string; text: string }[];
  })[];
};

/**
 * Every lesson of a course once, in the chapter of the topic it is about most,
 * with all of its topics. Those about no topic of the syllabus come last.
 */
export function lessonShelves(
  course: string,
  chapters: Chapter[],
  steps: Steps,
): Shelf[] {
  const more = "More lessons";
  const shelves = new Map<string, Shelf["lessons"]>(
    [...chapters.map(({ title }) => title), more].map((title) => [title, []]),
  );
  for (const lesson of lessonsOf(course)) {
    const topics = topicsOf(lesson, chapters);
    shelves.get(topics[0]?.chapter ?? more)!.push({
      ...lineOf(lesson, steps),
      topics: topics.length
        ? topics.map(({ key, text }) => ({
            key,
            text: text.replace(/\.$/, ""),
          }))
        : lesson.topics.map((text) => ({ text })),
    });
  }
  const full = [...shelves].filter(([, lessons]) => lessons.length);
  return full.map(([title, lessons]) => ({
    // A sessional without a list of topics has them all in one.
    title: full.length === 1 && title === more ? "Lessons" : title,
    lessons,
  }));
}

/**
 * The next lesson of a course. One whose topics the student all ticked by hand
 * is left out, because they know it from somewhere else.
 */
export function nextLesson(
  course: string,
  chapters: Chapter[],
  steps: Steps,
  learned?: ReadonlySet<string>,
) {
  const about = [...lessonsByTopic(course, chapters)];
  return lessonsOf(course).find((lesson) => {
    if (finishedLesson(steps, lesson)) return false;
    if (steps.get(lesson.id)?.length) return true;
    const topics = about.filter(([, { lessons }]) => lessons.has(lesson));
    return (
      !topics.length ||
      topics.some(
        ([key, { lessons }]) =>
          !learned?.has(key) ||
          [...lessons].some((one) => finishedLesson(steps, one)),
      )
    );
  });
}

/**
 * The lessons about the topics of a class test, and the one to go on with. That
 * is about a topic the student does not know yet, and rather one that class
 * tests asked for before.
 */
export function testLessons(
  course: string,
  chapters: Chapter[],
  /** The keys of its topics. */
  topics: string[],
  steps: Steps,
  study?: TopicStudy,
): { ids: string[]; next?: StudyLesson } {
  const about = lessonsByTopic(course, chapters);
  const lessonsAbout = (keys: string[]) => {
    const found = new Set(
      keys.flatMap((key) => [...(about.get(key)?.lessons ?? [])]),
    );
    return lessonsOf(course).filter((lesson) => found.has(lesson));
  };
  const left = lessonsAbout(
    topics.filter((key) => study?.get(key) !== "Learned"),
  )
    .filter((lesson) => !finishedLesson(steps, lesson))
    .map((lesson) => lineOf(lesson, steps));
  return {
    ids: lessonsAbout(topics).map(({ id }) => id),
    next: left.find(({ rare }) => !rare) ?? left[0],
  };
}

/**
 * A course in the order of its syllabus: each topic beside its lessons and
 * slides. In a chapter, a lesson is only there once, with all of its topics.
 */
export function studyPlan(
  course: string,
  chapters: Chapter[],
  slides: Slide[],
  steps: Steps,
  study?: TopicStudy,
): StudyPlan {
  const all = lessonsOf(course);
  const about = lessonsByTopic(course, chapters);
  const line = (lesson: RecordedLesson) => lineOf(lesson, steps);
  const learned = new Set(
    [...(study ?? [])].flatMap(([key, status]) =>
      status === "Learned" ? [key] : [],
    ),
  );
  const next = nextLesson(course, chapters, steps, learned);

  const plan = chapters.map(({ title, topics }) => {
    /** The topics of each lesson, and those that have none. */
    const units = new Map<RecordedLesson | undefined, Chapter["topics"]>();
    const here = new Set<RecordedLesson>();
    for (const topic of topics) {
      const lessons = [...(about.get(topic.key)?.lessons ?? [])];
      for (const lesson of lessons) here.add(lesson);
      units.set(lessons[0], [...(units.get(lessons[0]) ?? []), topic]);
    }
    const lists = new Map(
      [...units.keys()].map((first) => [first, first ? [first] : []]),
    );
    // Another lesson about the same topics comes after the one before it.
    for (const lesson of all) {
      if (!here.has(lesson) || lists.has(lesson)) continue;
      const before = [...units].flatMap(([first, those]) =>
        first && those.some(({ key }) => about.get(key)!.lessons.has(lesson))
          ? [first]
          : [],
      );
      const last = before.toSorted((a, b) => all.indexOf(b) - all.indexOf(a));
      lists.get(last[0])!.push(lesson);
    }
    // What has no lesson comes last, so that the lessons follow each other.
    const order = [...units].sort(([a], [b]) => Number(!a) - Number(!b));
    return {
      title,
      units: order.map(([first, those]) => {
        const keys = new Set(those.map(({ key }) => key));
        return {
          topics: those.map(({ key, text }) => ({
            key,
            text: text.replace(/\.$/, ""),
          })),
          lessons: lists.get(first)!.map(line),
          slides: slides
            .filter(({ topicKeys }) => topicKeys.some((key) => keys.has(key)))
            .map(({ id, title, driveUrl }) => ({ id, title, url: driveUrl })),
        };
      }),
    };
  });
  return {
    chapters: plan,
    next: next && line(next),
  };
}
