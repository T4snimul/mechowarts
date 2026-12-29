import "server-only";
import { setTimeout as wait } from "node:timers/promises";
import { DHAKA_TIME_ZONE } from "@/lib/schedule/dates";
import { siteUrl } from "@/lib/site";
import type { CalendarEvent } from "./events";

/**
 * The calendars belong to a Google account of Mechowarts. Its key can only
 * manage calendars the app made itself, and who may read them. Never write the
 * key or the address of a student to a log.
 */
const settings = () => {
  const {
    GOOGLE_CALENDAR_CLIENT_ID: id,
    GOOGLE_CALENDAR_CLIENT_SECRET: secret,
    GOOGLE_CALENDAR_REFRESH_TOKEN: refresh,
  } = process.env;
  return id && secret && refresh ? { id, secret, refresh } : null;
};

/**
 * Without the keys nothing of this shows, and the app works as before. The same
 * on a computer of ours, or students would get links that only open there.
 */
export const calendarReady = () =>
  siteUrl.protocol === "https:" && !!settings();

/**
 * - `key`: Google does not accept the key any more.
 * - `limit`: Google does not allow more of this for now.
 * - `address`: this is no address Google can share with.
 * - `gone`: the calendar is not there any more.
 * - `busy`: Google is down or too busy.
 */
export type Problem = "key" | "limit" | "address" | "gone" | "busy";

export class GoogleError extends Error {
  constructor(
    readonly problem: Problem,
    detail: string,
  ) {
    super(detail);
  }
}

const TRIES = 3;

/** Asks Google, three times when the problem is on its side. */
async function ask(
  url: string,
  init: () => RequestInit | Promise<RequestInit>,
) {
  for (let tries = 1; ; tries++) {
    const options = await init();
    const answer = await fetch(url, {
      ...options,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    })
      .then(async (response) => ({
        status: response.status,
        body: await response.json().catch(() => null),
      }))
      .catch(() => ({ status: 0, body: null }));
    const reason: string =
      answer.body?.error?.errors?.[0]?.reason ?? answer.body?.error ?? "";
    const busy =
      !answer.status ||
      answer.status === 429 ||
      answer.status >= 500 ||
      /^(userR|r)ateLimitExceeded$/.test(reason);
    if (!busy) return { ...answer, reason };
    if (tries === TRIES)
      throw new GoogleError(
        "busy",
        `${options.method} answered ${answer.status} ${reason}`,
      );
    // Not all at the same moment again.
    await wait(400 * tries * tries + Math.random() * 300);
  }
}

let token: { value: string; until: number; refresh: string } | null = null;

async function accessToken() {
  const key = settings();
  if (!key) throw new GoogleError("key", "The Google variables are missing.");
  if (token && token.refresh === key.refresh && token.until > Date.now())
    return token.value;
  const { status, body, reason } = await ask(
    "https://oauth2.googleapis.com/token",
    () => ({
      method: "POST",
      body: new URLSearchParams({
        client_id: key.id,
        client_secret: key.secret,
        refresh_token: key.refresh,
        grant_type: "refresh_token",
      }),
    }),
  );
  if (!body?.access_token)
    throw new GoogleError("key", `The key was refused: ${status} ${reason}`);
  token = {
    value: body.access_token,
    // A minute early, so it never ends on the way.
    until: Date.now() + (body.expires_in - 60) * 1000,
    refresh: key.refresh,
  };
  return token.value;
}

async function call(method: string, path: string, content?: unknown) {
  const send = () =>
    ask("https://www.googleapis.com/calendar/v3/" + path, async () => ({
      method,
      headers: {
        Authorization: "Bearer " + (await accessToken()),
        "Content-Type": "application/json",
      },
      body: content === undefined ? undefined : JSON.stringify(content),
    }));
  let answer = await send();
  if (answer.status === 401) {
    token = null;
    answer = await send();
  }
  return answer;
}

type Answer = Awaited<ReturnType<typeof call>>;

function fail(what: string, { status, reason }: Answer): never {
  const problem: Problem =
    status === 401 || /insufficientPermissions|accessNotConfigured/.test(reason)
      ? "key"
      : status === 403
        ? "limit"
        : status === 404 || status === 410
          ? "gone"
          : "busy";
  throw new GoogleError(problem, `${what} answered ${status} ${reason}`);
}

const good = ({ status }: Answer) => status >= 200 && status < 300;
const missing = ({ status }: Answer) => status === 404 || status === 410;
const calendar = (id: string) => "calendars/" + encodeURIComponent(id);

export async function createCalendar(summary: string, description: string) {
  const answer = await call("POST", "calendars", {
    summary,
    description,
    timeZone: DHAKA_TIME_ZONE,
  });
  if (!good(answer)) fail("Making a calendar", answer);
  return answer.body.id as string;
}

/** What Google has, without anything the app did not make. */
export type FoundEvent = {
  id: string;
  semester: string;
  hash: string;
  /** When it is over, in milliseconds. */
  end: number;
};

/** The events that end after `from`, or nothing when the calendar is gone. */
export async function listEvents(calendarId: string, from: string) {
  const found: FoundEvent[] = [];
  let page = "";
  do {
    const answer = await call(
      "GET",
      `${calendar(calendarId)}/events?` +
        new URLSearchParams({
          timeMin: from + "T00:00:00+06:00",
          maxResults: "2500",
          fields:
            "nextPageToken,items(id,end,extendedProperties/private(semester,hash))",
          ...(page && { pageToken: page }),
        }),
    );
    if (missing(answer)) return null;
    if (!good(answer)) fail("Reading events", answer);
    for (const { id, end, extendedProperties } of answer.body.items ?? []) {
      const own = extendedProperties?.private;
      if (own?.hash && own.semester)
        found.push({
          id,
          semester: own.semester,
          hash: own.hash,
          end: Date.parse(end.dateTime ?? end.date + "T00:00:00+06:00"),
        });
    }
    page = answer.body.nextPageToken ?? "";
  } while (page);
  return found;
}

/** Adds an event, or changes the one that is there. */
export async function saveEvent(
  calendarId: string,
  id: string,
  event: CalendarEvent,
  there: boolean,
) {
  const events = calendar(calendarId) + "/events";
  if (!there) {
    const answer = await call("POST", events, { ...event, id });
    if (good(answer)) return;
    // It is there after all, or it was removed once. Both can be changed.
    if (answer.status !== 409) fail("Adding an event", answer);
  }
  const answer = await call("PUT", `${events}/${id}`, event);
  if (!good(answer)) fail("Changing an event", answer);
}

export async function removeEvent(calendarId: string, id: string) {
  const answer = await call("DELETE", `${calendar(calendarId)}/events/${id}`);
  if (!good(answer) && !missing(answer)) fail("Removing an event", answer);
}

/** Lets an address read a calendar. Google sends no email about it. */
export async function share(calendarId: string, email: string) {
  const answer = await call(
    "POST",
    calendar(calendarId) + "/acl?sendNotifications=false",
    { role: "reader", scope: { type: "user", value: email } },
  );
  if (answer.status === 400)
    throw new GoogleError("address", "Sharing answered 400 " + answer.reason);
  if (!good(answer)) fail("Sharing", answer);
}

export async function unshare(calendarId: string, email: string) {
  const answer = await call(
    "DELETE",
    `${calendar(calendarId)}/acl/${encodeURIComponent("user:" + email)}`,
  );
  if (!good(answer) && !missing(answer)) fail("Taking off", answer);
}

/** Adds the calendar for whoever it is shared with. */
export const addLink = (calendarId: string) =>
  "https://calendar.google.com/calendar/render?cid=" +
  encodeURIComponent(calendarId);
