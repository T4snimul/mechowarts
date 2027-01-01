"use client";

import { PERIOD_SLOTS } from "@/constants";
import { timeInDhaka, timeToMinutes } from "@/lib/schedule/dates";
import { useNow } from "@/lib/use-now";

const starts = PERIOD_SLOTS.map(({ time }) => timeToMinutes(time));
const ends = [...starts.slice(1), 17 * 60];

/** The red line for now in the column of today. It moves alone, not the grid. */
export default function NowLine({
  serverNow,
  column,
  firstRow,
}: {
  serverNow: number;
  column: string;
  /** The row of P1. */
  firstRow: number;
}) {
  const now = timeToMinutes(timeInDhaka(new Date(useNow(serverNow))));
  const row = starts.findIndex((start, i) => start <= now && now < ends[i]);
  if (row < 0) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none relative z-[18]"
      style={{ gridColumn: column, gridRow: row + firstRow }}
    >
      <div
        className="border-danger before:bg-danger absolute inset-x-0 border-t-2 before:absolute before:-top-[5px] before:left-0 before:size-2 before:rounded-full"
        style={{
          top: ((now - starts[row]) / (ends[row] - starts[row])) * 100 + "%",
        }}
      />
    </div>
  );
}
