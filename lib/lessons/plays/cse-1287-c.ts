import {
  bytes,
  program,
  sizeOf,
} from "@/data/lessons/cse-1287/parts-cse1287-c";
import { arrow, box, dot, line, path, text, type Draw } from "../draw";
import type { Play } from "../types";

const hot = { tone: "action" as const };
const soft = { tone: "soft" as const };

/** Where the body of the loop runs, and where i stands when it is over. */
function rounds(start: number, step: number, late: number) {
  const seen: number[] = [];
  let i = start;
  if (late)
    do {
      seen.push(i);
      i += step;
    } while (i < 10);
  else
    while (i < 10) {
      seen.push(i);
      i += step;
    }
  return { seen, end: i };
}

/** What a switch prints: from its case down to the first break. */
function printed(n: number, first: number, second: number) {
  if (n > 2) return "C";
  if (n === 2) return second ? "B" : "BC";
  return first ? "A" : second ? "AB" : "ABC";
}

const inner = ["", "j <= n", "j <= i", "j <= 2*i - 1"];

const list = [4, 9, 13, 21, 28, 35, 42, 57, 66];
/** The part of the list that is open at each look for x. */
function search(x: number) {
  const seen: [low: number, high: number, mid: number][] = [];
  let low = 0;
  let high = list.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    seen.push([low, high, mid]);
    if (list[mid] === x) return { seen, found: mid };
    if (list[mid] < x) low = mid + 1;
    else high = mid - 1;
  }
  return { seen, found: -1 };
}

const values = [10, 20, 30, 40, 50];
const forms = ["p + i", "*(p + i)", "*p + i"];
const pointed = (form: number, i: number) =>
  form === 0 ? 1000 + 4 * i : form === 1 ? values[i] : values[0] + i;

const orders = ["cdi", "cid", "dci", "dic", "icd", "idc"];
const types: Record<string, string> = { c: "char", d: "double", i: "int" };
const wide: Record<string, number> = { c: 1, d: 8, i: 4 };
/** One letter for each byte, and a dot for one that nobody uses. */
function layout(order: string) {
  let all = "";
  for (const one of order) {
    while (all.length % wide[one]) all += ".";
    all += one.repeat(wide[one]);
  }
  while (all.length % 8) all += ".";
  return all;
}

/** What each step of swap does to the two variables that it works on. */
const swaps: [now: string, x: number, y: number, t: string][] = [
  ["before the call", 5, 8, ""],
  ["the call begins", 5, 8, ""],
  ["the first is kept in t", 5, 8, "5"],
  ["the second goes into the first", 8, 8, "5"],
  ["t goes into the second", 8, 5, "5"],
  ["the call is over", 8, 5, ""],
];

const factorial = (n: number): number => (n < 2 ? 1 : n * factorial(n - 1));

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "c-decisions": {
    knobs: [
      { id: "n", name: "n", from: 1, to: 4, step: 1, start: 2 },
      {
        id: "first",
        name: "break after case 1: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
      {
        id: "second",
        name: "break after case 2: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Make it print only `A`.",
        hint: "It has to jump to `case 1`, and something has to stop it there.",
        done: ({ n, first }) => n === 1 && first === 1,
      },
      {
        ask: "Now make it print `AB` and nothing more.",
        hint: "It may fall out of `case 1`, but not out of `case 2`.",
        done: ({ n, first, second }) => n === 1 && !first && second === 1,
      },
      {
        ask: "Find a value of `n` where both `break`s make no difference.",
        hint: "Which values have no `case` of their own?",
        done: ({ n }) => n > 2,
      },
    ],
    show: ({ n, first, second }) => {
      const out = printed(n, first, second);
      const from = n > 2 ? 4 : n === 2 ? 2 : 0;
      const lines = [
        'case 1: printf("A");',
        first ? "    break;" : "",
        'case 2: printf("B");',
        second ? "    break;" : "",
        'default: printf("C");',
      ];
      const to = out.endsWith("A") ? 1 : out.endsWith("B") ? 3 : 4;
      const y = (i: number) => 96 + i * 56;
      return {
        label: `A switch on n, which is ${n}. ${first ? "Case 1 has a break. " : ""}${second ? "Case 2 has a break. " : ""}It prints ${out}.`,
        draw: [
          text(150, 34, `switch (${n}) {`, { at: "start" }),
          lines.map((one, i) =>
            one
              ? text(
                  150 + (one.length - one.trim().length) * 9,
                  y(i),
                  one.trim(),
                  {
                    at: "start",
                    tone: i >= from && i <= to ? "action" : "ink",
                  },
                )
              : [],
          ),
          text(150, 376, "}", { at: "start" }),
          path(`M138 34H60V${y(from)}H134m-14 -7l14 7l-14 7`, hot),
          to > from ? arrow(490, y(from), 490, y(to), hot) : [],
          text(590, 180, "prints", soft),
          text(590, 226, out, hot),
        ],
        read: [
          ["Jumps to", n > 2 ? "default" : `case ${n}`],
          ["Prints", out],
        ],
      };
    },
  },
  "c-loops": {
    knobs: [
      { id: "start", name: "i starts at", from: 0, to: 12, step: 1, start: 0 },
      {
        id: "step",
        name: "Added each time",
        from: 1,
        to: 5,
        step: 1,
        start: 1,
      },
      {
        id: "late",
        name: "Loop: 0 while, 1 do while",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The question is always `i < 10`. With `while`, let the body run exactly 4 times.",
        hint: "Count the dots. A larger step or a later start makes fewer of them.",
        done: ({ start, step, late }) =>
          !late && rounds(start, step, late).seen.length === 4,
      },
      {
        ask: "Still with `while`, let the body not run at all.",
        hint: "The question has to be false at the very first time.",
        done: ({ start, late }) => !late && start >= 10,
      },
      {
        ask: "Start `i` at 10 or more once again, and let the body run all the same.",
        hint: "One of the two loops asks only after the body.",
        done: ({ start, late }) => start >= 10 && late === 1,
      },
    ],
    show: ({ start, step, late }) => {
      const { seen, end } = rounds(start, step, late);
      const x = (i: number) => 24 + i * 37;
      const all = [...seen, end];
      return {
        label: `A line of numbers. The body runs for i = ${seen.join(", ") || "no value"}. Then i is ${end}, and the question i < 10 is false.`,
        draw: [
          text(20, 30, late ? "do i = i + step;" : "while (i < 10)", {
            at: "start",
          }),
          text(20, 74, late ? "while (i < 10);" : "    i = i + step;", {
            at: "start",
          }),
          line(x(0), 270, x(17) + 10, 270),
          Array.from({ length: 18 }, (_, i) => line(x(i), 262, x(i), 278)),
          [0, 5, 10, 15].map((i) =>
            text(x(i), 308, String(i), { small: true }),
          ),
          line(x(10), 150, x(10), 256, { dashed: true }),
          text(x(10), 128, "i < 10 is false from here", { small: true }),
          seen.map((i, k) => [
            dot(x(i), 270, hot),
            path(
              `M${x(i)} 256C${x(i) + 6} 200 ${x(all[k + 1]) - 6} 200 ${x(all[k + 1])} 254`,
              hot,
            ),
          ]),
          path(`M${x(end) - 9} 270a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z`),
          text(
            340,
            372,
            seen.length === 1 ? "1 round" : `${seen.length} rounds`,
            hot,
          ),
        ],
        read: [
          ["Body runs", seen.length === 1 ? "once" : `${seen.length} times`],
          ["i afterwards", String(end)],
        ],
      };
    },
  },
  "c-nested-loops": {
    knobs: [
      { id: "n", name: "Rows n", from: 2, to: 5, step: 1, start: 3 },
      {
        id: "stars",
        name: "Stars: 1 up to n, 2 up to i, 3 up to 2i - 1",
        from: 1,
        to: 3,
        step: 1,
        start: 1,
      },
      {
        id: "spaces",
        name: "Spaces first: 0 none, 1 n - i of them",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "It is a square now. Make a triangle with 4 rows, straight on its left side.",
        hint: "Row 1 needs one star and row 4 needs four, so the inner loop depends on `i`.",
        done: ({ n, stars, spaces }) => n === 4 && stars === 2 && !spaces,
      },
      {
        ask: "Push the same triangle to the right side.",
        hint: "The last row needs no space, the first one the most.",
        done: ({ n, stars, spaces }) => n === 4 && stars === 2 && spaces === 1,
      },
      {
        ask: "Now a pyramid with 5 rows.",
        hint: "Its rows have 1, 3, 5, 7 and 9 stars, and it needs the spaces.",
        done: ({ n, stars, spaces }) => n === 5 && stars === 3 && spaces === 1,
      },
    ],
    show: ({ n, stars, spaces }) => {
      const rows = Array.from({ length: n }, (_, k) => ({
        gap: spaces ? n - k - 1 : 0,
        count: stars === 1 ? n : stars === 2 ? k + 1 : 2 * k + 1,
      }));
      const total = rows.reduce((sum, { count }) => sum + count, 0);
      return {
        label: `A pattern of ${n} rows. The rows have ${rows.map(({ count }) => count).join(", ")} stars${spaces ? ", with spaces in front" : ""}.`,
        draw: [
          rows.map(({ gap, count }, k) => [
            text(70, 30 + k * 58, `i = ${k + 1}`, soft),
            Array.from({ length: gap }, (_, j) =>
              box(140 + j * 52, 4 + k * 58, 52, 52, [], {
                tone: "soft",
                dashed: true,
              }),
            ),
            Array.from({ length: count }, (_, j) =>
              box(140 + (gap + j) * 52, 4 + k * 58, 52, 52, "*", hot),
            ),
          ]),
          text(340, 332, `for (j = 1; ${inner[stars]}; j++)`),
          text(
            340,
            384,
            spaces ? "first n - i spaces" : "no spaces first",
            soft,
          ),
        ],
        read: [
          ["Stars in the last row", String(rows[n - 1].count)],
          ["Stars in all", String(total)],
        ],
      };
    },
  },
  "c-loop-problems": {
    knobs: [
      { id: "n", name: "Dots n", from: 4, to: 36, step: 1, start: 12 },
      { id: "i", name: "In one row i", from: 2, to: 12, step: 1, start: 5 },
    ],
    goals: [
      {
        ask: "Lay 21 dots in at least two full rows, with no dot left over.",
        hint: "Set n to 21, and try i until the rest is 0.",
        done: ({ n, i }) => n === 21 && n % i === 0 && i < n,
      },
      {
        ask: "Make a full square with more than 20 dots. There, both divisors of the pair are the same.",
        hint: "As many rows as dots in a row: 5 times 5 or 6 times 6.",
        done: ({ n, i }) => n > 20 && i * i === n,
      },
      {
        ask: "Take 29 dots and try i from 2 up. Stop at the first i where i times i is above 29. No row was full, so it is a prime.",
        hint: "5 times 5 is 25, and that is still below 29.",
        done: ({ n, i }) => n === 29 && i === 6,
      },
    ],
    show: ({ n, i }) => {
      const rows = Math.ceil(n / i);
      const rest = n % i;
      const gap = Math.min(42, 300 / rows);
      const left = 340 - ((i - 1) * 42) / 2;
      return {
        label: `${n} dots in rows of ${i}. ${rest ? `The last row has only ${rest}` : `All ${rows} rows are full`}.`,
        draw: [
          Array.from({ length: n }, (_, k) =>
            dot(left + (k % i) * 42, 20 + Math.floor(k / i) * gap, {
              tone: rest && k >= n - rest ? "action" : "ink",
            }),
          ),
          text(
            340,
            366,
            rest
              ? `${n} % ${i} = ${rest}, so ${i} is no divisor`
              : `${n} = ${rows} × ${i}`,
            rest ? {} : hot,
          ),
        ],
        read: [
          ["Rest", String(rest)],
          ["i × i", `${i * i}, ${i * i <= n ? "not above" : "above"} n`],
        ],
      };
    },
  },
  "c-functions": {
    knobs: [
      {
        id: "way",
        name: "Passed: 0 values, 1 addresses",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
      { id: "step", name: "Step of swap", from: 0, to: 5, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Pass the values, and go to the step where `x` and `y` have changed places. Look at `a` and `b`.",
        hint: "Leave the first slider at 0, and go to the step before the call is over.",
        done: ({ way, step }) => !way && step === 4,
      },
      {
        ask: "Now let `a` be 8 and `b` be 5 when the call is over.",
        hint: "`swap` must know where `a` and `b` lie.",
        done: ({ way, step }) => way === 1 && step === 5,
      },
      {
        ask: "Go back to the moment when `a` and `b` are both 8. What saves the 5?",
        hint: "Addresses again. The second value has just been written over the first one, and `t` still has the old one.",
        done: ({ way, step }) => way === 1 && step === 3,
      },
    ],
    show: ({ way, step }) => {
      const [now, x, y, t] = swaps[step];
      const [a, b] = way ? [x, y] : [5, 8];
      const alive = step > 0 && step < 5;
      const changed = way && step > 2 ? hot : {};
      return {
        label: `In main, a is ${a} and b is ${b}. ${alive ? (way ? "In swap, p points to a and q points to b." : `In swap, the copies are x = ${x} and y = ${y}.`) : "swap has no memory now."} ${now}.`,
        draw: [
          text(66, 78, "main"),
          path("M130 4h540v130h-540z"),
          text(235, 28, "a"),
          box(180, 52, 110, 60, String(a), changed),
          text(415, 28, "b"),
          box(360, 52, 110, 60, String(b), step > 3 ? changed : {}),
          alive
            ? [
                text(66, 310, "swap"),
                path("M130 244h540v136h-540z"),
                text(235, 354, way ? "p" : "x"),
                box(
                  180,
                  268,
                  110,
                  60,
                  way ? "1000" : String(x),
                  !way && step > 2 ? hot : {},
                ),
                text(415, 354, way ? "q" : "y"),
                box(
                  360,
                  268,
                  110,
                  60,
                  way ? "1004" : String(y),
                  !way && step > 3 ? hot : {},
                ),
                text(595, 354, "t"),
                box(540, 268, 110, 60, t || "?"),
                way
                  ? [
                      arrow(235, 266, 235, 118, hot),
                      arrow(415, 266, 415, 118, hot),
                    ]
                  : step === 1
                    ? [arrow(235, 114, 235, 262), arrow(415, 114, 415, 262)]
                    : [],
              ]
            : text(400, 300, "no memory for swap", soft),
        ],
        read: [
          ["Now", now],
          ["a, b", `${a}, ${b}`],
        ],
      };
    },
  },
  "c-recursion": {
    knobs: [
      {
        id: "n",
        name: "main calls fact of",
        from: 1,
        to: 5,
        step: 1,
        start: 3,
      },
      { id: "step", name: "Step", from: 0, to: 10, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Call `fact(4)`, and stop when the stack is as high as it gets.",
        hint: "The base case is the last call that comes. Then nothing more is put on top.",
        done: ({ n, step }) => n === 4 && step === 4,
      },
      {
        ask: "Go on, until `fact(3)` has given its 6 to `fact(4)`, and `fact(4)` can multiply.",
        hint: "Three calls have to finish: 1, 2 and 3.",
        done: ({ n, step }) => n === 4 && step === 7,
      },
      {
        ask: "Let `main` get the value 120, with all calls finished.",
        hint: "120 is 5 factorial. Five calls come and five calls go.",
        done: ({ n, step }) => n === 5 && step === 10,
      },
    ],
    show: ({ n, step }) => {
      const at = Math.min(step, 2 * n);
      const back = Math.max(0, at - n);
      const open = at <= n ? at : n - back;
      const last = back ? factorial(back) : 0;
      const news =
        at === 0
          ? "nothing is called yet"
          : !back
            ? at === n
              ? "fact(1) is the base case"
              : `fact(${n - at + 1}) waits`
            : `fact(${back}) returned ${last}`;
      return {
        label: `The stack has main and ${open} calls of fact. ${news}.`,
        draw: [
          path("M40 6V404H290V6", soft),
          box(50, 340, 230, 56, "main"),
          Array.from({ length: open }, (_, k) => {
            const own = n - k;
            const top = k === open - 1;
            const words =
              own === 1
                ? "returns 1"
                : top && back
                  ? `${own} * ${last} = ${own * last}`
                  : `${own} * fact(${own - 1})`;
            return [
              box(50, 278 - k * 62, 230, 56, `fact(${own})`, top ? hot : {}),
              text(330, 306 - k * 62, words, {
                at: "start",
                ...(top ? hot : {}),
              }),
            ];
          }),
          at === 2 * n
            ? text(330, 368, `gets ${last}`, { at: "start", ...hot })
            : [],
        ],
        read: [
          ["Now", news],
          ["Calls on the stack", String(open)],
        ],
      };
    },
  },
  "c-arrays": {
    knobs: [
      { id: "x", name: "Search for", from: 1, to: 70, step: 1, start: 35 },
      { id: "look", name: "Look number", from: 1, to: 5, step: 1, start: 1 },
    ],
    goals: [
      {
        ask: "Search for the value that is found at the first look.",
        hint: "The first look goes to the middle of the nine values.",
        done: ({ x, look }) => x === 28 && look === 1,
      },
      {
        ask: "Find a value that needs four looks, and go to the fourth.",
        hint: "It is not in the middle of any half. Try the last value, 66.",
        done: ({ x, look }) => {
          const { seen, found } = search(x);
          return found >= 0 && seen.length === 4 && look === 4;
        },
      },
      {
        ask: "Search for a number that isn't in the array, and go on until nothing is left.",
        hint: "Take 30, for example. When `low` is above `high`, the search is over.",
        done: ({ x, look }) => {
          const { seen, found } = search(x);
          return found < 0 && look > seen.length;
        },
      },
    ],
    show: ({ x, look }) => {
      const { seen, found } = search(x);
      const over = look > seen.length;
      const [low, high, mid] = seen[Math.min(look, seen.length) - 1];
      const hit = found >= 0 && look >= seen.length;
      const gone = over && !hit;
      const value = list[mid];
      const news = hit
        ? `found at index ${found}`
        : gone
          ? `${x} is not there`
          : value < x
            ? `${value} is too small, go right`
            : `${value} is too large, go left`;
      const cx = (i: number) => 60 + i * 70;
      return {
        label: `A sorted array with ${list.join(", ")}. The search is for ${x}. ${gone ? "Nothing is left." : `Open are the indexes ${low} to ${high}, and the middle is ${mid}.`} ${news}.`,
        draw: [
          list.map((one, i) =>
            box(25 + i * 70, 150, 70, 62, String(one), {
              tone:
                !gone && i === mid
                  ? "action"
                  : gone || i < low || i > high
                    ? "soft"
                    : "ink",
              dashed: gone || i < low || i > high,
            }),
          ),
          gone
            ? []
            : [
                text(cx(mid), 60, "mid", hot),
                arrow(cx(mid), 84, cx(mid), 144, hot),
                arrow(cx(low), 256, cx(low), 218),
                low === high
                  ? text(cx(low), 280, "low")
                  : [
                      text(cx(low), 280, "low"),
                      arrow(cx(high), 306, cx(high), 218),
                    ],
                text(cx(high), low === high ? 314 : 330, "high"),
              ],
          text(340, 388, news, hit ? hot : {}),
        ],
        read: [
          ["Look", String(Math.min(look, seen.length))],
          ["Result", news],
        ],
      };
    },
  },
  "c-strings-matrices": {
    knobs: [
      { id: "columns", name: "Columns", from: 2, to: 4, step: 1, start: 3 },
      { id: "i", name: "Row index i", from: 0, to: 2, step: 1, start: 0 },
      { id: "j", name: "Column index j", from: 0, to: 3, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "With 3 columns, find the value that lies at the address 1020.",
        hint: "1020 is 20 bytes from the start, so 5 values lie before it.",
        done: ({ columns, i, j }) => columns === 3 && i === 1 && j === 2,
      },
      {
        ask: "Look at `a[2][1]`. Change the number of columns, so that it lies at 1036.",
        hint: "9 values have to lie before it: two full rows and one more.",
        done: ({ columns, i, j }) => columns === 4 && i === 2 && j === 1,
      },
      {
        ask: "With 2 columns, go to the last value of the matrix.",
        hint: "Three rows, so the last row has the index 2. The last column has the index 1.",
        done: ({ columns, i, j }) => columns === 2 && i === 2 && j >= 1,
      },
    ],
    show: ({ columns, i, j }) => {
      // There is no column 3 when the matrix has only 3 of them.
      const c = Math.min(j, columns - 1);
      const at = i * columns + c;
      const tone = (k: number) => (k === at ? hot : k < at ? {} : soft);
      return {
        label: `A matrix with 3 rows and ${columns} columns. a[${i}][${c}] is value number ${at} in memory, at the address ${1000 + 4 * at}.`,
        draw: [
          [0, 1, 2].map((row) => [
            text(60, 62 + row * 56, String(row), { small: true }),
            Array.from({ length: columns }, (_, column) =>
              box(
                90 + column * 76,
                34 + row * 56,
                76,
                56,
                String(row * columns + column),
                tone(row * columns + column),
              ),
            ),
          ]),
          Array.from({ length: columns }, (_, column) =>
            text(128 + column * 76, 10, String(column), { small: true }),
          ),
          text(540, 62, `a[${i}][${c}]`, hot),
          text(540, 118, `${i} × ${columns} + ${c} = ${at}`),
          Array.from({ length: 3 * columns }, (_, k) =>
            box(16 + k * 54, 270, 54, 56, String(k), tone(k)),
          ),
          text(
            Math.min(620, Math.max(60, 43 + at * 54)),
            364,
            String(1000 + 4 * at),
            hot,
          ),
        ],
        read: [
          ["Values before it", String(at)],
          ["Address", String(1000 + 4 * at)],
        ],
      };
    },
  },
  "c-pointers": {
    knobs: [
      {
        id: "form",
        name: "0: p + i,  1: *(p + i),  2: *p + i",
        from: 0,
        to: 2,
        step: 1,
        start: 1,
      },
      { id: "i", name: "i", from: 0, to: 4, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Get the value 40 out of the array.",
        hint: "Go three values on, and then take what is there.",
        done: ({ form, i }) => form === 1 && i === 3,
      },
      {
        ask: "Now get 13, with the same `i`.",
        hint: "Take the first value, and add 3 to it.",
        done: ({ form, i }) => form === 2 && i === 3,
      },
      {
        ask: "And now the address 1012.",
        hint: "Without a star, you only have the address, not the value.",
        done: ({ form, i }) => form === 0 && i === 3,
      },
    ],
    show: ({ form, i }) => {
      const at = form === 2 ? 0 : i;
      const result = pointed(form, i);
      const cx = (k: number) => 140 + k * 100;
      return {
        label: `The array 10, 20, 30, 40, 50 at the addresses 1000 to 1016. ${forms[form]} with i = ${i} gives ${result}.`,
        draw: [
          values.map((one, k) => [
            text(cx(k), 90, String(1000 + 4 * k), {
              small: true,
              tone: k === at && form === 0 ? "action" : "soft",
            }),
            box(
              90 + k * 100,
              116,
              100,
              64,
              String(one),
              k === at && form > 0 ? hot : {},
            ),
          ]),
          arrow(cx(at), 250, cx(at), 188, hot),
          text(cx(at), 276, at ? `p + ${at}` : "p", hot),
          text(
            340,
            360,
            `${forms[form].replace("i", String(i))} = ${form === 2 ? `10 + ${i} = ` : ""}${result}`,
          ),
        ],
        read: [
          ["You write", forms[form].replace("i", String(i))],
          ["You get", String(result)],
        ],
      };
    },
  },
  "c-structures": {
    knobs: [
      {
        id: "order",
        name: "Order of the members",
        from: 1,
        to: 6,
        step: 1,
        start: 1,
      },
      {
        id: "union",
        name: "0 struct, 1 union",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The structure takes 24 bytes. Find an order that takes only 16.",
        hint: "The `char` and the `int` have to be neighbours. Then both fit into one row of 8 bytes.",
        done: ({ order, union }) =>
          !union && layout(orders[order - 1]).length === 16,
      },
      {
        ask: "Now make a union of the same members. How large is it?",
        hint: "All of them share one place, as large as the `double`.",
        done: ({ union }) => union === 1,
      },
      {
        ask: "Back to the structure. Find the other order that wastes 11 bytes.",
        hint: "The `double` stands in the middle, as at the start, but the other two have changed places.",
        done: ({ order, union }) => !union && orders[order - 1] === "idc",
      },
    ],
    show: ({ order, union }) => {
      const members = orders[order - 1];
      const all = layout(members);
      const size = union ? 8 : sizeOf([...members].map((one) => types[one]));
      const rows = union
        ? [...members].map((one): Draw => [
            bytes(270, 62 + members.indexOf(one) * 80, one.repeat(wide[one])),
          ])
        : bytes(270, 62, all);
      return {
        label: union
          ? "A union of a char, a double and an int. All three start at the same byte, and it takes 8 bytes."
          : `A structure with the members ${[...members].map((one) => types[one]).join(", ")}. It takes ${size} bytes, and ${size - 13} of them are not used.`,
        draw: [
          program(
            16,
            30,
            [
              union ? "union {" : "struct {",
              ...[...members].map((one) => `  ${types[one]} ${one};`),
              "};",
            ],
            56,
          ),
          text(454, 26, union ? "the same 8 bytes" : "8 bytes in a row", {
            tone: "soft",
          }),
          rows,
          text(454, 340, `${size} bytes`, hot),
          text(
            454,
            386,
            union ? "one member at a time" : `${size - 13} not used`,
            soft,
          ),
        ],
        read: [
          ["Size", `${size} bytes`],
          ["Not used", union ? "0 bytes" : `${size - 13} bytes`],
        ],
      };
    },
  },
};
