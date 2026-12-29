"use client";

import * as React from "react";
import { Progress as ProgressPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

/**
 * How far something is that runs now, such as an upload. Leave `value` out
 * while that is not known. Finished topics are a `ProgressTrack`.
 */
function Progress({
  className,
  value,
  max = 100,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  // Radix takes a value outside the range for an unknown one.
  const at = value == null ? null : Math.min(max, Math.max(0, value));
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={at}
      max={max}
      className={cn(
        "bg-steel relative h-2 w-full overflow-hidden rounded-xs",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-action h-full transition-[width] duration-300"
        style={{ width: ((at ?? 0) * 100) / max + "%" }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
