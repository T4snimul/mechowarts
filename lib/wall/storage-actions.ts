"use server";

import { z } from "zod";
import { getScheduleDb } from "@/db";
import { storageSettings } from "@/db/schema";
import { pay } from "@/lib/course-access/pay";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { referenceInput } from "@/lib/notes/rules";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import type { StorageSettings } from "./rules";
import { loadStorageSettings } from "./storage";

const between = (what: string, most: number) => {
  const wrong = `${what} from 1 to ${most.toLocaleString("en")}.`;
  return z.int(wrong).min(1, wrong).max(most, wrong);
};
const settingsInput = z.object({
  freeMb: between("Give a whole number of free MB,", 10_000),
  packMb: between("Sell a whole number of MB,", 100_000),
  packPrice: between("Use a whole price in taka,", 100_000),
});

/** Buys more room for photos. It can be bought again and adds up. */
export async function buyStorage(
  /** What the student saw when they paid. */
  expected: Pick<StorageSettings, "packMb" | "packPrice">,
  transaction: string,
) {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    const trx = referenceInput.safeParse(transaction);
    if (!trx.success) throw new ActionError(trx.error.issues[0].message);
    const { packMb, packPrice } = await loadStorageSettings();
    if (packMb !== expected.packMb)
      throw new ActionError(
        "The offer changed. Check it before sending money.",
        true,
      );
    await pay(
      {
        roll: access.studentId.slice(8),
        storageMb: packMb,
        amount: packPrice,
        trxId: trx.data,
      },
      expected.packPrice,
    );
  });
}

export async function saveStorageSettings(input: StorageSettings) {
  return runAction(async (access) => {
    if (!access.isAdmin || guestMode())
      throw new ActionError("Only the administrator can change these.");
    const read = settingsInput.safeParse(input);
    if (!read.success) throw new ActionError(read.error.issues[0].message);
    await getScheduleDb()
      .insert(storageSettings)
      .values({ id: 1, ...read.data })
      .onConflictDoUpdate({ target: storageSettings.id, set: read.data });
  });
}
