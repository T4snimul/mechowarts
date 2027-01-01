"use client";

import { Search } from "lucide-react";
import { useHydrated } from "@/lib/use-hydrated";
import { cn } from "@/lib/utils";

const looks = {
  side: "w-full gap-3 px-3 text-left",
  narrow: "w-full justify-center",
  // It takes what the name of the page leaves, and is only an icon when that is
  // little. The name gives way before it does.
  bar: "bar-find bg-page @container ml-auto min-w-11 max-w-80 shrink-0 grow basis-11 lg:hidden",
};

/**
 * Opens "Go to". It is a row in the sidebar, and on phones and tablets a field
 * in the top bar of every page.
 */
export default function GoToButton({
  look = "side",
  onOpen,
  onReach,
}: {
  /** "narrow" is without words, for the narrow sidebar. */
  look?: keyof typeof looks;
  onOpen: (from: HTMLElement) => void;
  /** Somebody points at it, so it can start loading. */
  onReach: () => void;
}) {
  const hydrated = useHydrated();
  const keys = hydrated && /mac/i.test(navigator.platform) ? "⌘ K" : "Ctrl K";
  return (
    <button
      type="button"
      aria-label="Go to a lesson, course, person or page"
      aria-keyshortcuts="Control+K Meta+K"
      title={look === "narrow" ? "Go to (" + keys + ")" : undefined}
      // Safari does not focus a button that is pressed.
      onClick={(event) => onOpen(event.currentTarget)}
      onPointerEnter={onReach}
      onFocus={onReach}
      className={cn(
        "border-line text-muted-foreground hover:border-dash hover:text-ink flex min-h-11 items-center rounded-lg border text-base",
        looks[look],
      )}
    >
      {look === "bar" ? (
        <span className="flex w-full items-center justify-center gap-2 @min-[6rem]:justify-start @min-[6rem]:px-3">
          <Search aria-hidden className="size-5 shrink-0" />
          <span className="truncate @max-[6rem]:hidden">Go to…</span>
        </span>
      ) : (
        <Search aria-hidden className="size-5 shrink-0" />
      )}
      {look === "side" && (
        <>
          <span className="flex-1">Go to…</span>
          <kbd className="font-sans text-sm max-lg:hidden">{keys}</kbd>
        </>
      )}
    </button>
  );
}
