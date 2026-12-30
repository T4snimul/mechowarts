import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** A number that is shown, without the dust of the computer. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/** 12,000 in a sentence, always with the same commas. */
export const money = (value: number) =>
  tidy(value, 0).toLocaleString("en-US", { maximumFractionDigits: 0 });
/** The same in a formula, where a plain comma would leave a gap. */
export const inMath = (value: number) => money(value).replaceAll(",", "{,}");

/** An arrow whose line is dashed and whose head is not, as UML draws it. */
export function dashedArrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look: Look = {},
): Draw {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${x2 - 15 * Math.cos(angle + turn)} ${y2 - 15 * Math.sin(angle + turn)}`;
  return [
    line(x1, y1, x2, y2, { ...look, dashed: true }),
    path(`M${wing(0.45)}L${x2} ${y2}L${wing(-0.45)}`, look),
  ];
}

// ---- UML -------------------------------------------------------------------

/** A stick figure, 90 high, with its name below the feet. */
export const actor = (
  x: number,
  y: number,
  name: string,
  look: Look = {},
): Draw => [
  circle(x, y + 14, 13, [], look),
  path(
    `M${x} ${y + 27}v32M${x - 22} ${y + 39}h44M${x} ${y + 59}l-18 30M${x} ${y + 59}l18 30`,
    look,
  ),
  text(x, y + 110, name, look),
];

/** A use case. */
export const oval = (
  x: number,
  y: number,
  rx: number,
  ry: number,
  words: string,
  look: Look = {},
): Draw => [
  path(
    `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`,
    look,
  ),
  text(x, y, words, look),
];

// ---- Flow graphs -----------------------------------------------------------

export type Spot = [x: number, y: number];
const NODE = 24;

/** The nodes of a flow graph, numbered from 1. */
export const nodes = (spots: Spot[], parts: string[] = []) =>
  spots.map(([x, y], i) =>
    circle(x, y, NODE, String(i + 1), { part: parts[i] }),
  );

/** A straight edge from the rim of one node to the rim of another. */
export function edge(
  [x1, y1]: Spot,
  [x2, y2]: Spot,
  look?: Look,
  r = NODE,
): Draw {
  const far = Math.hypot(x2 - x1, y2 - y1);
  const [dx, dy] = [(x2 - x1) / far, (y2 - y1) / far];
  return arrow(
    x1 + dx * r,
    y1 + dy * r,
    x2 - dx * (r + 2),
    y2 - dy * (r + 2),
    look,
  );
}

/** The program that fills a tank: a loop with one decision in it. */
const tankSpots: Spot[] = [
  [270, 26],
  [270, 108],
  [270, 190],
  [165, 268],
  [375, 268],
  [270, 346],
  [530, 108],
];
/** Its edges, each with the basis paths that use it. */
const tankEdges: [from: number, to: number, paths: string][] = [
  [1, 2, "p1 p2 p3"],
  [2, 7, "p1 p2 p3"],
  [2, 3, "p2 p3"],
  [3, 4, "p2"],
  [3, 5, "p3"],
  [4, 6, "p2"],
  [5, 6, "p3"],
  [6, 2, "p2 p3"],
];
const tankNodes = [
  "p1 p2 p3",
  "p1 p2 p3 pred",
  "p2 p3 pred",
  "p2",
  "p3",
  "p2 p3",
  "p1 p2 p3",
];
/**
 * Its flow graph. Parts: "nodes", "edges", "pred", "regions", and "p1" to "p3"
 * for the basis paths. Or give what ran, such as "1-2" and "2-7".
 */
export function tankGraph(ran?: string[]): Draw {
  const look = (from: number, to: number, part: string): Look => {
    if (!ran) return { part };
    const on = ran.includes(`${from}-${to}`);
    return { tone: on ? "action" : "soft" };
  };
  return [
    tankEdges.map(([from, to, paths]) => {
      const own = look(from, to, `${paths} edges`);
      // The way back of the loop goes around on the left.
      return from === 6
        ? path("M246 346H60V108H242M227 99L242 108L227 117", own)
        : edge(tankSpots[from - 1], tankSpots[to - 1], own);
    }),
    tankSpots.map(([x, y], i) => {
      const on = ran?.some((one) => one.split("-").includes(String(i + 1)));
      return circle(
        x,
        y,
        NODE,
        String(i + 1),
        ran
          ? { tone: on ? "action" : "soft" }
          : { part: `${tankNodes[i]} nodes` },
      );
    }),
    ran
      ? []
      : [
          text(270, 268, "R1", { part: "regions", tone: "action" }),
          text(130, 180, "R2", { part: "regions", tone: "action" }),
          text(560, 270, "R3", { part: "regions", tone: "action" }),
        ],
  ];
}

// ---- Networks of tasks -----------------------------------------------------

export type Job = { name: string; days: number; after: string[] };
export type Dates = {
  es: number;
  ef: number;
  ls: number;
  lf: number;
  slack: number;
};

/**
 * Forward through the network and back again. Each task stands behind those
 * that it waits for.
 */
export function plan(jobs: Job[]) {
  const dates: Record<string, Dates> = {};
  for (const { name, days, after } of jobs) {
    const es = Math.max(0, ...after.map((one) => dates[one].ef));
    dates[name] = { es, ef: es + days, ls: 0, lf: 0, slack: 0 };
  }
  const end = Math.max(...jobs.map(({ name }) => dates[name].ef));
  for (const { name, days } of jobs.toReversed()) {
    const next = jobs.filter(({ after }) => after.includes(name));
    const lf = Math.min(end, ...next.map((one) => dates[one.name].ls));
    const own = dates[name];
    Object.assign(own, { ls: lf - days, lf, slack: lf - days - own.es });
  }
  return { dates, end };
}

/** Six tasks, for the lesson about schedules and its play. */
export const robotJobs = (b = 5, c = 3, e = 5): Job[] => [
  { name: "A", days: 2, after: [] },
  { name: "B", days: b, after: ["A"] },
  { name: "C", days: c, after: ["A"] },
  { name: "D", days: 4, after: ["B", "C"] },
  { name: "E", days: e, after: ["C"] },
  { name: "F", days: 2, after: ["D", "E"] },
];

const [W, ROW] = [126, 34];
const places: Record<string, Spot> = {
  A: [4, 150],
  B: [187, 30],
  C: [187, 270],
  D: [370, 30],
  E: [370, 270],
  F: [550, 150],
};

/**
 * The six tasks as boxes with arrows. On top: earliest start, days, earliest
 * finish. Below: latest start, slack, latest finish. Parts: the letter of each
 * task, "early", "late", "slack", and "crit" for the critical path.
 */
export function network(jobs: Job[]): Draw {
  const { dates } = plan(jobs);
  const free = (name: string) => dates[name].slack === 0;
  return [
    jobs.flatMap(({ name, after }) =>
      after.map((from) => {
        const [x1, y1] = places[from];
        const [x2, y2] = places[name];
        // Both ends can be critical while the way between them is not.
        const crit =
          free(from) && free(name) && dates[from].ef === dates[name].es;
        return arrow(x1 + W + 2, y1 + ROW * 1.5, x2 - 3, y2 + ROW * 1.5, {
          part: crit ? "crit link" : "link",
          tone: crit ? "action" : "ink",
        });
      }),
    ),
    jobs.map(({ name, days }) => {
      const [x, y] = places[name];
      const { es, ef, ls, lf, slack } = dates[name];
      const crit = slack === 0;
      const tone = crit ? ("action" as const) : ("ink" as const);
      const own = crit ? `${name} crit` : name;
      const cell = (column: number, row: number, value: number, part: string) =>
        text(x + W * ((column + 0.5) / 3), y + ROW * (row + 0.5), `${value}`, {
          small: true,
          part: `${own} ${part}`,
          tone,
        });
      return [
        path(
          `M${x} ${y}h${W}v${ROW * 3}h${-W}zm0 ${ROW}h${W}m${-W} ${ROW}h${W}M${x + W / 3} ${y}v${ROW}m0 ${ROW}v${ROW}M${x + (2 * W) / 3} ${y}v${ROW}m0 ${ROW}v${ROW}`,
          { part: `${own} frame`, tone },
        ),
        text(x + W / 2, y + ROW * 1.5, name, { part: `${own} frame`, tone }),
        cell(0, 0, es, "early"),
        cell(1, 0, days, "early"),
        cell(2, 0, ef, "early"),
        cell(0, 2, ls, "late"),
        cell(1, 2, slack, "late slack"),
        cell(2, 2, lf, "late"),
      ];
    }),
  ];
}

// ---- Estimating ------------------------------------------------------------

/** The constants of Basic COCOMO, by class of project. */
export const cocomo = {
  organic: { a: 2.4, b: 1.05, c: 2.5, d: 0.38 },
  semidetached: { a: 3.0, b: 1.12, c: 2.5, d: 0.35 },
  embedded: { a: 3.6, b: 1.2, c: 2.5, d: 0.32 },
};
export type Class = keyof typeof cocomo;

/** Effort in person-months, time in months, and the people on average. */
export function estimate(kind: Class, kloc: number, times = 1) {
  const { a, b, c, d } = cocomo[kind];
  const effort = a * kloc ** b * times;
  const months = c * effort ** d;
  return { effort, months, people: effort / months };
}
