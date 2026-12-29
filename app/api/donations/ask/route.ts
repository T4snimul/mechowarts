import { clock } from "@/lib/clock";
import { whatToAsk } from "@/lib/donations/ask";
import { loadDonations } from "@/lib/donations/data";
import { nextUpgrade } from "@/lib/donations/upgrades";
import { activeTimer } from "@/lib/focus/data";
import { guestMode } from "@/lib/guest-rules";
import { getScheduleAccess } from "@/lib/schedule/access";

const headers = { "Cache-Control": "private, no-store" };

/** Whether to ask this student for a donation, and for what. */
export async function GET() {
  if (guestMode()) return new Response(null, { status: 404 });
  const access = await getScheduleAccess();
  if (!access)
    return Response.json({ error: "Sign in again." }, { status: 401, headers });
  // Not while they focus. The next visit asks again.
  const { session } = await activeTimer(
    access.studentId.slice("student:".length),
  );
  if (session) return new Response(null, { status: 204, headers });
  const data = await loadDonations(access);
  const next = nextUpgrade(
    data.votes,
    data.costs.map(({ upgrade }) => upgrade),
  );
  return Response.json({ ask: whatToAsk(data, next, clock()) }, { headers });
}
