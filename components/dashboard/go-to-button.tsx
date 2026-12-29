"use client";

import { Search } from "lucide-react";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

/** Opens "Go to". It is in the sidebar, and behind the picture on phones. */
export default function GoToButton({
  narrow = false,
  onOpen,
  onReach,
}: {
  /** Without words, for the narrow sidebar. */
  narrow?: boolean;
  onOpen: () => void;
  /** Somebody points at it, so it can start loading. */
  onReach: () => void;
}) {
  const hydrated = useHydrated();
  const keys = hydrated && /mac/i.test(navigator.platform) ? "⌘ K" : "Ctrl K";
  return (
    <button
      type="button"
      aria-label="Go to a page or course"
      aria-keyshortcuts="Control+K Meta+K"
      title={narrow ? "Go to (" + keys + ")" : undefined}
      onClick={onOpen}
      onPointerEnter={onReach}
      onFocus={onReach}
      className={cn(
        "border-line text-muted-foreground hover:border-dash hover:text-ink flex min-h-11 w-full shrink-0 items-center gap-3 rounded-lg border px-3 text-left text-base",
        narrow && "justify-center px-0",
      )}
    >
      <Search aria-hidden className="size-5 shrink-0" />
      {!narrow && (
        <>
          <span className="flex-1">Go to…</span>
          <kbd className="font-sans text-sm max-lg:hidden">{keys}</kbd>
        </>
      )}
    </button>
  );
}
