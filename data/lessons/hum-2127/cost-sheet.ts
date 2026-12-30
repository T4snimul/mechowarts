import { arrow, box, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bars, costSheet, table } from "./parts-accounting";
import { inMath, money, tidy } from "./parts-economics";

/** From the material store through the factory to the shelf, with its stocks. */
const stores: Draw = [
  text(100, 24, "bought 120", { part: "store" }),
  arrow(100, 48, 100, 126, { part: "store" }),
  box(10, 130, 180, 90, ["Material", "store"], { part: "store" }),
  text(224, 148, "110", { part: "used", small: true, tone: "action" }),
  arrow(193, 176, 254, 176, { part: "used", tone: "action" }),
  text(342, 24, "labour, overhead", { part: "factory" }),
  arrow(342, 48, 342, 126, { part: "factory" }),
  box(258, 130, 168, 90, "Factory", { part: "factory" }),
  text(459, 148, "200", { part: "made", small: true, tone: "action" }),
  arrow(429, 176, 488, 176, { part: "made", tone: "action" }),
  box(492, 130, 178, 90, ["Finished", "cars"], { part: "shelf" }),
  arrow(581, 126, 581, 50, { part: "shelf" }),
  text(581, 24, "sold 180", { part: "shelf" }),
  [
    [100, "10", "20"],
    [342, "15", "25"],
    [581, "20", "40"],
  ].map(([x, before, after]) => [
    text(Number(x), 268, `before ${before}`, { part: "stock" }),
    text(Number(x), 312, `after ${after}`, { part: "stock", tone: "action" }),
  ]),
];

const lesson: Lesson = {
  id: "cost-sheet",
  course: "Hum 2127",
  title: "The cost statement",
  topics: ["Costing methods"],
  asked:
    "In seven of the ten finals we have: a cost statement down to the profit for 5 to 9 marks, and what it is, with its elements, for 2 or 3.",
  recap: "write",
  stages: {
    stores: {
      label:
        "Three places. The material store gets 120 and gives 110 to the factory. The factory adds labour and overhead and gives cars for 200 to the shelf. Cars for 180 are sold. Each place has a stock before and after: 10 and 20, 15 and 25, 20 and 40.",
      draw: stores,
    },
    first: {
      head: ["Material to prime cost", "Tk"],
      rows: [
        ["Opening material", "10"],
        ["+ purchases", "120"],
        ["less closing material", "(20)"],
        ["**Material used**", "110"],
        ["+ direct labour, expenses", "60 + 10"],
        ["**Prime cost**", "180"],
      ],
    },
    second: {
      head: ["Prime cost to cars made", "Tk"],
      rows: [
        ["Prime cost", "180"],
        ["+ factory overhead", "30"],
        ["**Works cost**", "210"],
        ["+ opening work in process", "15"],
        ["less closing work in process", "(25)"],
        ["**Cost of goods made**", "200"],
      ],
    },
    third: {
      head: ["Cars made to sales", "Tk"],
      rows: [
        ["Cost of goods made", "200"],
        ["opening 20, less closing 40", "(20)"],
        ["**Cost of goods sold**", "180"],
        ["+ office 25, selling 15", "40"],
        ["**Total cost**", "220"],
        ["+ profit 55 = **sales**", "275"],
      ],
    },
    stairs: {
      label:
        "A staircase of costs: material used 110, prime cost 180, works cost 210, goods made 200, goods sold 180, total cost 220, sales 275.",
      draw: bars(
        [
          { name: "used", part: "used", to: 110 },
          { name: "prime", part: "prime", to: 180, tone: "action" },
          { name: "works", part: "works", to: 210 },
          { name: "made", part: "made", to: 200, tone: "action" },
          { name: "sold", part: "sold", to: 180 },
          { name: "total", part: "total", to: 220, tone: "action" },
          { name: "sales", part: "sales", to: 275 },
        ],
        { per: 0.98, w: 70 },
      ),
    },
    percent: {
      head: ["Profit is given as", "Sales"],
      rows: [
        ["25% on cost", "$220 \\times 1.25 = 275$"],
        ["20% of sales", "$220/0.80 = 275$"],
      ],
    },
    write: {
      head: ["Line by line", "Subtotal"],
      rows: [
        ["opening + bought - closing", "material used"],
        ["+ direct labour, expenses", "prime cost"],
        ["+ factory overhead", "works cost"],
        ["+ old - new in process", "goods made"],
        ["+ old - new finished", "goods sold"],
        ["+ office, selling", "total cost"],
      ],
    },
  },
  scenes: [
    {
      id: "stores",
      title: "Three places, one rule",
      lines: [
        {
          say: "What did all the robot cars cost that Nila sold this year? The list that shows it step by step is the cost statement, or cost sheet.",
          cue: "stores",
        },
        {
          say: "Follow the material. It waits in a store, goes through the factory, and stands as a finished car on the shelf.",
          cue: "stores:store,used,factory,made,shelf",
        },
        {
          say: "In each place, something is left from last year, and something stays for the next one. All in thousand taka.",
          cue: "stores:stock",
        },
        {
          say: "So one rule comes back three times: add what was there before, and take off what is there after.",
          cue: "stores:stock",
          formula: "\\text{opening} + \\text{new} - \\text{closing}",
        },
      ],
    },
    {
      id: "make",
      title: "The cost of making them",
      lines: [
        {
          say: "Begin with the material. Ten were there, a hundred and twenty came, and twenty are left. So a hundred and ten were used.",
          cue: "first:4",
          formula: "10 + 120 - 20 = 110",
        },
        {
          say: "Add direct labour, sixty, and direct expenses, ten. This is the prime cost.",
          cue: "first:6",
          formula: "110 + 60 + 10 = 180",
        },
        {
          say: "Factory overhead is often a percentage of direct labour. Here it is half of it, so thirty. Now you have the works cost.",
          cue: "second:3",
          formula: "180 + 0.5 \\times 60 = 210",
        },
        {
          say: "Some cars are only half finished. This is work in process. Add the old ones, and take off the new ones.",
          cue: "second:6",
          formula: "210 + 15 - 25 = 200",
        },
      ],
      stop: {
        question:
          "The material used is 95. The store had 30 before and has 20 after. How much was bought?",
        say: "The material used is ninety-five. The store had thirty before, and has twenty after. How much was bought?",
        choices: ["105", "85", "45", "145"],
        answer: 1,
        because:
          "$30 + \\text{bought} - 20 = 95$, so 85 were bought. Exams also ask it backwards like this.",
      },
    },
    {
      id: "sell",
      title: "From the shelf to the sales",
      lines: [
        {
          say: "The shelf follows the same rule. Twenty were there, two hundred came, and forty are left. The rest is the cost of goods sold.",
          cue: "third:3",
          formula: "200 + 20 - 40 = 180",
        },
        {
          say: "Then add the office and the selling costs. That is the total cost of what was sold.",
          cue: "third:5",
          formula: "180 + 25 + 15 = 220",
        },
        {
          say: "Last comes the profit. Here it is twenty-five percent on the total cost: fifty-five.",
          cue: "third:6",
          formula: "220 + 55 = 275",
        },
        {
          say: "So the statement is a staircase. Each name in the question is one of its steps, and a growing stock makes it go down.",
          cue: "stairs",
          formula: "",
        },
      ],
    },
    {
      id: "percent",
      title: "Percent of what?",
      lines: [
        {
          say: "Read each percentage twice. Profit on cost: multiply the total cost.",
          cue: "percent:1",
        },
        {
          say: "Profit on sales is different. If a fifth of the sales is profit, the cost is the other four fifths. So divide the cost by four fifths.",
          cue: "percent:2",
          formula: "\\text{sales} = \\dfrac{\\text{cost}}{1 - 0.20}",
        },
        {
          say: "Office overhead may be a percentage of works cost. Then take the works cost, and not the total.",
          cue: "stairs:works",
          formula: "",
        },
        {
          say: "Depreciation may be shared. Only the part of the factory goes into factory overhead. The rest goes to office and selling.",
          cue: "second:3",
        },
      ],
      stop: {
        question:
          "The total cost is 240, and the profit is 20% of sales. How big are the sales?",
        say: "The total cost is two hundred and forty, and the profit is twenty percent of the sales. How big are the sales?",
        choices: ["288", "300", "260", "192"],
        answer: 1,
        because:
          "The cost is 80% of the sales, so $240/0.8 = 300$. The profit is 60, and 60 is 20% of 300. 288 would be 20% on cost.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the title with the company and the period. Then begin with the material, down to the prime cost.",
          cue: "write:2",
        },
        {
          say: "Factory overhead leads to the works cost. Indirect labour, supplies and the factory's rent all belong here.",
          cue: "write:3",
        },
        {
          say: "Then the two stocks, first the half finished goods, then the finished ones. Leave out a stock that isn't given.",
          cue: "write:5",
        },
        {
          say: "Office, selling and profit close the statement. Name every subtotal, because the questions ask for them one by one.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const open = rand.of([8000, 12000, 15000]);
    const close = rand.of([10000, 14000, 18000]);
    const bought = rand.of([90000, 110000, 140000]);
    const used = open + bought - close;
    const labour = rand.of([50000, 60000, 80000]);
    const rate = rand.of([20, 40, 60]);
    const direct = rand.of([4000, 6000]);
    const material = rand.of([95000, 120000]);
    const prime = material + labour + direct;
    const works = prime + (labour * rate) / 100;
    const [wip1, wip2] = rand.of([
      [16000, 11000],
      [12000, 18000],
      [20000, 14000],
    ]);
    const [fin1, fin2] = rand.of([
      [22000, 30000],
      [35000, 24000],
      [18000, 26000],
    ]);
    const spent = rand.of([210000, 245000]);
    const cost = rand.of([120000, 180000, 240000, 300000]);
    const part = rand.of([20, 25]);
    const usedOnly = rand.of([75000, 98000]);
    return [
      number(
        `Raw materials at the start ${money(open)} Tk, purchases ${money(bought)} Tk, raw materials at the end ${money(close)} Tk. What is the cost of the materials used?`,
        used,
        "Tk",
        `$${inMath(open)} + ${inMath(bought)} - ${inMath(close)} = ${inMath(used)}$ Tk.`,
        0.5,
      ),
      number(
        `Materials used ${money(material)} Tk, direct labour ${money(labour)} Tk, direct expenses ${money(direct)} Tk. Factory overhead is ${rate}% of direct labour. Find the works cost.`,
        works,
        "Tk",
        `Prime cost: ${money(prime)} Tk. Overhead: $${rate / 100} \\times ${inMath(labour)} = ${inMath((labour * rate) / 100)}$ Tk. Works cost: ${money(works)} Tk.`,
        0.5,
      ),
      number(
        `The works cost is ${money(spent)} Tk. Work in process was ${money(wip1)} Tk at the start and is ${money(wip2)} Tk at the end. Finished goods were ${money(fin1)} Tk at the start and are ${money(fin2)} Tk at the end. Find the cost of goods sold.`,
        spent + wip1 - wip2 + fin1 - fin2,
        "Tk",
        `Goods made: $${inMath(spent)} + ${inMath(wip1)} - ${inMath(wip2)} = ${inMath(spent + wip1 - wip2)}$ Tk. Goods sold: $${inMath(spent + wip1 - wip2)} + ${inMath(fin1)} - ${inMath(fin2)} = ${inMath(spent + wip1 - wip2 + fin1 - fin2)}$ Tk.`,
        0.5,
      ),
      number(
        `The total cost of goods sold is ${money(cost)} Tk. The profit is ${part}% of the sales. How big are the sales?`,
        cost / (1 - part / 100),
        "Tk",
        `The cost is ${100 - part}% of the sales: $${inMath(cost)}/${tidy(1 - part / 100)} = ${inMath(cost / (1 - part / 100))}$ Tk.`,
        0.5,
      ),
      choice(
        rand,
        `The materials used cost ${money(usedOnly)} Tk. The store had ${money(open)} Tk of material at the start and has ${money(close + 4000)} Tk at the end. How much was bought?`,
        [
          `${money(usedOnly - open + close + 4000)} Tk`,
          `${money(usedOnly + open - close - 4000)} Tk`,
          `${money(usedOnly + open + close + 4000)} Tk`,
          `${money(usedOnly)} Tk`,
        ],
        "Turn the rule around: purchases = used - opening + closing. What is left in the store had to be bought as well.",
      ),
      sort(
        rand,
        "Where do these costs go in the statement?",
        {
          "Prime cost": ["Productive labour", "Raw material used"],
          "Factory overhead": ["Factory supplies", "Unproductive labour"],
          "Office and selling": ["Salary of the sales team"],
        },
        "Productive labour is another word for direct labour. Unproductive labour, such as a guard in the factory, is indirect. It belongs to the overhead.",
      ),
      order(
        rand,
        "Put the subtotals of a cost statement in order.",
        [
          "Cost of materials used",
          "Prime cost",
          "Works cost",
          "Cost of goods manufactured",
          "Cost of goods sold",
          "Total cost of goods sold",
        ],
        "Material, then all that is direct, then the factory, then the two stocks, then office and selling.",
      ),
    ];
  },
  written: [
    (rand) => {
      const given = {
        rmOpen: rand.of([14000, 18000]),
        bought: rand.of([150000, 160000, 180000]),
        rmClose: rand.of([12000, 16000]),
        labour: rand.of([90000, 100000, 140000]),
        direct: rand.of([8000, 12000]),
        rate: rand.of([40, 50, 60]),
        wipOpen: rand.of([11000, 13000]),
        wipClose: rand.of([9000, 15000]),
        fgOpen: rand.of([25000, 30000]),
        fgClose: rand.of([20000, 28000]),
        office: rand.of([18000, 22000]),
        selling: rand.of([24000, 30000]),
        profit: rand.of([20, 25]),
      };
      const s = costSheet(given);
      const b = (name: string) => `**${name}**`;
      return {
        ask: `Prepare a cost statement of Padma Pumps for the year ended 31 December 2025, down to the profit and the sales.${table(
          ["Inventories", "Opening (Tk)", "Closing (Tk)"],
          [
            ["Raw materials", given.rmOpen, given.rmClose],
            ["Work in process", given.wipOpen, given.wipClose],
            ["Finished goods", given.fgOpen, given.fgClose],
          ],
        )}${table(
          ["Item", "Amount"],
          [
            ["Raw materials purchased", `${money(given.bought)} Tk`],
            ["Direct labour", `${money(given.labour)} Tk`],
            ["Direct expenses", `${money(given.direct)} Tk`],
            ["Factory overhead", `${given.rate}% of direct labour`],
            ["Administrative expenses", `${money(given.office)} Tk`],
            ["Selling expenses", `${money(given.selling)} Tk`],
            ["Profit", `${given.profit}% on total cost of goods sold`],
          ],
        )}`,
        guide: [
          [1, "Title: name, “cost statement”, and the year"],
          [
            2,
            `Down to the prime cost:${table(
              ["Particulars", "Tk"],
              [
                ["Opening raw materials", given.rmOpen],
                ["Purchases", given.bought],
                ["less closing raw materials", -given.rmClose],
                [b("Materials used"), s.used],
                ["Direct labour", given.labour],
                ["Direct expenses", given.direct],
                [b("Prime cost"), s.prime],
              ],
            )}`,
          ],
          [
            2,
            `Down to the cost of goods manufactured:${table(
              ["Particulars", "Tk"],
              [
                [`Factory overhead, ${given.rate}%`, s.overhead],
                [b("Works cost"), s.works],
                ["Opening work in process", given.wipOpen],
                ["less closing work in process", -given.wipClose],
                [b("Cost of goods manufactured"), s.made],
              ],
            )}`,
          ],
          [
            2,
            `Down to the total cost:${table(
              ["Particulars", "Tk"],
              [
                ["Opening finished goods", given.fgOpen],
                ["less closing finished goods", -given.fgClose],
                [b("Cost of goods sold"), s.sold],
                ["Administrative expenses", given.office],
                ["Selling expenses", given.selling],
                [b("Total cost of goods sold"), s.total],
              ],
            )}`,
          ],
          [
            1,
            `Profit: $${given.profit / 100} \\times ${inMath(s.total)} = ${inMath(s.gain)}$ Tk, so the sales are ${money(s.sales)} Tk`,
          ],
        ],
      };
    },
    () => ({
      ask: "Why does a factory prepare a cost statement? Say what it is, and explain its elements in their order.",
      guide: [
        [
          1,
          "It is a statement that shows, step by step, what the goods of a period cost in total, and often for one unit. It helps to set prices and to control costs",
        ],
        [
          1,
          "Material and labour: direct material, direct labour and direct expenses make the prime cost",
        ],
        [
          1,
          "Overhead: with factory overhead it becomes the works cost, with office and selling overhead the total cost",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "994a62eb-a37c-4ef4-a045-c05b19aa0b03",
      "90cf0e71-80b5-4535-9cd5-21154e17f33b",
      "baf7f2c2-013a-45b4-939c-c40ec6d18949",
      "52b2a72c-f6cd-4da7-b403-b729c40d12b8",
      "840cf81a-981f-4bdf-8e8b-542c7b9bb2a4",
      "8aca9ff9-346e-4600-a99e-77f622670a7a",
    ],
  },
};
export default lesson;
