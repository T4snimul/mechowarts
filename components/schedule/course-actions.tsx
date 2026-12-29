"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Swords, Timer } from "lucide-react";
import SendChallenge from "@/components/challenges/send-challenge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const row =
  "hover:bg-muted flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-base [&>svg]:size-4.5 [&>svg]:shrink-0";

/** What else a student does with a course, so that the next lesson stands out. */
export default function CourseActions({
  course,
  focus,
}: {
  /** The code of the course. */
  course: string;
  /** The timer, with this course chosen. */
  focus: string;
}) {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button ref={button} variant="outline">
            More <ChevronDown aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          aria-label="More for this course"
          className="w-60 gap-1 p-2"
        >
          <Link href={focus} className={row}>
            <Timer aria-hidden /> Start focus
          </Link>
          <button
            type="button"
            className={row}
            onClick={() => {
              setOpen(false);
              setSending(true);
            }}
          >
            <Swords aria-hidden /> Challenge
          </button>
        </PopoverContent>
      </Popover>
      <SendChallenge
        course={course}
        open={sending}
        onOpenChange={setSending}
        onClosed={() => button.current?.focus()}
      />
    </>
  );
}
