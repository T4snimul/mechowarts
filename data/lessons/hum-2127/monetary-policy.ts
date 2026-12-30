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
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { totals } from "./parts-economics";

/** The central bank sells bonds, and money leaves the banks. */
const bonds: Draw = [
  box(10, 130, 190, 120, ["central", "bank"], { part: "all" }),
  box(480, 130, 190, 120, ["banks"], { part: "all" }),
  arrow(204, 160, 476, 160, { part: "bonds" }),
  text(340, 130, "bonds", { part: "bonds" }),
  arrow(476, 220, 204, 220, { part: "money", tone: "action" }),
  text(340, 252, "money", { part: "money", tone: "action" }),
  arrow(575, 254, 575, 316, { part: "less" }),
  text(575, 344, "fewer loans", { part: "less" }),
];

/** What crosses the border of Bangladesh. */
const link: Draw = [
  box(10, 130, 210, 150, "Bangladesh", { part: "all" }),
  box(500, 130, 170, 150, "world", { part: "all" }),
  arrow(224, 165, 496, 165, { part: "out" }),
  text(360, 135, "clothes, work", { part: "out" }),
  arrow(496, 245, 224, 245, { part: "in", tone: "action" }),
  text(360, 277, "fuel, cotton,", { part: "in", tone: "action" }),
  text(360, 309, "machines", { part: "in", tone: "action" }),
  path("M585 126V60H115V126M106 112L115 126L124 112", {
    part: "ideas",
    dashed: true,
  }),
  text(350, 30, "money, know-how, risk", { part: "ideas" }),
];

const goods: Graph = { at: [140, 44, 430, 300], x: [0, 100], y: [0, 100] };
const at = placeIn(goods);
const wanted = (price: number) => (90 - price) / 0.8;
const made = (price: number) => (price - 15) / 0.8;
const level = (price: number, name: string, part: string, teal: boolean) => {
  const [x1, y] = at(made(price), price);
  const [x2] = at(wanted(price), price);
  const tone = teal ? ("action" as const) : ("ink" as const);
  return [
    line(140, y, 570, y, { part, dashed: true, tone }),
    arrow(x1, y, x2, y, { part, tone }),
    arrow(x2, y, x1, y, { part, tone }),
    dot(x1, y, { part, tone }),
    dot(x2, y, { part, tone }),
    text(126, y, name, { part, tone, at: "end", small: true }),
  ];
};

const lesson: Lesson = {
  id: "monetary-policy",
  course: "Hum 2127",
  title: "Monetary and trade policy",
  topics: [
    "Monetary policy",
    "Trade policy and their relative applicability in Bangladesh",
  ],
  asked:
    "In four of the ten finals we have, once each: what a central bank does (6 marks), how to control inflation (4), tools against stagflation (4) and why links to other countries matter (3).",
  recap: "write",
  stages: {
    jobs: {
      points: [
        "It issues the notes",
        "It is the bank of the state",
        "It is the bank of all banks, and lends when nobody else does",
        "It keeps the foreign reserves, and watches the value of the taka",
        "It controls money and loans",
      ],
    },
    bonds: {
      label:
        "The central bank gives bonds to the banks, and the banks pay with money. So the banks have less to lend.",
      draw: bonds,
    },
    tools: {
      head: ["Tool", "Against inflation", "Against a slump"],
      rows: [
        ["Interest rate", "raise it", "cut it"],
        ["Bank reserves", "more", "less"],
        ["Government bonds", "sell", "buy"],
        ["Name", "tight", "easy"],
      ],
    },
    stuck: {
      label:
        "Stagflation. Total supply has moved to the left. The price level is higher and output is lower.",
      draw: totals("supply"),
    },
    mix: {
      head: ["Tool", "Reason"],
      rows: [
        [
          "Help supply: energy, seeds, repairs",
          "brings prices down and jobs back",
        ],
        ["Lower duty on fuel and parts", "costs fall"],
        ["Tight money, but with care", "stops the wage and price spiral"],
        ["Help for poor families", "they suffer most"],
      ],
    },
    link: {
      label:
        "Bangladesh sells clothes and work to the world, and buys fuel, cotton and machines. Money, know-how and also risk come in.",
      draw: link,
    },
    tariff: {
      label:
        "The market of a good that is also imported. At the world price the country makes little and imports a lot. A tariff lifts the price. The country then makes more, buys less, and imports less.",
      draw: [
        graph({
          ...goods,
          xName: "quantity",
          yName: "price",
          curves: [
            { f: (q) => 90 - 0.8 * q, to: 100, part: "market" },
            { f: (q) => 15 + 0.8 * q, to: 95, part: "market" },
          ],
        }),
        text(...at(102, 13), "D", { part: "market", at: "start" }),
        text(...at(97, 92), "S", { part: "market", at: "start" }),
        level(26, "world", "before", false),
        level(42, "+ tariff", "after", true),
      ],
    },
    trade: {
      head: ["Tool", "What it does", "Who gains"],
      rows: [
        ["Tariff", "a tax on imports", "our makers, the state"],
        ["Quota", "a limit on the amount", "our makers, importers"],
        ["Help for exports", "duty-free inputs, cheap loans", "exporters"],
      ],
    },
    fit: {
      head: ["Policy", "Why it fits here", "Its limit here"],
      rows: [
        ["Monetary", "firms borrow from banks", "cash, dear imports"],
        ["Trade", "factories buy and sell abroad", "one main export"],
      ],
    },
    write: {
      steps: [
        "Central bank: five functions, a line each",
        "Three tools: interest, reserves, bonds. Tight or easy",
        "Stagflation: help supply first, and say why",
        "Tariff against quota, with the graph",
        "Bangladesh: one reason for it, and one limit",
      ],
    },
  },
  scenes: [
    {
      id: "jobs",
      title: "The bank of the banks",
      lines: [
        {
          say: "You can't open an account at Bangladesh Bank. It is the central bank. Its customers are the state and the other banks.",
          cue: "jobs:3",
        },
        {
          say: "It issues the notes, and it keeps the foreign money that the country needs for its imports.",
          cue: "jobs:4",
        },
        {
          say: "Its biggest job is monetary policy: to steer how much money there is, and what a loan costs.",
          cue: "jobs:5",
        },
      ],
    },
    {
      id: "tools",
      title: "Three tools",
      lines: [
        {
          say: "Say that prices rise too fast. The central bank takes more interest from the banks. Loans get dearer, and people spend less.",
          cue: "tools:1",
        },
        {
          say: "Or it tells banks to keep more in reserve. Then less is left to lend.",
          cue: "tools:2",
        },
        {
          say: "Or it sells government bonds. The banks pay for them, and this money is gone from the market.",
          cue: "bonds:all,bonds,money,less",
        },
        {
          say: "All this is tight policy. In a slump it does the reverse, and we call it easy policy.",
          cue: "tools:4",
        },
      ],
      stop: {
        question: "The central bank buys government bonds. What follows?",
        choices: [
          "Banks have less money, so loans get dearer",
          "Banks have more money, so they lend more easily",
          "The state has to raise taxes",
          "Prices fall at once",
        ],
        answer: 1,
        because:
          "It pays the banks for the bonds, so new money comes in. That is easy policy, for a time when firms sell too little.",
      },
    },
    {
      id: "stuck",
      title: "When the tools fight each other",
      lines: [
        {
          say: "In stagflation, prices rise and output falls. Dear oil has moved total supply to the left.",
          cue: "stuck:demand,moved,second",
        },
        {
          say: "Tight money would calm the prices, but even more people lose their jobs. Easy money saves jobs, but prices rise further.",
          cue: "stuck:second",
        },
        {
          say: "So bring supply back first: more energy, better harvests, lower duty on fuel and parts. That helps both at once.",
          cue: "mix:2",
        },
        {
          say: "Add tight money with care, so that people don't expect ever higher prices. And help the poorest families.",
          cue: "mix:4",
        },
      ],
    },
    {
      id: "trade",
      title: "Trading with the world",
      lines: [
        {
          say: "Bangladesh sells clothes, and its people work abroad. It buys fuel, cotton and machines.",
          cue: "link:all,out,in",
        },
        {
          say: "Such links bring jobs, money and know-how. But a crisis far away arrives here too.",
          cue: "link:all,ideas",
        },
        {
          say: "Trade policy steers this. A tariff is a tax on imports. It lifts the price, so our own makers sell more, and we import less.",
          cue: "tariff:market,before,after",
        },
        {
          say: "Buyers pay for it. The state earns the tax. A quota limits the amount instead, and then the state earns nothing.",
          cue: "trade:2",
        },
      ],
      stop: {
        question:
          "A tariff and a quota cut the imports of tiles by the same amount. What is the main difference?",
        say: "A tariff and a quota cut the imports of tiles by the same amount. What is the main difference?",
        choices: [
          "Only the tariff makes tiles dearer",
          "Only the tariff brings money to the state",
          "Only the quota protects our makers",
          "There is no difference",
        ],
        answer: 1,
        because:
          "Both make tiles dearer and protect our makers. With a quota, the gain goes to those who may still import.",
      },
    },
    {
      id: "fit",
      title: "What fits Bangladesh?",
      lines: [
        {
          say: "Higher interest reaches the firms that borrow from banks. But many people use cash, and imported fuel gets dear whatever the interest is.",
          cue: "fit:1",
        },
        {
          say: "Trade policy fits well, because our factories need foreign inputs and foreign buyers. The weak point is that most exports are clothes.",
          cue: "fit:2",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the central bank, give five functions, and explain control of money the most.",
          cue: "write:1",
        },
        {
          say: "For policy, name the three tools, and say what each does to loans and spending.",
          cue: "write:2",
        },
        {
          say: "For trade, compare tariff and quota. Always end with Bangladesh: why it fits, and where it is weak.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const deposit = rand.of([500, 800, 2000]);
    const share = rand.of([5, 10, 20]);
    const price = rand.of([200, 400, 500]);
    const duty = rand.of([15, 20, 25]);
    const amount = rand.of([30, 40, 60]);
    const fixed = rand.of([50, 100]);
    return [
      number(
        `A bank has deposits of ${deposit} crore Tk, and must keep ${share}% in reserve. How much can it lend?`,
        deposit * (1 - share / 100),
        "crore Tk",
        `Reserve: $${share}\\%$ of ${deposit} is ${(deposit * share) / 100}. So $${deposit} - ${(deposit * share) / 100} = ${deposit * (1 - share / 100)}$ crore Tk are left for loans.`,
        0.5,
      ),
      sort(
        rand,
        "Tight or easy monetary policy?",
        {
          Tight: [
            "Banks must keep more reserves",
            "The central bank sells bonds",
            "The central bank raises its interest rate",
          ],
          Easy: [
            "The central bank buys bonds",
            "Loans to the banks get cheaper",
          ],
        },
        "Tight policy takes money out and makes loans dearer. Easy policy does the reverse.",
      ),
      sort(
        rand,
        "Monetary, fiscal or trade policy?",
        {
          Monetary: ["A new rate for loans to banks"],
          Fiscal: ["A lower income tax", "More money for schools"],
          Trade: ["A tax on imported tiles", "Duty-free yarn for exporters"],
        },
        "Ask who acts and on what: the central bank on money, the government on taxes and spending, trade policy on what crosses the border.",
      ),
      number(
        `Tiles cost ${price} Tk each on the world market. The tariff is ${duty}% of the price, and ${amount} thousand tiles are imported. How much does the state earn, in lakh Tk?`,
        (price * duty * amount) / 10000,
        "lakh Tk",
        `One tile brings $${duty}\\%$ of ${price}, or ${(price * duty) / 100} Tk. Times ${amount} thousand that is ${((price * duty) / 100) * amount} thousand Tk, or ${(price * duty * amount) / 10000} lakh.`,
      ),
      choice(
        rand,
        `A specific tariff is ${fixed} Tk on each phone case. An ad valorem tariff is a percentage of the price. World prices double. What happens?`,
        [
          "The specific tariff protects less than before, the percentage as much",
          "Both protect less than before",
          "The percentage protects less, the specific tariff as much",
          "Both grow with the price",
        ],
        `${fixed} Tk stay ${fixed} Tk, though the case costs twice as much. So its share of the price is cut in half. A percentage grows with the price.`,
      ),
      choice(
        rand,
        "A country is in stagflation after a rise of the oil price. Which step helps prices and jobs together?",
        [
          "Making energy cheaper to get, for example with new gas or solar plants",
          "A much higher interest rate",
          "Printing more money",
          "Higher taxes on wages",
        ],
        "Only supply moves both in the right direction. Less demand costs jobs, and more demand costs stable prices.",
      ),
      order(
        rand,
        "The central bank wants to end a slump. Put what happens in order.",
        [
          "It cuts its interest rate",
          "Banks offer cheaper loans",
          "Firms and families borrow and spend more",
          "Firms sell more, and hire people",
          "Prices may start to rise",
        ],
        "The last step is the danger of easy money. So the central bank has to stop in time.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Discuss the functions of a central bank.",
      guide: [
        [1, "It alone issues banknotes"],
        [1, "Bank of the state: keeps its accounts, lends to it, advises it"],
        [
          1,
          "Bank of the banks: keeps their reserves, settles payments between them, lends when nobody else does",
        ],
        [1, "Keeps the foreign reserves, and watches the exchange rate"],
        [
          2,
          "Controls money and credit: interest, reserves, bonds. Tight against inflation, easy in a slump",
        ],
      ],
    }),
    () => ({
      ask: "Which policy would you recommend in a time of stagflation? Give your reasons.",
      guide: [
        [
          1,
          "The problem: prices rise while output and jobs fall, mostly because supply has moved left",
        ],
        [
          1,
          "Monetary policy alone is stuck: tight money costs jobs, easy money raises prices",
        ],
        [
          1,
          "First supply: energy, farming, repairs, lower duty on inputs. It lowers prices and brings jobs back",
        ],
        [
          1,
          "Beside it: careful tight money against the spiral of wages and prices, and help for poor families",
        ],
      ],
      figure: {
        label:
          "Total supply has moved to the left. Prices are higher and output is lower.",
        draw: totals("supply"),
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "7104d638-09d7-4234-b644-23984f1b0adf",
      "59337858-0665-4d55-bc0c-00e1e8b475f4",
      "468bc99b-30a6-47c1-add3-1ee89c6c7867",
      "10edab7a-62f7-4ec7-a3a1-2f69a7afd25e",
    ],
  },
};
export default lesson;
