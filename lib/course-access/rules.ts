import type { ScheduleAccess } from "@/lib/schedule/access";

export const FREE_QUESTIONS = 10;
export const FREE_THEORY_LESSONS = 5;

export const included = (
  access: Pick<ScheduleAccess, "isAdmin" | "readsAll" | "ownSeries">,
) => access.isAdmin || !!access.readsAll || access.ownSeries === "24";

export const sampleSize = (course: {
  type: string;
  credits: string | number;
}) =>
  course.type === "theory"
    ? FREE_THEORY_LESSONS
    : Number(course.credits) >= 1.5
      ? 2
      : 1;

export const defaultPrice = (credits: string | number) =>
  Math.round(Number(credits) * 100);
export const afterDiscount = (amount: number, percent: number) =>
  Math.max(1, Math.round((amount * (100 - percent)) / 100));

export const hasPaidContent = (row: {
  type: string;
  credits: number | string;
  lessonCount: number;
  questionCount: number;
}) => row.lessonCount > sampleSize(row) || row.questionCount > FREE_QUESTIONS;

export const checkoutHref = (course: string) =>
  "/dashboard/course-access?course=" + encodeURIComponent(course);
