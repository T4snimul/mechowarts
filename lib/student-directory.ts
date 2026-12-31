import "server-only";
import { clerkClient, type User } from "@clerk/nextjs/server";
import { and, asc, eq, inArray, isNotNull, sql, type SQL } from "drizzle-orm";
import { after } from "next/server";
import { getScheduleDb } from "@/db";
import { rollAccounts, studentDataLinks } from "@/db/schema";
import { photosFor, type Gender } from "@/lib/gender";
import { genders } from "@/lib/gender-data";
import { guestMode } from "@/lib/guest-rules";
import {
  STUDENT_EMAIL_REGEX,
  type StudentProfile,
} from "@/lib/student-session";

export function studentRoll(profile: StudentProfile) {
  const roll = profile.roll ?? profile.email.split("@")[0];
  if (!/^\d{2}08\d{3}$/.test(roll)) throw new Error("Invalid student roll.");
  return roll;
}

function clerkStudent(user: User) {
  const primary = user.primaryEmailAddress;
  if (
    user.banned ||
    user.locked ||
    primary?.verification?.status !== "verified" ||
    !STUDENT_EMAIL_REGEX.test(primary.emailAddress)
  )
    return null;
  const roll = primary.emailAddress.slice(0, 7);
  return {
    roll,
    name: user.fullName?.trim() || roll,
    image: user.imageUrl || null,
    id: user.id,
  };
}

export async function verifiedClerkStudent(roll: string) {
  if (guestMode()) return undefined;
  const client = await clerkClient();
  const result = await client.users.getUserList({
    emailAddress: [roll + "@student.ruet.ac.bd"],
    limit: 10,
  });
  return result.data
    .map(clerkStudent)
    .find((student) => student?.roll === roll);
}

export async function approvedRoll(roll: string) {
  const [row] = await getScheduleDb()
    .select({ id: rollAccounts.id })
    .from(rollAccounts)
    .where(
      and(eq(rollAccounts.roll, roll), isNotNull(rollAccounts.approvedBy)),
    );
  return row ? "roll:" + row.id : null;
}

const PAGE = 100;
// Returns everyone loaded so far, marked incomplete, if Clerk stops responding.
async function loadClerkStudents(): Promise<{
  students: NonNullable<ReturnType<typeof clerkStudent>>[];
  incomplete: boolean;
}> {
  if (guestMode()) return { students: [], incomplete: false };
  try {
    const client = await clerkClient();
    const page = (offset: number) =>
      client.users.getUserList({ limit: PAGE, offset, orderBy: "+created_at" });
    const first = await page(0);
    const rest = await Promise.allSettled(
      Array.from(
        { length: Math.max(0, Math.ceil(first.totalCount / PAGE) - 1) },
        (_, i) => page((i + 1) * PAGE),
      ),
    );
    const loaded = rest.flatMap((result) =>
      result.status === "fulfilled" ? [result.value] : [],
    );
    return {
      students: [first, ...loaded].flatMap(({ data }) =>
        data.flatMap((user) => clerkStudent(user) ?? []),
      ),
      incomplete: loaded.length < rest.length,
    };
  } catch {
    return { students: [], incomplete: true };
  }
}

// Names and photos change rarely, and every directory page and chat needs them.
// After a minute the next visit asks for them again, but shows the ones it has.
const FRESH_MS = 60_000;
const KEEP_MS = 60 * 60_000;
type ClerkList = { list: ReturnType<typeof loadClerkStudents>; at: number };
let cached: ClerkList | null = null;
let asking: Promise<void> | null = null;

/** Deletes the Google account of a student. One that is gone already is fine. */
export async function deleteClerkStudent(id: string) {
  const client = await clerkClient();
  try {
    await client.users.deleteUser(id);
  } catch (error) {
    if ((error as { status?: number }).status !== 404) throw error;
  }
  cached = null;
}
function clerkStudents(keep = KEEP_MS) {
  if (cached && cached.at + keep > Date.now()) {
    if (cached.at + FRESH_MS <= Date.now() && !asking) {
      const list = loadClerkStudents();
      asking = list.then(({ incomplete }) => {
        // A partial list is worse than one that is a little old.
        if (!incomplete) cached = { list, at: Date.now() };
        asking = null;
      });
      after(asking);
    }
    return cached.list;
  }
  const entry = { list: loadClerkStudents(), at: Date.now() };
  cached = entry;
  // Never remember a partial list: the next visit should try again.
  void entry.list.then(({ incomplete }) => {
    if (incomplete && cached === entry) cached = null;
  });
  return entry.list;
}

export interface RegisteredUser {
  roll: string;
  name: string;
  image: string | null;
  /** What the profile says, or else what they said when they signed up. */
  gender: Gender | null;
  google: boolean;
  account: {
    id: string;
    approved: boolean;
    /** It was approved once, so it has marks and messages behind it. */
    used: boolean;
    /** The roll has marks from another account, which this one would open. */
    shared: boolean;
  } | null;
}

/** Whether this account, or another one of the same roll, has been used. */
const linked = (same: SQL) =>
  // Drizzle drops the table from a column here, and both tables have a roll.
  sql<boolean>`exists(select 1 from ${studentDataLinks} link where link.roll = ${rollAccounts}.roll and link.account_id ${same} 'roll:' || ${rollAccounts}.id)`;

/**
 * Everyone with a Google or roll login, one row per roll. Pictures are only
 * those that the `viewer` may see.
 */
export async function registeredUsers(
  seriesCodes: string[] | null,
  viewer: string,
): Promise<{ users: RegisteredUser[]; incomplete: boolean }> {
  const [accounts, { students, incomplete }, known] = await Promise.all([
    getScheduleDb()
      .select({
        id: rollAccounts.id,
        roll: rollAccounts.roll,
        name: rollAccounts.fullName,
        gender: rollAccounts.gender,
        approvedBy: rollAccounts.approvedBy,
        used: linked(sql`=`),
        shared: linked(sql`<>`),
      })
      .from(rollAccounts)
      .where(
        seriesCodes ? inArray(rollAccounts.seriesCode, seriesCodes) : undefined,
      )
      .orderBy(asc(rollAccounts.roll)),
    // Whoever manages accounts needs to see somebody who just signed up.
    clerkStudents(FRESH_MS),
    genders(),
  ]);
  const photo = photosFor(viewer, known);
  const users = new Map<string, RegisteredUser>(
    accounts.map(({ id, roll, name, gender, approvedBy, used, shared }) => [
      roll,
      {
        roll,
        name,
        image: null,
        gender: known.get(roll) ?? gender,
        google: false,
        account: { id, approved: !!approvedBy, used, shared },
      },
    ]),
  );
  for (const { roll, name, image } of students) {
    if (seriesCodes && !seriesCodes.includes(roll.slice(0, 2))) continue;
    const existing = users.get(roll);
    users.set(roll, {
      roll,
      name: name === roll ? (existing?.name ?? roll) : name,
      image: photo(roll, image),
      gender: known.get(roll) ?? null,
      google: true,
      account: existing?.account ?? null,
    });
  }
  return {
    users: [...users.values()].sort((a, b) => a.roll.localeCompare(b.roll)),
    incomplete,
  };
}

/**
 * Everyone who can sign in. Pictures are only for a `viewer`, and only those
 * that this student may see. Leave it out where names are enough.
 */
export async function studentDirectory(viewer?: string) {
  const [rows, { students, incomplete }, known] = await Promise.all([
    getScheduleDb()
      .select({ roll: rollAccounts.roll, name: rollAccounts.fullName })
      .from(rollAccounts)
      .where(isNotNull(rollAccounts.approvedBy)),
    clerkStudents(),
    viewer ? genders() : new Map<string, Gender>(),
  ]);
  const photo = photosFor(viewer, known);
  const people = new Map<
    string,
    { roll: string; name: string; image: string | null }
  >(rows.map((row) => [row.roll, { ...row, image: null }]));
  for (const { roll, name, image } of students)
    people.set(roll, {
      roll,
      name: name === roll ? (people.get(roll)?.name ?? roll) : name,
      image: photo(roll, image),
    });
  return {
    people: [...people.values()].sort((a, b) => a.name.localeCompare(b.name)),
    incomplete,
  };
}
