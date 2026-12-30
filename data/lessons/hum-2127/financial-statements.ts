import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bars, table, total, twoSides } from "./parts-accounting";
import { inMath, money } from "./parts-economics";

/** The year is a stretch of time, and its last day is one point. */
const time: Draw = [
  arrow(30, 240, 660, 240),
  line(80, 226, 80, 254),
  text(80, 284, "1 Jan"),
  path("M80 190V160H560V190", { part: "year", tone: "action" }),
  text(320, 92, "Income statement", { part: "year", tone: "action" }),
  text(320, 128, "for the year", { part: "year", tone: "action" }),
  dot(560, 240, { part: "day" }),
  arrow(560, 326, 560, 256, { part: "day" }),
  text(560, 354, "Balance sheet", { part: "day" }),
  text(560, 390, "on 31 Dec", { part: "day" }),
];

/** Costs of the goods on the left, costs of the shop on the right. */
const places: Draw = [
  text(170, 24, "Cost of goods", { part: "goods", tone: "action" }),
  text(510, 24, "Expenses", { part: "after", tone: "action" }),
  line(20, 54, 320, 54, { part: "goods" }),
  line(360, 54, 660, 54, { part: "after" }),
  line(340, 10, 340, 300),
  ["purchases", "wages", "carriage in", "import duty"].map((name, i) =>
    text(170, 94 + i * 52, name, { part: "goods" }),
  ),
  ["salaries", "rent", "carriage out", "bad debts"].map((name, i) =>
    text(510, 94 + i * 52, name, { part: "after" }),
  ),
  text(340, 352, "+ discount received", { part: "income", tone: "action" }),
];

type Rows = [name: string, amount: number][];
const bold = (name: string) => `**${name}**`;

const lesson: Lesson = {
  id: "financial-statements",
  course: "Hum 2127",
  title: "Income statement and balance sheet",
  topics: ["Financial statement and their analysis"],
  asked:
    "In nine of the ten finals we have, and the biggest question of the paper: 10 or 12 marks for both statements from one trial balance, six times with adjustments.",
  recap: "write",
  stages: {
    time: {
      label:
        "A line of time from 1 January to 31 December. The income statement covers the whole year. The balance sheet belongs to the last day.",
      draw: time,
    },
    facts: {
      points: [
        "Kits left on the shelf: 20",
        "The helper’s salary, not paid yet: 5",
        "Of the rent of 24, paid for next year: 4",
        "Furniture of 60 loses 10%: 6",
      ],
    },
    fall: {
      label:
        "Sales of 120. The goods take 60 away, and a gross profit of 60 is left. The expenses take 31 away, and a net profit of 29 is left.",
      draw: bars(
        [
          { name: "Sales", part: "sales", to: 120 },
          { name: "Goods", part: "goods", from: 60, to: 120, tone: "action" },
          { name: "Gross", part: "gross", to: 60 },
          {
            name: "Expenses",
            part: "expenses",
            from: 29,
            to: 60,
            tone: "action",
          },
          { name: "Net", part: "net", to: 29 },
        ],
        { per: 2.2 },
      ),
    },
    income: {
      head: ["Particulars", "Details", "Tk"],
      rows: [
        ["Sales", "", "120"],
        ["Purchases", "80", ""],
        ["less closing stock", "(20)", "(60)"],
        ["**Gross profit**", "", "60"],
        ["Rent, salary, wear", "20 + 5 + 6", "(31)"],
        ["**Net profit**", "", "29"],
      ],
    },
    places: {
      label:
        "Two lists. Before the gross profit: purchases, wages, carriage in and import duty. After it: salaries, rent, carriage out and bad debts. Discount received is added.",
      draw: places,
    },
    adjust: {
      head: ["Adjustment", "Income statement", "Balance sheet"],
      rows: [
        ["closing stock", "less cost", "asset"],
        ["salary due", "more salary", "liability"],
        ["rent ahead", "less rent", "asset"],
        ["depreciation", "expense", "less asset"],
        ["bad debt reserve", "expense", "less debtors"],
      ],
    },
    sheet: {
      label:
        "The balance sheet. Assets: cash 150, debtors 30, stock 20, rent ahead 4, furniture 54. On the other side: creditors 30, salary due 5, and Nila with 223. Both sides come to 258.",
      draw: twoSides(
        ["Assets", "31 Dec", "L + OE"],
        [
          ["Cash", 150, "assets"],
          ["Debtors", 30, "assets"],
          ["Stock", 20, "assets"],
          ["Rent ahead", 4, "assets"],
          ["Furniture", 54, "assets"],
        ],
        [
          ["Creditors", 30, "debts"],
          ["Salary due", 5, "debts"],
          ["Nila", 223, "owner"],
        ],
        258,
      ),
    },
    write: {
      steps: [
        "Title: for the year ended ..., and as on ...",
        "Net sales - cost of goods sold = gross profit",
        "+ other income - expenses = net profit",
        "Assets, after depreciation, with stock and prepaid items",
        "Liabilities, and capital + profit - drawings",
      ],
    },
  },
  scenes: [
    {
      id: "two",
      title: "Two questions",
      lines: [
        {
          say: "The year is over, and Nila asks two things. Did I earn anything? And what does the shop have now?",
          cue: "time",
        },
        {
          say: "The income statement answers the first. It is like a film, and covers the whole year.",
          cue: "time:year",
        },
        {
          say: "The balance sheet answers the second. It is like a photo, and is true for one day only.",
          cue: "time:day",
        },
        {
          say: "Both come from the trial balance, and from some facts below it: the adjustments. Here are those of Nila, in thousand taka.",
          cue: "facts",
        },
      ],
    },
    {
      id: "income",
      title: "The income statement",
      lines: [
        {
          say: "Begin with the sales, one hundred and twenty. What customers sent back would go off here.",
          cue: "fall:sales",
        },
        {
          say: "What did the sold kits cost? She bought for eighty, but kits for twenty are still on the shelf. So it is sixty.",
          cue: "fall:goods",
          formula: "80 - 20 = 60",
        },
        {
          say: "Sales minus the cost of goods sold is the gross profit.",
          cue: "fall:gross,sales,goods",
          formula: "120 - 60 = 60",
        },
        {
          say: "Now take off what it costs to run the shop: rent twenty, salary five, and six for depreciation, the wear of the furniture.",
          cue: "fall:expenses",
          formula: "20 + 5 + 6 = 31",
        },
        {
          say: "Twenty-nine is left: the net profit. It belongs to Nila.",
          cue: "fall:net",
          formula: "60 - 31 = 29",
        },
        {
          say: "On paper it is a list: details in the inner column, results in the outer one. Brackets mean minus.",
          cue: "income",
          formula: "",
        },
        {
          say: "Some papers ask for a trading account and a profit and loss account. The first ends at the gross profit, the second at the net profit.",
          cue: "income:4",
        },
      ],
      stop: {
        question:
          "Opening stock 15, purchases 90, closing stock 25. What is the cost of goods sold?",
        say: "The opening stock is fifteen, the purchases are ninety, and the closing stock is twenty-five. What is the cost of goods sold?",
        choices: ["130", "100", "80", "65"],
        answer: 2,
        because:
          "She could sell $15 + 90 = 105$. Of this, 25 is still there. So $105 - 25 = 80$ has been sold.",
      },
    },
    {
      id: "places",
      title: "Two groups of costs",
      lines: [
        {
          say: "Which costs come before the gross profit? Those that bring the goods to the shelf: wages, carriage inwards, import duty.",
          cue: "places:goods",
        },
        {
          say: "Those for selling and for the office come after it: salaries, rent, carriage outwards, bad debts.",
          cue: "places:after",
        },
        {
          say: "A discount or a commission in the credit column is income. Add it to the gross profit.",
          cue: "places:income",
        },
      ],
    },
    {
      id: "adjust",
      title: "Every adjustment twice",
      lines: [
        {
          say: "The trial balance is already equal on both sides. So each adjustment has to go to two places.",
          cue: "adjust",
        },
        {
          say: "The closing stock makes the cost smaller, and it is an asset.",
          cue: "adjust:1",
        },
        {
          say: "The helper is not paid yet. His salary is still a cost of this year, and a debt.",
          cue: "adjust:2",
        },
        {
          say: "Rent for next year goes off the rent of this year. It is an asset, because the shop may still use the room.",
          cue: "adjust:3",
        },
        {
          say: "Depreciation is an expense, and the furniture is worth less. A reserve for bad debts does the same to the debtors.",
          cue: "adjust:5",
        },
      ],
      stop: {
        question:
          "“Insurance prepaid 2,000 Tk” stands below a trial balance. What do you do?",
        say: "Insurance prepaid, two thousand taka. This stands below a trial balance. What do you do?",
        choices: [
          "Add it to insurance, and show a liability",
          "Take it off insurance, and show an asset",
          "Take it off insurance, and show a liability",
          "Only add it to the assets",
        ],
        answer: 1,
        because:
          "It was paid for the next year. So it is no cost of this year, and the business still has a claim to it.",
      },
    },
    {
      id: "sheet",
      title: "The balance sheet",
      lines: [
        {
          say: "On the left stand the assets. Current ones, like cash and stock, turn over within a year. Fixed ones, like furniture, stay longer.",
          cue: "sheet:assets",
        },
        {
          say: "On the right are the debts, and Nila's own part: capital, plus net profit, minus drawings.",
          cue: "sheet:debts,owner",
          formula: "200 + 29 - 6 = 223",
        },
        {
          say: "Both sides reach two hundred and fifty-eight. If yours differ, look for an adjustment that you used only once.",
          cue: "sheet:total",
        },
        {
          say: "Then analyse. Of a hundred taka of sales, about twenty-four stay as profit. Compare that with last year, or with other shops.",
          cue: "fall:net,sales",
          formula: "\\dfrac{29}{120} = 24\\%",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write both titles: for the year ended, and as on. Tick each item of the trial balance when you have used it.",
          cue: "write:1",
        },
        {
          say: "Go down to the gross profit, and then to the net profit.",
          cue: "write:3",
        },
        {
          say: "Then the balance sheet. Every adjustment comes back there.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const open = rand.of([20000, 30000, 45000]);
    const bought = rand.of([180000, 220000, 260000]);
    const sentBack = rand.of([5000, 8000]);
    const wages = rand.of([24000, 30000]);
    const carriage = rand.of([6000, 9000]);
    const close = rand.of([35000, 50000]);
    const cost = open + bought - sentBack + wages + carriage - close;
    const gross = rand.of([150000, 170000]);
    const salary = rand.of([48000, 55000]);
    const due = rand.of([4000, 6000]);
    const rent = rand.of([30000, 36000]);
    const ahead = rand.of([3000, 5000]);
    const machine = rand.of([80000, 120000]);
    const net = gross - (salary + due) - (rent - ahead) - machine / 10;
    const capital = rand.of([300000, 350000]);
    const profit = rand.of([64000, 72000, 85000]);
    const taken = rand.of([18000, 24000]);
    const debtors = rand.of([40000, 60000, 80000]);
    return [
      number(
        `Find the cost of goods sold (Tk).${table(
          ["Item", "Tk"],
          [
            ["Opening stock", open],
            ["Purchases", bought],
            ["Return outwards", sentBack],
            ["Wages", wages],
            ["Carriage inwards", carriage],
            ["Closing stock", close],
          ],
        )}`,
        cost,
        "Tk",
        `Add the opening stock, purchases, wages and carriage inwards. Take off the return outwards and the closing stock: ${money(cost)} Tk.`,
        0.5,
      ),
      number(
        `The gross profit is ${money(gross)} Tk. Salaries are ${money(salary)} Tk, and ${money(due)} Tk more are outstanding. Rent paid is ${money(rent)} Tk, of which ${money(ahead)} Tk are prepaid. A machine of ${money(machine)} Tk loses 10%. How big is the net profit?`,
        net,
        "Tk",
        `Salaries $${inMath(salary + due)}$, rent $${inMath(rent - ahead)}$, depreciation $${inMath(machine / 10)}$ Tk. So $${inMath(gross)} - ${inMath(gross - net)} = ${inMath(net)}$ Tk.`,
        0.5,
      ),
      number(
        `The capital in the trial balance is ${money(capital)} Tk, the net profit is ${money(profit)} Tk and the drawings are ${money(taken)} Tk. How big is the owner's equity in the balance sheet?`,
        capital + profit - taken,
        "Tk",
        `$${inMath(capital)} + ${inMath(profit)} - ${inMath(taken)} = ${inMath(capital + profit - taken)}$ Tk. Drawings never go into the income statement.`,
        0.5,
      ),
      number(
        `Sundry debtors are ${money(debtors)} Tk. A reserve for bad debts of 5% has to be made. At which value do the debtors stand in the balance sheet?`,
        debtors * 0.95,
        "Tk",
        `The reserve is $0.05 \\times ${inMath(debtors)} = ${inMath(debtors * 0.05)}$ Tk. It is an expense in the income statement, and here it makes the debtors smaller: ${money(debtors * 0.95)} Tk.`,
        0.5,
      ),
      sort(
        rand,
        "Before the gross profit, or after it?",
        {
          "Cost of goods sold": ["Carriage inwards", "Import duty", "Wages"],
          Expense: ["Carriage outwards", "Salaries", "Bad debts"],
        },
        "Inwards brings goods to you, outwards takes sold goods to customers. Wages are paid for work on the goods, salaries for work in the office.",
      ),
      sort(
        rand,
        "On which side of the balance sheet do these stand?",
        {
          Assets: ["Prepaid rent", "Goodwill", "Investment"],
          "Liabilities and equity": ["Bank overdraft", "Outstanding salary"],
        },
        "An overdraft means that more was taken out of the bank than was there: a debt. Prepaid things are still to come, so they are assets.",
      ),
      order(
        rand,
        "Put the lines of an income statement in order.",
        [
          "Net sales",
          "Cost of goods sold",
          "Gross profit",
          "Other income and expenses",
          "Net profit",
        ],
        "Sales minus the cost of the goods gives the gross profit. Only then come the other income and the expenses.",
      ),
    ];
  },
  written: [
    (rand) => {
      const open = rand.of([40000, 50000]);
      const bought = rand.of([300000, 310000, 320000]);
      const sales = rand.of([480000, 500000, 520000]);
      const close = rand.of([55000, 60000, 65000]);
      const salary = rand.of([42000, 45000]);
      const due = rand.of([4000, 5000]);
      const ahead = rand.of([2000, 3000]);
      const debtors = rand.of([45000, 50000, 62000]);
      const bank = rand.of([33000, 38000]);
      const [furniture, machine] = [80000, 200000];
      const debits: Rows = [
        ["Opening stock", open],
        ["Purchases", bought],
        ["Wages", 30000],
        ["Carriage inwards", 8000],
        ["Return inwards", 5000],
        ["Salaries", salary],
        ["Rent", 24000],
        ["Carriage outwards", 7000],
        ["Insurance", 12000],
        ["Bad debts", 3000],
        ["Furniture", furniture],
        ["Machinery", machine],
        ["Sundry debtors", debtors],
        ["Cash at bank", bank],
        ["Drawings", 20000],
      ];
      const credits: Rows = [
        ["Sales", sales],
        ["Return outwards", 6000],
        ["Discount", 4000],
        ["Sundry creditors", 40000],
        ["Bank loan", 100000],
      ];
      const capital = total(debits) - total(credits);
      const goods: Rows = [
        ["Opening stock", open],
        ["Purchases", bought],
        ["less return outwards", -6000],
        ["Wages", 30000],
        ["Carriage inwards", 8000],
        ["less closing stock", -close],
      ];
      const expenses: Rows = [
        [`Salaries, + ${money(due)} due`, salary + due],
        ["Rent", 24000],
        ["Carriage outwards", 7000],
        [`Insurance, - ${money(ahead)} prepaid`, 12000 - ahead],
        ["Bad debts", 3000],
        ["Depreciation, furniture", furniture * 0.1],
        ["Depreciation, machinery", machine * 0.05],
      ];
      const gross = sales - 5000 - total(goods);
      const net = gross + 4000 - total(expenses);
      const assets: Rows = [
        ["Cash at bank", bank],
        ["Sundry debtors", debtors],
        ["Closing stock", close],
        ["Prepaid insurance", ahead],
        ["Furniture, less 10%", furniture * 0.9],
        ["Machinery, less 5%", machine * 0.95],
      ];
      const claims: Rows = [
        ["Sundry creditors", 40000],
        ["Salaries outstanding", due],
        ["Bank loan", 100000],
        ["Capital", capital],
        ["plus net profit", net],
        ["less drawings", -20000],
      ];
      const inner = (rows: Rows) =>
        rows.map(([name, amount]) => [name, amount, ""]);
      const list: (string | number)[][] = [
        ...debits.map(([name, amount]) => [name, amount, ""]),
        ...[...credits, ["Capital", capital]].map(([name, amount]) => [
          name,
          "",
          amount,
        ]),
        [bold("Total"), total(debits), total(debits)],
      ];
      return {
        ask: `From this trial balance of Delta Lights, prepare an income statement for the year ended 31 December 2025 and a balance sheet as on that date.${table(["Particulars", "Dr (Tk)", "Cr (Tk)"], list)}\n\nAdjustments:\n(i) Closing stock ${money(close)} Tk.\n(ii) Salaries outstanding ${money(due)} Tk, insurance prepaid ${money(ahead)} Tk.\n(iii) Depreciate furniture by 10% and machinery by 5%.`,
        guide: [
          [
            1,
            "Both titles: “for the year ended 31 December 2025” and “as on 31 December 2025”",
          ],
          [
            3,
            `Income statement down to the gross profit:${table(
              ["Particulars", "Details", "Tk"],
              [
                ["Sales", sales, ""],
                ["less return inwards", -5000, sales - 5000],
                ...inner(goods),
                [bold("Cost of goods sold"), "", -total(goods)],
                [bold("Gross profit"), "", gross],
              ],
            )}`,
          ],
          [
            3,
            `From there to the net profit:${table(
              ["Particulars", "Details", "Tk"],
              [
                ["Gross profit", "", gross],
                ["Discount received", "", 4000],
                ...inner(expenses),
                [bold("Total expenses"), "", -total(expenses)],
                [bold("Net profit"), "", net],
              ],
            )}`,
          ],
          [
            2,
            `Assets, first the current ones, then the fixed ones:${table(["Assets", "Tk"], [...assets, [bold("Total"), total(assets)]])}`,
          ],
          [
            2,
            `Current liabilities, the long-term loan, and the owner's equity:${table(["L + OE", "Tk"], [...claims, [bold("Total"), total(claims)]])}`,
          ],
          [
            1,
            `Both sides are equal: ${money(total(assets))} Tk. Every adjustment was used twice`,
          ],
        ],
      };
    },
    (rand) => {
      const open = rand.of([25000, 35000]);
      const bought = rand.of([210000, 230000]);
      const back = rand.of([5000, 10000]);
      const wages = rand.of([28000, 32000]);
      const carriage = rand.of([6000, 7000]);
      const sales = rand.of([360000, 380000, 400000]);
      const returned = rand.of([4000, 8000]);
      const close = rand.of([40000, 45000]);
      const salary = rand.of([38000, 42000]);
      const rent = rand.of([18000, 24000]);
      const advert = rand.of([9000, 12000]);
      const commission = rand.of([3000, 5000]);
      const goods = open + bought - back + wages + carriage;
      const gross = sales - returned + close - goods;
      const net = gross + commission - salary - rent - advert;
      return {
        ask: `Prepare a trading account and a profit and loss account of Sonar Sports for the year ended 31 December 2025.${table(
          ["Item", "Tk"],
          [
            ["Stock on 1 January", open],
            ["Purchases", bought],
            ["Return outwards", back],
            ["Wages", wages],
            ["Carriage inwards", carriage],
            ["Sales", sales],
            ["Return inwards", returned],
            ["Salaries", salary],
            ["Rent", rent],
            ["Advertisement", advert],
            ["Commission (credit)", commission],
            ["Stock on 31 December", close],
          ],
        )}`,
        guide: [
          [
            1,
            "Title with the name and “for the year ended 31 December 2025”, debit side on the left, credit side on the right",
          ],
          [
            2,
            `Debit side of the trading account: opening stock ${money(open)}, net purchases ${money(bought - back)}, wages ${money(wages)}, carriage inwards ${money(carriage)} Tk`,
          ],
          [
            1,
            `Credit side: net sales ${money(sales - returned)} and closing stock ${money(close)} Tk`,
          ],
          [
            1,
            `Gross profit: $${inMath(sales - returned + close)} - ${inMath(goods)} = ${inMath(gross)}$ Tk. It makes both sides equal`,
          ],
          [
            2,
            `Profit and loss account:${table(
              ["Particulars", "Details", "Tk"],
              [
                ["Gross profit", "", gross],
                ["Commission received", "", commission],
                ["Salaries", salary, ""],
                ["Rent", rent, ""],
                ["Advertisement", advert, ""],
                [bold("Total expenses"), "", -(salary + rent + advert)],
                [bold("Net profit"), "", net],
              ],
            )}`,
          ],
        ],
        figure: {
          label:
            "The trading account with two sides. The gross profit on the left makes both totals equal.",
          draw: twoSides(
            ["Dr", "Trading A/c", "Cr"],
            [
              ["Stock", money(open), "debit"],
              ["Purchases", money(bought - back), "debit"],
              ["Wages", money(wages), "debit"],
              ["Carriage", money(carriage), "debit"],
              ["Gross profit", money(gross), "gross", { tone: "action" }],
            ],
            [
              ["Sales", money(sales - returned), "credit"],
              ["Stock", money(close), "credit"],
            ],
            money(sales - returned + close),
          ),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "b91e3642-0365-486d-a8c2-87778722fd8c",
      "7a3e4ea6-a094-4d96-b807-5114ce60473f",
      "b927a5f9-9195-4f2f-9797-321856ef1128",
      "45af6816-7822-4a86-a728-95baf6baa090",
      "30da13e2-cc0b-4c6f-b43f-7a8790e7d1f4",
      "fb91537f-dfcb-4a25-8a1e-39ee2ed4a959",
    ],
  },
};
export default lesson;
