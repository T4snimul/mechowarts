import Link from "next/link";
import WarmLink from "@/components/shared/warm-link";
import { Play } from "lucide-react";
import Agenda from "@/components/dashboard/agenda";
import FoldSection, { FoldProvider } from "@/components/dashboard/fold";
import type { TodaySection } from "@/components/dashboard/fold-cookie";
import FocusDays from "@/components/dashboard/focus-days";
import MachineSheet from "@/components/dashboard/machine-sheet";
import LessonRow from "@/components/lessons/lesson-row";
import ToSubmit from "@/components/dashboard/to-submit";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import { Button } from "@/components/ui/button";
import type { LessonToLearn } from "@/lib/lessons/next";
import type { Machine } from "@/lib/schedule/machines";
import type { AgendaItem, Assessment } from "@/lib/schedule/overview";
import type { TodayPlan } from "@/lib/schedule/today";
import { cn } from "@/lib/utils";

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
  folded,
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
  /** The parts this student folded on their phone. */
  folded: TodaySection[];
}) {
  return (
    <FoldProvider defaultFolded={folded}>
      <div className="@container mx-auto max-w-[70rem] text-base wrap-anywhere">
        {/* What is urgent comes first. Wide screens put the focus days beside the
          plan. Phones read down: plan, submissions, classes, lessons, focus days,
          machine. */}
        <div className="grid gap-x-8 gap-y-10 @4xl:grid-cols-[minmax(0,1fr)_18rem]">
          <div data-guide="plan" className="flex min-w-0 flex-col gap-4">
            <PageHeader
              eyebrow={eyebrow}
              title={plan.title}
              detail={plan.detail}
            />
            {plan.progress && plan.progress.done < plan.progress.total && (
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
            {(plan.button || plan.link) && (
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
          <div
            className={cn(
              "grid min-w-0 items-start gap-x-8 gap-y-10 @4xl:col-span-2 @4xl:row-start-2",
              lessons.length > 0 && "@4xl:grid-cols-2",
            )}
          >
            <div className="grid min-w-0 gap-y-10">
              <ToSubmit items={submissions} serverNow={serverNow} />
              <FoldSection
                name="classes"
                title="Classes today"
                aside={
                  <WarmLink
                    cold
                    className="section-link"
                    href={calendar + today}
                  >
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
              </FoldSection>
            </div>
            {lessons.length > 0 && (
              <FoldSection name="learn" title="Learn next" guide="learn-next">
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
              </FoldSection>
            )}
          </div>
          <div className="min-w-0 @4xl:col-start-2 @4xl:row-start-1 @4xl:self-end">
            <FocusDays days={days} />
          </div>
          {machine && (
            <div className="min-w-0 @4xl:col-span-2 @4xl:row-start-3">
              <MachineSheet machine={machine} />
            </div>
          )}
        </div>
      </div>
    </FoldProvider>
  );
}
