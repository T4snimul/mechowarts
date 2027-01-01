/** A class on a board: the tint of its course, with the hue as its left edge. */
export const routineEntryStyle =
  "focus-visible:ring-primary bg-tint border-hue text-ink flex w-full min-w-0 flex-1 flex-col gap-0.5 rounded-sm border-l-[5px] px-2 py-1 text-left text-sm leading-tight hover:brightness-95 focus-visible:ring-2 focus-visible:ring-inset";

/** What is over steps back: a paler tint and quieter words. It lies under them. */
export const overStyle =
  "text-muted-foreground border-hue/50 relative isolate before:bg-sheet/55 before:absolute before:inset-0 before:-z-10";
