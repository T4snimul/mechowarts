import { randomUUID } from "node:crypto";
import { and, eq, ne, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import { courses, semesters, submissionFiles, submissions } from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { canEditSeries, noAccessReason } from "@/lib/schedule/access";
import { getDashboardAccess } from "@/lib/schedule/dashboard-access";
import { deleteFiles, saveFile, storageReady } from "@/lib/storage";
import {
  LONGEST_FILE_NAME,
  MOST_BYTES,
  MOST_PDF_BYTES,
  MOST_PDFS,
  submissionKey,
  UPLOAD_HEADER,
} from "@/lib/submissions/words";

const refuse = (status: number, error: string) =>
  Response.json({ error }, { status });

/** Without what could break the line of a header, and short enough to keep. */
function cleanName(name: string) {
  const plain = name
    .replace(/[\p{Cc}\p{Cs}]/gu, "")
    .replace(/\.pdf$/i, "")
    .trim()
    .slice(0, LONGEST_FILE_NAME - 4);
  return (plain || "Submission") + ".pdf";
}

/** Adds one PDF to a submission. */
export async function POST(request: Request) {
  try {
    const access = await getDashboardAccess();
    if (!access) return refuse(401, await noAccessReason());
    if (guestMode()) return refuse(403, NOT_FOR_GUESTS);
    if (!storageReady())
      return refuse(503, "PDFs can’t be saved yet. Tell the administrator.");
    if (!request.headers.get(UPLOAD_HEADER))
      return refuse(403, "Add PDFs from the page of a course.");
    if (Number(request.headers.get("content-length")) > MOST_PDF_BYTES * 1.05)
      return refuse(413, "This PDF is over 4 MB.");
    const form = await request.formData();
    const submissionId = String(form.get("submission") ?? "");
    const file = form.get("file");
    if (!z.uuid().safeParse(submissionId).success)
      return refuse(404, "Somebody deleted this submission meanwhile.");
    if (!(file instanceof File)) return refuse(400, "Choose a PDF.");
    if (file.size > MOST_PDF_BYTES)
      return refuse(413, "This PDF is over 4 MB.");

    const db = getScheduleDb();
    const [place] = await db
      .select({ series: semesters.seriesCode, semesterId: semesters.id })
      .from(submissions)
      .innerJoin(courses, eq(courses.id, submissions.courseId))
      .innerJoin(semesters, eq(semesters.id, courses.semesterId))
      .where(
        and(
          eq(submissions.id, submissionId),
          eq(submissions.removed, false),
          ne(semesters.state, "archived"),
        ),
      );
    if (!place)
      return refuse(404, "Somebody deleted this submission meanwhile.");
    if (!canEditSeries(access, place.series))
      return refuse(403, "You can only add PDFs for your assigned series.");

    const data = Buffer.from(await file.arrayBuffer());
    // Readers allow a few bytes before the mark of a PDF.
    if (!data.subarray(0, 1024).includes("%PDF-"))
      return refuse(415, "This is not a PDF.");
    const id = randomUUID();
    const key = submissionKey(id);
    const name = cleanName(file.name);
    let added = false;
    try {
      await saveFile(key, data, "application/pdf", name);
      const full = await db.transaction(async (tx) => {
        // One at a time, so two uploads can't both take the last free place.
        await tx.execute(
          sql`select pg_advisory_xact_lock(hashtext('submissions'))`,
        );
        const [used] = await tx
          .select({
            bytes:
              sql<number>`coalesce(sum(${submissionFiles.bytes}), 0)`.mapWith(
                Number,
              ),
            here: sql<number>`count(*) filter (where ${eq(submissionFiles.submissionId, submissionId)})`.mapWith(
              Number,
            ),
          })
          .from(submissionFiles);
        if (used.here >= MOST_PDFS)
          return `A submission can have ${MOST_PDFS} PDFs. Remove one first.`;
        if (used.bytes + data.length > MOST_BYTES)
          return "There is no room for more PDFs right now. Tell the administrator.";
        await tx
          .insert(submissionFiles)
          .values({ id, submissionId, name, bytes: data.length });
        // The opened calendar shows it, and keeps the semester until then.
        await tx
          .update(semesters)
          .set({ version: sql`${semesters.version} + 1` })
          .where(eq(semesters.id, place.semesterId));
      });
      if (full) return refuse(409, full);
      added = true;
    } finally {
      if (!added) await deleteFiles([key]).catch(() => {});
    }
    return Response.json({ ok: true });
  } catch (error) {
    console.error(
      "Adding a PDF failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return refuse(500, "This PDF could not be saved.");
  }
}
