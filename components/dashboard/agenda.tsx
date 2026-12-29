"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ChevronDown } from "lucide-react";
import ClassRow from "@/components/shared/class-row";
import {
  formatDateLabel,
  relativeDay,
  todayInDhaka,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import { duration } from "@/lib/focus/format";
import type { AgendaItem } from "@/lib/schedule/overview";
import { useNow } from "@/lib/use-now";

/** Fewer than this stay in the list. */
const FOLD = 2;

/**
 * Today's classes with what is on now, then the next day that has any. Those
 * that are over fold away, so the next one is on top.
 */
export default function Agenda({
  today,
  items,
  next,
  serverNow,
  until,
  calendar,
  empty,
}: {
  today: string;
  items: AgendaItem[];
  next: { date: string; items: AgendaItem[] } | null;
  serverNow: number;
  /** When the message at the top of the page goes out of date. */
  until: number;
  /** Calendar link that ends where the date goes. */
  calendar: string;
  empty: string;
}) {
  const router = useRouter();
  const now = useNow(serverNow);
  const stale = now >= until || todayInDhaka(new Date(now)) > today;

  // A tab left open keeps an old message, and overnight an old schedule.
  useEffect(() => {
    if (stale) router.refresh();
  }, [stale, until, router]);

  const timed = items.map((item) => {
    const start = utcMilliseconds(today, item.time);
    const end = item.end ? utcMilliseconds(today, item.end) : start;
    return { item, start, done: end <= now, live: start <= now && now < end };
  });
  const upNext = timed.find((e) => e.start > now);
  const over = timed.filter(({ done }) => done);
  const folded = over.length >= FOLD;
  // Only what belongs to no single course opens its day in the calendar.
  const pageOf = (item: AgendaItem, date: string) =>
    item.href ?? item.course ?? calendar + date + "&view=day";
  const row = ({ item, start, done, live }: (typeof timed)[number]) => (
    <AgendaRow
      key={item.id}
      item={item}
      href={pageOf(item, today)}
      done={done}
      status={
        live
          ? "Now"
          : start === upNext?.start
            ? "In " + duration(Math.ceil((start - now) / 60_000))
            : ""
      }
    />
  );

  return (
    <>
      {folded && (
        <details className="group">
          <summary className="border-line text-muted-foreground hover:text-ink flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 border-t text-base [&::-webkit-details-marker]:hidden">
            {over.length === timed.length
              ? `All ${over.length} are done`
              : `${over.length} are done`}
            <ChevronDown
              aria-hidden
              className="size-5 transition-transform group-open:rotate-180"
            />
          </summary>
          {over.map(row)}
        </details>
      )}
      {(folded ? timed.filter(({ done }) => !done) : timed).map(row)}
      {!items.length && (
        <p className="text-muted-foreground border-line border-t pt-3 text-base">
          {empty}
        </p>
      )}
      {/* An event in the evening doesn't hide the classes of tomorrow. */}
      {next && timed.every((e) => e.done || e.item.href) && (
        <div className="mt-5">
          <h3 className="text-ink mb-2 text-base font-semibold">
            {formatDateLabel(next.date)}
            <span className="text-muted-foreground font-normal">
              {", "}
              {relativeDay(today, next.date).toLowerCase()}
            </span>
          </h3>
          {next.items.map((item) => (
            <AgendaRow
              key={item.id}
              item={item}
              href={pageOf(item, next.date)}
            />
          ))}
        </div>
      )}
    </>
  );
}

function AgendaRow({
  item,
  href,
  status,
  done = false,
}: {
  item: AgendaItem;
  href: string;
  status?: string;
  done?: boolean;
}) {
  return (
    <ClassRow
      href={href}
      time={item.time}
      name={item.title}
      detail={[
        // Plain classes are the norm, so name only labs, tests and exams.
        item.kind === "Class" ? item.code : item.code + " " + item.kind,
        item.room,
      ]
        .filter(Boolean)
        .join(", ")}
      teachers={item.teachers}
      // Nobody knows if they handed it in.
      status={done ? (item.due ? "Over" : "Done") : status}
      done={done}
    />
  );
}
