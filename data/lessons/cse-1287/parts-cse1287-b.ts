import { box, path, text, type Draw, type Look } from "@/lib/lessons/draw";

/** Lines of code for a stage. The spaces in front of a line stay. */
export const code = (...lines: string[]) =>
  lines.map((one) => {
    const words = one.trimStart();
    return "\u00a0".repeat((one.length - words.length) * 2) + `\`${words}\``;
  });

/** A whole piece of C below a sentence. */
export const listing = (words: string) =>
  "\n\n```c\n" + words.replace(/^\n|\n\s*$/g, "") + "\n```";

// ---- Symbols of a flowchart. Each is placed by its middle. ----------------

/** Lines of words around the middle, and the box that they need. */
const lines = (
  x: number,
  y: number,
  words: string | string[],
  look?: Look,
): Draw => {
  const all = [words].flat();
  return all.map((one, i) =>
    text(x, y + (i - (all.length - 1) / 2) * 32, one, look),
  );
};
const high = (words: string | string[]) => 20 + [words].flat().length * 32;

/** Start and stop. */
export const oval = (
  x: number,
  y: number,
  words: string,
  look?: Look,
  w = 120,
  h = 48,
): Draw => [
  path(
    `M${x - w / 2 + h / 2} ${y - h / 2}h${w - h}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${h - w}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z`,
    look,
  ),
  text(x, y, words, look),
];

/** Read and print. */
export const slanted = (
  x: number,
  y: number,
  w: number,
  words: string | string[],
  look?: Look,
  h = high(words),
): Draw => [
  path(
    `M${x - w / 2 + 22} ${y - h / 2}H${x + w / 2}l-22 ${h}H${x - w / 2}z`,
    look,
  ),
  lines(x, y, words, look),
];

/** Work, such as a calculation. */
export const work = (
  x: number,
  y: number,
  w: number,
  words: string | string[],
  look?: Look,
  h = high(words),
): Draw => box(x - w / 2, y - h / 2, w, h, words, look);

/** A question. */
export const diamond = (
  x: number,
  y: number,
  w: number,
  words: string,
  look?: Look,
  h = 100,
): Draw => [
  path(
    `M${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}L${x - w / 2} ${y}z`,
    look,
  ),
  text(x, y, words, look),
];

/** A way around corners, with an arrow at its end. */
export function way(points: [number, number][], look?: Look): Draw {
  const [[x1, y1], [x2, y2]] = points.slice(-2);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${x2 - 15 * Math.cos(angle + turn)} ${y2 - 15 * Math.sin(angle + turn)}`;
  return path(
    `M${points.map((point) => point.join(" ")).join("L")}M${wing(0.45)}L${x2} ${y2}L${wing(-0.45)}`,
    look,
  );
}

// ---- What a program writes -------------------------------------------------

/** Places on the screen, with one sign in each. A space is an empty place. */
export const places = (
  x: number,
  y: number,
  signs: string,
  look: Look = {},
  size = 48,
): Draw =>
  [...signs].map((sign, i) => [
    path(`M${x + i * size} ${y}h${size}v56h${-size}z`, {
      ...look,
      ...(sign === " " ? { dashed: true, tone: "soft" } : {}),
    }),
    sign === " " ? [] : text(x + i * size + size / 2, y + 28, sign, look),
  ]);

/**
 * A flowchart with one loop. Its parts are "first", "ask", "body", "back" and
 * "out". `first` is what is done once, before it.
 */
export const loop = ({
  read,
  first,
  ask,
  body,
  print,
}: {
  read: string;
  first?: string | string[];
  ask: string;
  body: string | string[];
  print: string;
}): Draw => {
  const enter = first ? 268 : 170;
  return [
    oval(92, 40, "Start", { part: "first" }),
    way(
      [
        [92, 64],
        [92, 142],
      ],
      { part: "first" },
    ),
    slanted(92, 170, 176, read, { part: "first" }),
    first
      ? [
          way(
            [
              [92, 196],
              [92, 268 - high(first) / 2 - 2],
            ],
            { part: "first" },
          ),
          work(92, 268, 144, first, { part: "first" }),
        ]
      : [],
    way(
      [
        [first ? 164 : 169, enter],
        [206, enter],
      ],
      { part: "first" },
    ),
    way(
      [
        [240, 290],
        [210, 290],
        [210, 10],
        [360, 10],
        [360, 48],
      ],
      { part: "back", tone: "action" },
    ),
    diamond(360, 102, 216, ask, { part: "ask" }, 104),
    way(
      [
        [360, 154],
        [360, 290 - high(body) / 2 - 2],
      ],
      { part: "body" },
    ),
    text(376, 190, "yes", { part: "body", small: true, at: "start" }),
    work(360, 290, 240, body, { part: "body" }),
    way(
      [
        [468, 102],
        [512, 102],
      ],
      { part: "out" },
    ),
    text(490, 80, "no", { part: "out", small: true }),
    slanted(592, 102, 172, print, { part: "out" }),
    way(
      [
        [592, 128],
        [592, 210],
      ],
      { part: "out" },
    ),
    oval(592, 236, "Stop", { part: "out" }),
  ];
};

/** Finds the largest of x, y and z with ">", or the smallest with "<". */
export const extreme = (
  name: string,
  sign: string,
  look: (part: string) => Look = (part) => ({ part }),
): Draw => [
  oval(104, 30, "Start", look("in")),
  way(
    [
      [104, 54],
      [104, 86],
    ],
    look("in"),
  ),
  slanted(104, 115, 204, "Read x, y, z", look("in")),
  way(
    [
      [104, 141],
      [104, 174],
    ],
    look("first"),
  ),
  work(104, 202, 140, `${name} = x`, look("first")),
  way(
    [
      [174, 202],
      [216, 202],
      [216, 4],
      [345, 4],
      [345, 28],
    ],
    look("ask1"),
  ),
  diamond(345, 80, 226, `y ${sign} ${name}?`, look("ask1")),
  way(
    [
      [458, 80],
      [522, 80],
    ],
    look("yes1"),
  ),
  text(488, 58, "yes", { ...look("yes1"), small: true }),
  work(594, 80, 144, `${name} = y`, look("yes1")),
  way(
    [
      [594, 106],
      [594, 154],
      [349, 154],
    ],
    look("yes1"),
  ),
  way(
    [
      [345, 130],
      [345, 182],
    ],
    look("no1"),
  ),
  text(318, 154, "no", { ...look("no1"), small: true }),
  diamond(345, 234, 226, `z ${sign} ${name}?`, look("ask2")),
  way(
    [
      [458, 234],
      [522, 234],
    ],
    look("yes2"),
  ),
  text(488, 212, "yes", { ...look("yes2"), small: true }),
  work(594, 234, 144, `${name} = z`, look("yes2")),
  way(
    [
      [594, 260],
      [594, 316],
      [349, 316],
    ],
    look("yes2"),
  ),
  way(
    [
      [345, 284],
      [345, 354],
    ],
    look("no2"),
  ),
  text(318, 316, "no", { ...look("no2"), small: true }),
  slanted(345, 382, 200, `Print ${name}`, look("out")),
  way(
    [
      [251, 382],
      [170, 382],
    ],
    look("out"),
  ),
  oval(106, 382, "Stop", look("out")),
];

/** A piece of a spreadsheet, with the letters above and the numbers beside. */
export const grid = (
  y: number,
  widths: number[],
  rows: string[][],
  look: (row: number, column: number) => Look = () => ({}),
  high = 58,
): Draw => {
  const edge = (680 - widths.reduce((sum, one) => sum + one, 0) + 40) / 2;
  const left = widths.map((_, i) =>
    widths.slice(0, i).reduce((sum, one) => sum + one, edge),
  );
  return [
    left.map((x, i) =>
      text(x + widths[i] / 2, y - 24, "ABCDEFG"[i], {
        tone: "soft",
        small: true,
      }),
    ),
    rows.map((cells, r) => [
      text(edge - 28, y + (r + 0.5) * high, String(r + 1), {
        tone: "soft",
        small: true,
      }),
      cells.map((words, c) =>
        box(left[c], y + r * high, widths[c], high, words, look(r, c)),
      ),
    ]),
  ];
};
