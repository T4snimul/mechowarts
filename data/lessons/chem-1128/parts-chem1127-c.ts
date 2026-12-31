import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";

/** The height of a volume on the burette: 0 mL is near its top. */
export const burettePlace = (ml: number) => 34 + ml * 3.7;

/** A burette of 50 mL around `x`, open to the level `ml`. */
export const burette = (x: number, ml: number, part = "burette"): Draw => [
  path(
    `M${x - 13} ${burettePlace(ml)}V230L${x - 4} 242H${x + 4}L${x + 13} 230V${burettePlace(ml)}z`,
    { part, tone: "action", fill: true },
  ),
  path(`M${x - 14} 6V230L${x - 4} 244V280M${x + 14} 6V230L${x + 4} 244V280`, {
    part,
  }),
  path(`M${x - 18} 254h40m0 -8v16`, { part }),
  path(
    Array.from(
      { length: 11 },
      (_, i) => `M${x + 14} ${burettePlace(5 * i)}h${i % 2 ? -8 : -13}`,
    ).join(""),
    { part },
  ),
];

export type Liquid = "soft" | "action" | "ink" | "none" | "cloudy";

/** A conical flask with its mouth at (x, y), 106 high, and some liquid. */
export const flask = (
  x: number,
  y: number,
  part = "flask",
  liquid: Liquid = "soft",
): Draw => [
  liquid === "none" || liquid === "cloudy"
    ? // Clear liquids are only a line. A white solid makes them cloudy.
      [
        line(x - 46, y + 72, x + 46, y + 72, { part }),
        liquid === "cloudy"
          ? [-40, -20, 0, 20, 40].map((dx, i) =>
              dot(x + dx, y + (i % 2 ? 84 : 94), { part }),
            )
          : [],
      ]
    : path(
        `M${x - 44} ${y + 72}L${x - 61} ${y + 99}Q${x - 62} ${y + 104} ${x - 56} ${y + 104}H${x + 56}Q${x + 62} ${y + 104} ${x + 61} ${y + 99}L${x + 44} ${y + 72}z`,
        { part, tone: liquid, fill: true },
      ),
  path(
    `M${x - 20} ${y}H${x + 20}M${x - 15} ${y}V${y + 26}L${x - 63} ${y + 98}Q${x - 66} ${y + 106} ${x - 56} ${y + 106}H${x + 56}Q${x + 66} ${y + 106} ${x + 63} ${y + 98}L${x + 15} ${y + 26}V${y}`,
    { part },
  ),
];

/** Burette, clamp, stand and conical flask, with what is in the two. */
export const titration = ({
  above,
  below,
  ml = 0,
  extra = [],
}: {
  above: string;
  below: string | string[];
  ml?: number;
  extra?: Draw;
}): Draw => [
  path("M480 400V6M420 400H560M480 90H366M366 78v24M326 78v24M326 90h-6", {
    part: "stand",
  }),
  burette(346, ml),
  flask(346, 288),
  text(300, 60, above, { part: "burette", tone: "action", at: "end" }),
  [below].flat().map((one, i, all) =>
    text(264, 366 + (i - (all.length - 1) / 2) * 34, one, {
      part: "flask",
      at: "end",
    }),
  ),
  extra,
];

/** A pipette with its bulb, 180 high, and its mark. */
export const pipette = (x: number, y: number, part = "pipette"): Draw => [
  path(
    `M${x - 4} ${y}V${y + 50}Q${x - 18} ${y + 58} ${x - 18} ${y + 72}V${y + 100}Q${x - 18} ${y + 114} ${x - 4} ${y + 122}V${y + 180}M${x + 4} ${y}V${y + 50}Q${x + 18} ${y + 58} ${x + 18} ${y + 72}V${y + 100}Q${x + 18} ${y + 114} ${x + 4} ${y + 122}V${y + 180}`,
    { part },
  ),
  path(`M${x - 10} ${y + 24}h20`, { part, tone: "action" }),
];

/** A round flask with a long neck and a mark on it, 180 high. */
export const volumetric = (x: number, y: number, part = "volumetric"): Draw => [
  path(
    `M${x - 12} ${y}h24M${x - 9} ${y}V${y + 82}C${x - 74} ${y + 104} ${x - 60} ${y + 180} ${x - 36} ${y + 180}H${x + 36}C${x + 60} ${y + 180} ${x + 74} ${y + 104} ${x + 9} ${y + 82}V${y}`,
    { part },
  ),
  path(`M${x - 16} ${y + 44}h32`, { part, tone: "action" }),
];

/** A funnel with filter paper, its stem 60 long. */
export const funnel = (x: number, y: number, part = "funnel"): Draw => [
  path(
    `M${x - 60} ${y}L${x - 7} ${y + 70}V${y + 130}M${x + 60} ${y}L${x + 7} ${y + 70}V${y + 124}L${x - 7} ${y + 130}`,
    {
      part,
    },
  ),
  path(`M${x - 44} ${y + 6}L${x} ${y + 64}L${x + 44} ${y + 6}`, {
    part,
    dashed: true,
  }),
];

/** An open beaker with some liquid, its spout on the left. */
export const glass = (
  x: number,
  y: number,
  w: number,
  h: number,
  level: number,
  part = "beaker",
): Draw => [
  path(
    `M${x - 8} ${y - 5}Q${x} ${y - 3} ${x} ${y + 8}V${y + h - 12}q0 12 12 12H${x + w - 12}q12 0 12 -12V${y - 5}`,
    { part },
  ),
  line(x, level, x + w, level, { part }),
];

/** A flame or a hot plate below something, with its wires of heat. */
export const heat = (x: number, y: number, w: number, part = "heat"): Draw => [
  path(`M${x} ${y}h${w}v22h${-w}z`, { part }),
  arrow(x + w * 0.3, y + 60, x + w * 0.3, y + 28, { part, tone: "action" }),
  arrow(x + w * 0.7, y + 60, x + w * 0.7, y + 28, { part, tone: "action" }),
];

/**
 * The surface in a burette from near by, between 9 and 10 mL. Its lowest point
 * is at 9.50. A dark liquid is read at its upper edge instead.
 */
export const meniscus = (dark: boolean): Draw => {
  const eye = dark ? 176 : 200;
  return [
    path("M240 176Q320 224 400 176V380H240z", {
      part: "liquid",
      tone: dark ? "action" : "soft",
      fill: true,
    }),
    path("M240 20V380M400 20V380", { part: "tube" }),
    path(
      Array.from(
        { length: 11 },
        (_, i) => `M240 ${100 + i * 20}h${i % 5 ? 26 : 52}`,
      ).join(""),
      { part: "tube" },
    ),
    text(216, 100, "9", { part: "tube", at: "end" }),
    text(216, 300, "10", { part: "tube", at: "end" }),
    line(326, eye, 610, eye, { part: "eye", tone: "action", dashed: true }),
    path(
      `M610 ${eye}q24 -24 48 0q-24 24 -48 0M630 ${eye}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`,
      { part: "eye" },
    ),
    text(520, eye - 30, dark ? "9.38 mL" : "9.50 mL", {
      part: "eye",
      tone: "action",
    }),
  ];
};

/** Conical flasks in a row, with what is added between them. */
export const colours = (
  all: {
    part: string;
    name: string;
    liquid: Liquid;
    added?: string;
  }[],
): Draw => {
  const step = 680 / all.length;
  return all.map(({ part, name, liquid, added }, i) => {
    const x = step * (i + 0.5);
    return [
      flask(x, 180, part, liquid),
      text(x, 326, name, { part }),
      added
        ? [
            arrow(x - step / 2 - 34, 140, x - step / 2 + 34, 140, {
              part,
              tone: "action",
            }),
            text(x - step / 2, 106, added, { part, tone: "action" }),
          ]
        : [],
    ];
  });
};

/** The pH while 0.1 M HCl runs into 10 mL of 0.05 M sodium carbonate. */
export function carbonate(ml: number) {
  const all = 10 + ml;
  const total = 0.5 / all;
  const chloride = (0.1 * ml) / all;
  const [k1, k2] = [10 ** -6.35, 10 ** -10.33];
  let [low, high] = [0, 14];
  for (let i = 0; i < 45; i++) {
    const ph = (low + high) / 2;
    const h = 10 ** -ph;
    const parts = h * h + k1 * h + k1 * k2;
    const minus = (total * (k1 * h + 2 * k1 * k2)) / parts;
    if (2 * total + h > chloride + minus + 1e-14 / h) low = ph;
    else high = ph;
  }
  return low;
}
