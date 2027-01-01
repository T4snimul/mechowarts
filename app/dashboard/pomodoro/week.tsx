import Link from "next/link";
import { duration } from "@/lib/focus/format";
import type { RecentSession } from "@/lib/focus/data";
import { addDays, formatDateLabel, weekStartFor } from "@/lib/schedule/dates";

/** The days of this week, from the sessions of the last seven days. */
export function weekDays(sessions: RecentSession[], today: string) {
  const first = weekStartFor(today);
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(first, i);
    const own = sessions.filter((session) => session.date === date);
    return {
      date,
      sessions: own,
      minutes: own.reduce((sum, { minutes }) => sum + minutes, 0),
    };
  });
}

/** The week in small bars beside the timer. Stats has the rest. */
export default function Week({
  sessions,
  today,
}: {
  sessions: RecentSession[];
  today: string;
}) {
  const days = weekDays(sessions, today);
  const longest = Math.max(...days.map(({ minutes }) => minutes));
  const total = days.reduce((sum, { minutes }) => sum + minutes, 0);
  return (
    <section aria-labelledby="focus-week" className="grid gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="focus-week" className="text-section">
          This week
        </h2>
        <Link
          href="/dashboard/pomodoro/stats"
          className="text-muted-foreground hover:text-ink text-sm underline underline-offset-4"
        >
          Stats
        </Link>
      </div>
      <p className="text-title tabular-nums">
        {total ? duration(total) : "Not begun yet"}
      </p>
      <div aria-hidden className="grid grid-cols-7 gap-1.5">
        {days.map(({ date, minutes }) => (
          <span key={date} className="flex flex-col justify-end gap-1.5">
            <span
              className={
                "rounded-xs border " +
                (minutes
                  ? "border-earned bg-earned"
                  : "border-dash h-3 border-dashed")
              }
              style={
                minutes
                  ? { height: Math.max(0.5, (minutes / longest) * 5) + "rem" }
                  : undefined
              }
            />
            <span
              className={
                "text-center text-sm " +
                (date === today
                  ? "text-ink font-semibold"
                  : "text-muted-foreground")
              }
            >
              {formatDateLabel(date)[0]}
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
