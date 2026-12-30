"use server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import {
  courseDiscounts,
  coursePrices,
  donations,
  donationSettings,
} from "@/db/schema";
import { matchDonation } from "@/lib/donations/match";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { referenceInput } from "@/lib/notes/rules";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { offerings } from "./data";
import { afterDiscount, included } from "./rules";

const codeInput = z
  .string()
  .trim()
  .toUpperCase()
  .regex(/^[A-Z0-9_-]{3,32}$/);
const amountInput = z.int().min(1).max(100000);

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
    const { amount, discount } = await quote(course, input);
    if (amount !== expected)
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
      .values({
        course,
        discount,
        amount,
        roll: access.studentId.slice(8),
        trxId: trx.data,
        hidden: true,
      })
      .onConflictDoNothing()
      .returning({ id: donations.id });
    if (!saved)
      throw new ActionError(
        "This course or transaction ID already has a payment. Refresh to check its status.",
      );
    await matchDonation(trx.data);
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
