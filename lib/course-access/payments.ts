import "server-only";
import { rollName } from "@/lib/deleted-roll";
import {
  and,
  count,
  desc,
  eq,
  ilike,
  inArray,
  not,
  or,
  sql,
} from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { courseDiscounts, donations } from "@/db/schema";
import { isDonation } from "@/lib/donations/donors";
import { studentDirectory } from "@/lib/student-directory";

const PAGE = 30;
const purchase = not(isDonation!);

/** Every payment for a course, a semester or storage, for the administrator only. */
export async function loadPayments(search: string, asked: number) {
  const db = getScheduleDb();
  const { people } = await studentDirectory();
  const names = new Map(people.map(({ roll, name }) => [roll, name]));
  const words = search.trim().toLowerCase();
  // These mean something else to the database.
  const like = "%" + words.replace(/[\\%_]/g, "\\$&") + "%";
  const rolls = people
    .filter(({ name }) => name.toLowerCase().includes(words))
    .map(({ roll }) => roll);
  const found = and(
    purchase,
    words
      ? or(
          ilike(donations.roll, like),
          ilike(donations.trxId, like),
          ilike(donations.course, like),
          sql`'semester ' || ${donations.semester} like ${like}`,
          sql`${donations.storageMb} is not null and 'storage' like ${like}`,
          rolls.length ? inArray(donations.roll, rolls) : undefined,
        )
      : undefined,
  );
  const [[{ total }], [arrived]] = await Promise.all([
    db.select({ total: count() }).from(donations).where(found),
    db
      .select({
        count: count(),
        taka: sql<number>`coalesce(sum(${donations.amount}), 0)::int`,
      })
      .from(donations)
      .where(and(purchase, eq(donations.state, "verified"))),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE));
  const page = Math.min(pages, Math.max(1, Math.trunc(asked) || 1));
  const rows = await db
    .select()
    .from(donations)
    .where(found)
    .orderBy(desc(donations.createdAt), donations.id)
    .limit(PAGE)
    .offset((page - 1) * PAGE);
  return {
    rows: rows.map((row) => ({
      ...row,
      name: names.get(row.roll) ?? rollName(row.roll),
    })),
    arrived,
    page,
    pages,
  };
}

export const loadCodes = () =>
  getScheduleDb()
    .select()
    .from(courseDiscounts)
    .orderBy(courseDiscounts.course, courseDiscounts.code);
