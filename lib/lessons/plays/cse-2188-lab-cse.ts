import {
  numberRing,
  onRing,
  RING,
} from "@/data/lessons/cse-2188/parts-lab-cse";
import { arrow, box, dot, line, path, text } from "../draw";
import type { Play } from "../types";

const gears = [2, 3, 4];

/** What a constructor call can use, and what comes out of it. */
const pick = (given: number, defaults: number, short: number) => {
  const one = short === 1 && given === 1;
  const two = given >= 2 - defaults;
  return { one, two, count: Number(one) + Number(two) };
};
const headers = [
  ["Servo(int p,", "int a)"],
  ["Servo(int p,", "int a = 90)"],
  ["Servo(int p = 9,", "int a = 90)"],
];

/** The encoder gives 50 000 pulses in a second. */
const PER_HOUR = 50_000 * 3600;
const spaced = (value: number) =>
  String(Math.abs(value))
    .replace(/\B(?=(\d{3})+$)/g, " ")
    .replace(/^/, value < 0 ? "−" : "");
/** What is left of a whole number in the 32 bits of an int. */
const asInt = (value: number) => Number(BigInt.asIntN(32, BigInt(value)));

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-first-programs": {
    knobs: [
      {
        id: "start",
        name: "total starts at",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "last",
        name: "The loop runs while: 0 i < 3, 1 i <= 3",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Three gear stages, 2, 3 and 4. Repair the program, so that it prints 24.",
        hint: "A product must not start at 0. And `i` counts from 1, so look at the last round.",
        done: ({ start, last }) => start === 1 && last === 1,
      },
      {
        ask: "The start is right now. Make the program forget the last stage.",
        hint: "Only the sign in the loop decides if round 3 still runs.",
        done: ({ start, last }) => start === 1 && last === 0,
      },
      {
        ask: "Somebody's program prints 48. Find out what is wrong in it.",
        hint: "All three stages took part, but the result is twice as big.",
        done: ({ start, last }) => start === 2 && last === 1,
      },
    ],
    show: ({ start, last }) => {
      const rounds = last ? 3 : 2;
      const after = gears.map((_, i) =>
        gears.slice(0, i + 1).reduce((total, r) => total * r, start),
      );
      const printed = after[rounds - 1];
      return {
        label: `The total starts at ${start}. The loop runs ${rounds} rounds. The totals after them are ${after.slice(0, rounds).join(", ")}. It prints ${printed}.`,
        draw: [
          text(
            340,
            24,
            `total = ${start};  for (i = 1; i ${last ? "<=" : "<"} 3; i++)`,
          ),
          box(20, 226, 110, 70, String(start), {
            tone: start === 1 ? "ink" : "action",
          }),
          gears.map((gear, i) => {
            const runs = i < rounds;
            const x = 180 + i * 165;
            const look = runs ? {} : ({ tone: "soft", dashed: true } as const);
            return [
              box(x, 92, 110, 64, `× ${gear}`, look),
              runs ? arrow(x + 55, 160, x + 55, 220) : [],
              runs ? arrow(x - 46, 261, x - 6, 261) : [],
              box(x, 226, 110, 70, runs ? String(after[i]) : "", look),
            ];
          }),
          text(340, 360, `prints ${printed}`, { tone: "action" }),
        ],
        read: [
          ["Rounds", String(rounds)],
          ["Printed", String(printed)],
        ],
      };
    },
  },
  "lab-object-functions": {
    knobs: [
      {
        id: "way",
        name: "refill gets: 0 a copy, 1 a pointer, 2 a reference",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "add",
        name: "Litres that refill adds",
        unit: "l",
        from: 10,
        to: 40,
        step: 10,
        start: 10,
      },
    ],
    goals: [
      {
        ask: "`main` has a tank with 30 litres and calls `refill`. Make sure that `main` has 50 after that.",
        hint: "A copy never helps. Choose a way to the real tank, and add what is missing.",
        done: ({ way, add }) => way > 0 && add === 20,
      },
      {
        ask: "Let `refill` add 40 litres, and `main` still has 30.",
        hint: "The function may fill whatever it wants, as long as it isn't the tank of `main`.",
        done: ({ way, add }) => way === 0 && add === 40,
      },
      {
        ask: "Now `main` should have 60, and the call has to be `refill(&a)`.",
        hint: "The sign in the call takes the address. Which way wants an address?",
        done: ({ way, add }) => way === 1 && add === 30,
      },
    ],
    show: ({ way, add }) => {
      const inMain = way ? 30 + add : 30;
      const header = `refill(Tank ${["", "*", "&"][way]}t)`;
      const call = way === 1 ? "refill(&a);" : "refill(a);";
      return {
        label: `The header is ${header}. ${["t is a copy and becomes", "t holds the address of a, and a becomes", "t is a second name for a, and a becomes"][way]} ${30 + add}. After the call, main has ${inMain}.`,
        draw: [
          text(145, 40, "main", { tone: "soft" }),
          text(535, 40, "refill", { tone: "soft" }),
          box(45, 80, 200, 80, `a: ${inMain}`, {
            tone: way ? "action" : "ink",
          }),
          box(
            435,
            80,
            200,
            80,
            [`t: ${30 + add}`, "t: address", "t = a"][way],
            way === 2
              ? { dashed: true, tone: "soft" }
              : { tone: way ? "ink" : "action" },
          ),
          way === 0
            ? [arrow(251, 120, 427, 120), text(340, 90, "copy")]
            : way === 1
              ? arrow(429, 120, 253, 120, { tone: "action" })
              : [
                  path("M251 120H427", { dashed: true, tone: "action" }),
                  text(340, 90, "same"),
                ],
          text(535, 215, header),
          text(145, 215, call),
          text(340, 310, `main has ${inMain}`, { tone: "action" }),
        ],
        read: [
          ["main has", `${inMain} l`],
          ["Destructors that run", way ? "1" : "2"],
        ],
      };
    },
  },
  "lab-overloaded-constructors": {
    knobs: [
      {
        id: "given",
        name: "Values in the call",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "defaults",
        name: "Defaults in the long constructor",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "short",
        name: "Servo(int p) exists: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The call is `Servo s;`, without any value. Make it compile.",
        hint: "Both places need a value from somewhere. Give each of them a default.",
        done: ({ given, defaults }) => given === 0 && defaults === 2,
      },
      {
        ask: "Make the call ambiguous.",
        hint: "Both constructors have to fit. How many values can the short one take?",
        done: ({ given, defaults, short }) =>
          pick(given, defaults, short).count === 2,
      },
      {
        ask: "Keep both constructors and write one value. Now let the short one take it, without a quarrel.",
        hint: "The long one must not fit any more. Take its defaults away.",
        done: ({ given, defaults, short }) =>
          given === 1 && defaults === 0 && short === 1,
      },
    ],
    show: ({ given, defaults, short }) => {
      const { one, two, count } = pick(given, defaults, short);
      const call = ["Servo s;", "Servo s(10);", "Servo s(10, 45);"][given];
      const said =
        count === 1
          ? `pin ${given ? 10 : 9}, angle ${given === 2 ? 45 : 90}`
          : count
            ? "error: ambiguous"
            : "error: no matching function";
      return {
        label: `The call is ${call} The short constructor ${short ? (one ? "fits" : "does not fit") : "does not exist"}. The long one, ${headers[defaults].join(" ")}, ${two ? "fits" : "does not fit"}. Result: ${said}.`,
        draw: [
          text(340, 30, call, { tone: "action" }),
          [
            {
              x: 30,
              w: 260,
              words: ["Servo(int p)"],
              fits: one,
              there: short === 1,
            },
            {
              x: 370,
              w: 280,
              words: headers[defaults],
              fits: two,
              there: true,
            },
          ].map(({ x, w, words, fits, there }) => [
            box(x, 130, w, 104, there ? words : "not there", {
              tone: fits ? "action" : there ? "ink" : "soft",
              dashed: !there,
            }),
            fits
              ? arrow(340 + (x < 340 ? -40 : 40), 56, x + w / 2, 122, {
                  tone: "action",
                })
              : line(340 + (x < 340 ? -40 : 40), 56, x + w / 2, 122, {
                  tone: "soft",
                  dashed: true,
                }),
            text(x + w / 2, 268, fits ? "fits" : "doesn't fit", {
              tone: fits ? "action" : "soft",
            }),
          ]),
          text(340, 350, said, { tone: count === 1 ? "action" : "ink" }),
        ],
        read: [
          ["Constructors that fit", String(count)],
          ["Result", said],
        ],
      };
    },
  },
  "lab-java-types": {
    knobs: [
      {
        id: "hours",
        name: "Hours that the encoder counts",
        unit: "h",
        from: 1,
        to: 30,
        step: 1,
        start: 1,
      },
      {
        id: "type",
        name: "The count is: 0 an int, 1 a long",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The encoder gives 50 000 pulses in a second. Stay with `int`. Which is the last hour that is still counted right?",
        hint: "Move on until the number suddenly gets negative. Then go one hour back.",
        done: ({ hours, type }) => type === 0 && hours === 11,
      },
      {
        ask: "Still with `int`: find an hour with a wrong count that looks quite normal.",
        hint: "Go on past the negative numbers, until the point has been around the whole ring.",
        done: ({ hours, type }) =>
          type === 0 && asInt(hours * PER_HOUR) >= 0 && hours > 11,
      },
      {
        ask: "Stay at such an hour, and print the right count.",
        hint: "Another type has room for bigger numbers.",
        done: ({ hours, type }) =>
          type === 1 && asInt(hours * PER_HOUR) >= 0 && hours > 11,
      },
    ],
    show: ({ hours, type }) => {
      const real = hours * PER_HOUR;
      const kept = asInt(real);
      const printed = type ? real : kept;
      const right = printed === real;
      const [x, y] = onRing(kept);
      return {
        label: `After ${hours} hours there were ${real} pulses. ${type ? "The long" : "The int"} shows ${printed}, which is ${right ? "right" : "wrong"}.`,
        draw: [
          numberRing(type ? { tone: "soft", dashed: true } : {}),
          text(RING.x, 60, "0", { tone: type ? "soft" : "ink" }),
          type
            ? text(RING.x, RING.y, "no ring", { tone: "soft" })
            : [
                line(RING.x, RING.y, x, y, { tone: "action" }),
                dot(x, y, { tone: "action" }),
              ],
          text(120, 160, "smaller", { tone: "soft", small: true }),
          text(120, 200, "than 0", { tone: "soft", small: true }),
          text(560, 160, "bigger", { tone: "soft", small: true }),
          text(560, 200, "than 0", { tone: "soft", small: true }),
          text(RING.x, 384, `${type ? "long" : "int"}: ${spaced(printed)}`, {
            tone: "action",
          }),
        ],
        read: [
          ["Real pulses", spaced(real)],
          ["Printed", `${spaced(printed)} (${right ? "right" : "wrong"})`],
        ],
      };
    },
  },
};
