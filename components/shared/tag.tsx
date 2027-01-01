import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  plain: "bg-steel text-ink",
  /** Something takes place, or is open. */
  on: "bg-selected text-action",
  /** A test, an exam, or a deadline that is close. */
  test: "bg-warning-surface text-warning",
  /** Late, missed or refused. */
  danger: "bg-danger-soft text-danger",
  outline: "border-dash border",
};

/** One or two words about the thing beside it. It is never a button. */
export default function Tag({
  tone = "plain",
  className,
  children,
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1 rounded-sm px-2 py-0.5 text-sm font-medium whitespace-nowrap tabular-nums",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
