import Link from "next/link";
import { Play } from "lucide-react";
import Agenda from "@/components/dashboard/agenda";
import FocusDays from "@/components/dashboard/focus-days";
import MachineSheet from "@/components/dashboard/machine-sheet";
import ToSubmit from "@/components/dashboard/to-submit";
import LessonCard from "@/components/lessons/lesson-card";
import Bench from "@/components/shared/bench";
import Block from "@/components/shared/block";
import CoursePart from "@/components/shared/course-part";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import type { LessonToLearn } from "@/lib/lessons/next";
import type { Machine } from "@/lib/schedule/machines";
import type { AgendaItem, Assessment } from "@/lib/schedule/overview";
import type { NextTest, TodayPlan } from "@/lib/schedule/today";

/**
 * What matters now and the machine on the bench, then the day, then what to hand
 * in and learn. The next class test and the focus days stand beside that.
 */
export default function Today({
  eyebrow,
  plan,
  lessons,
  today,
  submissions,
  agenda,
  next,
  serverNow,
  calendar,
  empty,
  days,
  machine,
}: {
  eyebrow: string;
  plan: TodayPlan;
  /** What to learn next, the best one first. */
  lessons: LessonToLearn[];
  today: string;
  /** What is not handed in yet, also when its deadline is over. */
  submissions: Assessment[];
  agenda: AgendaItem[];
  next: { date: string; items: AgendaItem[] } | null;
  serverNow: number;
  /** Calendar link that ends where the date goes. */
  calendar: string;
  empty: string;
  days: { date: string; done: boolean }[];
  machine: Machine | null;
}) {
  const message = (
    <div data-guide="plan" className="flex min-w-0 flex-col gap-4">
      <PageHeader eyebrow={eyebrow} title={plan.title} detail={plan.detail} />
      {plan.progress && plan.progress.done < plan.progress.total && (
        <ProgressTrack {...plan.progress} />
      )}
      {plan.nextTopic && (
        <p>
          <span className="text-muted-foreground">Next topic: </span>
          {plan.nextTopic}
        </p>
      )}
      {(plan.button || plan.link) && (
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
          {plan.button && (
            <Button asChild size="lg" className="text-base max-sm:w-full">
              <Link href={plan.button.href}>
                {plan.button.href.includes("&lesson=") && <Play aria-hidden />}
                {plan.button.label}
              </Link>
            </Button>
          )}
          {plan.link && (
            <Link
              className="section-link text-base max-sm:mx-auto"
              href={plan.link.href}
            >
              {plan.link.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
  return (
    <div className="stack page-width text-base wrap-anywhere">
      {machine ? (
        <MachineSheet machine={machine}>{message}</MachineSheet>
      ) : (
        <Bench>{message}</Bench>
      )}
      <Block
        title="Classes today"
        aside={
          <WarmLink cold className="section-link" href={calendar + today}>
            Open calendar
          </WarmLink>
        }
      >
        <Agenda
          today={today}
          items={agenda}
          next={next}
          calendar={calendar}
          serverNow={serverNow}
          until={plan.until}
          empty={empty}
        />
      </Block>
      <div className="rail">
        <div className="stack">
          <ToSubmit items={submissions} serverNow={serverNow} />
          {lessons.length > 0 && (
            <Block title="Learn next" guide="learn-next" className="@container">
              <ul className="grid gap-4 @xl:grid-cols-2">
                {lessons.map(({ href, ...lesson }) => (
                  <li key={href}>
                    <LessonCard href={href} {...lesson} />
                  </li>
                ))}
              </ul>
            </Block>
          )}
        </div>
        <div className="stack">
          {plan.test && <TestBlock test={plan.test} />}
          <FocusDays days={days} />
        </div>
      </div>
    </div>
  );
}

/** The next class test, while the bench is about a class. */
function TestBlock({ test }: { test: NextTest }) {
  return (
    <Block title="Next class test">
      <div className="flex items-center gap-3">
        <CoursePart code={test.code} />
        <p className="min-w-0">
          <span className="text-ink block font-semibold">{test.course}</span>
          <span className="text-muted-foreground block text-sm tabular-nums">
            {test.code}, {test.when}
          </span>
        </p>
      </div>
      {test.progress && (
        <div className="mt-4">
          <ProgressTrack {...test.progress} />
        </div>
      )}
      {test.nextTopic && (
        <p className="mt-3 text-sm">
          <span className="text-muted-foreground">Next topic: </span>
          {test.nextTopic}
        </p>
      )}
      {test.button && (
        <Button
          asChild
          variant="outline"
          className="mt-4 h-auto min-h-10 w-full whitespace-normal"
        >
          <Link href={test.button.href}>{test.button.label}</Link>
        </Button>
      )}
    </Block>
  );
}
