"use server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import {
  courseDiscounts,
  coursePrices,
  courseSettings,
  donations,
  donationSettings,
  semesterDiscounts,
} from "@/db/schema";
import { matchDonation } from "@/lib/donations/match";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { referenceInput } from "@/lib/notes/rules";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { levels } from "@/lib/schedule/topics";
import { offerings, ownPayments, purchases, semesterOffers } from "./data";
import {
  afterDiscount,
  HIGHEST_PRICE,
  included,
  type CourseSettings,
} from "./rules";

const codeInput = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9_-]{3,32}$/);
const amountInput = z.int().min(1).max(HIGHEST_PRICE);
const free = z
  .int("Give at least 1 for free, and at most 1,000.")
  .min(1, "Give at least 1 for free, and at most 1,000.")
  .max(1000, "Give at least 1 for free, and at most 1,000.");
const semesterPercent = z
  .int("Choose a semester discount from 0 to 99 percent.")
  .min(0, "Choose a semester discount from 0 to 99 percent.")
  .max(99, "Choose a semester discount from 0 to 99 percent.");
const settingsInput = z.object({
  perCredit: z
    .int("Use a whole price for each credit, from 1 to 10,000 taka.")
    .min(1, "Use a whole price for each credit, from 1 to 10,000 taka.")
    .max(10_000, "Use a whole price for each credit, from 1 to 10,000 taka."),
  semesterPercent,
  freeTheory: free,
  freeLab: free,
  freeSmallLab: free,
  freeQuestions: free,
});

async function offer(course: string) {
  const row = (await offerings()).find((c) => c.code === course);
  if (!row) throw new ActionError("Choose a course with study material.");
  return row;
}
async function quote(course: string, input: string) {
  const { amount } = await offer(course);
  if (input === "") return { amount, discount: null };
  const code = codeInput.safeParse(input);
  if (code.success) {
    const [row] = await getScheduleDb()
      .select()
      .from(courseDiscounts)
      .where(
        and(
          eq(courseDiscounts.course, course),
          eq(courseDiscounts.code, code.data),
        ),
      );
    if (row)
      return { amount: afterDiscount(amount, row.percent), discount: row.code };
  }
  throw new ActionError("That discount code is not valid for this course.");
}

export async function checkCode(course: string, input: string) {
  return runAction(async () => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    return quote(course, input);
  });
}

export async function buyCourse(
  course: string,
  input: string,
  expected: number,
  transaction: string,
) {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    if (included(access))
      throw new ActionError("Your courses are already open.");
    const trx = referenceInput.safeParse(transaction);
    if (!trx.success) throw new ActionError(trx.error.issues[0].message);
    const roll = access.studentId.slice(8);
    const { level } = await offer(course);
    if (
      (await ownPayments(roll)).some(
        ({ semester, state }) => semester === level && state !== "refused",
      )
    )
      throw new ActionError(
        `Your payment for semester ${level} already includes this course.`,
      );
    const { amount, discount } = await quote(course, input);
    await pay({ course, discount, amount, roll, trxId: trx.data }, expected);
  });
}

/** All courses of a semester at once, without those the student has. */
export async function buySemester(
  level: string,
  expected: number,
  transaction: string,
) {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    if (included(access))
      throw new ActionError("Your courses are already open.");
    const trx = referenceInput.safeParse(transaction);
    if (!trx.success) throw new ActionError(trx.error.issues[0].message);
    const roll = access.studentId.slice(8);
    const [offers, sent] = await Promise.all([
      purchases(roll).then(semesterOffers),
      ownPayments(roll),
    ]);
    const chosen = offers.find((one) => one.level === level);
    if (!chosen?.open)
      throw new ActionError("There is no semester left to unlock here.");
    // Its price depends on whether that payment arrives.
    if (
      sent.some(
        ({ course, state }) =>
          state === "waiting" &&
          chosen.courses.some(({ code }) => code === course),
      )
    )
      throw new ActionError(
        "A payment for a course of this semester still waits to be verified.",
      );
    await pay(
      { semester: level, amount: chosen.amount, roll, trxId: trx.data },
      expected,
    );
  });
}

async function pay(
  payment: Omit<typeof donations.$inferInsert, "hidden">,
  expected: number,
) {
  if (payment.amount !== expected)
    throw new ActionError(
      "The price changed. Check the amount before sending money.",
      true,
    );
  const db = getScheduleDb();
  const [settings] = await db
    .select({ number: donationSettings.number })
    .from(donationSettings);
  if (!settings?.number)
    throw new ActionError("Payments are closed at the moment.");
  const [saved] = await db
    .insert(donations)
    .values({ ...payment, hidden: true })
    .onConflictDoNothing()
    .returning({ id: donations.id });
  if (!saved)
    throw new ActionError(
      "This purchase or transaction ID already has a payment. Refresh to check its status.",
    );
  await matchDonation(payment.trxId);
}

export async function saveCourseSettings(input: CourseSettings) {
  return runAction(async (access) => {
    if (!access.isAdmin || guestMode())
      throw new ActionError("Only the administrator can change these.");
    const read = settingsInput.safeParse(input);
    if (!read.success) throw new ActionError(read.error.issues[0].message);
    await getScheduleDb()
      .insert(courseSettings)
      .values({ id: 1, ...read.data })
      .onConflictDoUpdate({ target: courseSettings.id, set: read.data });
  });
}

/** Its own discount, or with null the one for all semesters. */
export async function setSemesterDiscount(
  level: string,
  percent: number | null,
) {
  return runAction(async (access) => {
    if (!access.isAdmin || guestMode())
      throw new ActionError("Only the administrator can set discounts.");
    if (!levels.includes(level)) throw new ActionError("Choose a semester.");
    const db = getScheduleDb();
    if (percent === null) {
      await db
        .delete(semesterDiscounts)
        .where(eq(semesterDiscounts.level, level));
      return;
    }
    const read = semesterPercent.safeParse(percent);
    if (!read.success) throw new ActionError(read.error.issues[0].message);
    await db
      .insert(semesterDiscounts)
      .values({ level, percent })
      .onConflictDoUpdate({
        target: semesterDiscounts.level,
        set: { percent },
      });
  });
}

export async function setPrice(course: string, amount: number | null) {
  return runAction(async (access) => {
    if (!access.isAdmin || guestMode())
      throw new ActionError("Only the administrator can set prices.");
    await offer(course);
    const db = getScheduleDb();
    if (amount === null)
      await db.delete(coursePrices).where(eq(coursePrices.course, course));
    else {
      if (!amountInput.safeParse(amount).success)
        throw new ActionError("Use a whole amount from 1 to 100,000 taka.");
      await db
        .insert(coursePrices)
        .values({ course, amount })
        .onConflictDoUpdate({ target: coursePrices.course, set: { amount } });
    }
  });
}

export async function setDiscount(
  course: string,
  input: string,
  percent: number | null,
) {
  return runAction(async (access) => {
    if (!access.isAdmin || guestMode())
      throw new ActionError("Only the administrator can set discounts.");
    await offer(course);
    const read = codeInput.safeParse(input);
    if (!read.success)
      throw new ActionError(
        "Use 3 to 32 letters, digits, hyphens or underscores.",
      );
    const code = read.data;
    const db = getScheduleDb();
    if (percent === null)
      await db
        .delete(courseDiscounts)
        .where(
          and(
            eq(courseDiscounts.course, course),
            eq(courseDiscounts.code, code),
          ),
        );
    else {
      if (!z.int().min(1).max(99).safeParse(percent).success)
        throw new ActionError("Choose a discount from 1 to 99 percent.");
      await db
        .insert(courseDiscounts)
        .values({ course, code, percent })
        .onConflictDoUpdate({
          target: [courseDiscounts.course, courseDiscounts.code],
          set: { percent },
        });
    }
  });
}
