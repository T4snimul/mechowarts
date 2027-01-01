import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Play } from "lucide-react";
import PersonAvatar from "@/components/schedule/teacher-avatar";
import Block from "@/components/shared/block";
import EmptyNote from "@/components/shared/empty-note";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import { Button } from "@/components/ui/button";
import {
  ANSWERS_XP,
  PLACES_XP,
  TAKING_PART_XP,
} from "@/lib/championship/marks";
import { settleDue } from "@/lib/championship/settle";
import { clock } from "@/lib/clock";
import { loadDepartmentLeague, loadLeague } from "@/lib/leagues/data";
import { ordinal, tierName } from "@/lib/leagues/rules";
import { FIX_XP, REPORT_XP } from "@/lib/questions/marking";
import {
  addDays,
  daysBetween,
  formatWeekRange,
  todayInDhaka,
} from "@/lib/schedule/dates";
import { cn } from "@/lib/utils";
import { FOCUS_XP_LIMIT } from "@/lib/xp/levels";
import Ladder from "./ladder";
import { lastWeek, outlook } from "./standing";

type Row = Awaited<ReturnType<typeof loadDepartmentLeague>>["first"][number];

const number = (value: number) => value.toLocaleString("en-US");

/** How much of the week is left. It ends when Friday does. */
function timeLeft(week: string) {
  const left = daysBetween(todayInDhaka(clock()), addDays(week, 6));
  return left <= 0
    ? "until tonight"
    : `with ${left === 1 ? "1 day" : left + " days"} left`;
}

/** Some places of a table, each with a bar beside the best one's. */
function Rows({
  title,
  hide,
  rows,
  roll,
  most,
  detail,
}: {
  title: string;
  /** Only screen readers need the title, because a line says the same. */
  hide?: boolean;
  rows: Row[];
  roll: string;
  /** The most XP in the whole table. */
  most: number;
  detail: (row: Row) => string;
}) {
  if (!rows.length) return null;
  return (
    <section aria-label={title}>
      <h3
        className={cn("text-muted-foreground pb-1 text-sm", hide && "sr-only")}
      >
        {title}
      </h3>
      <ol className="tabular-nums">
        {rows.map((row) => {
          const own = row.roll === roll;
          return (
            <li
              key={row.roll}
              className={cn(
                "grid min-h-16 grid-cols-[1.75rem_2.5rem_minmax(0,1fr)_auto] items-center gap-3 rounded-sm px-2 py-2 text-base @xl:grid-cols-[2.25rem_2.5rem_minmax(0,1fr)_minmax(0,1.2fr)_5.5rem]",
                own && "bg-selected",
              )}
            >
              <span
                className={cn(
                  "text-section",
                  row.place > 3 && !own && "text-muted-foreground",
                )}
              >
                {row.place}
              </span>
              <PersonAvatar
                size="md"
                name={row.name}
                photo={row.image ?? undefined}
              />
              <span className="min-w-0 wrap-anywhere">
                <span className="block font-semibold">
                  {own ? "You" : row.name}
                </span>
                <span className="text-muted-foreground block text-sm">
                  {detail(row)}
                </span>
              </span>
              <span className="@max-xl:hidden">
                <ProgressTrack plain done={row.xp} total={most} />
              </span>
              <span className="text-right font-semibold">
                {number(row.xp)} XP
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** Where moving up or down begins. The groups say the same to screen readers. */
function Line({ up, children }: { up?: boolean; children: ReactNode }) {
  const Arrow = up ? ArrowUp : ArrowDown;
  const rule = (
    <span
      className={cn(
        "h-0 flex-1 border-t-2",
        up ? "border-action" : "border-dash",
      )}
    />
  );
  return (
    <p
      aria-hidden
      className={cn(
        "flex items-center gap-3 py-2 text-sm font-semibold",
        up ? "text-action" : "text-muted-foreground",
      )}
    >
      {rule}
      <span className="flex items-center gap-2">
        <Arrow className="size-4" />
        {children}
      </span>
      {rule}
    </p>
  );
}

const startFocus = (
  <Button asChild className="max-sm:w-full">
    <Link href="/dashboard/pomodoro">
      <Play aria-hidden /> Earn XP with the timer
    </Link>
  </Button>
);
const nobody = (where: string) => (
  <EmptyNote title="Nobody has earned XP yet this week">
    Finish a focus session and you are the first in {where}.
  </EmptyNote>
);

/** What earns XP for a table, and what the others see of it. */
function Counts({
  rows,
  children,
}: {
  rows: [what: string, xp: string][];
  children: ReactNode;
}) {
  return (
    <Block title="What counts">
      <dl className="divide-line border-line divide-y border-b text-base">
        {rows.map(([what, xp]) => (
          <div key={what} className="flex justify-between gap-4 py-2.5">
            <dt>{what}</dt>
            <dd className="shrink-0 font-semibold tabular-nums">{xp}</dd>
          </div>
        ))}
      </dl>
      <p className="text-muted-foreground pt-3 text-sm">{children}</p>
    </Block>
  );
}
const focus: [string, string] = [
  `A minute of focus, up to ${FOCUS_XP_LIMIT} a day`,
  "1 XP",
];
const mistakes: [string, string][] = [
  ["A mistake you find", REPORT_XP + " XP"],
  ["A mistake you fix", FIX_XP + " XP"],
];

/** The leagues and what counts on the left, the table of this week beside it. */
function Layout({
  ladder,
  counts,
  children,
}: {
  ladder?: ReactNode;
  counts: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-4.5 xl:grid-cols-[19rem_minmax(0,1fr)] xl:grid-rows-[auto_1fr]">
      {ladder}
      <div
        className={cn(
          "min-w-0 xl:col-start-2 xl:row-start-1",
          ladder && "xl:row-span-2",
        )}
      >
        {children}
      </div>
      <div className="min-w-0 xl:col-start-1">{counts}</div>
    </div>
  );
}

export async function SeriesLeague({
  roll,
  views,
}: {
  roll: string;
  /** The way to the other table. */
  views?: ReactNode;
}) {
  const series = roll.slice(0, 2);
  await settleDue(series);
  const { week, tier, rows, upFrom, safeFrom, last } = await loadLeague(roll);
  const own = rows.find((row) => row.roll === roll);
  const name = tierName(tier);
  const group = (move: number) => ({
    rows: rows.filter((row) => row.move === move),
    roll,
    most: rows[0]?.xp ?? 0,
    detail: (row: Row) => "Level " + row.level,
  });
  const [up, stay, down] = [1, 0, -1].map(group);
  return (
    <>
      <PageHeader
        eyebrow={formatWeekRange(week)}
        title={
          own
            ? `You are ${ordinal(own.place)} in ${name}, ${timeLeft(week)}`
            : `You are in ${name}, ${timeLeft(week)}`
        }
        detail={[
          !own && last && lastWeek(last),
          rows.length && outlook({ own, tier, upFrom, safeFrom }),
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {startFocus}
      </PageHeader>
      <Layout
        ladder={<Ladder tier={tier} />}
        counts={
          <Counts
            rows={[
              focus,
              ["Four focus days in a week", "50 XP"],
              [
                "Championship",
                `up to ${number(TAKING_PART_XP + ANSWERS_XP + PLACES_XP[0])} XP`,
              ],
              ...mistakes,
            ]}
          >
            Learned topics and lessons raise your level but don’t count here.
            Your series sees your name, level and XP, never what you studied.
          </Counts>
        }
      >
        <Block
          title={`${name} in ${series} Series`}
          aside={views}
          guide="league"
          className="@container"
        >
          {rows.length ? (
            <>
              <Rows title={`Moving up to ${tierName(tier + 1)}`} hide {...up} />
              {!!up.rows.length && (
                <Line up>Moves up to {tierName(tier + 1)}</Line>
              )}
              <Rows title={"Staying in " + name} hide {...stay} />
              {!!down.rows.length && (
                <Line>Moves down to {tierName(tier - 1)}</Line>
              )}
              <Rows
                title={`Moving down to ${tierName(tier - 1)}`}
                hide
                {...down}
              />
            </>
          ) : (
            nobody(name)
          )}
          <p className="border-line text-muted-foreground mt-3 border-t pt-3 text-sm">
            Everyone starts from zero on Saturday.
          </p>
        </Block>
      </Layout>
    </>
  );
}

export async function DepartmentLeague({
  roll,
  views,
}: {
  roll: string;
  views?: ReactNode;
}) {
  const { week, count, own, first, lower } = await loadDepartmentLeague(roll);
  const shared = {
    roll,
    most: first[0]?.xp ?? 0,
    detail: (row: Row) => row.roll.slice(0, 2) + " Series",
  };
  return (
    <>
      <PageHeader
        eyebrow={formatWeekRange(week)}
        title={
          own
            ? `You are ${ordinal(own.place)} in the department, ${timeLeft(week)}`
            : `The whole department, ${timeLeft(week)}`
        }
        detail={
          !count
            ? undefined
            : own
              ? count === 1
                ? "Nobody else has earned XP yet."
                : `Out of ${count} students who earned XP.`
              : "Finish a focus session to join this week’s table."
        }
      >
        {startFocus}
      </PageHeader>
      <Layout
        counts={
          <Counts rows={[focus, ...mistakes]}>
            Only what means the same in every year counts in the department.
          </Counts>
        }
      >
        <Block
          title="Everyone this week"
          aside={views}
          guide="league"
          className="@container"
        >
          {count ? (
            <div className="grid gap-4">
              <Rows title="First places" rows={first} {...shared} />
              <Rows title="Your place" rows={lower} {...shared} />
            </div>
          ) : (
            nobody("the department")
          )}
        </Block>
      </Layout>
    </>
  );
}
