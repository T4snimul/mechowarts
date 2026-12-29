import { eq } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { courses, semesters, submissionFiles, submissions } from "@/db/schema";
import { canEditSeries, canReadSeries } from "@/lib/schedule/access";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { fileLink, storageReady } from "@/lib/storage";
import { submissionKey } from "@/lib/submissions/words";

const headers = { "Cache-Control": "no-store" };
const refuse = (status: number, text: string) =>
  new Response(text, { status, headers });
const GONE = "This PDF is not here any more.";

/**
 * Opens a PDF for whoever can open its course. The storage sends the file
 * itself, so it does not count for the limits of Vercel.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    if (!z.uuid().safeParse(id).success) return refuse(404, GONE);
    const access = await getDashboardAccess();
    if (!access) return refuse(401, "Sign in to open this PDF.");
    if (!storageReady()) return refuse(404, GONE);
    const [place] = await getScheduleDb()
      .select({ series: semesters.seriesCode, state: semesters.state })
      .from(submissionFiles)
      .innerJoin(submissions, eq(submissions.id, submissionFiles.submissionId))
      .innerJoin(courses, eq(courses.id, submissions.courseId))
      .innerJoin(semesters, eq(semesters.id, courses.semesterId))
      .where(eq(submissionFiles.id, id));
    // A stranger learns nothing about what is there.
    if (
      !place ||
      !canReadSeries(access, place.series) ||
      (place.state === "draft" && !canEditSeries(access, place.series))
    )
      return refuse(404, GONE);
    return new Response(null, {
      status: 302,
      headers: { ...headers, Location: await fileLink(submissionKey(id)) },
    });
  } catch (error) {
    console.error(
      "Opening a PDF failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return refuse(500, "This PDF could not be opened. Try again.");
  }
}
