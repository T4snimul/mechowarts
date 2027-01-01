import { Check, RotateCcw } from "lucide-react";
import ProgressTrack from "@/components/shared/progress-track";
import { cn } from "@/lib/utils";

/** With more questions than this, one bar takes their place. */
const MOST = 12;

/**
 * One square for each question: a tick when it was right, an arrow when it is
 * worth another try, dashed when it is new. Always write the count beside it.
 */
export default function Squares({
  rows,
  className,
}: {
  rows: { right: boolean | null }[];
  className?: string;
}) {
  const box = "grid size-5 place-items-center rounded-xs border";
  const of = (right: boolean | null) =>
    rows.filter((row) => row.right === right);
  if (rows.length > MOST)
    return (
      <span className={cn("block w-full max-w-56", className)}>
        <ProgressTrack
          done={rows.length - of(null).length}
          total={rows.length}
        />
      </span>
    );
  return (
    <span aria-hidden className={cn("flex gap-1", className)}>
      {of(true).map((_, i) => (
        <span key={"right" + i} className={box + " border-earned bg-earned"}>
          <Check className="text-sheet size-3.5" />
        </span>
      ))}
      {of(false).map((_, i) => (
        <span key={"wrong" + i} className={box + " border-danger text-danger"}>
          <RotateCcw className="size-3" />
        </span>
      ))}
      {of(null).map((_, i) => (
        <span key={"new" + i} className={box + " border-dash border-dashed"} />
      ))}
    </span>
  );
}
