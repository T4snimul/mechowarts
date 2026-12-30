import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";
import { money } from "./parts-economics";

/*
 * All these lessons follow one small business. Nila sells robot kits, and
 * later builds robot cars. In the pictures her amounts are in thousand taka.
 */

/**
 * A table for a question or a marking guide. Numbers get commas, and one that
 * is taken away stands in brackets, as in a real statement.
 */
export const table = (head: string[], rows: (string | number)[][]) =>
  "\n\n" +
  [head, head.map(() => "---"), ...rows]
    .map(
      (row) =>
        `| ${row
          .map((cell) =>
            typeof cell === "string"
              ? cell
              : cell < 0
                ? `(${money(-cell)})`
                : money(cell),
          )
          .join(" | ")} |`,
    )
    .join("\n");

/** What a list of amounts comes to. */
export const total = (rows: (string | number)[][]) =>
  rows.reduce(
    (sum, row) =>
      sum +
      row.reduce<number>(
        (own, cell) => own + (typeof cell === "number" ? cell : 0),
        0,
      ),
    0,
  );

// ---- The accounting equation ------------------------------------------------

export type Pile = [name: string, amount: number, part: string][];

/**
 * What a business has on the left of a seesaw, and whose it is on the right.
 * The piles are drawn to scale, so equal totals are equally high.
 */
export function seesaw(
  left: Pile,
  right: Pile,
  { per = 0.9, names = true } = {},
): Draw {
  const base = 318;
  const pile = (x: number, blocks: Pile, side: string): Draw => {
    let y = base;
    return [
      blocks.map(([name, amount, part]) => {
        const h = amount * per;
        y -= h;
        return h > 0
          ? [
              path(`M${x} ${y}H${x + 210}V${y + h}H${x}z`, { part }),
              // A flat block has no room for words.
              h >= 34
                ? text(x + 105, y + h / 2, `${name} ${amount}`, { part })
                : [],
            ]
          : [];
      }),
      text(
        x + 105,
        y - 24,
        String(blocks.reduce((sum, [, amount]) => sum + amount, 0)),
        { part: side, tone: "action" },
      ),
    ];
  };
  return [
    line(50, base, 630, base),
    path(`M340 ${base}L310 ${base + 52}H370z`),
    pile(95, left, "left"),
    pile(375, right, "right"),
    names
      ? [
          text(200, 356, "Assets", { part: "left" }),
          text(480, 356, "L + OE", { part: "right" }),
        ]
      : [],
  ];
}

// ---- Two sides: a T account, a trial balance, a balance sheet ---------------

export type Row = [
  name: string,
  amount: number | string,
  part: string,
  look?: Look,
];

/**
 * Names and amounts on the left and on the right, under a title and two heads.
 * With `sum` both sides end in it. Parts: head, total, and those of the rows.
 */
export function twoSides(
  heads: [left: string, title: string, right: string],
  left: Row[],
  right: Row[],
  sum?: number | string,
): Draw {
  const [step, first] = [42, 86];
  const count = Math.max(left.length, right.length);
  const below = first + count * step - 14;
  const bottom = sum === undefined ? below : below + 48;
  const side = (from: number, to: number, rows: Row[]) =>
    rows.map(([name, amount, part, look], i) => [
      text(from, first + i * step, name, { part, at: "start", ...look }),
      text(to, first + i * step, String(amount), { part, at: "end", ...look }),
    ]);
  return [
    text(20, 22, heads[0], { part: "head left", at: "start" }),
    text(340, 22, heads[1], { part: "head" }),
    text(660, 22, heads[2], { part: "head right", at: "end" }),
    line(14, 52, 666, 52, { part: "head" }),
    line(340, 52, 340, bottom, { part: "head" }),
    side(20, 322, left),
    side(358, 660, right),
    sum === undefined
      ? []
      : [
          line(230, below, 322, below, { part: "total" }),
          line(568, below, 660, below, { part: "total" }),
          [322, 660].map((x) =>
            text(x, below + 26, String(sum), {
              part: "total",
              at: "end",
              tone: "action",
            }),
          ),
        ],
  ];
}

// ---- The accounting cycle ---------------------------------------------------

/** Its five stages, as parts "1" to "5". The part "again" closes the ring. */
export const cycle: Draw = [
  box(245, 6, 190, 76, "Journal", { part: "1" }),
  arrow(438, 60, 506, 104, { part: "2" }),
  box(480, 108, 190, 76, "Ledger", { part: "2" }),
  arrow(562, 187, 536, 272, { part: "3" }),
  box(395, 276, 190, 90, ["Trial", "balance"], { part: "3" }),
  arrow(392, 321, 292, 321, { part: "4" }),
  box(95, 276, 194, 90, ["Financial", "statements"], { part: "4" }),
  arrow(150, 272, 122, 188, { part: "5" }),
  box(10, 108, 190, 76, "Analysis", { part: "5" }),
  arrow(174, 104, 242, 60, { part: "again", tone: "action", dashed: true }),
  text(340, 172, "every year", { part: "again", tone: "action" }),
  text(340, 208, "again", { part: "again", tone: "action" }),
];

// ---- Bars -------------------------------------------------------------------

export type Bar = {
  name: string;
  part: string;
  /** Where it starts and ends. One that is taken away starts above zero. */
  from?: number;
  to: number;
  /** What is written on it, when that is not its height. */
  words?: string;
  tone?: "ink" | "action";
  dashed?: boolean;
};

/** Bars next to each other on one line, with their names below it. */
export function bars(
  all: Bar[],
  { per, w = 90, base = 330 }: { per: number; w?: number; base?: number },
): Draw {
  const step = 660 / all.length;
  return [
    line(10, base, 670, base),
    all.map(({ name, part, from = 0, to, words, tone, dashed }, i) => {
      const x = 10 + step * i + (step - w) / 2;
      const [top, foot] = [base - to * per, base - from * per];
      const look = { part, tone };
      return [
        path(`M${x} ${foot}V${top}H${x + w}V${foot}z`, { ...look, dashed }),
        text(x + w / 2, top - 22, words ?? String(to - from), look),
        text(x + w / 2, base + 28, name, { ...look, small: true }),
      ];
    }),
  ];
}

// ---- Cost and quantity ------------------------------------------------------

/** The workshop: rent for a month, and parts for one robot car, in taka. */
export const RENT = 40000;
export const PARTS = 500;

/**
 * One cost seen twice: for all cars together, and for one car. The parts are
 * "all" and "each". A dot shows where `cars` of them are built.
 */
export function twice({
  fixed,
  variable,
  cars,
  allMarks = [],
  eachMarks = [],
  top = [120000, 1200],
}: {
  fixed?: number;
  variable?: number;
  cars?: number[];
  allMarks?: number[];
  eachMarks?: number[];
  /** The highest cost on each graph. */
  top?: [all: number, each: number];
}): Draw {
  const all: Graph = { at: [106, 74, 190, 236], x: [0, 220], y: [0, top[0]] };
  const each: Graph = { at: [446, 74, 190, 236], x: [0, 220], y: [0, top[1]] };
  const cost = (one: number) => (fixed ?? 0) + (variable ?? 0) * one;
  const share = (one: number) => cost(one) / one;
  const marks = (values: number[]) =>
    values.map((value): [number, string] => [value, money(value)]);
  // One car alone would carry the whole rent, far above the sheet.
  const from = fixed ? Math.max(8, fixed / (top[1] - (variable ?? 0))) : 1;
  const side = (
    plot: Graph,
    f: (one: number) => number,
    part: string,
    name: string,
    yMarks: number[],
    start: number,
    /** What it would be without the other cost. */
    base: number,
  ): Draw => {
    const at = placeIn(plot);
    const [left, , w] = plot.at!;
    return [
      graph({
        ...plot,
        xMarks: [100, 200],
        yMarks: marks(yMarks),
        curves: [
          ...(fixed && variable
            ? [{ f: () => base, to: 210, dashed: true, part }]
            : []),
          { f, from: start, to: 210, part, tone: "action" },
        ],
      }),
      text(left + w / 2, 16, name, { part }),
      text(left + w / 2, 382, "cars", { part, small: true }),
      (cars ?? []).map((one) => {
        const [x, y] = at(one, f(one));
        return [
          path(`M${left} ${y}H${x}V310`, { part, dashed: true, tone: "soft" }),
          dot(x, y, { part, tone: "action" }),
        ];
      }),
    ];
  };
  return [
    side(all, cost, "all", "all cars, Tk", allMarks, 0, fixed ?? 0),
    side(each, share, "each", "one car, Tk", eachMarks, from, variable ?? 0),
  ];
}

// ---- The cost statement -----------------------------------------------------

/** From the material in the store to the sales, one subtotal after another. */
export function costSheet(given: {
  rmOpen: number;
  bought: number;
  rmClose: number;
  labour: number;
  direct: number;
  /** Factory overhead in percent of direct labour. */
  rate: number;
  wipOpen: number;
  wipClose: number;
  fgOpen: number;
  fgClose: number;
  office: number;
  selling: number;
  /** In percent on the total cost. */
  profit: number;
}) {
  const used = given.rmOpen + given.bought - given.rmClose;
  const prime = used + given.labour + given.direct;
  const overhead = (given.labour * given.rate) / 100;
  const works = prime + overhead;
  const made = works + given.wipOpen - given.wipClose;
  const sold = made + given.fgOpen - given.fgClose;
  const total = sold + given.office + given.selling;
  const gain = (total * given.profit) / 100;
  const sales = total + gain;
  return { used, prime, overhead, works, made, sold, total, gain, sales };
}

/** The year of Nila's workshop, in thousand taka. */
export const workshop = {
  rmOpen: 10,
  bought: 120,
  rmClose: 20,
  labour: 60,
  direct: 10,
  rate: 50,
  wipOpen: 15,
  wipClose: 25,
  fgOpen: 20,
  fgClose: 40,
  office: 25,
  selling: 15,
  profit: 25,
};
