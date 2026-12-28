"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Swords } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import { TickList } from "@/components/shared/course-topics";
import FilterPills from "@/components/shared/filter-pills";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { sendChallenge } from "@/lib/challenges/actions";
import type { Classmate } from "@/lib/challenges/data";
import { challengeHref, MOST_OTHERS, SIZES } from "@/lib/challenges/rules";
import { quickMinutes } from "@/lib/questions/marking";

/** Choose classmates and topics, and send everyone the same questions. */
export default function SendChallenge({
  course,
  quick,
  topics,
  classmates,
}: {
  course: string;
  /** How many short questions there are. */
  quick: number;
  topics: string[];
  classmates: Classmate[];
}) {
  const router = useRouter();
  const [rolls, setRolls] = useState<string[]>([]);
  const [count, setCount] = useState(SIZES[1]);
  const [chosen, setChosen] = useState<string[]>([]);
  // What went wrong goes away when they choose something else.
  const action = useScheduleAction([rolls, count, chosen].join());
  const sizes = SIZES.filter((size) => size <= quick);
  if (!sizes.length || !classmates.length) return null;
  const size = sizes.includes(count) ? count : sizes.at(-1)!;
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" data-guide="challenge">
          <Swords aria-hidden /> Challenge
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Challenge classmates</SheetTitle>
          <SheetDescription>
            You all get the same questions and the same time. Each of you starts
            when it suits you, within three days.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-6 px-6 pb-6">
          <TickList
            legend={`Classmates, up to ${MOST_OTHERS}.`}
            search="Search by name or roll"
            options={classmates.map(({ roll, name }) => ({
              value: roll,
              label: name === roll ? roll : `${name} · ${roll}`,
            }))}
            chosen={rolls}
            // One more than allowed is simply not ticked.
            onChange={(next) => next.length <= MOST_OTHERS && setRolls(next)}
          />
          <div className="grid gap-2">
            <p className="text-sm font-medium">Questions</p>
            <FilterPills
              label="Questions"
              value={String(size)}
              onChange={(next) => setCount(Number(next))}
              options={sizes.map((size) => ({
                value: String(size),
                label: `${size} in ${quickMinutes(size)} min`,
              }))}
            />
          </div>
          <TickList
            legend="Topics. Choose none for the whole course."
            search="Search topics"
            options={topics.map((topic) => ({
              value: topic,
              label: topic.replace(/\.$/, ""),
            }))}
            chosen={chosen}
            onChange={setChosen}
          />
          <ActionError error={action.error} />
          <Button
            className="self-start"
            disabled={action.pending || !rolls.length}
            onClick={() =>
              void action.run(
                () =>
                  sendChallenge({ course, topics: chosen, count: size, rolls }),
                (made) => made && router.push(challengeHref(made.id)),
              )
            }
          >
            {action.pending ? "Sending…" : "Send challenge"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
