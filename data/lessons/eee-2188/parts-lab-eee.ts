import {
  box,
  circle,
  graph,
  line,
  path,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/** The screen of an oscilloscope: ten squares wide and eight high. */
export const screen = (
  x: number,
  y: number,
  size: number,
  look: Look = {},
): Draw => [
  Array.from({ length: 9 }, (_, i) =>
    path(`M${x + (i + 1) * size} ${y}v${8 * size}`, { ...look, tone: "soft" }),
  ),
  Array.from({ length: 7 }, (_, i) =>
    path(`M${x} ${y + (i + 1) * size}h${10 * size}`, { ...look, tone: "soft" }),
  ),
  box(x, y, 10 * size, 8 * size, [], look),
];

/** A curve on that screen. Time and height are in squares. */
export const onScreen = (
  x: number,
  y: number,
  size: number,
  f: (t: number) => number,
  look: Look = {},
): Draw =>
  graph({
    at: [x, y, 10 * size, 8 * size],
    x: [0, 10],
    y: [-4, 4],
    curves: [{ f, ...look }],
  }).slice(2);

/**
 * A diode as it looks: a black body with a band at the cathode. It lies on a
 * lead that starts at (x, y). `back` puts the band on the left.
 */
export const barrel = (
  x: number,
  y: number,
  length: number,
  { back, ...look }: Look & { back?: boolean } = {},
): Draw => {
  const mid = x + length / 2;
  const band = mid + (back ? -28 : 28);
  return [
    path(`M${x} ${y}H${mid - 48}M${mid + 48} ${y}H${x + length}`, look),
    path(`M${mid - 48} ${y - 22}h96v44h-96z`, look),
    path(`M${band - 6} ${y - 22}h12v44h-12z`, { ...look, fill: true }),
  ];
};

/**
 * A chip with eight legs from above. The notch is at the top, and leg 1 is at
 * the upper left. The names go around it in the order of the numbers.
 */
export const chip = (
  x: number,
  y: number,
  name: string,
  legs: { name: string; part: string }[],
): Draw => {
  const [w, high] = [200, 330];
  return [
    path(
      `M${x} ${y}h${w / 2 - 22}a22 22 0 0 0 44 0h${w / 2 - 22}v${high}h${-w}z`,
      { part: "body" },
    ),
    text(x + w / 2, y + high / 2, name, { part: "body" }),
    legs.map(({ name: words, part }, i) => {
      const left = i < 4;
      const at = y + 45 + (left ? i : 7 - i) * 80;
      const edge = left ? x : x + w;
      const way = left ? -1 : 1;
      return [
        path(
          `M${edge} ${at - 10}h${way * 34}v20h${-way * 34}`,
          words ? { part } : { part, tone: "soft" as const },
        ),
        text(edge - way * 28, at, String(i + 1), { part, small: true }),
        words
          ? text(edge + way * 50, at, words, {
              part,
              at: left ? "end" : "start",
            })
          : [],
      ];
    }),
  ];
};

/**
 * A regulator in its flat housing, seen from the front with the writing
 * towards you. `x` is its middle. Names of the legs from left to right.
 */
export const flat = (
  x: number,
  y: number,
  name: string,
  legs: [string, string, string],
  part: string,
): Draw => [
  path(`M${x - 74} ${y}h148v62h-148z`, { part }),
  circle(x, y + 30, 13, [], { part }),
  box(x - 84, y + 62, 168, 92, name, { part }),
  legs.map((leg, i) => {
    const at = x + (i - 1) * 62;
    return [
      path(`M${at - 6} ${y + 154}v92h12v-92`, { part }),
      text(at, y + 274, String(i + 1), { part, small: true }),
      text(at, y + 306, leg, { part, small: true }),
    ];
  }),
];

/**
 * A small transistor with its flat side towards you and its legs down. The
 * letters are those of its legs from left to right.
 */
export const small = (
  x: number,
  y: number,
  name: string,
  legs: [string, string, string],
  look: Look = {},
): Draw => [
  box(x - 74, y, 148, 100, name, look),
  legs.map((leg, i) => {
    const at = x + (i - 1) * 46;
    return [line(at, y + 100, at, y + 190, look), text(at, y + 214, leg, look)];
  }),
];

/**
 * The output of a rectifier whose capacitor empties into its load. `rc` is
 * the time constant in periods of the input. The peak is 1. `each` is how
 * many humps there are in a period. Without a capacitor `rc` is 0.
 */
export function held(rc: number, each: 1 | 2 = 1, periods = 2) {
  const steps = 800;
  const hump = (t: number) => {
    const v = Math.sin(2 * Math.PI * t);
    return each === 2 ? Math.abs(v) : Math.max(0, v);
  };
  const keep = rc > 0 ? Math.exp(-1 / (steps * rc)) : 0;
  let volts = 1;
  const all: number[] = [];
  // Some periods before, so that it starts as it goes on.
  for (let i = -3 * steps; i <= periods * steps; i++) {
    volts = Math.max(hump(i / steps), volts * keep);
    if (i >= 0) all.push(volts);
  }
  const mean = all.reduce((sum, v) => sum + v, 0) / all.length;
  return {
    f: (t: number) =>
      all[Math.min(all.length - 1, Math.max(0, Math.round(t * steps)))],
    hump,
    high: Math.max(...all),
    low: Math.min(...all),
    mean,
    rms: Math.sqrt(all.reduce((sum, v) => sum + v * v, 0) / all.length),
  };
}

/** Two graphs below each other with the same time and the same scale. */
export const pair = (
  [low, high]: [number, number],
  periods = 2,
  names: [string, string] = ["v_i", "v_o"],
): [Graph, Graph] => [
  {
    at: [100, 34, 520, 150],
    x: [0, periods],
    y: [low, high],
    yName: names[0],
  },
  {
    at: [100, 240, 520, 150],
    x: [0, periods],
    y: [low, high],
    yName: names[1],
  },
];

/** A voltage as it is written beside an axis, with a real minus sign. */
export const volt = (value: number, words = `${value} V`): [number, string] => [
  value,
  words.replace("-", "−"),
];
