import {
  bars,
  costSheet,
  PARTS,
  seesaw,
  twice,
  twoSides,
  workshop,
} from "@/data/lessons/hum-2127/parts-accounting";
import { money, tidy } from "@/data/lessons/hum-2127/parts-economics";
import type { Play } from "../types";

// ---- The shop, in thousand taka ---------------------------------------------

const OWN = 200;

/** Her year as in the lesson, with another stock, wear or drawings. */
const year = (stock: number, wear: number, drawings: number) => {
  const cost = 80 - stock;
  const furniture = tidy(60 * (1 - wear / 100));
  const profit = 120 - cost - 20 - 5 - (60 - furniture);
  const cash = 156 - drawings;
  return {
    cost,
    furniture,
    profit,
    cash,
    sum: cash + 30 + stock + 4 + furniture,
  };
};

/** What one car costs: its parts, and its share of the rent. */
const oneCar = (cars: number, rent: number) => (rent * 1000) / cars + PARTS;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "accounting-equation": {
    knobs: [
      {
        id: "loan",
        name: "Bank loan",
        unit: "thousand Tk",
        from: 0,
        to: 160,
        step: 20,
        start: 0,
      },
      {
        id: "machine",
        name: "Machine for cash",
        unit: "thousand Tk",
        from: 0,
        to: 160,
        step: 20,
        start: 0,
      },
      {
        id: "rent",
        name: "Rent paid in cash",
        unit: "thousand Tk",
        from: 0,
        to: 40,
        step: 10,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Nila has only 200,000 Tk of her own. Give the shop assets of 300,000 Tk.",
        hint: "Someone else has to bring the rest. What he brings also stands on the right side, as a liability.",
        done: ({ loan, rent }) => OWN + loan - rent === 300,
      },
      {
        ask: "Now buy a machine for 120,000 Tk. Look at both totals while you do it.",
        hint: "Only the left side changes inside: cash turns into a machine. Both totals stay where they are.",
        done: ({ machine }) => machine === 120,
      },
      {
        ask: "Something makes Nila's own part shrink to 170,000 Tk, while the loan stays the same. What is it?",
        hint: "Her part falls with every expense. Neither the loan nor the machine can do that.",
        done: ({ rent }) => rent === 30,
      },
    ],
    show: ({ loan, machine, rent }) => {
      const cash = OWN + loan - machine - rent;
      const sum = cash + machine;
      return {
        label: `A seesaw in balance. On the left, cash of ${cash} and a machine of ${machine}. On the right, a loan of ${loan} and the owner with ${OWN - rent}. Both sides come to ${sum}.`,
        draw: seesaw(
          [
            ["Cash", cash, "left"],
            ["Machine", machine, "left"],
          ],
          [
            ["Nila", OWN - rent, "right"],
            ["Loan", loan, "right"],
          ],
          { per: 0.7 },
        ),
        read: [
          ["Assets", `${cash} + ${machine} = ${sum}`],
          ["L + OE", `${loan} + ${OWN - rent} = ${loan + OWN - rent}`],
        ],
      };
    },
  },

  "financial-statements": {
    knobs: [
      {
        id: "stock",
        name: "Closing stock",
        unit: "thousand Tk",
        from: 0,
        to: 60,
        step: 5,
        start: 20,
      },
      {
        id: "wear",
        name: "Depreciation of furniture",
        unit: "%",
        from: 0,
        to: 50,
        step: 5,
        start: 10,
      },
      {
        id: "drawings",
        name: "Drawings",
        unit: "thousand Tk",
        from: 0,
        to: 36,
        step: 6,
        start: 6,
      },
    ],
    goals: [
      {
        ask: "Nila counts her shelf again, and the net profit turns out to be 44,000 Tk instead of 29,000. How big is the closing stock?",
        hint: "What is still on the shelf was not sold. So each thousand more there makes the cost of goods sold a thousand smaller.",
        done: ({ stock, wear }) => stock === 35 && wear === 10,
      },
      {
        ask: "Keep this stock. How fast must the furniture wear out so that the profit is back at 29,000 Tk?",
        hint: "The profit has to fall by 15,000 Tk. That is a quarter of the furniture, on top of the 10% you have already.",
        done: ({ stock, wear }) => stock === 35 && wear === 35,
      },
      {
        ask: "Now let both totals fall by 12,000 Tk more, without changing the profit.",
        hint: "Money that the owner takes for herself is no expense. It makes cash and her own part smaller.",
        done: ({ stock, wear, drawings }) =>
          stock === 35 && wear === 35 && drawings === 18,
      },
    ],
    show: ({ stock, wear, drawings }) => {
      const { cost, furniture, profit, cash, sum } = year(
        stock,
        wear,
        drawings,
      );
      const live = { tone: "action" as const };
      return {
        label: `The balance sheet. Assets: cash ${cash}, debtors 30, stock ${stock}, rent ahead 4, furniture ${furniture}. On the other side: creditors 30, salary due 5, capital 200, ${profit < 0 ? `less a loss of ${-profit}` : `plus a profit of ${profit}`}, less drawings of ${drawings}. Both sides come to ${sum}.`,
        draw: twoSides(
          ["Assets", "31 Dec", "L + OE"],
          [
            ["Cash", cash, "left", live],
            ["Debtors", 30, "left"],
            ["Stock", stock, "left", live],
            ["Rent ahead", 4, "left"],
            ["Furniture", furniture, "left", live],
          ],
          [
            ["Creditors", 30, "right"],
            ["Salary due", 5, "right"],
            ["Capital", 200, "right"],
            profit < 0
              ? ["- loss", `(${-profit})`, "right", live]
              : ["+ profit", profit, "right", live],
            ["- drawings", `(${drawings})`, "right", live],
          ],
          sum,
        ),
        read: [
          ["Cost of goods sold", String(cost)],
          profit < 0
            ? ["Net loss", String(-profit)]
            : ["Net profit", String(profit)],
          ["Both sides", String(sum)],
        ],
      };
    },
  },

  "cost-classes": {
    knobs: [
      {
        id: "cars",
        name: "Cars in a month",
        from: 50,
        to: 200,
        step: 5,
        start: 50,
      },
      {
        id: "rent",
        name: "Rent of the workshop",
        unit: "thousand Tk",
        from: 20,
        to: 60,
        step: 5,
        start: 40,
      },
    ],
    goals: [
      {
        ask: "The rent is 40,000 Tk, and the parts cost 500 Tk for each car. How many cars must Nila build so that one car costs 900 Tk?",
        hint: "Then 400 Tk of rent are left for each car. How many cars share 40,000 Tk like that?",
        done: ({ cars, rent }) => cars === 100 && rent === 40,
      },
      {
        ask: "The rent rises to 50,000 Tk. How many cars does she need now for the same 900 Tk?",
        hint: "Each car may still carry 400 Tk of rent. Share 50,000 Tk that way.",
        done: ({ cars, rent }) => cars === 125 && rent === 50,
      },
      {
        ask: "With 200 cars, one car should cost 650 Tk. Which rent can she pay?",
        hint: "Each car carries 150 Tk of rent, and there are 200 cars. However many she builds, it never costs less than the 500 Tk of parts.",
        done: ({ cars, rent }) => cars === 200 && rent === 30,
      },
    ],
    show: ({ cars, rent }) => {
      const all = rent * 1000 + PARTS * cars;
      const one = oneCar(cars, rent);
      return {
        label: `Two graphs. All ${cars} cars together cost ${money(all)} taka, on a line that starts at the rent. One car costs ${money(one)} taka, on a curve that falls towards the 500 taka of its parts.`,
        draw: twice({
          fixed: rent * 1000,
          variable: PARTS,
          cars: [cars],
          allMarks: [rent * 1000],
          eachMarks: [PARTS],
          top: [180000, 1800],
        }),
        read: [
          ["Rent for one car", `${money(one - PARTS)} Tk`],
          ["One car", `${money(one)} Tk`],
          ["All cars", `${money(all)} Tk`],
        ],
      };
    },
  },

  "cost-sheet": {
    knobs: [
      {
        id: "left",
        name: "Finished cars left at the end",
        unit: "thousand Tk",
        from: 0,
        to: 60,
        step: 5,
        start: 40,
      },
      {
        id: "labour",
        name: "Direct labour",
        unit: "thousand Tk",
        from: 40,
        to: 100,
        step: 10,
        start: 60,
      },
      {
        id: "profit",
        name: "Profit on total cost",
        unit: "%",
        from: 5,
        to: 50,
        step: 5,
        start: 10,
      },
    ],
    goals: [
      {
        ask: "At the start of the year, finished cars for 20,000 Tk stood on the shelf. What must be left at the end so that the cost of goods sold equals the cost of goods made?",
        hint: "The two differ only by the shelf. If it is as full as before, nothing is added and nothing is taken off.",
        done: ({ left }) => left === 20,
      },
      {
        ask: "Labour gets dearer, and the works cost rises to 240,000 Tk. How big is the direct labour now?",
        hint: "Factory overhead is half of direct labour. So 10 more of labour make the works cost 15 higher.",
        done: ({ labour }) => labour === 80,
      },
      {
        ask: "Nila wants a fifth of the sales as profit. What is that as a percentage of the cost?",
        hint: "If one part of five is profit, the cost has four parts. So the profit is one quarter of the cost.",
        done: ({ profit }) => profit === 25,
      },
    ],
    show: ({ left, labour, profit }) => {
      const s = costSheet({ ...workshop, fgClose: left, labour, profit });
      const shown = [
        ["used", s.used],
        ["prime", s.prime],
        ["works", s.works],
        ["made", s.made],
        ["sold", s.sold],
        ["total", s.total],
        ["sales", s.sales],
      ] as const;
      return {
        label: `A staircase of costs in thousand taka: ${shown.map(([name, value]) => `${name} ${tidy(value, 0)}`).join(", ")}.`,
        draw: bars(
          shown.map(([name, value], i) => ({
            name,
            part: name,
            to: value,
            words: String(tidy(value, 0)),
            tone: i % 2 ? "action" : "ink",
          })),
          { per: 0.52, w: 70 },
        ),
        read: [
          ["Works cost", String(tidy(s.works, 1))],
          ["Cost of goods sold", String(tidy(s.sold, 1))],
          [
            "Profit",
            `${tidy(s.gain, 1)}, ${tidy((100 * s.gain) / s.sales, 1)}% of sales`,
          ],
        ],
      };
    },
  },
};
