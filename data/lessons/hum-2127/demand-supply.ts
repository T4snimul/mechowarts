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
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { ricePlot, tidy } from "./parts-economics";

const at = placeIn(ricePlot);
/** The curves with the price upwards, as economists draw them. */
const buyers = (more: number) => (q: number) => 140 + more - q;
const sellers = (more: number) => (q: number) => (q + 40 - more) / 2;

const names = (moved?: "demand" | "supply"): Draw => [
  text(...at(133, 14), moved === "demand" ? "D_1" : "D", {
    part: "demand",
    at: "start",
  }),
  text(...at(150, 94), moved === "supply" ? "S_1" : "S", {
    part: "supply",
    at: "start",
  }),
];
const cross = (q: number, p: number, part: string, name: string): Draw => {
  const [x, y] = at(q, p);
  return [
    path(`M90 ${y}H${x}V350`, { part, dashed: true, tone: "soft" }),
    dot(x, y, { part, tone: "action" }),
    text(76, y, name, { part, tone: "action", at: "end" }),
  ];
};
/** What is left over or missing at a price: a wide arrow between the curves. */
const gap = (price: number, part: string, name: string, dy: number): Draw => {
  const [x1, y] = at(140 - price, price);
  const [x2] = at(2 * price - 40, price);
  return [
    path(`M90 ${y}H${Math.max(x1, x2)}`, {
      part,
      only: true,
      dashed: true,
      tone: "action",
    }),
    arrow(x1, y, x2, y, { part, only: true, tone: "action" }),
    text((x1 + x2) / 2, y + dy, name, { part, only: true, tone: "action" }),
    text(76, y, String(price), { part, only: true, tone: "action", at: "end" }),
  ];
};

// One firm: total cost is 6 + 7.9x - 1.6x^2 + 0.4x^3/3.
const marginal = (x: number) => 0.4 * (x - 4) ** 2 + 1.5;
const average = (x: number) =>
  (6 + (0.4 / 3) * ((x - 4) ** 3 + 64) + 1.5 * x) / x;
const firmPlot: Graph = {
  at: [90, 44, 480, 300],
  x: [0, 10],
  y: [0, 9],
};
const place = placeIn(firmPlot);
const best = 4 + Math.sqrt((6 - 1.5) / 0.4);
const low = 4 - Math.sqrt((6 - 1.5) / 0.4);

const lesson: Lesson = {
  id: "demand-supply",
  course: "Hum 2127",
  title: "Demand, supply and perfect competition",
  topics: ["Definition of Economics"],
  asked:
    "In three of the ten finals we have, all before 2018: what a market is (2 to 3 marks), perfect competition (5) and the profit of one firm (6). The lectures still teach the curves.",
  recap: "write",
  stages: {
    rice: {
      label:
        "The market for rice. Demand falls and supply rises with the price. They cross at sixty taka and eighty tonnes. At seventy taka there is a surplus, at fifty a shortage.",
      draw: [
        graph({
          ...ricePlot,
          xName: "tonnes",
          yName: "price",
          curves: [
            { f: buyers(0), from: 45, to: 130, part: "demand" },
            { f: sellers(0), to: 146, part: "supply" },
          ],
        }),
        names(),
        cross(80, 60, "point", "60"),
        gap(76, "high", "surplus", -26),
        gap(44, "low", "shortage", 28),
      ],
    },
    flood: {
      label:
        "The market for rice after a flood. Supply has moved to the left. The new crossing is at a higher price and fewer tonnes.",
      draw: [
        graph({
          ...ricePlot,
          xName: "tonnes",
          yName: "price",
          curves: [
            { f: buyers(0), from: 45, to: 130, part: "demand" },
            { f: sellers(0), to: 146, part: "supply" },
            { f: sellers(-60), to: 100, part: "moved", tone: "action" },
          ],
        }),
        names("supply"),
        text(...at(106, 97), "S_2", {
          part: "moved",
          tone: "action",
          at: "start",
        }),
        arrow(...at(56, 50), ...at(8, 50), {
          part: "moved",
          tone: "action",
        }),
        cross(80, 60, "point", "60"),
        cross(60, 80, "new", "80"),
        arrow(...at(76, 65), ...at(64, 77), { part: "new", tone: "action" }),
      ],
    },
    movers: {
      head: ["What moves a curve", "Examples"],
      rows: [
        ["Demand", "income, taste, number of buyers"],
        ["Demand", "price of tea, when coffee is sold"],
        ["Supply", "cost of seeds and diesel, weather"],
        ["Supply", "better machines, taxes, number of sellers"],
      ],
    },
    types: {
      head: ["Market", "Sellers", "Goods"],
      rows: [
        ["Perfect competition", "very many", "the same"],
        ["Monopolistic competition", "many", "a little different"],
        ["Oligopoly", "a few", "same or different"],
        ["Monopoly", "one", "nothing like it"],
      ],
    },
    perfect: {
      points: [
        "Very many buyers and sellers, all of them small",
        "Everybody sells the same product",
        "Firms can come and go freely",
        "Everybody knows all prices",
        "Workers and capital can move, and transport is no obstacle",
      ],
    },
    firm: {
      label:
        "One firm in perfect competition. The price is a flat line. Marginal cost falls and then rises, and it crosses the price twice. The firm makes the most profit at the second crossing, where marginal cost rises.",
      draw: [
        graph({
          ...firmPlot,
          xName: "output",
          yName: "taka",
          curves: [
            { f: marginal, to: 8.2, part: "mc", from: 0.05 },
            { f: average, from: 0.75, to: 9.6, part: "ac", dashed: true },
          ],
        }),
        line(...place(0, 6), ...place(8.4, 6), {
          part: "price",
          tone: "action",
        }),
        text(...place(8.55, 6), "P = MR", {
          part: "price",
          tone: "action",
          at: "start",
        }),
        text(...place(8.35, 8.3), "MC", { part: "mc", at: "start" }),
        text(...place(9.1, 3.9), "AC", { part: "ac", at: "start" }),
        dot(...place(best, 6), { part: "best" }),
        path(`M${place(best, 6).join(" ")}V${place(0, 0)[1]}`, {
          part: "best",
          dashed: true,
        }),
        text(place(best, 0)[0], 374, "q", { part: "best" }),
        dot(...place(low, 6), { part: "worst" }),
        path(
          `M${place(0, 6).join(" ")}H${place(best, 6)[0]}V${place(best, average(best))[1]}H${place(0, 0)[0]}`,
          { part: "profit", only: true, tone: "action" },
        ),
        text(...place(5.65, 5.2), "profit", {
          part: "profit",
          only: true,
          tone: "action",
        }),
      ],
    },
    write: {
      steps: [
        "Draw D, S and the crossing, with names on both axes",
        "A new price: along the curve. Anything else: the curve moves",
        "Market: buyers and sellers meet, and a price forms",
        "Perfect competition: five conditions, so a price taker",
        "Best output: MC = MR = P, with MC rising",
      ],
    },
  },
  scenes: [
    {
      id: "rice",
      title: "The price of rice",
      lines: [
        {
          say: "When rice gets dearer, families buy a little less of it. When it gets cheaper, they buy more.",
          cue: "rice:demand",
        },
        {
          say: "This is the law of demand: with all else equal, a higher price means that less is wanted. But a wish is not enough. You must be able and willing to pay.",
          cue: "rice:demand",
          formula: "P \\uparrow \\;\\Rightarrow\\; Q_d \\downarrow",
        },
        {
          say: "Sellers think the other way. For a higher price they bring more. That is the law of supply.",
          cue: "rice:supply",
          formula: "P \\uparrow \\;\\Rightarrow\\; Q_s \\uparrow",
        },
        {
          say: "In our invented town they meet at sixty taka. People want just as much as there is. This is the equilibrium.",
          cue: "rice:demand,supply,point",
          formula: "Q_d = Q_s",
        },
        {
          say: "Above it, sacks stay unsold, and the price falls. Below it, some go home without rice, and the price rises.",
          cue: "rice:demand,supply,high,low",
        },
      ],
      stop: {
        question:
          "$Q_d = 140 - P$ and $Q_s = 2P - 40$. What is the price at equilibrium?",
        say: "Look at these two equations, for what is wanted and what is brought. What is the price at equilibrium?",
        choices: ["60 Tk", "80 Tk", "100 Tk", "50 Tk"],
        answer: 0,
        because:
          "Set them equal: $140 - P = 2P - 40$, so $3P = 180$ and $P = 60$. The 80 is the quantity: $140 - 60$.",
      },
    },
    {
      id: "move",
      title: "Along the curve, or the whole curve",
      lines: [
        {
          say: "When only the price of rice changes, you move along the curve. We say that the quantity demanded changes.",
          cue: "flood:demand,point",
        },
        {
          say: "But a flood takes away rice at every price. So the whole supply curve moves to the left.",
          cue: "flood:supply,moved",
        },
        {
          say: "The new crossing is higher and further left. Rice is dearer, and less of it is sold.",
          cue: "flood:demand,moved,new",
        },
        {
          say: "Income, taste, and the prices of other goods move demand. Costs, weather and technology move supply.",
          cue: "movers",
        },
      ],
    },
    {
      id: "market",
      title: "Four kinds of market",
      lines: [
        {
          say: "A market is any place or way in which buyers and sellers meet and a price forms. A website is one too.",
          cue: "rice:demand,supply,point",
        },
        {
          say: "Markets differ in how many sellers there are, and in how alike their goods are.",
          cue: "types:4",
        },
        {
          say: "Perfect competition is one end. Very many small sellers offer the same thing, and new ones can enter freely.",
          cue: "perfect:3",
        },
        {
          say: "Everybody knows all prices. So whoever asks one taka more sells nothing.",
          cue: "perfect:5",
        },
        {
          say: "Each firm must take the price that the market makes. That's why we call it a price taker.",
          cue: "firm:price",
          formula: "P = AR = MR",
        },
      ],
      stop: {
        question: "Why does a firm in perfect competition not lower its price?",
        choices: [
          "The law forbids it",
          "It can already sell all it makes at the market price",
          "The other firms would agree on a higher price",
          "Its costs are fixed",
        ],
        answer: 1,
        because:
          "The firm is tiny beside the market, so it finds a buyer for every unit at the market price. A lower price would only throw money away.",
      },
    },
    {
      id: "firm",
      title: "How much should one firm make?",
      lines: [
        {
          say: "Marginal cost is what one more unit costs. Marginal revenue is what it brings in. Here that is always the price.",
          cue: "firm:price,mc",
          formula: "\\pi = TR - TC",
        },
        {
          say: "While marginal cost lies below the price, each unit adds profit. So the firm makes more, until the two are equal.",
          cue: "firm:price,mc,best",
          formula: "\\dfrac{d\\pi}{dq} = 0 \\;\\Rightarrow\\; MC = MR = P",
        },
        {
          say: "They are also equal at the left. But there marginal cost is falling, and profit is at its lowest. So marginal cost has to be rising.",
          cue: "firm:price,mc,worst",
          formula:
            "\\dfrac{d^2\\pi}{dq^2} < 0 \\;\\Rightarrow\\; \\dfrac{d(MC)}{dq} > 0",
        },
        {
          say: "The box between price and average cost is the profit.",
          cue: "firm:price,ac,best,profit",
          formula: "\\pi = (P - AC)\\,q",
        },
      ],
      stop: {
        question:
          "$TC = 100 + 20q + q^2$, and the price is 60 Tk. Which output gives the most profit?",
        say: "Here is the total cost of a firm, and the price is sixty taka. Which output gives the most profit?",
        choices: ["60", "40", "20", "30"],
        answer: 2,
        because:
          "$MC = 20 + 2q$. Set it equal to 60: $q = 20$. The profit is $1200 - 900 = 300$ Tk.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw demand and supply with names on the axes, and mark the crossing.",
          cue: "write:1",
        },
        {
          say: "Say whether you move along a curve, or whether the curve itself moves.",
          cue: "write:2",
        },
        {
          say: "For perfect competition, explain each condition in one line, and end with the price taker.",
          cue: "write:4",
        },
        {
          say: "For the best output, give the picture and the two conditions from calculus.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const slope = rand.of([2, 3, 4]);
    const price = rand.of([20, 25, 30, 40]);
    const traded = rand.of([60, 80, 90]);
    // Both curves go through the price and the quantity.
    const top = traded + slope * price;
    const start = slope * price - traded + price;
    const offered = `${slope + 1}P${start ? ` ${start < 0 ? "+" : "-"} ${Math.abs(start)}` : ""}`;
    const fixed = rand.of([50, 80, 100]);
    const first = rand.of([10, 14, 20]);
    const output = rand.of([12, 15, 20, 25]);
    const per = first + 2 * output;
    const cost = fixed + first * output + output * output;
    const askHigh = price + 10;
    const over = (slope + 1) * askHigh - start - (top - slope * askHigh);
    return [
      number(
        `Demand is $Q_d = ${top} - ${slope}P$ and supply is $Q_s = ${offered}$. Find the price at equilibrium.`,
        price,
        "Tk",
        `$${top} - ${slope}P = ${offered}$, so $${2 * slope + 1}P = ${top + start}$ and $P = ${price}$. The quantity is then ${traded}.`,
        0.5,
      ),
      number(
        `Demand is $Q_d = ${top} - ${slope}P$ and supply is $Q_s = ${offered}$. The state fixes the price at ${askHigh} Tk. How many units stay unsold?`,
        over,
        "units",
        `Wanted: $${top} - ${slope} \\times ${askHigh} = ${top - slope * askHigh}$. Offered: $${(slope + 1) * askHigh - start}$. So ${over} units are left. The price is above the equilibrium, so there is a surplus.`,
        0.5,
      ),
      sort(
        rand,
        "The market for cotton shirts. What happens?",
        {
          "Demand curve moves": ["People earn more", "Nylon shirts get dearer"],
          "Supply curve moves": [
            "Cotton gets dearer",
            "A new machine sews twice as fast",
          ],
          "Along the curves": ["Only the price of these shirts changes"],
        },
        "The price of the good itself never moves its own curve. Everything else does.",
      ),
      choice(
        rand,
        "A cold wave ruins many tomato plants. What happens in the market for tomatoes?",
        [
          "Supply moves left: the price rises, and less is sold",
          "Demand moves left: the price falls, and less is sold",
          "Supply moves left: the price falls, and more is sold",
          "Demand moves right: the price rises, and more is sold",
        ],
        "The weather changes what sellers can bring, at every price. Buyers have not changed. They only move along their curve to the new crossing.",
      ),
      number(
        `A firm in perfect competition has $TC = ${fixed} + ${first}q + q^2$. The market price is ${per} Tk. Which output gives the most profit?`,
        output,
        "units",
        `$MC = ${first} + 2q = ${per}$, so $q = ${output}$. The profit is $${per * output} - ${cost} = ${tidy(per * output - cost)}$ Tk. The second derivative of the profit is $-2$, so it is a maximum.`,
        0.5,
      ),
      sort(
        rand,
        "Which kind of market is it?",
        {
          "Perfect competition": ["Hundreds of farmers sell the same paddy"],
          Monopoly: ["One company carries all electricity in a town"],
          Oligopoly: ["Three companies share the mobile network"],
          "Monopolistic competition": [
            "Many restaurants, each with its own taste",
          ],
        },
        "Count the sellers, and look at how alike the goods are.",
      ),
      order(
        rand,
        "The price of rice is above the equilibrium. Put what happens in order.",
        [
          "Sellers bring more than buyers want",
          "Unsold sacks pile up",
          "Sellers lower the price",
          "People buy more, and farmers bring less",
          "Nothing is left over",
        ],
        "The surplus itself pushes the price down, until both sides agree.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Under which conditions is a market perfectly competitive? Why is a firm in it a price taker?",
      guide: [
        [1, "Very many buyers and sellers, so that nobody can move the price"],
        [
          1,
          "The same product from everybody, so buyers look only at the price",
        ],
        [1, "Free entry and exit of firms"],
        [
          1,
          "Everybody knows the prices. Workers, capital and goods can move freely",
        ],
        [
          1,
          "Price taker: a firm that asks more loses all buyers, and it need not ask less. It sells any amount at $P = AR = MR$",
        ],
      ],
    }),
    (rand) => {
      const fixed = rand.of([40, 60, 90]);
      const output = rand.of([12, 15, 18]);
      const price = 8 + 2 * output;
      const cost = fixed + 8 * output + output * output;
      return {
        ask: `Show with a graph and with calculus where a firm in perfect competition makes the most profit. Then find this output and the profit for $TC = ${fixed} + 8q + q^2$ and a price of ${price} Tk.`,
        guide: [
          [1, "The graph: a flat line $P = AR = MR$, and an MC curve"],
          [1, "The best output is where MC cuts the line from below"],
          [
            1,
            "$\\pi = TR - TC$. First condition: $d\\pi/dq = 0$, so $MC = MR = P$",
          ],
          [
            1,
            "Second condition: $d^2\\pi/dq^2 < 0$, so MC has to rise there faster than MR",
          ],
          [1, `$MC = 8 + 2q = ${price}$, so $q = ${output}$`],
          [
            1,
            `Profit: $${price} \\times ${output} - ${cost} = ${price * output - cost}$ Tk`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "2e9a1420-1792-4fb9-99a5-aab63b1dbb9a",
      "203e4e36-1ef2-4a72-a64b-3528a2d54cd2",
      "dd1ad340-3532-480e-a15d-13541e757c08",
      "ecb0f2b6-dc14-4d89-8585-7003af777a70",
      "7957e7ae-d45b-4022-9361-cca2d14b41ea",
    ],
  },
};
export default lesson;
