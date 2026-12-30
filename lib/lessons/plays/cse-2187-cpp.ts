import { cells, classBox, object } from "@/data/lessons/cse-2187/parts-cpp";
import { arrow, box, line, path, text } from "../draw";
import type { Play } from "../types";

/** A small program, and what is alive after each of its steps. */
const program = [
  "Tank g;",
  "int main( ) {",
  "    Tank a;",
  "    {",
  "        Tank b;",
  "    }",
  "    Tank c;",
  "}",
];
/** The line it is at, the objects in the order they were made, and the news. */
const steps: [at: number, alive: string, news: string][] = [
  [-1, "", "nothing runs yet"],
  [0, "g", "g is made"],
  [1, "g", "main starts"],
  [2, "ga", "a is made"],
  [3, "ga", "a block opens"],
  [4, "gab", "b is made"],
  [5, "ga", "b is gone"],
  [6, "gac", "c is made"],
  [7, "ga", "c is gone"],
  [7, "g", "a is gone"],
  [8, "", "g is gone"],
];

const words = ["public", "protected", "private"];

/** Which version of work runs, for a pointer to Robot. */
const version = (virtual: number, leads: number, own: number) =>
  virtual && leads === 1 ? 1 : virtual && leads === 2 && own ? 2 : 0;
const robots = [
  { name: "Robot", prints: "wait" },
  { name: "Arm", prints: "lift" },
  { name: "Cart", prints: "roll" },
];

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "cpp-constructors": {
    knobs: [
      {
        id: "step",
        name: "Step of the program",
        from: 0,
        to: 10,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Walk through the program step by step. Go to the moment when `b` is alive.",
        hint: "`b` is made at its own line, and it dies at the next brace.",
        done: ({ step }) => step === 5,
      },
      {
        ask: "Now `b` is gone, and `c` isn't there yet. When is that?",
        hint: "The inner brace ends the life of `b`. Stop right there.",
        done: ({ step }) => step === 6,
      },
      {
        ask: "At the end of `main`, first `c` goes and then `a`. Stop when only the global object is left again.",
        hint: "The last brace takes two steps, one for `c` and one for `a`. Then `g` is alone.",
        done: ({ step }) => step === 9,
      },
    ],
    show: ({ step }) => {
      const [at, alive, news] = steps[step];
      return {
        label: `A program with eight lines. ${news}. In memory: ${[...alive].join(", ") || "no object"}.`,
        draw: [
          program.map((one, i) =>
            text(
              60 + (one.length - one.trimStart().length) * 8,
              24 + i * 46,
              one.trim(),
              {
                at: "start",
                tone: i === at ? "action" : "ink",
              },
            ),
          ),
          at >= 0 && at < program.length
            ? arrow(14, 24 + at * 46, 48, 24 + at * 46, { tone: "action" })
            : [],
          text(530, 24, "in memory", { tone: "soft" }),
          line(400, 340, 660, 340),
          [...alive].map((name, i) =>
            box(430, 266 - i * 78, 200, 70, `Tank ${name}`, {
              tone: i === alive.length - 1 ? "action" : "ink",
            }),
          ),
          alive ? [] : text(530, 200, "empty", { tone: "soft" }),
        ],
        read: [
          ["Now", news],
          ["Alive", [...alive].join(", ") || "none"],
        ],
      };
    },
  },
  "cpp-inheritance": {
    knobs: [
      {
        id: "member",
        name: "id in Robot is: 0 public, 1 protected, 2 private",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "how",
        name: "Arm inherits: 0 public, 1 private",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Keep `class Arm : public Robot`. Close `id` for `main`, and leave it open for `Arm`.",
        hint: "Only one word in `Robot` makes a difference between a derived class and `main`.",
        done: ({ member, how }) => member === 1 && how === 0,
      },
      {
        ask: "`id` is public in `Robot`. Close it for `main` all the same, when `main` uses an `Arm`.",
        hint: "Leave the word in `Robot` alone, and change the one after the colon.",
        done: ({ member, how }) => member === 0 && how === 1,
      },
      {
        ask: "Now lock `Arm` out as well.",
        hint: "What is private in the base stays there, however you inherit.",
        done: ({ member }) => member === 2,
      },
    ],
    show: ({ member, how }) => {
      const arm = member < 2;
      const main = member === 0 && how === 0;
      const way = (from: number, to: number, open: boolean) =>
        open
          ? arrow(from, 256, to, 142, { tone: "action" })
          : [
              line(from, 256, to, 142, { dashed: true, tone: "soft" }),
              path(`M${(from + to) / 2 - 13} 186l26 26m0 -26l-26 26`, {
                tone: "action",
              }),
            ];
      return {
        label: `The member id is ${words[member]} in Robot, and Arm inherits ${how ? "privately" : "publicly"}. Arm ${arm ? "can" : "can't"} use it, and main ${main ? "can" : "can't"}.`,
        draw: [
          classBox(220, 20, 240, "Robot", [`${words[member]}: id`]),
          way(150, 280, arm),
          way(530, 400, main),
          text(100, 190, arm ? "open" : "locked", {
            tone: arm ? "action" : "soft",
          }),
          text(580, 190, main ? "open" : "locked", {
            tone: main ? "action" : "soft",
          }),
          box(50, 262, 200, 62, "Arm"),
          box(430, 262, 200, 62, "main: a.id"),
          text(340, 382, `class Arm : ${how ? "private" : "public"} Robot`),
        ],
        read: [
          ["Arm", arm ? "can use id" : "error"],
          ["main", main ? "can use a.id" : "error"],
        ],
      };
    },
  },
  "cpp-object-pointers": {
    knobs: [
      {
        id: "size",
        name: "Size of one object",
        unit: "bytes",
        from: 4,
        to: 16,
        step: 4,
        start: 4,
      },
      {
        id: "i",
        name: "Steps from the start",
        from: 0,
        to: 4,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Each object takes 8 bytes. Let `p` lead to `t[3]`.",
        hint: "`p` starts at `t[0]`. One step is one object, so three steps are enough.",
        done: ({ size, i }) => size === 8 && i === 3,
      },
      {
        ask: "Two steps lead to the address 2024. How big is an object?",
        hint: "$2000 + 2 \\times$ size has to be 2024.",
        done: ({ size, i }) => size === 12 && i === 2,
      },
      {
        ask: "The array has only four objects. Go one step too far, to the address where a loop has to stop.",
        hint: "The last object is `t[3]`. Four steps lead behind it.",
        done: ({ i }) => i === 4,
      },
    ],
    show: ({ size, i }) => {
      const address = 2000 + i * size;
      const x = (place: number) => 30 + place * 124;
      return {
        label: `An array of four objects with ${size} bytes each, from the address 2000. After ${i} steps the pointer holds ${address}${i < 4 ? `, the address of t[${i}]` : ", behind the array"}.`,
        draw: [
          [0, 1, 2, 3].map((place) => [
            object(x(place), 100, 124, `t[${place}]`, [], {
              tone: place === i ? "action" : "ink",
            }),
            box(x(place), 100, 124, 70, [], {
              tone: place === i ? "action" : "ink",
            }),
            text(x(place) + 62, 135, `${size} bytes`, { small: true }),
            text(x(place) + 62, 196, String(2000 + place * size), {
              small: true,
              tone: place === i ? "action" : "ink",
            }),
          ]),
          i === 4
            ? [
                box(x(4), 100, 124, 70, "?", { dashed: true, tone: "soft" }),
                text(x(4) + 62, 196, String(address), {
                  small: true,
                  tone: "action",
                }),
              ]
            : [],
          arrow(x(i) + 62, 294, x(i) + 62, 222, { tone: "action" }),
          box(x(i) + 7, 300, 110, 62, "p", { tone: "action" }),
        ],
        read: [
          ["p", `2000 + ${i} × ${size} = ${address}`],
          ["It leads to", i < 4 ? `t[${i}]` : "no object"],
        ],
      };
    },
  },
  "cpp-streams": {
    knobs: [
      { id: "w", name: "setw", from: 0, to: 12, step: 1, start: 0 },
      { id: "p", name: "setprecision", from: 0, to: 4, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "The number is 3.14159, and `fixed` is on. Print 3.14 at the right end of 8 places.",
        hint: "`setprecision` counts the digits after the point, and `setw` all places together.",
        done: ({ w, p }) => w === 8 && p === 2,
      },
      {
        ask: "Now print 3.142, with exactly two empty places in front of it.",
        hint: "The number has five signs, because the point counts too. Add the two empty places.",
        done: ({ w, p }) => w === 7 && p === 3,
      },
      {
        ask: "Give the number 3.1416 only 3 places. Is something cut off?",
        hint: "Set 4 digits and a width of 3. `setw` is only the smallest width, so nothing gets lost.",
        done: ({ w, p }) => w === 3 && p === 4,
      },
    ],
    show: ({ w, p }) => {
      const shown = (3.14159).toFixed(p);
      const empty = Math.max(0, w - shown.length);
      return {
        label: `The number is printed as ${shown}, with ${empty} empty places in front of it.`,
        draw: [
          text(340, 60, `setw(${w})  setprecision(${p})`),
          w ? path(`M28 150V126H${28 + w * 52}V150`, { tone: "soft" }) : [],
          cells(28, 170, w, shown),
          text(
            340,
            310,
            w > shown.length ? "empty places on the left" : "no empty place",
            {
              tone: "soft",
            },
          ),
        ],
        read: [
          ["Printed", shown],
          ["Empty places", String(empty)],
        ],
      };
    },
  },
  "cpp-virtual-functions": {
    knobs: [
      {
        id: "virtual",
        name: "virtual in Robot: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
      {
        id: "leads",
        name: "p leads to: 0 Robot, 1 Arm, 2 Cart",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "own",
        name: "Cart writes its own work: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "`p` has the type `Robot *`. Make `p->work()` print `lift`.",
        hint: "`p` has to lead to an `Arm`, and the object has to decide. Which word does that?",
        done: ({ virtual, leads }) => virtual === 1 && leads === 1,
      },
      {
        ask: "Let `p` lead to a `Cart` that has its own `work`. Make the version of `Robot` run all the same.",
        hint: "Without `virtual`, only the type of the pointer counts.",
        done: ({ virtual, leads, own }) =>
          virtual === 0 && leads === 2 && own === 1,
      },
      {
        ask: "Now keep `virtual`, let `p` lead to a `Cart`, and still get `wait`.",
        hint: "When a derived class doesn't write the function again, it uses the one it inherited.",
        done: ({ virtual, leads, own }) =>
          virtual === 1 && leads === 2 && own === 0,
      },
    ],
    show: ({ virtual, leads, own }) => {
      const runs = version(virtual, leads, own);
      const x = (place: number) => 20 + place * 225;
      return {
        label: `A pointer to Robot leads to an object of ${robots[leads].name}. The function is ${virtual ? "" : "not "}virtual, so the version of ${robots[runs].name} runs.`,
        draw: [
          box(20, 40, 190, 64, "Robot *p"),
          arrow(214, 72, 434, 72),
          box(
            440,
            40,
            210,
            64,
            `${leads === 1 ? "an" : "a"} ${robots[leads].name}`,
          ),
          text(340, 176, "p->work( )"),
          arrow(340, 200, x(runs) + 95, 270, { tone: "action" }),
          robots.map(({ name }, i) =>
            box(x(i), 276, 190, 92, [`${name}::`, "work( )"], {
              tone: i === runs ? "action" : i === 2 && !own ? "soft" : "ink",
              dashed: i === 2 && !own,
            }),
          ),
        ],
        read: [
          ["Prints", robots[runs].prints],
          ["Chosen by", virtual ? "the object" : "the pointer"],
        ],
      };
    },
  },
};
