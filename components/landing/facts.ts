import { written } from "@/data/lessons";
import recorded from "@/data/lessons/times.json";
import { MINUTES, PAPER_SIZE, timesOf } from "@/lib/championship/rules";
import {
  formatTime12,
  PERIOD_DURATION_MINUTES,
  PERIOD_START_MINUTES,
  periodStartTime,
} from "@/lib/schedule/dates";

const seconds = written.reduce(
  (total, { id }) =>
    total + (recorded as Record<string, { seconds: number }>)[id].seconds,
  0,
);
const opens = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "numeric",
});

/** What hangs on the gears. Each comes from the app, so none can go stale. */
export const facts = [
  {
    when: "The day starts",
    what: formatTime12(periodStartTime(1)),
    more: `${Object.keys(PERIOD_START_MINUTES).length} periods of ${PERIOD_DURATION_MINUTES} minutes`,
  },
  {
    when: `Every Friday at ${opens.format(timesOf("2026-01-02").opensAt)}`,
    what: "Championship",
    more: `${PAPER_SIZE} questions in ${MINUTES} minutes`,
  },
  {
    when: "Any time",
    what: `${written.length} voiced lessons`,
    more: `${Math.floor(seconds / 3600)} hours to listen to`,
  },
];
