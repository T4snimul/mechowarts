"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Submission, SubmittedMark } from "@/lib/schedule/types";
import { markSubmittedAction } from "@/lib/submissions/mark-action";
import { fileSize, submissionFileHref } from "@/lib/submissions/words";

/** What to hand in: the details, the PDFs, and whether the student did it. */
export default function SubmissionDetails({
  submission: { title, details, files, mark },
}: {
  submission: Pick<Submission, "title" | "details" | "files" | "mark">;
}) {
  return (
    <>
      {details && (
        <p className="max-w-prose text-base wrap-anywhere whitespace-pre-line">
          {details}
        </p>
      )}
      {files.length > 0 && (
        <ul aria-label={"PDFs of " + title}>
          {files.map((file) => (
            <li key={file.id}>
              <a
                href={submissionFileHref(file.id)}
                target="_blank"
                rel="noreferrer"
                className="text-action flex w-fit items-center gap-2 py-1 text-base hover:underline max-lg:min-h-11"
              >
                <FileText aria-hidden className="size-4 shrink-0" />
                <span className="min-w-0 wrap-anywhere">{file.name}</span>
                <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
                  {fileSize(file.bytes)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {mark && <MyStatus title={title} mark={mark} />}
    </>
  );
}

/** Only the student sees it, and only they change it. */
function MyStatus({ title, mark }: { title: string; mark: SubmittedMark }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  /** Shows at once, and gives way once the refreshed page agrees. */
  const [draft, setDraft] = useState<boolean>();
  const [error, setError] = useState("");
  if (draft !== undefined && !pending && draft === mark.submitted)
    setDraft(undefined);
  const submitted = draft ?? mark.submitted;

  async function toggle() {
    const next = !submitted;
    setError("");
    setPending(true);
    setDraft(next);
    const result = await markSubmittedAction({
      ...mark,
      submitted: next,
    }).catch(() => ({ ok: false, error: undefined }));
    if (result.ok) router.refresh();
    else {
      setDraft(undefined);
      setError(result.error ?? "Could not save this. Try again.");
    }
    setPending(false);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
      <p
        role="status"
        className={
          submitted
            ? "flex items-center gap-1.5 font-semibold"
            : "text-muted-foreground"
        }
      >
        {submitted && <Check aria-hidden className="text-action size-4" />}
        {submitted ? "You submitted it" : "Not submitted yet"}
      </p>
      <Button
        variant={submitted ? "ghost" : "outline"}
        size="sm"
        disabled={pending}
        aria-label={
          submitted
            ? `Mark ${title} as not submitted`
            : `Mark ${title} as submitted`
        }
        onClick={() => void toggle()}
      >
        {submitted ? "Undo" : "Mark as submitted"}
      </Button>
      {error && (
        <p role="alert" className="text-danger w-full text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
