"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  FileText,
  Paperclip,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import Choice from "@/components/shared/choice";
import ConfirmAction from "@/components/shared/confirm-action";
import { useAskFirst } from "@/components/shared/use-ask-first";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  deleteSubmissionAction,
  saveSubmissionAction,
} from "@/lib/schedule/actions";
import {
  addDays,
  dayNameForDate,
  formatDateLabel,
  formatShortDate,
  formatTime12,
  startsIn,
  utcMilliseconds,
  weekStartFor,
} from "@/lib/schedule/dates";
import type {
  CourseSubmission,
  CourseType,
  SubmissionKind,
} from "@/lib/schedule/types";
import {
  fileSize,
  LONGEST_DETAILS,
  MOST_PDF_BYTES,
  MOST_PDFS,
  submissionFileHref,
  submissionKinds,
  UPLOAD_HEADER,
} from "@/lib/submissions/words";
import { cn } from "@/lib/utils";
import ActionError from "./action-error";
import { ResourceSection } from "./resource-section";
import TheirVersion from "./their-version";
import { useScheduleAction } from "./use-schedule-action";

type Editor = { courseId: string; semesterId: string; seriesCode: string };

const dueLabel = ({ dueDate, dueTime }: CourseSubmission) =>
  `${formatDateLabel(dueDate)}, ${formatTime12(dueTime)}`;

/** What the students of a course hand in, and until when. */
export default function CourseSubmissions({
  submissions,
  type,
  weeks = [],
  editor,
  now,
}: {
  submissions: CourseSubmission[];
  type: CourseType;
  /** The first day of each teaching week, for the editor. */
  weeks?: string[];
  /** Only for whoever runs the series. */
  editor?: Editor;
  /** In milliseconds, from the server. */
  now: number;
}) {
  const [editing, setEditing] = useState<CourseSubmission | "new" | null>(null);
  const action = useScheduleAction();
  const end = ({ dueDate, dueTime }: CourseSubmission) =>
    utcMilliseconds(dueDate, dueTime);
  const ahead = submissions.filter((submission) => end(submission) > now);
  const over = submissions.filter((submission) => end(submission) <= now);
  const row = (submission: CourseSubmission) => {
    const { id, kind, title, dueDate, details, files } = submission;
    const at = end(submission);
    const left = startsIn(now, { date: dueDate, startMs: at, endMs: at });
    return (
      <li key={id} className="flex items-start gap-x-4 py-4">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h3 className="text-base font-semibold wrap-anywhere">{title}</h3>
          <p className="text-muted-foreground text-sm tabular-nums">
            {submissionKinds[kind]} · {left ? "Due" : "Was due"}{" "}
            {dueLabel(submission)}
            {left && <span className="text-ink font-semibold"> · {left}</span>}
          </p>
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
        </div>
        {editor && (
          <div className="text-muted-foreground flex shrink-0">
            <Button
              variant="ghost"
              size="icon"
              title="Edit submission"
              aria-label={"Edit " + title}
              disabled={action.pending}
              onClick={() => {
                action.setError(null);
                setEditing(submission);
              }}
            >
              <Pencil />
            </Button>
            <ConfirmAction
              title="Delete this submission?"
              description={`“${title}” and its PDFs will be deleted for everyone, also from the calendar.`}
              confirm="Delete submission"
              onConfirm={() =>
                void action.run(() => deleteSubmissionAction({ ...editor, id }))
              }
            >
              <Button
                variant="ghost"
                size="icon"
                title="Delete submission"
                aria-label={"Delete " + title}
                className="hover:text-destructive"
                disabled={action.pending}
              >
                <Trash2 />
              </Button>
            </ConfirmAction>
          </div>
        )}
      </li>
    );
  };
  const list = (some: CourseSubmission[]) => (
    <ul className="border-line divide-line divide-y border-y">
      {some.map(row)}
    </ul>
  );
  return (
    <ResourceSection
      kind="submission"
      count={submissions.length}
      onAdd={
        editor
          ? () => {
              action.setError(null);
              setEditing("new");
            }
          : undefined
      }
    >
      <ActionError error={action.error} />
      {ahead.length ? (
        list(ahead)
      ) : (
        <p className="text-muted-foreground text-base">
          {over.length
            ? "Nothing to hand in right now."
            : editor
              ? "Nothing to hand in yet. What you add here is in everyone’s calendar too."
              : "Nothing to hand in yet. Assignments and their deadlines will appear here."}
        </p>
      )}
      {over.length > 0 && (
        <details className="group">
          <summary className="text-muted-foreground hover:text-ink flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base [&::-webkit-details-marker]:hidden">
            {over.length === 1
              ? "1 deadline is over"
              : `${over.length} deadlines are over`}
            <ChevronDown
              aria-hidden
              className="size-5 transition-transform group-open:rotate-180"
            />
          </summary>
          {list(over.toReversed())}
        </details>
      )}
      {editor && editing && (
        <SubmissionEditor
          editor={editor}
          submission={editing === "new" ? undefined : editing}
          submissions={submissions}
          weeks={weeks}
          kind={type === "lab" ? "report" : "assignment"}
          close={() => setEditing(null)}
        />
      )}
    </ResourceSection>
  );
}

/** Work is due on any day, also when there are no classes. */
const DAYS = [
  ["Sat", "Saturday"],
  ["Sun", "Sunday"],
  ["Mon", "Monday"],
  ["Tue", "Tuesday"],
  ["Wed", "Wednesday"],
  ["Thu", "Thursday"],
  ["Fri", "Friday"],
] as const;

/**
 * The day of a deadline, by its teaching week or by its date. Each changes the
 * other, and only the date is saved.
 */
function DeadlineDay({
  weeks,
  defaultValue,
}: {
  weeks: string[];
  defaultValue: string;
}) {
  const [date, setDate] = useState(defaultValue);
  /** A week or day that waits for the other one. */
  const [picked, setPicked] = useState({ week: "", day: "" });
  const start = date ? weekStartFor(date) : picked.week;
  const week = weeks.includes(start) ? start : "";
  const day = date ? dayNameForDate(date) : picked.day;
  function pick(start: string, day: string) {
    setPicked({ week: start, day });
    const offset = DAYS.findIndex(([name]) => name === day);
    if (start && offset >= 0) setDate(addDays(start, offset));
  }
  return (
    <>
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor="submission-week">Week</Label>
        <Choice
          id="submission-week"
          label="Week"
          className="w-full"
          placeholder={date ? "Not a teaching week" : "Choose a week"}
          value={week}
          options={weeks.map((week, index) => [
            week,
            `Week ${index + 1} · ${formatShortDate(week)}`,
          ])}
          onChange={(week) => pick(week, day)}
        />
      </div>
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor="submission-day">Day</Label>
        <Choice
          id="submission-day"
          label="Day"
          className="w-full"
          placeholder="Choose a day"
          value={day}
          options={[...DAYS]}
          onChange={(day) => pick(start, day)}
        />
      </div>
      <div className="grid min-w-0 gap-1.5">
        <Label htmlFor="submission-date">Date</Label>
        <Input
          id="submission-date"
          name="dueDate"
          type="date"
          required
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setPicked({ week: "", day: "" });
          }}
        />
      </div>
    </>
  );
}

function SubmissionEditor({
  editor,
  submission,
  submissions,
  weeks,
  kind,
  close,
}: {
  editor: Editor;
  submission?: CourseSubmission;
  /** As the page has them now. Somebody else may have changed this one. */
  submissions: CourseSubmission[];
  weeks: string[];
  /** What a new one is, most of the time. */
  kind: SubmissionKind;
  close: () => void;
}) {
  const router = useRouter();
  const action = useScheduleAction();
  const ask = useAskFirst(true, close);
  /** What this form knows as saved. A new one is, once only a PDF failed. */
  const [known, setKnown] = useState<
    { id: string; version: number } | undefined
  >(submission);
  /** The version that the last save knew. */
  const [sent, setSent] = useState<number>();
  const [removed, setRemoved] = useState<string[]>([]);
  const [added, setAdded] = useState<File[]>([]);
  const [refused, setRefused] = useState<string[]>([]);
  const [sending, setSending] = useState("");
  const latest = submissions.find(({ id }) => id === known?.id);
  const theirs =
    known && latest && latest.version > known.version ? latest : undefined;
  const kept = (latest ?? submission)?.files.filter(
    ({ id }) => !removed.includes(id),
  );
  const room = MOST_PDFS - (kept?.length ?? 0) - added.length;

  function choose(files: File[]) {
    const problems: string[] = [];
    const fine = files.filter((file) => {
      const problem =
        !/\.pdf$/i.test(file.name) && file.type !== "application/pdf"
          ? "is not a PDF."
          : file.size > MOST_PDF_BYTES
            ? "is over 4 MB. Make it smaller or split it."
            : "";
      if (problem) problems.push(file.name + " " + problem);
      return !problem;
    });
    if (fine.length > room)
      problems.push(`A submission can have ${MOST_PDFS} PDFs.`);
    setAdded([...added, ...fine.slice(0, room)]);
    setRefused(problems);
  }

  async function save(form: FormData) {
    const version = Math.max(known?.version ?? 0, latest?.version ?? 0);
    setSent(latest?.version);
    const get = (name: string) => String(form.get(name) ?? "");
    const result = await saveSubmissionAction({
      ...editor,
      ...(known && { id: known.id, version }),
      kind: get("kind") as SubmissionKind,
      title: get("title"),
      details: get("details"),
      dueDate: get("dueDate"),
      dueTime: get("dueTime"),
      removeFiles: removed,
    });
    if (!result.ok || !result.data) return result;
    const { id } = result.data;
    setKnown(result.data);
    setRemoved([]);
    // One after the other, so that they keep their order.
    for (const [index, file] of added.entries()) {
      setSending(`Adding PDF ${index + 1} of ${added.length}…`);
      const problem = await sendPdf(id, file);
      if (!problem) continue;
      setAdded(added.slice(index));
      setSending("");
      router.refresh();
      return {
        ok: false,
        error: `The submission is saved, but ${file.name} is not. ${problem}`,
      };
    }
    return result;
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!action.pending) ask.onOpenChange(open);
      }}
    >
      <DialogContent
        className="gap-4 overflow-y-auto sm:max-w-xl"
        onChange={ask.onChange}
      >
        {ask.question}
        <DialogHeader className="pr-8">
          <DialogTitle>
            {submission ? "Edit submission" : "Add submission"}
          </DialogTitle>
          <DialogDescription>
            Everyone in the series sees it here and in the calendar.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void action.run(() => save(form), close);
          }}
        >
          <div className="grid gap-1.5">
            <Label htmlFor="submission-title">Title</Label>
            <Input
              id="submission-title"
              name="title"
              required
              maxLength={160}
              autoComplete="off"
              defaultValue={submission?.title}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="submission-kind">What is it?</Label>
            <Choice
              id="submission-kind"
              name="kind"
              label="What is it?"
              className="w-full"
              defaultValue={submission?.kind ?? kind}
              options={Object.entries(submissionKinds).map(
                ([value, label]) =>
                  [
                    value,
                    value === "other" ? "Something else" : label,
                  ] as const,
              )}
            />
          </div>
          <fieldset className="grid gap-3 sm:grid-cols-2">
            <legend className="mb-3 text-base font-semibold">Deadline</legend>
            <DeadlineDay
              weeks={weeks}
              defaultValue={submission?.dueDate ?? ""}
            />
            <div className="grid min-w-0 gap-1.5">
              <Label htmlFor="submission-time">Time</Label>
              <Input
                id="submission-time"
                name="dueTime"
                type="time"
                required
                defaultValue={submission?.dueTime ?? "23:59"}
              />
            </div>
          </fieldset>
          <div className="grid gap-1.5">
            <Label htmlFor="submission-details">Details (optional)</Label>
            <Textarea
              id="submission-details"
              name="details"
              maxLength={LONGEST_DETAILS}
              placeholder="How and where to hand it in"
              defaultValue={submission?.details ?? ""}
            />
          </div>
          <fieldset className="grid gap-1.5" disabled={action.pending}>
            <legend className="mb-1.5 text-sm font-medium">
              PDFs (optional)
            </legend>
            {(!!kept?.length || added.length > 0) && (
              <ul className="border-line divide-line divide-y border-y">
                {kept?.map((file) => (
                  <FileRow
                    key={file.id}
                    name={file.name}
                    bytes={file.bytes}
                    remove={() => setRemoved([...removed, file.id])}
                  />
                ))}
                {added.map((file, index) => (
                  <FileRow
                    key={index + file.name}
                    name={file.name}
                    bytes={file.size}
                    remove={() => setAdded(added.filter((one) => one !== file))}
                  />
                ))}
              </ul>
            )}
            {room > 0 && (
              <label
                className={cn(
                  "border-dash has-focus-visible:ring-ring/40 text-action flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed px-4 text-base font-semibold has-focus-visible:ring-3",
                  action.pending && "pointer-events-none opacity-60",
                )}
              >
                <Paperclip aria-hidden className="size-4" />
                Choose PDFs
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  multiple
                  className="sr-only"
                  onChange={(event) => {
                    const files = [...(event.target.files ?? [])];
                    // The same file can be chosen again after it was removed.
                    event.target.value = "";
                    choose(files);
                  }}
                />
              </label>
            )}
            <p className="text-muted-foreground text-sm">
              Up to {MOST_PDFS}, each at most 4 MB.
            </p>
            {refused.map((text) => (
              <p
                key={text}
                role="alert"
                className="text-danger text-sm wrap-anywhere"
              >
                {text}
              </p>
            ))}
          </fieldset>
          {theirs && (
            <TheirVersion
              kind="submission"
              title={theirs.title}
              url={null}
              details={[
                submissionKinds[theirs.kind],
                "Due " + dueLabel(theirs),
                theirs.details,
              ]}
            />
          )}
          {/* Their version says it better, once it is here. */}
          <ActionError
            error={
              action.error?.stale && latest?.version !== sent
                ? null
                : action.error
            }
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={action.pending}
              >
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" size="sm" disabled={action.pending}>
              {action.pending ? sending || "Saving…" : "Save submission"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function FileRow({
  name,
  bytes,
  remove,
}: {
  name: string;
  bytes: number;
  remove: () => void;
}) {
  return (
    <li className="flex items-center gap-2 py-1 text-base">
      <FileText aria-hidden className="text-muted-foreground size-4 shrink-0" />
      <span className="min-w-0 flex-1 wrap-anywhere">{name}</span>
      <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
        {fileSize(bytes)}
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        title="Remove"
        aria-label={"Remove " + name}
        onClick={remove}
      >
        <X />
      </Button>
    </li>
  );
}

/** Sends one PDF. Says what went wrong, or nothing when it is there. */
async function sendPdf(submission: string, file: File) {
  const body = new FormData();
  body.set("submission", submission);
  body.set("file", file);
  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { [UPLOAD_HEADER]: "1" },
      body,
    });
    if (response.ok) return;
    const answer = await response.json().catch(() => null);
    return String(answer?.error ?? "Try again.");
  } catch {
    return "The connection was lost. Try again.";
  }
}
