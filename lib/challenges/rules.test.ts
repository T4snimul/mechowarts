import { expect, it } from "vitest";
import {
  closesFor,
  explain,
  headline,
  isOver,
  resultNews,
  seenBy,
  startBefore,
  stateOf,
  withWhom,
  type Challenge,
  type Entry,
  type PlayerState,
} from "./rules";

const MINUTE = 60_000;
// Monday, noon in Dhaka.
const now = Date.parse("2026-12-28T12:00:00+06:00");
const closesAt = closesFor(new Date(now)).getTime();
const people = new Map(
  [
    ["2408901", "Arif Hasan"],
    ["2408905", "Rafi Karim"],
    ["2408908", "Oishi Roy"],
    ["2408909", "Nadia Islam"],
  ].map(([roll, name]) => [roll, { name, image: null }]),
);
const [arif, rafi, oishi, nadia] = people.keys();
/** A test with so many right answers, or one that still runs. */
const test = (got: number | null, endsAt = now + MINUTE): Entry["test"] => ({
  id: "t" + got,
  endsAt,
  finished: got !== null,
  items: Array.from({ length: 10 }, (_, i) => ({
    id: "q" + i,
    outOf: 1,
    answer: "0",
    got: got === null ? null : Number(i < got),
  })),
});
type Doing = "waiting" | "declined" | "playing" | number;
const challenge = (
  doing: Record<string, Doing>,
  change: Partial<Challenge> = {},
): Challenge => ({
  id: "c1",
  by: arif,
  course: { code: "EEE 2217", title: "Signals" },
  topics: ["Convolution."],
  count: 10,
  closesAt,
  settled: false,
  held: false,
  entries: Object.entries(doing).map(([roll, what]) => ({
    roll,
    declined: what === "declined",
    test:
      typeof what === "number"
        ? test(what)
        : what === "playing"
          ? test(null)
          : null,
  })),
  ...change,
});
const see = (
  who: string,
  doing: Record<string, Doing>,
  change?: Partial<Challenge>,
  at = now,
) => seenBy(challenge(doing, change), who, people, at);
const marks = (view: ReturnType<typeof see>) =>
  view.players.map((player) => player.marks);

it("closes at 10 PM, three days later in Dhaka", () => {
  expect(new Date(closesAt).toISOString()).toBe("2026-12-31T16:00:00.000Z");
  // Just after midnight in Dhaka it is another day already.
  expect(closesFor(new Date("2026-12-28T18:30:00Z")).toISOString()).toBe(
    "2027-01-01T16:00:00.000Z",
  );
  expect(startBefore(closesAt, now)).toBe("Start before 10 PM on Thursday.");
  expect(startBefore(closesAt, closesAt - MINUTE)).toBe(
    "Start before 10 PM today.",
  );
});

it("knows how far each player is", () => {
  const entry = { roll: rafi, declined: false, test: null };
  expect(stateOf(entry, closesAt, now)).toBe("waiting");
  expect(stateOf(entry, closesAt, closesAt)).toBe("missed");
  expect(stateOf({ ...entry, declined: true }, closesAt, now)).toBe("declined");
  const running = { ...entry, test: test(null, now) };
  // The last answer may still be on its way.
  expect(stateOf(running, closesAt, now + 4000)).toBe("playing");
  expect(stateOf(running, closesAt, now + 5000)).toBe("done");
  // Whoever started in time may finish after it closes.
  expect(
    stateOf(
      { ...entry, test: test(null, closesAt + MINUTE) },
      closesAt,
      closesAt,
    ),
  ).toBe("playing");
});

it.each<[boolean, ...PlayerState[]]>([
  [false, "waiting", "waiting"],
  [false, "done", "waiting"],
  [false, "done", "playing"],
  [true, "done", "done"],
  [true, "done", "declined"],
  [true, "done", "missed"],
  // Nobody is left to play against, but two of three can still play.
  [true, "waiting", "declined"],
  [false, "waiting", "declined", "waiting"],
])("is over: %s with %s", (over, ...states) => {
  expect(isOver(states)).toBe(over);
});

it("keeps the marks of others closed until a player has finished", () => {
  const doing = { [arif]: 7, [rafi]: "waiting" } as const;
  const invited = see(rafi, doing);
  expect(marks(invited)).toEqual([null, null]);
  expect(JSON.stringify(invited)).not.toMatch(/"got"|"answer"|:7[,}]/);
  expect(invited.players.map(({ state }) => state)).toEqual([
    "waiting",
    "done",
  ]);
  expect(marks(see(arif, doing))).toEqual([7, null]);
  expect(marks(see(rafi, { ...doing, [rafi]: "playing" }))).toEqual([
    null,
    null,
  ]);
  // Whoever said no, or came too late, never sees them.
  const three = { [arif]: 7, [rafi]: 5, [oishi]: "declined" } as const;
  expect(marks(see(oishi, three))).toEqual([null, null, null]);
  expect(marks(see(rafi, doing, {}, closesAt))).toEqual([null, null]);
});

it("keeps every mark closed while a championship covers the course", () => {
  const view = see(arif, { [arif]: 7, [rafi]: 5 }, { held: true });
  expect(marks(view)).toEqual([null, null]);
  expect(headline(view)).toBe("The marks come at 10 PM");
  expect(explain(view, now)).toContain("championship covers this course");
});

it("puts the best on top, and the student first among equals", () => {
  const order = (who: string, doing: Record<string, Doing>) =>
    see(who, doing).players.map(({ roll }) => roll);
  const doing = {
    [arif]: 4,
    [rafi]: 9,
    [oishi]: 4,
    [nadia]: "waiting",
  } as const;
  expect(order(oishi, doing)).toEqual([rafi, oishi, arif, nadia]);
  expect(order(nadia, doing)[0]).toBe(nadia);
});

it.each<[string, string, Record<string, Doing>, number?]>([
  ["You challenged Rafi Karim", arif, { [arif]: "waiting", [rafi]: "waiting" }],
  [
    "You challenged Nadia Islam and 2 others",
    arif,
    {
      [arif]: "waiting",
      [rafi]: "waiting",
      [oishi]: "waiting",
      [nadia]: "waiting",
    },
  ],
  ["Arif Hasan challenges you", rafi, { [arif]: "waiting", [rafi]: "waiting" }],
  ["Your time is running", rafi, { [arif]: 3, [rafi]: "playing" }],
  ["Waiting for Rafi Karim", arif, { [arif]: 3, [rafi]: "playing" }],
  ["You won", arif, { [arif]: 7, [rafi]: 5 }],
  ["Arif Hasan won", rafi, { [arif]: 7, [rafi]: 5 }],
  ["It is a draw", rafi, { [arif]: 5, [rafi]: 5 }],
  ["You came 2nd of 3", rafi, { [arif]: 7, [rafi]: 5, [oishi]: 5 }],
  ["You share first place", rafi, { [arif]: 7, [rafi]: 7, [oishi]: 5 }],
  ["You won", rafi, { [arif]: 1, [rafi]: 7, [oishi]: 5 }],
  ["Rafi Karim said not now", arif, { [arif]: 7, [rafi]: "declined" }],
  ["Rafi Karim said not now", arif, { [arif]: "waiting", [rafi]: "declined" }],
  ["Rafi Karim did not play", arif, { [arif]: 7, [rafi]: "waiting" }, closesAt],
  [
    "Nobody else played",
    arif,
    { [arif]: 7, [rafi]: "declined", [oishi]: "waiting" },
    closesAt,
  ],
  ["You did not play", rafi, { [arif]: 7, [rafi]: "waiting" }, closesAt],
  ["You said not now", rafi, { [arif]: 7, [rafi]: "declined" }],
  [
    "You said not now",
    rafi,
    { [arif]: "waiting", [rafi]: "declined", [oishi]: "waiting" },
  ],
])("says “%s”", (title, who, doing, at) => {
  expect(headline(see(who, doing, {}, at))).toBe(title);
});

it("says what to do and what it is about", () => {
  const doing = { [arif]: "waiting", [rafi]: "waiting" } as const;
  expect(explain(see(rafi, doing), now)).toBe(
    "10 questions on Convolution in 15 minutes, the same for everyone. Start before 10 PM on Thursday.",
  );
  expect(see(rafi, doing, { topics: [] }).about).toBe("Signals");
  expect(see(rafi, doing, { topics: ["A.", "B."] }).about).toBe(
    "2 topics of Signals",
  );
  expect(withWhom(see(rafi, doing))).toBe("From Arif Hasan");
  expect(withWhom(see(arif, doing))).toBe("With Rafi Karim");
});

it("tells each player how it went", () => {
  const two = { [arif]: 7, [rafi]: 5 };
  expect(resultNews(see(rafi, two))).toEqual({
    title: "Arif Hasan won",
    body: "You got 5 out of 10 and Arif Hasan got 7, on Convolution.",
  });
  expect(resultNews(see(rafi, { ...two, [oishi]: 6 }))).toEqual({
    title: "You came 3rd of 3",
    body: "You got 5 out of 10 on Convolution.",
  });
  expect(
    resultNews(see(arif, { [arif]: "waiting", [rafi]: "declined" })).body,
  ).toBe("Nobody is left to answer your questions on Convolution.");
});

it("lets only an untouched challenge be taken back", () => {
  const untouched = (doing: Record<string, Doing>) =>
    see(arif, doing).untouched;
  expect(untouched({ [arif]: 7, [rafi]: "waiting" })).toBe(true);
  expect(untouched({ [arif]: "waiting", [rafi]: "playing" })).toBe(false);
});
