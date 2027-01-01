"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

type Chapter = {
  title: string;
  /** How many of its questions are tried, in words. */
  progress: string;
  /** The same as squares. */
  squares: ReactNode;
  content: ReactNode;
};

/** The chapters of the question bank. Each folds into one line. */
export default function QuestionChapters({
  chapters,
  first,
  note,
  beside,
}: {
  chapters: Chapter[];
  /** The place of the one that is open at first. */
  first: number;
  /** Stands beside the button that opens all of them. */
  note?: ReactNode;
  /** That button goes to the end of the row above, where there is room. */
  beside?: boolean;
}) {
  const [open, setOpen] = useState(() => new Set([first]));
  const all = open.size === chapters.length;
  return (
    <div className="@container flex flex-col gap-2">
      <div
        className={cn(
          "flex flex-wrap items-center justify-end gap-x-6 gap-y-1",
          note ? "justify-between" : "-mt-4 -mb-2",
          beside && "sm:absolute sm:top-0 sm:right-0 sm:m-0",
        )}
      >
        {note}
        <Button
          variant="ghost"
          className="text-action -mx-3 px-3"
          onClick={() => setOpen(new Set(all ? [] : chapters.keys()))}
        >
          {all ? "Close all" : "Open all"}
        </Button>
      </div>
      <div className="border-line divide-line divide-y border-t">
        {chapters.map(({ title, progress, squares, content }, i) => (
          <Collapsible
            key={title}
            open={open.has(i)}
            onOpenChange={(next) => {
              const rest = new Set(open);
              if (next) rest.add(i);
              else rest.delete(i);
              setOpen(rest);
            }}
          >
            <h3>
              <CollapsibleTrigger className="group/chapter hover:bg-muted grid min-h-14 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-4 gap-y-2 py-3 text-left text-base @xl:grid-cols-[minmax(0,1fr)_auto_6.5rem_auto]">
                <span className="text-ink font-semibold wrap-anywhere @max-xl:col-span-3">
                  {title}
                </span>
                {squares}
                <span className="text-muted-foreground text-right text-sm tabular-nums">
                  {progress}
                </span>
                <ChevronDown
                  aria-hidden
                  className="size-4 shrink-0 -rotate-90 transition-transform group-data-[state=open]/chapter:rotate-0 motion-reduce:transition-none"
                />
              </CollapsibleTrigger>
            </h3>
            <CollapsibleContent className="border-line mb-3 ml-1 border-l-2 pl-4">
              {content}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}
