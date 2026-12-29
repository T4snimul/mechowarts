import { DHAKA_TIME_ZONE } from "@/lib/schedule/dates";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: DHAKA_TIME_ZONE,
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

/** "29 Dec, 4:05 pm" */
export const when = (at: Date) => format.format(at);
