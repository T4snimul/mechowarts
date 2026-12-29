import { getScheduleAccess } from "@/lib/schedule/access";
import { ownCourses } from "@/lib/schedule/own-courses";

const headers = { "Cache-Control": "private, no-store" };

/** The student's own courses, for "Go to". It asks once it is opened. */
export async function GET() {
  const access = await getScheduleAccess();
  if (!access)
    return Response.json({ error: "Sign in again." }, { status: 401, headers });
  return Response.json(await ownCourses(access), { headers });
}
