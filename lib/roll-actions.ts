"use server";
import { z } from "zod";
import { randomBytes } from "node:crypto";
import { and, eq, inArray, lt, or, sql } from "drizzle-orm";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getScheduleDb } from "@/db";
import {
  rollAccounts,
  rollAttempts,
  rollSessions,
  series,
  googleCalendarPeople,
  pushSubscriptions,
  studentDataLinks,
  studentRoles,
} from "@/db/schema";
import { eraseStudent } from "@/lib/account-erase";
import { deleteFiles } from "@/lib/storage";
import { isGender } from "@/lib/gender";
import { firstGender } from "@/lib/gender-data";
import { queuePerson } from "@/lib/google-calendar/sync";
import { forgetWaitingNews, tellWaitingBuyers } from "@/lib/notes/buyers";
import { getScheduleAccess, noAccessReason } from "@/lib/schedule/access";
import { isAdminRoll, isScheduleAdminEmail } from "@/lib/schedule/config";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import type { ActionResult } from "@/lib/schedule/types";
import {
  digest,
  hashPassword,
  matchesPassword,
  rollPattern,
} from "./roll-credentials";
import { guestMode, NOT_FOR_GUESTS } from "./guest-rules";
import {
  ADMIN_PASSWORD_LENGTH,
  decisionIssue,
  ownAdminApproval,
  PASSWORD_LENGTH,
  type RollDecision,
} from "./roll-rules";
import { rollCookie } from "./roll-session";
import {
  deleteClerkStudent,
  studentRoll,
  verifiedClerkStudent,
} from "./student-directory";
import { getStudentSession } from "./student-session";
import { wayBack } from "./way-back";

async function allowAttempt(roll: string, limit = 8) {
  const db = getScheduleDb();
  const expires = sql`now() + interval '15 minutes'`;
  const [row] = await db
    .insert(rollAttempts)
    .values({ roll, attempts: 1, until: expires })
    .onConflictDoUpdate({
      target: rollAttempts.roll,
      set: {
        attempts: sql`case when ${rollAttempts.until} <= now() then 1 else ${rollAttempts.attempts}+1 end`,
        until: sql`case when ${rollAttempts.until} <= now() then ${expires} else ${rollAttempts.until} end`,
      },
    })
    .returning({ attempts: rollAttempts.attempts });
  return row.attempts <= limit;
}

const passwordRule = (least = PASSWORD_LENGTH) =>
  `Use a password between ${least} and 128 characters.`;
const NO_SERIES = "Your series has not been set up yet.";
const badLength = ({ length }: string, least = PASSWORD_LENGTH) =>
  length < least || length > 128;

/** The new password of a form, or why it can't be used. */
function newPassword(form: FormData, least?: number) {
  const password = form.get("password");
  if (typeof password !== "string" || badLength(password, least))
    return { issue: passwordRule(least) };
  return password === form.get("confirm")
    ? { password }
    : { issue: "The passwords do not match." };
}

async function hasSeries(code: string) {
  const [configured] = await getScheduleDb()
    .select({ code: series.code })
    .from(series)
    .where(eq(series.code, code));
  return !!configured;
}

export async function rollLogin(
  _previous: string,
  form: FormData,
): Promise<string> {
  if (guestMode()) return NOT_FOR_GUESTS;
  const roll = String(form.get("roll") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const fullName = String(form.get("fullName") ?? "").trim();
  const gender = form.get("gender");
  const register = form.get("mode") === "register";
  if (!rollPattern.test(roll))
    return "Enter a seven-digit Mechatronics roll number.";
  if (badLength(password)) return passwordRule();
  if (register && (fullName.length < 2 || fullName.length > 100))
    return "Enter your full name.";
  if (register && !isGender(gender)) return "Choose male or female.";
  try {
    const db = getScheduleDb();
    const seriesCode = roll.slice(0, 2);
    if (!(await hasSeries(seriesCode))) return NO_SERIES;
    if (!(await allowAttempt(roll)))
      return "Too many attempts. Try again in 15 minutes.";
    let account: { id: string; passwordHash?: string };
    if (register) {
      const [created] = await db
        .insert(rollAccounts)
        .values({
          roll,
          seriesCode,
          fullName,
          gender: isGender(gender) ? gender : null,
          passwordHash: await hashPassword(password),
        })
        .onConflictDoNothing()
        .returning({ id: rollAccounts.id });
      if (!created) return "This roll is already registered. Sign in instead.";
      account = { id: created.id };
    } else {
      const [existing] = await db
        .select()
        .from(rollAccounts)
        .where(eq(rollAccounts.roll, roll));
      if (
        !(await matchesPassword(password, existing?.passwordHash)) ||
        !existing
      )
        return "Incorrect roll number or password.";
      account = existing;
    }
    const token = randomBytes(32).toString("base64url");
    const expires = new Date(Date.now() + 7 * 86400000);
    await db.transaction(async (tx) => {
      if (account.passwordHash) {
        const [current] = await tx
          .select({ hash: rollAccounts.passwordHash })
          .from(rollAccounts)
          .where(eq(rollAccounts.id, account.id))
          .for("update");
        if (current?.hash !== account.passwordHash)
          throw new Error("Credentials changed");
      }
      await tx.delete(rollSessions).where(lt(rollSessions.expires, new Date()));
      await tx
        .insert(rollSessions)
        .values({ accountId: account.id, digest: digest(token), expires });
      await tx
        .delete(rollAttempts)
        .where(
          or(eq(rollAttempts.roll, roll), lt(rollAttempts.until, new Date())),
        );
    });
    // Remember the last successful account so its greeting skips the lookup
    // limit and shows while approval is pending.
    (await cookies()).set(rollCookie + "-welcome", account.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 86400,
    });
    (await cookies()).set(rollCookie, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires,
    });
  } catch {
    return "Unable to sign in right now. Please try again.";
  }
  redirect(wayBack(form.get("back")));
}
// Caps name lookups per network so the student list is slow to enumerate.
// The "~" prefix keeps these keys apart from rolls in the 7-character column.
async function allowGreeting() {
  const jar = await headers();
  const address = jar.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  return allowAttempt("~" + digest("greeting:" + address).slice(0, 6), 30);
}

// Two-part names use the first part. Longer names use the second, since the
// first is often a prefix such as "Md.".
function shortName(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts.length > 2 ? parts[1] : parts[0];
}

export interface RollLookup {
  /**
   * What to show next: a password box, the Google button, the form for a new
   * account, or a note that this series is not set up yet.
   */
  next: "password" | "google" | "register" | "closed";
  name: string | null;
  image: string | null;
}

// Public by design: anyone who enters a roll learns how that student signs in,
// and sees their short name. Return nothing else here, and never a name that is
// still unapproved, except to the browser that registered it. Nobody knows who
// is asking, so the photo is only for a browser that signed in with this roll.
export async function lookupRoll(roll: string): Promise<RollLookup | null> {
  if (guestMode()) return null;
  if (typeof roll !== "string" || !rollPattern.test(roll)) return null;
  const db = getScheduleDb();
  const [[account], configured] = await Promise.all([
    db
      .select({
        id: rollAccounts.id,
        fullName: rollAccounts.fullName,
        approvedBy: rollAccounts.approvedBy,
      })
      .from(rollAccounts)
      .where(eq(rollAccounts.roll, roll)),
    hasSeries(roll.slice(0, 2)),
  ]);
  const remembered =
    !!account &&
    (await cookies()).get(rollCookie + "-welcome")?.value === account.id;
  // Past the limit we still say how to sign in, so a busy campus network never
  // locks anyone out. Only the name and photo go missing.
  const named = remembered || (await allowGreeting());
  const google = named
    ? await verifiedClerkStudent(roll).catch(() => null)
    : null;
  const rollName =
    named && account && (remembered || account.approvedBy)
      ? account.fullName
      : null;
  // Clerk students without a name fall back to their roll number.
  const name =
    (google && google.name !== roll ? google.name : null) ?? rollName;
  return {
    next: account
      ? "password"
      : google
        ? "google"
        : configured
          ? "register"
          : "closed",
    name: name && shortName(name),
    image: (remembered && google?.image) || null,
  };
}
export async function rollLogout() {
  const jar = await cookies();
  const token = jar.get(rollCookie)?.value;
  if (token)
    await getScheduleDb()
      .delete(rollSessions)
      .where(eq(rollSessions.digest, digest(token)));
  jar.delete(rollCookie);
  redirect("/sign-in");
}
/**
 * Approves, revokes or rejects an account of the reviewer's series.
 * Whoever registers the roll next must not get its role, so that goes with the
 * account, unless the student can still sign in with Google.
 */
export async function reviewRoll(input: {
  id: string;
  decision: RollDecision;
}): Promise<ActionResult> {
  return runAction(async (access) => {
    if (!access.editableSeries.length)
      throw new ActionError("You cannot review this request.");
    const id = z.uuid().safeParse(input.id);
    if (!id.success) throw new ActionError("Invalid account.");
    const { decision } = input;
    const mine = eq(rollAccounts.id, id.data);
    const left = await getScheduleDb().transaction(async (tx) => {
      const [account] = await tx
        .select({
          roll: rollAccounts.roll,
          gender: rollAccounts.gender,
          approvedBy: rollAccounts.approvedBy,
        })
        .from(rollAccounts)
        .where(
          and(mine, inArray(rollAccounts.seriesCode, access.editableSeries)),
        )
        .for("update");
      // The page offers only what was possible when it was loaded, so either of
      // these means that somebody else has decided meanwhile.
      if (!account)
        throw new ActionError("This account is not here any more.", true);
      const [used] = await tx
        .select({ roll: studentDataLinks.roll })
        .from(studentDataLinks)
        .where(eq(studentDataLinks.accountId, "roll:" + id.data));
      const issue = decisionIssue(
        decision,
        { approved: !!account.approvedBy, used: !!used },
        { own: access.studentId === "student:" + account.roll },
      );
      if (issue) throw new ActionError(issue, true);
      if (decision === "approve") {
        await tx
          .update(rollAccounts)
          .set({ approvedBy: access.userId })
          .where(mine);
        // Until now it could have been anybody's answer.
        if (account.gender) await firstGender(tx, account.roll, account.gender);
        await forgetWaitingNews(tx, account.roll);
        return;
      }
      // Marks and messages belong to the roll number, so they stay either way.
      if (decision === "revoke") {
        await tx.update(rollAccounts).set({ approvedBy: null }).where(mine);
        await tx
          .delete(rollSessions)
          .where(eq(rollSessions.accountId, id.data));
        await tellWaitingBuyers(tx, account.roll);
      } else {
        const role = eq(studentRoles.roll, account.roll);
        const [held] = await tx.select().from(studentRoles).where(role);
        if (held) {
          const google = await verifiedClerkStudent(account.roll).catch(
            () => null,
          );
          if (google === null)
            throw new ActionError(
              "Could not check if this student also uses Google. Please try again.",
            );
          if (!google) await tx.delete(studentRoles).where(role);
        }
        await tx.delete(rollAccounts).where(mine);
      }
      await tx
        .delete(pushSubscriptions)
        .where(eq(pushSubscriptions.roll, account.roll));
      await tx
        .update(googleCalendarPeople)
        .set({ email: null, updatedAt: new Date() })
        .where(eq(googleCalendarPeople.roll, account.roll));
      return account.roll;
    });
    // They can't read the calendar of their half any more either.
    if (left) queuePerson(left);
    revalidatePath("/dashboard/admin/roll-access");
    return undefined;
  });
}
/**
 * Deletes every login of a roll, and erases what belongs to it. When any part
 * fails, the database is as before and it can be tried again.
 */
async function removeAccount(roll: string) {
  // Asked first, so nothing is gone yet when Clerk can't be reached.
  const google = await verifiedClerkStudent(roll).catch(() => null);
  if (google === null)
    throw new ActionError(
      "Could not check the Google account. Nothing was deleted. Please try again.",
    );
  await getScheduleDb().transaction(async (tx) => {
    const files = await eraseStudent(tx, roll, google?.id);
    if (files.length) await deleteFiles(files);
    // Last, because nothing brings it back.
    if (google)
      await deleteClerkStudent(google.id).catch(() => {
        throw new ActionError(
          "The Google account could not be deleted. Please try again.",
        );
      });
  });
  // They can't read the calendar of their half any more either.
  queuePerson(roll);
}

/** The administrator deletes the account of a student. */
export async function deleteAccount(roll: string): Promise<ActionResult> {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    if (!access.isAdmin)
      throw new ActionError("Only the administrator can delete an account.");
    if (!rollPattern.test(roll)) throw new ActionError("Invalid account.");
    if (isAdminRoll(roll) || access.studentId === "student:" + roll)
      throw new ActionError("The administrator’s account can’t be deleted.");
    await removeAccount(roll);
    revalidatePath("/dashboard/admin/roll-access");
    return undefined;
  });
}

/** A student deletes their own account. They type their roll to be sure. */
export async function deleteOwnAccount(typed: string): Promise<ActionResult> {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    const roll = access.studentId.slice("student:".length);
    if (isAdminRoll(roll))
      throw new ActionError("The administrator’s account can’t be deleted.");
    if (typeof typed !== "string" || typed.trim() !== roll)
      throw new ActionError("Type your own roll number to delete the account.");
    await removeAccount(roll);
    const jar = await cookies();
    jar.delete(rollCookie);
    jar.delete(rollCookie + "-welcome");
    // The token of Google stays good for a minute after its account is gone.
    for (const { name } of jar.getAll())
      if (/^__(session|client_uat)(_|$)/.test(name)) jar.delete(name);
    return undefined;
  });
}

export async function resetRollPassword(form: FormData) {
  const access = await getScheduleAccess();
  if (!access) return noAccessReason();
  if (!access.isAdmin || !access.editableSeries.length)
    return "Only administrators can reset passwords.";
  const id = z.string().uuid().safeParse(form.get("id"));
  if (!id.success) return "Invalid account.";
  const { password, issue } = newPassword(form);
  if (!password) return issue!;
  try {
    const passwordHash = await hashPassword(password);
    return await getScheduleDb().transaction(async (tx) => {
      const [updated] = await tx
        .update(rollAccounts)
        .set({ passwordHash })
        .where(
          and(
            eq(rollAccounts.id, id.data),
            inArray(rollAccounts.seriesCode, access.editableSeries),
          ),
        )
        .returning({ id: rollAccounts.id, roll: rollAccounts.roll });
      if (!updated) return "Account unavailable. Refresh the list.";
      if (
        isAdminRoll(updated.roll) &&
        badLength(password, ADMIN_PASSWORD_LENGTH)
      )
        throw new ActionError(passwordRule(ADMIN_PASSWORD_LENGTH));
      await tx
        .delete(rollSessions)
        .where(eq(rollSessions.accountId, updated.id));
      return "";
    });
  } catch (error) {
    if (error instanceof ActionError) return error.message;
    return "Unable to reset the password. Please try again.";
  }
}

/**
 * A student who is signed in with Google chooses a password for their roll.
 * Google has checked whose roll it is, so nobody has to approve it. An account
 * that somebody else asked for with this roll becomes theirs, and whoever was
 * signed in to it is signed out. The administrator's opens Admin too, so it has
 * to be longer.
 */
export async function setOwnPassword(form: FormData): Promise<string> {
  if (guestMode()) return NOT_FOR_GUESTS;
  const session = await getStudentSession();
  if (!session?.allowed || !session.profile) return noAccessReason();
  const { profile } = session;
  if (profile.roll) return "Sign in with Google to choose a new password.";
  const admin = isScheduleAdminEmail(profile.email);
  const { password, issue } = newPassword(
    form,
    admin ? ADMIN_PASSWORD_LENGTH : undefined,
  );
  if (!password) return issue!;
  const roll = studentRoll(profile);
  const seriesCode = roll.slice(0, 2);
  // The email stands in for the name of somebody who has none at Google.
  const fullName =
    profile.fullName === profile.email ? roll : profile.fullName.slice(0, 100);
  try {
    if (!(await hasSeries(seriesCode))) return NO_SERIES;
    const passwordHash = await hashPassword(password);
    await getScheduleDb().transaction(async (tx) => {
      const [account] = await tx
        .insert(rollAccounts)
        .values({
          roll,
          seriesCode,
          fullName,
          passwordHash,
          approvedBy: admin ? ownAdminApproval(profile.id) : profile.id,
        })
        .onConflictDoUpdate({
          target: rollAccounts.roll,
          set: {
            passwordHash,
            // The name in a request that nobody approved can be anybody's.
            fullName: sql`case when ${rollAccounts.approvedBy} is null then excluded.full_name else ${rollAccounts.fullName} end`,
            gender: sql`case when ${rollAccounts.approvedBy} is null then null else ${rollAccounts.gender} end`,
            approvedBy: admin
              ? sql`excluded.approved_by`
              : sql`coalesce(${rollAccounts.approvedBy}, excluded.approved_by)`,
          },
        })
        .returning({ id: rollAccounts.id });
      await tx
        .delete(rollSessions)
        .where(eq(rollSessions.accountId, account.id));
      // Wrong guesses at the old password do not lock them out of the new one.
      await tx.delete(rollAttempts).where(eq(rollAttempts.roll, roll));
    });
  } catch {
    return "Unable to save the password. Please try again.";
  }
  revalidatePath("/dashboard/profile");
  return "";
}
