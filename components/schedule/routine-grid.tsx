"use client";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import AttendanceButtons from "./attendance-buttons";
import BulkAttendance from "./bulk-attendance";
import CourseDetails, {
  CalendarMarks,
  testOf,
  type CourseInfo,
} from "./course-details";
import { Check } from "lucide-react";
import CoursePart, { hueOf } from "@/components/shared/course-part";
import Tag from "@/components/shared/tag";
import WarmLink from "@/components/shared/warm-link";
import { Button } from "@/components/ui/button";
import {
  Fragment,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type ReactNode,
} from "react";

import { PERIOD_SLOTS } from "@/constants";
import {
  addDays,
  daysBetween,
  validatePeriodSpan,
  DAY_OFFSETS as teachingOffsets,
  isSchoolDay,
  dayNameForDate,
  formatDateLabel,
  formatShortDate,
  formatTime12,
  formatTimeRange,
  periodRangesOverlap,
  timeInDhaka,
} from "@/lib/schedule/dates";
import type {
  LabGroup,
  RoutineGridEntry,
  ScheduleDayName,
  Submission,
} from "@/lib/schedule/types";
import type { Vacation } from "@/lib/schedule/types";
import type { CalendarView } from "@/lib/schedule/calendar";
import { groupsOverlap, labLabels } from "@/lib/schedule/groups";
import { occurrenceId } from "@/lib/schedule/attendance";
import { byStart, entryTimes } from "@/lib/schedule/routine";
import { cn } from "@/lib/utils";
import SubmissionDetails from "./submission-details";
import TeacherNames from "./teacher-names";
import { ScrollArea } from "@/components/ui/scroll-area";
import NowLine from "./now-line";
import { overStyle } from "./routine-entry-style";
import WeekAgenda from "./week-agenda";
import WeekPicker from "./week-picker";

function measureCorner(corner: HTMLDivElement | null) {
  if (!corner) return;
  const viewport = corner.closest<HTMLElement>(".calendar-scroll");
  if (!viewport || typeof ResizeObserver === "undefined") return;
  const measure = () => {
    viewport.style.setProperty("--calendar-header", corner.offsetHeight + "px");
    viewport.style.setProperty("--calendar-axis", corner.offsetWidth + "px");
  };
  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(corner, { box: "border-box" });
  return () => observer.disconnect();
}

/** Opens on a day, or a changed class, when not everything fits the screen. */
function reveal(node: HTMLElement | null) {
  const viewport = node?.closest<HTMLElement>(
    '[data-slot="scroll-area-viewport"]',
  );
  const corner = viewport?.querySelector<HTMLElement>("[data-calendar-corner]");
  if (!node || !viewport || !corner) return;
  const cell = node.getBoundingClientRect();
  const view = viewport.getBoundingClientRect();
  if (cell.right > view.right)
    viewport.scrollLeft += cell.left - view.left - corner.offsetWidth;
  if (cell.bottom > view.bottom)
    viewport.scrollTop += cell.top - view.top - corner.offsetHeight;
}

/** The sheet the calendar lies on. It scrolls inside, and fills small screens. */
const frame =
  "calendar-scroll border-line bg-sheet min-h-0 flex-1 overflow-hidden lg:rounded-xl lg:border";

const DAY_OFFSETS = { ...teachingOffsets, Thu: 5, Fri: 6 };
const schoolDays: ScheduleDayName[] = ["Sat", "Sun", "Mon", "Tue", "Wed"];

function slotRowIndex(period: number) {
  return PERIOD_SLOTS.findIndex((slot) => slot.period === period);
}

const kindNames = { class: "Class", lab: "Lab", test: "Class test" };

/** "P4", or the time of a test that has its own. */
const slotLabel = (entry: RoutineGridEntry) =>
  entry.startTime
    ? formatTime12(entry.startTime)
    : "P" +
      entry.firstPeriod +
      (entry.periodCount > 1
        ? "–P" + (entry.firstPeriod + entry.periodCount - 1)
        : "");

export type CalendarExam = {
  id: string;
  code: string;
  date: string;
  startTime: string;
  endTime: string;
  room: string | null;
  href: string;
};
/** It opens the course. */
function ExamEntry({ exam }: { exam: CalendarExam }) {
  return (
    <WarmLink
      cold
      href={exam.href}
      {...hueOf(exam.code)}
      className="border-hue bg-tint hover:ring-hue/40 focus-visible:ring-primary m-0.5 block rounded-sm border-l-[5px] px-2 py-1 text-sm leading-tight outline-none ring-inset hover:ring-1 focus-visible:ring-2 max-lg:min-h-11"
    >
      <strong>{exam.code} · Semester exam</strong>
      <span className="block">
        {formatTimeRange(exam.startTime, exam.endTime)}
      </span>
      {exam.room && <span className="block">{exam.room}</span>}
    </WarmLink>
  );
}

export type CalendarDeadline = Pick<
  Submission,
  "key" | "title" | "details" | "files" | "mark"
> & {
  code: string;
  /** "Assignment" */
  kind: string;
  date: string;
  time: string;
  group?: LabGroup | null;
  /** The classes it is due in, by their key. Those show it themselves. */
  on: string[];
  href: string;
};

/** "Assignment", as "CT" is on a class test. Handed in, it is only an outline. */
function DueChip({
  due: { kind, mark },
  over,
}: {
  due: CalendarDeadline;
  over?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-sm border px-1.5 text-sm leading-tight font-semibold",
        mark?.status === "submitted"
          ? "border-current"
          : over
            ? "bg-steel text-ink border-transparent"
            : "bg-ink text-sheet border-transparent",
      )}
    >
      {mark?.status === "submitted" && (
        <Check aria-label="Submitted:" role="img" className="size-3.5" />
      )}
      {kind}
    </span>
  );
}

/** Dashed, as everything that is still to do. It opens what to hand in. */
function DeadlineEntry({
  deadline,
  short,
  onOpen,
}: {
  deadline: CalendarDeadline;
  /** Leaves out its kind, which the opened one says too. */
  short?: boolean;
  onOpen: (pressed: HTMLElement) => void;
}) {
  return (
    <button
      type="button"
      title={deadline.title}
      {...hueOf(deadline.code)}
      onClick={(event) => onOpen(event.currentTarget)}
      className="border-hue hover:bg-tint focus-visible:ring-primary m-0.5 block w-[calc(100%-0.25rem)] self-start rounded-sm border border-dashed px-2 py-1 text-left text-sm leading-tight outline-none ring-inset focus-visible:ring-2 max-lg:min-h-11"
    >
      <strong className="line-clamp-1 wrap-anywhere">{deadline.title}</strong>
      <span className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-normal">
        <span>
          {deadline.code}, {formatTime12(deadline.time)}
        </span>
        {(!short || deadline.mark?.status === "submitted") && (
          <DueChip due={deadline} />
        )}
      </span>
    </button>
  );
}

export interface GridData {
  exams?: CalendarExam[];
  deadlines?: CalendarDeadline[];
  weekStart: string;
  entries: RoutineGridEntry[];
  today?: string;
  date?: string;
  view?: CalendarView;
  weeks?: { week: string; label: string }[];
  courseInfo?: Record<string, CourseInfo>;
  vacations?: Vacation[];
  weekends?: boolean;
}
export default function RoutineGrid({
  view = "week",
  date: anchor,
  weeks = [],
  exams = [],
  deadlines = [],
  vacations = [],
  courseInfo = {},
  weekends = false,
  weekStart,
  entries,
  today,
  now,
  onEdit,
  onVacation,
  onAdd,
  onRestore,
  manageSubmissions,
}: GridData & {
  /** In milliseconds. It draws the line for now, and the list of a phone. */
  now?: number;
  manageSubmissions?: (target: RoutineGridEntry | string) => ReactNode;
  onVacation?: (vacation: Vacation, originalStart: string) => void;
  /** `from` is what was pressed, so that the keyboard can go back to it. */
  onEdit?: (entry: RoutineGridEntry, from?: HTMLElement | null) => void;
  onAdd?: (day: ScheduleDayName, firstPeriod: number) => void;
  /** Brings back a class or a test that was called off or moved away. */
  onRestore?: (entry: RoutineGridEntry) => void;
}) {
  const [detail, setDetail] = useState<RoutineGridEntry | null>(null);
  /** The opened deadline that is in no class, by its key. */
  const [opened, setOpened] = useState<string>();
  const from = useRef<HTMLElement>(null);
  const dueOn = (entry: RoutineGridEntry) =>
    deadlines.filter(({ on }) => on.includes(entry.key));
  const loose = deadlines.filter(({ on }) => !on.length);
  const openDeadline = deadlines.find(({ key }) => key === opened);
  const visibleDays: (keyof typeof DAY_OFFSETS)[] = weekends
    ? [...schoolDays, "Thu", "Fri"]
    : schoolDays;
  // No period is on Thursday or Friday, so they share one narrow column.
  const side = view === "week" && weekends && !weeks.length;
  const DAYS =
    view === "day"
      ? visibleDays.filter((d) => d === dayNameForDate(anchor ?? weekStart))
      : side
        ? schoolDays
        : visibleDays;
  const clock = now === undefined ? undefined : timeInDhaka(new Date(now));
  const current =
    !!today && weekStart <= today && today <= addDays(weekStart, 6);
  /** What is over steps back, unless the whole week is. */
  const isOver = (entry: RoutineGridEntry) =>
    !!clock &&
    !!today &&
    (weeks.length > 0 || current) &&
    (entry.date < today ||
      (entry.date === today && entryTimes(entry).end <= clock));
  const vacation = (date: string) =>
    vacations.find((v) => v.start <= date && date <= v.end);
  const openEntry = (entry: RoutineGridEntry, pressed: HTMLElement) => {
    from.current = pressed;
    // Whoever edits goes straight to the form, unless there is more to see.
    if (
      onEdit &&
      !entry.cancelled &&
      !courseInfo[entry.courseId]?.semesterId &&
      !dueOn(entry).length
    )
      onEdit(entry, pressed);
    else setDetail(entry);
  };

  type DragItem = RoutineGridEntry | { vacation: Vacation; date: string };
  const [drag, setDrag] = useState<DragItem | null>(null);
  const [hover, setHover] = useState<string>();
  function resetDrag() {
    setDrag(null);
    setHover(undefined);
  }
  function draggable(item: DragItem) {
    if (!("vacation" in item ? onVacation : onEdit)) return {};
    return {
      draggable: true,
      title: "Drag to move or click to edit",
      onDragStart(event: DragEvent) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData(
          "text/plain",
          "vacation" in item ? item.vacation.name : item.courseCode,
        );
        setDrag(item);
      },
      onDragEnd: resetDrag,
    };
  }
  function target(date: string, period?: number) {
    if (!drag) return {};
    const day = dayNameForDate(date);
    const key = date + "/" + period;
    const firstPeriod = period ?? ("vacation" in drag ? 0 : drag.firstPeriod);
    if (
      !("vacation" in drag) &&
      (!isSchoolDay(day) ||
        (drag.source === "weekly" && vacation(date)) ||
        (period !== undefined &&
          !validatePeriodSpan(firstPeriod, drag.periodCount)))
    )
      return {};
    return {
      "data-over": hover === key || undefined,
      onDragOver(event: DragEvent) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setHover(key);
      },
      onDragLeave() {
        setHover((current) => (current === key ? undefined : current));
      },
      onDrop(event: DragEvent) {
        event.preventDefault();
        resetDrag();
        if ("vacation" in drag) {
          const shift = daysBetween(drag.date, date);
          const v = drag.vacation;
          if (shift)
            onVacation?.(
              {
                ...v,
                start: addDays(v.start, shift),
                end: addDays(v.end, shift),
              },
              v.start,
            );
        } else if (
          isSchoolDay(day) &&
          (drag.date !== date || drag.firstPeriod !== firstPeriod)
        ) {
          onEdit?.({
            ...drag,
            originalDate: drag.date,
            date,
            day,
            firstPeriod,
          });
        }
      },
    };
  }
  function vacationLabel(date: string) {
    const v = vacation(date);
    if (!v) return null;
    const label = "Vacation · " + v.name;
    return onVacation ? (
      <button
        type="button"
        {...draggable({ vacation: v, date })}
        className="max-w-full cursor-grab truncate text-left align-middle font-medium underline-offset-2 hover:underline"
        onClick={() => onVacation(v, v.start)}
      >
        {label}
      </button>
    ) : (
      <span>{label}</span>
    );
  }
  function entryActions(entry: RoutineGridEntry) {
    const info = courseInfo[entry.courseId];
    if (entry.cancelled) return null;
    if (entry.kind !== "test") {
      // Everyone counts as present, so on other days only an absence shows.
      // It is changed in the opened class, or for several at once.
      const session = info?.sessions?.find(
        (one) => one.id === occurrenceId(entry),
      );
      if (entry.date !== today && session?.present !== false) return null;
      return <AttendanceButtons entry={entry} info={info} today={today} />;
    }
    const test = testOf(entry, info);
    return test ? <CalendarMarks test={test} small /> : null;
  }
  function creditLabel(entry: RoutineGridEntry) {
    const value = courseInfo[entry.courseId]?.credits;
    return value ? (
      <span className="shrink-0 text-sm font-medium">{Number(value)} cr</span>
    ) : null;
  }
  /** Whole names where there is room for them, else as much as fits. */
  function teacherLine(entry: RoutineGridEntry, roomy: boolean) {
    const letters = courseInfo[entry.courseId]?.letters;
    const names = entry.teacherNames.map(
      (name) => (view !== "day" && letters?.[name]) || name,
    );
    return (
      <p
        title={entry.teacherNames.join(", ")}
        className={cn(
          "text-muted-foreground min-w-0",
          roomy ? "wrap-anywhere" : "flex-1 truncate",
        )}
      >
        {names.join(", ")}
      </p>
    );
  }
  const parallel = entries
    .filter((a) => a.labGroup === "first" || a.labGroup === "second")
    .filter((a) =>
      entries.some(
        (b) =>
          a.day === b.day &&
          b.labGroup &&
          !groupsOverlap(a.labGroup, b.labGroup) &&
          periodRangesOverlap(
            a.firstPeriod,
            a.periodCount,
            b.firstPeriod,
            b.periodCount,
          ),
      ),
    );
  // Every day is as wide as the others, also one with two labs at once.
  const dayWidth = parallel.length ? 180 : 150;
  const bulk = (fallback: string) => (
    <BulkAttendance
      entries={entries.filter((entry) => DAYS.includes(entry.day))}
      courseInfo={courseInfo}
      today={today}
      fallback={fallback}
    />
  );
  const attendanceCorner = bulk(weeks.length ? "Week" : "Period");
  /** The exams of a day, and what is due on it. */
  const examsOn = (date: string, short = false) => [
    ...exams
      .filter((exam) => exam.date === date)
      .map((exam) => <ExamEntry key={exam.id} exam={exam} />),
    ...loose
      .filter((deadline) => deadline.date === date)
      .map((deadline) => (
        <DeadlineEntry
          key={deadline.key}
          deadline={deadline}
          short={short}
          onOpen={(pressed) => {
            from.current = pressed;
            setOpened(deadline.key);
          }}
        />
      )),
  ];
  const hasDeadlines = DAYS.some((day) =>
    loose.some(({ date }) => date === addDays(weekStart, DAY_OFFSETS[day])),
  );
  const hasExams = DAYS.some((day) =>
    exams.some((exam) => exam.date === addDays(weekStart, DAY_OFFSETS[day])),
  );
  // Two short tests can share a grid cell without sharing any minutes.
  const abovePeriods = (entry: RoutineGridEntry) =>
    !entry.firstPeriod ||
    (!!entry.startTime &&
      (entry.kind !== "test" ||
        !validatePeriodSpan(entry.firstPeriod, entry.periodCount) ||
        entries.some(
          (other) =>
            other !== entry &&
            other.day === entry.day &&
            other.kind === "test" &&
            periodRangesOverlap(
              entry.firstPeriod,
              entry.periodCount,
              other.firstPeriod,
              other.periodCount,
            ),
        )));
  const between = entries
    .filter((entry) => abovePeriods(entry) && DAYS.includes(entry.day))
    .sort(byStart);
  const hasTop = hasExams || hasDeadlines || between.length > 0;
  const firstRow = hasTop ? 3 : 2;
  // A usual week fits a laptop. A box is never as high as its words, but as its
  // periods, so it says what it has room for.
  const rowTemplate = [
    "minmax(2.25rem,auto)",
    ...(hasTop ? ["auto"] : []),
    ...PERIOD_SLOTS.map((slot) =>
      slot.period < 0 ? "1.5rem" : "minmax(var(--period),1fr)",
    ),
  ].join(" ");
  // Phones show one day at a time as a list. Whoever edits needs the squares.
  const list = now !== undefined && !onEdit && !weeks.length && DAYS.length > 0;
  const shown = [...new Map(entries.map((e) => [e.courseCode, e])).values()]
    .filter(({ kind }) => kind !== "test")
    .sort((a, b) => a.courseCode.localeCompare(b.courseCode));
  // Whoever comes for a change of this day finds it, also late in the day.
  const news =
    view === "day" && entries.find((e) => e.changed || e.cancelled)?.key;
  /** One box of the grid. `place` is where it goes, unless it has no period. */
  function renderEntry(entry: RoutineGridEntry, place?: CSSProperties) {
    const { cancelled } = entry;
    const due = dueOn(entry);
    const half = parallel.includes(entry);
    const roomy = half || entry.periodCount > 1 || view === "day";
    const tall = entry.periodCount > 1;
    const { start, end } = entryTimes(entry);
    const over = !cancelled && isOver(entry);
    const test = entry.labFinal || entry.kind === "test";
    const actions = entryActions(entry);
    const extra = (due.length > 0 || actions) && (
      <div
        className={cn(
          "ml-auto flex shrink-0 flex-wrap items-end justify-end gap-1 self-end",
          !tall && actions && (entry.kind === "test" ? "-mt-1" : "-mt-3"),
        )}
      >
        {due.map((deadline) => (
          <DueChip key={deadline.key} due={deadline} over={over} />
        ))}
        {actions}
      </div>
    );
    return (
      <div
        key={entry.key}
        ref={entry.key === news ? reveal : undefined}
        style={place}
        {...hueOf(entry.courseCode)}
        {...(cancelled || abovePeriods(entry) ? {} : draggable(entry))}
        className={cn(
          drag && "pointer-events-none",
          "group relative m-0.5 flex min-h-0 flex-col overflow-hidden rounded-sm border-l-[5px] px-2 text-sm",
          tall ? "py-1 leading-tight" : "py-0.5 leading-[1.16]",
          place && "[container-type:size]",
          cancelled
            ? "border-line bg-sheet text-muted-foreground"
            : test
              ? "text-ink border-warning bg-warning-surface"
              : "text-ink border-hue bg-tint",
          !cancelled && !test && !over && entry.kind === "lab" && "hatch-end",
          over && overStyle,
          over && test && "border-warning/50",
        )}
      >
        <button
          type="button"
          aria-label={
            (onEdit && !cancelled ? "Edit " + entry.kind + " " : "View ") +
            entry.courseCode +
            " " +
            entry.day +
            " " +
            (entry.startTime ? slotLabel(entry) : "P" + entry.firstPeriod) +
            (entry.movedTo
              ? ", moved to " + entry.movedTo
              : cancelled
                ? ", cancelled"
                : entry.changed
                  ? ", " + entry.changed
                  : "") +
            due.map(({ title }) => `, ${title} due`).join("")
          }
          className="hover:ring-hue/40 focus-visible:ring-primary absolute inset-0 z-10 cursor-pointer rounded-sm outline-none ring-inset group-[[draggable=true]]:cursor-grab hover:ring-1 focus-visible:ring-2"
          onClick={(e) => openEntry(entry, e.currentTarget)}
          onContextMenu={
            onEdit
              ? (e) => {
                  e.preventDefault();
                  openEntry(entry, e.currentTarget);
                }
              : undefined
          }
        />
        <div className="pointer-events-none relative z-[17] flex min-h-0 min-w-0 flex-1 flex-col *:shrink-0">
          <div className="flex items-start justify-between gap-1">
            <p
              title={entry.courseTitle}
              className={cn(
                "min-w-0 font-semibold",
                roomy && (tall || !place)
                  ? "line-clamp-3 wrap-anywhere hyphens-auto"
                  : // Two lines only when the code and the teacher still fit.
                    "line-clamp-1 [@container(min-height:4rem)]:line-clamp-2",
                cancelled && "line-through",
              )}
            >
              {entry.courseTitle}
            </p>
            {entry.kind === "test" && (
              <strong
                title="Class test"
                aria-label="Class test"
                className="bg-ink text-sheet shrink-0 rounded-sm px-1 text-sm leading-tight"
              >
                CT
              </strong>
            )}
          </div>
          {cancelled && (
            <strong className="truncate">
              {entry.movedTo ? "Moved to " + entry.movedTo : "Cancelled"}
            </strong>
          )}
          {entry.changed && (
            <strong className={cn(!tall && "truncate")}>{entry.changed}</strong>
          )}
          {entry.labFinal && <strong>Lab final</strong>}
          {entry.startTime && (
            <p className="truncate font-semibold tabular-nums">
              {formatTimeRange(start, end)}
            </p>
          )}
          <p
            className={cn(
              "text-muted-foreground min-w-0",
              roomy ? "wrap-anywhere" : "truncate",
              cancelled && "line-through",
            )}
          >
            <span>{entry.courseCode}</span>
            {!cancelled && ", " + (entry.room || "Room not set")}
            {entry.labGroup && ", " + labLabels[entry.labGroup]}
          </p>
          {tall ? (
            <>
              {!cancelled && teacherLine(entry, true)}
              {topicLine(entry, "line-clamp-3")}
              {extra && <div className="mt-auto flex">{extra}</div>}
            </>
          ) : (
            <>
              <div className="flex min-w-0 items-start gap-1">
                {!cancelled && teacherLine(entry, false)}
                {extra}
              </div>
              {topicLine(
                entry,
                place
                  ? "hidden [@container(min-height:6.5rem)]:line-clamp-2"
                  : "line-clamp-2",
              )}
            </>
          )}
        </div>
      </div>
    );
  }
  function topicLine(entry: RoutineGridEntry, lines: string) {
    return entry.kind === "test" && entry.topics ? (
      <p className={cn("text-muted-foreground", lines)}>{entry.topics}</p>
    ) : null;
  }
  return (
    <div className="flex h-full flex-col lg:px-7.5 lg:py-3 [@media(min-height:62rem)]:lg:py-5">
      {list && (
        <div className="min-h-0 flex-1 sm:hidden">
          <WeekAgenda
            key={weekStart + anchor}
            dates={[...DAYS, ...(side ? (["Thu", "Fri"] as const) : [])].map(
              (day) => addDays(weekStart, DAY_OFFSETS[day]),
            )}
            date={anchor ?? weekStart}
            entries={entries}
            exams={exams}
            deadlines={loose}
            serverNow={now}
            vacationOn={(date) => vacation(date)?.name}
            tools={bulk("")}
            chips={(entry) =>
              dueOn(entry).length > 0 &&
              dueOn(entry).map((deadline) => (
                <DueChip key={deadline.key} due={deadline} />
              ))
            }
            actions={entryActions}
            onOpen={openEntry}
            onDeadline={(key, pressed) => {
              from.current = pressed;
              setOpened(key);
            }}
          />
        </div>
      )}
      {weeks.length ? (
        <ScrollArea horizontal className={frame}>
          <div
            className="grid min-h-full min-w-[790px] text-sm"
            style={{
              gridTemplateRows: "36px",
              gridTemplateColumns:
                "7rem repeat(" + visibleDays.length + ",minmax(0,1fr))",
            }}
          >
            {["Week", ...visibleDays].map((d) => (
              <div
                key={d}
                ref={d === "Week" ? measureCorner : undefined}
                data-calendar-corner={d === "Week" ? "" : undefined}
                className={cn(
                  "bg-sheet border-b-ink sticky top-0 z-20 border-r border-b p-2 font-semibold last:border-r-0",
                  d === "Week" && "left-0 z-30 p-1 text-center",
                )}
              >
                {d === "Week" ? attendanceCorner : d}
              </div>
            ))}
            {weeks.map(({ week, label }) => (
              <Fragment key={week}>
                <div className="bg-sheet sticky left-0 z-20 border-r border-b px-1 py-2 text-center font-medium">
                  <WeekPicker week={week} label={label} />
                </div>
                {Array.from({ length: visibleDays.length }, (_, i) => {
                  const date = addDays(week, i);

                  const items = entries
                    .filter((e) => e.date === date)
                    .sort(byStart);
                  return (
                    <div
                      key={date}
                      ref={today === date ? reveal : undefined}
                      {...target(date)}
                      className={cn(
                        "data-over:ring-primary flex min-h-24 flex-col gap-1 border-r border-b p-1 data-over:ring-2 data-over:ring-inset",
                        i === visibleDays.length - 1 && "border-r-0",
                        // Of another month, or a day off.
                        ((view === "month" &&
                          date.slice(0, 7) !== anchor?.slice(0, 7)) ||
                          vacation(date)) &&
                          "bg-page",
                      )}
                    >
                      <span
                        className={cn(
                          "w-fit rounded-sm px-1.5 py-0.5 font-semibold tabular-nums",
                          date === today
                            ? "bg-ink text-sheet"
                            : clock && date < today! && "text-muted-foreground",
                        )}
                      >
                        {formatShortDate(date)}
                      </span>
                      {vacationLabel(date)}
                      {examsOn(date)}
                      {items.map((item) => (
                        <div
                          key={item.key}
                          className="flex flex-wrap items-center justify-end gap-0.5"
                        >
                          <button
                            {...(item.cancelled ? {} : draggable(item))}
                            {...hueOf(item.courseCode)}
                            className={cn(
                              "min-w-16 flex-1 rounded-sm border-l-4 px-1.5 py-0.5 text-left text-sm leading-snug hover:underline max-lg:min-h-11 [&[draggable=true]]:cursor-grab",
                              item.cancelled
                                ? "text-muted-foreground border-line"
                                : item.labFinal || item.kind === "test"
                                  ? "border-warning bg-warning-surface font-semibold"
                                  : "border-hue bg-tint",
                              !item.cancelled &&
                                item.kind === "lab" &&
                                !item.labFinal &&
                                !isOver(item) &&
                                "hatch-end",
                              !item.cancelled && isOver(item) && overStyle,
                              !item.cancelled &&
                                isOver(item) &&
                                (item.labFinal || item.kind === "test") &&
                                "border-warning/50",
                            )}
                            onClick={(e) => openEntry(item, e.currentTarget)}
                            onContextMenu={
                              onEdit
                                ? (e) => {
                                    e.preventDefault();
                                    openEntry(item, e.currentTarget);
                                  }
                                : undefined
                            }
                          >
                            {item.startTime
                              ? slotLabel(item)
                              : "P" + item.firstPeriod}{" "}
                            {item.kind === "test" ? "CT · " : ""}
                            {item.labFinal && "Lab final · "}
                            {item.cancelled ? (
                              <>
                                {item.movedTo ? "Moved" : "Cancelled"} ·{" "}
                                <s>{item.courseCode}</s>
                              </>
                            ) : (
                              <>
                                {item.courseCode}
                                {dueOn(item).map((deadline) => (
                                  <Fragment key={deadline.key}>
                                    {" "}
                                    <DueChip
                                      due={deadline}
                                      over={isOver(item)}
                                    />
                                  </Fragment>
                                ))}
                                {item.changed && (
                                  <span className="block text-sm">
                                    {item.changed}
                                  </span>
                                )}
                              </>
                            )}
                          </button>
                          {entryActions(item)}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </Fragment>
            ))}
          </div>
        </ScrollArea>
      ) : !DAYS.length ? (
        <p className="text-muted-foreground m-4.5 text-base lg:m-0">
          {formatShortDate(anchor ?? weekStart)} ·{" "}
          {vacation(anchor ?? weekStart)?.name ?? "No teaching periods"}
        </p>
      ) : (
        <ScrollArea horizontal className={cn(frame, list && "max-sm:hidden")}>
          <div
            className="grid min-h-full text-sm [--period:5.5rem] lg:[--period:3.5rem]"
            style={{
              minWidth:
                view === "day"
                  ? undefined
                  : 80 + DAYS.length * dayWidth + (side ? 144 : 0),
              gridTemplateColumns:
                `80px repeat(${DAYS.length * 2},minmax(0,1fr))` +
                (side ? " 9rem" : ""),
              gridTemplateRows: rowTemplate,
            }}
          >
            <div
              ref={measureCorner}
              data-calendar-corner=""
              className="bg-sheet border-b-ink text-muted-foreground sticky top-0 left-0 z-30 flex items-center border-r border-b px-2 text-sm"
            >
              {attendanceCorner}
            </div>
            {DAYS.map((day) => {
              const date = addDays(weekStart, DAY_OFFSETS[day]);
              const isToday = today === date;
              return (
                <div
                  key={day}
                  // The arrows keep the weekday, so a phone keeps its place.
                  ref={date === (anchor ?? today) ? reveal : undefined}
                  {...(drag && "vacation" in drag ? target(date) : {})}
                  style={{ gridColumn: "span 2" }}
                  className={cn(
                    "data-over:ring-primary bg-sheet border-b-ink sticky top-0 z-20 flex min-w-0 flex-wrap items-center gap-x-1.5 overflow-hidden border-r border-b px-3 py-1 text-sm leading-tight last:border-r-0 data-over:ring-2 data-over:ring-inset",
                    isToday && "bg-ink text-sheet",
                  )}
                >
                  <span>
                    {day}{" "}
                    <strong className="font-semibold tabular-nums">
                      {formatShortDate(date)}
                    </strong>
                    {isToday && " Today"}
                  </span>
                  {vacation(date) && (
                    <span
                      className={cn(
                        "max-w-full min-w-0 truncate",
                        !isToday && "text-muted-foreground",
                      )}
                    >
                      {vacationLabel(date)}
                    </span>
                  )}
                </div>
              );
            })}
            {side && (
              <>
                <div className="bg-sheet border-b-ink text-muted-foreground sticky top-0 z-20 flex items-center border-b px-3 text-sm">
                  Thu, Fri
                </div>
                <div
                  className="flex flex-col"
                  style={{ gridRow: "2 / -1", gridColumn: "-2 / -1" }}
                >
                  {(["Thu", "Fri"] as const).map((day) => {
                    const date = addDays(weekStart, DAY_OFFSETS[day]);
                    return (
                      <div
                        key={day}
                        ref={date === (anchor ?? today) ? reveal : undefined}
                        {...(drag && "vacation" in drag ? target(date) : {})}
                        className={cn(
                          "data-over:ring-primary flex min-h-24 flex-col gap-1 p-1.5 data-over:ring-2 data-over:ring-inset",
                          vacation(date) && "bg-page",
                        )}
                      >
                        <span
                          className={cn(
                            "w-fit rounded-sm px-1 tabular-nums",
                            date === today
                              ? "bg-ink text-sheet"
                              : "text-muted-foreground",
                          )}
                        >
                          {day} {formatShortDate(date)}
                        </span>
                        {vacationLabel(date)}
                        {examsOn(date)}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {hasTop && (
              <>
                <div
                  style={{ gridRow: 2, gridColumn: 1 }}
                  className="bg-sheet text-muted-foreground sticky left-0 z-20 border-r border-b p-2 text-sm"
                >
                  {between.some((e) => e.kind !== "test")
                    ? "Other times"
                    : hasExams
                      ? "Exams"
                      : between.length
                        ? "Tests"
                        : "Due"}
                </div>
                {DAYS.map((day, dayIndex) => (
                  <div
                    key={day}
                    className="grid grid-cols-1 content-start border-r border-b"
                    style={{
                      gridRow: 2,
                      gridColumn: dayIndex * 2 + 2 + " / span 2",
                    }}
                  >
                    {examsOn(addDays(weekStart, DAY_OFFSETS[day]), true)}
                    {between
                      .filter((entry) => entry.day === day)
                      .map((entry) => renderEntry(entry))}
                  </div>
                ))}
              </>
            )}
            {PERIOD_SLOTS.map((slot, slotIndex) => {
              const gridRow = slotIndex + firstRow;
              const isBreak = slot.period < 0;
              return (
                <Fragment key={slot.label}>
                  <div
                    style={{ gridRow, gridColumn: 1 }}
                    className={cn(
                      "text-muted-foreground sticky left-0 z-20 flex flex-col border-r border-b px-2 leading-tight",
                      isBreak ? "bg-page justify-center" : "bg-sheet py-1.5",
                    )}
                  >
                    {isBreak ? (
                      slot.label
                    ) : (
                      <>
                        <span className="text-ink tabular-nums">
                          {formatTime12(slot.time).replace(/ [AP]M$/, "")}
                        </span>
                        <span>{slot.label}</span>
                      </>
                    )}
                  </div>
                  {DAYS.map((day, dayIndex) => (
                    <div
                      key={`${slot.label}-${day}`}
                      {...(!isBreak
                        ? target(
                            addDays(weekStart, DAY_OFFSETS[day]),
                            slot.period,
                          )
                        : {})}
                      style={{
                        gridRow,
                        gridColumn: dayIndex * 2 + 2 + " / span 2",
                      }}
                      onClick={
                        !isBreak && isSchoolDay(day) && onAdd
                          ? () => onAdd(day, slot.period)
                          : undefined
                      }
                      onContextMenu={
                        !isBreak && isSchoolDay(day) && onAdd
                          ? (event) => {
                              event.preventDefault();
                              onAdd(day, slot.period);
                            }
                          : undefined
                      }
                      title={
                        !isBreak && isSchoolDay(day) && onAdd
                          ? "Add entry"
                          : undefined
                      }
                      className={cn(
                        "data-over:ring-primary border-r border-b data-over:ring-2 data-over:ring-inset",
                        (isBreak ||
                          vacation(addDays(weekStart, DAY_OFFSETS[day]))) &&
                          "bg-page",
                        !isBreak &&
                          isSchoolDay(day) &&
                          onAdd &&
                          "hover:bg-muted cursor-pointer",
                      )}
                    />
                  ))}
                </Fragment>
              );
            })}

            {entries.map((entry) => {
              if (abovePeriods(entry)) return null;
              const slotIndex = slotRowIndex(entry.firstPeriod);
              const dayIndex = DAYS.indexOf(entry.day);
              if (slotIndex < 0 || dayIndex < 0) return null;
              return renderEntry(entry, {
                gridColumn: parallel.includes(entry)
                  ? dayIndex * 2 + (entry.labGroup === "second" ? 3 : 2)
                  : dayIndex * 2 + 2 + " / span 2",
                gridRow: `${slotIndex + firstRow} / span ${entry.periodCount}`,
              });
            })}
            {now !== undefined &&
              DAYS.map(
                (day, dayIndex) =>
                  addDays(weekStart, DAY_OFFSETS[day]) === today && (
                    <NowLine
                      key={day}
                      serverNow={now}
                      column={dayIndex * 2 + 2 + " / span 2"}
                      firstRow={firstRow}
                    />
                  ),
              )}
          </div>
        </ScrollArea>
      )}
      {/* Every class says its name, so this waits for a screen with room. */}
      {now !== undefined && view === "week" && !weeks.length && (
        <ul
          aria-label="Courses of this week"
          className="mt-4 hidden flex-wrap gap-x-5 gap-y-2 text-sm [@media(min-height:62rem)]:lg:flex"
        >
          {shown.map((entry) => (
            <li key={entry.courseCode} className="flex items-center gap-2">
              <CoursePart
                code={entry.courseCode}
                lab={entry.kind === "lab"}
                size="xs"
              />
              {entry.courseCode}
            </li>
          ))}
        </ul>
      )}
      {detail && (
        <Dialog
          open
          onOpenChange={(v) => {
            if (!v) setDetail(null);
          }}
        >
          <DialogContent
            className="gap-4 sm:max-w-lg"
            // Else a phone opens its keyboard for the first field.
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              if (event.currentTarget instanceof HTMLElement)
                event.currentTarget.focus();
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              from.current?.focus();
            }}
          >
            <div className="flex items-start gap-3 pr-9">
              <CoursePart
                code={detail.courseCode}
                lab={detail.kind === "lab"}
                size="lg"
              />
              <div className="min-w-0 space-y-1">
                <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-sm">
                  {detail.courseCode} {creditLabel(detail)}
                  {(detail.labFinal || detail.kind === "test") && (
                    <Tag tone="test">
                      {detail.labFinal ? "Lab final" : "Class test"}
                    </Tag>
                  )}
                </div>
                <DialogTitle>{detail.courseTitle}</DialogTitle>
                <DialogDescription>
                  {[
                    detail.kind !== "test" && kindNames[detail.kind],
                    detail.day + ", " + formatShortDate(detail.date),
                    detail.startTime && detail.endTime
                      ? formatTimeRange(detail.startTime, detail.endTime)
                      : slotLabel(detail),
                    detail.room || "Room not set",
                    detail.labGroup && labLabels[detail.labGroup],
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </DialogDescription>
              </div>
            </div>
            {detail.cancelled && (
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-base">
                  {detail.movedTo
                    ? `This class was moved to ${detail.movedTo}.`
                    : detail.kind === "test"
                      ? "This class test was cancelled. " +
                        (detail.reason ?? "")
                      : "This class was cancelled. It does not count for attendance."}
                </p>
                {onRestore && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      onRestore(detail);
                      setDetail(null);
                    }}
                  >
                    {detail.movedTo ? "Move it back" : "Bring it back"}
                  </Button>
                )}
              </div>
            )}
            {detail.changed && (
              <p className="text-base font-semibold">{detail.changed}</p>
            )}
            <div className="min-w-0 space-y-1 text-sm">
              <TeacherNames
                teachers={detail.teacherNames.map((name) => ({
                  teacherName: name,
                  photo: courseInfo[detail.courseId]?.photos[name],
                }))}
                className="text-ink"
              />
              {/* An opened test has them one by one below. */}
              {detail.topics &&
                !(today && testOf(detail, courseInfo[detail.courseId])) && (
                  <p className="break-words">{detail.topics}</p>
                )}
            </div>
            {(!detail.cancelled && manageSubmissions
              ? manageSubmissions(detail)
              : null) ??
              dueOn(detail).map((deadline) => (
                <section
                  key={deadline.key}
                  className="border-line space-y-2 border-t pt-4"
                >
                  <h3 className="text-section wrap-anywhere">
                    {deadline.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {deadline.kind} · Due {formatTime12(deadline.time)}
                  </p>
                  <SubmissionDetails submission={deadline} />
                </section>
              ))}
            {today && courseInfo[detail.courseId] && (
              <CourseDetails
                entry={detail}
                info={courseInfo[detail.courseId]}
                today={today}
                onEdit={
                  onEdit && !detail.cancelled
                    ? () => {
                        setDetail(null);
                        onEdit(detail, from.current);
                      }
                    : undefined
                }
              />
            )}
          </DialogContent>
        </Dialog>
      )}
      {openDeadline && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open) setOpened(undefined);
          }}
        >
          <DialogContent
            className="gap-4 sm:max-w-lg"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              from.current?.focus();
            }}
          >
            <div className="flex items-start gap-3 pr-9">
              <CoursePart code={openDeadline.code} size="lg" />
              <div className="min-w-0 space-y-1">
                <DialogTitle className="wrap-anywhere">
                  {openDeadline.title}
                </DialogTitle>
                <DialogDescription>
                  {[
                    openDeadline.code,
                    openDeadline.kind,
                    openDeadline.group && labLabels[openDeadline.group],
                    `Due ${formatDateLabel(openDeadline.date)}, ${formatTime12(openDeadline.time)}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </DialogDescription>
              </div>
            </div>
            {manageSubmissions?.(openDeadline.key) ?? (
              <SubmissionDetails submission={openDeadline} />
            )}
            <DialogFooter>
              <Button asChild variant="outline" className="max-sm:w-full">
                <WarmLink cold href={openDeadline.href}>
                  Open the course
                </WarmLink>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
