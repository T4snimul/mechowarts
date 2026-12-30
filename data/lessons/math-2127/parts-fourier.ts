import {
  graph,
  line,
  path,
  placeIn,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

export const PI = Math.PI;

/** The axes that something is drawn on. */
export type Frame = Omit<Graph, "curves">;
export const axes = (frame: Frame): Draw => graph(frame);

/** A line through points of a graph. Its jumps and corners stay sharp. */
export const pieces = (
  frame: Frame,
  points: [number, number][],
  look?: Look & { fill?: boolean },
): Draw =>
  path(
    "M" + points.map(([a, b]) => placeIn(frame)(a, b).join(" ")).join("L"),
    look,
  );

/** The area under a curve, as thin upright lines. */
export function area(
  frame: Frame,
  f: (x: number) => number,
  [from, to, count]: [from: number, to: number, count: number],
  look?: Look,
): Draw {
  const place = placeIn(frame);
  return path(
    Array.from({ length: count }, (_, i) => {
      const a = from + ((to - from) * (i + 0.5)) / count;
      const [x, y] = place(a, f(a));
      return `M${x} ${place(a, 0)[1]}V${y}`;
    }).join(""),
    look,
  );
}

/** Samples or the lines of a spectrum: a stick with a dot for each. */
export const sticks = (
  frame: Frame,
  samples: [number, number][],
  look?: Look,
): Draw => {
  const place = placeIn(frame);
  return samples.map(([a, b]) => {
    const [x, y] = place(a, b);
    return [
      line(x, place(a, 0)[1], x, y, look),
      path(`M${x - 6} ${y}a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z`, {
        ...look,
        fill: true,
      }),
    ];
  });
};

/** A number as it is written in a sentence: no long tails, and a real minus. */
export const tidy = (value: number, digits = 2) =>
  String(Number(value.toFixed(digits))).replace("-", "−");

/** A fraction in its lowest terms, for KaTeX. `unit` stands on top, like π. */
export function fraction(top: number, below: number, unit = "") {
  const shared = (a: number, b: number): number => (b ? shared(b, a % b) : a);
  const by = shared(top, below);
  const above = top === by && unit ? unit : top / by + unit;
  return below === by ? above : `\\dfrac{${above}}{${below / by}}`;
}

/** The sum of the first waves of a Fourier series, without its mean value. */
export const waves =
  (count: number, a: (n: number) => number, b: (n: number) => number) =>
  (x: number) => {
    let sum = 0;
    for (let n = 1; n <= count; n++)
      sum += a(n) * Math.cos(n * x) + b(n) * Math.sin(n * x);
    return sum;
  };
export const none = () => 0;
/** What only the odd waves have. */
export const odd = (size: (n: number) => number) => (n: number) =>
  n % 2 ? size(n) : 0;

/** sin x / x, also at zero. */
export const sinc = (x: number) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x);

/** The integral of sin u / u from zero to x. */
export function sineIntegral(x: number) {
  const steps = 2 * Math.ceil(10 + Math.abs(x) * 2);
  const h = x / steps;
  let sum = sinc(0) + sinc(x);
  for (let i = 1; i < steps; i++) sum += (i % 2 ? 4 : 2) * sinc(i * h);
  return (sum * h) / 3;
}

/** U_t = 3 U_xx for x > 0, with U = e^(-2x) at the start and U = 0 at x = 0. */
export function longRod(x: number, t: number) {
  const steps = 240;
  const h = Math.sqrt(9 / (3 * t)) / steps;
  let sum = 0;
  for (let i = 1; i < steps; i++) {
    const w = i * h;
    sum +=
      ((i % 2 ? 4 : 2) * w * Math.exp(-3 * w * w * t) * Math.sin(w * x)) /
      (4 + w * w);
  }
  return ((2 / PI) * sum * h) / 3;
}

const rod = (term: (n: number) => number, t: number) => {
  let sum = 0;
  for (let n = 1; n < 60; n += 2)
    sum += term(n) * Math.exp((-n * n * PI * PI * t) / 9);
  return sum;
};
/** U_t = U_xx on a rod of length 3 that starts with 6 and has cold ends. */
export const shortRod = (x: number, t: number) =>
  (24 / PI) * rod((n) => Math.sin((n * PI * x) / 3) / n, t);
/** The same rod with wrapped ends, when it starts with U = x. */
export const wrappedRod = (x: number, t: number) =>
  1.5 - (12 / PI ** 2) * rod((n) => Math.cos((n * PI * x) / 3) / (n * n), t);

/** The corners of a Haar wavelet that is `a` wide and starts at `b`. */
export const haarShape = (a: number, b: number): [number, number][] => {
  const h = 1 / Math.sqrt(a);
  return [
    [b, 0],
    [b, h],
    [b + a / 2, h],
    [b + a / 2, -h],
    [b + a, -h],
    [b + a, 0],
  ];
};
/** The wavelet transform W(a, b) of f with the Haar wavelet. */
export function haar(f: (x: number) => number, a: number, b: number) {
  const steps = 40;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    const x = b + (a * (i + 0.5)) / steps;
    sum += i < steps / 2 ? f(x) : -f(x);
  }
  return (sum * a) / steps / Math.sqrt(a);
}
/** A slow wave with a short knock on it. */
export const knock = (x: number) =>
  0.5 * Math.sin(0.7 * x) + 0.9 * Math.exp(-(((x - 6.3) / 0.18) ** 2));
