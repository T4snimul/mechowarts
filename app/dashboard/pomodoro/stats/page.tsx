import Link from "next/link";
import { Play } from "lucide-react";
import Block from "@/components/shared/block";
import { hueOf } from "@/components/shared/course-part";
import PageHeader from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { focusStats, recentSessions, tags } from "@/lib/focus/data";
import { duration } from "@/lib/focus/format";
import { getScheduleAccess } from "@/lib/schedule/access";
import {
  formatDateLabel,
  formatWeekRange,
  todayInDhaka,
} from "@/lib/schedule/dates";
import { counted } from "@/lib/schedule/names";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import { courseNames } from "../course-names";
import Sessions, { StudyPart } from "../sessions";
import { weekDays } from "../week";

export const metadata = { title: "Stats" };

const GENERAL = "General study";
const dayOf = (date: string) => formatDateLabel(date).split(", ")[0];

export default async function FocusStatsPage() {
  await requireStudent();
  const access = await getScheduleAccess();
  if (!access) return null;
  const roll = access.studentId.slice(8);
  const [stats, sessions, courses] = await Promise.all([
    focusStats(roll),
    recentSessions(roll),
    tags(access.ownSeries),
  ]);
  const names = courseNames([
    ...sessions.flatMap(({ course }) => course ?? []),
    ...stats.courses.map(({ name }) => name),
  ]);
  const today = todayInDhaka();
  // The most time first, so a course has the same place in every bar.
  const order = stats.courses.map(({ name }) => name);
  const days = weekDays(sessions, today).map(({ sessions, ...day }) => ({
    ...day,
    parts: order.flatMap((name) => {
      const minutes = sessions
        .filter(({ course }) => (course ?? GENERAL) === name)
        .reduce((sum, { minutes }) => sum + minutes, 0);
      return minutes ? [{ name, minutes }] : [];
    }),
  }));
  const best = days.reduce((a, b) => (b.minutes > a.minutes ? b : a));
  return (
    <div className="stack page-width">
      <PageHeader
        eyebrow={formatWeekRange(stats.week)}
        title={
          stats.count
            ? duration(stats.minutes) + " of focus this week"
            : "No focus time yet this week"
        }
        detail={
          stats.count
            ? stats.today
              ? duration(stats.today) + " of it today."
              : "Nothing yet today."
            : "Finish one session on the focus timer and it shows up here."
        }
        facts={
          stats.count
            ? [
                { label: "This week", value: counted(stats.count, "session") },
                {
                  label: "Best day",
                  value: `${dayOf(best.date)}, ${duration(best.minutes)}`,
                },
              ]
            : undefined
        }
      >
        <Button asChild className="max-sm:w-full">
          <Link href="/dashboard/pomodoro">
            <Play aria-hidden /> Focus now
          </Link>
        </Button>
      </PageHeader>
      <div className="rail">
        <Block title="This week, by course" guide="days" className="@container">
          <ol
            className={cn(
              "border-ink grid grid-cols-7 gap-1.5 border-b @md:gap-4",
              best.minutes && "h-72",
            )}
          >
            {days.map(({ date, minutes, parts }) => (
              <li
                key={date}
                className="flex min-w-0 flex-col items-center justify-end gap-1.5 text-center text-sm tabular-nums"
              >
                {minutes > 0 && (
                  <span className="text-ink font-semibold">
                    {duration(minutes)}
                  </span>
                )}
                {minutes ? (
                  <span
                    aria-hidden
                    className="flex w-full flex-col gap-0.5"
                    style={{ height: (minutes / best.minutes) * 80 + "%" }}
                  >
                    {parts.map(({ name, minutes }) => (
                      <span
                        key={name}
                        {...(name !== GENERAL && hueOf(name))}
                        style={{ flexGrow: minutes }}
                        className={cn(
                          "grid min-h-1 w-full basis-0 place-items-center overflow-hidden rounded-xs",
                          name === GENERAL
                            ? "bg-steel text-ink"
                            : "bg-hue text-on-hue",
                        )}
                      >
                        {/* Too low for a word, it says nothing. */}
                        <span
                          className={cn(
                            "truncate px-1 @max-2xl:hidden",
                            minutes / best.minutes < 0.12 && "hidden",
                          )}
                        >
                          {name === GENERAL ? "General" : name}
                        </span>
                      </span>
                    ))}
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className="border-dash h-6 w-full rounded-t-xs border-[1.5px] border-b-0 border-dashed"
                  />
                )}
                <span className="sr-only">
                  {formatDateLabel(date)}
                  {minutes
                    ? ": " +
                      parts
                        .map((part) => `${part.name} ${duration(part.minutes)}`)
                        .join(", ")
                    : ", no focus time"}
                </span>
              </li>
            ))}
          </ol>
          <div
            aria-hidden
            className="mt-2 grid grid-cols-7 gap-1.5 text-center text-sm @md:gap-4"
          >
            {days.map(({ date }) => (
              <span
                key={date}
                className={
                  date === today
                    ? "text-ink font-semibold"
                    : "text-muted-foreground"
                }
              >
                {date === today ? "Today" : dayOf(date)}
              </span>
            ))}
          </div>
        </Block>
        <Block title="Where it went" guide="by-course">
          {stats.courses.length ? (
            <ul className="divide-line -my-2.5 divide-y tabular-nums">
              {stats.courses.map(({ name, minutes }) => (
                <li key={name} className="flex items-center gap-3 py-2.5">
                  <StudyPart
                    code={name === GENERAL ? null : name}
                    names={names}
                  />
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    <span className="text-ink block text-base leading-snug font-semibold">
                      {names[name]?.title ?? name}
                    </span>
                    {names[name] && (
                      <span className="text-muted-foreground block text-sm">
                        {name}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-base">
                    {duration(minutes)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-base">
              Choose a course on the timer and its time is counted here.
            </p>
          )}
        </Block>
      </div>
      <Block title="Your sessions">
        <Sessions
          roll={roll}
          sessions={sessions}
          courses={courses}
          names={names}
          today={today}
          note="The last seven days. Add what the timer missed, or correct what is wrong."
        />
      </Block>
    </div>
  );
}
