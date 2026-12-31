import type { courseSettings } from "@/db/schema";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { roomText } from "@/lib/wall/rules";

export type CourseSettings = Omit<typeof courseSettings.$inferSelect, "id">;

/** Until the administrator changes them. The database has the same ones. */
export const DEFAULTS: CourseSettings = {
  perCredit: 100,
  semesterPercent: 20,
  freeTheory: 5,
  freeLab: 2,
  freeSmallLab: 1,
  freeQuestions: 10,
};

export const HIGHEST_PRICE = 100_000;

export const included = (
  access: Pick<ScheduleAccess, "isAdmin" | "readsAll" | "ownSeries">,
) => access.isAdmin || !!access.readsAll || access.ownSeries === "24";

export const sampleSize = (
  course: { type: string; credits: string | number },
  free: Pick<CourseSettings, "freeTheory" | "freeLab" | "freeSmallLab">,
) =>
  course.type === "theory"
    ? free.freeTheory
    : Number(course.credits) >= 1.5
      ? free.freeLab
      : free.freeSmallLab;

export const defaultPrice = (credits: string | number, perCredit: number) =>
  Math.min(HIGHEST_PRICE, Math.max(1, Math.round(Number(credits) * perCredit)));
export const afterDiscount = (amount: number, percent: number) =>
  Math.max(1, Math.round((amount * (100 - percent)) / 100));

export const hasPaidContent = (
  row: {
    type: string;
    credits: number | string;
    lessonCount: number;
    questionCount: number;
  },
  settings: CourseSettings,
) =>
  row.lessonCount > sampleSize(row, settings) ||
  row.questionCount > settings.freeQuestions;

/**
 * What a whole semester costs somebody. They don't pay again for courses they
 * have, and with fewer than two left it is no semester any more.
 */
export function semesterOffer<T extends { code: string; amount: number }>(
  courses: T[],
  owned: { has: (code: string) => boolean },
  percent: number,
) {
  const left = courses.filter(({ code }) => !owned.has(code));
  const full = left.reduce((sum, { amount }) => sum + amount, 0);
  return {
    left,
    full,
    amount: Math.min(HIGHEST_PRICE, afterDiscount(full, percent)),
    open: left.length > 1,
  };
}

/** What a payment is for. Nothing for a donation. */
export const purchaseName = ({
  course,
  semester,
  storageMb,
}: {
  course: string | null;
  semester: string | null;
  storageMb: number | null;
}) =>
  semester
    ? "Semester " + semester
    : storageMb
      ? roomText(storageMb) + " of storage"
      : course;

export const ACCESS = "/dashboard/course-access";
export const MANAGE = ACCESS + "/manage";
export const checkoutHref = (course: string) =>
  ACCESS + "?course=" + encodeURIComponent(course);
export const semesterHref = (level: string) =>
  ACCESS + "?semester=" + encodeURIComponent(level);
