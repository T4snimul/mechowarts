import { focusingNow } from "@/lib/focus/data";
import { getScheduleAccess } from "@/lib/schedule/access";

const headers = { "Cache-Control": "private, no-store" };

/** Who else of the student's series is focusing now, for the timer page. */
export async function GET() {
  const access = await getScheduleAccess();
  if (!access)
    return Response.json({ error: "Sign in again." }, { status: 401, headers });
  const now = new Date();
  const people = await focusingNow(
    { series: access.ownSeries, roll: access.studentId.slice(8) },
    now,
  );
  return Response.json({ people, now: now.getTime() }, { headers });
}
