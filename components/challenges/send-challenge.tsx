"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Swords } from "lucide-react";
import ActionError from "@/components/schedule/action-error";
import { useScheduleAction } from "@/components/schedule/use-schedule-action";
import Choice from "@/components/shared/choice";
import { TickList } from "@/components/shared/course-topics";
import FilterPills from "@/components/shared/filter-pills";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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
import { sendChallenge } from "@/lib/challenges/actions";
import type { ChallengeOptions } from "@/lib/challenges/data";
import { challengeHref, MOST_OTHERS, SIZES } from "@/lib/challenges/rules";
import { quickMinutes } from "@/lib/questions/marking";
import { counted } from "@/lib/schedule/names";
import { cn } from "@/lib/utils";
import { loadOptions } from "./options";

type Start = {
  /** The course it is pressed from. Without one the student chooses. */
  course?: string;
  /** Whom it is pressed from. They are ticked, and first in the list. */
  rolls?: string[];
};

/**
 * Challenge classmates to the same questions, from any page. It brings its own
 * courses and classmates.
 */
export default function SendChallenge({
  name,
  small,
  className,
  open,
  onOpenChange,
  onClosed,
  ...start
}: Start & {
  /** Who it is for, when that is one person. */
  name?: string;
  /** Only the picture on phones, where there is no room for the word. */
  small?: boolean;
  className?: string;
  /** Whether it is open, when something else opens it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Gives the focus back to what opened it. */
  onClosed?: () => void;
}) {
  const early = () => void loadOptions();
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      {open === undefined && (
        <SheetTrigger asChild>
          <Button
            variant="outline"
            data-guide="challenge"
            aria-label={name && "Challenge " + name}
            title={small ? "Challenge" : undefined}
            className={cn(small && "max-sm:size-11 max-sm:p-0", className)}
            onPointerEnter={early}
            onFocus={early}
          >
            <Swords aria-hidden />
            <span className={small ? "max-sm:sr-only" : undefined}>
              Challenge
            </span>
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
          <SheetTitle>Challenge classmates</SheetTitle>
          <SheetDescription>
            You all get the same questions and the same time. Each of you starts
            when it suits you, within three days.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <Choose {...start} />
        </SheetBody>
      </SheetContent>
    </Sheet>
  );
}

function Choose(start: Start) {
  const [options, setOptions] = useState<ChallengeOptions | "failed">();
  const [tries, setTries] = useState(0);
  useEffect(() => {
    let left = false;
    loadOptions().then(
      (found) => !left && setOptions(found),
      () => !left && setOptions("failed"),
    );
    return () => {
      left = true;
    };
  }, [tries]);
  if (!options)
    return (
      <p role="status" className="text-muted-foreground text-base">
        Loading…
      </p>
    );
  if (options === "failed")
    return (
      <>
        <p role="alert" className="text-base">
          We could not load your courses and classmates. Check your connection.
        </p>
        <SheetFooter>
          <Button
            onClick={() => {
              setOptions(undefined);
              setTries(tries + 1);
            }}
          >
            Try again
          </Button>
        </SheetFooter>
      </>
    );
  if (!options.classmates.length || !options.courses.length)
    return (
      <p className="text-base">
        {options.classmates.length
          ? `No course of your semester has ${SIZES[0]} short questions yet. You can challenge each other once somebody adds them.`
          : "Nobody else of your series has an account yet. Invite them, and you can challenge each other."}
      </p>
    );
  return <Fields {...start} {...options} />;
}

function Fields({
  course: first,
  rolls: some = [],
  courses,
  classmates,
}: Start & ChallengeOptions) {
  const router = useRouter();
  const field = useId();
  const [rolls, setRolls] = useState(() =>
    some
      .filter((roll) => classmates.some((one) => one.roll === roll))
      .slice(0, MOST_OTHERS),
  );
  // Whom it was pressed from is easy to find in a long list.
  const [people] = useState(() =>
    classmates.toSorted(
      (a, b) =>
        Number(rolls.includes(b.roll)) - Number(rolls.includes(a.roll)) ||
        a.name.localeCompare(b.name),
    ),
  );
  const [code, setCode] = useState(
    () =>
      (
        courses.find((one) => one.code === first) ??
        (courses.length === 1 ? courses[0] : undefined)
      )?.code ?? "",
  );
  const [count, setCount] = useState(SIZES[1]);
  const [chosen, setChosen] = useState<string[]>([]);
  // What went wrong goes away when they choose something else.
  const action = useScheduleAction([rolls, code, count, chosen].join());
  const course = courses.find((one) => one.code === code);
  const ready = !course
    ? 0
    : chosen.length
      ? course.topics
          .filter(({ name }) => chosen.includes(name))
          .reduce((sum, topic) => sum + topic.count, 0)
      : course.count;
  const sizes = SIZES.filter((size) => size <= ready);
  const size = sizes.includes(count) ? count : sizes.at(-1);
  return (
    <>
      <div className="grid gap-2">
        <Label htmlFor={field}>Course</Label>
        <Choice
          id={field}
          label="Course"
          placeholder="Choose a course"
          className="w-full"
          value={code}
          options={courses.map(({ code, title }) => [code, title] as const)}
          onChange={(next) => {
            setCode(next);
            setChosen([]);
          }}
        />
      </div>
      <TickList
        legend={`Classmates, up to ${MOST_OTHERS}.`}
        search="Search by name or roll"
        options={people.map(({ roll, name }) => ({
          value: roll,
          label: name === roll ? roll : `${name} · ${roll}`,
        }))}
        chosen={rolls}
        // One more than allowed is simply not ticked.
        onChange={(next) => next.length <= MOST_OTHERS && setRolls(next)}
      />
      {course && (
        <>
          <div className="grid gap-2">
            <p className="text-sm font-medium">Questions</p>
            {size ? (
              <FilterPills
                label="Questions"
                value={String(size)}
                onChange={(next) => setCount(Number(next))}
                options={sizes.map((size) => ({
                  value: String(size),
                  label: `${size} in ${quickMinutes(size)} min`,
                }))}
              />
            ) : (
              <p role="status" className="text-base">
                These topics have {counted(ready, "short question")}, and a
                challenge needs {SIZES[0]}. Choose more topics.
              </p>
            )}
          </div>
          <TickList
            key={code}
            legend="Topics. Choose none for the whole course."
            search="Search topics"
            options={course.topics.map(({ name, count }) => ({
              value: name,
              label: `${name.replace(/\.$/, "")} (${count})`,
            }))}
            chosen={chosen}
            onChange={setChosen}
          />
        </>
      )}
      <SheetFooter>
        <ActionError error={action.error} className="w-full" />
        <Button
          disabled={action.pending || !rolls.length || !size}
          onClick={() =>
            void action.run(
              () =>
                sendChallenge({
                  course: code,
                  topics: chosen,
                  count: size!,
                  rolls,
                }),
              (made) => made && router.push(challengeHref(made.id)),
            )
          }
        >
          {action.pending ? "Sending…" : "Send challenge"}
        </Button>
      </SheetFooter>
    </>
  );
}
