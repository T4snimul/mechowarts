import { expect, it } from "vitest";
import curriculum from "@/data/curriculum.json";
import { splitSyllabus } from "@/lib/schedule/syllabus";
import { lessonsOf, STEPS, type RecordedLesson } from "./lessons";
import {
  askedInTests,
  lessonsByTopic,
  lessonsLeft,
  topicsLearned,
  whereToLearn,
} from "./topics";

const course = "EEE 2287";
const about = (topic: string) =>
  lessonsOf(course).filter(({ topics }) =>
    topics.some((name) => name.toLowerCase() === topic),
  );
const done = (lessons: RecordedLesson[]) =>
  new Map(lessons.map(({ id }) => [id, [...STEPS]]));
const chapters = splitSyllabus(
  "Brushed DC motor: Definition, equivalent circuit, axis of motion. " +
    "Special motors: linear induction motor synchronous motors: operation of alternator.",
);
/** What other series and the question bank still use. */
const older =
  "Electro-Mechanical Systems: Definition, analyzing drive systems, selection of drives, sizing of motor drives. Electro-magnetic principle and Transformers. Brushed DC motor: Equivalent circuit, speed-torque characteristics, Coreless Motor, Drives for DC brushed motors. Brushless motors and controllers: Uni-and bi-directional Brushless DC motors, torque-speed characteristics, BLDC motor controller. Induction Motors: Equivalent circuit, starting, braking and speed control of single and 3 phase induction motor, linear induction motor Synchronous Motors: operation of alternator, synchronous motor types and operation, equivalent circuit and method of synchronization Stepper Motors and Drives: method of operation, driver circuits for stepper motors Servo Drives: Operation of servo motors, motion control system, axis of motion, system power up, over travel, distance and position, homing, actuators Special Motors: Switched reluctance motors, universal motor, reluctance motor and electrostatic motor.";
/** How many lessons each topic has, by its name. */
const counts = (code: string, syllabus: string) => {
  const parts = splitSyllabus(syllabus);
  const about = lessonsByTopic(code, parts);
  return parts.flatMap(({ title, topics }) =>
    topics.map(({ key, text }): [string, number] => [
      `${code}, ${title}: ${text}`,
      about.get(key)?.lessons.size ?? 0,
    ]),
  );
};
const names = (lesson: RecordedLesson, finished: RecordedLesson[]) =>
  topicsLearned(lesson, chapters, done(finished)).map(({ text }) => text);

const byId = (id: string) => lessonsOf(course).find((one) => one.id === id)!;

it("learns a topic with the first finished lesson about it", () => {
  const [generator, motor] = [byId("dc-generator"), byId("dc-motor")];
  expect(names(motor, [])).toEqual([]);
  expect(names(motor, [motor])).toEqual(["Equivalent circuit"]);
  // Only topics of this lesson, although others are finished too.
  expect(names(byId("drive-selection"), [motor])).toEqual([]);
  expect(names(generator, [motor])).toEqual([]);
});

it("keeps topics of the same name in their own chapters", () => {
  const two = splitSyllabus(
    "Brushed DC motor: Equivalent circuit. Induction Motors: Equivalent circuit.",
  );
  const learnedBy = (id: string) =>
    topicsLearned(byId(id), two, done([byId(id)])).map(({ key }) => key);
  expect(learnedBy("dc-motor")).toEqual([two[0].topics[0].key]);
  expect(learnedBy("induction-motor")).toEqual([two[1].topics[0].key]);
  // Which machine this is about can't be known, and nothing is guessed.
  const other = splitSyllabus(
    "Pumps: Equivalent circuit. Fans: Equivalent circuit.",
  );
  expect(lessonsByTopic(course, other).size).toBe(0);
});

it("has a lesson for every topic, and never a pile of them", () => {
  const taught = curriculum.filter(
    ({ code, type }) =>
      lessonsOf(code).length && (type === "theory" || code === "MTE 2210"),
  );
  expect(taught.length).toBeGreaterThan(5);
  for (const { code, syllabus } of taught)
    for (const [topic, lessons] of counts(code, syllabus)) {
      expect(lessons, topic).toBeGreaterThan(0);
      expect(lessons, topic).toBeLessThan(4);
    }
});

it("finds its lessons in the syllabus that others still have", () => {
  for (const [topic, lessons] of counts(course, older)) {
    expect(lessons, topic).toBeGreaterThan(0);
    expect(lessons, topic).toBeLessThan(5);
  }
  const circuits = splitSyllabus(older).flatMap(({ title, topics }) =>
    topics
      .filter(({ text }) => text === "Equivalent circuit")
      .map(({ key }) => [
        title,
        ...[...lessonsByTopic(course, splitSyllabus(older)).get(key)!.lessons]
          .map(({ id }) => id)
          .sort(),
      ]),
  );
  expect(circuits).toEqual([
    ["Brushed DC motor", "dc-generator", "dc-motor", "generator-voltage"],
    ["Induction Motors", "induction-motor", "induction-torque"],
  ]);
});

it("says how many lessons a topic made of two still needs", () => {
  const motor = byId("induction-starting-speed");
  const left = (finished: RecordedLesson[], known?: Set<string>) =>
    lessonsLeft(motor, chapters, done(finished), known);
  expect(left([motor])).toEqual({
    topic: expect.stringMatching(/^Linear induction motor synchronous/),
    lessons: 1,
  });
  expect(left([motor, byId("alternator")])).toBeUndefined();
  // Ticked by hand, so nothing is missing.
  const keys = chapters.flatMap(({ topics }) => topics.map(({ key }) => key));
  expect(left([motor], new Set(keys))).toBeUndefined();
});

it("knows two topics that a missing full stop made one", () => {
  const motor = about("linear induction motor");
  const alternator = about("operation of alternator");
  const [last] = motor;
  expect(names(last, motor)).toEqual([]);
  expect(names(last, [...motor, ...alternator])[0]).toMatch(
    /^Linear induction motor synchronous/,
  );
});

it("sends a student to a lesson, then a slide, then the syllabus", () => {
  const parts = splitSyllabus(
    "Brushed DC motor: Definition, equivalent circuit, history of motors.",
  );
  const [definition, circuit, history] = parts[0].topics;
  const row = {
    id: "c",
    code: course,
    title: "Drives",
    type: "theory" as const,
    chapters: parts,
    teachers: [
      {
        id: "t",
        courseId: "c",
        teacherName: "A. Karim",
        slides: [
          {
            id: "s1",
            title: "Week 1",
            driveUrl: "",
            topicKeys: [definition.key],
          },
        ],
      },
    ],
  };
  const page = "/dashboard/theories?course=EEE%202287";
  const asked = (lesson: RecordedLesson) => !!lesson.past?.test.length;
  const every = [...lessonsByTopic(course, parts).get(definition.key)!.lessons];
  // What class tests ask for comes first.
  const lessons = every.filter(asked).concat(every.filter((l) => !asked(l)));
  const learn = (key: string, finished: RecordedLesson[] = []) =>
    whereToLearn(row, key, done(finished));
  expect(learn(definition.key)).toBe(page + "&lesson=" + lessons[0].id);
  expect(learn(definition.key, lessons)).toBe(page + "&slide=s1");
  expect(learn(history.key)).toBe(page + "&topic=" + history.key);

  const inTests = (finished: RecordedLesson[]) =>
    askedInTests(row, circuit.key, done(finished));
  const circuits = [...lessonsByTopic(course, parts).get(circuit.key)!.lessons];
  expect(circuits.some(asked)).toBe(true);
  expect(inTests([])).toBe(true);
  expect(inTests(circuits.filter(asked))).toBe(false);
});
