import { bits, tidy } from "@/data/lessons/cse-1287/parts-cse-a";
import { extreme, grid, places } from "@/data/lessons/cse-1287/parts-cse1287-b";
import { arrow, box, dot, graph, path, placeIn, text } from "../draw";
import type { Knob, Play } from "../types";

const knob = (
  id: string,
  name: string,
  from: number,
  to: number,
  start: number,
  more: Partial<Knob> = {},
): Knob => ({ id, name, from, to, step: 1, start, ...more });

/** The divisions of Euclid's algorithm, and what it prints. */
function euclid(a: number, b: number) {
  const rounds: string[] = [];
  while (b) {
    rounds.push(`${a} % ${b} = ${a % b}`);
    [a, b] = [b, a % b];
  }
  return { rounds, gcd: a };
}

/** What the bits mean in the processor of a laptop, in their order. */
const operations = ["add", "or", "adc", "sbb", "and", "sub", "xor", "cmp"];
const registers = ["eax", "ecx", "edx", "ebx", "esp", "ebp", "esi", "edi"];

/** How a cell can be written in a formula: free, or fixed in part. */
const written = (column: string, row: number, way: number) =>
  `${way & 1 ? "$" : ""}${column}${way & 2 ? "$" : ""}${row}`;
/** A table of 2, 3, 4 times 5, 6, 7, with one formula in B2 copied to all. */
function times(first: number, second: number) {
  const cells: number[][] = [
    [0, 5, 6, 7],
    [2, 0, 0, 0],
    [3, 0, 0, 0],
    [4, 0, 0, 0],
  ];
  /** What a part of the formula in B2 points at, after the copy. */
  const part = (
    way: number,
    row: number,
    column: number,
    r: number,
    c: number,
  ) => cells[way & 2 ? row : row + r - 1][way & 1 ? column : column + c - 1];
  for (let r = 1; r < 4; r++)
    for (let c = 1; c < 4; c++)
      cells[r][c] = part(first, 1, 0, r, c) * part(second, 0, 1, r, c);
  return cells;
}
const right = (cells: number[][], r: number, c: number) =>
  cells[r][c] === cells[r][0] * cells[0][c];
const LETTERS = "ABCD";

/** What one byte keeps of a whole number, read in both ways. */
const byte = (value: number) => {
  const unsigned = ((value % 256) + 256) % 256;
  return { unsigned, signed: unsigned > 127 ? unsigned - 256 : unsigned };
};

/** What printf makes of 27.4568 with a width and a number of digits. */
function printed(width: number, digits: number, left: number) {
  const number = (27.4568).toFixed(digits);
  return {
    number,
    format: `%${left ? "-" : ""}${width || ""}.${digits}f`,
    field: left ? number.padEnd(width) : number.padStart(width),
  };
}

const shifted = (x: number, by: number) => (by < 0 ? x >> -by : x << by);

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "algorithm-flowchart": {
    knobs: [
      knob("x", "x", 1, 9, 7),
      knob("y", "y", 1, 9, 3),
      knob("z", "z", 1, 9, 5),
    ],
    goals: [
      {
        ask: "The teal way is the one that is taken. Make both questions answer yes.",
        hint: "Each number has to beat the best one so far. So `x` is the smallest, and `z` the largest.",
        done: ({ x, y, z }) => y > x && z > y,
      },
      {
        ask: "Skip the box `max = y`, but use the box `max = z`.",
        hint: "`y` must not be larger than `x`. Then `z` is compared with `x`, and has to be larger.",
        done: ({ x, y, z }) => y <= x && z > x,
      },
      {
        ask: "Make `y` just as large as `x`, and let `x` stay in `max` until the end.",
        hint: "Equal is not larger, so the first answer is no. Then keep `z` at `x` or below.",
        done: ({ x, y, z }) => y === x && z <= x,
      },
    ],
    show: ({ x, y, z }) => {
      const one = y > x;
      const best = Math.max(x, y);
      const two = z > best;
      const taken = [
        "in",
        "first",
        "ask1",
        one ? "yes1" : "no1",
        "ask2",
        two ? "yes2" : "no2",
        "out",
      ];
      // Both ways end in the arrow that goes down.
      const merged = [one && "no1", two && "no2"];
      return {
        label: `The flowchart for the largest of three numbers, with x = ${x}, y = ${y} and z = ${z}. The first answer is ${one ? "yes" : "no"}, the second is ${two ? "yes" : "no"}. It prints ${Math.max(best, z)}.`,
        draw: extreme("max", ">", (part) => ({
          tone: taken.includes(part)
            ? "action"
            : merged.includes(part)
              ? "ink"
              : "soft",
        })),
        read: [
          ["y > max?", `${y} > ${x}, ${one ? "yes" : "no"}`],
          ["z > max?", `${z} > ${best}, ${two ? "yes" : "no"}`],
          ["Prints", String(Math.max(best, z))],
        ],
      };
    },
  },
  "flowchart-loops": {
    knobs: [
      knob("a", "First rod, a", 10, 40, 28, { unit: "cm" }),
      knob("b", "Second rod, b", 10, 40, 18, { unit: "cm" }),
    ],
    goals: [
      {
        ask: "Choose two rods of different length, so that one division is enough.",
        hint: "The first remainder has to be zero. So `b` fits into `a` without a rest, such as twice or three times.",
        done: ({ a, b }) => a !== b && a % b === 0,
      },
      {
        ask: "Find two rods that have only pieces of 1 cm in common.",
        hint: "Two different prime numbers always do that, and so do two neighbours such as 20 and 21.",
        done: ({ a, b }) => euclid(a, b).gcd === 1,
      },
      {
        ask: "Now let the first rod be the shorter one, with pieces of 5 cm or more. What does the first division do?",
        hint: "Take two multiples of 5 or of a larger number, and give the smaller one to `a`.",
        done: ({ a, b }) => a < b && euclid(a, b).gcd >= 5,
      },
    ],
    show: ({ a, b }) => {
      const { rounds, gcd } = euclid(a, b);
      const rod = (y: number, long: number) => [
        path(`M40 ${y}h${long * 15}v44h${-long * 15}z`),
        path(
          Array.from(
            { length: long / gcd - 1 },
            (_, i) => `M${40 + (i + 1) * gcd * 15} ${y}v44`,
          ).join("") || `M40 ${y}v44`,
          { tone: "action" },
        ),
      ];
      return {
        label: `Two rods of ${a} and ${b} centimetres, cut into pieces of ${gcd} centimetres. The divisions are ${rounds.join(", ")}.`,
        draw: [
          rod(20, a),
          rod(94, b),
          text(40, 170, `pieces of ${gcd} cm`, { at: "start", tone: "action" }),
          rounds.map((one, i) =>
            text(i < 4 ? 40 : 370, 222 + (i % 4) * 46, one, {
              at: "start",
              tone: i === rounds.length - 1 ? "action" : "ink",
            }),
          ),
        ],
        read: [
          ["Divisions", String(rounds.length)],
          ["Printed", `${gcd}`],
        ],
      };
    },
  },
  "language-levels": {
    knobs: [
      knob("op", "Bits for the operation", 0, 7, 0),
      knob("reg", "Bits for the register", 0, 7, 0),
      knob("value", "Last byte", 0, 15, 3),
    ],
    goals: [
      {
        ask: "You are the assembler now. Set the bits for `sub ecx, 5`.",
        hint: "`sub` has the pattern 101, and `ecx` has 001. The last byte is the number itself.",
        done: ({ op, reg, value }) => op === 5 && reg === 1 && value === 5,
      },
      {
        ask: "Now make `and edx, 12`.",
        hint: "Move only the operation until you read `and`. Then look for `edx`, just behind `ecx`.",
        done: ({ op, reg, value }) => op === 4 && reg === 2 && value === 12,
      },
      {
        ask: "Compare the register `edi` with zero.",
        hint: "The word for compare is `cmp`. Its pattern is the last one, and so is the one of `edi`.",
        done: ({ op, reg, value }) => op === 7 && reg === 7 && value === 0,
      },
    ],
    show: ({ op, reg, value }) => {
      const bits = (one: number, count: number) =>
        one.toString(2).padStart(count, "0");
      const line = `${operations[op]} ${registers[reg]}, ${value}`;
      const hex = [0x83, 0xc0 + op * 8 + reg, value]
        .map((byte) => byte.toString(16).toUpperCase().padStart(2, "0"))
        .join(" ");
      return {
        label: `Three bytes of machine code: 10000011, 11${bits(op, 3)}${bits(reg, 3)} and ${bits(value, 8)}. In assembly this is ${line}.`,
        draw: [
          box(10, 60, 200, 70, "10000011", { tone: "soft" }),
          box(230, 60, 60, 70, "11", { tone: "soft" }),
          box(290, 60, 70, 70, bits(op, 3)),
          box(360, 60, 70, 70, bits(reg, 3)),
          box(450, 60, 200, 70, bits(value, 8)),
          arrow(325, 136, 250, 236, { tone: "action" }),
          arrow(395, 136, 358, 236, { tone: "action" }),
          arrow(550, 136, 446, 236, { tone: "action" }),
          box(180, 244, 320, 84, [], { tone: "action" }),
          text(243, 286, operations[op], { tone: "action" }),
          text(358, 286, `${registers[reg]},`, { tone: "action" }),
          text(440, 286, String(value), { tone: "action" }),
        ],
        read: [
          ["Assembly", line],
          ["Bytes", hex],
        ],
      };
    },
  },
  "compiler-interpreter": {
    knobs: [
      knob("compile", "Time to compile", 1, 40, 9, { unit: "s" }),
      knob("slower", "Interpreter is slower by", 2, 6, 4, { unit: "times" }),
    ],
    goals: [
      {
        ask: "A run of the compiled program takes 1 s. Let the compiler be behind after one run, and ahead after two.",
        hint: "Compiled, two runs take the time to compile and 2 s more. Make the first time short.",
        done: ({ compile, slower }) =>
          compile + 1 > slower && compile + 2 < 2 * slower,
      },
      {
        ask: "Now both take just as long after exactly 4 runs.",
        hint: "In each run the compiler wins back the difference of the two run times. After 4 runs that has to be the time to compile.",
        done: ({ compile, slower }) => compile === 4 * (slower - 1),
      },
      {
        ask: "You run a small program only 10 times. Find a case where the interpreter is still ahead at the end.",
        hint: "Take a program that is slow to compile, and an interpreter that is not much slower.",
        done: ({ compile, slower }) => 10 * slower < compile + 10,
      },
    ],
    show: ({ compile, slower }) => {
      const compiled = (runs: number) => compile + runs;
      const read = (runs: number) => slower * runs;
      const meet = compile / (slower - 1);
      const all = {
        x: [0, 10] as [number, number],
        y: [0, 60] as [number, number],
      };
      const place = placeIn(all);
      return {
        label: `The total time over the number of runs. The line of the compiler begins at ${compile} seconds and rises slowly. The line of the interpreter begins at zero and rises ${slower} times as fast. ${meet <= 10 ? `They meet after ${tidy(meet, 1)} runs.` : "They don't meet within ten runs."}`,
        draw: [
          graph({
            ...all,
            xName: "runs",
            yName: "seconds",
            xMarks: [2, 4, 6, 8],
            yMarks: [20, 40],
            curves: [{ f: compiled, tone: "action" }, { f: read }],
          }),
          meet <= 10
            ? dot(...place(meet, slower * meet), { tone: "action" })
            : [],
        ],
        read: [
          ["Compiler, teal, 10 runs", `${compiled(10)} s`],
          ["Interpreter, 10 runs", `${read(10)} s`],
          [
            "Equal after",
            meet > 10
              ? "more than 10 runs"
              : meet === 1
                ? "1 run"
                : `${tidy(meet, 1)} runs`,
          ],
        ],
      };
    },
  },
  "office-software": {
    knobs: [
      knob("first", "First cell: A2, $A2, A$2, $A$2", 0, 3, 0),
      knob("second", "Second cell: B1, $B1, B$1, $B$1", 0, 3, 0),
    ],
    goals: [
      {
        ask: "One formula in `B2` is copied to the whole table. Teal cells are right. First make column B right, all the way down.",
        hint: "Going down, the row numbers move. The 5 in `B1` has to stay, so fix its row.",
        done: ({ first, second }) => {
          const cells = times(first, second);
          return right(cells, 2, 1) && right(cells, 3, 1);
        },
      },
      {
        ask: "Now make row 2 right, all the way to column D.",
        hint: "Going to the right, the letters move. The 2 in `A2` has to stay, so fix its column.",
        done: ({ first, second }) => {
          const cells = times(first, second);
          return right(cells, 1, 2) && right(cells, 1, 3);
        },
      },
      {
        ask: "Make the whole table right.",
        hint: "The first cell always lies in column A, and the second always in row 1. Fix just that, and leave the rest free.",
        done: ({ first, second }) => {
          const cells = times(first, second);
          return [1, 2, 3].every((r) =>
            [1, 2, 3].every((c) => right(cells, r, c)),
          );
        },
      },
    ],
    show: ({ first, second }) => {
      const cells = times(first, second);
      const good = [1, 2, 3].flatMap((r) =>
        [1, 2, 3].filter((c) => right(cells, r, c)),
      ).length;
      const formula = (r: number, c: number) => {
        const cell = (way: number, row: number, column: number) =>
          written(
            LETTERS[way & 1 ? column : column + c - 1],
            (way & 2 ? row : row + r - 1) + 1,
            way,
          );
        return `=${cell(first, 1, 0)}*${cell(second, 0, 1)}`;
      };
      return {
        label: `A table for 2, 3, 4 times 5, 6, 7. The formula in B2 is ${formula(1, 1)}. After the copy, ${good} of 9 cells are right.`,
        draw: [
          grid(
            60,
            [110, 150, 150, 150],
            cells.map((row, r) =>
              row.map((value, c) =>
                r || c ? (value > 99999 ? "huge" : String(value)) : "",
              ),
            ),
            (r, c) =>
              r && c ? { tone: right(cells, r, c) ? "action" : "soft" } : {},
          ),
          text(340, 340, `D4 holds ${formula(3, 3)}`),
        ],
        read: [
          ["In B2", formula(1, 1)],
          ["Right", `${good} of 9`],
        ],
      };
    },
  },
  "c-data-types": {
    knobs: [
      knob("a", "a", 0, 250, 100, { step: 10 }),
      knob("b", "b", -20, 20, 5),
    ],
    goals: [
      {
        ask: "The sum `a + b` goes into one byte. Make the `unsigned char` show 0, although the sum is not 0.",
        hint: "After 255 the unsigned values begin again. So the sum has to be 256.",
        done: ({ a, b }) => a + b !== 0 && byte(a + b).unsigned === 0,
      },
      {
        ask: "Make the `signed char` jump to its smallest value, -128.",
        hint: "Its largest value is 127. Go one step further.",
        done: ({ a, b }) => byte(a + b).signed === -128,
      },
      {
        ask: "Find a sum that is right in the `signed char`, but wrong in the `unsigned char`.",
        hint: "The unsigned type has no negative numbers. Take a small `a` and a negative `b`.",
        done: ({ a, b }) => a + b < 0,
      },
    ],
    show: ({ a, b }) => {
      const sum = a + b;
      const { unsigned, signed } = byte(sum);
      const angle = (2 * Math.PI * unsigned) / 256;
      const at = (r: number): [number, number] => [
        180 + r * Math.sin(angle),
        200 - r * Math.cos(angle),
      ];
      const [x, y] = at(150);
      return {
        label: `The 256 values of a byte on a circle. The sum ${sum} lies at ${unsigned} for unsigned, and at ${signed} for signed.`,
        draw: [
          path("M30 200a150 150 0 1 0 300 0a150 150 0 1 0 -300 0z"),
          [0, 1, 2, 3].map((i) =>
            path(
              ["M180 50v14", "M330 200h-14", "M180 350v-14", "M30 200h14"][i],
            ),
          ),
          arrow(180, 200, ...at(136), { tone: "action" }),
          dot(x, y, { tone: "action" }),
          text(420, 50, `sum ${sum}`, { at: "start" }),
          [
            ["unsigned char", unsigned, 100],
            ["signed char", signed, 236],
          ].map(([name, value, top]) => [
            text(420, Number(top) + 10, String(name), { at: "start" }),
            box(420, Number(top) + 36, 150, 66, String(value), {
              tone: value === sum ? "action" : "soft",
            }),
            text(588, Number(top) + 69, value === sum ? "right" : "wrong", {
              at: "start",
              tone: value === sum ? "action" : "soft",
            }),
          ]),
        ],
        read: [
          ["a + b", String(sum)],
          ["Bits", unsigned.toString(2).padStart(8, "0")],
        ],
      };
    },
  },
  "c-input-output": {
    knobs: [
      knob("width", "Width", 0, 12, 8),
      knob("digits", "Digits after the point", 0, 4, 2),
      knob("left", "Minus sign: no, yes", 0, 1, 0),
    ],
    goals: [
      {
        ask: "The number is 27.4568. Make `printf` leave exactly 5 empty places in front of it.",
        hint: "The width counts all places, also the point. Take the length of the number, and add 5.",
        done: ({ width, digits, left }) =>
          !left && width - printed(width, digits, left).number.length === 5,
      },
      {
        ask: "Give a width of 1 or more that is too small for the number.",
        hint: "Many digits after the point make the number long. C prints all of it, and doesn't cut it.",
        done: ({ width, digits, left }) =>
          width > 0 && width < printed(width, digits, left).number.length,
      },
      {
        ask: "Print `27.5` at the left end of a field with 10 places.",
        hint: "One digit after the point, the width 10, and the minus sign for the left side.",
        done: ({ width, digits, left }) =>
          left === 1 && width === 10 && digits === 1,
      },
    ],
    show: ({ width, digits, left }) => {
      const { number, format, field } = printed(width, digits, left);
      const empty = field.length - number.length;
      const from = 340 - (field.length * 48) / 2;
      return {
        label: `The format ${format} prints ${number} in ${field.length} places. ${empty} of them are empty.`,
        draw: [
          text(340, 90, `printf("${format}", 27.4568);`),
          arrow(340, 120, 340, 176),
          places(from, 190, field, { tone: "action" }),
          text(
            340,
            300,
            width && width < number.length
              ? "The width is too small, so it is not used."
              : `${field.length} places, ${empty} of them empty`,
          ),
        ],
        read: [
          ["Format", format],
          ["Length of the number", String(number.length)],
        ],
      };
    },
  },
  "c-expressions": {
    knobs: [
      knob("x", "x", 0, 63, 11),
      knob("by", "Shift: right below 0, left above 0", -3, 3, 0),
    ],
    goals: [
      {
        ask: "Shift the bits so that 52 comes out.",
        hint: "A shift to the left doubles. So 52 comes from 26 with one place, or from 13 with two.",
        done: ({ x, by }) => by > 0 && shifted(x, by) === 52,
      },
      {
        ask: "Shift by at least 2 places to the right, get more than 5, and lose no 1.",
        hint: "The last bits fall out, so they have to be 0. Then `x` can be divided without a rest.",
        done: ({ x, by }) =>
          by <= -2 && shifted(x, by) > 5 && shifted(x, by) << -by === x,
      },
      {
        ask: "Divide by 8 with a shift, so that the rest is 7.",
        hint: "Three places to the right divide by 8. The rest is 7 when three bits with a 1 fall out.",
        done: ({ x, by }) => by === -3 && x % 8 === 7,
      },
    ],
    show: ({ x, by }) => {
      const result = shifted(x, by);
      const sign = by < 0 ? `x >> ${-by}` : `x << ${by}`;
      const cells = (value: number) => [...value.toString(2).padStart(9, "0")];
      const factor = 2 ** Math.abs(by);
      return {
        label: `The nine bits of ${x} and below them the bits of ${sign}, which is ${result}.`,
        draw: [
          text(110, 78, `x = ${x}`, { at: "end" }),
          bits(130, 50, 54, 56, 4, cells(x)),
          [...Array(9).keys()]
            .filter((i) => i + -by <= 8 && i - by >= 0)
            .map((i) =>
              arrow(157 + i * 58, 112, 157 + (i - by) * 58, 208, {
                tone: "soft",
              }),
            ),
          text(110, 242, sign, { at: "end", tone: "action" }),
          bits(130, 214, 54, 56, 4, cells(result), { tone: "action" }),
          text(
            340,
            330,
            by === 0
              ? `Nothing moves: ${result}`
              : by > 0
                ? `${x} · ${factor} = ${result}`
                : `${x} / ${factor} = ${result}, rest ${x % factor}`,
          ),
        ],
        read: [
          ["Result", String(result)],
          ["Rest", by < 0 ? String(x % factor) : "none"],
        ],
      };
    },
  },
};
