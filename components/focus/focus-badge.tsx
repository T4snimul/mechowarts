"use client";

import { Pause } from "lucide-react";
import { countdown } from "@/lib/focus/format";
import { useFocus } from "@/lib/focus/store";
import { useTimeLeft } from "@/lib/focus/use-time-left";
import { cn } from "@/lib/utils";

/** The running countdown beside the Practice link. */
export default function FocusBadge() {
  const session = useFocus((state) =>
    state.guess ? state.guess.session : state.session,
  );
  const left = useTimeLeft(session);
  if (left === undefined) return null;
  const paused = !!session && !session.endsAt;
  return (
    <span
      aria-hidden
      className={cn(
        "flex items-center gap-1 text-xs font-semibold tabular-nums",
        session && !paused ? "text-primary" : "text-muted-foreground",
      )}
    >
      {paused && <Pause className="size-3" />}
      {countdown(left)}
    </span>
  );
}
