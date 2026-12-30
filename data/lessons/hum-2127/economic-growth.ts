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
import { inMath, mostRice, ppcPlot, tidy } from "./parts-economics";

/**
 * 100 becomes 114. The columns are cut open near the ground, so that the two
 * parts of the rise can be drawn big, and in the right proportion.
 */
const cake: Draw = [
  line(30, 340, 660, 340),
  [60, 270].map((x) => [
    path(`M${x} 340V180H${x + 140}V340`, { part: "old" }),
    path(`M${x - 14} 322l28 -16m-28 26l28 -16`, { part: "old" }),
    path(`M${x + 126} 322l28 -16m-28 26l28 -16`, { part: "old" }),
    text(x + 70, 250, "100", { part: "old" }),
  ]),
  text(130, 372, "last year", { part: "old" }),
  text(340, 372, "this year", { part: "old" }),
  path("M270 180V138H410V180z", { part: "more", tone: "action" }),
  path("M270 138V52H410V138z", { part: "dear" }),
  text(428, 159, "+4.6 more goods", {
    part: "more",
    tone: "action",
    at: "start",
  }),
  text(428, 95, "+9.4 dearer", { part: "dear", at: "start" }),
];

const long: Graph = { at: [90, 44, 440, 300], x: [0, 30], y: [0, 8] };
const at = placeIn(long);
const ppc = placeIn(ppcPlot);

const lesson: Lesson = {
  id: "economic-growth",
  course: "Hum 2127",
  title: "Growth rate of an economy",
  topics: ["Growth rate"],
  asked:
    "In two of the ten finals we have: real GDP of three years with its growth rates (7 marks), and what an engineer can do for growth (3). The class test of 2026 asked which number shows real growth.",
  recap: "write",
  stages: {
    cake: {
      label:
        "Two columns. Last year is one hundred. This year is one hundred and fourteen: four point six of the rise are more goods, and nine point four are only dearer goods.",
      draw: cake,
    },
    table: {
      head: ["Year", "Real GDP", "Growth"],
      rows: [
        ["1 (base)", "500", ""],
        ["2", "530", "$30/500 = 6\\%$"],
        ["3", "556.5", "$26.5/530 = 5\\%$"],
      ],
    },
    how: {
      steps: [
        "Choose the base year, and keep its prices",
        "Real GDP of each year: its amounts, at these prices",
        "Growth: the change over the year before",
      ],
    },
    long: {
      label:
        "Two countries that start with the same income. After thirty years the one with three percent growth has a little more than twice as much, the one with seven percent more than seven times as much.",
      draw: [
        graph({
          ...long,
          xName: "years",
          yName: "income",
          xMarks: [10, 20],
          yMarks: [1, [2, "2"], 4],
          curves: [
            { f: (t) => 1.03 ** t, to: 29.5, part: "slow" },
            { f: (t) => 1.07 ** t, to: 29.5, part: "fast", tone: "action" },
          ],
        }),
        text(...at(30, 2.4), "3%", { part: "slow", at: "start" }),
        text(...at(30, 7.3), "7%", {
          part: "fast",
          tone: "action",
          at: "start",
        }),
        dot(...at(10, 1.07 ** 10), { part: "fast twice", tone: "action" }),
        dot(...at(20, 1.07 ** 20), { part: "fast twice", tone: "action" }),
        path(`M${at(10, 0).join(" ")}V${at(10, 1.07 ** 10)[1]}H90`, {
          part: "twice",
          dashed: true,
          only: true,
        }),
        path(`M${at(20, 0).join(" ")}V${at(20, 1.07 ** 20)[1]}H90`, {
          part: "twice",
          dashed: true,
          only: true,
        }),
      ],
    },
    out: {
      label:
        "The production possibility curve moves outwards, so the country can make more of both goods.",
      draw: [
        graph({
          ...ppcPlot,
          xName: "machines",
          yName: "rice",
          curves: [
            { f: (x) => mostRice(x), to: 60, part: "now" },
            {
              f: (x) => mostRice(x, 0.35),
              to: 81,
              part: "later",
              tone: "action",
            },
          ],
        }),
        ...[18, 38, 54].map((m) => {
          const angle = Math.atan2(mostRice(m) / 120, m / 60);
          const place = (size: number) =>
            ppc(60 * size * Math.cos(angle), 120 * size * Math.sin(angle));
          const [x1, y1] = place(1.05);
          const [x2, y2] = place(1.29);
          return [arrow(x1, y1, x2, y2, { part: "later", tone: "action" })];
        }),
      ],
    },
    four: {
      head: ["Source", "Example"],
      rows: [
        ["People", "school, health, skill"],
        ["Capital", "machines, roads, power plants"],
        ["Nature", "soil, gas, rivers"],
        ["Technology", "a better way to do the same work"],
      ],
    },
    engineer: {
      points: [
        "Machines that raise the output per worker",
        "Parts made here, which we now import",
        "Less energy and less waste for each product",
        "New products and firms, also for export",
        "Roads, power and water that last",
      ],
    },
    write: {
      steps: [
        "Growth is the rise of real GDP, in percent a year. Take real GDP only",
        "$g = \\dfrac{GDP_2 - GDP_1}{GDP_1} \\times 100$",
        "Divide by the year before, not by the base year",
        "Quick check: nominal growth less inflation",
        "Sources: people, capital, nature, technology",
      ],
    },
  },
  scenes: [
    {
      id: "cake",
      title: "Bigger, or only dearer?",
      lines: [
        {
          say: "The news says that GDP grew by fourteen percent. That sounds great. But prices rose by nine percent in the same year. These numbers are invented.",
          cue: "cake:old,more,dear",
        },
        {
          say: "So a large part of the rise is only dearer goods. Nobody has more to eat because of it.",
          cue: "cake:dear",
        },
        {
          say: "Quickly, you can take away the inflation: fourteen minus nine is about five.",
          cue: "cake:more,dear",
          formula: "g \\approx \\text{nominal growth} - \\text{inflation}",
        },
        {
          say: "Exactly, you divide. Then the country really made four point six percent more.",
          cue: "cake:more",
          formula: "\\dfrac{1.14}{1.09} - 1 = 4.6\\%",
        },
        {
          say: "So the right number for growth is real GDP. And if you ask how people live, take real GDP for each person.",
          cue: "cake:more",
        },
      ],
      stop: {
        question:
          "Nominal GDP grew by 11%, prices rose by 9%. People complain that they feel no growth. Are they right?",
        say: "Nominal GDP grew by eleven percent, and prices rose by nine percent. People complain that they feel no growth. Are they right?",
        choices: [
          "Mostly: real growth was only about 2%",
          "No, 11% is a very high growth",
          "No, both add up to 20%",
          "Yes, because GDP fell by 2%",
        ],
        answer: 0,
        because:
          "$1.11/1.09 - 1 = 1.8\\%$. Most of the growth was in the prices. If the population grew by as much, nobody has more.",
      },
    },
    {
      id: "rate",
      title: "Finding the rate",
      lines: [
        {
          say: "Exams give you amounts and prices of some goods for three years. First choose the base year, and use only its prices.",
          cue: "how:1",
        },
        {
          say: "With them, find the real GDP of each year.",
          cue: "how:2",
        },
        {
          say: "Then take the change, and divide it by the year before.",
          cue: "how:3",
          formula: "g = \\dfrac{GDP_2 - GDP_1}{GDP_1} \\times 100",
        },
        {
          say: "Say that real GDP goes from five hundred to five hundred and thirty. That is six percent.",
          cue: "table:2",
        },
        {
          say: "From year two to year three, divide by five hundred and thirty. Many divide by the base year again, and lose the marks.",
          cue: "table:3",
        },
      ],
      stop: {
        question:
          "Real GDP is 400, then 420, then 441. How fast did it grow in the last year?",
        say: "Real GDP is four hundred, then four hundred and twenty, then four hundred and forty-one. How fast did it grow in the last year?",
        choices: ["10.25%", "5.25%", "5%", "21%"],
        answer: 2,
        because:
          "$(441 - 420)/420 = 5\\%$. Over 400 you would get 5.25%, and 10.25% is the growth of both years together.",
      },
    },
    {
      id: "long",
      title: "Small numbers, long time",
      lines: [
        {
          say: "Three percent or seven percent: does it matter? After thirty years, the slow country has a little more than double. The fast one has more than seven times as much.",
          cue: "long:slow,fast",
        },
        {
          say: "Divide seventy by the growth rate, and you get the years until it doubles. With seven percent that is ten years.",
          cue: "long:fast,twice",
          formula: "\\text{years to double} \\approx \\dfrac{70}{g}",
        },
      ],
    },
    {
      id: "source",
      title: "Where growth comes from",
      lines: [
        {
          say: "Growth moves the production possibility curve outwards. The country can make more of everything.",
          cue: "out:now,later",
        },
        {
          say: "Four things push it: skilled people, capital such as machines and roads, nature, and technology.",
          cue: "four:4",
        },
        {
          say: "An engineer works on two of them. Machines raise the output of each worker, and better methods waste less energy.",
          cue: "engineer:3",
        },
        {
          say: "You can also make here what we now import, and start firms with new products.",
          cue: "engineer:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say that growth means real GDP, and why nominal GDP misleads.",
          cue: "write:1",
        },
        {
          say: "In a sum, make a table with the real GDP of each year. Then the rate, always over the year before.",
          cue: "write:3",
        },
        {
          say: "For the engineer, take a source of growth, and give an example from your own work.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const first = rand.of([400, 600, 800]);
    const g1 = rand.of([4, 5, 8]);
    const g2 = rand.of([3, 6, 7]);
    const second = tidy(first * (1 + g1 / 100));
    const third = tidy(second * (1 + g2 / 100));
    const a1 = rand.of([100, 150]);
    const b1 = rand.of([20, 30]);
    const pa = rand.of([40, 60]);
    const pb = rand.of([300, 400]);
    const a2 = a1 * 1.1;
    const b2 = b1 + rand.of([2, 3, 4]);
    const real1 = a1 * pa + b1 * pb;
    const real2 = tidy(a2) * pa + b2 * pb;
    const nominal = rand.of([12, 15, 18]);
    const prices = rand.of([6, 8]);
    const exact = 100 * ((1 + nominal / 100) / (1 + prices / 100) - 1);
    const pace = rand.of([2, 3.5, 5, 7]);
    return [
      number(
        `Real GDP was ${first}, then ${second}, then ${third} (crore Tk, all in the prices of the first year). What is the growth rate from the second to the third year, in percent?`,
        g2,
        "%",
        `$(${third} - ${second})/${second} \\times 100 = ${g2}\\%$. Divide by the year before, not by the ${first} of the base year.`,
        1,
      ),
      number(
        `A country makes only milk and tables. Year 1 is the base year. By how many percent did its real GDP grow?\n\n| | Year 1 | Price (Tk) | Year 2 | Price (Tk) |\n|---|---|---|---|---|\n| Milk (litres) | ${a1} | ${pa} | ${tidy(a2)} | ${pa + 10} |\n| Tables | ${b1} | ${pb} | ${b2} | ${pb + 50} |`,
        tidy((100 * (real2 - real1)) / real1),
        "%",
        `Year 1: $${a1} \\times ${pa} + ${b1} \\times ${pb} = ${inMath(real1)}$. Year 2, with the same prices: $${tidy(a2)} \\times ${pa} + ${b2} \\times ${pb} = ${inMath(real2)}$. Growth: $${inMath(real2 - real1)}/${inMath(real1)} = ${tidy((100 * (real2 - real1)) / real1)}\\%$.`,
      ),
      number(
        `Nominal GDP grew by ${nominal}%, and prices rose by ${prices}%. Find the exact real growth, in percent, to one decimal.`,
        tidy(exact, 1),
        "%",
        `$1.${String(nominal).padStart(2, "0")}/1.${String(prices).padStart(2, "0")} - 1 = ${tidy(exact, 1)}\\%$. The quick way, $${nominal} - ${prices} = ${nominal - prices}\\%$, is a little too high.`,
      ),
      number(
        `An economy grows by ${pace}% every year. After about how many years has it doubled? Use the rule of 70.`,
        70 / pace,
        "years",
        `$70/${pace} = ${70 / pace}$ years. Exactly it is ${tidy(Math.log(2) / Math.log(1 + pace / 100), 1)}.`,
        4,
      ),
      choice(
        rand,
        "Which number shows best whether people live better than ten years ago?",
        [
          "Real GDP per person",
          "Nominal GDP",
          "Nominal GDP per person",
          "The consumer price index",
        ],
        "Real takes out the prices, and per person takes out the growth of the population. The rest is what each one can have more of, on average.",
      ),
      sort(
        rand,
        "Does it raise what the country can make?",
        {
          "Yes, for long": [
            "A new process saves half of the steel",
            "More girls finish school",
            "A bridge joins two regions",
          ],
          No: ["All prices and wages double", "An old house gets a new owner"],
        },
        "Growth needs better people, more capital or better technology. New prices and new owners make nothing.",
      ),
      order(
        rand,
        "From a table of amounts and prices to the growth rate. Put the steps in order.",
        [
          "Choose the base year",
          "Multiply the amounts of each year by the base prices",
          "Add up the goods of each year",
          "Take the change from one year to the next",
          "Divide it by the earlier year",
        ],
        "With the prices fixed, only more goods can raise the number.",
      ),
    ];
  },
  written: [
    (rand) => {
      const p1 = rand.of([20, 30]);
      const p2 = rand.of([150, 250]);
      const a = [100, 110, 130];
      const b = [20, 24, rand.of([26, 30])];
      const real = a.map((amount, i) => amount * p1 + b[i] * p2);
      const rate = (i: number) =>
        tidy((100 * (real[i] - real[i - 1])) / real[i - 1]);
      return {
        ask: `A country makes only eggs and lamps. Find the real GDP of each year with year 1 as the base, and both growth rates.\n\n| | Year 1 | Year 2 | Year 3 |\n|---|---|---|---|\n| Dozens of eggs | ${a.join(" | ")} |\n| Price (Tk) | ${p1} | ${p1 + 4} | ${p1 + 5} |\n| Lamps | ${b.join(" | ")} |\n| Price (Tk) | ${p2} | ${p2 + 10} | ${p2 + 30} |`,
        guide: [
          [1, `Only the prices of year 1 are used: ${p1} and ${p2} Tk`],
          ...real.map((value, i): [number, string] => [
            1,
            `Year ${i + 1}: $${a[i]} \\times ${p1} + ${b[i]} \\times ${p2} = ${inMath(value)}$ Tk`,
          ]),
          [1, "$g = \\dfrac{GDP_2 - GDP_1}{GDP_1} \\times 100$"],
          [1, `Year 1 to 2: ${rate(1)}%`],
          [1, `Year 2 to 3: ${rate(2)}%, over the real GDP of year 2`],
        ],
      };
    },
    () => ({
      ask: "How can you, as an engineer, help the economy to grow faster?",
      guide: [
        [
          1,
          "Growth is more real output. It comes from people, capital, nature and technology",
        ],
        [
          1,
          "Technology and capital: automation and good maintenance raise the output per worker, and save energy and material",
        ],
        [
          1,
          "New products, parts made here in place of imports, and new firms that export and give work",
        ],
      ],
    }),
  ],
  past: {
    test: ["a1654ad7-b548-4f8b-bdbf-e188e17c8cef"],
    final: [
      "e563cefa-01f9-43ce-8701-0a6c5ac8c7ec",
      "55821566-874a-4c24-b1e9-7247c14c4f4c",
      "aca7b8f7-21dd-45ab-93ae-0dffceb09601",
    ],
  },
};
export default lesson;
