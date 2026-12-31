import { rollName } from "@/lib/deleted-roll";
import type { MockItem } from "@/db/schema";
import { ordinal } from "@/lib/leagues/rules";
import {
  GRACE,
  questionsHref,
  quickMinutes,
  total,
} from "@/lib/questions/marking";
import {
  addDays,
  formatDayPhrase,
  todayInDhaka,
  utcMilliseconds,
} from "@/lib/schedule/dates";
import { andOthers, counted } from "@/lib/schedule/names";

/** How many questions a challenge can have. The first is the fewest. */
export const SIZES = [5, 10, 20];
/** How many classmates one challenge can go to. */
export const MOST_OTHERS = 5;
/** How many of somebody's own challenges can be open at once. */
export const MOST_OPEN = 5;
const DAYS = 3;

/** Nobody starts after 10 PM, three days from now. */
export const closesFor = (now: Date) =>
  new Date(utcMilliseconds(addDays(todayInDhaka(now), DAYS), "22:00"));

export const challengeHref = (id: string) => questionsHref({ challenge: id });
export const CHALLENGES = questionsHref({ view: "challenges" });
/** What the bell knows a challenge by. */
export const subjectOf = (id: string) => "challenge:" + id;

/** One player, as the server keeps them. */
export type Entry = {
  roll: string;
  declined: boolean;
  test: {
    id: string;
    items: MockItem[];
    endsAt: number;
    finished: boolean;
  } | null;
};
export type Challenge = {
  id: string;
  by: string;
  course: { code: string; title: string };
  topics: string[];
  count: number;
  closesAt: number;
  settled: boolean;
  /** A championship covers the course now, so nobody sees any marks. */
  held: boolean;
  entries: Entry[];
};
type People = ReadonlyMap<string, { name: string; image: string | null }>;

export type PlayerState =
  /** Has not started, and still can. */
  | "waiting"
  | "playing"
  | "done"
  | "declined"
  /** Never started, and now it is too late. */
  | "missed";

export function stateOf(
  { declined, test }: Entry,
  closesAt: number,
  now: number,
): PlayerState {
  if (declined) return "declined";
  // The last answer may still be on its way.
  if (test)
    return test.finished || test.endsAt + GRACE <= now ? "done" : "playing";
  return now < closesAt ? "waiting" : "missed";
}

/** Nobody answers now, and nobody is left to compare with. */
export function isOver(states: PlayerState[]) {
  const waiting = states.filter((state) => state === "waiting").length;
  const done = states.filter((state) => state === "done").length;
  return !states.includes("playing") && (!waiting || waiting + done < 2);
}

/**
 * A challenge as one of its players sees it. The marks of the others are only
 * in it once this player has finished, so nobody knows what there is to beat.
 */
export function seenBy(
  { by, topics, entries, settled, ...challenge }: Challenge,
  roll: string,
  people: People,
  now: number,
) {
  const { id, course, count, closesAt, held } = challenge;
  const states = entries.map((entry) => stateOf(entry, closesAt, now));
  const own = entries.findIndex((entry) => entry.roll === roll);
  const open = !held && states[own] === "done";
  const players = entries.map((entry, i) => ({
    roll: entry.roll,
    name: people.get(entry.roll)?.name ?? entry.roll,
    image: people.get(entry.roll)?.image ?? null,
    me: i === own,
    state: states[i],
    marks:
      open && states[i] === "done" ? total(entry.test?.items ?? []).got : null,
  }));
  const nameOf = (one: string) => people.get(one)?.name ?? rollName(one);
  return {
    id,
    course,
    topics,
    count,
    closesAt,
    held,
    minutes: quickMinutes(count),
    /** "Convolution", "3 topics of Signals" or "Signals and Systems". */
    about:
      topics.length > 1
        ? `${topics.length} topics of ${course.title}`
        : (topics[0]?.replace(/\.$/, "") ?? course.title),
    byMe: by === roll,
    from: nameOf(by),
    over: isOver(states),
    settled,
    /** Whoever sent it can still take it back. */
    untouched: entries.every(({ test }, i) => i === own || !test),
    test: entries[own]?.test?.id ?? null,
    state: states[own],
    players: players.sort(
      (a, b) =>
        (b.marks ?? -1) - (a.marks ?? -1) ||
        Number(b.me) - Number(a.me) ||
        a.name.localeCompare(b.name),
    ),
  };
}
export type ChallengeView = ReturnType<typeof seenBy>;

/** The names of the players this one still waits for. */
const awaited = ({ players }: ChallengeView) =>
  players
    .filter(
      ({ me, state }) => !me && (state === "waiting" || state === "playing"),
    )
    .map(({ name }) => name);
const namesOfOthers = ({ players }: ChallengeView) =>
  andOthers(players.filter(({ me }) => !me).map(({ name }) => name));

/** Equal marks share a place, as in the championship. Speed never matters. */
function result({ players, state }: ChallengeView) {
  if (state === "declined") return "You said not now";
  if (state === "missed") return "You did not play";
  const others = players.filter(({ me }) => !me);
  const rivals = others.filter((player) => player.state === "done");
  if (!rivals.length)
    return others.length > 1
      ? "Nobody else played"
      : `${others[0].name} ${others[0].state === "declined" ? "said not now" : "did not play"}`;
  const mine = players.find(({ me }) => me)?.marks ?? 0;
  const place = 1 + rivals.filter(({ marks }) => marks! > mine).length;
  const shared = rivals.some(({ marks }) => marks === mine);
  if (rivals.length === 1)
    return place > 1
      ? rivals[0].name + " won"
      : shared
        ? "It is a draw"
        : "You won";
  if (place > 1) return `You came ${ordinal(place)} of ${rivals.length + 1}`;
  return shared ? "You share first place" : "You won";
}

/** The one thing to know about a challenge now. */
export function headline(view: ChallengeView) {
  const { state, over, held, byMe, from } = view;
  if (over && !(held && state === "done")) return result(view);
  if (state === "playing") return "Your time is running";
  if (state === "done")
    return held
      ? "The marks come at 10 PM"
      : "Waiting for " + andOthers(awaited(view));
  if (state === "declined") return "You said not now";
  return byMe
    ? "You challenged " + namesOfOthers(view)
    : from + " challenges you";
}

/** "Start before 10 PM on Thursday." */
export const startBefore = (closesAt: number, now: number) =>
  `Start before 10 PM ${formatDayPhrase(todayInDhaka(new Date(now)), todayInDhaka(new Date(closesAt)))}.`;

/** What it is about, and what there is to do. */
export function explain(view: ChallengeView, now: number) {
  const { state, over, held, about, count, minutes, closesAt } = view;
  const what = `${counted(count, "question")} on ${about}`;
  if (held && state === "done")
    return `${what}. Tonight’s championship covers this course, so nobody sees any marks before.`;
  if (over || state === "declined") return what + ".";
  if (state === "done")
    return `${what}. You see how it ends here, and the bell tells you.`;
  if (state === "playing") return what + ".";
  return `${what} in ${minutes} minutes, the same for everyone. ${startBefore(closesAt, now)}`;
}

/** The line in the bell once it is over. */
export function resultNews(view: ChallengeView) {
  const { players, count, about, state } = view;
  const title = headline(view);
  if (state !== "done")
    return {
      title,
      body: `Nobody is left to answer your questions on ${about}.`,
    };
  const rivals = players.filter(({ me, state }) => !me && state === "done");
  const mine = players.find(({ me }) => me)?.marks ?? 0;
  const own = `You got ${mine} out of ${count}`;
  return {
    title,
    body:
      rivals.length === 1
        ? `${own} and ${rivals[0].name} got ${rivals[0].marks}, on ${about}.`
        : `${own} on ${about}.`,
  };
}

/** Who a challenge is with, for a list. */
export const withWhom = (view: ChallengeView) =>
  view.byMe ? "With " + namesOfOthers(view) : "From " + view.from;
