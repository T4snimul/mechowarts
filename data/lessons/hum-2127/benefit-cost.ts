import {
  arrow,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-economics";
import { series } from "./parts-finance";

/** The bridge of the lesson: 20 years at 10 percent, in lakh taka. */
const all = series(10, 20);
const benefits = 6 * all;
const upkeep = all;
const costs = 40 + upkeep;

const years = [150, 220, 290, 360, 540];
const flow: Draw = [
  line(40, 205, 392, 205),
  line(500, 205, 586, 205),
  text(446, 205, ". . ."),
  text(676, 205, "year", { at: "end", small: true }),
  arrow(70, 205, 70, 330, { part: "price" }),
  text(70, 356, "40", { part: "price" }),
  text(70, 177, "0", { small: true, part: "price" }),
  years.map((x, i): Draw => [
    arrow(x, 205, x, 105, { part: "people", tone: "action" }),
    arrow(x, 205, x, 262, { part: "upkeep" }),
    text(x + 18, 231, String(i === 4 ? 20 : i + 1), { small: true }),
  ]),
  text(255, 74, "7 − 1 each year", { part: "people", tone: "action" }),
  text(255, 292, "1 each year", { part: "upkeep" }),
];

/** A bar that starts at the bottom line. Its scale is 5 units for a lakh. */
const block = (
  x: number,
  from: number,
  to: number,
  words: string,
  look: Look,
): Draw => [
  path(`M${x} ${340 - 5 * from}V${340 - 5 * to}h120V${340 - 5 * from}z`, look),
  text(x + 136, 340 - 2.5 * (from + to), words, { ...look, at: "start" }),
];
const bars: Draw = [
  line(40, 340, 640, 340),
  block(70, 0, benefits, "51.1", { part: "b", tone: "action" }),
  text(130, 370, "benefits", { part: "b", tone: "action" }),
  block(360, 0, 40, "bridge 40", { part: "c price" }),
  block(360, 40, costs, "upkeep 8.5", { part: "c up" }),
  text(420, 370, "costs", { part: "c" }),
];

const lesson: Lesson = {
  id: "benefit-cost",
  course: "Hum 2127",
  title: "Benefit-cost ratio",
  topics: ["Benefit-cost analysis"],
  asked:
    "Only once in the ten finals we have: 7 marks in 2018 to discuss NPV, IRR and BCR together. So this lesson is short, and ends with the three side by side.",
  recap: "write",
  stages: {
    flow: {
      label:
        "The cash flow diagram of a bridge, in lakh taka. 40 go out in year zero. In each of twenty years, seven minus one come in for the people, and one goes out for upkeep.",
      draw: flow,
    },
    bars: {
      label:
        "Two bars in lakh taka of today. The benefits are 51.1. The costs are 40 for the bridge and 8.5 for its upkeep, together 48.5.",
      draw: bars,
    },
    where: {
      head: ["What", "Goes with"],
      rows: [
        ["time and fuel saved", "benefits, plus"],
        ["income the boatmen lose", "benefits, minus"],
        ["building the bridge", "costs"],
        ["upkeep and repair", "costs"],
      ],
    },
    size: {
      head: ["Value today", "Small", "Big"],
      rows: [
        ["Benefits", "15", "52"],
        ["Costs", "10", "40"],
        ["Ratio", "1.5", "1.3"],
        ["Benefits − costs", "5", "12"],
      ],
    },
    three: {
      head: ["", "It tells", "Accept"],
      rows: [
        ["NPV", "gain in taka", "$\\ge 0$"],
        ["IRR", "rate in %", "$\\ge$ MARR"],
        ["BCR", "benefit for 1 Tk of cost", "$\\ge 1$"],
      ],
    },
    write: {
      steps: [
        "NPV: benefits minus costs, in taka of today",
        "IRR: the rate at which NPV is zero",
        "BCR: $\\dfrac{\\text{PV of benefits}}{\\text{PV of costs}}$",
        "Rules: $\\ge 0$, $\\ge$ MARR, $\\ge 1$",
        "Of two: the higher NPV, not the higher ratio",
      ],
    },
  },
  scenes: [
    {
      id: "bridge",
      title: "Who gains, who pays?",
      lines: [
        {
          say: "A town wants a small bridge. The town pays for it, but the people get the gain. How do you judge such a project?",
          cue: "flow:price,people",
        },
        {
          say: "Put a value on what the people get. The bridge saves them time and fuel for seven lakh taka a year.",
          cue: "where:1",
        },
        {
          say: "But the boatmen lose one lakh a year. A loss for the people is called a disbenefit. It is taken off the benefits.",
          cue: "where:2",
        },
        {
          say: "The costs are what the town pays: forty lakh to build it, and one lakh for its upkeep in every year.",
          cue: "where:4",
        },
      ],
      stop: {
        question:
          "A new road takes away a farmer's field, and he is not paid for it. Where does his loss go?",
        say: "A new road takes away a farmer's field, and he is not paid for it. Where does his loss go?",
        choices: [
          "It is added to the costs of the town",
          "It is taken off the benefits",
          "It is left out, as no money is paid",
          "It is added to the benefits",
        ],
        answer: 1,
        because:
          "It is a disbenefit: a loss for the people, not a payment of the town. If the town paid him, that payment would be a cost.",
      },
    },
    {
      id: "ratio",
      title: "The ratio",
      lines: [
        {
          say: "Money of different years can't be compared. So first bring everything to today. Say for twenty years, at ten percent.",
          cue: "flow:price,people,upkeep",
          formula: "\\dfrac{1 - 1.1^{-20}}{0.1} = 8.514",
        },
        {
          say: "The benefits are six lakh a year. Today they are worth fifty-one point one.",
          cue: "bars:b",
          formula: "(7 - 1) \\times 8.514 = 51.1",
        },
        {
          say: "The costs are forty for the bridge, and eight and a half for the upkeep.",
          cue: "bars:c,price,up",
          formula: "40 + 1 \\times 8.514 = 48.5",
        },
        {
          say: "Benefits over costs is the benefit-cost ratio. Above one, the project gives more than it takes. So build the bridge.",
          cue: "bars:b,c,price,up",
          formula: "BCR = \\dfrac{51.1}{48.5} = 1.05",
        },
        {
          say: "Without discounting you would get two, because late benefits then count as much as early costs. That is a common mistake.",
          cue: "flow:people,price,upkeep",
          formula:
            "\\dfrac{20 \\times 6}{40 + 20 \\times 1} = 2 \\;\\; \\text{(wrong)}",
        },
      ],
      stop: {
        question:
          "A project has a BCR of 0.9. What is its NPV at the same rate?",
        say: "A project has a benefit-cost ratio of zero point nine. What is its net present value at the same rate?",
        choices: ["Below zero", "Exactly 0.9", "Above zero", "Zero"],
        answer: 0,
        because:
          "A ratio below one means that the costs are higher than the benefits. So benefits minus costs is negative, and both rules say no.",
      },
    },
    {
      id: "size",
      title: "A ratio hides the size",
      lines: [
        {
          say: "Now two bridges are possible, but only one can be built. The small one has the higher ratio.",
          cue: "size:3",
        },
        {
          say: "But the big one leaves twelve lakh of gain, and the small one only five. So take the big one.",
          cue: "size:4",
        },
        {
          say: "The ratio is good for another job. When the budget is short and there are many small projects, start with the highest ratios.",
          cue: "size:3",
        },
        {
          say: "So there are three ways to judge a project. All of them bring money to one time, and for a single project they say the same.",
          cue: "three:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Give each of the three a sentence, a formula and a rule. First net present value, an amount in taka.",
          cue: "write:1",
        },
        {
          say: "Then the internal rate of return, a rate in percent.",
          cue: "write:2",
        },
        {
          say: "Then the benefit-cost ratio, a number without a unit. For a company, the same number is called the profitability index.",
          cue: "write:3",
        },
        {
          say: "Set the three rules side by side.",
          cue: "write:4",
        },
        {
          say: "And finish with the case of two projects, where a rate or a ratio can mislead.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const life = rand.of([10, 15, 20]);
    const rate = rand.of([8, 10, 12]);
    const yearly = rand.of([12, 15, 18]);
    const lost = rand.of([2, 3]);
    const care = rand.of([1, 2]);
    const build = rand.of([60, 75]);
    const each = series(rate, life);
    const good = (yearly - lost) * each;
    const bad = build + care * each;
    const ratio = good / bad;
    const cost = rand.of([40, 50, 80]);
    const share = rand.of([1.1, 1.25, 1.4]);
    return [
      number(
        `A canal costs ${build} lakh Tk to build and ${care} lakh Tk a year for upkeep. It brings farmers ${yearly} lakh Tk a year, but fishermen lose ${lost} lakh Tk a year. Take ${life} years and ${rate}%, with a factor of ${tidy(each, 3)} for equal yearly amounts. What is the BCR? Give two decimals.`,
        tidy(ratio),
        "",
        `Benefits: $(${yearly} - ${lost}) \\times ${tidy(each, 3)} = ${tidy(good, 1)}$. Costs: $${build} + ${care} \\times ${tidy(each, 3)} = ${tidy(bad, 1)}$. So BCR = ${tidy(ratio)}, and the project is ${ratio >= 1 ? "worth it" : "not worth it"}.`,
        1.5,
      ),
      number(
        `The costs of a project are worth ${cost} lakh Tk today, and its BCR is ${share}. What is its NPV, in lakh Tk?`,
        tidy(cost * (share - 1)),
        "lakh Tk",
        `Benefits: $${share} \\times ${cost} = ${tidy(share * cost)}$. So the NPV is $${tidy(share * cost)} - ${cost} = ${tidy(cost * (share - 1))}$ lakh Tk.`,
      ),
      sort(
        rand,
        "A town builds a flyover. Where does each amount go?",
        {
          Benefit: ["Fuel that drivers save", "Fewer accidents"],
          Disbenefit: [
            "Shops below it lose customers",
            "More noise for the neighbours",
          ],
          Cost: ["Steel and concrete", "Painting it every five years"],
        },
        "Ask who feels it. What the people gain is a benefit, what they lose is a disbenefit, and what the town pays is a cost.",
      ),
      choice(
        rand,
        "Only one of two projects can be built. P: benefits 30, costs 20. Q: benefits 66, costs 50. All are present values in lakh Tk. Which one is better?",
        [
          "Q, because 16 is more than 10",
          "P, because 1.5 is more than 1.32",
          "P, because it costs less",
          "Both are the same, as both ratios are above 1",
        ],
        "The extra 30 of cost bring 36 more in benefits. That is a ratio of 1.2 for the extra money, so it is worth it.",
      ),
      choice(
        rand,
        "You leave out the discounting and just add up all years. What happens to the ratio of a project that costs money now and helps for many years?",
        [
          "It comes out too high",
          "It comes out too low",
          "It stays, as both sides are added the same way",
          "It becomes exactly 1",
        ],
        "The costs come early and hardly shrink. The benefits come late and should shrink a lot. Without discounting, late benefits look too big.",
      ),
      order(
        rand,
        "Find a benefit-cost ratio. Put the steps in order.",
        [
          "List who gains, who loses and what is paid",
          "Put a yearly value in taka on each of them",
          "Bring all values to today with the rate",
          "Divide the benefits, less the losses, by the costs",
          "Compare the ratio with 1",
        ],
        "Discounting comes before dividing. A ratio of amounts from different years says nothing.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [price, gain] = rand.of([
        [50, 9],
        [60, 11],
        [80, 14],
      ]);
      const each = series(10, 10);
      const value = gain * each;
      return {
        ask: `Discuss NPV, IRR and BCR briefly. Show NPV and BCR on a project that costs ${price} lakh Tk now and brings ${gain} lakh Tk a year for 10 years, at 10%.`,
        guide: [
          [
            2,
            "NPV: present value of the benefits minus that of the costs, in taka. Accept if $\\ge 0$. It shows the size of the gain",
          ],
          [
            2,
            "IRR: the rate at which NPV is zero, in percent. Accept if $\\ge$ MARR. It is easy to compare with a loan, but can mislead between two projects",
          ],
          [
            2,
            "BCR: present value of the benefits over that of the costs, without a unit. Accept if $\\ge 1$. It is used for public projects and short budgets",
          ],
          [
            1,
            `$${gain} \\times ${tidy(each, 3)} \\approx ${tidy(value, 1)}$, so $NPV \\approx ${tidy(value - price, 1)}$ lakh Tk and $BCR \\approx ${tidy(value / price)}$: accept`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: ["ee45541c-b4dd-4651-b460-d92de6bf8499"] },
};
export default lesson;
