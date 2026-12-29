import { expect, it } from "vitest";
import type { AgendaItem } from "@/lib/schedule/overview";
import type { SemesterData } from "@/lib/schedule/types";
import { lessonsOf, STEPS, type Step } from "./lessons";
import { lessonsToLearn } from "./next";

const course = (code: string, type: "theory" | "lab" = "theory") => ({
  id: code,
  code,
  title: "About " + code,
  type,
  teachers: [],
  chapters: [],
});
const data = {
  courses: [
    course("MTE 2205"),
    course("EEE 2287"),
    course("EEE 2297"),
    course("EEE 2288", "lab"),
    course("HUM 1101"),
  ],
} as unknown as SemesterData;
const item = (code: string, kind = "Class") =>
  ({ code, kind, time: "10:50", end: "11:40" }) as AgendaItem;
const first = (code: string, at = 0) => lessonsOf(code)[at].id;
const learn = (
  steps: [string, Step[]][] = [],
  agenda: AgendaItem[] = [],
  next: AgendaItem[] = [],
  time = "08:00",
) =>
  lessonsToLearn({
    data,
    learned: new Map(),
    steps: new Map(steps),
    today: "2026-12-26",
    now: Date.parse(`2026-12-26T${time}:00+06:00`),
    agenda,
    next: { date: "2026-12-27", items: next },
  });
const ids = (list: ReturnType<typeof learn>) =>
  list.map(({ href }) => href.split("&lesson=")[1]);

it("offers the lessons of the classes that come next, two at most", () => {
  const list = learn([], [item("EEE 2288", "Lab")], [item("EEE 2297")]);
  expect(ids(list)).toEqual([first("EEE 2288"), first("EEE 2297")]);
  expect(list.map(({ why }) => why)).toEqual(["Lab today", "Class tomorrow"]);
  expect(list[0]).toMatchObject({
    href: "/dashboard/sessionals?course=EEE%202288&lesson=" + first("EEE 2288"),
    course: "About EEE 2288",
    done: 0,
    steps: 3,
  });
});

it("looks at the next class of a course once today's is over", () => {
  const classes = [item("EEE 2297"), item("MTE 2205")];
  const why = (time: string) =>
    learn([], classes, [item("MTE 2205")], time).map(({ why }) => why);
  expect(why("11:39")).toEqual(["Class today", "Class today"]);
  expect(why("11:40")).toEqual(["Class tomorrow", undefined]);
});

it("begins with the lesson that was begun last, before any class", () => {
  const list = learn(
    [
      [first("EEE 2287", 4), ["watch"]],
      [first("MTE 2205", 2), ["watch", "build"]],
    ],
    [item("EEE 2297")],
  );
  // Then the other course they learn from, with its own begun lesson.
  expect(ids(list)).toEqual([first("EEE 2287", 4), first("MTE 2205")]);
  expect(list[0]).toMatchObject({ done: 1, steps: 3 });
});

it("goes on in the course of the last lesson once that is finished", () => {
  const list = learn(
    [[first("EEE 2287"), [...STEPS]]],
    [item("EEE 2297"), item("MTE 2205")],
  );
  expect(ids(list)).toEqual([first("EEE 2287", 1), first("EEE 2297")]);
});

it("has nothing to offer once every lesson is finished", () => {
  const done = data.courses.flatMap(({ code }) =>
    lessonsOf(code).map(({ id }): [string, Step[]] => [id, [...STEPS]]),
  );
  expect(learn(done)).toEqual([]);
});
