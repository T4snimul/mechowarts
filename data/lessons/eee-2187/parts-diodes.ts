import {
  circle,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

type Along = Look & {
  /** Runs down instead of to the right. */
  down?: boolean;
  /** The name on the other side: below the part, or left of it. */
  other?: boolean;
  /** Turned around: the arrow, or the plus side, comes last. */
  back?: boolean;
};

/** Turns places along a wire into places on the sheet. */
const turned =
  (x: number, y: number, down?: boolean) => (a: number, b: number) =>
    down ? `${x - b} ${y + a}` : `${x + a} ${y + b}`;

/** The name beside a part, far enough from its plates. */
const named = (
  x: number,
  y: number,
  length: number,
  name: string,
  { down, other }: Along,
  look: Look,
): Draw =>
  !name
    ? []
    : down
      ? text(x + (other ? -38 : 38), y + length / 2, name, {
          ...look,
          at: other ? "end" : "start",
        })
      : text(x + length / 2, y + (other ? 46 : -46), name, look);

/**
 * A diode on a wire that starts at (x, y). Its arrow points along the wire,
 * or back to the start with `back`. A Zener diode has a bent bar.
 */
export function diode(
  x: number,
  y: number,
  length: number,
  name = "",
  { zener, ...all }: Along & { zener?: boolean } = {},
): Draw {
  const { down, other, back, ...look } = all;
  const at = turned(x, y, down);
  const mid = length / 2;
  const body = (a: number, b: number) => at(mid + (back ? -a : a), b);
  return [
    path(
      `M${at(0, 0)}L${at(mid - 17, 0)}M${at(mid + 17, 0)}L${at(length, 0)}`,
      look,
    ),
    path(`M${body(-17, -20)}L${body(17, 0)}L${body(-17, 20)}z`, {
      ...look,
      fill: true,
    }),
    path(
      zener
        ? `M${body(28, -28)}L${body(17, -20)}L${body(17, 20)}L${body(6, 28)}`
        : `M${body(17, -22)}L${body(17, 22)}`,
      look,
    ),
    named(x, y, length, name, { down, other }, look),
  ];
}

/** A diode on a slanted wire between two places. Its arrow points to the second. */
export function slanted(
  [x1, y1]: [number, number],
  [x2, y2]: [number, number],
  look: Look = {},
): Draw {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const [c, s] = [(x2 - x1) / length, (y2 - y1) / length];
  const at = (a: number, b: number) =>
    `${x1 + (length / 2 + a) * c - b * s} ${y1 + (length / 2 + a) * s + b * c}`;
  return [
    path(`M${x1} ${y1}L${at(-17, 0)}M${at(17, 0)}L${x2} ${y2}`, look),
    path(`M${at(-17, -20)}L${at(17, 0)}L${at(-17, 20)}z`, {
      ...look,
      fill: true,
    }),
    path(`M${at(17, -22)}L${at(17, 22)}`, look),
  ];
}

/** The turns of a coil that runs down, with its bumps on one side. */
export const turns = (
  x: number,
  y: number,
  length: number,
  count: number,
  left = false,
  look: Look = {},
) => {
  const r = length / count / 2;
  return path(
    `M${x} ${y}` + `a${r} ${r} 0 0 ${left ? 0 : 1} 0 ${2 * r}`.repeat(count),
    look,
  );
};

/** A battery with its signs. Plus, the long line, comes first. */
export function battery(
  x: number,
  y: number,
  length: number,
  name = "",
  all: Along = {},
): Draw {
  const { down, other, back, ...look } = all;
  const at = turned(x, y, down);
  const mid = length / 2;
  const body = (a: number, b: number) => at(mid + (back ? -a : a), b);
  // The signs stand on the side without the name.
  const side = Boolean(down) === Boolean(other) ? -20 : 20;
  const [plus, minus] = [
    [-20, side],
    [20, side],
  ];
  return [
    path(
      `M${at(0, 0)}L${at(mid - 7, 0)}M${at(mid + 7, 0)}L${at(length, 0)}` +
        `M${body(-7, -24)}L${body(-7, 24)}M${body(7, -12)}L${body(7, 12)}`,
      look,
    ),
    path(
      `M${body(plus[0] - 7, plus[1])}L${body(plus[0] + 7, plus[1])}` +
        `M${body(plus[0], plus[1] - 7)}L${body(plus[0], plus[1] + 7)}` +
        (down
          ? `M${body(minus[0], minus[1] - 7)}L${body(minus[0], minus[1] + 7)}`
          : `M${body(minus[0] - 7, minus[1])}L${body(minus[0] + 7, minus[1])}`),
      look,
    ),
    named(x, y, length, name, { down, other }, look),
  ];
}

/** A round AC source on a wire that runs down. */
export function mains(
  x: number,
  y: number,
  length: number,
  look: Look = {},
): Draw {
  const mid = y + length / 2;
  return [
    path(`M${x} ${y}V${mid - 28}M${x} ${mid + 28}V${y + length}`, look),
    circle(x, mid, 28, [], look),
    path(`M${x - 16} ${mid}q8 -20 16 0t16 0`, look),
  ];
}

/** Where a wire ends, and something can be connected. */
export const post = (x: number, y: number, look?: Look) =>
  circle(x, y, 6, [], look);

/** A line through exact places of a graph, for waves with corners. */
export function through(
  frame: Graph,
  places: [number, number][],
  look: Look = {},
): Draw {
  const at = placeIn(frame);
  return path("M" + places.map(([a, b]) => at(a, b).join(" ")).join("L"), look);
}

/** A plus or a minus sign, drawn as lines. */
export const sign = (
  x: number,
  y: number,
  plus: boolean,
  look?: Look,
  size = 7,
) =>
  path(
    `M${x - size} ${y}h${2 * size}` +
      (plus ? `M${x} ${y - size}v${2 * size}` : ""),
    look,
  );

const ion = (x: number, y: number, plus: boolean, look: Look) => [
  circle(x, y, 13, [], look),
  sign(x, y, plus, look, 6),
];

/** A free place in a bond. */
export const hole = (x: number, y: number, look?: Look) =>
  circle(x, y, 7, [], look);
/** A free electron. */
export const electron = (x: number, y: number, look?: Look) =>
  path(`M${x - 7} ${y}a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z`, {
    ...look,
    fill: true,
  });

/**
 * A p-n junction from above. `half` is how far the depletion region goes to
 * each side. Parts: p, n, holes, electrons, minority, depletion.
 */
export function junction(half: number, top = 60): Draw {
  const [left, middle, right, height] = [70, 340, 610, 210];
  const rows = [0, 1, 2, 3].map((i) => top + 33 + i * 48);
  const columns = half > 70 ? [25, 70] : half > 0 ? [half / 2] : [];
  // Free carriers only stand outside of the depletion region.
  const places = [0, 1, 2, 3, 4]
    .map((i) => 250 - i * 45)
    .filter((far) => far > half + 14);
  return [
    path(`M${left} ${top}H${middle}V${top + height}H${left}z`, { part: "p" }),
    path(`M${middle} ${top}H${right}V${top + height}H${middle}z`, {
      part: "n",
    }),
    half > 0
      ? path(
          `M${middle - half} ${top}v${height}M${middle + half} ${top}v${height}`,
          { part: "depletion", dashed: true, tone: "action" },
        )
      : [],
    rows.map((y) =>
      columns.map((far) => [
        ion(middle - far, y, false, { part: "depletion" }),
        ion(middle + far, y, true, { part: "depletion" }),
      ]),
    ),
    places.flatMap((far, i) =>
      rows.map((y, row) => {
        const shift = (row % 2) * 10 - 5;
        // One carrier of the other kind on each side.
        return i === 1 && row === 2
          ? [
              electron(middle - far + shift, y, {
                part: "minority",
                tone: "action",
              }),
              hole(middle + far + shift, y, { part: "minority" }),
            ]
          : [
              hole(middle - far + shift, y, { part: "holes" }),
              electron(middle + far + shift, y, {
                part: "electrons",
                tone: "action",
              }),
            ];
      }),
    ),
  ];
}

/** Two graphs below each other with the same time: what goes in, what comes out. */
export const stacked = (
  high: number,
  low: number,
  periods = 2,
  [left, width]: [number, number] = [100, 520],
): [Graph, Graph] => [
  { at: [left, 30, width, 155], x: [0, periods], y: [low, high] },
  { at: [left, 235, width, 155], x: [0, periods], y: [low, high] },
];

/** Time in periods. */
export const sine = (peak: number) => (t: number) =>
  peak * Math.sin(2 * Math.PI * t);

/**
 * The voltage of a filter capacitor under a rectified sine. `fall` is what the
 * load takes away in one period of the mains, as a share of the peak. `each`
 * is how many humps there are in a period: 2 after a full wave rectifier.
 */
export function filtered(fall: number, each: 1 | 2, periods = 2) {
  const steps = 400;
  const hump = (t: number) => {
    const v = Math.sin(2 * Math.PI * t);
    return each === 2 ? Math.abs(v) : Math.max(0, v);
  };
  let volts = 1;
  // Two periods before, so that it starts as it goes on.
  const all: { t: number; v: number; on: boolean }[] = [];
  for (let i = -2 * steps; i <= periods * steps; i++) {
    const t = i / steps;
    const left = volts - fall / steps;
    const on = hump(t) > left;
    volts = Math.max(0, on ? hump(t) : left);
    if (i >= 0) all.push({ t, v: volts, on });
  }
  const values = all.map(({ v }) => v);
  return { all, hump, high: Math.max(...values), low: Math.min(...values) };
}

/** The parts of that voltage where the diodes are on, and where they are off. */
export function stretches(all: { t: number; v: number; on: boolean }[]) {
  const found: { on: boolean; places: [number, number][] }[] = [];
  for (const { t, v, on } of all) {
    const last = found.at(-1);
    if (last?.on === on) last.places.push([t, v]);
    // The next stretch starts where the last one ended.
    else
      found.push({
        on,
        places: [...(last ? [last.places.at(-1)!] : []), [t, v]],
      });
  }
  return found;
}
