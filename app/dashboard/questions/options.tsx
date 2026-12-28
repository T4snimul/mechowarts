"use client";

import { useRef, useState, type ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import PickTopics, { type PickableTopic } from "./pick-topics";

/**
 * How to go through the questions on the page. It stays behind one button, so
 * that the question stands alone. The button says when some are left out.
 */
export default function Options({
  only,
  pick,
  children,
}: {
  /** Which questions are shown, when it is not all of them. */
  only?: string;
  /** The topics to choose from, when the questions are about topics. */
  pick?: { course: string; topics: PickableTopic[]; chosen: string[] };
  /** Links, which close it. */
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [picking, setPicking] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={button}
            variant="ghost"
            data-guide="read-all"
            className={cn("shrink-0", only && "bg-selected text-action")}
          >
            <SlidersHorizontal aria-hidden />
            {only ?? "Options"}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          aria-label="Options"
          className="w-auto max-w-[calc(100vw-1.5rem)] gap-4 p-4"
          onClick={({ target }) =>
            (target as Element).closest("a") && setOpen(false)
          }
        >
          {children}
          {pick && (
            <Button
              variant="outline"
              onClick={() => {
                setOpen(false);
                setPicking(true);
              }}
            >
              Change topics
            </Button>
          )}
        </PopoverContent>
      </Popover>
      {pick && (
        <PickTopics
          {...pick}
          open={picking}
          onOpenChange={setPicking}
          onClosed={() => button.current?.focus()}
        />
      )}
    </>
  );
}
