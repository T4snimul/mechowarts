import "server-only";
import { sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import {
  bellNews,
  bkashMessages,
  donations,
  donationSettings,
} from "@/db/schema";
import { queuePush } from "@/lib/notifications/deliver";
import { taka } from "@/lib/notes/words";
import { DONATE } from "./rules";

/**
 * Verifies the donation with this transaction ID, if its message is here and
 * says the same amount. Call it after either of them was saved: whichever comes
 * last finds the other one. While auto verification is off it does nothing, and
 * the donation waits for the administrator.
 */
export async function matchDonation(trxId: string) {
  const { rows } = await getScheduleDb().execute<{
    id: string;
    roll: string;
    amount: number;
  }>(sql`
    update ${donations} d set state = 'verified', decided_at = now()
    from ${bkashMessages} m
    where d.trx_id = ${trxId} and m.trx_id = d.trx_id
      and d.state = 'waiting' and m.poisha = d.amount * 100
      and not exists (select 1 from ${donationSettings} s where not s.auto_verify)
    returning d.id, d.roll, d.amount`);
  for (const row of rows) await tellDonor(row, true);
  return rows.length > 0;
}

export async function tellDonor(
  { id, roll, amount }: { id: string; roll: string; amount: number },
  received: boolean,
) {
  const news = received
    ? {
        title: `Thank you for ${taka(amount)}`,
        body: "Your donation arrived. You can now vote for what we upgrade first.",
      }
    : {
        title: "We did not find your donation",
        body: "Check the transaction ID in your bKash message and send it again.",
      };
  const subject = "donation:" + id;
  await getScheduleDb()
    .insert(bellNews)
    .values({ roll, subject, href: DONATE, ...news });
  queuePush(
    { kind: "roll", roll },
    { ...news, url: DONATE, tag: subject, kind: "donation" },
  );
}
