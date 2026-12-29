import { timingSafeEqual } from "node:crypto";
import { and, eq, lt, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { bkashMessages, donations, donationSettings } from "@/db/schema";
import { matchDonation } from "@/lib/donations/match";
import {
  readBkash,
  readSms,
  SECRET_HEADER,
  TEST_TRX,
} from "@/lib/donations/rules";
import { guestMode } from "@/lib/guest-rules";
import { digest } from "@/lib/roll-credentials";

const MOST_BYTES = 64 * 1024;
/** How long money nobody wrote down stays in the list. */
const KEEP_MS = 90 * 24 * 60 * 60_000;

const answer = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/**
 * The phone with the bKash number sends its messages here. Whoever knows the
 * secret can say that money arrived, so nothing happens without it. The answers
 * are for whoever sets the phone up.
 */
export async function POST(request: Request) {
  try {
    if (guestMode()) return answer(404, { ok: false });
    const db = getScheduleDb();
    const [settings] = await db.select().from(donationSettings);
    if (!settings?.secretHash)
      return answer(503, {
        ok: false,
        error: "Make a secret on the Donate page first.",
      });
    const secret = request.headers.get(SECRET_HEADER)?.trim() ?? "";
    if (
      !timingSafeEqual(
        Buffer.from(digest(secret)),
        Buffer.from(settings.secretHash),
      )
    )
      return answer(401, {
        ok: false,
        error: `The header ${SECRET_HEADER} is missing or has another secret.`,
      });
    if (Number(request.headers.get("content-length")) > MOST_BYTES)
      return answer(413, { ok: false, error: "This is too long." });
    const messages = readSms((await request.text()).slice(0, MOST_BYTES));
    let saved = 0;
    let test = false;
    for (const message of messages) {
      const payment = readBkash(message);
      if (!payment) continue;
      if (payment.trxId === TEST_TRX) {
        test = true;
        continue;
      }
      await db.insert(bkashMessages).values(payment).onConflictDoNothing();
      // Also when it is here already: something may have failed in between.
      await matchDonation(payment.trxId);
      saved++;
    }
    await db
      .update(donationSettings)
      .set({ heardAt: new Date() })
      .where(eq(donationSettings.id, 1));
    await db
      .delete(bkashMessages)
      .where(
        and(
          lt(bkashMessages.createdAt, new Date(Date.now() - KEEP_MS)),
          sql`not exists (select 1 from ${donations} d where d.trx_id = ${bkashMessages.trxId})`,
        ),
      );
    return answer(200, {
      ok: true,
      saved,
      ...(test && { test: "The phone is connected." }),
      ...(!saved &&
        !test && {
          ignored: messages.length
            ? "Only messages from bKash about money received are kept."
            : "There was no message with a sender and a text in it.",
        }),
    });
  } catch (error) {
    console.error(
      "Reading a bKash message failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    // The apps on the phone try again after this.
    return answer(500, { ok: false, error: "Try again in a moment." });
  }
}
