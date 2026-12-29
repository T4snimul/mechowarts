import { expect, it } from "vitest";
import curriculum from "@/data/curriculum.json";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import type { TopicStatus } from "@/lib/schedule/topics";
import { lessons, lessonsOf, STEPS, type Step } from "./lessons";
import {
  lessonShelves,
  studyPlan,
  testLessons,
  type StudyPlan,
} from "./study-plan";

const all: Step[] = [...STEPS];
const chaptersOf = (code: string) =>
  splitSyllabus(curriculum.find((one) => one.code === code)?.syllabus ?? null);
const plan = (
  code: string,
  steps: [string, Step[]][] = [],
  learned: string[] = [],
) =>
  studyPlan(
    code,
    chaptersOf(code),
    [],
    new Map(steps),
    new Map(learned.map((key) => [key, "Learned" as const])),
  );
const units = ({ chapters }: StudyPlan) =>
  chapters.flatMap(({ units }) => units);

it("keeps every topic of a course, and has a lesson once in a chapter", () => {
  for (const code of new Set(lessons.map(({ course }) => course))) {
    const course = plan(code);
    expect(
      units(course)
        .flatMap(({ topics }) => topics.map(({ key }) => key))
        .sort(),
      code,
    ).toEqual(
      chaptersOf(code)
        .flatMap(({ topics }) => topics.map(({ key }) => key))
        .sort(),
    );
    for (const { title, units } of course.chapters) {
      const here = units.flatMap(({ lessons }) => lessons.map(({ id }) => id));
      expect(new Set(here).size, title).toBe(here.length);
    }
  }
});

it("puts topics beside the lesson that teaches them, and bare ones last", () => {
  const { chapters } = plan("EEE 2287");
  for (const { title, units } of chapters) {
    const bare = units.findIndex(({ lessons }) => !lessons.length);
    // One group at most, after the lessons.
    if (bare >= 0) expect(bare, title).toBe(units.length - 1);
  }
  const { units } = chapters.find(({ title }) => title === "DC Machines")!;
  const taughtBy = (topic: string) =>
    units
      .find(({ topics }) => topics.some(({ text }) => text === topic))
      ?.lessons.map(({ id }) => id);
  // It is about the equations as well, but in a chapter it is only there once.
  expect(taughtBy("EMF and Torque equations")).toEqual(["dc-generator"]);
  expect(taughtBy("Characteristics of DC generators and motors")).toEqual([
    "generator-voltage",
    "dc-motor",
  ]);
});

it("puts a slide beside each topic it covers", () => {
  const chapters = splitSyllabus("Motors: Definition, axis of motion, Gears.");
  const [first, second] = chapters[0].topics;
  const slide = {
    id: "s",
    title: "Week 1",
    driveUrl: "https://drive.test/1",
    topicKeys: [first.key, second.key],
  };
  const { chapters: shown } = studyPlan("None", chapters, [slide], new Map());
  expect(shown[0].units).toEqual([
    {
      topics: chapters[0].topics.map(({ key, text }) => ({
        key,
        text: text.replace(/\.$/, ""),
      })),
      lessons: [],
      slides: [{ id: "s", title: "Week 1", url: "https://drive.test/1" }],
    },
  ]);
});

it("goes on with a begun lesson, and passes over what is known", () => {
  const [first, second] = lessonsOf("MTE 2205");
  expect(plan("MTE 2205").next).toMatchObject({ id: first.id, done: 0 });
  expect(plan("MTE 2205", [[first.id, all]]).next?.id).toBe(second.id);
  const topicsOf = (id: string) =>
    units(plan("MTE 2205"))
      .filter(({ lessons }) => lessons.some((one) => one.id === id))
      .flatMap(({ topics }) => topics.map(({ key }) => key));
  // They ticked its topics by hand, so they know it from somewhere else.
  const known = topicsOf(first.id);
  expect(known.length).toBeGreaterThan(0);
  expect(plan("MTE 2205", [], known).next?.id).not.toBe(first.id);
  // One that they began is still theirs to finish.
  expect(plan("MTE 2205", [[first.id, ["watch"]]], known).next).toMatchObject({
    id: first.id,
    done: 1,
    steps: 3,
  });
  const done = lessonsOf("MTE 2205").map(({ id }): [string, Step[]] => [
    id,
    all,
  ]);
  expect(plan("MTE 2205", done).next).toBeUndefined();
});

it("still offers the second lesson of a topic that the first one ticked", () => {
  const code = "EEE 2287";
  const chapters = chaptersOf(code);
  const shared = units(plan(code)).find(
    ({ topics, lessons }) => topics.length === 1 && lessons.length > 1,
  )!;
  const [first, second] = shared.lessons;
  const others = lessonsOf(code).flatMap(({ id }): [string, Step[]][] =>
    id === second.id ? [] : [[id, all]],
  );
  expect(others.map(([id]) => id)).toContain(first.id);
  const study = new Map<string, TopicStatus | "Learned" | "Studying">(
    chapters.flatMap(({ topics }) =>
      topics.map(({ key }) => [key, "Learned" as const]),
    ),
  );
  expect(
    studyPlan(code, chapters, [], new Map(others), study as never).next?.id,
  ).toBe(second.id);
});

it("puts every lesson on one shelf, with topics the syllabus has", () => {
  for (const code of new Set(lessons.map(({ course }) => course))) {
    const chapters = chaptersOf(code);
    const keys = new Set(
      chapters.flatMap(({ topics }) => topics.map(({ key }) => key)),
    );
    const shelves = lessonShelves(code, chapters, new Map());
    const all = shelves.flatMap(({ lessons }) => lessons);
    expect(all.map(({ id }) => id).sort(), code).toEqual(
      lessonsOf(code)
        .map(({ id }) => id)
        .sort(),
    );
    for (const { id, topics } of all)
      for (const { key } of topics)
        if (key) expect(keys.has(key), id).toBe(true);
  }
});

it("says which lessons can wait, without claiming that a paper asked", () => {
  const rare = new Map(
    units(plan("EEE 2287")).flatMap(({ lessons }) =>
      lessons.map((lesson) => [lesson.id, lesson.rare]),
    ),
  );
  expect(rare.get("dc-motor")).toBeUndefined();
  expect(rare.get("three-phase-transformer")).toBe("only finals ask it");
  expect(rare.get("power-rating")).toBe("not asked so far");
});

it("keeps a lesson in the chapter of its first topic, with all of them", () => {
  const code = "EEE 2287";
  const shelves = lessonShelves(
    code,
    chaptersOf(code),
    new Map([["dc-generator", ["watch"]]]),
  );
  expect(shelves[0].title).toBe(chaptersOf(code)[0].title);
  const motors = shelves.find(({ title }) => title === "DC Machines")!;
  const generator = motors.lessons.find(({ id }) => id === "dc-generator")!;
  expect(generator).toMatchObject({ done: 1, steps: 3 });
  expect(generator.topics.map(({ text }) => text)).toEqual([
    "Construction",
    "EMF and Torque equations",
  ]);
});

it("puts lessons that no topic names on a shelf of their own", () => {
  const [shelf, ...none] = lessonShelves("EEE 2288", [], new Map());
  expect(none).toEqual([]);
  expect(shelf.title).toBe("Lessons");
  expect(shelf.lessons).toHaveLength(lessonsOf("EEE 2288").length);
  // Its experiments have names, but no place in a syllabus.
  expect(shelf.lessons[0].topics).toEqual(
    lessonsOf("EEE 2288")[0].topics.map((text) => ({ text })),
  );
  expect(studyPlan("EEE 2288", [], [], new Map()).next?.id).toBe(
    shelf.lessons[0].id,
  );
  const some = lessonShelves(
    "EEE 2287",
    splitSyllabus("Brushed DC motor: Equivalent circuit."),
    new Map(),
  );
  expect(some.map(({ title }) => title)).toEqual([
    "Brushed DC motor",
    "More lessons",
  ]);
});

it("finds the lessons of a class test, and goes on with a topic not known yet", () => {
  const code = "EEE 2287";
  const chapters = chaptersOf(code);
  const lessonsAt = lessonShelves(code, chapters, new Map()).flatMap(
    ({ lessons }) => lessons,
  );
  const [first, second] = lessonsAt.filter(({ rare }) => !rare);
  const keys = [first, second].map(({ topics }) => topics[0].key!);
  const of = (steps: [string, Step[]][] = [], learned: string[] = []) =>
    testLessons(
      code,
      chapters,
      keys,
      new Map(steps),
      new Map(learned.map((key) => [key, "Learned" as const])),
    );
  const { ids, next } = of();
  expect(ids).toEqual(expect.arrayContaining([first.id, second.id]));
  expect(ids.length).toBeLessThan(lessonsOf(code).length);
  expect(ids).toContain(next!.id);
  expect(next!.rare).toBeUndefined();
  // A finished lesson is still one of them, but not the next one.
  expect(of([[next!.id, all]]).ids).toEqual(ids);
  expect(of([[next!.id, all]]).next?.id).not.toBe(next!.id);
  expect(of([], keys).next).toBeUndefined();
  expect(testLessons(code, chapters, [], new Map())).toEqual({
    ids: [],
    next: undefined,
  });
});
