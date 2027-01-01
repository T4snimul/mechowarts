"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
      {mark && <SubmissionStatus title={title} mark={mark} />}
    </>
  );
}

const labels = {
  todo: "To Do",
  ready: "To Submit",
  submitted: "Submitted",
} as const;

export function SubmissionStatus({
  title,
  mark,
  onSubmitted,
}: {
  title: string;
  mark: SubmittedMark;
  onSubmitted?: () => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<SubmittedMark["status"]>();
  if (draft !== undefined && !pending && draft === mark.status)
    setDraft(undefined);

  async function save(status: string) {
    if (status !== "todo" && status !== "ready" && status !== "submitted")
      return;
    const previous = draft;
    setDraft(status);
    setPending(true);
    setError("");
    const result = await markSubmittedAction({ ...mark, status }).catch(() => ({
      ok: false,
      error: undefined,
    }));
    setPending(false);
    if (!result.ok) {
      setDraft(previous);
      setError(result.error ?? "Could not save this. Try again.");
      return;
    }
    if (status === "submitted") onSubmitted?.();
    router.refresh();
  }
  return (
    <div className="flex flex-col items-start gap-1">
      <Select
        value={draft ?? mark.status}
        onValueChange={save}
        disabled={pending}
      >
        <SelectTrigger aria-label={`Status for ${title}`} className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          {Object.entries(labels).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && (
        <p role="alert" className="text-danger text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
