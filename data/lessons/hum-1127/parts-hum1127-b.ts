import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";

/** A number that is shown, without the dust of the computer. */
export const tidy = (value: number, digits = 1) =>
  Number(value.toFixed(digits));

// ---- People and buildings ---------------------------------------------------

/** Somebody standing with the feet at (x, y). */
export function person(x: number, y: number, h = 90, look?: Look): Draw {
  const r = h * 0.15;
  const neck = y - h + 2 * r;
  const hip = y - h * 0.36;
  return path(
    `M${x - r} ${neck - r}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z` +
      `M${x} ${neck}V${hip}M${x - h * 0.16} ${y}L${x} ${hip}L${x + h * 0.16} ${y}` +
      `M${x - h * 0.2} ${y - h * 0.44}L${x} ${neck + h * 0.09}L${x + h * 0.2} ${y - h * 0.44}`,
    look,
  );
}

/** A house with a gable roof. It stands on `y`, and starts at `x`. */
export const house = (x: number, y: number, w = 60, h = 40, look?: Look) =>
  path(
    `M${x} ${y}v${-h}h${w}v${h}zM${x - w * 0.12} ${y - h}L${x + w / 2} ${y - h - w * 0.42}L${x + w * 1.12} ${y - h}z`,
    look,
  );

/** A tall building with windows. */
export function tower(
  x: number,
  y: number,
  w: number,
  h: number,
  floors: number,
  look?: Look,
): Draw {
  const step = h / floors;
  return [
    path(`M${x} ${y}v${-h}h${w}v${h}z`, look),
    path(
      Array.from({ length: floors }, (_, i) => {
        const at = y - h + i * step + step * 0.3;
        return [0.18, 0.6]
          .map(
            (side) =>
              `M${x + w * side} ${at}h${w * 0.22}v${step * 0.4}h${-w * 0.22}z`,
          )
          .join("");
      }).join(""),
      look,
    ),
  ];
}

/** A factory with a saw-tooth roof and a chimney at its left. */
export const factory = (x: number, y: number, w = 150, look?: Look) => {
  const t = (w - 30) / 3;
  return path(
    `M${x} ${y}V${y - 120}h22V${y - 45}` +
      [0, 1, 2].map(() => `l${t} -38v38`).join("") +
      `V${y}z`,
    look,
  );
};

// ---- Charts -----------------------------------------------------------------

/**
 * A pyramid cut into levels, the top one first. The names stand beside it, with
 * a thin line to each, because the top is too narrow for words.
 */
export function pyramid(
  levels: { name: string | string[]; part: string }[],
  {
    cx = 200,
    half = 180,
    top = 24,
    bottom = 396,
    names = 410,
    tone = "action" as Look["tone"],
  } = {},
): Draw {
  const h = (bottom - top) / levels.length;
  const wide = (y: number) => ((y - top) / (bottom - top)) * half;
  return levels.map(({ name, part }, i) => {
    const a = top + i * h;
    const b = a + h;
    const m = (a + b) / 2;
    const all = [name].flat();
    return [
      path(
        `M${cx - wide(a)} ${a}H${cx + wide(a)}L${cx + wide(b)} ${b}H${cx - wide(b)}z`,
        { part, tone },
      ),
      line(cx + wide(m) + 6, m, names - 12, m, {
        part,
        tone: "soft",
        dashed: true,
      }),
      all.map((one, k) =>
        text(names, m + (k - (all.length - 1) / 2) * 30, one, {
          part,
          at: "start",
          small: all.length > 1,
        }),
      ),
    ];
  });
}

/** Points on a line of time, with words above and below in turn. */
export function timeline(
  events: { when: string; what: string | string[]; part: string }[],
  { y = 210, from = 70, to = 600 } = {},
): Draw {
  const step = (to - from) / (events.length - 1);
  return [
    arrow(Math.max(from - 55, 8), y, 672, y, { tone: "soft" }),
    events.map(({ when, what, part }, i) => {
      const x = from + i * step;
      const up = i % 2 === 0;
      const all = [what].flat();
      const near = up ? y - 62 : y + 62;
      return [
        dot(x, y, { part, tone: "action" }),
        line(x, y + (up ? -10 : 10), x, y + (up ? -40 : 40), {
          part,
          tone: "action",
        }),
        text(x, near, when, { part, tone: "action", small: true }),
        all.map((one, k) =>
          text(
            x,
            up ? near - (all.length - k) * 32 : near + (k + 1) * 32,
            one,
            { part, small: true },
          ),
        ),
      ];
    }),
  ];
}

/** An office in a chart. (x, y) is the middle of its upper edge. */
export const office = (
  x: number,
  y: number,
  w: number,
  words: string | string[],
  look?: Look,
  h = 52,
) => box(x - w / 2, y, w, h, words, look);

/** The line of command from one office down to another. */
export const command = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
) => path(`M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}`, look);

// ---- Population -------------------------------------------------------------

/**
 * Bars of a population pyramid, the youngest at the bottom. `shares` are in
 * percent of all people, men and women together.
 */
export function agePyramid(
  shares: number[],
  {
    cx = 340,
    base = 380,
    h = 30,
    scale = 7,
    part = "",
    look = {} as Look,
  } = {},
): Draw {
  return shares.map((share, i) => {
    const w = share * scale;
    const y = base - (i + 1) * h;
    return path(`M${cx - w} ${y}h${2 * w}v${h - 5}h${-2 * w}z`, {
      ...look,
      ...(part ? { part } : {}),
    });
  });
}

/**
 * Shares of people by age when births and deaths stay the same for long:
 * a simple model. Everybody has the same chance to be alive at an age, and a
 * generation is 28 years.
 */
export function agesOf(children: number, life: number) {
  const growth = Math.log(children / 2.1) / 28;
  const alive = (age: number) =>
    Math.exp(-growth * age) / (1 + Math.exp((age - life) / 6));
  const count = Array.from({ length: 100 }, (_, age) => alive(age + 0.5));
  const all = count.reduce((sum, one) => sum + one, 0);
  const share = (from: number, to: number) =>
    (100 * count.slice(from, to).reduce((sum, one) => sum + one, 0)) / all;
  const young = share(0, 15);
  const old = share(65, 100);
  const work = 100 - young - old;
  return {
    young,
    work,
    old,
    ratio: (100 * (young + old)) / work,
    tens: Array.from({ length: 9 }, (_, i) =>
      share(i * 10, i === 8 ? 100 : i * 10 + 10),
    ),
  };
}

/** Birth and death rates, for each 1000 people, along the transition. */
const s = (t: number, middle: number, wide: number) =>
  1 / (1 + Math.exp((t - middle) / wide));
export const deathsAt = (t: number) => 10 + 28 * s(t, 32, 5);
export const birthsAt = (t: number) => 11 + 28 * s(t, 62, 5.5);

// ---- The rent of land in a city ---------------------------------------------

/** What people can pay for a home, by the distance in km and the cost of a km. */
export const homeRent = (km: number, fare: number) => 62 - fare * km;
export const FARM = 10;
/** Where homes pay no more than a field, and the city ends. */
export const cityEnd = (fare: number) => (62 - FARM) / fare;

// ---- An office with a span of control ---------------------------------------

/** People on each level, the workers first and the head last. */
export function levelsOf(workers: number, span: number) {
  const all = [workers];
  while (all[all.length - 1] > 1)
    all.push(Math.ceil(all[all.length - 1] / span));
  return all;
}

// ---- Two circles: who needs help, and who gets it ----------------------------

export const twoCircles = (): Draw => [
  circle(250, 200, 165, [], { part: "need" }),
  circle(430, 200, 165, [], { part: "gets", tone: "action" }),
];

// ---- A factory that cleans its water ----------------------------------------

/** Lakh taka a year for cleaning `p` percent of the dirty water. */
export const cleaning = (p: number) => 0.01 * p * p;
/** The harm that is left, when it was `all` without any cleaning. */
export const harmLeft = (p: number, all: number) => all * (1 - p / 100);
export const cleanPlot: Graph = {
  at: [80, 50, 530, 300],
  x: [0, 105],
  y: [0, 145],
};

// ---- A test for a rare disease ----------------------------------------------

/** What a test says about `people`, of whom `sick` percent have the disease. */
export function tested(
  people: number,
  sick: number,
  finds: number,
  clears: number,
) {
  const ill = (people * sick) / 100;
  const well = people - ill;
  const right = (ill * finds) / 100;
  const wrong = (well * (100 - clears)) / 100;
  return { ill, well, right, wrong, sure: (100 * right) / (right + wrong) };
}
