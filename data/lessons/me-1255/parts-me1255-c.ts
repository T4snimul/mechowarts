// Shapes and numbers that the lessons on cooling and heat transfer share.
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

/** Rounds a number that is shown, so 0.1 + 0.2 stays 0.3. */
export const tidy = (value: number, places = 1) =>
  Number(value.toFixed(places)) + 0;

type Point = [number, number];
const cut = (value: number) => Math.round(value * 10) / 10;

/** A smooth curve through all points. */
export function smooth(
  points: Point[],
  look?: Look & { moves?: boolean },
): Draw {
  const at = (i: number) => points[Math.min(Math.max(i, 0), points.length - 1)];
  let d = `M${cut(points[0][0])} ${cut(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${cut(b[0] + (c[0] - a[0]) / 6)} ${cut(b[1] + (c[1] - a[1]) / 6)} ${cut(c[0] - (e[0] - b[0]) / 6)} ${cut(c[1] - (e[1] - b[1]) / 6)} ${cut(c[0])} ${cut(c[1])}`;
  }
  return path(d, look);
}

/** Straight lines through all points. */
export const through = (
  points: Point[],
  look?: Look & { moves?: boolean; fill?: boolean },
) => path("M" + points.map(([x, y]) => `${cut(x)} ${cut(y)}`).join("L"), look);

/** The head of an arrow in the middle of a line. */
export const head = (
  x: number,
  y: number,
  to: "right" | "left" | "up" | "down",
  look?: Look,
) =>
  path(
    {
      right: `M${x - 7} ${y - 9}L${x + 7} ${y}L${x - 7} ${y + 9}`,
      left: `M${x + 7} ${y - 9}L${x - 7} ${y}L${x + 7} ${y + 9}`,
      up: `M${x - 9} ${y + 7}L${x} ${y - 7}L${x + 9} ${y + 7}`,
      down: `M${x - 9} ${y - 7}L${x} ${y + 7}L${x + 9} ${y - 7}`,
    }[to],
    look,
  );

/** The zigzag of a coil in a pipe that runs to the right, `w` long. */
export function zigzag(x: number, y: number, w: number, look?: Look): Draw {
  const n = Math.max(4, 2 * Math.round(w / 40));
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++)
    d += `L${cut(x + ((i + 0.5) * w) / n)} ${y + (i % 2 ? 22 : -22)}`;
  return path(d + `L${x + w} ${y}`, look);
}

/** A valve: two triangles that touch. The pipe runs up and down, or across. */
export const valve = (x: number, y: number, across = false, look?: Look) =>
  path(
    across
      ? `M${x - 20} ${y - 14}L${x + 20} ${y + 14}V${y - 14}L${x - 20} ${y + 14}z`
      : `M${x - 14} ${y - 20}L${x + 14} ${y + 20}H${x - 14}L${x + 14} ${y - 20}z`,
    look,
  );

/** A wavy arrow, for radiation. */
export function wave(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
): Draw {
  const size = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / size, (y2 - y1) / size];
  const n = Math.max(2, Math.round((size - 20) / 24));
  const step = (size - 20) / n;
  let d = `M${cut(x1)} ${cut(y1)}`;
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    const [mid, end] = [(i + 0.5) * step, (i + 1) * step];
    d += `Q${cut(x1 + ux * mid - uy * 16 * side)} ${cut(y1 + uy * mid + ux * 16 * side)} ${cut(x1 + ux * end)} ${cut(y1 + uy * end)}`;
  }
  return [
    path(d, look),
    arrow(
      cut(x1 + ux * (size - 20)),
      cut(y1 + uy * (size - 20)),
      cut(x2),
      cut(y2),
      look,
    ),
  ];
}

/** Slanted lines that show a cut through something solid. */
export function hatch(
  x: number,
  y: number,
  w: number,
  h: number,
  look: Look = { tone: "soft" },
): Draw {
  let d = "";
  for (let s = 22; s < w + h; s += 22) {
    const [ax, ay] = s <= h ? [x, y + s] : [x + s - h, y + h];
    const [bx, by] = s <= w ? [x + s, y] : [x + w, y + s - w];
    d += `M${cut(ax)} ${cut(ay)}L${cut(bx)} ${cut(by)}`;
  }
  return path(d, look);
}

// ---- Refrigerant R134a: what tables give between 60 kPa and the top. -------

/** Pressure in kPa, temperature in °C, then h_f and h_g in kJ/kg. */
const SATURATED = [
  [60, -36.95, 3.84, 227.8],
  [100, -26.37, 17.28, 234.4],
  [140, -18.77, 27.08, 239.2],
  [200, -10.09, 38.43, 244.5],
  [320, 2.46, 55.16, 251.9],
  [400, 8.91, 63.94, 255.6],
  [500, 15.71, 73.33, 259.3],
  [600, 21.55, 81.51, 262.4],
  [800, 31.31, 95.47, 267.3],
  [1000, 39.37, 107.3, 271],
  [1200, 46.29, 117.8, 273.9],
  [1400, 52.4, 127.2, 276.1],
  [1600, 57.88, 135.9, 277.9],
  [2000, 67.45, 151.8, 280],
  [2500, 77.54, 169.7, 281],
  [3000, 86.16, 186.6, 279.2],
  [3600, 95.1, 207.4, 272.4],
  [4059, 101.06, 241.5, 241.5],
];
/** The entropy of saturated vapour, in kJ/kg K, for the same pressures. */
const DRY_ENTROPY = [
  0.9644, 0.9518, 0.9446, 0.9377, 0.9301, 0.9269, 0.9241, 0.9218, 0.9184,
  0.9156, 0.913, 0.9105, 0.9078, 0.902, 0.8925, 0.8792, 0.8531, 0.78,
];
const between = (x: number, xs: number[], ys: number[]) => {
  let i = 0;
  while (i < xs.length - 2 && x > xs[i + 1]) i++;
  return ys[i] + ((x - xs[i]) / (xs[i + 1] - xs[i])) * (ys[i + 1] - ys[i]);
};
const column = (i: number) => SATURATED.map((row) => row[i]);

/** Saturated R134a at a temperature in °C. */
export const saturated = (t: number) => ({
  p: Math.exp(between(t, column(1), column(0).map(Math.log))),
  hf: between(t, column(1), column(2)),
  hg: between(t, column(1), column(3)),
  sg: between(t, column(1), DRY_ENTROPY),
});

/** The four states of the cycle of R134a, with dry vapour at the start. */
export function cycle(evaporator: number, condenser: number, subcooling = 0) {
  const [low, high] = [saturated(evaporator), saturated(condenser)];
  // The specific heat of the vapour just above its saturation.
  const cp = 0.97 + 0.0065 * (condenser - 16);
  const t2 = (condenser + 273) * Math.exp((low.sg - high.sg) / cp) - 273;
  const h1 = low.hg;
  const h2 = high.hg + cp * (t2 - condenser);
  const h3 = saturated(condenser - subcooling).hf;
  return {
    low: low.p,
    high: high.p,
    h1,
    h2,
    h3,
    t2,
    cold: h1 - h3,
    work: h2 - h1,
    cop: (h1 - h3) / (h2 - h1),
    flash: (h3 - low.hf) / (low.hg - low.hf),
  };
}

/** The place of a state on the p-h diagram. */
export const onChart = (h: number, p: number): Point => [
  cut(84 + ((h + 8) / 320) * 540),
  cut(352 - (Math.log(p / 60) / Math.log(4600 / 60)) * 300),
];

/** The axes and the dome of the p-h diagram, with p on a log scale. */
export const pressureEnthalpy = (): Draw => [
  arrow(70, 356, 70, 20),
  arrow(70, 356, 650, 356),
  text(38, 40, "p"),
  text(640, 388, "h"),
  smooth(
    SATURATED.map(([p, , hf]) => onChart(hf, p)),
    { part: "dome" },
  ),
  smooth(
    SATURATED.map(([p, , , hg]) => onChart(hg, p)),
    { part: "dome" },
  ),
];

// ---- The plant -------------------------------------------------------------

/** A compressor in a pipe that runs upwards: wide where the vapour enters. */
export const compressor = (x: number, y: number, look?: Look): Draw => [
  circle(x, y, 34, [], look),
  path(
    `M${x - 31} ${y + 14}L${x - 16} ${y - 30}M${x + 31} ${y + 14}L${x + 16} ${y - 30}`,
    look,
  ),
];

/** The vapour compression plant. The states are where they are on p-h. */
export const plant = ({ bare = false } = {}): Draw => [
  path("M260 330H130V230M130 190V90H260", { part: "pipe" }),
  path("M420 90H550V176M550 244V330H420", { part: "pipe" }),
  head(195, 90, "left", { part: "pipe" }),
  head(485, 90, "left", { part: "pipe" }),
  head(195, 330, "right", { part: "pipe" }),
  head(485, 330, "right", { part: "pipe" }),
  zigzag(260, 90, 160, { part: "condenser" }),
  text(340, 140, "condenser", { part: "condenser" }),
  arrow(340, 58, 340, 0, { part: "condenser qh", tone: "action" }),
  text(358, 24, "Q_H", { part: "condenser qh", tone: "action", at: "start" }),
  zigzag(260, 330, 160, { part: "evaporator" }),
  text(340, 282, "evaporator", { part: "evaporator" }),
  arrow(340, 418, 340, 362, { part: "evaporator qc", tone: "action" }),
  text(358, 390, "Q_C", { part: "evaporator qc", tone: "action", at: "start" }),
  compressor(550, 210, { part: "compressor" }),
  text(500, 210, "compressor", { part: "compressor", at: "end" }),
  arrow(668, 210, 590, 210, { part: "compressor work", tone: "action" }),
  text(630, 180, "W", { part: "compressor work", tone: "action" }),
  valve(130, 210, false, { part: "valve" }),
  text(162, 210, "valve", { part: "valve", at: "start" }),
  bare
    ? []
    : [
        state(550, 330, "1", 26, 14, "s1"),
        state(550, 90, "2", 26, -14, "s2"),
        state(130, 90, "3", -26, -14, "s3"),
        state(130, 330, "4", -26, 14, "s4"),
      ],
];

/** A dot with its number beside it. */
export const state = (
  x: number,
  y: number,
  name: string,
  dx: number,
  dy: number,
  part?: string,
): Draw => [
  dot(x, y, { part, tone: "action" }),
  text(x + dx, y + dy, name, { part, tone: "action" }),
];

// ---- Moist air at 101.325 kPa ----------------------------------------------

/** The pressure of saturated steam in kPa, by the formula of Tetens. */
export const steam = (t: number) =>
  0.6108 * Math.exp((17.27 * t) / (t + 237.3));
/** Grams of water in a kilogram of dry air. */
export const moisture = (t: number, rh: number) => {
  const p = rh * steam(t);
  return (622 * p) / (101.325 - p);
};
/** Where this air begins to drip, in °C. */
export const dewPoint = (t: number, rh: number) => {
  const a = Math.log((rh * steam(t)) / 0.6108);
  return (237.3 * a) / (17.27 - a);
};
/** Enthalpy in kJ for a kilogram of dry air with its w grams of water. */
export const enthalpy = (t: number, w: number) =>
  1.005 * t + (w / 1000) * (2501 + 1.88 * t);
/** Along a wet bulb line the enthalpy hardly changes. */
export const wetBulb = (t: number, w: number) => {
  let [low, high] = [-10, t];
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (enthalpy(mid, moisture(mid, 1)) < enthalpy(t, w)) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
};

/** The place of moist air on the chart: °C and grams for a kilogram. */
export const onAir = (t: number, w: number): Point => [
  cut(40 + (t / 45) * 540),
  cut(352 - (w / 28) * 310),
];
const humid = (rh: number, to = 45): Point[] => {
  const points: Point[] = [];
  for (let t = 0; t <= to; t += 1.5) {
    const w = moisture(t, rh);
    if (w > 28.6) break;
    points.push(onAir(t, w));
  }
  return points;
};

/** The psychrometric chart: w on the right, saturated air as the left edge. */
export const airChart = (half = true): Draw => [
  arrow(34, 352, 610, 352),
  arrow(580, 352, 580, 22),
  text(600, 36, "w", { at: "start" }),
  text(640, 384, "°C"),
  [10, 20, 30, 40].map((t) => {
    const [x] = onAir(t, 0);
    return [line(x, 346, x, 358), text(x, 380, String(t), { small: true })];
  }),
  [10, 20].map((w) => {
    const [, y] = onAir(0, w);
    return [
      line(574, y, 586, y),
      text(596, y, String(w), { small: true, at: "start" }),
    ];
  }),
  smooth(humid(1), { part: "saturated" }),
  text(374, 56, "100%", { part: "saturated", small: true, at: "end" }),
  half
    ? [
        smooth(humid(0.5), { part: "half", tone: "soft" }),
        text(520, 56, "50%", {
          part: "half",
          tone: "soft",
          small: true,
          at: "end",
        }),
      ]
    : [],
];

// ---- Heat exchangers -------------------------------------------------------

/**
 * Both temperatures along an exchanger from 0 to 1. The ends of the hot
 * fluid, then the cold fluid at the left and at the right.
 */
export function along(
  [h1, h2]: Point,
  [c1, c2]: Point,
): (x: number) => { hot: number; cold: number } {
  const [left, right] = [h1 - c1, h2 - c2];
  return (x) => {
    // The share of the heat that has passed between the left end and x.
    const share =
      Math.abs(left - right) < 1e-6
        ? x
        : (left - left * (right / left) ** x) / (left - right);
    return { hot: h1 + (h2 - h1) * share, cold: c1 + (c2 - c1) * share };
  };
}

/** The log mean of two temperature differences. */
export const logMean = (a: number, b: number) =>
  Math.abs(a - b) < 1e-6 ? a : (a - b) / Math.log(a / b);

// ---- Boiling water ---------------------------------------------------------

/**
 * The boiling curve of water at 1 atm: how much hotter than 100 °C the surface
 * is, and the heat flux in W for a square metre, both as powers of ten.
 */
const BOILING: Point[] = [
  [0.15, 3.05],
  [0.7, 3.78],
  [0.85, 4.5],
  [1, 5.08],
  [1.25, 5.76],
  [1.477, 6.04],
  [1.78, 5.45],
  [2.08, 4.54],
  [2.35, 4.75],
  [2.65, 5.2],
  [3, 6],
];
/** The heat flux in W/m² for an excess temperature between 1.5 and 1000 K. */
export function boiling(excess: number) {
  const x = Math.min(Math.max(Math.log10(excess), 0.15), 3);
  let i = 0;
  while (i < BOILING.length - 2 && x > BOILING[i + 1][0]) i++;
  // A curve without new hills: its slope is zero at the top and at the bottom.
  const rise = (k: number) =>
    (BOILING[k + 1][1] - BOILING[k][1]) / (BOILING[k + 1][0] - BOILING[k][0]);
  const slope = (k: number) => {
    if (k === 0) return rise(0);
    if (k === BOILING.length - 1) return rise(k - 1);
    const [a, b] = [rise(k - 1), rise(k)];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  };
  const [[x0, y0], [x1, y1]] = [BOILING[i], BOILING[i + 1]];
  const w = x1 - x0;
  const s = (x - x0) / w;
  return (
    10 **
    (y0 * (1 + 2 * s) * (1 - s) ** 2 +
      slope(i) * w * s * (1 - s) ** 2 +
      y1 * s * s * (3 - 2 * s) +
      slope(i + 1) * w * s * s * (s - 1))
  );
}
/** Its place on the sheet. */
export const onBoiling = (excess: number, flux: number): Point => [
  cut(90 + (Math.log10(excess) / 3) * 540),
  cut(330 - ((Math.log10(flux) - 3) / 4) * 290),
];
/** The boiling curve between two excess temperatures. */
export const boilingCurve = (from: number, to: number, look?: Look) =>
  through(
    Array.from({ length: 41 }, (_, i) => {
      const excess = from * (to / from) ** (i / 40);
      return onBoiling(excess, boiling(excess));
    }),
    look,
  );
