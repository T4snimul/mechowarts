import { arrow, box, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { PARTS, RENT, table, twice } from "./parts-accounting";
import { inMath, money } from "./parts-economics";

/** All costs, first for making the cars, then for all the rest. */
const tree: Draw = [
  box(240, 6, 200, 70, "All costs"),
  arrow(280, 79, 190, 126, { part: "make material labour overhead" }),
  arrow(400, 79, 490, 126, { part: "rest" }),
  box(20, 130, 300, 70, "Manufacturing", {
    part: "make material labour overhead",
  }),
  box(360, 130, 300, 70, "Non-manufacturing", { part: "rest" }),
  text(170, 244, "direct material", { part: "make material", tone: "action" }),
  text(170, 296, "direct labour", { part: "make labour", tone: "action" }),
  text(170, 348, "factory overhead", {
    part: "make overhead",
    tone: "action",
  }),
  text(510, 244, "office", { part: "rest", tone: "action" }),
  text(510, 296, "selling", { part: "rest", tone: "action" }),
];

/** Product cost goes over the shelf. Period cost takes the short way. */
const ways: Draw = [
  box(10, 40, 170, 90, ["Product", "cost"], { part: "product" }),
  arrow(183, 85, 246, 85, { part: "product" }),
  box(250, 40, 130, 90, "Stock", { part: "product stock", tone: "action" }),
  arrow(383, 85, 496, 85, { part: "sold" }),
  text(438, 54, "sold", { part: "sold", tone: "action" }),
  box(10, 230, 170, 90, ["Period", "cost"], { part: "period" }),
  arrow(183, 275, 496, 275, { part: "period" }),
  text(340, 244, "at once", { part: "period", tone: "action" }),
  box(500, 40, 170, 280, ["Income", "statement"], { part: "sold period" }),
  text(315, 160, "an asset", { part: "stock" }),
];

const lesson: Lesson = {
  id: "cost-classes",
  course: "Hum 2127",
  title: "Kinds of cost",
  topics: ["Cost terms and classification"],
  asked:
    "In six of the ten finals we have, for 3 or 4 marks: four times fixed and variable cost, twice product and period cost, and once short definitions.",
  recap: "write",
  stages: {
    tree: {
      label:
        "All costs split into manufacturing and non-manufacturing. Manufacturing holds direct material, direct labour and factory overhead. Non-manufacturing holds office and selling costs.",
      draw: tree,
    },
    ways: {
      label:
        "Two ways into the income statement. Product cost first becomes stock, an asset, and goes on when the goods are sold. Period cost goes there at once.",
      draw: ways,
    },
    fixed: {
      label:
        "Rent. For all cars together it is a flat line at 40,000 taka. For one car it falls: 400 taka with 100 cars, and 200 taka with 200 cars.",
      draw: twice({
        fixed: RENT,
        cars: [100, 200],
        allMarks: [RENT],
        eachMarks: [200, 400],
      }),
    },
    variable: {
      label:
        "Motors and wheels. For all cars together the line rises from zero: 50,000 taka for 100 cars, and 100,000 for 200. For one car it is flat at 500 taka.",
      draw: twice({
        variable: PARTS,
        cars: [100, 200],
        allMarks: [50000, 100000],
        eachMarks: [PARTS],
      }),
    },
    compare: {
      head: ["", "All units", "One unit"],
      rows: [
        ["Variable cost", "changes", "stays the same"],
        ["Fixed cost", "stays the same", "changes"],
      ],
    },
    others: {
      head: ["For decisions", "Meaning"],
      rows: [
        ["Sunk cost", "already spent, and gone"],
        ["Opportunity cost", "what you give up by your choice"],
        ["Differential cost", "how much two choices differ"],
      ],
    },
    write: {
      steps: [
        "Product cost: material, labour, factory overhead",
        "Product cost waits in stock, period cost does not",
        "Variable: grows in total, the same for one unit",
        "Fixed: the same in total, falls for one unit",
        "A graph and a small example for each",
      ],
    },
  },
  scenes: [
    {
      id: "tree",
      title: "What a robot car costs",
      lines: [
        {
          say: "Nila now builds robot cars in a small workshop. Before she sets a price, she sorts her costs. First: does it belong to making the cars?",
          cue: "tree",
        },
        {
          say: "Motors and wheels end up in the car, and she can count them for each one. That is direct material.",
          cue: "tree:material",
        },
        {
          say: "The worker who builds the car is direct labour. His hours can be traced to a car as well.",
          cue: "tree:labour",
        },
        {
          say: "Glue, light, the foreman and the rent of the workshop belong to all cars together. They are factory overhead.",
          cue: "tree:overhead",
        },
        {
          say: "Material and labour are called prime cost. Labour and overhead are called conversion cost: they turn material into cars.",
          cue: "tree:make",
          formula:
            "\\begin{gathered}\\text{Prime} = DM + DL \\\\ \\text{Conversion} = DL + OH\\end{gathered}",
        },
        {
          say: "Office and selling costs, such as adverts, have nothing to do with making a car. They are non-manufacturing costs.",
          cue: "tree:rest",
          formula: "",
        },
      ],
    },
    {
      id: "ways",
      title: "Product cost and period cost",
      lines: [
        {
          say: "Manufacturing costs are product costs: they stick to the car. While it stands on the shelf, its cost is stock, an asset.",
          cue: "ways:product,stock",
        },
        {
          say: "Only when the car is sold does this cost become an expense. It is then the cost of goods sold.",
          cue: "ways:sold",
        },
        {
          say: "Office and selling costs do not wait for a sale. They are expenses of the month in which they arise. So we call them period costs.",
          cue: "ways:period",
        },
      ],
      stop: {
        question:
          "At the end of the year, 20 cars are not sold yet. Where is the workshop rent that belongs to these cars?",
        say: "At the end of the year, twenty cars are not sold yet. Where is the workshop rent that belongs to these cars?",
        choices: [
          "In the expenses of this year",
          "In the stock, as a part of the assets",
          "In the liabilities",
          "Nowhere, rent is a period cost",
        ],
        answer: 1,
        because:
          "The rent of the workshop is factory overhead, so it is a product cost. It waits in the stock until the cars are sold. The rent of the office would be a period cost.",
      },
    },
    {
      id: "behave",
      title: "Fixed and variable",
      lines: [
        {
          say: "Now another question: what happens to a cost when she builds more cars?",
          cue: "fixed",
        },
        {
          say: "The workshop costs forty thousand taka a month, for one car or for two hundred. In total, this cost is fixed.",
          cue: "fixed:all",
        },
        {
          say: "For one car it is not fixed at all. A hundred cars share the rent: four hundred taka each. Two hundred cars share it: only two hundred.",
          cue: "fixed:each",
          formula:
            "\\dfrac{40{,}000}{100} = 400 \\quad \\dfrac{40{,}000}{200} = 200",
        },
        {
          say: "Motors and wheels cost five hundred for every car. So for one car this cost stays the same.",
          cue: "variable:each",
          formula: "",
        },
        {
          say: "In total it grows with each car that she builds. That's why it is called variable.",
          cue: "variable:all",
          formula: "500 \\times 200 = 100{,}000",
        },
        {
          say: "Exams like to turn this around. Remember: variable means that the total varies. Fixed means that the total is fixed.",
          cue: "compare",
          formula: "",
        },
        {
          say: "And fixed has a limit. For a thousand cars she needs a second workshop. The range where the rent holds is the relevant range.",
          cue: "fixed:all",
        },
        {
          say: "Three more names are for decisions. Sunk cost is gone, opportunity cost is what you give up, differential cost is the difference.",
          cue: "others",
        },
      ],
      stop: {
        question:
          "The rent is 60,000 Tk a month. Nila builds 150 cars instead of 100. What happens to the rent for one car?",
        say: "The rent is sixty thousand taka a month. Nila builds a hundred and fifty cars instead of a hundred. What happens to the rent for one car?",
        choices: [
          "It stays at 600 Tk, because it is fixed",
          "It falls from 600 to 400 Tk",
          "It rises from 400 to 600 Tk",
          "It falls from 600 to 300 Tk",
        ],
        answer: 1,
        because:
          "$60{,}000/100 = 600$ Tk, and $60{,}000/150 = 400$ Tk. The total stays the same, and more cars share it.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For product and period cost, say what belongs to each, and when it becomes an expense.",
          cue: "write:2",
        },
        {
          say: "For fixed and variable cost, always write both: what happens in total, and what happens for one unit.",
          cue: "write:4",
        },
        {
          say: "Add the two small graphs, and an example with numbers.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rent = rand.of([48000, 60000, 72000]);
    const [few, many] = rand.of([
      [200, 300],
      [240, 400],
      [300, 600],
    ]);
    const parts = rand.of([350, 420, 600]);
    const fixed = rand.of([90000, 120000]);
    const units = rand.of([200, 250, 400]);
    const wear = rand.of([20000, 40000, 60000]);
    const share = rand.of([60, 70, 80]);
    return [
      number(
        `The rent of a factory is ${money(rent)} Tk a month. How much rent does one unit carry when ${many} units are made in the month?`,
        rent / many,
        "Tk",
        `$${inMath(rent)}/${many} = ${rent / many}$ Tk. With ${few} units it would be ${rent / few} Tk. The total is fixed, and the part of one unit falls.`,
        0.5,
      ),
      number(
        `Material costs ${parts} Tk for each unit, and the fixed costs are ${money(fixed)} Tk a month. What do ${units} units cost in total?`,
        fixed + parts * units,
        "Tk",
        `$${inMath(fixed)} + ${parts} \\times ${units} = ${inMath(fixed + parts * units)}$ Tk. Total cost is fixed cost plus variable cost.`,
        0.5,
      ),
      choice(
        rand,
        `The depreciation of ${money(wear)} Tk belongs to ${share}% to the factory. The rest belongs to the office. How much of it is product cost?`,
        [
          `${money((wear * share) / 100)} Tk`,
          `${money((wear * (100 - share)) / 100)} Tk`,
          `${money(wear)} Tk, all of it`,
          "Nothing, wear is always a period cost",
        ],
        "The part of the factory is factory overhead, so it is a product cost. The part of the office is a period cost.",
      ),
      choice(
        rand,
        "“A fixed cost is constant for every unit that is made.” Is that right?",
        [
          "No, it is constant in total and falls for one unit",
          "Yes, that is why it is called fixed",
          "No, it grows in total and is constant for one unit",
          "Yes, but only when few units are made",
        ],
        "The rent stays the same whether you make 10 or 100 units. So each of the 100 units carries less of it. What is constant for each unit is the variable cost.",
      ),
      sort(
        rand,
        "Product cost or period cost of a factory for shoes?",
        {
          Product: ["Leather", "Wage of a sewer", "Light in the factory hall"],
          Period: ["Advert on television", "Salary of the accountant"],
        },
        "What is needed to make the shoes sticks to them. Selling and office costs belong to the period.",
      ),
      sort(
        rand,
        "Fixed or variable, when more shoes are made?",
        {
          Fixed: ["Rent of the hall", "Insurance of the machines"],
          Variable: ["Leather", "Shoe boxes", "Pay for each finished pair"],
        },
        "Ask what the total does when twice as many are made. If it doubles, the cost is variable.",
      ),
      order(
        rand,
        "How does the cost of motors become an expense? Put the steps in order.",
        [
          "Motors are bought and put into the store",
          "They are built into cars that are not finished",
          "The finished cars wait on the shelf",
          "The cars are sold, and the cost is an expense",
        ],
        "Until the sale the cost is an asset: first as material, then as work in process, then as finished goods.",
      ),
    ];
  },
  written: [
    (rand) => {
      const rent = rand.of([30000, 45000, 60000]);
      const parts = rand.of([80, 120, 150]);
      const [few, many] = [100, 300];
      return {
        ask: `A friend says: “Rent is fixed, so every unit always carries the same rent. Material is variable, so its cost goes up and down for a unit.” Is he right? Use a workshop with ${money(rent)} Tk of rent and ${parts} Tk of material for each unit.`,
        guide: [
          [
            1,
            "No, he has mixed them up. A variable cost is constant for one unit, and its total varies. A fixed cost is constant in total, and varies for one unit",
          ],
          [
            2,
            `Both costs for two quantities:${table(
              ["Tk", `${few} units`, `${many} units`],
              [
                ["Rent, total", rent, rent],
                ["Rent, one unit", rent / few, rent / many],
                ["Material, total", parts * few, parts * many],
                ["Material, one unit", parts, parts],
              ],
            )}`,
          ],
          [
            1,
            "It holds only within the relevant range: for many more units the workshop needs more room, and the rent jumps",
          ],
        ],
      };
    },
    () => ({
      ask: "Explain product cost and period cost. When does each of them become an expense?",
      guide: [
        [
          1,
          "Product cost: all that is needed to make the product, so direct material, direct labour and factory overhead",
        ],
        [
          1,
          "Period cost: all that does not depend on making it, so administrative and selling costs, such as office rent and adverts",
        ],
        [
          1,
          "Product cost is an asset in the stock until the goods are sold, then it is cost of goods sold. Period cost is an expense at once, in the period in which it arises",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "fb702a35-baa0-45b8-97fb-b7e0a657e420",
      "eea55394-9fcd-4fc2-9a28-baf307b5bd16",
      "cd40c8f8-8c7d-46c3-a21b-c0b11c2abc84",
      "4a63a48d-0380-4f43-9636-3399f3e822af",
    ],
  },
};
export default lesson;
