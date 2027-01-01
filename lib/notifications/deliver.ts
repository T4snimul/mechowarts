import "server-only";

import { after } from "next/server";
import { and, eq, inArray, like, ne, sql } from "drizzle-orm";
import { getScheduleDb } from "@/db";
import { groupOf, type Half } from "@/lib/schedule/groups";
import { chatMembers, pushSubscriptions, studentPlacements } from "@/db/schema";
import type { PushNotificationPayload } from "./model";
import {
  isPushConfigured,
  sendPushNotifications,
  type PushDeliveryResult,
  type PushSubscriptionRecord,
} from "./web-push";

export type PushAudience =
  | { kind: "roll"; roll: string }
  | { kind: "rolls"; rolls: string[] }
  /** Everyone whose roll is of the series, as in its chat. */
  | { kind: "series"; seriesCode: string }
  /** Everyone who studies with it, so also those who were added again. */
  | { kind: "class"; seriesCode: string; labGroup?: Half | null }
  | { kind: "group"; groupId: string };

const subscriptionFields = {
  id: pushSubscriptions.id,
  endpoint: pushSubscriptions.endpoint,
  p256dh: pushSubscriptions.p256dh,
  auth: pushSubscriptions.auth,
};

async function findSubscriptions(
  audience: PushAudience,
  excludeRoll?: string,
): Promise<PushSubscriptionRecord[]> {
  const db = getScheduleDb();
  if (audience.kind === "roll") {
    if (audience.roll === excludeRoll) return [];
    return db
      .select(subscriptionFields)
      .from(pushSubscriptions)
      .where(eq(pushSubscriptions.roll, audience.roll));
  }
  if (audience.kind === "rolls") {
    const rolls = audience.rolls.filter((roll) => roll !== excludeRoll);
    if (!rolls.length) return [];
    return db
      .select(subscriptionFields)
      .from(pushSubscriptions)
      .where(inArray(pushSubscriptions.roll, rolls));
  }
  if (audience.kind === "series") {
    const seriesMatch = like(pushSubscriptions.roll, `${audience.seriesCode}%`);
    return db
      .select(subscriptionFields)
      .from(pushSubscriptions)
      .where(
        excludeRoll
          ? and(seriesMatch, ne(pushSubscriptions.roll, excludeRoll))
          : seriesMatch,
      );
  }
  if (audience.kind === "class") {
    const devices = await db
      .select({
        ...subscriptionFields,
        roll: pushSubscriptions.roll,
        labGroup: studentPlacements.labGroup,
      })
      .from(pushSubscriptions)
      .leftJoin(
        studentPlacements,
        eq(studentPlacements.roll, pushSubscriptions.roll),
      )
      .where(
        sql`coalesce(${studentPlacements.seriesCode}, left(${pushSubscriptions.roll}, 2)) = ${audience.seriesCode}`,
      );
    return devices.filter(
      ({ roll, labGroup }) =>
        roll !== excludeRoll &&
        (!audience.labGroup ||
          (labGroup ?? groupOf(roll)) === audience.labGroup),
    );
  }
  const groupMatch = eq(chatMembers.groupId, audience.groupId);
  return db
    .select(subscriptionFields)
    .from(pushSubscriptions)
    .innerJoin(chatMembers, eq(chatMembers.roll, pushSubscriptions.roll))
    .where(
      excludeRoll
        ? and(groupMatch, ne(pushSubscriptions.roll, excludeRoll))
        : groupMatch,
    );
}

export async function deliverPush(
  audience: PushAudience,
  payload: PushNotificationPayload,
  options?: { excludeRoll?: string },
): Promise<PushDeliveryResult> {
  if (!isPushConfigured()) {
    return { configured: false, sent: 0, failed: 0, staleIds: [] };
  }
  const subscriptions = await findSubscriptions(audience, options?.excludeRoll);
  const result = await sendPushNotifications(subscriptions, payload);
  if (result.staleIds.length) {
    await getScheduleDb()
      .delete(pushSubscriptions)
      .where(inArray(pushSubscriptions.id, result.staleIds));
  }
  return result;
}

export function queueTask(task: () => Promise<void>) {
  const run = () =>
    task().catch((error) => {
      console.error(
        "Push notification delivery failed:",
        error instanceof Error ? error.message : "unknown error",
      );
    });
  try {
    after(run);
  } catch {
    void run();
  }
}

export function queuePush(
  audience: PushAudience,
  payload: PushNotificationPayload,
  options?: { excludeRoll?: string },
) {
  if (!isPushConfigured()) return;
  queueTask(async () => {
    await deliverPush(audience, payload, options);
  });
}
