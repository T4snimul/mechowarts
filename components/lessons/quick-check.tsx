"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Volume2 } from "lucide-react";
import QuestionText from "@/components/questions/question-text";
import { Button } from "@/components/ui/button";
import type { ReadyStop } from "@/lib/lessons/lessons";
import { cn } from "@/lib/utils";
import { ABOVE_TABS } from "./bring-into-view";
import Choices, { SLIDES } from "./choices";

/** One question in the middle of a lesson. A wrong answer costs nothing. */
export default function QuickCheck({
  check: { question, choices, answer, because },
  reading,
  onRead,
  onQuiet,
  onDone,
}: {
  check: ReadyStop;
  /** The voice reads the question now. */
  reading: boolean;
  onRead: () => void;
  onQuiet: () => void;
  onDone: () => void;
}) {
  const [picked, setPicked] = useState<number>();
  const box = useRef<HTMLElement>(null);
  // The lesson stopped by itself, so bring what it asks into view.
  useEffect(() => box.current?.focus(), []);
  const known = picked !== undefined;
  return (
    <section
      ref={box}
      tabIndex={-1}
      aria-label="Quick question"
      className={cn("sheet grid grid-cols-1 gap-4 outline-none", ABOVE_TABS)}
    >
      <div className="flex items-start gap-2">
        <p className={cn(SLIDES, "text-section flex-1")}>
          <QuestionText pieces={question} />
        </p>
        <Button
          variant="ghost"
          size="icon"
          // Level with the first line of the question.
          className="-my-1.5"
          aria-label={reading ? "Stop reading" : "Hear the question again"}
          title={reading ? "Stop reading" : "Hear the question again"}
          onClick={reading ? onQuiet : onRead}
        >
          {reading ? <Pause aria-hidden /> : <Volume2 aria-hidden />}
        </Button>
      </div>
      <Choices
        choices={choices}
        answer={answer}
        picked={picked}
        onPick={(choice) => {
          onQuiet();
          setPicked(choice);
        }}
      />
      {known && (
        <div
          aria-live="polite"
          className="grid grid-cols-1 justify-items-start gap-4"
        >
          <p className={cn(SLIDES, "w-full max-w-prose text-base")}>
            <strong className="font-semibold">
              {picked === answer ? "That is right. " : "Not quite. "}
            </strong>
            <QuestionText pieces={because} />
          </p>
          {/* Focused, so that it is in view and Enter goes on. */}
          <Button autoFocus className={ABOVE_TABS} onClick={onDone}>
            Go on <ArrowRight aria-hidden />
          </Button>
        </div>
      )}
    </section>
  );
}
