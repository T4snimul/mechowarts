import { path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";
import { cashFlow, factor, npv, series } from "./parts-finance";

/** The robot of the lesson, in thousand taka. */
const robot = [-350, 120, 100, 150, 100];
/** Two projects of the same price, one with even money and one that waits. */
const even = [-500, 130, 130, 130, 130, 130, 130];
const late = [-500, 0, 0, 0, 0, 0, 1000];

const promise: Draw = [
  cashFlow([0, 0, 0, 100], {
    y: 250,
    names: [undefined, undefined, undefined, "100"],
    part: "future",
  }),
  path("M80 250V160M73 173L80 160L87 173", {
    part: "today",
    tone: "action",
    dashed: true,
  }),
  text(80, 134, "75.1", { part: "today", tone: "action" }),
  path("M530 116Q320 40 128 118M147 119L128 118L138 102", { part: "back" }),
  text(320, 46, "÷ 1.1^3", { part: "back" }),
];

const lesson: Lesson = {
  id: "present-value",
  course: "Hum 2127",
  title: "Net present value",
  topics: ["Present value calculation"],
  asked:
    "In every final since 2022, for 4 or 5 marks: accept a project or not, or choose one of two, by net present value. The final of 2016 asked for the formulas and what a negative value means.",
  recap: "write",
  stages: {
    one: {
      label:
        "A hundred thousand taka come in after year three. An arrow leads back to today, where they are worth 75.1 thousand.",
      draw: promise,
    },
    robot: {
      label:
        "The cash flow diagram of a robot, in thousand taka. 350 go out in year zero. 120, 100, 150 and 100 come in at the end of years one to four.",
      draw: cashFlow(robot),
    },
    table: {
      head: ["Year", "Flow", "Factor", "Today"],
      rows: [
        ["0", "−350", "1", "−350.0"],
        ["1", "120", "0.909", "109.1"],
        ["2", "100", "0.826", "82.6"],
        ["3", "150", "0.751", "112.7"],
        ["4", "100", "0.683", "68.3"],
        ["", "", "NPV", "22.7"],
      ],
    },
    rule: {
      head: ["NPV", "The project earns", "So"],
      rows: [
        ["above 0", "more than the rate", "accept"],
        ["0", "just the rate", "accept"],
        ["below 0", "less than the rate", "reject"],
      ],
    },
    pair: {
      label:
        "Two cash flow diagrams, in thousand taka. Both projects cost 500. A brings 130 at the end of each of six years. B brings 1000 at the end of year six.",
      draw: [
        text(20, 14, "A", { part: "a", at: "start" }),
        cashFlow(even, {
          y: 90,
          highest: 88,
          most: 1000,
          years: false,
          part: "a",
          to: 600,
        }),
        text(20, 236, "B", { part: "b", at: "start" }),
        cashFlow(late, {
          y: 326,
          highest: 88,
          years: false,
          part: "b",
          to: 600,
        }),
        [1, 2, 3, 4, 5, 6].map((year) =>
          text(80 + (year * 520) / 6, 354, String(year), {
            small: true,
            part: "b",
          }),
        ),
      ],
    },
    write: {
      steps: [
        "Cash flow diagram, year 0 to $n$",
        "Factor of each year: $\\dfrac{1}{(1+r)^n}$",
        "Equal flows: $\\dfrac{1 - (1+r)^{-n}}{r}$",
        "Table, add up, and the price has a minus",
        "NPV $\\ge 0$: accept. Of two: the higher one",
      ],
    },
  },
  scenes: [
    {
      id: "back",
      title: "What is a promise worth?",
      lines: [
        {
          say: "A customer will pay you a hundred thousand taka, but only in three years. What is this promise worth today?",
          cue: "one:future",
        },
        {
          say: "Ask it the other way round. How much must lie in the bank today, to be a hundred thousand in three years?",
          cue: "one:today,future",
        },
        {
          say: "At ten percent it is seventy-five thousand one hundred. This is the present value. To go back in time, you divide.",
          cue: "one:today,back,future",
          formula: "PV = \\dfrac{100}{1.1^3} = 75.1",
        },
        {
          say: "One taka divided like this is the discount factor. It is smaller for every later year, and for every higher rate.",
          cue: "one:back,today",
          formula: "\\text{factor} = \\dfrac{1}{(1 + r)^n}",
        },
      ],
    },
    {
      id: "robot",
      title: "Draw the money first",
      lines: [
        {
          say: "Now a real decision. A robot costs three hundred and fifty thousand taka, and it saves money for four years. Do you buy it?",
          cue: "robot:in,out",
        },
        {
          say: "Draw it on a time line. Money that you pay points down, and it gets a minus. Money that you get points up.",
          cue: "robot:in,out",
        },
        {
          say: "You pay the price today, in year zero. So nothing is taken off. Its factor is one.",
          cue: "robot:y0",
        },
        {
          say: "What comes in during a year is counted at its end. So the first saving already gets the factor of year one.",
          cue: "robot:y1",
        },
      ],
      stop: {
        question:
          "The rate is 12%. Which factor belongs to money at the end of year 2?",
        say: "The rate is twelve percent. Which factor belongs to money at the end of year two?",
        choices: [
          "$1 - 2 \\times 0.12 = 0.76$",
          "$1/1.12 = 0.893$",
          "$1.12^2 = 1.254$",
          "$1/1.12^2 = 0.797$",
        ],
        answer: 3,
        because:
          "Two years back means dividing twice by 1.12. A factor above one would make later money worth more, and that can't be.",
      },
    },
    {
      id: "npv",
      title: "Net present value",
      lines: [
        {
          say: "Make a table with one row for each year: the cash flow, its factor, and the two multiplied.",
          cue: "table:2",
          formula: "120 \\times 0.909 = 109.1",
        },
        {
          say: "Go on until the last year. The price stays in the table, with its minus.",
          cue: "table:5",
          formula: "",
        },
        {
          say: "The sum of the last column is the net present value. Here it is twenty-two thousand seven hundred taka.",
          cue: "table:6",
          formula: "NPV = -C_0 + \\sum \\dfrac{C_t}{(1 + r)^t}",
        },
        {
          say: "It is above zero, so buy the robot. You get your money back, ten percent on it for every year, and this amount on top.",
          cue: "rule:1",
        },
        {
          say: "Can it be negative? Yes. If you want fourteen percent, the same robot comes to minus seven thousand three hundred.",
          cue: "rule:3",
          formula: "\\text{at } 14\\%: \\; NPV = -7.3",
        },
        {
          say: "It still brings in more taka than it costs. But your money could earn fourteen percent elsewhere, and here it earns less.",
          cue: "robot:in,out",
        },
      ],
      stop: {
        question: "The NPV of a project is exactly zero. What does that mean?",
        say: "The net present value of a project is exactly zero. What does that mean?",
        choices: [
          "It brings in as many taka as it costs",
          "It earns exactly the discount rate",
          "It never gets its price back",
          "It earns no interest on the money",
        ],
        answer: 1,
        because:
          "The factors have already taken the rate off. So zero means: the price is back, with the interest you asked for, and nothing more.",
      },
    },
    {
      id: "two",
      title: "Two projects",
      lines: [
        {
          say: "Two projects cost five hundred thousand each. Project A brings a hundred and thirty a year, for six years. Project B brings one thousand, all at the end.",
          cue: "pair:a,b",
        },
        {
          say: "In plain taka, B looks better: a thousand against seven hundred and eighty. But look at the time.",
          cue: "pair:b",
          formula: "6 \\times 130 = 780 < 1000",
        },
        {
          say: "For equal amounts you need only one factor. It is the sum of the six single ones.",
          cue: "pair:a",
          formula: "PV = A\\,\\dfrac{1 - (1 + r)^{-n}}{r}",
        },
        {
          say: "At fourteen percent it is three point eight eight nine. So A comes to plus six.",
          cue: "pair:a",
          formula: "130 \\times 3.889 - 500 = 6",
        },
        {
          say: "B has to wait six years, and its thousand shrinks to four hundred and fifty-six. That is minus forty-four. So choose A.",
          cue: "pair:b",
          formula: "1000 \\times 0.456 - 500 = -44",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the cash flow diagram first. It shows the sign and the year of every amount, and most mistakes happen there.",
          cue: "write:1",
        },
        {
          say: "Then the factors, with at least three decimals.",
          cue: "write:2",
        },
        {
          say: "When all yearly amounts are equal, use the one factor for all of them.",
          cue: "write:3",
        },
        {
          say: "Then the table and its sum. Don't forget to take off the price.",
          cue: "write:4",
        },
        {
          say: "End with a sentence: accept, or reject, and why. That sentence has marks too.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rate = rand.of([8, 10, 12, 15]);
    const wait = rand.of([3, 4, 6]);
    const later = rand.of([20000, 45000, 80000]);
    const one = tidy(1 + rate / 100);
    // A project that is good at the low rate and bad at the high one.
    const [flows, low, high] = rand.of([
      [[-300, 100, 120, 140, 60], 10, 18],
      [[-240, 90, 80, 100, 50], 9, 16],
      [[-420, 150, 140, 130, 140], 8, 15],
      [[-180, 40, 70, 80, 50], 8, 15],
    ] as [number[], number, number][]);
    const good = npv(low, flows);
    const plain = flows.reduce((sum, flow) => sum + flow, 0);
    const save = rand.of([60, 75, 90]);
    const life = rand.of([5, 8, 10]);
    const ask = rand.of([10, 12, 14]);
    const single = 100 * factor(rate, wait);
    const list = (all: number[]) => all.join(", ");
    return [
      number(
        `You will get ${money(later)} Tk after ${wait} years. The discount rate is ${rate}%. What is the present value?`,
        tidy(later * factor(rate, wait)),
        "Tk",
        `$\\dfrac{${inMath(later)}}{${one}^{${wait}}} = ${inMath(later)} \\times ${tidy(factor(rate, wait), 4)} \\approx ${inMath(later * factor(rate, wait))}$ Tk.`,
        0.5,
      ),
      number(
        `A machine costs ${-flows[0]} thousand Tk today. It brings ${list(flows.slice(1))} thousand Tk at the end of years 1 to 4. What is its NPV at ${low}%, in thousand Tk? Use factors with four decimals, and give one decimal.`,
        tidy(good),
        "thousand Tk",
        `$${flows[0]} + ${flows
          .slice(1)
          .map((flow, i) => `${tidy(flow * factor(low, i + 1), 1)}`)
          .join(
            " + ",
          )} \\approx ${tidy(good, 1)}$. It is above zero, so accept.`,
        2,
      ),
      choice(
        rand,
        `A project costs ${-flows[0]} thousand Tk and brings back ${plain - flows[0]} thousand Tk over four years. At ${high}% its NPV is ${tidy(npv(high, flows), 1)} thousand Tk. What do you say?`,
        [
          `Reject: it earns less than ${high}% a year`,
          `Accept: it brings ${plain} thousand Tk more than it costs`,
          "Reject: it never gets its price back",
          "Impossible: with a profit, an NPV can't be negative",
        ],
        `It does bring back more taka than it costs. But they come late, and at ${high}% the money would earn more elsewhere.`,
      ),
      number(
        `A machine saves ${save} thousand Tk at the end of each of ${life} years. The rate is ${ask}%. What are all these savings worth today, in thousand Tk?`,
        tidy(save * series(ask, life)),
        "thousand Tk",
        `One factor for all: $\\dfrac{1 - ${tidy(1 + ask / 100)}^{-${life}}}{${ask / 100}} = ${tidy(series(ask, life), 3)}$. So $${save} \\times ${tidy(series(ask, life), 3)} \\approx ${tidy(save * series(ask, life), 1)}$ thousand Tk.`,
        1,
      ),
      sort(
        rand,
        "Up or down in the cash flow diagram of a new machine?",
        {
          "Up (plus)": [
            "The yearly saving in wages",
            "What a buyer pays for it at the end of its life",
          ],
          "Down (minus)": [
            "The price in year 0",
            "Its electricity every year",
            "A new motor in year 3",
          ],
        },
        "What comes to you points up, and what you pay points down. The sale at the end belongs to the last year, so it gets the factor of that year.",
      ),
      choice(
        rand,
        `At ${rate}%, money of year ${wait} has the factor ${tidy(single / 100, 3)}. What happens to this factor when the rate goes up?`,
        [
          "It falls, so late money counts even less",
          "It rises, because the money earns more",
          "It stays, because the year is the same",
          "It rises above one after enough years",
        ],
        "You divide by a bigger number. That is why a high rate is hard on projects that bring their money late.",
      ),
      order(
        rand,
        "Decide with NPV. Put the steps in order.",
        [
          "Draw the cash flows with their year and sign",
          "Find the discount factor of each year",
          "Multiply each cash flow by its factor",
          "Add everything, the price with its minus",
          "Accept if the sum is not below zero",
        ],
        "The signs and years come first, because a wrong year spoils every step after it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const rate = rand.of([12, 13]);
      const yearly = rand.of([260, 270]);
      const end = rand.of([2400, 2600]);
      const life = 8;
      const a = yearly * series(rate, life) - 900;
      const b = end * factor(rate, life) - 900;
      const best = a > b ? "A" : "B";
      return {
        ask: `You have 900 thousand Tk for one of two projects. Project A brings ${yearly} thousand Tk at the end of each of ${life} years. Project B brings only one amount, ${money(end)} thousand Tk, at the end of year ${life}. The discount rate is ${rate}%. Which one do you choose by net present value?`,
        guide: [
          [
            1,
            "The two cash flow diagrams, or a table with year, flow and factor",
          ],
          [
            1,
            `A: factor $\\dfrac{1 - ${tidy(1 + rate / 100)}^{-${life}}}{${rate / 100}} = ${tidy(series(rate, life), 3)}$`,
          ],
          [
            1,
            `$NPV_A = ${yearly} \\times ${tidy(series(rate, life), 3)} - 900 \\approx ${tidy(a, 0)}$ thousand Tk`,
          ],
          [
            1,
            `$NPV_B = ${inMath(end)} \\times ${tidy(factor(rate, life), 4)} - 900 \\approx ${tidy(b, 0)}$ thousand Tk`,
          ],
          [
            1,
            `Choose ${best}: its NPV is higher${Math.min(a, b) < 0 ? ", and the other one is even below zero" : ""}`,
          ],
        ],
      };
    },
    () => ({
      ask: "What is net present value? Can it ever be negative? Explain.",
      guide: [
        [
          1,
          "The present value of all money that comes in, minus the present value of all money that goes out, at a given rate",
        ],
        [1, "$NPV = -C_0 + \\sum \\dfrac{C_t}{(1+r)^t}$"],
        [
          1,
          "Yes. It is negative when the project earns less than the discount rate, even if it brings back more taka than it costs. Such a project is rejected",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "2fab5a97-dc63-4035-b4b5-19e1d2e19189",
      "3aa0101f-992a-4402-a8d2-51d421ca8a9f",
      "47ab0dfb-09b3-4776-b777-61df2f747551",
      "c795ae55-9d6d-4614-8f25-e4e38a34bf52",
      "7f30fc2d-aea7-4086-8ef6-0148fa34ba51",
      "537ae596-0306-4317-b588-cbd8c8590bc4",
    ],
  },
};
export default lesson;
