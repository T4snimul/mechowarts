import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inMath, money, tidy } from "./parts-economics";

/** A country with its border, and who works where. */
const border: Draw = [
  path("M20 50H410V350H20Z", { part: "border", dashed: true }),
  text(215, 82, "Bangladesh", { part: "border" }),
  box(50, 120, 330, 80, "our own firms", { part: "ours own" }),
  box(50, 240, 330, 80, "foreign firms here", { part: "guests" }),
  text(555, 82, "abroad", { part: "out" }),
  box(450, 120, 210, 80, "our workers", { part: "ours out", tone: "action" }),
];

/** Four totals. To the right: income from abroad. Down: depreciation. */
const square: Draw = [
  box(20, 40, 190, 90, "GDP", { part: "gdp gross" }),
  box(470, 40, 190, 90, "GNP", { part: "gnp gross", tone: "action" }),
  box(20, 290, 190, 90, "NDP", { part: "ndp net" }),
  box(470, 290, 190, 90, "NNP", { part: "nnp net", tone: "action" }),
  arrow(214, 85, 466, 85, { part: "abroad" }),
  text(340, 56, "+ from abroad", { part: "abroad" }),
  text(340, 116, "- to abroad", { part: "abroad" }),
  arrow(214, 335, 466, 335, { part: "abroad" }),
  arrow(115, 134, 115, 286, { part: "wear" }),
  text(131, 210, "- depreciation", { part: "wear", at: "start" }),
  arrow(565, 134, 565, 286, { part: "wear" }),
];

/** GDP of two years: in the prices of the year, and in the old prices. */
const bars: Draw = (() => {
  const y = (taka: number) => 330 - taka * 0.018;
  const bar = (
    x: number,
    taka: number,
    name: string,
    part: string,
    teal = false,
  ) => {
    const tone = teal ? ("action" as const) : ("ink" as const);
    return [
      path(`M${x} 330V${y(taka)}H${x + 130}V330z`, { part, tone }),
      text(x + 65, y(taka) - 22, money(taka), { part, tone }),
      text(x + 65, 362, name, { part, tone }),
    ];
  };
  return [
    line(20, 330, 660, 330),
    bar(50, 11000, "year 1", "first"),
    bar(275, 14300, "nominal", "nominal"),
    bar(500, 12100, "real", "real", true),
    path(`M184 ${y(11000)}H646`, { part: "first", dashed: true, tone: "soft" }),
    text(452, 398, "year 2", { part: "nominal real" }),
  ];
})();

const lesson: Lesson = {
  id: "gdp-gnp",
  course: "Hum 2127",
  title: "GDP, GNP, NNP and income per person",
  topics: ["GNP", "NNP", "Per capita income"],
  asked:
    "In four of the ten finals we have, for 2 to 4 marks a part: GDP against GNP, and nominal against real GDP with a small sum. The class test of 2026 asked for real GDP. No paper asks for income per person.",
  recap: "write",
  stages: {
    border: {
      label:
        "Inside the dashed border of Bangladesh are our own firms and foreign firms. Outside are our workers abroad.",
      draw: border,
    },
    square: {
      label:
        "Four boxes. GDP is at the top left and GNP at the top right: between them is the income from abroad and to abroad. NDP and NNP stand below them: depreciation is taken away.",
      draw: square,
    },
    goods: {
      head: ["", "Year 1", "Year 2"],
      rows: [
        ["Rice", "100 bags at 50 Tk", "110 bags at 60 Tk"],
        ["Shirts", "20 at 300 Tk", "22 at 350 Tk"],
      ],
    },
    bars: {
      label:
        "GDP in year one is eleven thousand taka. Nominal GDP in year two is fourteen thousand three hundred. Real GDP in year two is twelve thousand one hundred.",
      draw: bars,
    },
    person: {
      points: [
        "It is only an average: a few may have most of it",
        "It says nothing about prices, unless it is real",
        "Work at home is not in it",
        "Clean air and health are not in it",
      ],
    },
    write: {
      steps: [
        "GDP: market value of all final goods made in a country in a year",
        "$GNP = GDP$ + income from abroad, less income to abroad",
        "$NNP = GNP$ less depreciation",
        "Nominal: prices of the year. Real: prices of the base year",
        "Per person: national income over population",
      ],
    },
  },
  scenes: [
    {
      id: "border",
      title: "Where, or who?",
      lines: [
        {
          say: "A foreign firm sews shirts near Dhaka. A nurse from Khulna works in Dubai. Whose income is that?",
          cue: "border:guests,ours",
        },
        {
          say: "Gross domestic product, or GDP, asks where. It counts all that is made inside the country, also by foreign firms.",
          cue: "border:border,own,guests",
        },
        {
          say: "In full: the market value of all final goods and services that are made in a country in one year.",
          cue: "border:border,own,guests",
        },
        {
          say: "Gross national product, or GNP, asks who. It counts what our own people and firms earn, here or abroad.",
          cue: "border:ours",
        },
        {
          say: "So add what comes from abroad, and take away what goes there.",
          cue: "square:gdp,gnp,abroad",
          formula: "GNP = GDP + F_{in} - F_{out}",
        },
      ],
      stop: {
        question:
          "GDP is 800, our people earn 60 abroad, and foreigners earn 25 here. How big is GNP?",
        say: "GDP is eight hundred. Our people earn sixty abroad, and foreigners earn twenty-five here. How big is GNP?",
        choices: ["765", "860", "885", "835"],
        answer: 3,
        because:
          "$800 + 60 - 25 = 835$. When more comes in than goes out, GNP is bigger than GDP.",
      },
    },
    {
      id: "net",
      title: "Gross and net",
      lines: [
        {
          say: "In a year, some machines wear out. A part of the output only replaces them. This part is called depreciation.",
          cue: "square:wear",
        },
        {
          say: "Gross means that it is still inside. Net means that it is taken away.",
          cue: "square:gross,net,wear",
        },
        {
          say: "So from GNP you get NNP, and from GDP you get NDP. Learn this square, and you can't mix them up.",
          cue: "square",
          formula: "NNP = GNP - D",
        },
      ],
    },
    {
      id: "real",
      title: "More goods, or dearer goods?",
      lines: [
        {
          say: "A tiny country makes only rice and shirts. In year two it makes ten percent more of both, and prices rise too.",
          cue: "goods",
        },
        {
          say: "Nominal GDP takes the prices of the same year. It rises from eleven thousand to fourteen thousand three hundred: thirty percent.",
          cue: "bars:first,nominal",
          formula: "110 \\times 60 + 22 \\times 350 = 14{,}300",
        },
        {
          say: "But nobody has thirty percent more to eat. So take the new amounts with the old prices.",
          cue: "goods",
        },
        {
          say: "That is real GDP. It rises only by ten percent. The rest was inflation.",
          cue: "bars:first,real",
          formula: "110 \\times 50 + 22 \\times 300 = 12{,}100",
        },
        {
          say: "So to judge an economy, use real GDP. It changes only when more or less is made.",
          cue: "bars:first,nominal,real",
        },
      ],
      stop: {
        question:
          "When is real GDP of a year smaller than nominal GDP of the same year?",
        choices: [
          "Never, they are always equal",
          "When prices are higher than in the base year",
          "When less was made than in the base year",
          "Only in the base year",
        ],
        answer: 1,
        because:
          "Both use the same amounts. Only the prices differ. In the base year they are equal, and after a fall in prices real GDP is the bigger one.",
      },
    },
    {
      id: "person",
      title: "For each person",
      lines: [
        {
          say: "Divide the national income by the number of people. This is the per capita income.",
          cue: "person:1",
          formula: "\\dfrac{\\text{national income}}{\\text{population}}",
        },
        {
          say: "If a hundred people earn three million taka together, that makes thirty thousand for each, on average.",
          cue: "person:1",
          formula: "\\dfrac{3{,}000{,}000}{100} = 30{,}000 \\text{ Tk}",
        },
        {
          say: "With it you can compare a big country with a small one, and see how the standard of living changes.",
          cue: "person:2",
        },
        {
          say: "But it's an average. It doesn't show who has the money, or whether the air is clean.",
          cue: "person:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define GDP with all its words: market value, final goods, inside the country, one year.",
          cue: "write:1",
        },
        {
          say: "Then go to GNP and NNP, one step and one formula each.",
          cue: "write:3",
        },
        {
          say: "For nominal and real, invent two goods and two years. A table with numbers says more than a long text.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const gdp = rand.of([2400, 3000, 5200]);
    const into = rand.of([180, 210]);
    const out = rand.of([60, 90]);
    const wear = rand.of([150, 260]);
    const gnp = gdp + into - out;
    const q1 = rand.of([200, 300]);
    const q2 = rand.of([40, 60]);
    const p1 = rand.of([40, 50]);
    const p2 = rand.of([200, 250]);
    const m1 = q1 + rand.of([20, 40]);
    const m2 = q2 + rand.of([5, 10]);
    const n1 = p1 + rand.of([5, 10]);
    const n2 = p2 + rand.of([20, 30]);
    const nominal = m1 * n1 + m2 * n2;
    const real = m1 * p1 + m2 * p2;
    const people = rand.of([4, 5, 8]);
    const income = rand.of([60000, 80000, 96000]);
    const table = `| | Year 1, amount | Price (Tk) | Year 2, amount | Price (Tk) |\n|---|---|---|---|---|\n| Fish (kg) | ${q1} | ${p1} | ${m1} | ${n1} |\n| Chairs | ${q2} | ${p2} | ${m2} | ${n2} |`;
    return [
      number(
        `GDP is ${gdp} crore Tk, income from abroad ${into}, income to abroad ${out}, and depreciation ${wear}. How big is NNP?`,
        gnp - wear,
        "crore Tk",
        `$GNP = ${gdp} + ${into} - ${out} = ${gnp}$. Then $NNP = ${gnp} - ${wear} = ${gnp - wear}$ crore Tk.`,
        0.5,
      ),
      number(
        `An island makes fish and chairs. Find its nominal GDP in year 2.\n\n${table}`,
        nominal,
        "Tk",
        `Amounts and prices of year 2: $${m1} \\times ${n1} + ${m2} \\times ${n2} = ${inMath(nominal)}$ Tk.`,
        0.5,
      ),
      number(
        `An island makes fish and chairs. Year 1 is the base year. Find its real GDP in year 2.\n\n${table}`,
        real,
        "Tk",
        `Amounts of year 2, prices of year 1: $${m1} \\times ${p1} + ${m2} \\times ${p2} = ${inMath(real)}$ Tk.`,
        0.5,
      ),
      sort(
        rand,
        "Where does it count?",
        {
          "GDP of Bangladesh, not GNP": [
            "Profit of a foreign phone company in Dhaka",
            "Pay of a foreign engineer in Chattogram",
          ],
          "GNP, not GDP": [
            "Wages of a Bangladeshi driver in Doha",
            "Profit of our firm from its plant in Kenya",
          ],
          Both: ["Wages of a teacher from Rajshahi who works there"],
        },
        "GDP asks where it is made. GNP asks whose income it is.",
      ),
      number(
        `The national income is ${money((income * people) / 10)} crore Tk, and ${people} crore people live there. How big is the per capita income?`,
        income / 10,
        "Tk",
        `$${inMath((income * people) / 10)} / ${people} = ${inMath(income / 10)}$ Tk. The crores cancel.`,
        0.5,
      ),
      choice(
        rand,
        "Income per person rose by 6% in a year, and prices by 8%. What do people really have?",
        [
          "Less: real income per person fell by about 2%",
          "More: every person earns 6% more",
          "More: income and prices add up to 14%",
          "The same, because prices do not matter for an average",
        ],
        `Take the prices out: $1.06/1.08 - 1 = ${tidy(100 * (1.06 / 1.08 - 1), 1)}\\%$. Only the real income tells what people can buy.`,
      ),
      order(
        rand,
        "Find real GDP. Put the steps in order.",
        [
          "Choose a base year",
          "Take its prices",
          "Multiply them by the amounts of the year you want",
          "Add up all goods",
          "Compare it with real GDP of another year",
        ],
        "The prices stay fixed, so only the amounts can change the result.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([50, 80]);
      const b = rand.of([10, 20]);
      const c = a * 1.2;
      const d = b * 1.1;
      const nominal = c * 25 + d * 220;
      const real = c * 20 + d * 200;
      return {
        ask: `What is the difference between nominal and real GDP? A country makes only two goods. In year 1 it made ${a} bags of rice at 20 Tk and ${b} lamps at 200 Tk. In year 2 it made ${tidy(c)} bags at 25 Tk and ${tidy(d)} lamps at 220 Tk. Find both for year 2, with year 1 as the base.`,
        guide: [
          [1, "Nominal: the amounts of a year at the prices of the same year"],
          [1, "Real: the same amounts at the prices of the base year"],
          [
            1,
            `Nominal: $${tidy(c)} \\times 25 + ${tidy(d)} \\times 220 = ${inMath(nominal)}$ Tk`,
          ],
          [
            1,
            `Real: $${tidy(c)} \\times 20 + ${tidy(d)} \\times 200 = ${inMath(real)}$ Tk`,
          ],
        ],
      };
    },
    () => ({
      ask: "What are GDP, NDP, GNP and NNP?",
      guide: [
        [
          1,
          "GDP: the market value of all final goods and services made inside a country in one year",
        ],
        [1, "NDP: GDP less depreciation, the wear of the capital"],
        [
          1,
          "GNP: what the people of a country earn, here and abroad. GDP plus income from abroad, less income to abroad",
        ],
        [1, "NNP: GNP less depreciation"],
      ],
      figure: {
        label:
          "GDP and GNP above, NDP and NNP below. Income from abroad leads to the right, depreciation leads down.",
        draw: square,
      },
    }),
  ],
  past: {
    test: [
      "d6c635a7-e2b2-4bec-ba74-8a2ec072956c",
      "af28afbb-5696-4a71-8674-dbce507b6d25",
    ],
    final: [
      "91ee9b12-283f-4be5-945b-b83fc1e6fedc",
      "42576ab5-19c1-43ea-a2d6-b5fd8af353a2",
      "6e2df09b-be3d-4c00-9478-ff1499ecc8b5",
      "50854174-325e-4c4b-bb47-f47fdf8c81c0",
      "16a46161-c2eb-4af8-bf37-266bd2230ab7",
      "bd20ffd4-a275-4e01-9693-8f535f0437a6",
    ],
  },
};
export default lesson;
