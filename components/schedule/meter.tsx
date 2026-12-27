import ProgressTrack from "@/components/shared/progress-track";

/** How far something of a course is: its name, the count and a bar. */
export default function Meter({
  label,
  done,
  total,
  things,
  note,
}: {
  label: string;
  done: number;
  total: number;
  /** What is counted, such as "topics". */
  things: string;
  note?: string;
}) {
  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <p className="flex justify-between gap-2 text-base">
        <span>{label}</span>
        <span className="text-muted-foreground tabular-nums">
          {done} of {total} {things}
        </span>
      </p>
      <ProgressTrack plain done={done} total={total} />
      {note && <p className="text-muted-foreground text-sm">{note}</p>}
    </div>
  );
}
