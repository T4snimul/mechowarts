import "server-only";
import {
  getScheduleAccess,
  noAccessReason,
  type ScheduleAccess,
} from "./access";
import { ActionError } from "./checks";
import type { ActionResult } from "./types";

export { ActionError };

/** Two people changed the same thing. What this one typed stays on the page. */
export function changedMeanwhile(what: string) {
  return new ActionError(
    `${what} What you typed is still here. Load the latest, check it and save again.`,
    true,
  );
}

export function errorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object") return undefined;
  const record = error as { code?: unknown; cause?: unknown };
  if (typeof record.code === "string") return record.code;
  return errorCode(record.cause);
}

/** Runs a server action for a signed in student and turns errors into words. */
export async function runAction<T>(
  fn: (access: ScheduleAccess) => Promise<T>,
): Promise<ActionResult<T>> {
  try {
    const access = await getScheduleAccess();
    if (!access) return { ok: false, error: await noAccessReason() };
    const data = await fn(access);
    return { ok: true, data };
  } catch (error) {
    if (error instanceof ActionError) {
      return { ok: false, error: error.message, stale: error.stale };
    }
    if (errorCode(error) === "23505") {
      return {
        ok: false,
        error:
          "That value is already in use. Check for duplicates and try again.",
      };
    }
    console.error(
      "Schedule action failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return {
      ok: false,
      error: "We could not save your change right now. Please try again.",
    };
  }
}
