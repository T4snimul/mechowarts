import "server-only";
import { getScheduleDb } from "@/db";
import { donations, donationSettings } from "@/db/schema";
import { matchDonation } from "@/lib/donations/match";
import { ActionError } from "@/lib/schedule/run-action";

/** Writes down a payment for a course, a semester or storage. */
export async function pay(
  payment: Omit<typeof donations.$inferInsert, "hidden">,
  /** The price the student saw. */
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
