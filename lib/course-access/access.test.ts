import { beforeEach, expect, it, vi } from "vitest";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { lessonsOf } from "@/lib/lessons/lessons";
import { canStudy } from "./lesson";
import { unlocked, visibleQuestion } from "./data";
import {
  afterDiscount,
  DEFAULTS,
  defaultPrice,
  hasPaidContent,
  sampleSize,
  semesterOffer,
} from "./rules";

const select = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("@/db", () => ({ getScheduleDb: () => ({ select }) }));
const viewer = {
  studentId: "student:2508001",
  ownSeries: "25",
  isAdmin: false,
} as ScheduleAccess;
beforeEach(() => {
  select.mockReset();
  select.mockReturnValue({
    // Without a row, the settings are the usual ones.
    from: () =>
      Object.assign(Promise.resolve([]), {
        innerJoin: () => ({ where: async () => [{ course: "EEE 2287" }] }),
      }),
  });
});

it("uses the current series and lets an administrator read with editing off", async () => {
  for (const access of [
    { ...viewer, ownSeries: "24" },
    { ...viewer, isAdmin: true },
    { ...viewer, readsAll: true },
  ]) {
    expect(await unlocked(access, "Math 2227")).toBe(true);
    expect(visibleQuestion(access)).toBeUndefined();
  }
  expect(select).not.toHaveBeenCalled();
});
it("allows the free sample and only the purchased course after it", async () => {
  expect(await canStudy(viewer, lessonsOf("Math 2227")[4])).toBe(true);
  expect(await canStudy(viewer, lessonsOf("Math 2227")[5])).toBe(false);
  expect(await canStudy(viewer, lessonsOf("EEE 2287")[5])).toBe(true);
  expect(visibleQuestion(viewer)).toBeDefined();
});
it.each([
  ["theory", "3.00", 5, 300],
  ["lab", "1.50", 2, 150],
  ["lab", "0.75", 1, 75],
] as const)(
  "uses credits for a %s of %s credits",
  (type, credits, lessons, price) => {
    const course = { type, credits, lessonCount: lessons, questionCount: 10 };
    expect(sampleSize(course, DEFAULTS)).toBe(lessons);
    expect(defaultPrice(credits, 100)).toBe(price);
    expect(hasPaidContent(course, DEFAULTS)).toBe(false);
    expect(
      hasPaidContent({ ...course, lessonCount: lessons + 1 }, DEFAULTS),
    ).toBe(true);
    expect(hasPaidContent({ ...course, questionCount: 11 }, DEFAULTS)).toBe(
      true,
    );
  },
);
it("rounds a discount to whole taka and requires a positive payment", () => {
  expect(afterDiscount(75, 10)).toBe(68);
  expect(afterDiscount(2, 99)).toBe(1);
});
it("takes the discount off what is left of a semester", () => {
  const courses = [
    { code: "a", amount: 300 },
    { code: "b", amount: 150 },
    { code: "c", amount: 75 },
  ];
  expect(semesterOffer(courses, new Set(), 20)).toMatchObject({
    full: 525,
    amount: 420,
    open: true,
  });
  // Nobody pays twice for a course, and one course is no semester.
  expect(semesterOffer(courses, new Set(["a"]), 20)).toMatchObject({
    full: 225,
    amount: 180,
    open: true,
  });
  expect(semesterOffer(courses, new Set(["a", "b"]), 20).open).toBe(false);
  expect(semesterOffer(courses, new Set(), 0).amount).toBe(525);
});
