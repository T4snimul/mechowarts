import type { ReactNode } from "react";
import type { loadXp } from "@/lib/xp/data";

const sources = {
  focus: "Focus time",
  steady: "Four focus days",
  topic: "Topics learned",
  lesson: "Lessons",
  championship: "Championship",
  cgpa: "Higher CGPA",
  report: "Mistakes you found",
  fix: "Questions you fixed",
  blood: "Blood you gave",
} as const;
type Source = keyof typeof sources;

const number = (value: number) => value.toLocaleString("en-US");

/** The student's level, what is left of it, and where this week's XP came from. */
export default function Level({
  xp,
}: {
  xp: Awaited<ReturnType<typeof loadXp>>;
}) {
  const earned = (Object.keys(sources) as Source[]).filter((s) => xp.week[s]);
  return (
    <div className="grid min-w-0 flex-1 gap-x-10 gap-y-4 @3xl:grid-cols-[minmax(0,1fr)_17rem]">
      <section aria-labelledby="level-title" className="min-w-0 self-center">
        <h2 id="level-title" className="text-section text-ink">
          Level {xp.level}
        </h2>
        <p className="text-base tabular-nums">
          {number(xp.left)} XP to level {xp.level + 1}
        </p>
      </section>
      {earned.length ? (
        <div className="min-w-0 self-center">
          <h3 className="text-muted-foreground text-sm">Earned this week</h3>
          <dl className="divide-line divide-y text-base tabular-nums">
            {earned.map((source) => (
              <div key={source} className="flex justify-between gap-4 py-1.5">
                <dt>{sources[source]}</dt>
                <dd className="text-ink font-semibold">
                  {number(xp.week[source])} XP
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <p className="text-muted-foreground self-center text-sm">
          No XP yet this week. Finish a focus session or learn a topic to earn
          some.
        </p>
      )}
    </div>
  );
}

/** A ring around the picture that closes when the next level is reached. */
export function LevelRing({
  done,
  size,
  children,
}: {
  done: number;
  size: number;
  children: ReactNode;
}) {
  return (
    <div className="relative shrink-0 self-start p-3">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          strokeWidth="5"
          className="stroke-steel"
        />
        <circle
          cx="50"
          cy="50"
          r="47"
          fill="none"
          strokeWidth="5"
          pathLength={size}
          strokeDasharray={`${done} ${size}`}
          className="stroke-earned"
        />
      </svg>
      {children}
    </div>
  );
}
