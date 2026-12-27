import { describe, expect, it } from "vitest";
import { rewordedTopics } from "./rewording";
import { splitSyllabus, unwrapLines } from "./syllabus";
import { mergeClassProgress, visibleLevel } from "./topics";
import catalog from "@/data/curriculum.json";
it("keeps decimals and grouped examples together and identifies repeated topics", () => {
  const text =
    "Sensors: Motion (speed, position), Motion (speed, position). Drives: Control at 1.5 V; Torque.";
  const chapters = splitSyllabus(text);
  expect(chapters.map((c) => c.title)).toEqual(["Sensors", "Drives"]);
  expect(chapters[0].topics).toHaveLength(2);
  expect(chapters[1].topics[0].text).toEqual("Control at 1.5 V");
  expect(splitSyllabus("Intro: Welcome. " + text).slice(1)).toEqual(chapters);
});
it("capitalizes topic labels without altering acronyms or mixed case names", () => {
  const [chapter] = splitSyllabus(
    "Control: sensors, PID control, iPhone, eBay",
  );
  expect(chapter.topics.map((topic) => topic.text)).toEqual([
    "Sensors",
    "PID control",
    "iPhone",
    "eBay",
  ]);
});

it("preserves syllabus prose and the original keys for highlights", () => {
  const source =
    "Sensors: angular motion,  PID control; torque (low, high).\nDC links. Motors: speed.";
  const parsed = splitSyllabus(source, true);
  expect(
    parsed[0].topics
      .map((topic) => (topic.separator ?? "") + topic.original)
      .join(""),
  ).toBe("angular motion,  PID control; torque (low, high).\nDC links.");
  expect(
    parsed.flatMap((chapter) => chapter.topics.map((topic) => topic.key)),
  ).toEqual(
    splitSyllabus(source).flatMap((chapter) =>
      chapter.topics.map((topic) => topic.key),
    ),
  );
});

describe("unwrapLines", () => {
  const names = (syllabus: string) =>
    splitSyllabus(syllabus).flatMap(({ title, topics }) =>
      topics.map(({ text }) => title + "/" + text.replace(/\.$/, "")),
    );
  const pasted =
    "Transformer: Single and three phase transformer,\nshort circuit tests.\n" +
    "Induction Motor: Theory of operation, slip,\ntorque-speed characteristics.\r\n" +
    "Synchronous Machines: Operation of Alternator. Synchronous\n" +
    "Motor: Types, equivalent\ncircuit, V-curves.\n" +
    "Servo Drives: Homing, axis\nof motion, actuators\n" +
    "Special Machines: Stepper motor, and universal motor.";

  it("joins sentences that a PDF broke into lines", () => {
    expect(names(unwrapLines(pasted))).toEqual([
      "Transformer/Single and three phase transformer",
      "Transformer/Short circuit tests",
      "Induction Motor/Theory of operation",
      "Induction Motor/Slip",
      "Induction Motor/Torque-speed characteristics",
      "Synchronous Machines/Operation of Alternator",
      "Synchronous Motor/Types",
      "Synchronous Motor/Equivalent circuit",
      "Synchronous Motor/V-curves",
      "Servo Drives/Homing",
      "Servo Drives/Axis of motion",
      "Servo Drives/Actuators",
      "Special Machines/Stepper motor",
      "Special Machines/Universal motor",
    ]);
    expect(unwrapLines(unwrapLines(pasted))).toBe(unwrapLines(pasted));
  });

  it("lets marks follow the topics that it puts together", () => {
    const key = (syllabus: string, name: string) =>
      splitSyllabus(syllabus)
        .flatMap(({ topics }) => topics)
        .find(({ text }) => text === name)?.key;
    const moved = rewordedTopics(pasted, unwrapLines(pasted));
    for (const [before, after] of [
      ["Slip,", "Slip"],
      ["Types", "Types"],
      ["V-curves.", "V-curves."],
      ["Equivalent", "Equivalent circuit"],
      ["Axis", "Axis of motion"],
    ])
      expect(moved.get(key(pasted, before)!), before).toBe(
        key(unwrapLines(pasted), after),
      );
  });

  it.each([
    ["one topic in each line", "Sensors\nmotors\nGears"],
    ["a chapter in each line", "Sensors: LVDT, RTD\nMotors: DC, AC"],
    ["an empty line", "Sensors: LVDT,\n\nmotors"],
    ["a chapter after a comma", "Sensors: LVDT,\nMotors: DC motors"],
  ])("keeps the lines of %s", (_, syllabus) => {
    expect(unwrapLines(syllabus)).toBe(syllabus);
  });

  it("changes nothing in the syllabuses that ship with the app", () => {
    for (const { syllabus } of catalog)
      expect(unwrapLines(syllabus)).toBe(syllabus);
  });
});

it("counts overlapping slide coverage once without changing assignments or another course", () => {
  const assigned = {
    courseId: "course",
    topicKey: "angle",
    teacherId: "teacher",
    status: "Planned",
  };
  const other = { ...assigned, courseId: "other" };
  const slides = [
    { courseId: "course", keys: ["angle"] },
    { courseId: "course", keys: ["angle", "speed"] },
  ];
  const progress = mergeClassProgress([assigned, other], slides);
  expect(progress).toEqual([
    { ...assigned, status: "Taught" },
    other,
    {
      courseId: "course",
      topicKey: "speed",
      teacherId: null,
      status: "Taught",
    },
  ]);
  expect(mergeClassProgress([assigned, other], slides.slice(1))).toEqual(
    progress,
  );
  expect(mergeClassProgress([assigned], [])).toEqual([assigned]);
});

it("produces distinct topic identifiers for every imported syllabus", () => {
  for (const course of catalog) {
    const keys = splitSyllabus(course.syllabus).flatMap((c) =>
      c.topics.map((t) => t.key),
    );
    expect(new Set(keys).size).toBe(keys.length);
    if (course.syllabus) expect(keys.length).toBeGreaterThan(0);
  }
});
it("opens any of the eight semesters", () => {
  expect(visibleLevel("2-2", "2-1")).toBe("2-1");
  expect(visibleLevel("2-2", "3-1")).toBe("3-1");
  expect(visibleLevel("2-2", "4-2")).toBe("4-2");
  expect(visibleLevel("1-1", "invalid")).toBe("1-1");
});
