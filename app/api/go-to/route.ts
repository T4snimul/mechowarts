import { goToIndex } from "@/lib/go-to/data";
import { getScheduleAccess } from "@/lib/schedule/access";

const headers = { "Cache-Control": "private, no-store" };

/** What a student can jump to, for "Go to". It asks once it is opened. */
export async function GET() {
  const access = await getScheduleAccess();
  if (!access)
    return Response.json({ error: "Sign in again." }, { status: 401, headers });
  return Response.json(await goToIndex(access), { headers });
}
