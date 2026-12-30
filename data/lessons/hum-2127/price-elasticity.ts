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
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, tidy } from "./parts-economics";

const small: Graph = { x: [0, 10], y: [0, 10] };
const left: Graph = { ...small, at: [50, 60, 240, 260] };
const right: Graph = { ...small, at: [390, 60, 240, 260] };
/** One demand curve, and what a rise of the price from 4 to 6 does to it. */
const answer = (
  plot: Graph,
  slope: number,
  name: string,
  part: string,
): Draw => {
  const at = placeIn(plot);
  const price = (q: number) => 4 - slope * (q - 6);
  const q2 = 6 - 2 / slope;
  const [x1, y1] = at(6, 4);
  const [x2, y2] = at(q2, 6);
  return [
    graph({
      ...plot,
      curves: [
        {
          f: price,
          part,
          from: Math.max(0.6, 6 - 5 / slope),
          to: Math.min(9.6, 6 + 3.4 / slope),
        },
      ],
    }),
    path(`M${plot.at![0]} ${y1}H${x1}V320M${plot.at![0]} ${y2}H${x2}V320`, {
      part,
      dashed: true,
      tone: "soft",
    }),
    dot(x1, y1, { part }),
    dot(x2, y2, { part, tone: "action" }),
    arrow(x1, 342, x2, 342, { part, tone: "action" }),
    text(plot.at![0] + 120, 382, name, { part }),
    text(plot.at![0] + 14, 40, "price", { part, at: "start" }),
  ];
};

const kinds: Graph = { ...small, at: [90, 60, 480, 290] };
const at = placeIn(kinds);

const lesson: Lesson = {
  id: "price-elasticity",
  course: "Hum 2127",
  title: "Elasticity of demand",
  topics: ["Definition of Economics"],
  asked:
    "None of the papers we have asks for it. But the lectures here teach it, with small sums. So this goes as deep as 3 to 5 marks.",
  recap: "write",
  stages: {
    two: {
      label:
        "Two demand curves with the same rise of the price. For salt the curve is steep, and the quantity hardly changes. For film tickets it is flat, and the quantity falls a lot.",
      draw: [
        answer(left, 3, "salt", "salt"),
        answer(right, 0.55, "film tickets", "film"),
      ],
    },
    bus: {
      head: ["", "Before", "After", "Change"],
      rows: [
        ["Ticket", "40 Tk", "50 Tk", "$+25\\%$"],
        ["Sold", "200", "120", "$-40\\%$"],
        ["Money", "8000 Tk", "6000 Tk", "$-25\\%$"],
      ],
    },
    kinds: {
      label:
        "Five demand curves through the same point. A vertical one has elasticity zero, a steep one below one, a flat one above one, and a horizontal one infinite. The one with elasticity one is a hyperbola.",
      draw: [
        graph({
          ...kinds,
          xName: "quantity",
          yName: "price",
          curves: [
            { f: (x) => 5 - 2.4 * (x - 5), from: 3.1, to: 6.9, part: "steep" },
            { f: (x) => 25 / x, from: 2.6, to: 9.7, part: "unit", only: true },
            { f: (x) => 5 - 0.38 * (x - 5), from: 0.6, to: 9.7, part: "flat" },
            { f: () => 5, to: 9.7, part: "level" },
          ],
        }),
        path(`M${at(5, 10).join(" ")}V350`, { part: "zero" }),
        text(at(5, 0)[0] + 14, 78, "E = 0", {
          part: "zero",
          tone: "action",
          at: "start",
        }),
        text(...at(2.8, 9.1), "E < 1", {
          part: "steep",
          only: true,
          tone: "action",
          at: "end",
        }),
        text(...at(7.6, 2), "E = 1", {
          part: "unit",
          only: true,
          tone: "action",
        }),
        text(...at(8.2, 2.6), "E > 1", {
          part: "flat",
          only: true,
          tone: "action",
        }),
        text(at(9.7, 0)[0] + 16, at(0, 5)[1], "E = ∞", {
          part: "level",
          tone: "action",
          at: "start",
        }),
        dot(...at(5, 5)),
      ],
    },
    names: {
      head: ["Size", "Name", "Curve"],
      rows: [
        ["$0$", "perfectly inelastic", "vertical"],
        ["below $1$", "inelastic: salt, medicine", "steep"],
        ["$1$", "unit elastic", "hyperbola"],
        ["above $1$", "elastic: film tickets", "flat"],
        ["$\\infty$", "perfectly elastic", "horizontal"],
      ],
    },
    money: {
      head: ["Demand", "Price up", "Price down"],
      rows: [
        ["Elastic", "less money", "more money"],
        ["Unit elastic", "the same", "the same"],
        ["Inelastic", "more money", "less money"],
      ],
    },
    why: {
      points: [
        "Is there a substitute? Then people switch",
        "Do you need it, or only like it?",
        "Is it a big part of your income?",
        "How much time do people have to change?",
      ],
    },
    others: {
      head: ["Elasticity of", "What changes", "Sign"],
      rows: [
        ["Income", "income", "$+$ normal, $-$ inferior goods"],
        [
          "Cross price",
          "price of another good",
          "$+$ substitutes, $-$ goods used together",
        ],
        ["Supply", "the own price", "$+$"],
      ],
    },
    write: {
      steps: [
        "Say it in words: how strongly the quantity answers to the price",
        "$E_d = \\dfrac{\\Delta Q/Q}{\\Delta P/P}$, each change over its old value",
        "Give the sign, then judge the size against 1",
        "Draw the five curves",
        "End with the money: elastic, so a higher price earns less",
      ],
    },
  },
  scenes: [
    {
      id: "two",
      title: "Who buys less?",
      lines: [
        {
          say: "Salt gets dearer, and your family still buys the same packet.",
          cue: "two:salt",
        },
        {
          say: "Film tickets get dearer by the same part, and many people stay at home.",
          cue: "two:film",
        },
        {
          say: "Both follow the law of demand. But one answers weakly, and the other strongly. Elasticity measures how strongly.",
          cue: "two:salt,film",
        },
      ],
    },
    {
      id: "measure",
      title: "Put a number on it",
      lines: [
        {
          say: "The price elasticity of demand is the change of the quantity in percent, over the change of the price in percent.",
          cue: "bus",
          formula:
            "E_d = \\dfrac{\\%\\,\\Delta Q}{\\%\\,\\Delta P} = \\dfrac{\\Delta Q}{\\Delta P} \\times \\dfrac{P}{Q}",
        },
        {
          say: "Take an invented bus line. The ticket goes from forty to fifty taka. Ten over forty is twenty-five percent.",
          cue: "bus:1",
        },
        {
          say: "It sold two hundred tickets, and now a hundred and twenty. That is minus forty percent.",
          cue: "bus:2",
        },
        {
          say: "So the elasticity is minus one point six. One percent more in price costs one point six percent of the passengers.",
          cue: "bus:2",
          formula: "E_d = \\dfrac{-40}{25} = -1.6",
        },
        {
          say: "The minus is there because the two go opposite ways. Many books drop it and only give the size.",
          cue: "bus:2",
        },
      ],
      stop: {
        question:
          "The elasticity of demand for medicine is $-0.3$. Its price rises by 10%. What happens to the quantity?",
        say: "The elasticity of demand for a medicine is minus nought point three. Its price rises by ten percent. What happens to the quantity?",
        choices: [
          "It falls by 30%",
          "It falls by 3%",
          "It falls by 0.3%",
          "It rises by 3%",
        ],
        answer: 1,
        because:
          "$\\%\\Delta Q = E_d \\times \\%\\Delta P = -0.3 \\times 10\\% = -3\\%$. People need it, so they hardly buy less.",
      },
    },
    {
      id: "kinds",
      title: "Five kinds",
      lines: [
        {
          say: "Let curves with different slopes go through one point. At this point the flatter one is the more elastic one.",
          cue: "kinds:steep,flat",
        },
        {
          say: "Below one, demand is inelastic. Above one, it is elastic.",
          cue: "kinds:steep,flat",
        },
        {
          say: "At exactly one, both change by the same percentage. This curve is a hyperbola.",
          cue: "kinds:unit",
        },
        {
          say: "The two ends are ideal cases. A vertical curve never answers. A horizontal one loses every buyer with the smallest rise.",
          cue: "kinds:zero,level",
        },
        {
          say: "What decides it? Substitutes, how much you need it, its part of your income, and time.",
          cue: "why:4",
        },
      ],
    },
    {
      id: "money",
      title: "Does a higher price pay?",
      lines: [
        {
          say: "Go back to the bus. Before, it earned eight thousand taka a day. Now it earns six thousand. The higher price was a mistake.",
          cue: "bus:3",
          formula: "R = P \\times Q",
        },
        {
          say: "With elastic demand the quantity falls faster than the price rises, so the income shrinks.",
          cue: "money:1",
        },
        {
          say: "With inelastic demand it is the other way. That is why states like to tax cigarettes.",
          cue: "money:3",
        },
        {
          say: "Other elasticities work the same way: with your income, with the price of another good, or for the supply.",
          cue: "others:3",
        },
      ],
      stop: {
        question:
          "Tea gets dearer, and people buy more coffee. Which sign has the cross elasticity between them?",
        say: "Tea gets dearer, and people buy more coffee. Which sign has the cross elasticity between the two?",
        choices: [
          "Minus, because demand always falls",
          "Plus, because both changes go up",
          "Zero, because they are different goods",
          "Minus, because people need both together",
        ],
        answer: 1,
        because:
          "The price of tea goes up, and so does the demand for coffee. They are substitutes. Goods that are used together, like printers and ink, have a minus.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Give the meaning in words, and then the formula.",
          cue: "write:2",
        },
        {
          say: "Divide each change by its old value. A few books take the middle of old and new instead, so say which one you use.",
          cue: "write:2",
        },
        {
          say: "Keep the sign, compare the size with one, and draw the kind of curve.",
          cue: "write:4",
        },
        {
          say: "Close with what it means for the money that comes in.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const p1 = rand.of([20, 40, 50]);
    const up = rand.of([0.1, 0.2, 0.25]);
    const size = rand.of([0.5, 1.5, 2]);
    const q1 = rand.of([400, 600, 800]);
    const p2 = tidy(p1 * (1 + up));
    const q2 = tidy(q1 * (1 - size * up));
    const weak = rand.of([0.2, 0.4, 0.6]);
    const rise = rand.of([5, 10, 15]);
    const income = rand.of([5, 10]);
    const more = rand.of([2, 3]);
    return [
      number(
        `A shop sells ${q1} notebooks a month at ${p1} Tk. When the price rises to ${p2} Tk, it sells ${q2}. Find the price elasticity of demand, with its sign. Use the old values as the base.`,
        -size,
        "",
        `Price: $+${tidy(up * 100)}\\%$. Quantity: $${tidy(q2 - q1)}/${q1} = ${tidy(-size * up * 100)}\\%$. So $E_d = ${tidy(-size * up * 100)}/${tidy(up * 100)} = ${-size}$.`,
      ),
      number(
        `The price elasticity of demand for cooking gas is $-${weak}$. Its price rises by ${rise}%. By how many percent does the quantity fall?`,
        weak * rise,
        "%",
        `$${weak} \\times ${rise}\\% = ${tidy(weak * rise)}\\%$. It falls less than the price rises, so demand is inelastic.`,
      ),
      choice(
        rand,
        `At the present price the elasticity of a ride-sharing service is $-${more}$. The company wants to earn more from its rides. What should it do with the price?`,
        [
          "Lower it, because the rides then grow faster than the price falls",
          "Raise it, because each ride then brings more",
          "Raise it, because demand is inelastic",
          "Leave it, because the income can't change",
        ],
        `The size is ${more}, above 1. Each percent off the price brings about ${more}% more rides.`,
      ),
      sort(
        rand,
        "Is the demand elastic or inelastic?",
        {
          Elastic: [
            "One brand of biscuits among many",
            "A holiday at the sea",
            "Tickets of one of ten bus companies",
          ],
          Inelastic: ["Insulin for a patient", "Salt", "Electricity this week"],
        },
        "Many substitutes make demand elastic. A need, a small bill or a short time make it inelastic.",
      ),
      sort(
        rand,
        "Which sign has the elasticity?",
        {
          Plus: [
            "Income, for a normal good like fresh fish",
            "Cross price, between tea and coffee",
            "Supply of paddy with its own price",
          ],
          Minus: [
            "Demand for rice with its own price",
            "Cross price, between printers and ink",
            "Income, for a cheap good that richer people leave",
          ],
        },
        "Plus means that both change in the same direction.",
      ),
      number(
        `Incomes rise by ${income}%, and people buy ${income * more}% more fridges. What is the income elasticity of demand?`,
        more,
        "",
        `$${income * more}/${income} = ${more}$. It is above 1, so fridges are a luxury here.`,
      ),
      order(
        rand,
        "At one price, put these demand curves in order, from the least elastic to the most elastic.",
        [
          "A vertical line",
          "A steep line",
          "A curve with the same income at every price",
          "A flat line",
          "A horizontal line",
        ],
        "They are 0, below 1, exactly 1, above 1 and infinite. When $P \\times Q$ never changes, both change by the same percentage.",
      ),
    ];
  },
  written: [
    (rand) => {
      const p1 = rand.of([20, 50]);
      const size = rand.of([1.5, 2, 2.5]);
      const q1 = rand.of([300, 500]);
      const p2 = p1 * 0.8;
      const q2 = q1 * (1 + size * 0.2);
      return {
        ask: `What is the price elasticity of demand? A ferry sells ${q1} tickets a day at ${p1} Tk. When it lowers the price to ${p2} Tk, it sells ${q2}. Find the elasticity. Was the lower price a good idea?`,
        guide: [
          [
            1,
            "It says how strongly the quantity answers to the price: the change of the quantity in percent over that of the price",
          ],
          [1, "$E_d = \\dfrac{\\Delta Q}{\\Delta P} \\times \\dfrac{P}{Q}$"],
          [
            1,
            `$E_d = \\dfrac{+${tidy(size * 20)}\\%}{-20\\%} = -${size}$, so demand is elastic`,
          ],
          [
            1,
            `Income: $${p1} \\times ${q1} = ${inMath(p1 * q1)}$ Tk before, $${p2} \\times ${q2} = ${inMath(p2 * q2)}$ Tk after. It earns more`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
