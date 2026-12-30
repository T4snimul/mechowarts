import {
  arrow,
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

// ---- Money over time --------------------------------------------------------

/** What one taka after `years` is worth today, at a rate in percent. */
export const factor = (percent: number, years: number) =>
  (1 + percent / 100) ** -years;

/** The same for one taka at the end of each of the `years`. */
export const series = (percent: number, years: number) =>
  (1 - factor(percent, years)) / (percent / 100);

/** Net present value. The first flow is the one of year 0. */
export const npv = (percent: number, flows: number[]) =>
  flows.reduce((sum, flow, year) => sum + flow * factor(percent, year), 0);

/**
 * The rate in percent that makes the net present value zero, for a price that
 * is paid first and comes back later.
 */
export function irr(flows: number[]) {
  let [low, high] = [0, 1000];
  for (let i = 0; i < 100; i++) {
    const middle = (low + high) / 2;
    if (npv(middle, flows) > 0) low = middle;
    else high = middle;
  }
  return low;
}

/**
 * A cash flow diagram. Money that comes in points up, money that goes out
 * points down, and the year stands on the other side of the line.
 * Parts: y0, y1 and so on, `in` and `out`.
 */
export function cashFlow(
  flows: number[],
  {
    y = 210,
    from = 80,
    to = 570,
    highest = 120,
    /** The amount with the highest arrow, for two diagrams of one scale. */
    most = Math.max(...flows.map(Math.abs)),
    names = [] as (string | undefined)[],
    part = "",
    years = true,
  } = {},
): Draw {
  const gap = (to - from) / (flows.length - 1);
  return [
    line(from - 40, y, to + 34, y, { part }),
    years ? text(676, y, "year", { part, at: "end", small: true }) : [],
    flows.map((flow, year): Draw => {
      const x = from + year * gap;
      const up = flow > 0;
      const look: Look = {
        part: `y${year} ${up ? "in" : "out"} ${part}`.trim(),
        ...(up ? { tone: "action" as const } : {}),
      };
      // Small ones stay long enough to be seen as an arrow.
      const tall = Math.max(34, (Math.abs(flow) / most) * highest);
      const tip = up ? y - tall : y + tall;
      return [
        line(x, y - 7, x, y + 7, { part }),
        years
          ? text(x, up || !flow ? y + 28 : y - 28, String(year), {
              part: look.part,
              small: true,
            })
          : [],
        flow
          ? [
              arrow(x, y, x, tip, look),
              text(
                x,
                up ? tip - 24 : tip + 24,
                names[year] ?? String(Math.abs(flow)),
                look,
              ),
            ]
          : [],
      ];
    }),
  ];
}

// ---- Net present value against the rate -------------------------------------

/** The machine that shows the rate of return, in thousand taka. */
export const saw = [-200, 50, 90, 80, 50];
export const npvPlot: Graph = {
  at: [90, 44, 490, 310],
  x: [0, 26],
  y: [-52, 82],
};

// ---- The break-even chart ---------------------------------------------------

/** A company: price and variable cost of a unit in Tk, fixed cost in 1000 Tk. */
export type Company = { price: number; variable: number; fixed: number };
export const evenUnits = ({ price, variable, fixed }: Company) =>
  price > variable ? (1000 * fixed) / (price - variable) : Infinity;

export const cvpPlot: Graph = {
  at: [90, 44, 410, 300],
  x: [0, 1000],
  y: [0, 440],
};

/**
 * Fixed cost, total cost and sales against the units, in thousand taka, with
 * the point where sales and cost are the same.
 * Parts: fixed, cost, sales, even.
 */
export function cvpChart(company: Company): Draw {
  const { price, variable, fixed } = company;
  const at = placeIn(cvpPlot);
  const cost = (units: number) => fixed + (variable * units) / 1000;
  const sales = (units: number) => (price * units) / 1000;
  /** Each line stops at the top of the chart. */
  const end = (f: (units: number) => number) =>
    f(1000) <= 440 ? 1000 : (1000 * (440 - f(0))) / (f(1000) - f(0));
  // Names stand below each other, also when the lines end close together.
  const [top, bottom] = [
    at(0, sales(end(sales)))[1],
    at(0, cost(end(cost)))[1],
  ];
  const push = Math.max(0, 34 - Math.abs(top - bottom)) / 2;
  const down = top <= bottom ? push : -push;
  const units = evenUnits(company);
  const [x, y] = at(units, sales(units));
  return [
    graph({
      ...cvpPlot,
      yName: "thousand Tk",
      curves: [
        { f: () => fixed, part: "fixed", dashed: true },
        { f: cost, to: end(cost), part: "cost" },
        { f: sales, to: end(sales), part: "sales", tone: "action" },
      ],
    }),
    text(534, 344, "units", { at: "start" }),
    text(514, at(0, fixed)[1], "fixed", { part: "fixed", at: "start" }),
    text(514, bottom + down, "total cost", { part: "cost", at: "start" }),
    text(514, top - down, "sales", {
      part: "sales",
      tone: "action",
      at: "start",
    }),
    units <= 1000
      ? [
          path(`M90 ${y}H${x}V344`, {
            part: "even",
            dashed: true,
            tone: "soft",
          }),
          dot(x, y, { part: "even" }),
        ]
      : [],
  ];
}

// ---- Standard against actual cost -------------------------------------------

/** 200 metal cases may take 600 kg of steel at 40 Tk. */
export const cases = { kg: 600, price: 40 };
/** The letter behind a variance: standard minus actual. */
export const fOrA = (variance: number) =>
  variance > 0 ? "F" : variance < 0 ? "A" : "0";

const boxPlot: Graph = { at: [90, 44, 440, 300], x: [0, 900], y: [0, 58] };

/**
 * The cost as an area: kilograms to the right and the price upwards. The
 * standard is dashed, the actual one teal.
 * Parts: standard, actual, price, usage.
 */
export function costBox(actual: { kg: number; price: number }): Draw {
  const at = placeIn(boxPlot);
  const [sx, sy] = at(cases.kg, cases.price);
  const [ax, ay] = at(actual.kg, actual.price);
  const [apart, below] = [Math.abs(ax - sx) > 30, Math.abs(ay - sy) > 30];
  /** A bit further out when it would touch the 600. */
  const kgAt = Math.abs(ax - sx) > 60 ? ax : sx + (ax > sx ? 60 : -60);
  /** Thin lines across an area. */
  const hatch = (x: number, y: number, w: number, h: number, part: string) => {
    let d = "";
    for (let i = 14; i < w + h; i += 14) {
      const [x1, y1] = i < h ? [x, y + i] : [x + i - h, y + h];
      const [x2, y2] = i < w ? [x + i, y] : [x + w, y + i - w];
      d += `M${x1} ${y1}L${x2} ${y2}`;
    }
    return path(d || "M0 0", { part, tone: "soft" });
  };
  return [
    graph({ ...boxPlot, yName: "Tk per kg", curves: [] }),
    text(566, 344, "kg", { at: "start" }),
    // Price: over the actual kilograms. Usage: at the standard price.
    hatch(90, Math.min(ay, sy), ax - 90, Math.abs(ay - sy), "price"),
    hatch(Math.min(ax, sx), sy, Math.abs(ax - sx), 344 - sy, "usage"),
    path(`M90 ${sy}H${sx}V344`, { part: "standard", dashed: true }),
    path(`M90 ${ay}H${ax}V344`, { part: "actual", tone: "action" }),
    text(76, sy, String(cases.price), {
      part: "standard",
      small: true,
      at: "end",
    }),
    text(sx, 372, String(cases.kg), { part: "standard", small: true }),
    below
      ? text(76, ay, String(actual.price), {
          part: "actual",
          tone: "action",
          small: true,
          at: "end",
        })
      : [],
    Math.abs(ay - sy) > 12
      ? text(Math.max(ax, sx) + 16, (ay + sy) / 2, "price", {
          part: "price",
          at: "start",
        })
      : [],
    Math.abs(ax - sx) > 12
      ? text((ax + sx) / 2, Math.min(ay, sy) - 24, "usage", { part: "usage" })
      : [],
    apart
      ? text(kgAt, 372, String(actual.kg), {
          part: "actual",
          tone: "action",
          small: true,
        })
      : [],
  ];
}
