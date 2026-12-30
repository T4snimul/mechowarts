import { line, path, text, type Draw, type Look } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";

/** Taka of one bracket on the sheet, with zero at the bottom line. */
const y = (taka: number) => 340 - 1.6 * taka;
const block = (x: number, from: number, to: number, look: Look): Draw =>
  path(`M${x} ${y(from)}V${y(to)}h110V${y(from)}z`, look);

/** Making a bracket beside buying it. With `rent`, the room could be let. */
const makeOrBuy = (rent: boolean): Draw => [
  line(30, 340, 640, 340),
  block(50, 0, 120, { part: "variable go" }),
  text(176, y(60), "variable 120", { part: "variable go", at: "start" }),
  block(50, 120, 130, { part: "tool go" }),
  text(176, 142, "tool 10", { part: "tool go", at: "start" }),
  rent
    ? [
        block(50, 130, 145, { part: "rent", tone: "action" }),
        text(176, 100, "rent lost 15", {
          part: "rent",
          tone: "action",
          at: "start",
        }),
        text(105, 84, "145", { part: "rent" }),
      ]
    : [
        block(50, 130, 170, { part: "stay", dashed: true, tone: "soft" }),
        text(176, 94, "stays 40", { part: "stay", tone: "soft", at: "start" }),
        text(105, 44, "170", { part: "stay all" }),
      ],
  text(105, 370, "make", { part: "variable go tool" }),
  block(460, 0, 140, { part: "buy", tone: "action" }),
  text(515, 370, "buy", { part: "buy", tone: "action" }),
  text(515, y(140) - 24, "140", { part: "buy", tone: "action" }),
];

const lesson: Lesson = {
  id: "relevant-cost",
  course: "Hum 2127",
  title: "Relevant cost: make or buy",
  topics: ["Relevant cost and profitability analysis for decision making"],
  asked:
    "Only once in the ten finals we have: 3 marks in 2017 for opportunity cost, and if it matters for a decision. So this lesson stays short, with one worked decision.",
  recap: "write",
  stages: {
    which: {
      head: ["Cost", "Relevant?"],
      rows: [
        ["Paid already", "no, it is sunk"],
        ["The same in both choices", "no"],
        ["Only in one choice", "yes"],
        ["Income that you give up", "yes, opportunity cost"],
      ],
    },
    bars: {
      label:
        "Two bars for one bracket, in taka. Making it costs 170: 120 variable, 10 for a tool, and 40 that stay in any case. Buying it costs 140.",
      draw: makeOrBuy(false),
    },
    rent: {
      label:
        "The same two bars with relevant cost only. Making costs 120 variable, 10 for the tool and 15 of lost rent, together 145. Buying costs 140.",
      draw: makeOrBuy(true),
    },
    other: {
      head: ["Decision", "Compare"],
      rows: [
        ["Make or buy", "cost that goes away, and the offer"],
        ["Special order", "its price, and the extra cost"],
        ["Drop a product", "its contribution, and the cost that goes"],
        ["Few machine hours", "contribution for one hour"],
      ],
    },
    hours: {
      head: ["", "Pump", "Fan"],
      rows: [
        ["Contribution of one", "120 Tk", "90 Tk"],
        ["Machine hours for one", "4", "2"],
        ["Contribution of an hour", "30 Tk", "45 Tk"],
      ],
    },
    write: {
      steps: [
        "List the choices",
        "Strike out sunk costs and what stays the same",
        "Add the opportunity cost: what you give up",
        "Compare what is left, and decide",
        "Then other points: quality, delivery, workers",
      ],
    },
  },
  scenes: [
    {
      id: "which",
      title: "Which costs count?",
      lines: [
        {
          say: "You paid eight hundred taka for a cricket ticket, and now it rains. Do you go? The money is gone in both cases, so it can't decide this.",
          cue: "which:1",
        },
        {
          say: "Such a cost is called a sunk cost. Nothing that you do now can bring it back.",
          cue: "which:1",
        },
        {
          say: "A cost that is the same for every choice doesn't help either. So leave it out too.",
          cue: "which:2",
        },
        {
          say: "A relevant cost is a future cost that differs between the choices. Only these costs should decide.",
          cue: "which:3",
          formula: "\\text{relevant} = \\text{future} + \\text{different}",
        },
      ],
    },
    {
      id: "make",
      title: "Make it or buy it?",
      lines: [
        {
          say: "A company makes a thousand brackets a year, for a hundred and seventy taka each. A supplier offers them for a hundred and forty. Should it buy?",
          cue: "bars:buy,all,stay,go",
        },
        {
          say: "Look into the hundred and seventy. A hundred and twenty are material, labour and power. If the company buys, this money is saved.",
          cue: "bars:variable",
        },
        {
          say: "The other fifty are fixed cost. Ten of them are for a rented tool, which could be given back. But forty stay, because the factory stays.",
          cue: "bars:tool,stay",
        },
        {
          say: "So buying saves only a hundred and thirty, and costs a hundred and forty. Go on making.",
          cue: "bars:go,buy",
          formula: "120 + 10 = 130 < 140",
        },
      ],
      stop: {
        question:
          "A part costs 90 Tk to make: 65 variable, and 25 of a rent that stays. A supplier wants 75 Tk. What do you do?",
        say: "A part costs ninety taka to make: sixty-five variable, and twenty-five of a rent that stays. A supplier wants seventy-five taka. What do you do?",
        choices: [
          "Make, and save 10 Tk",
          "Buy, and save 15 Tk",
          "Make, and save 15 Tk",
          "Buy, and save 10 Tk",
        ],
        answer: 0,
        because:
          "Buying takes away only the 65 Tk. The rent goes on, so a bought part would really cost $75 + 25 = 100$ Tk.",
      },
    },
    {
      id: "opportunity",
      title: "What you give up",
      lines: [
        {
          say: "Now somebody wants to rent the room where the brackets are made, for fifteen thousand taka a year. That is fifteen for each bracket.",
          cue: "rent:rent",
          formula: "\\dfrac{15{,}000}{1{,}000} = 15",
        },
        {
          say: "If the company goes on making them, it gives up this rent. The best thing that you give up with a choice is its opportunity cost.",
          cue: "rent:rent,go",
        },
        {
          say: "No bill ever comes for it, and it is in no account book. But it is relevant, so it has to be added.",
          cue: "which:4",
        },
        {
          say: "Making now costs a hundred and forty-five. So buy them, and rent out the room. The opportunity cost has turned the decision.",
          cue: "rent:rent,go,buy",
          formula: "130 + 15 = 145 > 140",
        },
      ],
      stop: {
        question:
          "You own a shop room. Others pay 12,000 Tk a month for such a room. You open your own shop in it. What does the room cost you?",
        say: "You own a shop room. Others pay twelve thousand taka a month for such a room. You open your own shop in it. What does the room cost you?",
        choices: [
          "Nothing, because it is yours",
          "What you once paid for it",
          "12,000 Tk a month",
          "Only its electricity",
        ],
        answer: 2,
        because:
          "You give up the rent that others would pay. It is not in your books, but a shop that earns less than this is a bad use of the room.",
      },
    },
    {
      id: "other",
      title: "The same idea elsewhere",
      lines: [
        {
          say: "A customer wants a special order at a low price. If you have free machines, any price above the extra cost brings you money.",
          cue: "other:2",
          formula: "",
        },
        {
          say: "Drop a product with a loss? Only if more cost goes away than contribution. Its share of the rent would only move to the others.",
          cue: "other:3",
        },
        {
          say: "And if machine hours are short, look at the contribution of one hour. Here the fan comes first, though one pump brings more.",
          cue: "hours:3",
          formula: "\\dfrac{90}{2} = 45 > \\dfrac{120}{4} = 30",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define opportunity cost: the value of the best choice that you give up.",
          cue: "write:3",
        },
        {
          say: "Say that it influences decisions, although it is in no account. Then prove it with a small make or buy example.",
          cue: "write:3",
        },
        {
          say: "In a problem, first strike out what is sunk, and what stays the same.",
          cue: "write:2",
        },
        {
          say: "Compare the rest, and give the saving in taka.",
          cue: "write:4",
        },
        {
          say: "And one word about other points. A cheap supplier who comes late can stop your whole line.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const units = rand.of([2000, 4000, 5000]);
    const variable = rand.of([70, 85, 110]);
    const away = rand.of([5, 10]);
    const stays = rand.of([20, 30]);
    const offer = variable + away + rand.of([5, 8, 12]);
    const full = variable + away + stays;
    // More than what making saves, so it turns the decision.
    const lost = offer - variable - away + rand.of([3, 5]);
    const special = rand.of([20, 35, 40]);
    const order1 = rand.of([300, 500]);
    const saved = rand.of([30000, 45000]);
    const gift = saved + rand.of([15000, 25000]);
    const [a, b] = rand.of([
      [
        [150, 5],
        [120, 3],
      ],
      [
        [200, 8],
        [140, 4],
      ],
      [
        [90, 3],
        [70, 2],
      ],
    ]);
    return [
      number(
        `A part costs ${full} Tk to make: ${variable} variable, ${away} of fixed cost that ends when you stop, and ${stays} of fixed cost that stays. What is the relevant cost of making one part, in Tk?`,
        variable + away,
        "Tk",
        `$${variable} + ${away} = ${variable + away}$ Tk. The other ${stays} Tk are there in both cases, so they can't decide anything.`,
        0.5,
      ),
      number(
        `The relevant cost of making a part is ${variable + away} Tk. A supplier wants ${offer} Tk. You need ${money(units)} parts a year. How much do you save in a year by making them, in Tk?`,
        (offer - variable - away) * units,
        "Tk",
        `$(${offer} - ${variable + away}) \\times ${inMath(units)} = ${inMath((offer - variable - away) * units)}$ Tk.`,
        0.5,
      ),
      choice(
        rand,
        `Making a part has a relevant cost of ${variable + away} Tk, and buying it costs ${offer} Tk. The machine that makes it could earn ${lost} Tk in the same time with other work. What is best?`,
        [
          `Buy: making really costs ${variable + away + lost} Tk`,
          `Make: ${variable + away} Tk is less than ${offer} Tk`,
          "Make: the other work is not a cost of this part",
          `Buy: making really costs ${offer + lost} Tk`,
        ],
        `The ${lost} Tk are an opportunity cost of making. So $${variable + away} + ${lost} = ${variable + away + lost}$ Tk against ${offer} Tk.`,
      ),
      number(
        `Your factory has free time. A customer wants ${order1} units at ${variable + special} Tk each. The variable cost of a unit is ${variable} Tk, and the fixed cost does not change. How much more profit does this order bring, in Tk?`,
        order1 * special,
        "Tk",
        `$${order1} \\times (${variable + special} - ${variable}) = ${inMath(order1 * special)}$ Tk. The fixed cost is paid already by the normal sales, so it stays out.`,
        0.5,
      ),
      choice(
        rand,
        `A product has a contribution of ${money(saved)} Tk. Its share of the factory rent is ${money(gift)} Tk, so the books show a loss. The rent goes on in any case. What happens to the profit of the company if you drop it?`,
        [
          `It falls by ${money(saved)} Tk`,
          `It rises by ${money(gift - saved)} Tk`,
          `It rises by ${money(gift)} Tk`,
          "It stays the same",
        ],
        `The contribution goes, and the rent stays. The other products then have to carry the ${money(gift)} Tk alone.`,
      ),
      choice(
        rand,
        `Machine hours are short. P brings ${a[0]} Tk of contribution and needs ${a[1]} hours. Q brings ${b[0]} Tk and needs ${b[1]} hours. Everything can be sold. What do you make first?`,
        [
          `Q, because an hour brings ${tidy(b[0] / b[1], 1)} Tk`,
          `P, because one unit brings ${a[0]} Tk`,
          `P, because an hour brings ${tidy(b[0] / b[1], 1)} Tk`,
          "As many of P as of Q",
        ],
        `P brings $${a[0]}/${a[1]} = ${tidy(a[0] / a[1], 1)}$ Tk an hour, and Q $${b[0]}/${b[1]} = ${tidy(b[0] / b[1], 1)}$ Tk. The hours are what you have too few of.`,
      ),
      sort(
        rand,
        "You decide if you repair a machine or sell it. Does it count?",
        {
          Relevant: [
            "The cost of the repair",
            "What a buyer pays for it today",
            "The profit it would bring after the repair",
          ],
          "Not relevant": [
            "What you paid for it five years ago",
            "The rent of the hall, which goes on anyway",
          ],
        },
        "Future and different: both have to be true. The old price is not in the future, and the rent is not different.",
      ),
      order(
        rand,
        "Decide between making and buying. Put the steps in order.",
        [
          "List all costs of making the part",
          "Strike out those that stay if you buy",
          "Add what the free room or machine could earn",
          "Compare with the price of the supplier",
          "Think about quality and delivery",
        ],
        "First find what really changes, then compare. Points without a number come last, because they can turn a close result.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is opportunity cost? Does it influence decisions? Give an example with numbers.",
      guide: [
        [1, "The value of the best alternative that is given up by a choice"],
        [
          1,
          "It is in no account book, because nothing is paid. But it is relevant: it lies in the future and differs between the choices",
        ],
        [
          1,
          "An example: making a part costs 50 Tk and buying it 54 Tk. If the machine could earn 9 Tk with other work, making really costs 59 Tk, and buying is better",
        ],
      ],
    }),
    (rand) => {
      const units = rand.of([2000, 3000]);
      const [material, labour, power] = rand.of([
        [40, 30, 10],
        [55, 25, 15],
      ]);
      const away = 5;
      const stays = 20;
      const go = material + labour + power + away;
      const offer = go + 7;
      const rent = 10 * units;
      return {
        ask: `A company makes ${money(units)} valves a year. One costs ${material} Tk of material, ${labour} Tk of labour, ${power} Tk of power and ${away + stays} Tk of fixed cost. Of the fixed cost, ${away} Tk would end if it stopped making them. A supplier offers them at ${offer} Tk. (i) Make or buy? (ii) What changes if the free space could be let for ${money(rent)} Tk a year?`,
        guide: [
          [
            1,
            `Relevant cost of making: $${material} + ${labour} + ${power} + ${away} = ${go}$ Tk. The other ${stays} Tk stay`,
          ],
          [
            1,
            `$${go} < ${offer}$, so make: it saves $${offer - go} \\times ${inMath(units)} = ${inMath((offer - go) * units)}$ Tk a year`,
          ],
          [
            1,
            `The rent is an opportunity cost: $${inMath(rent)}/${inMath(units)} = ${rent / units}$ Tk for each valve`,
          ],
          [
            1,
            `$${go} + ${rent / units} = ${go + rent / units}$ Tk is more than ${offer} Tk, so buy: it saves $${inMath((go + rent / units - offer) * units)}$ Tk a year`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: ["170fb684-4686-4830-ba2e-85df97e72abd"] },
};
export default lesson;
