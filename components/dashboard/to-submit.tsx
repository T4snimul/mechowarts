"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import FoldSection from "@/components/shared/fold";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import {
  formatDateLabel,
  formatTime12,
  startsIn,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import type { Assessment } from "@/lib/schedule/overview";
import type { SubmittedMark } from "@/lib/schedule/types";
import { markSubmittedAction } from "@/lib/submissions/mark-action";
import { useNow } from "@/lib/use-now";

/** More than this fold away, so the classes stay in sight. */
const SHOWN = 3;

/**
 * What the student still has to hand in: what is over first, the last deadline
 * on top, then the next ones.
 */
export default function ToSubmit({
  items,
  serverNow,
}: {
  items: Assessment[];
  serverNow: number;
}) {
  const now = useNow(serverNow);
  /** Submitted just now, until the page is loaded again without them. */
  const [gone, setGone] = useState<string[]>([]);
  const waiting = gone.filter((id) => items.some((item) => item.id === id));
  if (waiting.length !== gone.length) setGone(waiting);
  const all = items
    .filter(({ id }) => !gone.includes(id))
    .map((item) => ({ item, at: utcMilliseconds(item.date, item.time) }))
    .sort((a, b) => a.at - b.at || a.item.title.localeCompare(b.item.title));
  if (!all.length) return null;
  const ahead = all.filter(({ at }) => at > now);
  const over = all.filter(({ at }) => at <= now).toReversed();

  const list = (some: typeof all) => (
    <ul className="border-line divide-line @container divide-y border-y">
      {some.map(({ item, at }) => {
        const soon = startsIn(now, { date: item.date, startMs: at, endMs: at });
        return (
          <li
            key={item.id}
            className="flex flex-col gap-2 py-3 @md:flex-row @md:items-center @md:gap-4"
          >
            <WarmLink cold href={item.href!} className="group min-w-0 flex-1">
              <span className="text-ink block text-base font-semibold group-hover:underline group-hover:underline-offset-4">
                {item.title}
              </span>
              <span className="text-muted-foreground block text-sm tabular-nums">
                {item.code} · {item.due} · {soon ? "Due" : "Was due"}{" "}
                {formatDateLabel(item.date)}, {formatTime12(item.time)}
                {soon && (
                  <span className="text-ink font-semibold"> · {soon}</span>
                )}
              </span>
            </WarmLink>
            {item.mark && (
              <MarkSubmitted
                title={item.title}
                mark={item.mark}
                onSaved={() => setGone((before) => [...before, item.id])}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
  const group = (some: typeof all) => (
    <>
      {list(some.slice(0, SHOWN))}
      {some.length > SHOWN && (
        <details className="group/more">
          <summary className="text-muted-foreground hover:text-ink flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base [&::-webkit-details-marker]:hidden">
            {some.length - SHOWN} more
            <ChevronDown
              aria-hidden
              className="size-5 transition-transform group-open/more:rotate-180"
            />
          </summary>
          {list(some.slice(SHOWN))}
        </details>
      )}
    </>
  );
  return (
    <FoldSection
      name="today-submissions"
      phones
      title="Submissions"
      note={all.length + " to submit"}
    >
      {over.length > 0 && (
        <>
          <h3 className="text-ink mb-2 text-base font-semibold">
            Deadline is over
          </h3>
          {group(over)}
          {ahead.length > 0 && (
            <h3 className="text-ink mt-5 mb-2 text-base font-semibold">
              Due next
            </h3>
          )}
        </>
      )}
      {ahead.length > 0 && group(ahead)}
    </FoldSection>
  );
}

/** Undoing it is on the page of the course, which also lists what is submitted. */
function MarkSubmitted({
  title,
  mark,
  onSaved,
}: {
  title: string;
  mark: SubmittedMark;
  onSaved: () => void;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function save() {
    setError("");
    setPending(true);
    const result = await markSubmittedAction({
      ...mark,
      submitted: true,
    }).catch(() => ({ ok: false, error: undefined }));
    setPending(false);
    if (!result.ok)
      return setError(result.error ?? "Could not save this. Try again.");
    onSaved();
    router.refresh();
  }
  return (
    <div className="flex flex-col items-start gap-1 @md:items-end">
      <Button
        variant="outline"
        size="sm"
        disabled={pending}
        aria-label={`Mark ${title} as submitted`}
        onClick={() => void save()}
      >
        Mark as submitted
      </Button>
      {error && (
        <p role="alert" className="text-danger text-sm">
          {error}
        </p>
      )}
    </div>
  );
}
