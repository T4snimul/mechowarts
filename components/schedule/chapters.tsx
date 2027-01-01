"use client";

import type { Key, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

type Chapter = {
  key: Key;
  title: string;
  /** How far it is, in a few words. */
  progress: string;
  content: ReactNode;
};

/** The chapters of a course under each other. Each folds into one line. */
export default function Chapters({
  chapters,
  open,
  onOpen,
  note,
  beside,
  className,
}: {
  chapters: Chapter[];
  /** The places of those that are open. */
  open: ReadonlySet<number>;
  onOpen: (open: Set<number>) => void;
  /** Stands beside the button that opens all of them. */
  note?: ReactNode;
  /**
   * The nearest `relative` box starts with a row that has room at its end, so
   * the button goes there. Phones have no room, so there it stays above.
   */
  beside?: boolean;
  /** For what is inside a chapter. */
  className?: string;
}) {
  const all = open.size === chapters.length;
  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "flex items-center",
          note
            ? "flex-wrap justify-between gap-x-6 gap-y-1"
            : // Alone it would take a whole row, so it uses the gap above.
              "-my-2 justify-end",
          beside && "sm:absolute sm:top-0 sm:right-0 sm:m-0",
        )}
      >
        {note && (
          <div className="text-muted-foreground min-w-0 text-sm">{note}</div>
        )}
        <Button
          variant="ghost"
          className="text-action -mx-3 px-3"
          onClick={() => onOpen(new Set(all ? [] : chapters.keys()))}
        >
          {all ? "Close all" : "Open all"}
        </Button>
      </div>
      <div className="border-line divide-line divide-y border-t">
        {chapters.map(({ key, title, progress, content }, i) => (
          <Collapsible
            key={key}
            open={open.has(i)}
            onOpenChange={(next) => {
              const rest = new Set(open);
              if (next) rest.add(i);
              else rest.delete(i);
              onOpen(rest);
            }}
          >
            <h2>
              <CollapsibleTrigger className="group/chapter hover:bg-muted flex min-h-14 w-full items-center gap-3 rounded-sm py-3 text-left text-base lg:px-2">
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 -rotate-90 transition-transform group-data-[state=open]/chapter:rotate-0 motion-reduce:transition-none"
                />
                <span className="min-w-0 flex-1 font-semibold wrap-anywhere">
                  {title}
                </span>
                <span className="text-muted-foreground shrink-0 text-sm tabular-nums">
                  {progress}
                </span>
              </CollapsibleTrigger>
            </h2>
            <CollapsibleContent className={className}>
              {content}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
