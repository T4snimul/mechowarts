import { beforeEach, expect, it, vi } from "vitest";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { lessonsOf } from "@/lib/lessons/lessons";
import { canStudy } from "./lesson";
import { unlocked, visibleQuestion } from "./data";
import {
  afterDiscount,
  defaultPrice,
  hasPaidContent,
  sampleSize,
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
    from: () => ({ where: async () => [{ course: "EEE 2287" }] }),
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
  expect(select).not.toHaveBeenCalled();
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
    expect(sampleSize(course)).toBe(lessons);
    expect(defaultPrice(credits)).toBe(price);
    expect(hasPaidContent(course)).toBe(false);
    expect(hasPaidContent({ ...course, lessonCount: lessons + 1 })).toBe(true);
    expect(hasPaidContent({ ...course, questionCount: 11 })).toBe(true);
  },
);
it("rounds a discount to whole taka and requires a positive payment", () => {
  expect(afterDiscount(75, 10)).toBe(68);
  expect(afterDiscount(2, 99)).toBe(1);
});
