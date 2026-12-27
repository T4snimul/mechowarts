import { Check } from "lucide-react";

export type TopicState = "done" | "next" | "todo";

/** Brass with a tick when it is done, a dashed square while it is to do. */
export function TopicMark({ done, small }: { done: boolean; small?: boolean }) {
  return (
    <span
      aria-hidden
      className={
        (small ? "size-4 rounded-xs" : "size-6 rounded-sm") +
        " grid shrink-0 place-items-center border-[1.5px] transition-colors duration-300 " +
        (done
          ? "border-earned bg-earned text-sheet"
          : "border-dash border-dashed")
      }
    >
      {done && <Check className={small ? "size-3" : "size-4"} />}
    </span>
  );
}

/** A square mark, the topic and one line about it. */
export default function TopicRow({
  name,
  detail,
  state,
  onToggle,
  id,
}: {
  name: string;
  detail?: string;
  state: TopicState;
  /** Makes the mark a button that says whether the student knows it. */
  onToggle?: () => void;
  /** The id of that button. */
  id?: string;
}) {
  const done = state === "done";
  return (
    <div className="border-line flex items-start gap-3 border-t py-3">
      {onToggle ? (
        <button
          id={id}
          type="button"
          aria-pressed={done}
          aria-label={"I know " + name}
          onClick={onToggle}
          // The mark stays small, and is as large as a finger on a phone.
          className="relative shrink-0 rounded-sm before:absolute before:-inset-2.5"
        >
          <TopicMark done={done} />
        </button>
      ) : (
        <TopicMark done={done} />
      )}
      <span className="min-w-0">
        <span
          className={
            "block text-base font-semibold wrap-anywhere " +
            (state === "next" ? "text-action" : "text-ink")
          }
        >
          {name}
          {done && !onToggle && <span className="sr-only">, ready</span>}
        </span>
        {detail && (
          <span className="text-muted-foreground block text-sm">{detail}</span>
        )}
      </span>
    </div>
  );
}
