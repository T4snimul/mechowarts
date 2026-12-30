import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** Goods and work on the outer way, money on the inner one. */
const flow: Draw = [
  box(10, 160, 190, 100, "households", { part: "homes" }),
  box(480, 160, 190, 100, "firms", { part: "firms" }),
  path("M50 156V30H630V152M621 138L630 152L639 138", { part: "work" }),
  text(340, 58, "land, labour, capital", { part: "work" }),
  path("M570 156V96H110V152M101 138L110 152L119 138", {
    part: "income",
    tone: "action",
  }),
  text(340, 124, "rent, wages, interest, profit", {
    part: "income",
    tone: "action",
    small: true,
  }),
  path("M110 264V326H570V268M561 282L570 268L579 282", {
    part: "spending",
    tone: "action",
  }),
  text(340, 298, "spending", { part: "spending", tone: "action" }),
  path("M630 264V396H50V268M41 282L50 268L59 282", { part: "goods" }),
  text(340, 368, "goods and services", { part: "goods" }),
];

/** Each one's price, with what it adds on top of what it bought. */
const bread: Draw = [
  ["farmer", 0, 20],
  ["mill", 20, 35],
  ["baker", 35, 60],
].map(([name, from, to], i) => {
  const x = 40 + i * 220;
  const y = (taka: number) => 330 - taka * 4.4;
  const part = `price${i + 1}`;
  return [
    Number(from)
      ? path(`M${x} 330V${y(Number(from))}H${x + 130}V330z`, { part })
      : line(x, 330, x + 130, 330, { part }),
    path(
      `M${x} ${y(Number(from))}V${y(Number(to))}H${x + 130}V${y(Number(from))}z`,
      { part: `added ${part}`, tone: "action" },
    ),
    text(
      x + 65,
      y((Number(from) + Number(to)) / 2),
      `+${Number(to) - Number(from)}`,
      {
        part: `added ${part}`,
        tone: "action",
      },
    ),
    text(x + 65, y(Number(to)) - 24, `${to} Tk`, { part }),
    text(x + 65, 364, String(name), { part }),
    i ? arrow(x - 80, 312, x - 14, 312, { part }) : [],
  ];
});

/** From GDP down to national income, with the numbers of the lesson. */
const ladder: Draw = (() => {
  const y = (taka: number) => 330 - taka * 0.27;
  const bar = (x: number, from: number, to: number, part: string): Draw =>
    path(`M${x} ${y(from)}V${y(to)}H${x + 90}V${y(from)}z`, {
      part,
      ...(part === "gdp" || part === "ni" ? {} : { tone: "action" as const }),
    });
  const word = (x: number, at: number, words: string, part: string) =>
    text(x + 45, at, words, {
      part,
      ...(part === "gdp" || part === "ni" ? {} : { tone: "action" as const }),
    });
  const join = (x: number, taka: number) =>
    line(x + 90, y(taka), x + 130, y(taka), { dashed: true, tone: "soft" });
  return [
    line(20, 330, 660, 330),
    bar(25, 0, 1000, "gdp"),
    word(25, y(500), "1000", "gdp"),
    word(25, 362, "GDP", "gdp"),
    join(25, 1000),
    bar(155, 920, 1000, "wear"),
    word(155, y(920) + 26, "80", "wear"),
    word(155, 362, "wear", "wear"),
    join(155, 920),
    bar(285, 800, 920, "tax"),
    word(285, y(800) + 26, "120", "tax"),
    word(285, 362, "tax", "tax"),
    join(285, 800),
    bar(415, 800, 850, "abroad"),
    word(415, y(800) + 26, "+50", "abroad"),
    word(415, 362, "abroad", "abroad"),
    join(415, 850),
    bar(545, 0, 850, "ni"),
    word(545, y(425), "850", "ni"),
    word(545, 362, "NI", "ni"),
  ];
})();

const lesson: Lesson = {
  id: "national-income",
  course: "Hum 2127",
  title: "Measuring national income",
  topics: ["Concept of NI"],
  asked:
    "In six of the ten finals we have, and in the class test of 2025: the three methods (4 to 5 marks), double counting (3), a sum (4) and the problems of measuring (4).",
  recap: "write",
  stages: {
    flow: {
      label:
        "The circular flow. Households give land, labour and capital to firms, and get rent, wages, interest and profit. They spend this money on the goods and services of the firms.",
      draw: flow,
    },
    methods: {
      head: ["Method", "What you add up"],
      rows: [
        ["Product", "the value that each producer adds"],
        ["Income", "rent, wages, interest, profit, mixed income"],
        ["Expenditure", "all that is spent on final goods"],
      ],
    },
    bread: {
      label:
        "From wheat to bread. The farmer sells for twenty taka. The mill sells for thirty-five and adds fifteen. The baker sells for sixty and adds twenty-five.",
      draw: bread,
    },
    ladder: {
      label:
        "From GDP to national income. GDP is a thousand. Eighty for wear and a hundred and twenty for indirect tax go off. Fifty from abroad is added. National income is eight hundred and fifty.",
      draw: ladder,
    },
    trap: {
      head: ["Given", "Income method"],
      rows: [
        ["wages 600, rent 50, interest 40, profit 110", "add"],
        ["from abroad 50", "add"],
        ["indirect tax 120", "leave out"],
        ["depreciation 80", "leave out"],
        ["net exports 25", "leave out"],
      ],
    },
    hard: {
      points: [
        "Many people keep no records",
        "Farmers eat a part of what they grow",
        "Work at home has no price",
        "One person has several jobs",
        "Something is easily counted twice",
      ],
    },
    damage: {
      head: ["What happens", "National income"],
      rows: [
        ["a forest is cut", "the wood is added"],
        ["the forest is gone", "nothing goes off"],
        ["people fall ill", "the doctor is added"],
        ["fewer fish next year", "it falls later"],
      ],
    },
    uses: {
      points: [
        "Does the country grow, and how fast?",
        "Which sector is weak?",
        "What can the state plan and spend?",
        "How do we stand beside other countries?",
      ],
    },
    write: {
      steps: [
        "Define it: all that a nation's people earn from production in a year",
        "Draw the circular flow with its four arrows",
        "Three methods, a formula for each",
        "Double counting: only the final good, or the value added",
        "$NI = GDP - D - T + F$, with $T$ for net indirect tax and $F$ for net income from abroad",
      ],
    },
  },
  scenes: [
    {
      id: "flow",
      title: "Money goes round",
      lines: [
        {
          say: "Your uncle works in a shirt factory. His wage comes from the shirts that it sells. And some of these shirts are bought by people like him.",
          cue: "flow",
        },
        {
          say: "Households give land, labour and capital to the firms. For this they get rent, wages, interest and profit.",
          cue: "flow:homes,firms,work,income",
        },
        {
          say: "They spend the money on goods and services, and it is back at the firms. This is the circular flow.",
          cue: "flow:homes,firms,spending,goods",
        },
        {
          say: "National income is all that the people of a nation earn from production in one year.",
          cue: "flow:homes,income",
        },
      ],
    },
    {
      id: "methods",
      title: "Three ways to count",
      lines: [
        {
          say: "You can count this circle at three places. In theory, all three give the same total.",
          cue: "methods",
        },
        {
          say: "The product method adds the value that every producer creates.",
          cue: "methods:1",
        },
        {
          say: "The income method adds what people earn. Shopkeepers earn wage and profit in one. We call that mixed income.",
          cue: "methods:2",
        },
        {
          say: "The expenditure method adds what is spent: by households, by firms on machines, by the government, and exports minus imports.",
          cue: "methods:3",
          formula: "GDP = C + I + G + (X - M)",
        },
      ],
    },
    {
      id: "twice",
      title: "Don't count it twice",
      lines: [
        {
          say: "A farmer sells wheat for twenty taka. The mill sells the flour for thirty-five, and the baker the bread for sixty.",
          cue: "bread:price1,price2,price3",
        },
        {
          say: "Add all three, and you get one hundred and fifteen. But the wheat is then counted three times. This is double counting.",
          cue: "bread:price1,price2,price3",
          formula: "20 + 35 + 60 = 115 \\;\\; \\text{wrong}",
        },
        {
          say: "So count only the final good. Or add up only what each one adds. Both give sixty.",
          cue: "bread:added",
          formula: "20 + 15 + 25 = 60",
        },
      ],
      stop: {
        question:
          "Cotton is sold for 30 Tk, the cloth from it for 70, and the shirt for 120. How much of this goes into GDP?",
        say: "Cotton is sold for thirty taka, the cloth from it for seventy, and the shirt for a hundred and twenty. How much of this goes into G D P?",
        choices: ["220 Tk", "120 Tk", "190 Tk", "50 Tk"],
        answer: 1,
        because:
          "Only the final good counts. The value added gives the same: $30 + 40 + 50 = 120$.",
      },
    },
    {
      id: "ladder",
      title: "From GDP to national income",
      lines: [
        {
          say: "Spending gives you GDP at market prices. Say it is a thousand crore. Three steps lead to national income.",
          text: "Spending gives you GDP at market prices. Say it is 1000 crore Tk. Three steps lead to national income.",
          cue: "ladder:gdp",
          formula: "NI = GDP - D - T + F",
        },
        {
          say: "First take away depreciation: machines and buildings that wore out in this year.",
          cue: "ladder:gdp,wear",
        },
        {
          say: "Then indirect tax, less subsidies. You pay this tax inside the price, but it goes to the state. No worker or owner earned it.",
          cue: "ladder:wear,tax",
        },
        {
          say: "Last, add what our people earn abroad, and take away what foreigners earn here.",
          cue: "ladder:abroad,ni",
        },
        {
          say: "If the question lists wages, rent, interest and profit, just add them, and the net income from abroad. The rest is there to confuse you.",
          cue: "trap",
          formula: "NI = W + R + i + \\pi + F = 850",
        },
      ],
      stop: {
        question:
          "Wages 500, rent 40, interest 30, profit 130, indirect tax 90, factor income from abroad 20. What is the national income?",
        say: "Look at these numbers. What is the national income?",
        choices: ["630", "700", "720", "810"],
        answer: 2,
        because:
          "$500 + 40 + 30 + 130 + 20 = 720$. These incomes are at factor cost already. The tax was never in them, so there is nothing to take away.",
      },
    },
    {
      id: "use",
      title: "Useful, but hard to measure",
      lines: [
        {
          say: "National income shows whether a country grows, which sector is weak, and what the state can plan.",
          cue: "uses",
        },
        {
          say: "In Bangladesh it is hard to measure. Farmers eat a part of their harvest, small shops keep no books, and work at home has no price.",
          cue: "hard:5",
        },
        {
          say: "It is blind to damage. When a forest is cut, the wood is added, but the lost forest is never taken away. The harm shows only later.",
          cue: "damage",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define national income, and draw the circle with four named arrows.",
          cue: "write:2",
        },
        {
          say: "Give the three methods with a formula each, and an example for double counting.",
          cue: "write:4",
        },
        {
          say: "In a sum, first see which method the numbers belong to. Then go step by step, one line each.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wages = rand.of([1800, 2400, 3200]);
    const rent = rand.of([200, 250]);
    const interest = rand.of([150, 180]);
    const profit = rand.of([600, 700]);
    const mixed = rand.of([4000, 5000]);
    const out = rand.of([40, 70]);
    const tax = rand.of([900, 1100]);
    const home = wages + rent + interest + profit + mixed;
    const c = rand.of([600, 650]);
    const i = rand.of([180, 200]);
    const g = rand.of([120, 150]);
    const x = rand.of([90, 110]);
    const m = rand.of([130, 140]);
    const gdp = c + i + g + x - m;
    const wear = rand.of([50, 60]);
    const net = rand.of([70, 80]);
    const abroad = rand.of([30, 45]);
    const [wood, board, table] = rand.of([
      [200, 500, 1200],
      [300, 700, 1500],
      [250, 600, 1400],
    ]);
    return [
      number(
        `Find the national income. All values are in crore Tk.\n\n| Item | Value |\n|---|---|\n| Wages and salaries | ${wages} |\n| Rent | ${rent} |\n| Interest | ${interest} |\n| Profit | ${profit} |\n| Mixed income | ${mixed} |\n| Net indirect taxes | ${tax} |\n| Factor income paid to abroad | ${out} |`,
        home - out,
        "crore Tk",
        `The five incomes give $${wages} + ${rent} + ${interest} + ${profit} + ${mixed} = ${home}$. Take away what goes abroad: $${home} - ${out} = ${home - out}$. The taxes are not in these incomes, so leave them alone.`,
        0.3,
      ),
      number(
        `In a year, households spend ${c} crore Tk, firms invest ${i}, the government buys goods for ${g}, exports are ${x} and imports ${m}. How big is the GDP?`,
        gdp,
        "crore Tk",
        `$${c} + ${i} + ${g} + (${x} - ${m}) = ${gdp}$. Imports go off, because they were made in other countries.`,
        0.5,
      ),
      number(
        `GDP at market prices is ${gdp} crore Tk, depreciation ${wear}, net indirect tax ${net}, and net factor income from abroad ${abroad}. Find the national income.`,
        gdp - wear - net + abroad,
        "crore Tk",
        `$${gdp} - ${wear} - ${net} + ${abroad} = ${gdp - wear - net + abroad}$.`,
        0.5,
      ),
      number(
        `A sawmill buys wood for ${wood} Tk and sells the boards for ${board} Tk. A carpenter turns them into a table and sells it for ${table} Tk. How much value does the carpenter add?`,
        table - board,
        "Tk",
        `$${table} - ${board} = ${table - board}$ Tk. All added values together are $${wood} + ${board - wood} + ${table - board} = ${table}$ Tk, the price of the table.`,
        0.5,
      ),
      sort(
        rand,
        "Does it count in the national income of this year?",
        {
          Counts: [
            "The fee of a doctor",
            "A new bus for a transport company",
            "The salary of a teacher",
          ],
          "Does not count": [
            "Flour that a bakery uses up",
            "A used phone that you sell to a friend",
            "A pension paid by the state",
          ],
        },
        "Flour is an intermediate good. The phone was counted when it was new. A pension is a transfer: nothing is made for it now.",
      ),
      choice(
        rand,
        "Why do we take indirect tax away from NNP at market prices to get national income?",
        [
          "It is in the price, but it goes to the state, and nobody earns it as a factor income",
          "The state wastes it",
          "It is paid by foreigners",
          "It has already been taken away as depreciation",
        ],
        "National income is what land, labour, capital and enterprise earn. A subsidy works the other way: it is earned, but it is not in the price. So it is added.",
      ),
      order(
        rand,
        "Go from the biggest circle to national income. Put the steps in order.",
        [
          "Add $C + I + G + (X - M)$",
          "Take away depreciation",
          "Take away net indirect tax",
          "Add net factor income from abroad",
        ],
        "GDP at market prices, NDP at market prices, NDP at factor cost, and last NNP at factor cost. This is the national income.",
      ),
    ];
  },
  written: [
    (rand) => {
      const gnp = rand.of([3600, 4200]);
      const wear = rand.of([260, 340]);
      const tax = rand.of([310, 380]);
      const subsidy = rand.of([40, 60]);
      const nnp = gnp - wear;
      return {
        ask: `GNP is ${gnp} crore Tk, NNP ${nnp}, indirect tax ${tax} and subsidies ${subsidy}. Find the depreciation and the national income. Why does the indirect tax go off?`,
        guide: [
          [1, `Depreciation: $GNP - NNP = ${gnp} - ${nnp} = ${wear}$ crore Tk`],
          [
            1,
            `$NI = NNP - T_i + S = ${nnp} - ${tax} + ${subsidy} = ${nnp - tax + subsidy}$ crore Tk`,
          ],
          [
            2,
            "The tax is part of the market price, but it goes to the state. Only what is left is shared by land, labour, capital and enterprise",
          ],
        ],
      };
    },
    () => ({
      ask: "Describe the three methods of measuring national income. Which problems does Bangladesh meet in measuring it?",
      guide: [
        [
          1,
          "Product method: the value added by all producers, or the value of all final goods and services",
        ],
        [
          1,
          "Income method: wages, rent, interest, profit and mixed income, with the net factor income from abroad",
        ],
        [
          1,
          "Expenditure method: $C + I + G + (X - M)$, then less depreciation and net indirect tax, plus net factor income from abroad",
        ],
        [
          2,
          "Four problems, such as: no records, crops eaten at home, work without pay, several jobs of one person, double counting, too few trained people",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "c58318b0-0ebf-45c6-8e01-9fb8ea38e26f",
      "4e4cdc9e-1833-4681-abab-41fbcc3b2934",
    ],
    final: [
      "52c85a3f-c69c-48fa-9aa4-b3ef438060fc",
      "40940b6a-d6b8-472b-8dc8-a34157fc3d13",
      "4e4cdc9e-1833-4681-abab-41fbcc3b2934",
      "c80be531-6c90-4a4a-b352-91e389a83eb9",
      "9c3c4d2f-3055-4e05-bce0-7da40b3da2fa",
      "600bc6d6-e978-4453-80d8-9f15836c97c7",
    ],
  },
};
export default lesson;
