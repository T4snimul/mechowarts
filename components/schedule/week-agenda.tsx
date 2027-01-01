"use client";

import { Fragment, useState, type ReactNode } from "react";
import { hueOf } from "@/components/shared/course-part";
import Tag from "@/components/shared/tag";
import WarmLink from "@/components/shared/warm-link";
import {
  addDays,
  dayNameForDate,
  formatTime12,
  formatTimeRange,
  timeInDhaka,
  todayInDhaka,
} from "@/lib/schedule/dates";
import { labLabels } from "@/lib/schedule/groups";
import { counted } from "@/lib/schedule/names";
import { entryTimes } from "@/lib/schedule/routine";
import type { RoutineGridEntry } from "@/lib/schedule/types";
import { useNow } from "@/lib/use-now";
import { cn } from "@/lib/utils";
import type { CalendarDeadline, CalendarExam } from "./routine-grid";

const short = (time: string) => formatTime12(time).replace(/ [AP]M$/, "");

/** "3 classes and a lab" */
function countOf(entries: RoutineGridEntry[]) {
  const labs = entries.filter(({ kind }) => kind === "lab").length;
  const classes = entries.length - labs;
  return [
    classes && counted(classes, "class", "classes"),
    labs && (labs === 1 ? "a lab" : labs + " labs"),
  ]
    .filter(Boolean)
    .join(" and ")
    .replace(/^a/, "A");
}

/**
 * The calendar on a phone: the days on top, and below them one day as a list,
 * with a red line for now.
 */
export default function WeekAgenda({
  dates,
  date: first,
  entries,
  exams,
  deadlines,
  serverNow,
  vacationOn,
  tools,
  chips,
  actions,
  onOpen,
  onDeadline,
}: {
  /** The days of the week, or only the one that is asked for. */
  dates: string[];
  date: string;
  entries: RoutineGridEntry[];
  exams: CalendarExam[];
  /** What is due outside a class. */
  deadlines: CalendarDeadline[];
  serverNow: number;
  vacationOn: (date: string) => string | undefined;
  /** Beside the title. */
  tools?: ReactNode;
  /** What is due in a class. */
  chips: (entry: RoutineGridEntry) => ReactNode;
  /** The tick of a class, or the marks of a test. */
  actions: (entry: RoutineGridEntry) => ReactNode;
  onOpen: (entry: RoutineGridEntry, pressed: HTMLElement) => void;
  onDeadline: (key: string, pressed: HTMLElement) => void;
}) {
  const clock = new Date(useNow(serverNow));
  const today = todayInDhaka(clock);
  const now = timeInDhaka(clock);
  const [chosen, setChosen] = useState(
    dates.includes(first) ? first : dates[0],
  );
  const isToday = chosen === today;
  const on = (date: string) =>
    entries
      .filter((entry) => entry.date === date)
      .sort((a, b) => entryTimes(a).start.localeCompare(entryTimes(b).start));
  const classes = on(chosen);
  const held = classes.filter(({ cancelled }) => !cancelled);
  const ahead = held.filter((entry) => entryTimes(entry).end > now).length;
  const rest = vacationOn(chosen);
  const title = !held.length
    ? "No classes"
    : !isToday
      ? countOf(held)
      : counted(held.length, "class", "classes") +
        (ahead ? `, ${ahead} to go` : ", all done");

  const rows = [
    ...classes.map((entry) => ({
      key: entry.key,
      time: entryTimes(entry).start,
      over: isToday ? entryTimes(entry).end <= now : chosen < today,
      node: (over: boolean) => (
        <ClassCard
          entry={entry}
          over={over && dates.includes(today)}
          chips={chips(entry)}
          actions={actions(entry)}
          onOpen={onOpen}
        />
      ),
    })),
    ...exams
      .filter(({ date }) => date === chosen)
      .map((exam) => ({
        key: exam.id,
        time: exam.startTime,
        over: false,
        node: () => (
          <WarmLink
            cold
            href={exam.href}
            {...hueOf(exam.code)}
            className="border-hue bg-tint block rounded-sm border-l-[5px] px-3.5 py-3"
          >
            <strong className="block font-semibold">
              {exam.code} · Semester exam
            </strong>
            <span className="text-muted-foreground block text-sm">
              {[formatTimeRange(exam.startTime, exam.endTime), exam.room]
                .filter(Boolean)
                .join(", ")}
            </span>
          </WarmLink>
        ),
      })),
    ...deadlines
      .filter(({ date }) => date === chosen)
      .map((deadline) => ({
        key: deadline.key,
        time: deadline.time,
        over: false,
        node: () => (
          <button
            type="button"
            {...hueOf(deadline.code)}
            onClick={(event) => onDeadline(deadline.key, event.currentTarget)}
            className="border-hue block w-full rounded-sm border border-dashed px-3.5 py-3 text-left"
          >
            <strong className="block font-semibold wrap-anywhere">
              {deadline.title}
            </strong>
            <span className="text-muted-foreground block text-sm font-normal">
              {deadline.code}, {deadline.kind.toLowerCase()}
              {deadline.mark?.status === "submitted" ? ", submitted" : " due"}
            </span>
          </button>
        ),
      })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  /** The line stands before the first thing that has not begun. */
  const line = isToday ? rows.findIndex(({ time }) => time > now) : -1;

  const after = addDays(chosen, 1);
  const next = dates.includes(after) ? after : undefined;
  const nextClasses = next
    ? on(next).filter(({ cancelled }) => !cancelled)
    : [];
  const nextDue = deadlines.filter(({ date }) => date === next);

  return (
    <div className="h-full overflow-y-auto px-4.5 pt-4 pb-[calc(1.5rem+var(--timer-room))] text-base">
      {dates.length > 1 && (
        <div role="group" aria-label="Days" className="mb-5 flex gap-1.5">
          {dates.map((date) => (
            <button
              key={date}
              type="button"
              aria-pressed={date === chosen}
              aria-current={date === today ? "date" : undefined}
              onClick={() => setChosen(date)}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center rounded-md border py-2 text-sm leading-tight",
                date === chosen
                  ? "border-ink bg-ink text-sheet"
                  : "border-line bg-sheet",
                date === today && date !== chosen && "border-danger",
              )}
            >
              <span className="font-normal">{dayNameForDate(date)}</span>
              <span className="text-section tabular-nums">
                {Number(date.slice(8))}
              </span>
            </button>
          ))}
        </div>
      )}
      <div className="mb-4 flex min-h-11 items-center justify-between gap-3">
        <h2 className="text-title min-w-0">{title}</h2>
        <div className="shrink-0">{tools}</div>
      </div>
      {rest && <p className="mb-4">Vacation · {rest}</p>}
      <ol className="grid gap-2">
        {rows.map(({ key, time, over, node }, index) => (
          <Fragment key={key}>
            {index === line && <NowRow time={now} />}
            <li className="grid grid-cols-[3.25rem_minmax(0,1fr)]">
              <time
                className={cn(
                  "pt-3 text-sm tabular-nums",
                  over ? "text-muted-foreground" : "text-ink",
                )}
              >
                {short(time)}
              </time>
              {node(over)}
            </li>
          </Fragment>
        ))}
        {isToday && rows.length > 0 && line < 0 && <NowRow time={now} />}
      </ol>
      {next && (nextClasses.length > 0 || nextDue.length > 0) && (
        <button
          type="button"
          onClick={() => setChosen(next)}
          className="sheet mt-4 block w-full text-left"
        >
          <span className="block font-semibold">
            {next === addDays(today, 1) ? "Tomorrow" : dayNameForDate(next)}
          </span>
          <span className="text-muted-foreground block text-base font-normal">
            {[
              nextClasses.length > 0 &&
                `${countOf(nextClasses)}, from ${formatTime12(entryTimes(nextClasses[0]).start)}.`,
              ...nextDue.map(
                ({ title, time }) => `${title}, due at ${formatTime12(time)}.`,
              ),
            ]
              .filter(Boolean)
              .join(" ")}
          </span>
        </button>
      )}
    </div>
  );
}

function NowRow({ time }: { time: string }) {
  return (
    <li className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-center py-1">
      <span className="text-danger text-sm font-semibold tabular-nums">
        <span className="sr-only">Now, </span>
        {short(time)}
      </span>
      <span aria-hidden className="border-danger border-t-2" />
    </li>
  );
}

function ClassCard({
  entry,
  over,
  chips,
  actions,
  onOpen,
}: {
  entry: RoutineGridEntry;
  over: boolean;
  chips: ReactNode;
  actions: ReactNode;
  onOpen: (entry: RoutineGridEntry, pressed: HTMLElement) => void;
}) {
  const { cancelled } = entry;
  const test = entry.kind === "test" || entry.labFinal;
  const quiet = "text-muted-foreground block text-sm font-normal";
  return (
    <div
      {...hueOf(entry.courseCode)}
      className={cn(
        "relative rounded-sm border-l-[5px] px-3.5 py-3",
        cancelled
          ? "border-line bg-sheet text-muted-foreground"
          : over
            ? "border-hue/50 bg-tint/50 text-muted-foreground"
            : "border-hue bg-tint text-ink",
        !cancelled && !over && entry.kind === "lab" && "hatch-end",
      )}
    >
      <button
        type="button"
        onClick={(event) => onOpen(entry, event.currentTarget)}
        className="block w-full text-left after:absolute after:inset-0"
      >
        <span
          className={cn(
            "block leading-snug font-semibold",
            cancelled && "line-through",
          )}
        >
          {entry.courseTitle}
        </span>
        {(cancelled || entry.changed) && (
          <strong className="block text-sm">
            {entry.movedTo
              ? "Moved to " + entry.movedTo
              : cancelled
                ? "Cancelled"
                : entry.changed}
          </strong>
        )}
        <span className={quiet}>
          {[
            entry.courseCode,
            !cancelled && (entry.room || "Room not set"),
            entry.labGroup && labLabels[entry.labGroup],
          ]
            .filter(Boolean)
            .join(", ")}
        </span>
        {!over && !cancelled && (
          <span className={quiet}>{entry.teacherNames.join(", ")}</span>
        )}
        {entry.kind === "test" && entry.topics && !over && (
          <span className={cn(quiet, "line-clamp-2")}>{entry.topics}</span>
        )}
      </button>
      {(test || chips || actions) && (
        <div className="pointer-events-none relative z-10 mt-1 flex flex-wrap items-center justify-end gap-1.5">
          {test && !cancelled && (
            <Tag tone="test">{entry.labFinal ? "Lab final" : "Class test"}</Tag>
          )}
          {chips}
          {actions}
        </div>
      )}
    </div>
  );
}
