import "server-only";
import { guestMode } from "@/lib/guest-rules";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { addLink, calendarReady } from "./google";
import { calendarIsOn, isShared, personOf } from "./sync";

/** What a student sees of their own setting. */
export type CalendarSetting = {
  email: string | null;
  /** Adds the calendar to Google Calendar. Empty while Google has not shared it. */
  link: string | null;
  /** Google can't share with this address, so it has to be another one. */
  refused: boolean;
  /** Their series has a calendar. Without one, an address can only be removed. */
  on: boolean;
};

export const rollOf = (access: ScheduleAccess) =>
  access.studentId.slice("student:".length);

/** Nothing when there is nothing to set, so the page leaves it out. */
export async function calendarSetting(
  access: ScheduleAccess,
): Promise<CalendarSetting | null> {
  if (guestMode() || !calendarReady()) return null;
  const [on, person] = await Promise.all([
    calendarIsOn(access.ownSeries),
    personOf(rollOf(access)),
  ]);
  if (!on && !person?.email) return null;
  return {
    email: person?.email ?? null,
    link:
      person?.calendarId && isShared(person)
        ? addLink(person.calendarId)
        : null,
    refused: person?.problem === "address",
    on,
  };
}
