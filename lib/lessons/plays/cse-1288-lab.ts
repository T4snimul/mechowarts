import {
  diamond,
  isPalindrome,
  page,
  slant,
  strip,
} from "@/data/lessons/cse-1288/parts-cse1288-lab";
import { arrow, box, dot, line, path, text } from "../draw";
import type { Play } from "../types";

/** The values of i in a loop that starts at 1. */
const visited = (n: number, by: number) => {
  const all: number[] = [];
  for (let i = 1; i <= n; i += by) all.push(i);
  return all;
};
const add = (all: number[]) => all.reduce((a, b) => a + b, 0);

/** The heads of the inner loop, and what one place shows. */
const INNER = ["j <= i", "j <= n", "j <= n + 1 - i"];
const SHOWN = ["*", "i", "j"];
const pattern = (n: number, inner: number, shown: number) =>
  Array.from({ length: n }, (_, r) => {
    const i = r + 1;
    return Array.from({ length: [i, n, n + 1 - i][inner] }, (_, c) =>
      shown === 0 ? "*" : String(shown === 1 ? i : c + 1),
    ).join("");
  });

const divides = (by: number, y: number) => y % by === 0;
const leap = (y: number) =>
  (divides(4, y) && !divides(100, y)) || divides(400, y);

const MASSES = [14, 9, 22, 17, 8, 31, 5];
/** The array after so many rounds of the swap loop. */
const swapped = (n: number, rounds: number) => {
  const a = MASSES.slice(0, n);
  for (let i = 0; i < rounds; i++) [a[i], a[n - 1 - i]] = [a[n - 1 - i], a[i]];
  return a;
};

const WORDS = ["RENTER", "ROTATOR", "TRUST"];

const READERS = ['scanf("%s")', "fgets", 'scanf(" %[^\\n]")'];
/** What the program gets when somebody types 12, step motor, 450. */
const typed = (reader: number, getchar: number) => {
  if (reader === 0) return { name: "step", price: false };
  if (reader === 1 && !getchar) return { name: "\\n", price: false };
  return { name: reader === 1 ? "step motor\\n" : "step motor", price: true };
};

const MODES = ["r", "w", "a"];
/** The lines of the log after some runs, or null when there is no file. */
const log = (mode: number, runs: number, exists: number) => {
  let file = exists ? ["old"] : null;
  for (let run = 1; run <= runs; run++) {
    if (mode === 0) continue;
    file = [...(mode === 2 && file ? file : []), `run ${run}`];
  }
  return file;
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-logic-flowchart": {
    knobs: [
      { id: "n", name: "n", from: 0, to: 8, step: 1, start: 2 },
      {
        id: "by",
        name: "Added to i in each round",
        from: 1,
        to: 3,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The chart adds 1 + 2 + 3 and so on. Make it print 10.",
        hint: "Let `i` go up by 1, and make `n` larger until the sum fits.",
        done: ({ n, by }) => add(visited(n, by)) === 10,
      },
      {
        ask: "Add only odd numbers: 1 + 3 + 5 + 7.",
        hint: "From one odd number to the next it is 2. The 7 has to get in, and the 9 not.",
        done: ({ n, by }) => by === 2 && n >= 7,
      },
      {
        ask: "Find an `n` for which the box in the loop never runs.",
        hint: "The first question is asked with `i` = 1. When is its answer no at once?",
        done: ({ n }) => n < 1,
      },
    ],
    show: ({ n, by }) => {
      const all = visited(n, by);
      const last = 1 + all.length * by;
      const sum = add(all);
      return {
        label: `n is ${n}. i takes the values ${all.join(", ") || "none"}. At i = ${last} the answer is no. The sum ${sum} is printed.`,
        draw: [
          text(340, 14, `sum = 0, i = 1, n = ${n}`),
          all.map((i, k) => {
            const x = 20 + k * 80;
            return [
              box(x, 84, 68, 60, String(i), { tone: "action" }),
              arrow(x + 34, 148, x + 34, 184),
              box(x, 190, 68, 60, String(add(all.slice(0, k + 1)))),
            ];
          }),
          text(20, 56, all.length ? "i" : "no round at all", { at: "start" }),
          all.length ? text(20, 280, "sum", { at: "start" }) : [],
          diamond(150, 354, 260, 104, `${last} ≤ ${n}?`),
          arrow(280, 354, 372, 354),
          text(322, 328, "no"),
          slant(500, 354, 220, `print ${sum}`, { tone: "action" }),
        ],
        read: [
          ["Rounds", String(all.length)],
          ["Printed", String(sum)],
        ],
      };
    },
  },
  "lab-conditionals": {
    knobs: [
      {
        id: "t",
        name: "Temperature t",
        unit: "°C",
        from: -20,
        to: 80,
        step: 5,
        start: 60,
      },
      {
        id: "sign",
        name: "Sign between the conditions: 0 &&, 1 ||",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The battery may be charged from 0 °C to 45 °C. Find a temperature where `&&` lets it charge.",
        hint: "Both conditions have to be true. Go between the two marks.",
        done: ({ t, sign }) => sign === 0 && t >= 0 && t <= 45,
      },
      {
        ask: "Now make the mistake: let the program charge a battery that is too hot.",
        hint: "Which sign is happy with one true condition?",
        done: ({ t, sign }) => sign === 1 && t > 45,
      },
      {
        ask: "Take `&&` again, and make only the first condition fail.",
        hint: "`t >= 0` has to be false.",
        done: ({ t, sign }) => sign === 0 && t < 0,
      },
    ],
    show: ({ t, sign }) => {
      const low = t >= 0;
      const high = t <= 45;
      const both = sign ? low || high : low && high;
      const x = (value: number) => 60 + (value + 20) * 5.6;
      const word = (yes: boolean) => (yes ? "1" : "0");
      return {
        label: `t is ${t}. t at least 0 gives ${word(low)}, t at most 45 gives ${word(high)}. Joined with ${sign ? "or" : "and"} it gives ${word(both)}, so the program ${both ? "charges" : "stops"}.`,
        draw: [
          line(40, 100, 650, 100),
          [0, 45].map((mark) => [
            line(x(mark), 88, x(mark), 112),
            text(x(mark), 140, String(mark), { small: true }),
          ]),
          dot(x(t), 100, { tone: "action" }),
          text(Math.min(Math.max(x(t), 74), 610), 54, `t = ${t}`, {
            tone: "action",
          }),
          box(40, 200, 210, 60, `t >= 0: ${word(low)}`, {
            tone: low ? "action" : "soft",
          }),
          text(340, 230, sign ? "||" : "&&"),
          box(430, 200, 210, 60, `t <= 45: ${word(high)}`, {
            tone: high ? "action" : "soft",
          }),
          path("M145 260V310H535V260"),
          arrow(340, 310, 340, 342),
          text(340, 372, `${word(both)}: ${both ? "charge" : "stop"}`, {
            tone: both ? "action" : "ink",
          }),
        ],
        read: [
          ["Condition", word(both)],
          ["The program", both ? "charges" : "stops"],
        ],
      };
    },
  },
  "lab-loops": {
    knobs: [
      { id: "n", name: "Rows n", from: 1, to: 6, step: 1, start: 3 },
      {
        id: "inner",
        name: "Inner loop runs while: 0 j <= i, 1 j <= n, 2 j <= n + 1 - i",
        from: 0,
        to: 2,
        step: 1,
        start: 1,
      },
      {
        id: "shown",
        name: "It prints: 0 a star, 1 i, 2 j",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Print a triangle of stars that grows, with 4 rows.",
        hint: "Row 1 needs one star, and row 4 needs four. So the inner loop has to know `i`.",
        done: ({ n, inner, shown }) => n === 4 && inner === 0 && shown === 0,
      },
      {
        ask: "The last row should be `12345`.",
        hint: "Within a row the digit changes, so it is the counter of the inner loop.",
        done: ({ n, inner, shown }) =>
          pattern(n, inner, shown).at(-1) === "12345",
      },
      {
        ask: "Now start with `1111` and end with `4`.",
        hint: "All digits of a row are the same, and the rows get shorter.",
        done: ({ n, inner, shown }) => n === 4 && inner === 2 && shown === 1,
      },
    ],
    show: ({ n, inner, shown }) => {
      const rows = pattern(n, inner, shown);
      const places = add(rows.map((row) => row.length));
      return {
        label: `The inner loop runs while ${INNER[inner]} and prints ${["a star", "i", "j"][shown]}. The rows are ${rows.join(", ")}.`,
        draw: [
          text(340, 10, `inner loop: ${INNER[inner]}`),
          rows.map((row, r) => [
            text(130, 78 + r * 58, `i = ${r + 1}`, { at: "end", tone: "soft" }),
            [...row].map((one, c) =>
              box(166 + c * 64, 52 + r * 58, 56, 50, one, { tone: "action" }),
            ),
          ]),
        ],
        read: [
          ["Prints", SHOWN[shown]],
          ["Places", String(places)],
        ],
      };
    },
  },
  "lab-calculations": {
    knobs: [
      { id: "y", name: "Year y", from: 1890, to: 2110, step: 1, start: 2026 },
    ],
    goals: [
      {
        ask: "Find a leap year.",
        hint: "Two years after 2026, 4 divides the year.",
        done: ({ y }) => leap(y),
      },
      {
        ask: "Find a year that 4 divides, and that is still no leap year.",
        hint: "Look at the full hundreds, at both ends of the slider.",
        done: ({ y }) => divides(4, y) && !leap(y),
      },
      {
        ask: "Find a full hundred that is a leap year.",
        hint: "4 divides 20, so 400 divides ...",
        done: ({ y }) => divides(100, y) && leap(y),
      },
    ],
    show: ({ y }) => {
      const tests = [4, 100, 400].map((by) => ({ by, rest: y % by }));
      const reached = divides(4, y) ? (divides(100, y) ? 3 : 2) : 1;
      return {
        label: `The year ${y}. ${tests.map(({ by, rest }) => `Divided by ${by} the rest is ${rest}`).join(". ")}. It is ${leap(y) ? "a leap year" : "no leap year"}.`,
        draw: [
          text(340, 16, `y = ${y}`),
          tests.map(({ by, rest }, i) => {
            const at = 60 + i * 88;
            const on = i < reached;
            return [
              box(60, at, 260, 64, `y % ${by} = ${rest}`, {
                tone: !on ? "soft" : rest ? "ink" : "action",
                dashed: !on,
              }),
              text(
                350,
                at + 32,
                !on
                  ? "not needed"
                  : rest
                    ? "doesn't divide"
                    : `${by} divides it`,
                {
                  at: "start",
                  tone: !on ? "soft" : rest ? "ink" : "action",
                },
              ),
            ];
          }),
          text(340, 366, leap(y) ? "leap year" : "not a leap year", {
            tone: "action",
          }),
        ],
        read: [
          ["Year", String(y)],
          ["Leap year", leap(y) ? "yes" : "no"],
        ],
      };
    },
  },
  "lab-search": {
    knobs: [
      {
        id: "n",
        name: "Values in the array, n",
        from: 4,
        to: 7,
        step: 1,
        start: 6,
      },
      {
        id: "rounds",
        name: "Rounds of the swap loop",
        from: 0,
        to: 7,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Reverse the whole array of 6 values.",
        hint: "Each round puts two values right. How many pairs are there?",
        done: ({ n, rounds }) => n === 6 && rounds === 3,
      },
      {
        ask: "Reverse 7 values with as few rounds as possible.",
        hint: "The one in the middle has no partner. Whole numbers: what is 7 / 2?",
        done: ({ n, rounds }) => n === 7 && rounds === 3,
      },
      {
        ask: "Let the loop run at least one round, and get the old array back.",
        hint: "This is what happens with `i < n` in place of `i < n / 2`.",
        done: ({ n, rounds }) =>
          rounds > 0 &&
          swapped(n, Math.min(n, rounds)).join() === MASSES.slice(0, n).join(),
      },
    ],
    show: ({ n, rounds: wanted }) => {
      const rounds = Math.min(n, wanted);
      const before = MASSES.slice(0, n);
      const now = swapped(n, rounds);
      const goal = before.toReversed();
      const same = now.join() === before.join();
      const done = now.join() === goal.join();
      const left = 340 - n * 45;
      const i = rounds - 1;
      const a = left + (Math.min(i, n - 1 - i) + 0.5) * 90;
      const b = left + (Math.max(i, n - 1 - i) + 0.5) * 90;
      const says = done ? "reversed" : same ? "as it was" : "not reversed yet";
      return {
        label: `${n} values after ${rounds} rounds: ${now.join(", ")}. The array is ${says}.`,
        draw: [
          text(340, 10, "before", { tone: "soft" }),
          strip(left, 34, 90, before, () => ({ tone: "soft" }), {
            index: false,
          }),
          text(
            340,
            146,
            `after ${rounds} ${rounds === 1 ? "round" : "rounds"}`,
          ),
          strip(left, 172, 90, now, (k) =>
            now[k] === goal[k] ? { tone: "action" } : {},
          ),
          rounds
            ? a === b
              ? arrow(a, 330, a, 286)
              : path(
                  `M${a} 286V318H${b}V286M${a - 8} 300L${a} 286L${a + 8} 300M${b - 8} 300L${b} 286L${b + 8} 300`,
                )
            : [],
          text(340, 368, says, { tone: "action" }),
        ],
        read: [
          ["Loop", `i < ${rounds}`],
          ["Array", says],
        ],
      };
    },
  },
  "lab-strings": {
    knobs: [
      {
        id: "word",
        name: "Word: 0 RENTER, 1 ROTATOR, 2 TRUST",
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      { id: "i", name: "i", from: 0, to: 6, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "At which `i` does the test find out that `RENTER` is no palindrome?",
        hint: "Go up from 0, until the two letters differ.",
        done: ({ word, i }) => word === 0 && i === 2,
      },
      {
        ask: "In `ROTATOR`, find the letter that is compared with itself.",
        hint: "It is the one in the middle. There, `i` and `n - 1 - i` are the same.",
        done: ({ word, i }) => word === 1 && i === 3,
      },
      {
        ask: "Take `TRUST`, and choose an `i` that repeats a pair you have already seen.",
        hint: "Go past the middle. The loop stops at `n / 2`, because after that nothing new comes.",
        done: ({ word, i }) => word === 2 && (i === 3 || i === 4),
      },
    ],
    show: ({ word: which, i }) => {
      const word = WORDS[which];
      const n = word.length;
      const outside = i >= n;
      const j = n - 1 - i;
      const same = word[i] === word[j];
      const left = 340 - n * 45;
      const mid = (k: number) => left + (k + 0.5) * 90;
      const says = outside
        ? "i is outside the word"
        : i === j
          ? "the same letter"
          : i > j
            ? "a pair we had before"
            : same
              ? "the same, go on"
              : "different: stop, no palindrome";
      return {
        label: `${word} has ${n} letters. ${outside ? `i = ${i} is outside.` : `i = ${i} compares ${word[i]} with ${word[j]} at index ${j}: ${says}.`}`,
        draw: [
          text(340, 16, `n = ${n}, loop: i < ${Math.floor(n / 2)}`),
          strip(left, 150, 90, [...word], (k) =>
            !outside && (k === i || k === j) ? { tone: "action" } : {},
          ),
          outside
            ? []
            : i === j
              ? arrow(mid(i), 92, mid(i), 144)
              : path(
                  `M${mid(i)} 144V90H${mid(j)}V144M${mid(i) - 8} 130L${mid(i)} 144L${mid(i) + 8} 130M${mid(j) - 8} 130L${mid(j)} 144L${mid(j) + 8} 130`,
                ),
          text(
            340,
            300,
            outside ? `s[${i}] is no letter` : `s[${i}] and s[${j}]`,
          ),
          text(340, 356, says, { tone: "action" }),
        ],
        read: [
          ["Compares", outside ? "nothing" : `${word[i]} and ${word[j]}`],
          ["Palindrome", isPalindrome(word) ? "yes" : "no"],
        ],
      };
    },
  },
  "lab-structures": {
    knobs: [
      {
        id: "reader",
        name: 'The name is read with: 0 scanf "%s", 1 fgets, 2 scanf " %[^\\n]"',
        from: 0,
        to: 2,
        step: 1,
        start: 0,
      },
      {
        id: "getchar",
        name: "getchar() before it: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The user types 12, `step motor` and 450, each with Enter. Read the whole name with `fgets`.",
        hint: "An Enter still waits behind the 12. Who takes it away?",
        done: ({ reader, getchar }) => reader === 1 && getchar === 1,
      },
      {
        ask: "Make the name empty, although the user types it.",
        hint: "Let `fgets` meet the waiting Enter.",
        done: ({ reader, getchar }) => reader === 1 && getchar === 0,
      },
      {
        ask: "Read the whole name without `getchar()`.",
        hint: "The space in front of `%[^\\n]` skips spaces and Enters.",
        done: ({ reader, getchar }) => reader === 2 && getchar === 0,
      },
    ],
    show: ({ reader, getchar }) => {
      const { name, price } = typed(reader, getchar);
      return {
        label: `${getchar ? "getchar takes the Enter away. " : ""}The name is read with ${READERS[reader]}. The name gets ${name}. The price ${price ? "is 450" : "is not read"}.`,
        draw: [
          text(20, 14, "typed", { at: "start", tone: "soft" }),
          ["12", "\\n", "step motor", "\\n", "450", "\\n"].map((one, k) => {
            const x = [20, 90, 150, 330, 390, 480][k];
            return box(x, 40, [70, 60, 180, 60, 90, 60][k], 60, one, {
              tone: k === 1 ? "action" : "ink",
            });
          }),
          getchar
            ? [
                arrow(120, 152, 120, 108, { tone: "action" }),
                text(120, 176, "getchar", { tone: "action" }),
              ]
            : text(150, 140, "this Enter waits", { tone: "action" }),
          text(440, 176, READERS[reader]),
          text(150, 262, "p.name", { at: "end" }),
          box(176, 230, 260, 64, name, {
            tone: name.startsWith("step motor") ? "action" : "ink",
          }),
          text(150, 350, "p.price", { at: "end" }),
          box(176, 318, 260, 64, price ? "450" : "not read", {
            tone: price ? "action" : "soft",
            dashed: !price,
          }),
        ],
        read: [
          [
            "Name",
            name === "\\n" ? "only the Enter" : name.replace("\\n", " + Enter"),
          ],
          ["Price", price ? "450" : "not read"],
        ],
      };
    },
  },
  "lab-files": {
    knobs: [
      {
        id: "mode",
        name: 'Mode: 0 "r", 1 "w", 2 "a"',
        from: 0,
        to: 2,
        step: 1,
        start: 1,
      },
      {
        id: "runs",
        name: "Runs of the program",
        from: 1,
        to: 4,
        step: 1,
        start: 1,
      },
      {
        id: "exists",
        name: "log.txt is there before: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Each run writes one line. After 3 runs, the old line and all three new ones should be there.",
        hint: "Nothing may be emptied. Which letter adds at the end?",
        done: ({ mode, runs, exists }) =>
          mode === 2 && runs === 3 && exists === 1,
      },
      {
        ask: "Run it 4 times, and find only the line of the last run.",
        hint: "Every run has to empty the file first.",
        done: ({ mode, runs }) => mode === 1 && runs === 4,
      },
      {
        ask: "Make `fopen` give back `NULL`.",
        hint: "One mode never makes a new file.",
        done: ({ mode, exists }) => mode === 0 && exists === 0,
      },
    ],
    show: ({ mode, runs, exists }) => {
      const file = log(mode, runs, exists);
      const fails = mode === 0 && !exists;
      const count = file?.length ?? 0;
      return {
        label: `Mode ${MODES[mode]}, ${runs} runs, the file ${exists ? "was" : "was not"} there before. ${file ? `Now it holds: ${file.join(", ")}.` : "There is no file, and fopen gives NULL."}`,
        draw: [
          text(20, 14, `fopen("log.txt", "${MODES[mode]}")`, { at: "start" }),
          text(120, 74, "before", { tone: "soft" }),
          exists
            ? page(40, 104, 160, 250, ["old"], { tone: "soft" })
            : text(120, 224, "no file", { tone: "soft" }),
          arrow(236, 224, 390, 224),
          text(313, 190, `${runs} ${runs === 1 ? "run" : "runs"}`),
          text(530, 74, "after"),
          file
            ? page(440, 104, 180, 250, file, {}, (one) =>
                one === "old" ? { tone: "soft" } : { tone: "action" },
              )
            : text(530, 224, "still no file"),
          fails ? text(340, 396, "fopen gives NULL", { tone: "action" }) : [],
          mode === 0 && exists
            ? text(340, 396, "nothing is written", { tone: "action" })
            : [],
        ],
        read: [
          ["Lines", String(count)],
          ["fopen", fails ? "NULL" : "works"],
        ],
      };
    },
  },
};
