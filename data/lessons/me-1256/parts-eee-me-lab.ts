import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

const rad = (degrees: number) => (degrees * Math.PI) / 180;

/** Which of the four strokes it is at a crank angle from 0 to 720 degrees. */
export const strokeAt = (angle: number) =>
  Math.min(3, Math.floor((((angle % 720) + 720) % 720) / 180));

/**
 * A cut through one cylinder of a four stroke engine. `x` is its middle and
 * `top` the lower side of its head. Angle 0 is the piston at the top, when the
 * intake begins. The left valve lets in, the right one lets out.
 */
export const engine = (
  x: number,
  top: number,
  angle: number,
  {
    size = 1,
    gap = 14,
    part = "",
    diesel = false,
  }: { size?: number; gap?: number; part?: string; diesel?: boolean } = {},
): Draw => {
  const at = (names: string, more: Look = {}): Look => ({
    ...more,
    part: [part, names].filter(Boolean).join(" "),
  });
  const s = (value: number) => value * size;
  const [half, crank, rod] = [s(50), s(42), s(118)];
  const stroke = strokeAt(angle);
  const lift = s(15) * Math.abs(Math.sin(rad(angle)));
  const pin =
    crank * Math.cos(rad(angle)) +
    Math.sqrt(rod ** 2 - (crank * Math.sin(rad(angle))) ** 2);
  const centre = top + s(gap) + s(28) + rod + crank;
  const wrist = centre - pin;
  const crown = wrist - s(28);
  const end: [number, number] = [
    x + crank * Math.sin(rad(angle)),
    centre - crank * Math.cos(rad(angle)),
  ];
  const valve = (side: -1 | 1, open: boolean, name: string): Draw => {
    const at0 = x + side * s(30);
    const y = top + (open ? lift : 0);
    return path(
      `M${at0} ${top - s(42)}V${y}M${at0 - s(15)} ${y}h${s(30)}`,
      at(name),
    );
  };
  return [
    // The walls, and the head with its two ports.
    path(
      `M${x - half} ${top + s(150)}V${top}H${x - s(44)}M${x - s(16)} ${top}H${x + s(16)}M${x + s(44)} ${top}H${x + half}V${top + s(150)}`,
      at("cylinder"),
    ),
    valve(-1, stroke === 0, "inlet"),
    valve(1, stroke === 3, "outlet"),
    diesel
      ? path(
          `M${x - s(6)} ${top - s(34)}h${s(12)}v${s(34)}l${-s(6)} ${s(9)}l${-s(6)} ${-s(9)}z`,
          at("spark"),
        )
      : path(
          `M${x} ${top - s(34)}V${top + s(4)}M${x - s(6)} ${top - s(22)}h${s(12)}M${x - s(5)} ${top + s(8)}h${s(10)}`,
          at("spark"),
        ),
    // Three rings in a piston, as in most engines.
    path(
      `M${x - half + 3} ${crown}h${2 * half - 6}v${s(48)}h${-2 * half + 6}z`,
      at("piston"),
    ),
    path(
      [7, 13, 19]
        .map((y) => `M${x - half + 3} ${crown + s(y)}h${2 * half - 6}`)
        .join(""),
      at("rings"),
    ),
    line(x, wrist, ...end, at("rod")),
    dot(x, wrist, at("rod")),
    circle(x, centre, crank + s(12), [], at("crank")),
    line(x, centre, ...end, at("crank")),
    dot(x, centre, at("crank")),
    dot(...end, at("crank rod")),
  ];
};

/** An arrow that turns clockwise around a point, for a crank or a pump. */
export const turning = (
  x: number,
  y: number,
  r: number,
  look: Look = {},
): Draw =>
  path(
    `M${x - r * 0.7} ${y - r * 0.7}A${r} ${r} 0 0 1 ${x + r * 0.7} ${y - r * 0.7}m-15 -5l15 5l-4 -15`,
    look,
  );

/** A round gauge on a pipe, with a letter inside. */
export const gauge = (
  x: number,
  y: number,
  pipe: number,
  letter: string,
  look: Look = {},
): Draw => [
  line(x < pipe ? x + 22 : x - 22, y, pipe, y, look),
  circle(x, y, 22, letter, look),
];

/** A name with a thin line to what it means. */
export const label = (
  words: string,
  x: number,
  y: number,
  toX: number,
  toY: number,
  part: string,
): Draw => [
  line(x - 10, y, toX, toY, { part, tone: "soft" }),
  text(x, y, words, { part, at: "start" }),
];

export { arrow };

// ---- Refrigerant ------------------------------------------------------------

/**
 * R134a on its saturation line: temperature in °C, pressure in bar, enthalpy
 * of the liquid and of the vapour in kJ/kg, entropy of the vapour in kJ/kg K.
 * The liquid at 0 °C has 200 kJ/kg.
 */
const R134A = [
  [-40, 0.512, 148.1, 374.0, 1.7643],
  [-30, 0.844, 160.8, 380.3, 1.7515],
  [-20, 1.327, 173.6, 386.6, 1.7413],
  [-10, 2.006, 186.7, 392.7, 1.7334],
  [0, 2.928, 200.0, 398.6, 1.7271],
  [10, 4.146, 213.6, 404.3, 1.7221],
  [20, 5.717, 227.5, 409.8, 1.718],
  [30, 7.702, 241.7, 414.8, 1.7145],
  [40, 10.166, 256.4, 419.4, 1.7111],
  [50, 13.18, 271.6, 423.4, 1.7072],
  [60, 16.82, 287.5, 426.6, 1.7024],
  [70, 21.17, 304.3, 428.6, 1.6956],
  [80, 26.33, 322.4, 428.8, 1.685],
  [90, 32.44, 342.9, 425.4, 1.6662],
  [100, 39.72, 373.3, 407.7, 1.6109],
];

/** One value of the table at a temperature, read between its rows. */
const saturated = (t: number, column: number) => {
  const i = Math.min(
    R134A.length - 2,
    Math.max(
      0,
      R134A.findLastIndex(([at]) => at <= t),
    ),
  );
  const [low, high] = [R134A[i], R134A[i + 1]];
  const share = (t - low[0]) / (high[0] - low[0]);
  // Pressure grows like a power, so its logarithm is read.
  return column === 1
    ? Math.exp(
        Math.log(low[1]) + share * (Math.log(high[1]) - Math.log(low[1])),
      )
    : low[column] + share * (high[column] - low[column]);
};

/**
 * The simple cycle between two saturation temperatures. The compressor needs
 * `quality` as much work as an ideal one would, turned around: 0.87 is good.
 */
export const cooling = (cold: number, warm: number, quality = 0.87) => {
  const h1 = saturated(cold, 3);
  const h3 = saturated(warm, 2);
  // Above the saturation line the vapour takes about 1.15 kJ/kg K.
  const rise =
    (warm + 273) *
    (Math.exp((saturated(cold, 4) - saturated(warm, 4)) / 1.15) - 1);
  const ideal = saturated(warm, 3) + 1.15 * rise - h1;
  const work = ideal / quality;
  return {
    low: saturated(cold, 1),
    high: saturated(warm, 1),
    h1,
    h2: h1 + work,
    h3,
    work,
    effect: h1 - h3,
    cop: (h1 - h3) / work,
  };
};

const [chartX, chartY] = [
  (h: number) => 80 + ((h - 140) / 330) * 540,
  (bar: number) => 350 - (Math.log(bar / 0.5) / Math.log(90)) * 300,
];

/** The p-h chart of R134a, with one cycle in it. */
export const pressureChart = (
  one: Pick<ReturnType<typeof cooling>, "low" | "high" | "h1" | "h2" | "h3">,
  names = true,
): Draw => {
  const at = (h: number, bar: number): [number, number] => [
    chartX(h),
    chartY(bar),
  ];
  const dome = [
    ...R134A.map(([, bar, liquid]) => at(liquid, bar)),
    at(389.6, 40.6),
    ...R134A.toReversed().map(([, bar, , vapour]) => at(vapour, bar)),
  ];
  const corners = {
    1: at(one.h1, one.low),
    2: at(one.h2, one.high),
    3: at(one.h3, one.high),
    4: at(one.h3, one.low),
  };
  const side = (from: 1 | 2 | 3 | 4, to: 1 | 2 | 3 | 4, part: string) =>
    arrow(
      ...corners[from],
      // The arrow ends in the middle, and the line goes on.
      (corners[from][0] + corners[to][0]) / 2,
      (corners[from][1] + corners[to][1]) / 2,
      { part, tone: "action" },
    ).concat(line(...corners[from], ...corners[to], { part, tone: "action" }));
  return [
    arrow(80, 350, 650, 350),
    arrow(80, 350, 80, 20),
    text(94, 26, "p", { at: "start" }),
    text(650, 384, "h (kJ/kg)", { at: "end" }),
    path(`M${dome.map((one) => one.join(" ")).join("L")}`, { part: "dome" }),
    side(1, 2, "s12"),
    side(2, 3, "s23"),
    side(3, 4, "s34"),
    side(4, 1, "s41"),
    ([1, 2, 3, 4] as const).map((n) => {
      const [x, y] = corners[n];
      return [
        dot(x, y, { part: `c${n}` }),
        names
          ? text(
              x + (n === 1 || n === 2 ? 24 : -24),
              y + (n === 2 || n === 3 ? -20 : 24),
              String(n),
              { part: `c${n}` },
            )
          : [],
      ];
    }),
  ];
};

/** A coil of pipe in a tank, seen from the side. It goes in and out on top. */
export const coilTank = (
  x: number,
  y: number,
  part: string,
  look: Look = {},
): Draw => [
  path(`M${x} ${y}v190h150v-190`, { part }),
  path(`M${x + 6} ${y + 34}h138`, { part, tone: "soft", dashed: true }),
  path(
    `M${x + 30} ${y - 40}V${y + 62}` +
      Array.from(
        { length: 4 },
        (_, i) => `${i % 2 ? `L${x + 30}` : `L${x + 120}`} ${y + 74 + i * 24}`,
      ).join("") +
      `V${y + 164}H${x + 134}V${y - 40}`,
    { part, ...look },
  ),
];
