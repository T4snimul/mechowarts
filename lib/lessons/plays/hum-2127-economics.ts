import {
  brought,
  money,
  mostRice,
  ppcPlot,
  ricePlot,
  spendingPlot,
  spent,
  tidy,
  totalsAt,
  totalsNear,
  wanted,
} from "@/data/lessons/hum-2127/parts-economics";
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
} from "../draw";
import type { Play } from "../types";

const near = (one: number, other: number, by = 1e-6) =>
  Math.abs(one - other) < by;

// ---- What a country can make ------------------------------------------------

const inPpc = placeIn(ppcPlot);

// ---- One bus line -----------------------------------------------------------

/** Passengers a day at a ticket price: 200 at 40 Tk, and 120 at 50 Tk. */
const riders = (price: number) => 520 - 8 * price;
/** The elasticity at one point of this line. */
const answer = (price: number) => (-8 * price) / riders(price);
const bus: Graph = { at: [90, 44, 500, 306], x: [0, 560], y: [0, 70] };
const inBus = placeIn(bus);

// ---- Robots, one more each time ---------------------------------------------

/** What each robot saves in a year, in lakh taka, as in the lesson. */
const saves = [9, 6, 4, 2];
const gain = (robots: number, cost: number) =>
  saves.slice(0, robots).reduce((sum, one) => sum + one, 0) - robots * cost;
const bars: Graph = { at: [90, 44, 490, 306], x: [0, 5], y: [0, 11] };
const inBars = placeIn(bars);

// ---- A deposit --------------------------------------------------------------

/** The rate that it really is in a year, in percent. */
const effective = (rate: number, times: number) =>
  ((1 + rate / 100 / times) ** times - 1) * 100;
const deposit: Graph = { at: [120, 44, 460, 306], x: [0, 10], y: [0, 3800] };
const inDeposit = placeIn(deposit);

/** What the economy does, seen from an index of 100 for both. */
const totalsRead = (prices: number, output: number): [string, string][] => [
  ["Price level", String(tidy(prices))],
  ["Output", String(tidy(output))],
];

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "economics-definition": {
    knobs: [
      { id: "machines", name: "Machines", from: 0, to: 72, step: 3, start: 24 },
      {
        id: "rice",
        name: "Rice",
        unit: "t",
        from: 0,
        to: 150,
        step: 2,
        start: 60,
      },
      {
        id: "growth",
        name: "Growth of labour and capital",
        unit: "%",
        from: 0,
        to: 25,
        step: 5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The country makes 36 machines. How much rice can it make beside them, if nothing lies idle and nothing grows?",
        hint: "Set 36 machines. Then add rice until the point touches the curve.",
        done: ({ machines, rice, growth }) =>
          machines === 36 && rice === 96 && growth === 0,
      },
      {
        ask: "Now it wants 48 machines. Stay on the same curve. How much rice does that cost?",
        hint: "Move to 48 machines. The point is outside now, so take rice away until it lies on the curve.",
        done: ({ machines, rice, growth }) =>
          machines === 48 && rice === 72 && growth === 0,
      },
      {
        ask: "People want both: 48 machines and 96 t of rice. Make that possible.",
        hint: "No point outside the curve can be reached. So the curve itself has to move outwards.",
        done: ({ machines, rice, growth }) =>
          machines === 48 && rice === 96 && mostRice(48, growth / 100) >= 96,
      },
    ],
    show: ({ machines, rice, growth }) => {
      const most = mostRice(machines, growth / 100) || 0;
      const where =
        machines > 60 * (1 + growth / 100) || rice > most + 0.01
          ? "outside, not possible"
          : most - rice < 2
            ? "on the curve, all at work"
            : "inside, something idle";
      const [x, y] = inPpc(machines, rice);
      return {
        label: `A production possibility curve for rice and machines. The point with ${machines} machines and ${rice} tonnes of rice lies ${where}.`,
        draw: [
          graph({
            ...ppcPlot,
            xName: "machines",
            yName: "rice",
            curves: [
              { f: (m) => mostRice(m), to: 60, dashed: growth > 0 },
              ...(growth > 0
                ? [
                    {
                      f: (m: number) => mostRice(m, growth / 100),
                      to: 60 * (1 + growth / 100),
                    },
                  ]
                : []),
            ],
          }),
          path(`M90 ${y}H${x}V344`, { dashed: true, tone: "action" }),
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["The point is", where],
          ["Most rice here", `${tidy(most, 0)} t`],
        ],
      };
    },
  },

  "demand-supply": {
    knobs: [
      {
        id: "price",
        name: "Price",
        unit: "Tk",
        from: 30,
        to: 86,
        step: 2,
        start: 44,
      },
      {
        id: "harvest",
        name: "Supply moves by",
        unit: "t",
        from: -40,
        to: 40,
        step: 10,
        start: 0,
      },
      {
        id: "wish",
        name: "Demand moves by",
        unit: "t",
        from: -40,
        to: 40,
        step: 10,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Rice is cheap, and many go home without it. Leave both curves alone, and find the price at which everybody is served and nothing is left over.",
        hint: "At the right price, wanted and brought are the same. That is where the curves cross.",
        done: ({ price, harvest, wish }) =>
          price === 60 && harvest === 0 && wish === 0,
      },
      {
        ask: "A flood takes away 30 t at every price. Find the new price.",
        hint: "Move supply by -30 t. Then raise the price until nobody is short.",
        done: ({ price, harvest, wish }) =>
          price === 70 && harvest === -30 && wish === 0,
      },
      {
        ask: "The flood is still there, but rice costs 60 Tk again, and nobody is short. What must have happened to demand?",
        hint: "Supply is 30 t smaller. At the old price, people have to want 30 t less, for example because they eat more potatoes.",
        done: ({ price, harvest, wish }) =>
          price === 60 && harvest === -30 && wish === -30,
      },
    ],
    show: ({ price, harvest, wish }) => {
      const at = placeIn(ricePlot);
      const want = wanted(price, wish);
      const have = brought(price, harvest);
      const y = at(0, price)[1];
      const [left, right] = [at(have, 0)[0], at(want, 0)[0]];
      const demand = (q: number) => 140 + wish - q;
      const supply = (q: number) => (q + 40 - harvest) / 2;
      const demandEnd = Math.min(150, 134 + wish);
      const supplyEnd = Math.min(150, 144 + harvest);
      const beyond = Math.max(want, have) > 150;
      return {
        label: `Demand and supply of rice. At ${price} taka, ${want} tonnes are wanted and ${have} are brought.`,
        draw: [
          graph({
            ...ricePlot,
            xName: "tonnes",
            yName: "price",
            curves: [
              {
                f: demand,
                from: Math.max(0, 46 + wish),
                to: demandEnd,
              },
              {
                f: supply,
                from: Math.max(0, harvest - 40),
                to: supplyEnd,
              },
            ],
          }),
          text(...at(demandEnd + 4, demand(demandEnd)), "D", { at: "start" }),
          text(...at(supplyEnd + 4, supply(supplyEnd)), "S", { at: "start" }),
          line(90, y, 560, y, { dashed: true, tone: "action" }),
          have <= 150 ? dot(left, y, { tone: "action" }) : [],
          want <= 150 ? dot(right, y, { tone: "action" }) : [],
          !beyond && Math.abs(right - left) > 24
            ? arrow(left, y, right, y, { tone: "action" })
            : [],
        ],
        read: [
          ["Wanted", `${want} t`],
          ["Brought", `${have} t`],
          want > have
            ? ["Short", `${want - have} t`]
            : want < have
              ? ["Left over", `${have - want} t`]
              : ["Market", "in balance"],
        ],
      };
    },
  },

  "price-elasticity": {
    knobs: [
      {
        id: "price",
        name: "Ticket",
        unit: "Tk",
        from: 10,
        to: 60,
        step: 0.5,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "The bus of the lesson earns 6000 Tk a day at 50 Tk a ticket. Find the price that brings in the most. The box under the point is the money.",
        hint: "Demand is elastic here, so a lower price earns more. Go down until the money stops growing. There the elasticity is -1.",
        done: ({ price }) => near(price, 32.5, 0.6),
      },
      {
        ask: "The demand line is straight, but its elasticity changes. Find a place where 1% more in price loses less than half a percent of the passengers.",
        hint: "You need an elasticity between 0 and -0.5. Look where tickets are cheap and the bus is full.",
        done: ({ price }) => answer(price) > -0.5,
      },
      {
        ask: "Now find the price at which 1% more in price loses 4% of the passengers.",
        hint: "Go up the line. With few passengers and a high price, every change is a big part of the passengers. You need exactly -4.",
        done: ({ price }) => near(answer(price), -4, 0.01),
      },
    ],
    show: ({ price }) => {
      const sold = riders(price);
      const [x, y] = inBus(sold, price);
      return {
        label: `A falling demand line for bus tickets. At ${price} taka, ${sold} tickets are sold. A box under this point shows the money.`,
        draw: [
          graph({
            ...bus,
            xName: "tickets",
            yName: "price",
            curves: [{ f: (q) => 65 - q / 8, to: 520 }],
          }),
          text(...inBus(505, 9), "D", { at: "start" }),
          path(`M90 ${y}H${x}V350`, { tone: "action" }),
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["Tickets", String(sold)],
          ["Elasticity", String(tidy(answer(price)))],
          ["Money", `${money(price * sold)} Tk`],
        ],
      };
    },
  },

  "engineering-economics": {
    knobs: [
      {
        id: "robots",
        name: "Robots you buy",
        from: 0,
        to: 4,
        step: 1,
        start: 1,
      },
      {
        id: "cost",
        name: "Cost of each, a year",
        unit: "lakh Tk",
        from: 1.5,
        to: 10,
        step: 0.5,
        start: 3,
      },
    ],
    goals: [
      {
        ask: "Each robot costs 3 lakh Tk a year. Buy as many as you should.",
        hint: "Buy the next one as long as its bar is higher than the cost line. The gain grows until then.",
        done: ({ robots, cost }) => robots === 3 && cost === 3,
      },
      {
        ask: "Robots get dearer. Find a cost at which only the first one is worth it, and buy just that one.",
        hint: "The cost line has to pass below the first bar and above the second.",
        done: ({ robots, cost }) => robots === 1 && cost > 6 && cost < 9,
      },
      {
        ask: "What may a robot cost, so that you gain from all four? Buy them.",
        hint: "The last robot saves only 2 lakh Tk a year. It has to cost less than that.",
        done: ({ robots, cost }) => robots === 4 && cost < 2,
      },
    ],
    show: ({ robots, cost }) => {
      const y = inBars(0, cost)[1];
      return {
        label: `Four bars for what each robot saves: 9, 6, 4 and 2 lakh taka a year. You buy ${robots}, and a line marks the cost of ${cost} lakh.`,
        draw: [
          graph({
            ...bars,
            xName: "robot",
            yName: "lakh Tk a year",
            curves: [],
          }),
          saves.map((one, i): Draw => {
            const [x, top] = inBars(i + 0.65, one);
            const tone = i < robots ? "action" : "soft";
            return [
              path(`M${x - 34} 350V${top}H${x + 34}V350`, { tone }),
              text(x, 333, String(one), { tone, small: true }),
              text(x, 378, String(i + 1), { tone, small: true }),
            ];
          }),
          line(90, y, 500, y, { dashed: true }),
          text(512, y, "cost", { at: "start" }),
        ],
        read: [
          [
            "The next one",
            robots < 4
              ? `saves ${saves[robots]}, costs ${cost}`
              : "is not there",
          ],
          ["Gain of all", `${tidy(gain(robots, cost))} lakh Tk`],
        ],
      };
    },
  },

  inflation: {
    knobs: [
      {
        id: "demand",
        name: "Total demand moves",
        from: -2,
        to: 2,
        step: 0.5,
        start: 0,
      },
      {
        id: "supply",
        name: "Total supply moves",
        from: -2,
        to: 2,
        step: 0.5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Make demand-pull inflation: the price level at 108, while costs stay as they are.",
        hint: "Costs belong to supply, so leave it at 0. Move demand to the right, which is plus.",
        done: ({ demand, supply }) => demand === 2 && supply === 0,
      },
      {
        ask: "Make the price level 108 again, but now by costs alone. What does the output do this time?",
        hint: "Put demand back to 0. Dear oil moves supply to the left, which is minus.",
        done: ({ demand, supply }) => demand === 0 && supply === -2,
      },
      {
        ask: "Now the dream of every government: an output of 108, and prices still at 100.",
        hint: "Both have to move to the right, and by the same amount.",
        done: ({ demand, supply }) => demand === 1 && supply === 1,
      },
    ],
    show: ({ demand, supply }) => {
      const { prices, output } = totalsAt(demand, supply);
      const kind =
        prices > 100
          ? demand > 0 && supply < 0
            ? "both causes"
            : demand > 0
              ? "demand-pull"
              : "cost-push"
          : prices < 100
            ? "falling prices"
            : "stable prices";
      return {
        label: `Total demand and total supply. The price level is ${prices} and the output is ${output}: ${kind}.`,
        draw: totalsNear(demand, supply),
        read: [...totalsRead(prices, output), ["This is", kind]],
      };
    },
  },

  "interest-rates": {
    knobs: [
      {
        id: "rate",
        name: "Nominal rate",
        unit: "%",
        from: 8,
        to: 13,
        step: 0.1,
        start: 11.5,
      },
      {
        id: "times",
        name: "Added how often a year",
        from: 1,
        to: 12,
        step: 1,
        start: 1,
      },
      { id: "years", name: "Years", from: 1, to: 10, step: 1, start: 5 },
    ],
    goals: [
      {
        ask: "Another bank pays 12% once a year. Your bank promises only 11.5%. How often must it add interest to pay you more than the other?",
        hint: "Keep 11.5%, and add interest more often until the effective rate is above 12%.",
        done: ({ rate, times }) =>
          near(rate, 11.5) && effective(rate, times) > 12,
      },
      {
        ask: "With interest every month, what is the lowest nominal rate that still beats 12% once a year?",
        hint: "Set 12 times a year. Then lower the rate as far as the effective rate stays above 12%.",
        done: ({ rate, times }) => near(rate, 11.4) && times === 12,
      },
      {
        ask: "You get 9%, added every month. After how many full years have 1000 Tk at least doubled for the first time?",
        hint: "The rule of 70 says a bit less than 8 years. Try the years around it.",
        done: ({ rate, times, years }) =>
          near(rate, 9) && times === 12 && years === 8,
      },
    ],
    show: ({ rate, times, years }) => {
      const share = 1 + rate / 100 / times;
      const end = 1000 * share ** (times * years);
      const [x, y] = inDeposit(years, end);
      const double = inDeposit(0, 2000)[1];
      /** One step at every time that interest is added. */
      let stairs = `M${inDeposit(0, 1000).join(" ")}`;
      for (let i = 1; i <= times * years; i++) {
        const [px, py] = inDeposit(i / times, 1000 * share ** i);
        stairs += `H${tidy(px, 1)}V${tidy(py, 1)}`;
      }
      return {
        label: `A deposit of 1000 taka grows in steps, ${times} a year. After ${years} years it is ${money(end)} taka.`,
        draw: [
          graph({
            ...deposit,
            xName: "years",
            yName: "Tk",
            xMarks: [5],
            yMarks: [1000, 2000],
            curves: [],
          }),
          line(120, double, 580, double, { dashed: true, tone: "soft" }),
          path(stairs, { tone: "action" }),
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["Each time", `${tidy(rate / times)}%`],
          ["Effective rate", `${effective(rate, times).toFixed(2)}%`],
          ["1000 Tk become", `${money(end)} Tk`],
        ],
      };
    },
  },

  "saving-investment": {
    knobs: [
      {
        id: "income",
        name: "Income",
        unit: "thousand Tk",
        from: 0,
        to: 36,
        step: 1,
        start: 20,
      },
      {
        id: "basic",
        name: "Basic spending",
        unit: "thousand Tk",
        from: 0,
        to: 6,
        step: 1,
        start: 3,
      },
      { id: "share", name: "MPC", from: 0.5, to: 0.8, step: 0.05, start: 0.75 },
    ],
    goals: [
      {
        ask: "This is the family of the lesson. At which income does it spend all, and save nothing?",
        hint: "Change only the income. You look for the place where both lines meet.",
        done: ({ income, basic, share }) =>
          income === 12 && basic === 3 && near(share, 0.75),
      },
      {
        ask: "It earns 20 thousand Tk, and its basic spending stays 3. Which MPC lets it save 5?",
        hint: "To save 5 of 20, it may spend 15. So 12 are left for the part that grows with the income of 20.",
        done: ({ income, basic, share }) =>
          income === 20 && basic === 3 && near(share, 0.6),
      },
      {
        ask: "The rent rises, and basic spending is now 6. The MPC is 0.75 again. From which income on does the family stop borrowing?",
        hint: "Where all is spent, $6 + 0.75Y = Y$. So a quarter of the income has to pay the 6.",
        done: ({ income, basic, share }) =>
          income === 24 && basic === 6 && near(share, 0.75),
      },
    ],
    show: ({ income, basic, share }) => {
      const at = placeIn(spendingPlot);
      const out = spent(income, basic, share);
      const left = tidy(income - out);
      const [x, y] = at(income, out);
      const [, level] = at(income, income);
      return {
        label: `Spending against income. At an income of ${income} thousand taka, the family spends ${tidy(out)} and saves ${left}.`,
        draw: [
          graph({
            ...spendingPlot,
            xName: "income",
            yName: "spending",
            curves: [
              { f: (v) => v, dashed: true },
              { f: (v) => spent(v, basic, share) },
            ],
          }),
          text(...at(31, 37), "all spent", { at: "end" }),
          text(...at(41, spent(40, basic, share)), "C", { at: "start" }),
          line(x, 350, x, Math.min(y, level), { dashed: true, tone: "soft" }),
          line(x, y, x, level, { tone: "action" }),
          dot(x, y, { tone: "action" }),
          dot(x, level, { tone: "action" }),
        ],
        read: [
          ["Spent", `${tidy(out)} thousand Tk`],
          left < 0
            ? ["Borrowed", `${-left} thousand Tk`]
            : ["Saved", `${left} thousand Tk`],
        ],
      };
    },
  },

  "monetary-policy": {
    knobs: [
      {
        id: "rate",
        name: "Interest of the central bank",
        unit: "%",
        from: 6,
        to: 14,
        step: 1,
        start: 10,
      },
      {
        id: "help",
        name: "Help for supply",
        from: 0,
        to: 2,
        step: 0.5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Dear oil has brought stagflation: prices 108, output 92. Bring the prices back to 100, only with the interest rate.",
        hint: "Dearer loans cut the demand. Look at the output too, because you pay with it.",
        done: ({ rate, help }) => rate === 14 && help === 0,
      },
      {
        ask: "People lose their jobs. Bring the output back to 100, again only with the interest rate.",
        hint: "Cheap loans raise the demand. Now look at the prices.",
        done: ({ rate, help }) => rate === 6 && help === 0,
      },
      {
        ask: "Now bring both back to 100.",
        hint: "The oil has moved supply, so interest can't mend it. Put the rate back to 10%, and help supply.",
        done: ({ rate, help }) => rate === 10 && help === 2,
      },
    ],
    show: ({ rate, help }) => {
      const demand = (10 - rate) / 2;
      const { prices, output } = totalsAt(demand, help - 2);
      return {
        label: `Total demand and total supply after an oil shock. The price level is ${prices} and the output is ${output}. Before the shock, both were 100.`,
        draw: totalsNear(demand, help - 2),
        read: totalsRead(prices, output),
      };
    },
  },
};
