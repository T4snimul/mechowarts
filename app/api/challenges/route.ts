import { challengeOptions } from "@/lib/challenges/data";
import { getScheduleAccess } from "@/lib/schedule/access";

const headers = { "Cache-Control": "private, no-store" };

/** The courses and classmates to choose from in a new challenge. */
export async function GET() {
  const access = await getScheduleAccess();
  if (!access)
    return Response.json({ error: "Sign in again." }, { status: 401, headers });
  return Response.json(await challengeOptions(access), { headers });
}
