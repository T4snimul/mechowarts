import { sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { studentPresence } from "@/db/schema";
import { viewer } from "@/lib/chat/queries";

/**
 * Keeps a student online in Chat. A route instead of a server action: actions
 * run one at a time, so the first press on a page would have to wait for it.
 */
export async function POST() {
  const roll = await viewer().catch(() => null);
  if (!roll) return new Response(null, { status: 401 });
  await getScheduleDb()
    .insert(studentPresence)
    .values({ roll })
    .onConflictDoUpdate({
      target: studentPresence.roll,
      set: { seenAt: sql`now()` },
    });
  return new Response(null, { status: 204 });
}
