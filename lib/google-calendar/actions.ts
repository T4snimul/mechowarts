"use server";

import { setTimeout as wait } from "node:timers/promises";
import { eq, sql } from "drizzle-orm";
import { z } from "zod";
import { getScheduleDb } from "@/db";
import {
  googleCalendarPeople as people,
  googleCalendars as calendars,
  series,
} from "@/db/schema";
import { guestMode, NOT_FOR_GUESTS } from "@/lib/guest-rules";
import { queueTask } from "@/lib/notifications/deliver";
import { ActionError, runAction } from "@/lib/schedule/run-action";
import type { ActionResult } from "@/lib/schedule/types";
import { calendarSetting, rollOf, type CalendarSetting } from "./data";
import { calendarReady } from "./google";
import { calendarIsOn, queueCalendarSync, settlePerson } from "./sync";

/** How long a student waits for Google. After that it goes on by itself. */
const PATIENCE = 8_000;

/** Tells Google, and answers sooner when Google is slow. */
async function tellGoogle(roll: string) {
  const work = settlePerson(roll).then(() => {});
  queueTask(() => work);
  await Promise.race([work, wait(PATIENCE)]);
}

/** Remembers where to share the calendar, and shares it. */
export async function saveCalendarAddress(
  email: string,
): Promise<ActionResult<CalendarSetting | null>> {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    const address = z
      .email()
      .max(254)
      .safeParse(
        String(email ?? "")
          .trim()
          .toLowerCase(),
      );
    if (!address.success)
      throw new ActionError(
        "This is not an email address. Write it like name@gmail.com.",
      );
    if (!(await calendarIsOn(access.ownSeries)))
      throw new ActionError("Your series has no Google calendar yet.");
    const roll = rollOf(access);
    await getScheduleDb()
      .insert(people)
      .values({ roll, email: address.data })
      .onConflictDoUpdate({
        target: people.roll,
        set: {
          email: address.data,
          // What went wrong with the old one says nothing about this one.
          problem: null,
          retryAt: sql`case when ${people.problem} is null then ${people.retryAt} else now() end`,
          updatedAt: new Date(),
        },
      });
    await tellGoogle(roll);
    return calendarSetting(access);
  });
}

/** Takes the address off the calendar and forgets it. */
export async function removeCalendarAddress(): Promise<ActionResult> {
  return runAction(async (access) => {
    if (guestMode()) throw new ActionError(NOT_FOR_GUESTS);
    const roll = rollOf(access);
    await getScheduleDb()
      .update(people)
      .set({
        email: null,
        problem: null,
        retryAt: sql`case when ${people.problem} is null then ${people.retryAt} else now() end`,
        updatedAt: new Date(),
      })
      .where(eq(people.roll, roll));
    await tellGoogle(roll);
    return undefined;
  });
}

/** Makes the calendars of a series. From then on its students can add them. */
export async function turnOnGoogleCalendar(
  seriesCode: string,
): Promise<ActionResult> {
  return runAction(async (access) => {
    if (!access.isAdmin)
      throw new ActionError("Only the schedule administrator can do that.");
    if (!calendarReady())
      throw new ActionError("Google Calendar is not connected to this app.");
    const db = getScheduleDb();
    const [known] = await db
      .select({ code: series.code })
      .from(series)
      .where(eq(series.code, String(seriesCode ?? "")));
    if (!known) throw new ActionError("That series does not exist.");
    const made = await db
      .insert(calendars)
      .values(
        (["first", "second"] as const).map((labGroup) => ({
          seriesCode: known.code,
          labGroup,
        })),
      )
      .onConflictDoNothing()
      .returning({ labGroup: calendars.labGroup });
    if (!made.length) throw new ActionError("It is on already.", true);
    queueCalendarSync(known.code);
    return undefined;
  });
}
