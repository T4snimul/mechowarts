"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import DayLine from "./day-line";
import {
  formatDateLabel,
  relativeDay,
  timeInDhaka,
  timeToMinutes,
  todayInDhaka,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import { duration } from "@/lib/focus/format";
import type { AgendaItem } from "@/lib/schedule/overview";
import { useNow } from "@/lib/use-now";
import { cn } from "@/lib/utils";

/** Fewer than this stay in the list. */
const FOLD = 2;

/**
 * Today's classes with what is on now, then the next day that has any. On phones
 * those that are over fold away, so the next one is on top.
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
  const [open, setOpen] = useState(false);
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
  const lines = timed.map(({ item, start, done, live }) => ({
    item,
    href: pageOf(item, today),
    done,
    status: live
      ? "Now"
      : start === upNext?.start
        ? "In " + duration(Math.ceil((start - now) / 60_000))
        : "",
  }));

  return (
    <div className="@container">
      {folded && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="border-line text-muted-foreground hover:text-ink flex min-h-11 w-full items-center justify-between gap-4 border-b text-base @3xl:hidden"
        >
          {over.length === timed.length
            ? `All ${over.length} are done`
            : `${over.length} are done`}
          <ChevronDown
            aria-hidden
            className={cn("size-5 transition-transform", open && "rotate-180")}
          />
        </button>
      )}
      <DayLine
        items={lines}
        now={timeToMinutes(timeInDhaka(new Date(now)))}
        folded={folded && !open}
      />
      {!items.length && (
        <p className="text-muted-foreground text-base">{empty}</p>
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
          <DayLine
            items={next.items.map((item) => ({
              item,
              href: pageOf(item, next.date),
            }))}
          />
        </div>
      )}
    </div>
  );
}
