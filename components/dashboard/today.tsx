import Link from "next/link";
import WarmLink from "@/components/shared/warm-link";
import { Play } from "lucide-react";
import Agenda from "@/components/dashboard/agenda";
import FocusDays from "@/components/dashboard/focus-days";
import MachineSheet from "@/components/dashboard/machine-sheet";
import SendChallenge from "@/components/challenges/send-challenge";
import LessonRow from "@/components/lessons/lesson-row";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import { Button } from "@/components/ui/button";
import type { LessonToLearn } from "@/lib/lessons/next";
import type { Machine } from "@/lib/schedule/machines";
import type { AgendaItem } from "@/lib/schedule/overview";
import type { TodayPlan } from "@/lib/schedule/today";

export default function Today({
  eyebrow,
  plan,
  lessons,
  today,
  agenda,
  next,
  serverNow,
  calendar,
  empty,
  days,
  machine,
  challenge,
}: {
  eyebrow: string;
  plan: TodayPlan;
  /** What to learn next, the best one first. */
  lessons: LessonToLearn[];
  today: string;
  agenda: AgendaItem[];
  next: { date: string; items: AgendaItem[] } | null;
  serverNow: number;
  /** Calendar link that ends where the date goes. */
  calendar: string;
  empty: string;
  days: { date: string; done: boolean }[];
  machine: Machine | null;
  /** There are questions, so classmates can be challenged. */
  challenge: boolean;
}) {
  return (
    <div className="@container mx-auto max-w-[70rem] text-base wrap-anywhere">
      {/* Wide screens put the focus days beside the plan, over the machine.
          Phones read down: plan, lessons, classes, focus days, machine. */}
      <div className="grid items-start gap-8 @4xl:grid-cols-[20rem_minmax(0,1fr)_18rem] @4xl:gap-x-6">
        <div
          data-guide="plan"
          className="flex min-w-0 flex-col gap-4 @4xl:col-span-2"
        >
          <PageHeader
            eyebrow={eyebrow}
            title={plan.title}
            detail={plan.detail}
          />
          {plan.progress && (
            <div className="max-w-xl">
              <ProgressTrack {...plan.progress} />
            </div>
          )}
          {plan.nextTopic && (
            <p className="max-w-xl">
              <span className="text-muted-foreground">Next topic: </span>
              {plan.nextTopic}
            </p>
          )}
          {(plan.button || challenge) && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {plan.button && (
                <Button asChild size="lg" className="text-base max-sm:w-full">
                  <Link href={plan.button.href}>
                    {plan.button.href.includes("&lesson=") && (
                      <Play aria-hidden />
                    )}
                    {plan.button.label}
                  </Link>
                </Button>
              )}
              {challenge && <SendChallenge />}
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
        {lessons.length > 0 && (
          <section
            aria-label="Learn next"
            data-guide="learn-next"
            className="min-w-0 @4xl:col-span-2 @4xl:col-start-2 @4xl:row-start-2"
          >
            <h2 className="text-section text-ink flex min-h-10 items-center pb-2">
              Learn next
            </h2>
            <ul className="border-line divide-line divide-y border-y">
              {lessons.map(
                ({ href, title, course, why, minutes, ...lesson }) => (
                  <LessonRow
                    key={href}
                    href={href}
                    title={title}
                    detail={[
                      lesson.done > 0 && "Go on where you stopped",
                      why,
                      course,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                    aside={
                      lesson.done
                        ? `${lesson.done} of ${lesson.steps} steps`
                        : minutes + " min"
                    }
                  />
                ),
              )}
            </ul>
          </section>
        )}
        <section
          className={
            "min-w-0 @4xl:col-start-1 @4xl:row-start-2" +
            (lessons.length ? " @4xl:row-span-2" : "")
          }
        >
          <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 pb-2">
            <h2 className="text-section text-ink">Classes today</h2>
            <WarmLink cold className="section-link" href={calendar + today}>
              Open calendar
            </WarmLink>
          </div>
          <Agenda
            today={today}
            items={agenda}
            next={next}
            calendar={calendar}
            serverNow={serverNow}
            until={plan.until}
            empty={empty}
          />
        </section>
        <div className="min-w-0 @4xl:col-start-3 @4xl:row-start-1 @4xl:self-end">
          <FocusDays days={days} />
        </div>
        {machine && (
          <div
            className={
              "min-w-0 @4xl:col-span-2 @4xl:col-start-2 " +
              (lessons.length ? "@4xl:row-start-3" : "@4xl:row-start-2")
            }
          >
            <MachineSheet machine={machine} />
          </div>
        )}
      </div>
    </div>
  );
}
