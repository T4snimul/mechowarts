"use server";

import { randomBytes } from "node:crypto";
import { and, eq, isNotNull, ne, notLike } from "drizzle-orm";
import { cookies } from "next/headers";
import type { z } from "zod";
import { getScheduleDb } from "@/db";
import {
  bkashMessages,
  donationCosts,
  donations,
  donationSettings,
  donationVotes,
  studentBadges,
} from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { purchaseName } from "@/lib/course-access/rules";
import { digest } from "@/lib/roll-credentials";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import { colours, COLOURS_COOKIE } from "./colours";
import { hasPerks, isDonation } from "./donors";
import { matchDonation, tellDonor } from "./match";
import {
  autoVerifyInput,
  costInput,
  donationInput,
  MOST_WAITING,
  numberInput,
  upgradeInput,
  type DonationInput,
} from "./rules";

const rollOf = ({ studentId }: ScheduleAccess) =>
  studentId.slice("student:".length);

const student = <T>(fn: (roll: string) => Promise<T>) =>
  runAction((access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    return fn(rollOf(access));
  });

const administrator = <T>(fn: (roll: string) => Promise<T>) =>
  runAction((access) => {
    if (!access.isAdmin)
      throw new ActionError("Only the administrator can do this.");
    return fn(rollOf(access));
  });

function read<T extends z.ZodType>(schema: T, value: unknown): z.output<T> {
  const result = schema.safeParse(value);
  if (!result.success) throw new ActionError(result.error.issues[0].message);
  return result.data;
}

/** Writes down money a student sent. The bKash message may be here already. */
export const sendDonation = async (input: DonationInput) =>
  student(async (roll) => {
    const { amount, trxId, hidden } = read(donationInput, input);
    const db = getScheduleDb();
    const [settings] = await db
      .select({
        number: donationSettings.number,
        autoVerify: donationSettings.autoVerify,
      })
      .from(donationSettings);
    if (!settings?.number)
      throw new ActionError("Donations are not open at the moment.");
    const waiting = await db.$count(
      donations,
      and(isDonation, eq(donations.roll, roll), eq(donations.state, "waiting")),
    );
    if (waiting >= MOST_WAITING)
      throw new ActionError(
        `${MOST_WAITING} of your donations still wait to be checked. Send more once they are done.`,
      );
    const [row] = await db
      .insert(donations)
      .values({ roll, amount, trxId, hidden })
      .onConflictDoNothing()
      .returning({ id: donations.id });
    if (!row)
      throw new ActionError(
        "This transaction ID was sent already. Check it in your bKash message.",
      );
    return {
      verified: await matchDonation(trxId),
      autoVerify: settings.autoVerify,
    };
  });

/** Takes back a donation with a mistake in it, before anybody checked it. */
export const withdrawDonation = async (id: string) =>
  student(async (roll) => {
    await getScheduleDb()
      .delete(donations)
      .where(
        and(
          eq(donations.id, id),
          eq(donations.roll, roll),
          eq(donations.state, "waiting"),
        ),
      );
  });

/** One vote for each donor. A new one takes the place of the old one. */
export const voteForUpgrade = async (input: string) =>
  student(async (roll) => {
    const upgrade = read(upgradeInput, input);
    if (!(await hasPerks(roll)))
      throw new ActionError("You can vote once your donation has arrived.");
    const db = getScheduleDb();
    if (await db.$count(donationCosts, eq(donationCosts.upgrade, upgrade)))
      throw new ActionError("This one is paid for already.");
    await db
      .insert(donationVotes)
      .values({ roll, upgrade })
      .onConflictDoUpdate({
        target: donationVotes.roll,
        set: { upgrade, createdAt: new Date() },
      });
  });

/** The colours of the app on this device, a thank you for donors. */
export const chooseColours = async (input: string) =>
  student(async (roll) => {
    const chosen = colours.find(({ id }) => id === input);
    if (!chosen) throw new ActionError("Choose one of the colours.");
    if (!(await hasPerks(roll)))
      throw new ActionError("You can choose once your donation has arrived.");
    (await cookies()).set(COLOURS_COOKIE, chosen.id, {
      path: "/dashboard",
      maxAge: 31_536_000,
      sameSite: "lax",
    });
  });

/**
 * The administrator looked into bKash. When its message named another amount,
 * that amount counts.
 */
export const decideDonation = async (id: string, received: boolean) =>
  administrator(async (by) => {
    const done = await getScheduleDb().transaction(async (tx) => {
      const [row] = await tx
        .select({
          course: donations.course,
          semester: donations.semester,
          storageMb: donations.storageMb,
          amount: donations.amount,
          poisha: bkashMessages.poisha,
        })
        .from(donations)
        .leftJoin(bkashMessages, eq(bkashMessages.trxId, donations.trxId))
        .where(and(eq(donations.id, id), eq(donations.state, "waiting")))
        .for("update", { of: donations });
      if (!row) return;
      if (
        purchaseName(row) &&
        received &&
        row.poisha !== null &&
        row.poisha !== row.amount * 100
      )
        throw new ActionError("The bKash amount does not match the price.");
      const arrived = row.poisha && Math.floor(row.poisha / 100);
      const [changed] = await tx
        .update(donations)
        .set({
          state: received ? "verified" : "refused",
          amount: (received && arrived) || row.amount,
          decidedBy: by,
          decidedAt: new Date(),
        })
        .where(eq(donations.id, id))
        .returning({
          id: donations.id,
          roll: donations.roll,
          amount: donations.amount,
          course: donations.course,
          semester: donations.semester,
          storageMb: donations.storageMb,
        });
      return changed;
    });
    if (!done) throw new ActionError("This payment was decided already.");
    await tellDonor(done, received);
  });

/** Puts a donation back among those to check, after a slip of the finger. */
export const reopenDonation = async (id: string) =>
  administrator(async () => {
    const db = getScheduleDb();
    const [row] = await db
      .update(donations)
      .set({ state: "waiting", decidedBy: null, decidedAt: null })
      .where(
        and(
          eq(donations.id, id),
          // Nobody is left to hear about it, or to send it again.
          notLike(donations.roll, "x%"),
          ne(donations.state, "waiting"),
          isNotNull(donations.decidedBy),
        ),
      )
      .returning({ roll: donations.roll });
    // The badge was given for money that may not be here after all.
    if (row && !(await hasPerks(row.roll)))
      await db
        .delete(studentBadges)
        .where(
          and(
            eq(studentBadges.roll, row.roll),
            eq(studentBadges.badge, "supporter"),
          ),
        );
  });

export const saveDonationNumber = async (input: string) =>
  administrator(async () => {
    // Without a number, donations are closed.
    const number = input.trim() ? read(numberInput, input) : null;
    await saveSettings({ number });
  });

/**
 * Whether a bKash message is enough. Turned on again, it is only for what comes
 * after: donations that wait already stay with the administrator.
 */
export const setAutoVerify = async (input: boolean) =>
  administrator(async () => {
    await saveSettings({ autoVerify: read(autoVerifyInput, input) });
  });

/** Makes the secret for the phone. This is the only time anybody sees it. */
export const newDonationSecret = async () =>
  administrator(async () => {
    const secret = "mw_" + randomBytes(24).toString("base64url");
    await saveSettings({
      secretHash: digest(secret),
      secretEnd: secret.slice(-4),
      heardAt: null,
    });
    return { secret };
  });

const saveSettings = (set: Partial<typeof donationSettings.$inferInsert>) =>
  getScheduleDb()
    .insert(donationSettings)
    .values({ id: 1, ...set })
    .onConflictDoUpdate({ target: donationSettings.id, set });

export const addDonationCost = async (input: {
  upgrade: string;
  amount: string;
}) =>
  administrator(async () => {
    const cost = read(costInput, input);
    await getScheduleDb().insert(donationCosts).values(cost);
  });

export const removeDonationCost = async (id: string) =>
  administrator(async () => {
    await getScheduleDb().delete(donationCosts).where(eq(donationCosts.id, id));
  });
