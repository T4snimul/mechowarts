import "server-only";
import { and, desc, eq, isNotNull, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { donations, storageSettings, wallPhotos } from "@/db/schema";
import { STORAGE_DEFAULTS, storageLimit } from "./rules";

type Db = Pick<ReturnType<typeof getScheduleDb>, "select">;

export async function loadStorageSettings(db: Db = getScheduleDb()) {
  const [row] = await db
    .select({
      freeMb: storageSettings.freeMb,
      packMb: storageSettings.packMb,
      packPrice: storageSettings.packPrice,
    })
    .from(storageSettings);
  return row ?? STORAGE_DEFAULTS;
}

const paidStorage = and(
  isNotNull(donations.storageMb),
  eq(donations.state, "verified"),
);

/** How much room the photos of a student take, and how much they have. */
export async function storageOf(roll: string, db: Db = getScheduleDb()) {
  const [settings, [used], [bought]] = await Promise.all([
    loadStorageSettings(db),
    db
      .select({
        bytes: sql<number>`coalesce(sum(${wallPhotos.bytes}), 0)`.mapWith(
          Number,
        ),
      })
      .from(wallPhotos)
      .where(eq(wallPhotos.roll, roll)),
    db
      .select({
        mb: sql<number>`coalesce(sum(${donations.storageMb}), 0)`.mapWith(
          Number,
        ),
      })
      .from(donations)
      .where(and(eq(donations.roll, roll), paidStorage)),
  ]);
  return {
    used: used.bytes,
    boughtMb: bought.mb,
    limit: storageLimit(settings.freeMb, bought.mb),
    settings,
  };
}
export type Storage = Awaited<ReturnType<typeof storageOf>>;

/** What the photos of everybody who pays nothing take together. */
export async function freeBytes(db: Db) {
  const [{ bytes }] = await db
    .select({
      bytes: sql<number>`coalesce(sum(${wallPhotos.bytes}), 0)`.mapWith(Number),
    })
    .from(wallPhotos)
    .where(
      sql`not exists (select 1 from ${donations} d where d.roll = ${wallPhotos.roll} and d.storage_mb is not null and d.state = 'verified')`,
    );
  return bytes;
}

/** The last payment of a student for storage. */
export async function lastStoragePayment(roll: string) {
  const [row] = await getScheduleDb()
    .select({
      id: donations.id,
      trxId: donations.trxId,
      state: donations.state,
      amount: donations.amount,
    })
    .from(donations)
    .where(and(eq(donations.roll, roll), isNotNull(donations.storageMb)))
    .orderBy(desc(donations.createdAt))
    .limit(1);
  return row;
}
