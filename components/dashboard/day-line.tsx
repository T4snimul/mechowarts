import type { CSSProperties } from "react";
import CoursePart, { hueOf } from "@/components/shared/course-part";
import Tag from "@/components/shared/tag";
import WarmLink from "@/components/shared/warm-link";
import TeacherNames from "@/components/schedule/teacher-names";
import {
  formatTime12,
  minutesToTime,
  PERIOD_DURATION_MINUTES,
  PERIOD_START_MINUTES,
  timeToMinutes,
} from "@/lib/schedule/dates";
import type { AgendaItem } from "@/lib/schedule/overview";
import { cn } from "@/lib/utils";

export type DayItem = {
  item: AgendaItem;
  href: string;
  /** "Now", "In 20 min", or nothing. */
  status?: string;
  done?: boolean;
};

/** A day is never drawn shorter than this, so one class is not a giant. */
const SHORTEST = 5 * 60;
/** Later than this it is no class, and would squeeze the others. */
const EVENING = 18 * 60;

const from = ({ item }: DayItem) => timeToMinutes(item.time);
const till = ({ item }: DayItem) =>
  item.end
    ? timeToMinutes(item.end)
    : timeToMinutes(item.time) + PERIOD_DURATION_MINUTES;
const short = (minutes: number) =>
  formatTime12(minutesToTime(minutes)).replace(/ [AP]M$/, "");

/**
 * The classes of one day, each as wide as it is long, with a line for now. On a
 * phone they stand below each other, and `folded` leaves out those that are
 * over. What is in the evening or at the same time as another stays a row.
 */
export default function DayLine({
  items,
  now,
  folded = false,
}: {
  items: DayItem[];
  /** Minutes since midnight, when it is today. */
  now?: number;
  folded?: boolean;
}) {
  const line: DayItem[] = [];
  const rows: DayItem[] = [];
  for (const one of items) {
    const before = line.at(-1);
    (from(one) >= EVENING || (before && till(before) > from(one))
      ? rows
      : line
    ).push(one);
  }
  const first = line.length ? from(line[0]) : 0;
  const last = line.length
    ? Math.max(till(line.at(-1)!), first + SHORTEST)
    : SHORTEST;
  const at = (minutes: number) =>
    ((minutes - first) / (last - first)) * 100 + "%";
  const ticks = Object.values(PERIOD_START_MINUTES).filter(
    (start) => start >= first && start < last,
  );
  const shown = now !== undefined && now >= first && now <= last;

  return (
    <>
      {line.length > 0 && (
        <div className="@3xl:relative @3xl:pt-7 @3xl:pb-9">
          <div aria-hidden className="max-@3xl:hidden">
            {ticks.map((start) => (
              <span
                key={start}
                style={{ left: at(start) }}
                className="border-dash text-muted-foreground absolute top-0 h-7 border-l pl-1.5 text-sm tabular-nums"
              >
                {short(start)}
              </span>
            ))}
          </div>
          <ol className="max-@3xl:divide-line max-@3xl:divide-y @3xl:relative @3xl:h-28">
            {line.map((one) => (
              <li
                key={one.item.id}
                style={
                  {
                    "--from": at(from(one)),
                    "--for": `calc(${at(first + till(one) - from(one))} - 4px)`,
                  } as CSSProperties
                }
                className={cn(
                  "@3xl:absolute @3xl:inset-y-0 @3xl:left-(--from) @3xl:w-(--for)",
                  folded && one.done && "max-@3xl:hidden",
                )}
              >
                <Item {...one} block />
              </li>
            ))}
          </ol>
          {shown && (
            <div
              aria-hidden
              style={{ left: at(now) }}
              className="border-danger max-@3xl:hidden pointer-events-none absolute top-0 bottom-7 border-l-2"
            >
              <span className="bg-danger text-page absolute top-full -translate-x-1/2 rounded-sm px-1.5 text-sm font-semibold whitespace-nowrap tabular-nums">
                {short(now)}
              </span>
            </div>
          )}
        </div>
      )}
      {rows.length > 0 && (
        <ol className="divide-line border-line divide-y border-t">
          {rows.map((one) => (
            <li
              key={one.item.id}
              className={cn(folded && one.done && "max-@3xl:hidden")}
            >
              <Item {...one} />
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

const LABS = ["Lab", "Lab final"];

function Item({
  item,
  href,
  status,
  done = false,
  block = false,
}: DayItem & { block?: boolean }) {
  const lab = LABS.includes(item.kind);
  // Plain classes are the norm, so name only labs, tests and exams.
  const special = !["Class", "Lab"].includes(item.kind);
  const word = done ? "Done" : status;
  return (
    <WarmLink
      cold
      href={href}
      {...hueOf(item.code)}
      className={cn(
        "group flex min-w-0 items-start gap-3 py-3",
        block &&
          "@3xl:border-hue @3xl:bg-tint @3xl:h-full @3xl:flex-col @3xl:gap-0.5 @3xl:overflow-hidden @3xl:rounded-sm @3xl:border @3xl:border-l-[5px] @3xl:px-2.5 @3xl:py-2",
        block && lab && "@3xl:hatch-end",
        block && done && "@3xl:border-line @3xl:border-l-hue/50 @3xl:bg-page",
      )}
    >
      <CoursePart
        code={item.code}
        lab={lab}
        className={cn(block && "@3xl:hidden")}
      />
      <span className="min-w-0 flex-1 @3xl:max-w-full">
        <span
          className={cn(
            "block text-base leading-snug font-semibold group-hover:underline group-hover:underline-offset-4",
            block && "@3xl:line-clamp-2",
            done ? "text-muted-foreground" : "text-ink",
          )}
        >
          {item.title}
        </span>
        <span className="text-muted-foreground block text-sm tabular-nums">
          <time className={cn(block && "@3xl:sr-only")}>
            {formatTime12(item.time)}
          </time>
          <span className={cn(block && "@3xl:hidden")}>, </span>
          {[item.code, lab && "Lab", item.room].filter(Boolean).join(", ")}
        </span>
        {special && (
          <Tag tone={done ? "plain" : "test"} className="mt-1">
            {item.kind}
          </Tag>
        )}
        <TeacherNames
          teachers={item.teachers}
          empty=""
          className={cn(
            "text-muted-foreground mt-1 text-sm",
            block && "@3xl:hidden",
          )}
        />
      </span>
      {word && (
        <span
          className={cn(
            "shrink-0 text-sm leading-6",
            word === "Now" ? "text-ink font-semibold" : "text-muted-foreground",
            block && done && "@3xl:sr-only",
          )}
        >
          {word}
        </span>
      )}
    </WarmLink>
  );
}
