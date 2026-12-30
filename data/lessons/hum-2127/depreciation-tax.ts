import {
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";

/** A milling machine, in thousand taka: its value after each of five years. */
const straight = [0, 1, 2, 3, 4, 5].map((year) => 500 - 90 * year);
const falling = [0, 1, 2, 3, 4, 5].map((year) => 500 * 0.7 ** year);

const plot: Graph = { at: [110, 40, 440, 300], x: [0, 5.4], y: [0, 540] };
const at = placeIn(plot);
const curve = (values: number[], look: Look): Draw => [
  path("M" + values.map((v, year) => at(year, v).join(" ")).join("L"), look),
  values.map((v, year) => dot(...at(year, v), look)),
];

/** Where 200 thousand taka of one year go. 3 units of the sheet for each. */
const tax = 0.25 * (200 - 90);
const cut = (from: number, to: number, top: string, look: Look): Draw => [
  path(`M${40 + 3 * from} 170H${40 + 3 * to}v90H${40 + 3 * from}z`, look),
  text(40 + 1.5 * (from + to), 215, String(tidy(to - from)), {
    ...look,
    small: true,
  }),
  text(40 + 1.5 * (from + to), 146, top, look),
];

const lesson: Lesson = {
  id: "depreciation-tax",
  course: "Hum 2127",
  title: "Depreciation and tax",
  topics: ["Accounting for depreciation and income tax"],
  asked:
    "Only in the final of 2022: 2 marks for what depreciation is, and 4 for tax and its canons. But six of the ten finals we have want machines or furniture depreciated in the final accounts.",
  recap: "write",
  stages: {
    value: {
      label:
        "The value of a machine over five years, in thousand taka. It starts at 500. By the straight line it falls by 90 a year, down to 50. By the declining balance it falls fast at first and then slowly, down to 84.",
      draw: [
        graph({
          ...plot,
          xName: "year",
          yName: "value",
          xMarks: [1, 2, 3],
          yMarks: [50, 500],
          curves: [],
        }),
        curve(straight, { part: "straight" }),
        curve(falling, { part: "falling", tone: "action" }),
        text(...at(2.6, 372), "straight line", {
          part: "straight",
          at: "start",
        }),
        text(...at(0.25, 130), "declining", {
          part: "falling",
          tone: "action",
          at: "start",
        }),
      ],
    },
    why: {
      points: [
        "Wear: it is used, and parts get loose",
        "Time: rust and dust, also without work",
        "Better machines come, so nobody wants it",
      ],
    },
    years: {
      head: ["Year", "Straight line", "Declining, 30%"],
      rows: [
        ["1", "90", "150.0"],
        ["2", "90", "105.0"],
        ["3", "90", "73.5"],
        ["4", "90", "51.5"],
        ["5", "90", "36.0"],
        ["Left", "50", "84.0"],
      ],
    },
    cash: {
      label:
        "One bar of 200 thousand taka that a machine brings in a year. 27.5 go to tax, 90 are depreciation, and 82.5 are profit. The last two together are 172.5 of cash that stays in the company.",
      draw: [
        path("M40 92V76H640V92", { part: "all" }),
        text(340, 48, "200 come in", { part: "all" }),
        cut(0, tax, "tax", { part: "tax" }),
        cut(tax, tax + 90, "depreciation", { part: "wear stays" }),
        cut(tax + 90, 200, "profit", { part: "profit stays", tone: "action" }),
        line(40 + 3 * tax, 282, 640, 282, { part: "stays", tone: "action" }),
        path(`M${40 + 3 * tax} 274v16M640 274v16`, {
          part: "stays",
          tone: "action",
        }),
        text(40 + 1.5 * (tax + 200), 316, "172.5 stay as cash", {
          part: "stays",
          tone: "action",
        }),
      ],
    },
    canons: {
      head: ["Canon", "The tax is"],
      rows: [
        ["Equality", "by ability: who has more, pays more"],
        ["Certainty", "clear: how much, when and how"],
        ["Convenience", "taken when it is easy to pay"],
        ["Economy", "cheap to collect"],
      ],
    },
    write: {
      steps: [
        "Depreciation: the cost of an asset, spread over its life",
        "Straight line: $\\dfrac{\\text{cost} - \\text{salvage}}{\\text{life}}$",
        "Declining: % of the value that is left",
        "No cash leaves, but the tax gets smaller",
        "Tax: a payment that the law demands",
        "Four canons, one line each",
      ],
    },
  },
  scenes: [
    {
      id: "value",
      title: "Where did the value go?",
      lines: [
        {
          say: "A company buys a milling machine for five hundred thousand taka. Five years later it is sold for fifty. Where did the rest go?",
          cue: "value:straight",
        },
        {
          say: "It was used up. Parts wear out, rust works even at night, and one day better machines are on the market.",
          cue: "why:3",
        },
        {
          say: "So every year uses a part of the machine, and every year has to carry a part of its cost. This part is the depreciation.",
          cue: "value:straight",
        },
        {
          say: "Without it, the first year would show a big loss, and the other years too much profit.",
          cue: "value:straight",
        },
      ],
    },
    {
      id: "methods",
      title: "Two ways to spread it",
      lines: [
        {
          say: "The straight line takes the same amount every year. What you still get at the end is the salvage value, so take it off first.",
          cue: "value:straight",
          formula: "D = \\dfrac{\\text{cost} - \\text{salvage}}{\\text{life}}",
        },
        {
          say: "Here that is ninety thousand taka a year.",
          cue: "years:1",
          formula: "\\dfrac{500 - 50}{5} = 90",
        },
        {
          say: "The declining balance takes the same percentage every year, but of the value that is left. So the first years carry the most.",
          cue: "value:falling",
          formula: "D = \\text{rate} \\times \\text{value left}",
        },
        {
          say: "With thirty percent, year one takes a hundred and fifty. Then three hundred and fifty are left, and year two takes thirty percent of that.",
          cue: "years:2",
          formula: "0.3 \\times (500 - 150) = 105",
        },
        {
          say: "Cost minus all depreciation so far is the book value. This is what the balance sheet shows.",
          cue: "years:6",
          formula: "\\text{book value} = \\text{cost} - \\sum D",
        },
      ],
      stop: {
        question:
          "A lathe costs 260,000 Tk. After 8 years it is worth 20,000 Tk. What is its yearly depreciation by the straight line?",
        say: "A lathe costs two hundred and sixty thousand taka. After eight years it is worth twenty thousand. What is its yearly depreciation by the straight line?",
        choices: ["35,000 Tk", "32,500 Tk", "30,000 Tk", "52,000 Tk"],
        answer: 2,
        because:
          "Only $260{,}000 - 20{,}000 = 240{,}000$ Tk are used up. Over 8 years that is 30,000 Tk. The 32,500 Tk forget the salvage value.",
      },
    },
    {
      id: "cash",
      title: "It saves tax",
      lines: [
        {
          say: "Say the machine brings two hundred thousand taka a year, after wages and electricity. Now comes the tax. Take a rate of twenty-five percent.",
          cue: "cash:all",
          formula: "",
        },
        {
          say: "Tax is paid on profit only. So depreciation comes off first, and a hundred and ten are taxed.",
          cue: "cash:tax,wear",
          formula: "0.25 \\times (200 - 90) = 27.5",
        },
        {
          say: "But nobody is paid for depreciation. The machine was paid long ago. So this money is still in the company.",
          cue: "cash:wear,profit,stays",
          formula: "82.5 + 90 = 172.5",
        },
        {
          say: "So cash is profit plus depreciation. Without depreciation the tax would be fifty. This saving is called the tax shield.",
          cue: "cash:stays,wear,profit",
          formula: "0.25 \\times 90 = 22.5 \\text{ saved}",
        },
      ],
      stop: {
        question:
          "A year has 60,000 Tk of profit after tax and 25,000 Tk of depreciation. How much cash came in?",
        say: "A year has sixty thousand taka of profit after tax, and twenty-five thousand taka of depreciation. How much cash came in?",
        choices: ["35,000 Tk", "60,000 Tk", "25,000 Tk", "85,000 Tk"],
        answer: 3,
        because:
          "Depreciation was taken off to find the profit, but nobody received it. So it is added back: $60{,}000 + 25{,}000$.",
      },
    },
    {
      id: "canons",
      title: "What makes a tax good",
      lines: [
        {
          say: "A tax is a payment that the law demands. The state uses it for everybody, and you can't ask for a service of the same value.",
          cue: "canons:0",
          formula: "",
        },
        {
          say: "Adam Smith gave four rules for a good tax. They are called the canons. First, equality: people pay by their ability.",
          cue: "canons:1",
        },
        {
          say: "Second, certainty: everybody knows how much, when and how. Third, convenience: it comes when paying is easy, such as with the salary.",
          cue: "canons:3",
        },
        {
          say: "Fourth, economy: collecting it must cost little. Later writers added more, such as simplicity and elasticity.",
          cue: "canons:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define depreciation with its cause: use, time, and better machines.",
          cue: "write:1",
        },
        {
          say: "For a number, take the salvage value off before you divide.",
          cue: "write:2",
        },
        {
          say: "With a percentage, look what it is taken of: the cost, or the value that is left.",
          cue: "write:3",
        },
        {
          say: "In a cash flow, add depreciation back to the profit after tax.",
          cue: "write:4",
        },
        {
          say: "Then the tax with its four canons, each with a short example.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const life = rand.of([4, 5, 8]);
    const each = rand.of([15000, 24000, 40000]);
    const salvage = rand.of([10000, 25000, 30000]);
    const cost = each * life + salvage;
    const after = rand.of([2, 3]);
    const rate = rand.of([10, 15, 20]);
    const price = rand.of([80000, 200000, 400000]);
    const left = price * (1 - rate / 100);
    const income = rand.of([300, 340, 400]);
    const wear = rand.of([60, 100, 140]);
    const share = rand.of([20, 25, 30]);
    const paid = ((income - wear) * share) / 100;
    return [
      number(
        `A machine costs ${money(cost)} Tk and lasts ${life} years. Then it can be sold for ${money(salvage)} Tk. How much is its depreciation in a year, by the straight line?`,
        each,
        "Tk",
        `$\\dfrac{${inMath(cost)} - ${inMath(salvage)}}{${life}} = ${inMath(each)}$ Tk.`,
      ),
      number(
        `A machine costs ${money(cost)} Tk, lasts ${life} years and has a salvage value of ${money(salvage)} Tk. What is its book value after ${after} years, by the straight line?`,
        cost - after * each,
        "Tk",
        `The depreciation is ${money(each)} Tk a year. So $${inMath(cost)} - ${after} \\times ${inMath(each)} = ${inMath(cost - after * each)}$ Tk.`,
      ),
      number(
        `Furniture was bought for ${money(price)} Tk and is depreciated by ${rate}% of its declining balance. How much is the depreciation of the second year?`,
        (left * rate) / 100,
        "Tk",
        `After year 1, $${inMath(price)} - ${inMath((price * rate) / 100)} = ${inMath(left)}$ Tk are left. So year 2 takes $${tidy(rate / 100)} \\times ${inMath(left)} = ${inMath((left * rate) / 100)}$ Tk.`,
      ),
      number(
        `A machine brings ${income} thousand Tk a year before depreciation and tax. Its depreciation is ${wear} thousand Tk, and the tax rate is ${share}%. How much cash stays after tax, in thousand Tk?`,
        tidy(income - paid),
        "thousand Tk",
        `Tax: $${tidy(share / 100)} \\times (${income} - ${wear}) = ${tidy(paid)}$. Only this leaves the company, so $${income} - ${tidy(paid)} = ${tidy(income - paid)}$ thousand Tk stay. The depreciation is not paid to anybody.`,
        1,
      ),
      choice(
        rand,
        "Two companies are the same, but one changes from the straight line to the declining balance for a new machine. What happens in the first year?",
        [
          "Its profit on paper is lower, and so is its tax",
          "Its profit on paper is higher, and so is its tax",
          "It pays more cash for the machine",
          "Nothing, as depreciation is not a cost",
        ],
        "The declining balance takes more in the first years. So less profit is left to be taxed. Later it turns around.",
      ),
      sort(
        rand,
        "Which canon of tax is it?",
        {
          Equality: ["Who earns more pays a higher rate"],
          Certainty: ["The rates are printed before the year starts"],
          Convenience: ["It is taken from the salary each month"],
          Economy: ["Collecting it costs only a small part of it"],
        },
        "By ability, clear, easy to pay, and cheap to collect. These are the four canons of Adam Smith.",
      ),
      order(
        rand,
        "From the money that a machine brings to the cash after tax. Put the steps in order.",
        [
          "Take off the depreciation",
          "Find the tax on what is left",
          "Take off the tax: this is the profit",
          "Add the depreciation back",
        ],
        "Depreciation goes off for the tax, and comes back for the cash.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define tax. Discuss the canons of tax.",
      guide: [
        [
          1,
          "A payment to the state that the law demands, without a service of the same value in return",
        ],
        [1, "Equality: everybody pays by ability"],
        [1, "Certainty: amount, time and way of paying are known"],
        [
          1,
          "Convenience: collected when and how it is easy to pay. Economy: cheap to collect",
        ],
      ],
    }),
    (rand) => {
      const life = 5;
      const each = rand.of([40, 60, 80]);
      const salvage = rand.of([20, 50]);
      const cost = life * each + salvage;
      const income = rand.of([180, 220]);
      const share = rand.of([20, 30]);
      const paid = ((income - each) * share) / 100;
      return {
        ask: `What is depreciation? A machine costs ${cost} thousand Tk, lasts ${life} years and has a salvage value of ${salvage} thousand Tk. It brings ${income} thousand Tk a year before depreciation and tax. The tax rate is ${share}%. Find the yearly depreciation by the straight line, the profit after tax and the cash flow after tax.`,
        guide: [
          [
            2,
            "The cost of an asset, spread over the years that use it, because of wear, time and better machines",
          ],
          [
            1,
            `$D = \\dfrac{${cost} - ${salvage}}{${life}} = ${each}$ thousand Tk`,
          ],
          [
            1,
            `Tax: $${tidy(share / 100)} \\times (${income} - ${each}) = ${tidy(paid)}$ thousand Tk`,
          ],
          [
            1,
            `Profit after tax: $${income} - ${each} - ${tidy(paid)} = ${tidy(income - each - paid)}$ thousand Tk`,
          ],
          [
            1,
            `Cash: $${tidy(income - each - paid)} + ${each} = ${tidy(income - paid)}$ thousand Tk`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "fe5d3ae0-e183-4fea-bc5e-51a756793d23",
      "58cb8851-cacd-47cd-aa27-7babfec85575",
    ],
  },
};
export default lesson;
