import type { SubmissionKind } from "@/lib/schedule/types";

/** What can be handed in, and how the calendar calls it. */
export const submissionKinds: Record<SubmissionKind, string> = {
  assignment: "Assignment",
  report: "Lab report",
  project: "Project",
  other: "Submission",
};

/** One PDF on its way to the server. Vercel stops a request at 4.5 MB. */
export const MOST_PDF_BYTES = 4 * 1024 * 1024;
export const MOST_PDFS = 5;
/** All PDFs together. 10 GB of storage is free in all, with photos and notes. */
export const MOST_BYTES = 1024 * 1024 * 1024;
export const LONGEST_DETAILS = 1000;
export const LONGEST_FILE_NAME = 160;
/** Sent with every PDF, so no other site can add one. */
export const UPLOAD_HEADER = "x-mechowarts-submissions";

/** Where a PDF is in the storage. */
export const submissionKey = (id: string) => "submissions/" + id;
/** Opens a PDF for whoever may see it. */
export const submissionFileHref = (id: string) =>
  "/api/submissions/files/" + id;

/** "240 KB" or "1.2 MB" */
export const fileSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? Math.max(1, Math.round(bytes / 1024)) + " KB"
    : (bytes / 1024 / 1024).toFixed(1) + " MB";
