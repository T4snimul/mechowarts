import { money, tidy } from "@/data/lessons/hum-2127/parts-economics";
import {
  cases,
  costBox,
  cvpChart,
  cvpPlot,
  evenUnits,
  factor,
  fOrA,
  npv,
  npvPlot,
  saw,
} from "@/data/lessons/hum-2127/parts-finance";
import {
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

// ---- Even money against late money ------------------------------------------

const even = [130, 130, 130, 130, 130, 130];
/** Today's value of each payment, in thousand taka. The first is of year 1. */
const today = (rate: number, flows: number[]) =>
  flows.map((flow, i) => flow * factor(rate, i + 1));
const sum = (all: number[]) => all.reduce((one, other) => one + other, 0);
/** Sheet height of an amount, for two bars that share a bottom line. */
const high = (amount: number) => 340 - 0.3 * amount;

// ---- The rate that a machine earns ------------------------------------------

const sawAt = (price: number) => [-price, ...saw.slice(1)];
/** Higher and deeper than in the lesson, because the price can change. */
const sawPlot: Graph = { ...npvPlot, y: [-80, 104] };
const inNpv = placeIn(sawPlot);

// ---- Break-even -------------------------------------------------------------

const profitOf = (
  price: number,
  variable: number,
  fixed: number,
  units: number,
) => ((price - variable) * units) / 1000 - fixed;
const inCvp = placeIn(cvpPlot);

// ---- Variances --------------------------------------------------------------

const variances = (kg: number, price: number) => {
  const byPrice = (cases.price - price) * kg;
  const byUse = (cases.kg - kg) * cases.price;
  return { byPrice, byUse, total: byPrice + byUse };
};
const withLetter = (value: number) =>
  value ? `${money(Math.abs(value))} Tk ${fOrA(value)}` : "0 Tk";

// ---- Make or buy ------------------------------------------------------------

/** What one bracket costs to make, when making gives up some rent. */
const making = (units: number, rent: number) =>
  120 + ((10 + rent) * 1000) / units;
const makeBuy: Graph = {
  at: [100, 44, 440, 300],
  x: [0, 3000],
  y: [100, 200],
};
const inMakeBuy = placeIn(makeBuy);

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "present-value": {
    knobs: [
      {
        id: "rate",
        name: "Discount rate",
        unit: "%",
        from: 5,
        to: 20,
        step: 1,
        start: 14,
      },
      {
        id: "last",
        name: "B pays at the end",
        unit: "thousand Tk",
        from: 700,
        to: 1300,
        step: 10,
        start: 1000,
      },
    ],
    goals: [
      {
        ask: "A pays 130 a year for six years, B pays 1000 at the end. At 14%, A is better. What is the highest whole rate at which B is the better one?",
        hint: "Keep the 1000. A lower rate is kind to late money. Go down until the bar of B is just higher than the bar of A.",
        done: ({ rate, last }) => rate === 9 && last === 1000,
      },
      {
        ask: "The rate is 14% again. How much must B pay at the end to be just as good as A?",
        hint: "Both bars have to be equally high, at about 506. Raise the payment of B.",
        done: ({ rate, last }) => rate === 14 && last === 1110,
      },
      {
        ask: "B pays 1000 again. From which whole rate on do you refuse both projects?",
        hint: "Each project costs 500. Raise the rate until both bars stay below this line.",
        done: ({ rate, last }) => rate === 15 && last === 1000,
      },
    ],
    show: ({ rate, last }) => {
      const parts = today(rate, even);
      const a = sum(parts);
      const b = last * factor(rate, 6);
      let below = 0;
      return {
        label: `Two bars of present value at ${rate} percent, with a line at the cost of 500 thousand taka. A is ${tidy(a, 0)}, made of six payments. B is ${tidy(b, 0)}, one payment.`,
        draw: [
          line(60, 340, 560, 340),
          parts.map((part): Draw => {
            const from = high(below);
            below += part;
            return path(`M110 ${from}V${high(below)}h120V${from}z`, {
              tone: "action",
            });
          }),
          path(`M340 340V${high(b)}h120V340z`, { tone: "action" }),
          text(170, 372, "A, six times"),
          text(400, 372, "B, once"),
          line(60, high(500), 560, high(500), { dashed: true }),
          text(574, high(500), "cost", { at: "start" }),
        ],
        read: [
          ["NPV of A", `${tidy(a - 500, 0)} thousand Tk`],
          ["NPV of B", `${tidy(b - 500, 0)} thousand Tk`],
        ],
      };
    },
  },

  "rate-of-return": {
    knobs: [
      {
        id: "rate",
        name: "Discount rate",
        unit: "%",
        from: 0,
        to: 26,
        step: 0.2,
        start: 6,
      },
      {
        id: "price",
        name: "Price of the machine",
        unit: "thousand Tk",
        from: 170,
        to: 230,
        step: 1,
        start: 200,
      },
    ],
    goals: [
      {
        ask: "The machine of the lesson costs 200 and brings 50, 90, 80 and 50. Find the rate at which its NPV is zero.",
        hint: "Leave the price at 200, and move the rate until the point lies on the axis.",
        done: ({ rate, price }) => price === 200 && Math.abs(rate - 13.2) < 0.3,
      },
      {
        ask: "Your MARR is 18%. How much may this machine cost at most?",
        hint: "Set the rate to 18%. A lower price lifts the whole curve. Stop when the NPV is just not below zero.",
        done: ({ rate, price }) => Math.abs(rate - 18) < 0.05 && price === 181,
      },
      {
        ask: "A seller wants 220. Which rate does the machine still earn?",
        hint: "Set the price to 220. The curve moves down, so it crosses zero further to the left.",
        done: ({ rate, price }) => price === 220 && Math.abs(rate - 8.8) < 0.3,
      },
    ],
    show: ({ rate, price }) => {
      const flows = sawAt(price);
      const value = npv(rate, flows);
      const [x, y] = inNpv(rate, value);
      return {
        label: `Net present value against the rate, for a price of ${price} thousand taka. At ${tidy(rate, 1)} percent it is ${tidy(value, 1)} thousand taka.`,
        draw: [
          graph({
            ...sawPlot,
            yName: "NPV",
            curves: [
              { f: (r) => npv(r, saw), dashed: true, tone: "soft" },
              { f: (r) => npv(r, flows) },
            ],
          }),
          text(616, inNpv(0, 0)[1], "rate", { at: "start" }),
          // Below everything, where no curve comes.
          [10, 20].map((one): Draw => [
            line(...inNpv(one, 0), ...inNpv(one, -80), {
              dashed: true,
              tone: "soft",
            }),
            text(inNpv(one, 0)[0], 378, `${one}%`, { small: true }),
          ]),
          line(x, y, x, inNpv(0, 0)[1], { dashed: true, tone: "action" }),
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["NPV", `${tidy(value, 1)} thousand Tk`],
          ["At this rate", value >= 0 ? "accept" : "reject"],
        ],
      };
    },
  },

  "cost-volume-profit": {
    knobs: [
      {
        id: "units",
        name: "Units sold",
        from: 0,
        to: 1000,
        step: 10,
        start: 800,
      },
      {
        id: "price",
        name: "Price",
        unit: "Tk",
        from: 300,
        to: 440,
        step: 10,
        start: 400,
      },
      {
        id: "variable",
        name: "Variable cost of a unit",
        unit: "Tk",
        from: 160,
        to: 300,
        step: 10,
        start: 240,
      },
    ],
    goals: [
      {
        ask: "The fixed cost is 96 thousand Tk. Leave the price at 400 Tk and the variable cost at 240 Tk. How many units give a profit of 48 thousand Tk?",
        hint: "Each unit leaves 160 Tk. They have to pay 96 + 48 thousand Tk.",
        done: ({ units, price, variable }) =>
          units === 900 && price === 400 && variable === 240,
      },
      {
        ask: "A rival forces your price down to 360 Tk. How many units do you need now, just to break even?",
        hint: "A unit now leaves only 120 Tk. Move the units until the gap between the lines is gone.",
        done: ({ units, price, variable }) =>
          units === 800 && price === 360 && variable === 240,
      },
      {
        ask: "The price stays at 360 Tk. Which variable cost brings the break-even point back to 600 units?",
        hint: "600 units pay 96 thousand Tk only if each leaves 160 Tk.",
        done: ({ price, variable }) => price === 360 && variable === 200,
      },
    ],
    show: ({ units, price, variable }) => {
      const company = { price, variable, fixed: 96 };
      const need = evenUnits(company);
      const profit = tidy(profitOf(price, variable, 96, units), 1);
      const [x, top] = inCvp(units, (price * units) / 1000);
      const [, cost] = inCvp(units, 96 + (variable * units) / 1000);
      return {
        label: `The break-even chart for a price of ${price} and a variable cost of ${variable} taka. With ${units} units the profit is ${profit} thousand taka.`,
        draw: [
          cvpChart(company),
          line(x, 344, x, Math.max(top, cost), { dashed: true, tone: "soft" }),
          line(x, top, x, cost, { tone: "action" }),
          dot(x, top, { tone: "action" }),
          dot(x, cost, { tone: "action" }),
        ],
        read: [
          [
            "Break-even",
            Number.isFinite(need)
              ? `${money(Math.ceil(tidy(need, 6)))} units`
              : "never",
          ],
          [profit < 0 ? "Loss" : "Profit", `${Math.abs(profit)} thousand Tk`],
          [
            "Margin of safety",
            units > need
              ? `${tidy((100 * (units - need)) / units, 1)}%`
              : "none",
          ],
        ],
      };
    },
  },

  "standard-costing": {
    knobs: [
      {
        id: "kg",
        name: "Steel used",
        unit: "kg",
        from: 400,
        to: 800,
        step: 10,
        start: 750,
      },
      {
        id: "price",
        name: "Price of a kg",
        unit: "Tk",
        from: 26,
        to: 52,
        step: 1,
        start: 30,
      },
    ],
    goals: [
      {
        ask: "The cases of the lesson may take 600 kg at 40 Tk. The poor steel needs 750 kg. At which price is the total variance zero?",
        hint: "Keep the 750 kg. The saving in price has to be as big as the waste. Then both areas are equal.",
        done: ({ kg, price }) => kg === 750 && price === 32,
      },
      {
        ask: "Very good steel costs 48 Tk. How little of it must be enough, so that the total is not adverse?",
        hint: "Now the price variance is adverse. Use less steel until the usage variance makes up for it.",
        done: ({ kg, price }) => kg === 500 && price === 48,
      },
      {
        ask: "Make both variances favourable, and together at least 6,000 Tk.",
        hint: "Favourable means below the standard: a price under 40 Tk, and less than 600 kg.",
        done: ({ kg, price }) => {
          const { byPrice, byUse, total } = variances(kg, price);
          return byPrice > 0 && byUse > 0 && total >= 6000;
        },
      },
    ],
    show: ({ kg, price }) => {
      const { byPrice, byUse, total } = variances(kg, price);
      return {
        label: `The standard cost is a box of 600 kilograms by 40 taka, the actual cost one of ${kg} kilograms by ${price} taka. The price variance is ${withLetter(byPrice)}, and the usage variance is ${withLetter(byUse)}.`,
        draw: costBox({ kg, price }),
        read: [
          ["Price", withLetter(byPrice)],
          ["Usage", withLetter(byUse)],
          ["Total", withLetter(total)],
        ],
      };
    },
  },

  "relevant-cost": {
    knobs: [
      {
        id: "units",
        name: "Brackets a year",
        from: 200,
        to: 3000,
        step: 50,
        start: 1000,
      },
      {
        id: "rent",
        name: "Rent for the room",
        unit: "thousand Tk",
        from: 0,
        to: 40,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Nobody wants the room, so its rent is 0. A bracket takes 120 Tk of variable cost, and the tool costs 10 thousand Tk a year. For how many brackets are making and buying equally good?",
        hint: "Making loses its advantage when fewer brackets share the tool. Go down until the point lies on the line of 140 Tk.",
        done: ({ units, rent }) => units === 500 && rent === 0,
      },
      {
        ask: "You need 1000 brackets a year. Which rent for the room makes both choices equally good?",
        hint: "At 1000 brackets, making is 10 Tk cheaper. The lost rent has to eat that up.",
        done: ({ units, rent }) => units === 1000 && rent === 10,
      },
      {
        ask: "Somebody offers 30 thousand Tk of rent a year. How many brackets do you need until making is as good as buying again?",
        hint: "Set the rent to 30. Making now has to spread 40 thousand Tk, and each bracket saves 20 Tk.",
        done: ({ units, rent }) => units === 2000 && rent === 30,
      },
    ],
    show: ({ units, rent }) => {
      const cost = tidy(making(units, rent), 1);
      const [x, y] = inMakeBuy(units, Math.min(cost, 192));
      const buy = inMakeBuy(0, 140)[1];
      const end = inMakeBuy(0, making(3000, rent))[1];
      return {
        label: `Cost of one bracket against the brackets of a year. Buying costs 140 taka. Making ${money(units)} costs ${cost} taka each.`,
        draw: [
          graph({
            ...makeBuy,
            xName: "brackets",
            yName: "Tk each",
            xMarks: [1000, 2000],
            yMarks: [100, 140],
            curves: [
              { f: () => 140, dashed: true },
              {
                f: (n) => making(n, rent),
                // It stops below the name of the axis.
                from: ((10 + rent) * 1000) / 72,
                tone: "action",
              },
            ],
          }),
          text(556, buy, "buy", { at: "start" }),
          text(556, Math.max(end, buy + 34), "make", {
            at: "start",
            tone: "action",
          }),
          line(x, 344, x, y, { dashed: true, tone: "soft" }),
          cost <= 192 ? dot(x, y, { tone: "action" }) : [],
        ],
        read: [
          ["Making", `${cost} Tk each`],
          ["Buying", "140 Tk each"],
          [
            "Better",
            cost === 140 ? "both the same" : cost < 140 ? "make" : "buy",
          ],
        ],
      };
    },
  },
};
