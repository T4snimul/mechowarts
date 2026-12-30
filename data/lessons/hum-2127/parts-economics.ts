import {
  arrow,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";

/** A number that is shown, without the dust of the computer. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/** 12,000 in a sentence, always with the same commas. */
export const money = (value: number, digits = 0) =>
  tidy(value, digits).toLocaleString("en-US", {
    maximumFractionDigits: digits,
  });

/** The same in a formula, where a plain comma would leave a gap. */
export const inMath = (value: number, digits = 0) =>
  money(value, digits).replaceAll(",", "{,}");

// ---- Total demand and total supply ------------------------------------------

/** The price level that a total output meets. `up` lifts the whole curve. */
const demand = (up: number) => (x: number) => 9 - 0.9 * x + up;
const supply = (up: number) => (x: number) => 2 + 0.11 * x * x + up;
/** Where they cross: total output and the price level. */
const cross = (demandUp: number, supplyUp: number): [number, number] => {
  const gap = 7 + demandUp - supplyUp;
  const x = (-0.9 + Math.sqrt(0.81 + 0.44 * gap)) / 0.22;
  return [x, demand(demandUp)(x)];
};
/** The part of a curve that stays below the names above it. */
const falling = (up: number) => ({
  f: demand(up),
  from: up ? 3.1 : 0.3,
  to: up ? 9.2 : 8.7,
});
const rising = (up: number) => ({
  f: supply(up),
  to: Math.sqrt((7.6 - up) / 0.11),
});
const totalsPlot: Graph = {
  at: [90, 44, 500, 306],
  x: [0, 10],
  y: [0, 10],
};

/**
 * Total demand and total supply. The first pair is there from the start. Then
 * one of them moves: demand to the right, or supply to the left.
 * Parts: demand, supply, first, moved, second.
 */
export function totals(moves?: "demand" | "supply" | "back"): Draw {
  const at = placeIn(totalsPlot);
  const start: [number, number] = moves === "back" ? [3, 0] : [0, 0];
  const end: [number, number] =
    moves === "demand" ? [3, 0] : moves === "supply" ? [0, 3] : [0, 0];
  const [x1, y1] = cross(...start);
  const [x2, y2] = cross(...end);
  const guide = (x: number, y: number, part: string): Draw => {
    const [px, py] = at(x, y);
    return [
      path(`M90 ${py}H${px}V350`, { part, dashed: true, tone: "soft" }),
      dot(px, py, { part }),
    ];
  };
  const second = { tone: "action" as const, part: "moved" };
  return [
    graph({
      ...totalsPlot,
      xName: "output",
      yName: "price level",
      curves: [
        { ...falling(start[0]), part: "demand" },
        { ...rising(0), part: "supply" },
        ...(moves === "demand" || moves === "back"
          ? [{ ...falling(end[0]), ...second }]
          : moves === "supply"
            ? [{ ...rising(3), ...second }]
            : []),
      ],
    }),
    text(
      ...at(start[0] ? 9.4 : 8.95, start[0] ? 3.6 : 1.1),
      moves ? "AD_1" : "AD",
      {
        part: "demand",
        at: "start",
      },
    ),
    text(at(8.5, 0)[0], 26, moves === "supply" ? "AS_1" : "AS", {
      part: "supply",
    }),
    guide(x1, y1, "first"),
    text(72, at(0, y1)[1], moves ? "P_1" : "P", { part: "first", at: "end" }),
    text(at(x1, 0)[0], 378, moves ? "Y_1" : "Y", { part: "first" }),
    moves
      ? [
          guide(x2, y2, "second"),
          text(72, at(0, y2)[1], "P_2", {
            part: "second",
            at: "end",
            tone: "action",
          }),
          text(at(x2, 0)[0], 378, "Y_2", { part: "second", tone: "action" }),
        ]
      : [],
    moves === "demand"
      ? [
          text(...at(9.4, 3.6), "AD_2", { ...second, at: "start" }),
          arrow(...at(1.4, 8), ...at(4.1, 8), second),
        ]
      : moves === "back"
        ? [
            text(...at(8.95, 1.1), "AD_2", { ...second, at: "start" }),
            arrow(...at(4.1, 8), ...at(1.4, 8), second),
          ]
        : moves === "supply"
          ? [
              text(at(6.55, 0)[0], 26, "AS_2", second),
              arrow(...at(7.35, 8.4), ...at(5.85, 8.4), second),
            ]
          : [],
  ];
}

/**
 * The same crossing seen from near, for playing: straight lines, and 100 is
 * where the country stood before. A step of demand or supply moves both by 4.
 */
export const totalsAt = (demandStep: number, supplyStep: number) => ({
  prices: 100 + 4 * (demandStep - supplyStep),
  output: 100 + 4 * (demandStep + supplyStep),
});
const near: Graph = {
  at: [110, 44, 440, 306],
  x: [75, 125],
  y: [75, 125],
};
export function totalsNear(demandStep: number, supplyStep: number): Draw {
  const { prices, output } = totalsAt(demandStep, supplyStep);
  const at = placeIn(near);
  const [px, py] = at(output, prices);
  const ad = (up: number) => (x: number) => 200 - x + 8 * up;
  const as = (up: number) => (x: number) => x - 8 * up;
  /** The end of a line at the right, still on the sheet. */
  const end = (f: (x: number) => number, x: number) => at(x, f(x));
  const adEnd = Math.min(122, 118 + 8 * demandStep);
  const asEnd = Math.min(122, 118 + 8 * supplyStep);
  return [
    graph({
      ...near,
      xName: "output",
      yName: "price level",
      xMarks: [100],
      yMarks: [100],
      curves: [
        // They stop before they reach a name.
        { f: ad(0), from: 80, to: 110, dashed: true, tone: "soft" },
        { f: as(0), to: 110, dashed: true, tone: "soft" },
        {
          f: ad(demandStep),
          from: Math.max(75, 80 + 8 * demandStep),
          to: adEnd,
        },
        {
          f: as(supplyStep),
          from: Math.max(75, 75 + 8 * supplyStep),
          to: asEnd,
        },
      ],
    }),
    text(
      end(ad(demandStep), adEnd)[0] + 14,
      end(ad(demandStep), adEnd)[1],
      "AD",
      {
        at: "start",
      },
    ),
    text(
      end(as(supplyStep), asEnd)[0] + 14,
      end(as(supplyStep), asEnd)[1],
      "AS",
      {
        at: "start",
      },
    ),
    dot(px, py, { tone: "action" }),
    path(`M110 ${py}H${px}V350`, { dashed: true, tone: "action" }),
  ];
}

// ---- One market -------------------------------------------------------------

/**
 * Rice in a small town, with invented numbers: tonnes in a week, and taka for
 * a kilogram. `more` tonnes are wanted or brought at every price.
 */
export const wanted = (price: number, more = 0) =>
  Math.max(0, 140 - price + more);
export const brought = (price: number, more = 0) =>
  Math.max(0, 2 * price - 40 + more);
export const ricePlot: Graph = {
  at: [90, 44, 500, 306],
  x: [0, 160],
  y: [0, 100],
};

// ---- What a country can make ------------------------------------------------

/**
 * The most rice (tonnes) beside some machines, when everything is at work.
 * `growth` is a share, such as 0.2 for a fifth more of everything.
 */
export const mostRice = (machines: number, growth = 0) => {
  const share = machines / (60 * (1 + growth));
  return share > 1 ? NaN : 120 * (1 + growth) * Math.sqrt(1 - share * share);
};
export const ppcPlot: Graph = {
  at: [90, 44, 490, 300],
  x: [0, 90],
  y: [0, 170],
};

// ---- What a family spends ---------------------------------------------------

/** Spending in thousand taka: a basic part, and a share of the income. */
export const spent = (income: number, basic = 3, share = 0.75) =>
  basic + share * income;

export const spendingPlot: Graph = {
  at: [90, 44, 440, 306],
  x: [0, 40],
  y: [0, 40],
};
