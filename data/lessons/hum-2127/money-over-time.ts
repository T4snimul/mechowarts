import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";
import { cashFlow } from "./parts-finance";

/** Ten thousand taka on a time line, with a step of one year each time. */
const places = [80, 250, 420, 590];
const values = ["10,000", "11,000", "12,100", "13,310"];
const hop = (from: number, to: number, y: number, bend: number, part: string) =>
  path(
    `M${from} ${y}Q${(from + to) / 2} ${bend} ${to} ${y}` +
      `M${to + (to > from ? -17 : 17)} ${y + (bend < y ? -7 : 7)}L${to} ${y}` +
      `L${to + (to > from ? -2 : 2)} ${y + (bend < y ? -18 : 18)}`,
    { part, tone: "action" },
  );
const hops: Draw = [
  line(40, 215, 650, 215),
  places.map((x, year): Draw => [
    line(x, 208, x, 222),
    text(x, 181, values[year], { part: year ? "forward" : "forward back" }),
    text(x, 246, String(year), { small: true }),
  ]),
  text(676, 246, "year", { at: "end", small: true }),
  [0, 1, 2].map((i): Draw => [
    hop(places[i] + 12, places[i + 1] - 12, 152, 72, "forward"),
    text((places[i] + places[i + 1]) / 2, 78, "× 1.1", {
      part: "forward",
      tone: "action",
    }),
    hop(places[i + 1] - 12, places[i] + 12, 276, 356, "back"),
    text((places[i] + places[i + 1]) / 2, 352, "÷ 1.1", {
      part: "back",
      tone: "action",
    }),
  ]),
];

/** Four deposits, and what they have become at the end. */
const deposits: Draw = [
  line(44, 230, 606, 230),
  text(676, 230, "year", { at: "end", small: true }),
  [0, 1, 2, 3, 4].map((year): Draw => {
    const x = 82 + year * 122;
    const part = `pay p${year}`;
    return [
      line(x, 223, x, 237),
      text(x - 20, 202, String(year), { small: true }),
      year
        ? [arrow(x, 230, x, 316, { part }), text(x, 342, "5,000", { part })]
        : [],
    ];
  }),
  arrow(570, 230, 570, 78, { part: "sum", tone: "action" }),
  text(570, 48, "F = ?", { part: "sum", tone: "action" }),
];

const lesson: Lesson = {
  id: "money-over-time",
  course: "Hum 2127",
  title: "Time value of money",
  topics: ["Capital budgeting: Time value of money"],
  asked:
    "In four of the ten finals we have, for 2 to 5 marks each time: what the time value of money is, with an example, a deposit that grows for some years, and once the formula for equal payments.",
  recap: "write",
  stages: {
    gift: {
      label:
        "Two offers. Ten thousand taka now go to a bank at ten percent and are eleven thousand after a year. Ten thousand taka in a year stay ten thousand.",
      draw: [
        text(20, 82, "Take it now", { part: "now", at: "start" }),
        text(20, 136, "10,000", { part: "now", at: "start" }),
        arrow(134, 136, 520, 136, { part: "now", tone: "action" }),
        text(327, 108, "bank, 10%", { part: "now", tone: "action" }),
        text(540, 136, "11,000", {
          part: "now",
          tone: "action",
          at: "start",
        }),
        text(20, 256, "Wait for it", { part: "later", at: "start" }),
        text(20, 310, "0", { part: "later", at: "start" }),
        arrow(134, 310, 520, 310, { part: "later" }),
        text(540, 310, "10,000", { part: "later", at: "start" }),
        text(134, 376, "today", { at: "start", small: true }),
        text(520, 376, "in a year", { at: "end", small: true }),
      ],
    },
    why: {
      head: ["Reason", "In a year"],
      rows: [
        ["Money can earn", "a bank or a machine makes more of it"],
        ["Prices rise", "the same taka buy less"],
        ["Risk", "the promise may be broken"],
        ["People like now", "waiting has to be paid"],
      ],
    },
    hops: {
      label:
        "A time line from year zero to year three with ten thousand, eleven thousand, twelve thousand one hundred and thirteen thousand three hundred and ten taka. Each step forward multiplies by 1.1. Each step back divides by 1.1.",
      draw: hops,
    },
    offer: {
      label:
        "A cash flow diagram. Eight thousand taka go out in year zero, and twenty thousand come in after year ten.",
      draw: [
        line(60, 210, 604, 210),
        text(676, 210, "year", { at: "end", small: true }),
        text(120, 182, "0", { small: true }),
        text(560, 238, "10", { small: true }),
        arrow(120, 210, 120, 290, { part: "pay" }),
        text(120, 316, "8,000", { part: "pay" }),
        arrow(560, 210, 560, 80, { part: "get", tone: "action" }),
        text(560, 54, "20,000", { part: "get", tone: "action" }),
        path("M150 176Q330 60 516 132M498 134L516 132L506 117", {
          part: "rate",
          tone: "action",
        }),
        text(320, 150, "which rate?", { part: "rate", tone: "action" }),
      ],
    },
    annuity: {
      label:
        "Four deposits of five thousand taka point down at the end of years one to four. One arrow points up at year four: what they have become.",
      draw: deposits,
    },
    each: {
      head: ["Paid after year", "Can grow for", "Becomes"],
      rows: [
        ["1", "3 years", "6,655"],
        ["2", "2 years", "6,050"],
        ["3", "1 year", "5,500"],
        ["4", "0 years", "5,000"],
      ],
    },
    write: {
      steps: [
        "One taka today is worth more than one next year",
        "Why: it can earn, prices rise, risk",
        "Example: 10,000 Tk become 11,000 at 10%",
        "$F = P(1+r)^n$ and $P = \\dfrac{F}{(1+r)^n}$",
        "$F = A\\,\\dfrac{(1+r)^n - 1}{r}$ for equal payments",
      ],
    },
  },
  scenes: [
    {
      id: "now",
      title: "Now or in a year?",
      lines: [
        {
          say: "Somebody owes you ten thousand taka. You can have it today, or in a year. Which one do you take?",
          cue: "gift:now,later",
        },
        {
          say: "Take it today. In a bank at ten percent, it is eleven thousand after a year. If you wait, it is only ten.",
          cue: "gift:now",
          formula: "10{,}000 \\times 1.1 = 11{,}000",
        },
        {
          say: "So a taka today is worth more than a taka in a year. This is the time value of money.",
          cue: "gift:now,later",
          formula: "",
        },
        {
          say: "The first reason is that money can earn. It lies in a bank, or it buys a machine that makes more of it.",
          cue: "why:1",
        },
        {
          say: "Prices also rise, so the same taka will buy less. A promise can be broken. And most people would rather have a thing now.",
          cue: "why:4",
        },
      ],
    },
    {
      id: "forward",
      title: "Forward in time",
      lines: [
        {
          say: "Put the money on a time line. A step of one year forward multiplies it by one plus the interest rate.",
          cue: "hops:forward",
          formula: "\\times (1 + r)",
        },
        {
          say: "After three steps, ten thousand have become thirteen thousand three hundred and ten.",
          cue: "hops:forward",
          formula: "10{,}000 \\times 1.1^3 = 13{,}310",
        },
        {
          say: "P is the present value, F is the future value, and n is the number of years between them.",
          cue: "hops:forward",
          formula: "F = P(1 + r)^n",
        },
        {
          say: "Don't just add ten percent three times. That is simple interest, and it forgets the interest on the interest.",
          cue: "hops:forward",
          formula: "10{,}000 \\times (1 + 3 \\times 0.1) = 13{,}000",
        },
      ],
      stop: {
        question:
          "20,000 Tk lie in a bank at 10%, compounded every year. How much are they after 2 years?",
        say: "Twenty thousand taka lie in a bank at ten percent, compounded every year. How much are they after two years?",
        choices: ["22,000 Tk", "24,000 Tk", "24,200 Tk", "40,000 Tk"],
        answer: 2,
        because:
          "$20{,}000 \\times 1.1^2 = 24{,}200$ Tk. With 24,000 Tk, the second year would earn nothing on the 2,000 Tk of the first.",
      },
    },
    {
      id: "back",
      title: "Back in time",
      lines: [
        {
          say: "A step back divides by the same number. So a future amount gets smaller on its way to today.",
          cue: "hops:back",
          formula: "P = \\dfrac{F}{(1 + r)^n}",
        },
        {
          say: "Taka of different years can't be added. First bring them all to the same year. Then add them, or compare them.",
          cue: "hops:back,forward",
        },
        {
          say: "The formula also finds the rate. You pay eight thousand taka now, and somebody promises you twenty thousand after ten years.",
          cue: "offer:pay,get",
          formula: "1 + r = \\left(\\dfrac{F}{P}\\right)^{1/n}",
        },
        {
          say: "The money grows two and a half times in ten years. The tenth root of that is one point zero nine six.",
          cue: "offer:rate,pay,get",
          formula: "r = 2.5^{1/10} - 1 = 9.6\\%",
        },
        {
          say: "So the offer pays nine point six percent a year. If a safe bank pays you more, say no.",
          cue: "offer:rate",
        },
      ],
      stop: {
        question:
          "You will get 50,000 Tk after 4 years. The rate is 8%. What is this worth today?",
        say: "You will get fifty thousand taka after four years. The rate is eight percent. What is this worth today?",
        choices: [
          "$50{,}000 \\times 1.08^4$",
          "$\\dfrac{50{,}000}{1.08^4}$",
          "$\\dfrac{50{,}000}{1.08 \\times 4}$",
          "$\\dfrac{50{,}000}{1 + 4 \\times 0.08}$",
        ],
        answer: 1,
        because:
          "Going back in time divides, once for each year. That is 36,751 Tk. A present value is always smaller than the future one.",
      },
    },
    {
      id: "annuity",
      title: "The same amount every year",
      lines: [
        {
          say: "Now you pay the same amount into the bank at the end of every year. Equal payments like these are called an annuity.",
          cue: "annuity:pay",
        },
        {
          say: "Say five thousand taka, four times, at ten percent. The first one is paid after year one, so it has only three years to grow.",
          cue: "each:1",
          formula: "5{,}000 \\times 1.1^3 = 6{,}655",
        },
        {
          say: "The last one is paid on the last day. It earns nothing.",
          cue: "each:4",
          formula: "5{,}000 \\times 1.1^0 = 5{,}000",
        },
        {
          say: "Together they are twenty-three thousand two hundred and five taka. You need not add them one by one, because there is a formula.",
          cue: "annuity:sum,pay",
          formula: "F = A\\,\\dfrac{(1 + r)^n - 1}{r}",
        },
        {
          say: "Here A is one payment, and n is the number of payments.",
          cue: "annuity:sum,pay",
          formula: "5{,}000 \\times \\dfrac{1.1^4 - 1}{0.1} = 23{,}205",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First say what it means, in one sentence.",
          cue: "write:1",
        },
        {
          say: "Then the reasons. Earning comes first, because it is true even when prices don't rise.",
          cue: "write:2",
        },
        {
          say: "Then an example with numbers. It earns marks, and it takes two lines.",
          cue: "write:3",
        },
        {
          say: "Forward in time you multiply. Back in time you divide.",
          cue: "write:4",
        },
        {
          say: "And for equal payments, one factor does all of them at once.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rate = rand.of([6, 8, 9, 12]);
    const years = rand.of([4, 5, 6]);
    const deposit = rand.of([3000, 7000, 15000]);
    const grown = deposit * (1 + rate / 100) ** years;
    const later = rand.of([40000, 60000, 90000]);
    const wait = rand.of([3, 5, 7]);
    const today = later / (1 + rate / 100) ** wait;
    const pay = rand.of([2000, 4000, 10000]);
    const times = rand.of([4, 5, 6]);
    const growth = (1 + rate / 100) ** times;
    const series = (growth - 1) / (rate / 100);
    // How many times the money grows, and in how many years.
    const [fold, span] = rand.of([
      [2, 6],
      [2, 9],
      [3, 10],
      [3, 12],
    ]);
    const found = 100 * (fold ** (1 / span) - 1);
    const one = tidy(1 + rate / 100);
    return [
      number(
        `You put ${money(deposit)} Tk in a bank at ${rate}%, compounded every year. How much is it after ${years} years?`,
        tidy(grown),
        "Tk",
        `$${inMath(deposit)} \\times ${one}^{${years}} = ${inMath(grown)}$ Tk. With simple interest it would be only ${money(deposit * (1 + (rate * years) / 100))} Tk.`,
        0.5,
      ),
      number(
        `A company promises you ${money(later)} Tk after ${wait} years. Your rate is ${rate}%. What is this promise worth today?`,
        tidy(today),
        "Tk",
        `Back in time divides: $\\dfrac{${inMath(later)}}{${one}^{${wait}}} = ${inMath(today)}$ Tk.`,
        0.5,
      ),
      choice(
        rand,
        `You pay ${money(pay)} Tk into a bank at the end of each year, ${times} times, at ${rate}%. For how many years does the first payment earn interest until the last payment?`,
        [
          `${times - 1} years`,
          `${times} years`,
          `${times + 1} years`,
          `${times - 2} years`,
        ],
        `The first payment is made at the end of year 1, and the last at the end of year ${times}. That is ${times - 1} years. So $F = A(1 + ... + (1+r)^{${times - 1}})$.`,
      ),
      number(
        `You save ${money(pay)} Tk at the end of each year, ${times} times, at ${rate}%. How much do you have right after the last payment?`,
        tidy(pay * series),
        "Tk",
        `$${inMath(pay)} \\times \\dfrac{${one}^{${times}} - 1}{${tidy(rate / 100)}} = ${inMath(pay)} \\times ${tidy(series, 4)} \\approx ${inMath(pay * series)}$ Tk.`,
        0.5,
      ),
      number(
        `Somebody offers you ${fold} times your money after ${span} years. Which yearly rate is that, in percent? Give one decimal.`,
        tidy(found),
        "%",
        `$r = ${fold}^{1/${span}} - 1 = ${tidy(found)}\\%$. Dividing ${100 * (fold - 1)}% by ${span} years is wrong: it forgets the interest on the interest.`,
        1,
      ),
      sort(
        rand,
        "Multiply by $(1+r)^n$, or divide by it?",
        {
          Multiply: [
            "What a deposit of today will be in 5 years",
            "The value in year 8 of money from year 3",
          ],
          Divide: [
            "What a payment in 5 years is worth today",
            "The deposit you need now for a goal in 6 years",
          ],
        },
        "Forward on the time line multiplies, back divides. Here $n$ counts the years between the two, so from year 3 to year 8 it is 5.",
      ),
      order(
        rand,
        "You want to compare two offers that pay in different years. Put the steps in order.",
        [
          "Draw both offers on a time line",
          "Choose one year for the comparison, such as today",
          "Bring every payment to that year with the rate",
          "Add up each offer and compare the sums",
        ],
        "Amounts of different years can't be added. So the time comes first, and the adding last.",
      ),
    ];
  },
  written: [
    (rand) => {
      const rate = rand.of([8, 10, 12]);
      return {
        ask: "Explain the time value of money with an example. Why does money have it?",
        guide: [
          [1, "The same amount is worth more today than later"],
          [
            1,
            "It can earn: in a bank it brings interest, in a machine it brings profit",
          ],
          [1, "Inflation: later the same taka buy less"],
          [1, "Risk and waiting: a later payment may not come"],
          [
            1,
            `An example: 5,000 Tk today at ${rate}% are $5{,}000 \\times ${tidy(1 + rate / 100)} = ${inMath(50 * (100 + rate))}$ Tk after a year. So 5,000 Tk in a year are worth only ${money(5000 / (1 + rate / 100))} Tk today`,
          ],
        ],
      };
    },
    (rand) => {
      const rate = rand.of([7, 9, 11]);
      const amount = rand.of([4000, 6000]);
      const [first, second] = rand.of([
        [5, 9],
        [6, 10],
      ]);
      const one = tidy(1 + rate / 100);
      const at = (years: number) => amount * (1 + rate / 100) ** years;
      const series = ((1 + rate / 100) ** first - 1) / (rate / 100);
      return {
        ask: `(i) A bank pays ${rate}%, compounded every year. How much are ${money(amount)} Tk after ${first} and after ${second} years? (ii) State the future value of an annuity, and find it for ${money(amount)} Tk at the end of each of ${first} years.`,
        guide: [
          [1, "$F = P(1+r)^n$"],
          [
            1,
            `$${inMath(amount)} \\times ${one}^{${first}} = ${inMath(at(first))}$ Tk`,
          ],
          [
            1,
            `$${inMath(amount)} \\times ${one}^{${second}} = ${inMath(at(second))}$ Tk`,
          ],
          [
            2,
            "$F = A\\,\\dfrac{(1+r)^n - 1}{r}$, with $A$ paid at the end of each of $n$ years",
          ],
          [
            1,
            `$${inMath(amount)} \\times ${tidy(series, 4)} \\approx ${inMath(amount * series)}$ Tk`,
          ],
        ],
        figure: {
          label: "Equal payments go out at the end of each year.",
          draw: cashFlow([0, ...Array.from({ length: first }, () => -1)], {
            highest: 90,
            y: 160,
            names: [undefined, ...Array.from({ length: first }, () => "A")],
          }),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "ccad81d8-fa04-47dc-b214-ce137cc19391",
      "1cf4cb88-7385-4719-8bad-41cf8abe6da5",
      "e6e54f92-7a77-4189-81b8-7d55bebbebda",
      "b703466a-cc8d-47e3-a281-0690593078d7",
      "0502e8aa-19e3-4f0f-b219-75e753afad88",
      "d59a994d-af80-463b-b0d2-4d299e480a55",
    ],
  },
};
export default lesson;
