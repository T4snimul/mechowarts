"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ListChecks } from "lucide-react";
import { TickList } from "@/components/shared/course-topics";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { questionsHref } from "@/lib/questions/marking";
import { counted } from "@/lib/schedule/names";

export type PickableTopic = { id: string; name: string; count: number };

/** Choose some topics of a course, then practise only their questions. */
export default function PickTopics({
  course,
  topics,
  chosen: before = [],
  open: given,
  onOpenChange,
  onClosed,
}: {
  course: string;
  /** The topics that have questions, in the order of the syllabus. */
  topics: PickableTopic[];
  /** Those on the page now. */
  chosen?: string[];
  /** Whether it is open, when something else opens it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Gives the focus back to what opened it. */
  onClosed?: () => void;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [own, setOwn] = useState(false);
  const open = given ?? own;
  const setOpen = onOpenChange ?? setOwn;
  const [chosen, setChosen] = useState(before);
  const total = topics
    .filter(({ id }) => chosen.includes(id))
    .reduce((sum, { count }) => sum + count, 0);
  const go = (read?: number) =>
    start(() => {
      // In the order of the syllabus, however they were ticked.
      const topic = topics
        .map(({ id }) => id)
        .filter((id) => chosen.includes(id))
        .join(",");
      router.push(questionsHref({ course, topic, read }));
      setOpen(false);
    });
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        // What was ticked and not used is forgotten.
        setChosen(before);
        setOpen(next);
      }}
    >
      {given === undefined && (
        <SheetTrigger asChild>
          <Button variant="outline">
            <ListChecks aria-hidden /> Choose topics
          </Button>
        </SheetTrigger>
      )}
      <SheetContent
        className="sm:max-w-lg"
        onCloseAutoFocus={(event) => {
          if (!onClosed) return;
          event.preventDefault();
          onClosed();
        }}
      >
        <SheetHeader>
          <SheetTitle>Choose topics to practise</SheetTitle>
          <SheetDescription>
            Tick as many as you like, such as those of your next class test.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <TickList
            legend="Topics"
            search="Search topics"
            options={topics.map(({ id, name, count }) => ({
              value: id,
              label: `${name} (${count})`,
            }))}
            chosen={chosen}
            tall
            onChange={setChosen}
          />
          <SheetFooter>
            <Button disabled={!total || pending} onClick={() => go()}>
              {total
                ? `Practise ${counted(total, "question")}`
                : "Practise them"}
            </Button>
            <Button
              variant="outline"
              disabled={!total || pending}
              onClick={() => go(1)}
            >
              Read them all
            </Button>
          </SheetFooter>
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}
