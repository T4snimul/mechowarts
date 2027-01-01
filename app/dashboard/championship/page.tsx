import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, Award, LockKeyhole, Target, Timer } from "lucide-react";
import Block from "@/components/shared/block";
import CoursePart from "@/components/shared/course-part";
import EmptyNote from "@/components/shared/empty-note";
import { foldName } from "@/components/shared/fold-cookie";
import ListRow, { ListSection } from "@/components/shared/list-row";
import PageHeader from "@/components/shared/page-header";
import ProgressTrack from "@/components/shared/progress-track";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import {
  listFridays,
  loadChampionship,
  loadResults,
  otherSeries,
  type Cover,
  type PastFriday,
} from "@/lib/championship/data";
import {
  ANSWERS_XP,
  PLACES_XP,
  TAKING_PART_XP,
} from "@/lib/championship/marks";
import {
  CHAMPIONSHIP,
  fridayHref,
  GRACE,
  MINUTES,
} from "@/lib/championship/rules";
import { settleDue } from "@/lib/championship/settle";
import { clock } from "@/lib/clock";
import { questionsHref } from "@/lib/questions/marking";
import { getScheduleAccess, type ScheduleAccess } from "@/lib/schedule/access";
import {
  addDays,
  formatDayPhrase,
  formatShortDate,
  todayInDhaka,
} from "@/lib/schedule/dates";
import { counted } from "@/lib/schedule/names";
import { requireStudent } from "@/lib/student-session";
import { cn } from "@/lib/utils";
import { ordinal } from "@/lib/leagues/rules";
import LateAnswers from "../questions/late-answers";
import Night from "./night";
import Paper from "./paper";
import Podium from "./podium";
import RefreshAt from "./refresh-at";
import Results from "./results";
import Start from "./start";

export const metadata = { title: "Championship" };

const MOST_TOPICS = 6;

export default async function ChampionshipPage({
  searchParams,
}: {
  searchParams: Promise<{ day?: string; series?: string }>;
}) {
  await requireStudent();
  const [access, params] = await Promise.all([
    getScheduleAccess(),
    searchParams,
  ]);
  if (!access) return null;
  const series = params.series ?? access.ownSeries;
  if (series === access.ownSeries || otherSeries(access).includes(series))
    await settleDue(series);
  return (
    <div className="stack page-width">
      {params.day ? (
        <OneFriday access={access} day={params.day} series={series} />
      ) : (
        <ThisWeek access={access} />
      )}
    </div>
  );
}

async function OneFriday({
  access,
  day,
  series,
}: {
  access: ScheduleAccess;
  day: string;
  series: string;
}) {
  const results = await loadResults(access, day, series);
  if (!results)
    return (
      <EmptyNote
        level="h1"
        title="There is nothing to open here"
        action={
          <Button asChild>
            <Link href={CHAMPIONSHIP}>See the championship</Link>
          </Button>
        }
      >
        No championship took place then, or it was in another series.
      </EmptyNote>
    );
  return (
    <>
      <Link
        href={CHAMPIONSHIP}
        className="text-action flex min-h-11 items-center gap-2 self-start text-base hover:underline"
      >
        <ArrowLeft aria-hidden className="size-5" /> Championship
      </Link>
      <Results results={results} roll={access.studentId.slice(8)} />
    </>
  );
}

async function ThisWeek({ access }: { access: ScheduleAccess }) {
  const now = clock();
  const today = todayInDhaka(now);
  const roll = access.studentId.slice(8);
  const [next, fridays] = await Promise.all([
    loadChampionship(access, now),
    listFridays(access, access.ownSeries),
  ]);
  if (next.state === "running")
    return (
      <Paper
        key={next.friday}
        day={next.friday}
        roll={roll}
        now={next.now}
        endsAt={next.endsAt}
        closesAt={next.closesAt}
        questions={next.questions}
      />
    );
  if (next.state === "done")
    return (
      <>
        <Night
          until={{
            label: "Time until the results",
            to: next.closesAt,
            serverNow: next.now,
          }}
          eyebrow={next.submitted ? "Your answers are in" : "Your time is up"}
          title="Results at 10 PM"
          detail={`You answered ${next.answered} of ${next.count} questions. You see your mark, your place and every solution when the championship closes.`}
        />
        <LateAnswers id={`championship ${next.friday} ${roll}`} />
        <RefreshAt at={next.closesAt + GRACE + 1000} serverNow={next.now} />
      </>
    );
  // From 10 PM until midnight, tonight's results are what matters.
  if (fridays[0]?.day === today) {
    const results = await loadResults(access, today);
    if (results)
      return (
        <>
          <Results results={results} roll={roll} />
          <Fridays rows={fridays.slice(1)} />
        </>
      );
  }
  const others = await Promise.all(
    otherSeries(access).map(async (series) => ({
      series,
      rows: await listFridays(access, series),
    })),
  );
  const last = fridays[0] && (await loadResults(access, fridays[0].day));
  const past = (
    <Fridays rows={fridays} today={today}>
      {!!last?.first.length && (
        <Podium first={last.first} count={last.questions.length} roll={roll} />
      )}
    </Fridays>
  );
  const elsewhere = others.map(({ series, rows }) => (
    <Fridays key={series} rows={rows} series={series} />
  ));
  if (next.state === "no semester")
    return (
      <>
        <EmptyNote level="h1" title="No championship yet">
          It begins on the first Friday of your semester. Your series has no
          running semester right now.
        </EmptyNote>
        {past}
        {elsewhere}
      </>
    );
  if (next.state === "skipped" || next.state === "too few")
    return (
      <>
        <PageHeader
          eyebrow={formatShortDate(next.friday)}
          title="There is no championship this Friday"
          detail={
            next.state === "too few"
              ? "The question bank has too few questions on what comes next. There is one again as soon as it has at least ten."
              : next.reason +
                (next.next
                  ? ` The next one is ${formatDayPhrase(today, next.next)}.`
                  : "")
          }
        >
          <Button asChild className="max-sm:w-full">
            <Link href={questionsHref({})}>Practise questions</Link>
          </Button>
        </PageHeader>
        {past}
        {elsewhere}
      </>
    );
  const { covers, count } = next;
  const fresh = covers.find(({ count, tried }) => tried < count) ?? covers[0];
  return (
    <>
      {next.state === "open" ? (
        <Start count={count} closesAt={next.closesAt} serverNow={next.now} />
      ) : (
        <Night
          eyebrow={formatShortDate(next.friday) + ", 8 PM to 10 PM"}
          title={`The championship is ${formatDayPhrase(today, next.friday)} at 8 PM`}
          detail={`${count} questions from past papers, about the topics below. Everyone in your series gets the same ones.`}
          until={{
            label: "Time until it begins",
            to: next.opensAt,
            serverNow: next.now,
          }}
        >
          <Button asChild size="lg" className="text-base max-sm:w-full">
            <Link href={fresh.href}>
              <Target aria-hidden /> Practise for Friday
            </Link>
          </Button>
        </Night>
      )}
      <div className={fridays.length ? "rail" : "stack"}>
        <div className="stack">
          <Covers covers={covers} open={next.state === "open"} />
          <Rules />
        </div>
        {past}
      </div>
      {elsewhere}
      <RefreshAt
        at={
          (next.state === "open" ? next.closesAt + GRACE : next.opensAt) + 1000
        }
        serverNow={next.now}
      />
    </>
  );
}

/**
 * What comes up, with the way to practise it. Not while it is open: the closed
 * solutions in those lists would show which questions are in the paper.
 */
function Covers({ covers, open }: { covers: Cover[]; open: boolean }) {
  const sum = (key: "count" | "tried") =>
    covers.reduce((total, cover) => total + cover[key], 0);
  return (
    <Block
      title={open ? "What it covers" : "Are you ready for it?"}
      aside={`${sum("tried")} of ${sum("count")} tried`}
      guide={open ? undefined : "championship-covers"}
      className="@container"
    >
      <ul className="divide-line -mt-2 divide-y">
        {covers.map(({ course, title, topics, count, tried, href }) => {
          const left = count - tried;
          const content = (
            <>
              <CoursePart code={course} />
              <span className="min-w-0 flex-1">
                <span className="text-ink block text-base font-semibold wrap-anywhere group-hover:underline group-hover:underline-offset-4">
                  {title}
                </span>
                <span
                  className={cn(
                    "text-muted-foreground text-sm wrap-anywhere",
                    // The topics of a test, but not all that was taught so far.
                    topics.length <= MOST_TOPICS ? "block" : "line-clamp-2",
                  )}
                >
                  {topics.length ? topics.join(", ") : "The whole course"}
                </span>
                <span className="mt-2 flex items-center gap-3">
                  <span className="w-full max-w-72">
                    <ProgressTrack done={tried} total={count} />
                  </span>
                  <span className="shrink-0 text-sm tabular-nums">
                    {tried
                      ? `${tried} of ${count} tried`
                      : counted(count, "question")}
                  </span>
                </span>
              </span>
              {!open && (
                <span className="border-line group-hover:border-dash text-ink flex h-10 shrink-0 items-center self-center rounded-md border px-4 text-sm font-medium tabular-nums @max-md:hidden">
                  {left ? `Practise ${left}` : "Practise again"}
                </span>
              )}
            </>
          );
          const row = "flex items-start gap-4 py-4";
          return (
            <li key={course}>
              {open ? (
                <div className={row}>{content}</div>
              ) : (
                <WarmLink cold href={href} className={"group " + row}>
                  {content}
                </WarmLink>
              )}
            </li>
          );
        })}
      </ul>
      {!open && (
        <p className="border-line text-muted-foreground border-t pt-3 text-sm">
          Open a course to practise exactly what can come up.
          {covers.some(({ topics }) => topics.length) &&
            " If its topics have too few questions, others of the same course fill the paper."}
        </p>
      )}
    </Block>
  );
}

const rules = [
  {
    icon: Timer,
    title: "One attempt",
    text: `You have ${MINUTES} minutes, at any time between 8 PM and 10 PM.`,
  },
  {
    icon: Award,
    title: `Up to ${(TAKING_PART_XP + ANSWERS_XP + PLACES_XP[0]).toLocaleString("en-US")} XP`,
    text: `Answering half of it earns ${TAKING_PART_XP} XP, right answers up to ${ANSWERS_XP}, and the first three places ${PLACES_XP[0]}, ${PLACES_XP[1]} and ${PLACES_XP[2]}.`,
  },
  {
    icon: LockKeyhole,
    title: "Results at 10 PM",
    text: "Until then, nobody can open the solutions of its courses.",
  },
];

const Rules = () => (
  <Block title="How it works" guide="championship-rules" className="@container">
    <ul className="grid gap-5 @xl:grid-cols-3 @xl:gap-6">
      {rules.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-3 @xl:flex-col @xl:gap-2">
          <Icon aria-hidden className="text-action size-6 shrink-0" />
          <span>
            <span className="text-ink block text-base font-semibold">
              {title}
            </span>
            <span className="text-muted-foreground block text-sm">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  </Block>
);

/** The ones that are over, each with the student's own result. */
function Fridays({
  rows,
  series,
  today,
  children,
}: {
  rows: PastFriday[];
  /** Another series they look after. */
  series?: string;
  today?: string;
  /** Who came first on the last one. */
  children?: ReactNode;
}) {
  if (!rows.length) return null;
  const list = rows.map(({ day, courses, count, marks, place }) => (
    <ListRow
      key={day}
      href={fridayHref(day, series)}
      title={
        today && day >= addDays(today, -7)
          ? `Last Friday, ${formatShortDate(day)}`
          : formatShortDate(day)
      }
      detail={courses.join(", ")}
      aside={
        marks === null ? (
          !series && <span className="text-muted-foreground">Not taken</span>
        ) : (
          <>
            <span className="block font-semibold">
              {marks} of {count}
            </span>
            {place && (
              <span className="text-muted-foreground">
                {ordinal(place)} place
              </span>
            )}
          </>
        )
      }
    />
  ));
  if (series)
    return (
      <ListSection
        title={`Results of ${series} Series`}
        fold={foldName("championship results", series)}
        note={counted(rows.length, "Friday")}
      >
        {list}
      </ListSection>
    );
  return (
    <Block title="Earlier Fridays" guide="championship-results">
      {children}
      <ul className="divide-line -mb-3 divide-y">{list}</ul>
    </Block>
  );
}
