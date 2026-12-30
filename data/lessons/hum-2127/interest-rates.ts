import {
  arrow,
  dot,
  graph,
  line,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";

/** One year of a deposit, with a mark wherever interest is added. */
const year = (
  y: number,
  name: string,
  times: number,
  end: string,
  part: string,
): Draw => [
  text(20, y - 44, name, { part, at: "start" }),
  text(20, y, "100", { part, at: "start" }),
  arrow(90, y, 560, y, { part }),
  Array.from({ length: times }, (_, i) =>
    dot(90 + ((i + 1) * 450) / times, y, { part, tone: "action" }),
  ),
  text(576, y, end, { part, tone: "action", at: "start" }),
];

const growth: Graph = { at: [100, 44, 440, 300], x: [0, 20], y: [0, 10] };
const at = placeIn(growth);

const lesson: Lesson = {
  id: "interest-rates",
  course: "Hum 2127",
  title: "Nominal and effective interest",
  topics: ["Market and effective interest rates"],
  asked:
    "In three of the ten finals we have, for 4 to 6 marks: a deposit that is compounded monthly or four times a year, and the effective rate shown by an example.",
  recap: "write",
  stages: {
    banks: {
      label:
        "One year in two banks that both promise twelve percent. Bank A adds interest once, and one hundred becomes 112. Bank B adds one percent every month, and one hundred becomes 112.68.",
      draw: [
        year(130, "Bank A: once", 1, "112", "a"),
        year(290, "Bank B: every month", 12, "112.68", "b"),
      ],
    },
    often: {
      head: ["12% a year, added", "$m$", "Effective"],
      rows: [
        ["once", "1", "12.00%"],
        ["twice", "2", "12.36%"],
        ["every quarter", "4", "12.55%"],
        ["every month", "12", "12.68%"],
        ["all the time", "$\\infty$", "12.75%"],
      ],
    },
    how: {
      steps: [
        "Rate of one period: $r/m$",
        "Number of periods: $m \\times t$",
        "$F = P\\left(1 + \\dfrac{r}{m}\\right)^{mt}$",
      ],
    },
    curves: {
      label:
        "Money over twenty years. With simple interest it grows along a straight line. With compound interest it bends upwards.",
      draw: [
        graph({
          ...growth,
          xName: "years",
          yName: "money",
          curves: [
            { f: (t) => 1 + 0.12 * t, part: "simple" },
            { f: (t) => 1.12 ** t, to: 19.6, part: "compound", tone: "action" },
          ],
        }),
        text(...at(14.5, 4), "simple", { part: "simple", at: "start" }),
        text(...at(15, 7.4), "compound", {
          part: "compound",
          tone: "action",
          at: "end",
        }),
        text(84, at(0, 1)[1], "P", { at: "end" }),
      ],
    },
    parts: {
      head: ["In the market rate", "Because"],
      rows: [
        ["a real reward", "the lender has to wait"],
        ["the expected inflation", "money will buy less"],
        ["something for the risk", "the borrower may not pay"],
      ],
    },
    write: {
      steps: [
        "Nominal: the yearly rate as it is quoted",
        "Effective: what one year really brings",
        "$i_e = \\left(1 + \\dfrac{r}{m}\\right)^m - 1$",
        "$F = P\\left(1 + \\dfrac{r}{m}\\right)^{mt}$",
        "Compare offers only by the effective rate",
      ],
    },
  },
  scenes: [
    {
      id: "banks",
      title: "Two banks, one number",
      lines: [
        {
          say: "Two banks promise twelve percent a year. Bank A adds the interest once, at the end of the year.",
          cue: "banks:a",
        },
        {
          say: "Bank B adds one percent every month. Which bank is better?",
          cue: "banks:b",
        },
        {
          say: "In bank B, the interest of January earns interest in February. This is compound interest: interest on interest.",
          cue: "banks:b",
        },
        {
          say: "So a hundred taka become a little more in bank B: a hundred and twelve point six eight.",
          cue: "banks:a,b",
          formula: "100 \\times 1.01^{12} = 112.68",
        },
        {
          say: "Twelve percent is the nominal rate, the one on the poster. What the year really brings is the effective rate.",
          cue: "banks:a,b",
        },
      ],
    },
    {
      id: "formula",
      title: "The effective rate",
      lines: [
        {
          say: "Let the nominal rate be r, and let the bank add interest m times a year. Then each period brings r over m.",
          cue: "often:1",
          formula: "\\text{one period: } \\dfrac{r}{m}",
        },
        {
          say: "Let it grow m times, and take away the one that you started with.",
          cue: "often:4",
          formula: "i_e = \\left(1 + \\dfrac{r}{m}\\right)^m - 1",
        },
        {
          say: "The more often interest is added, the more you get. But each step brings less than the one before.",
          cue: "often:4",
        },
        {
          say: "Even if it is added all the time, you don't get more than twelve point seven five percent here.",
          cue: "often:5",
          formula: "i_e = e^r - 1",
        },
      ],
      stop: {
        question:
          "A loan costs 2% every month. What is its effective rate for a year?",
        say: "A loan costs two percent every month. What is its effective rate for a year?",
        choices: ["24.0%", "26.8%", "2.0%", "12.2%"],
        answer: 1,
        because:
          "$1.02^{12} - 1 = 0.268$. The 24% is only the nominal rate, $12 \\times 2\\%$.",
      },
    },
    {
      id: "future",
      title: "A deposit over some years",
      lines: [
        {
          say: "Now leave the money there for t years. Simple interest adds the same amount every year.",
          cue: "curves:simple",
          formula: "F = P(1 + rt)",
        },
        {
          say: "Compound interest multiplies. So the curve bends upwards, and time does most of the work.",
          cue: "curves:compound",
          formula: "F = P\\left(1 + \\dfrac{r}{m}\\right)^{mt}",
        },
        {
          say: "Take ten thousand taka at eight percent, compounded every quarter, for three years. One quarter brings two percent.",
          cue: "how:1",
          formula: "\\dfrac{8\\%}{4} = 2\\%",
        },
        {
          say: "Three years have twelve quarters. So the money grows twelve times by two percent.",
          cue: "how:2",
          formula: "m \\times t = 4 \\times 3 = 12",
        },
        {
          say: "That gives twelve thousand six hundred and eighty-two taka.",
          cue: "how:3",
          formula: "10{,}000 \\times 1.02^{12} = 12{,}682",
        },
      ],
      stop: {
        question:
          "10% a year, compounded twice a year, for 5 years. By which factor does the money grow?",
        say: "The rate is ten percent a year, compounded twice a year, for five years. By which factor does the money grow?",
        choices: ["$1.05^{10}$", "$1.10^{10}$", "$1.05^{5}$", "$1.10^{5}$"],
        answer: 0,
        because:
          "Half a year brings 5%, and five years have ten halves. Change both the rate and the number of periods, never only one.",
      },
    },
    {
      id: "market",
      title: "The rate in the market",
      lines: [
        {
          say: "The market rate is what lenders and borrowers agree on. It pays for waiting, for the expected inflation, and for the risk.",
          cue: "parts",
        },
        {
          say: "Say that a bank gives nine percent, and prices rise by six. Then you really gain only about three. That's the real rate.",
          cue: "parts:2",
          formula: "\\text{real} \\approx \\text{nominal} - \\text{inflation}",
        },
        {
          say: "Offers in the money market add interest at different times. Their nominal rates can mislead you. Turn each one into an effective rate first.",
          cue: "often:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Explain both rates in one sentence each.",
          cue: "write:2",
        },
        {
          say: "Then the formula, with what r and m mean, and a small example such as one percent a month.",
          cue: "write:3",
        },
        {
          say: "For a deposit, write the rate of one period and the number of periods first. Then use the power.",
          cue: "write:4",
        },
        {
          say: "And say why it matters: only effective rates can be compared.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    // Only pairs with a tidy rate for one period.
    const [rate, times, often] = rand.of([
      [6, 2, "every half year"],
      [10, 2, "every half year"],
      [8, 4, "every quarter"],
      [10, 4, "every quarter"],
      [6, 12, "every month"],
      [9, 12, "every month"],
      [12, 12, "every month"],
    ] as [number, number, string][]);
    const effective = 100 * ((1 + rate / 100 / times) ** times - 1);
    const deposit = rand.of([2000, 8000, 20000]);
    const years = rand.of([3, 4, 5]);
    const factor = (1 + rate / 100 / times) ** (times * years);
    const month = rand.of([1, 1.5, 3]);
    const inflation = rand.of([4, 5, 7]);
    const quoted = inflation + rand.of([2, 3, 4]);
    const one = tidy(rate / times);
    return [
      number(
        `A bank pays ${rate}% a year, compounded ${often}. What is the effective rate for a year, in percent? Give two decimals.`,
        tidy(effective),
        "%",
        `One period brings $${rate}/${times} = ${one}\\%$. So $i_e = (1 + ${tidy(rate / times / 100, 4)})^{${times}} - 1 = ${tidy(effective)}\\%$.`,
        0.5,
      ),
      number(
        `You put ${money(deposit)} Tk in the bank at ${rate}% a year, compounded ${often}. How much is it after ${years} years?`,
        tidy(deposit * factor),
        "Tk",
        `${times * years} periods with ${one}% each: $${inMath(deposit)} \\times ${tidy(1 + rate / times / 100, 4)}^{${times * years}} = ${inMath(deposit * factor)}$ Tk.`,
        0.5,
      ),
      number(
        `A shop gives credit at ${month}% a month, compounded monthly. What is the nominal rate for a year, in percent?`,
        12 * month,
        "%",
        `$12 \\times ${month}\\% = ${12 * month}\\%$. That is the nominal rate. The effective one is higher: $${tidy(1 + month / 100, 3)}^{12} - 1 = ${tidy(100 * ((1 + month / 100) ** 12 - 1), 1)}\\%$.`,
        0.5,
      ),
      choice(
        rand,
        `A bank pays ${quoted}% for a year, and prices rise by ${inflation}%. About how much do you really gain?`,
        [
          `${quoted - inflation}%, the difference`,
          `${quoted}%, as the bank says`,
          `${quoted + inflation}%, the sum`,
          "Nothing, because prices rose",
        ],
        `The real rate is about $${quoted} - ${inflation} = ${quoted - inflation}\\%$. The exact one is a little smaller: $${tidy(1 + quoted / 100)}/${tidy(1 + inflation / 100)} - 1 = ${tidy(100 * ((1 + quoted / 100) / (1 + inflation / 100) - 1))}\\%$.`,
      ),
      choice(
        rand,
        "Which of these deposits is the best one after a year?",
        [
          "10% a year, compounded every month",
          "10% a year, compounded twice a year",
          "10% a year, compounded once a year",
          "10% a year, simple interest",
        ],
        "They give 10.47%, 10.25%, 10% and 10%. With the same nominal rate, the one that adds interest most often wins.",
      ),
      sort(
        rand,
        "Nominal or effective?",
        {
          Nominal: [
            "The number on the poster of a bank",
            "Twelve times the monthly rate",
          ],
          Effective: [
            "It holds interest on interest",
            "What a hundred taka really earn in a year",
            "The one to compare two offers with",
          ],
        },
        "Nominal is only a name for the rate. Effective tells what one year brings.",
      ),
      order(
        rand,
        "Find what a deposit is worth after some years. Put the steps in order.",
        [
          "Divide the yearly rate by the periods in a year",
          "Multiply the years by the periods in a year",
          "Raise one plus the rate of a period to this number",
          "Multiply by the deposit",
        ],
        "First make the rate and the number of periods fit together. Most mistakes happen there.",
      ),
    ];
  },
  written: [
    (rand) => {
      const deposit = rand.of([4000, 6000, 15000]);
      const rate = rand.of([6, 9, 12]);
      const years = rand.of([4, 8]);
      const each = tidy(rate / 12);
      const value = deposit * (1 + rate / 1200) ** (12 * years);
      return {
        ask: `What is compound interest? You put ${money(deposit)} Tk in the bank at ${rate}% a year, compounded monthly. What is it worth after ${years} years?`,
        guide: [
          [
            1,
            "Interest is added to the deposit, and then earns interest itself",
          ],
          [
            1,
            "$F = P\\left(1 + \\dfrac{r}{m}\\right)^{mt}$, with $m$ periods in a year",
          ],
          [
            1,
            `$r/m = ${rate}/12 = ${each}\\%$ a month, and $mt = ${12 * years}$ months`,
          ],
          [
            1,
            `$F = ${inMath(deposit)} \\times ${tidy(1 + rate / 1200, 4)}^{${12 * years}} = ${inMath(value)}$ Tk`,
          ],
        ],
      };
    },
    () => {
      const one = 100 * (1.0275 ** 4 - 1);
      return {
        ask: "Bank A pays 11.2% a year, compounded once. Bank B pays 11%, compounded four times a year. Which one is better? Use the example to explain why the effective rate matters.",
        guide: [
          [1, "The nominal rate does not say how often interest is added"],
          [
            1,
            "$i_e = \\left(1 + \\dfrac{r}{m}\\right)^m - 1$, with its letters explained",
          ],
          [1, "Bank A: one period, so $i_e = 11.2\\%$"],
          [
            2,
            `Bank B: $1.0275^4 - 1 = ${tidy(one)}\\%$. So B is better, though its nominal rate is lower`,
          ],
          [
            1,
            "Loans and deposits in the money market are compounded at different times, so only effective rates can be compared",
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "38b78a47-9a4e-4dd8-ac1e-a41a5a66ec12",
      "e2c87129-194e-4af0-840f-0adf13edbe96",
      "f50ff4a9-9b41-4ab2-8af1-ca5f39273622",
    ],
  },
};
export default lesson;
