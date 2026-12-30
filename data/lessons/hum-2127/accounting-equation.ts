import { circle, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { seesaw, table, twoSides } from "./parts-accounting";
import { inMath, money } from "./parts-economics";

/** All that happens, and inside it what changes the books. */
const events: Draw = [
  circle(340, 200, 200, [], { part: "event" }),
  circle(340, 264, 116, [], { part: "transaction", tone: "action" }),
  text(340, 46, "events", { part: "event" }),
  text(340, 106, "hires a helper", { part: "event" }),
  text(340, 214, "transactions", { part: "transaction", tone: "action" }),
  text(340, 266, "pays a salary", { part: "transaction" }),
  text(340, 312, "sells a kit", { part: "transaction" }),
];

const lesson: Lesson = {
  id: "accounting-equation",
  course: "Hum 2127",
  title: "Accounts and the accounting equation",
  topics: ["Accounts", "Transaction"],
  asked:
    "In seven of the ten finals we have, for 2 to 4 marks each time, and twice in a class test: transactions and events, the equation, and the rules of debit and credit.",
  recap: "write",
  stages: {
    start: {
      label:
        "A seesaw in balance. On the left is the cash of 200. On the right is the part of the owner, 200.",
      draw: seesaw(
        [["Cash", 200, "cash left"]],
        [["Owner", 200, "owner right"]],
      ),
    },
    furniture: {
      label:
        "On the left, cash of 140 and furniture of 60. On the right, still the owner with 200.",
      draw: seesaw(
        [
          ["Cash", 140, "cash left"],
          ["Furniture", 60, "furniture left"],
        ],
        [["Owner", 200, "owner right"]],
      ),
    },
    goods: {
      label:
        "On the left, cash of 140 and furniture of 60. On the right, 80 belong to Rafi and 120 to the owner.",
      draw: seesaw(
        [
          ["Cash", 140, "cash left"],
          ["Furniture", 60, "furniture left"],
        ],
        [
          ["Owner", 120, "owner right"],
          ["Rafi", 80, "rafi right"],
        ],
      ),
    },
    sale: {
      label:
        "On the left, cash of 230 and furniture of 60. On the right, 80 belong to Rafi and 210 to the owner.",
      draw: seesaw(
        [
          ["Cash", 230, "cash left"],
          ["Furniture", 60, "furniture left"],
        ],
        [
          ["Owner", 210, "owner right"],
          ["Rafi", 80, "rafi right"],
        ],
      ),
    },
    moves: {
      head: ["Event", "A", "L + OE"],
      rows: [
        ["starts", "$+200$", "$+200$ OE"],
        ["furniture", "$+60,\\ -60$", "0"],
        ["goods", "0", "$+80$ L, $-80$ OE"],
        ["sells", "$+90$", "$+90$ OE"],
        ["pays Rafi", "$-50$", "$-50$ L"],
        ["rent", "$-24$", "$-24$ OE"],
      ],
    },
    events: {
      label:
        "A big circle holds all events, such as hiring a helper. A smaller circle inside it holds the transactions, such as paying a salary or selling a kit.",
      draw: events,
    },
    sides: {
      label:
        "An empty account in the shape of a T. Its left side is debit, its right side is credit.",
      draw: [
        // Empty rows, so that the T has its length.
        twoSides(
          ["Dr", "Any account", "Cr"],
          [],
          Array.from({ length: 6 }, () => ["", "", "right"]),
        ),
        text(168, 140, "left", { part: "left" }),
        text(168, 186, "debit", { part: "left", tone: "action" }),
        text(510, 140, "right", { part: "right" }),
        text(510, 186, "credit", { part: "right", tone: "action" }),
      ],
    },
    rules: {
      head: ["Account", "Grows", "Falls"],
      rows: [
        ["Assets", "debit", "credit"],
        ["Expenses, drawings", "debit", "credit"],
        ["Liabilities", "credit", "debit"],
        ["Capital", "credit", "debit"],
        ["Revenue", "credit", "debit"],
      ],
    },
    kinds: {
      head: ["Kind", "Debit", "Credit"],
      rows: [
        ["**Personal**: Rafi, a bank", "who receives", "who gives"],
        ["**Real**: cash, furniture", "what comes in", "what goes out"],
        ["**Nominal**: rent, sales", "expense, loss", "income, gain"],
      ],
    },
    write: {
      steps: [
        "$A = L + OE$, with each letter explained",
        "For each transaction: which two things change, and by how much",
        "Assets, expenses and drawings grow with a debit",
        "Liabilities, capital and revenue grow with a credit",
        "Check: both sides are still equal",
      ],
    },
  },
  scenes: [
    {
      id: "has",
      title: "What it has, and whose it is",
      lines: [
        {
          say: "Nila opens her shop with two hundred thousand taka of her own. In the pictures, all amounts are in thousand taka.",
          text: "Nila opens her shop with 200,000 Tk of her own. In the pictures, all amounts are in thousand taka.",
          cue: "start",
        },
        {
          say: "On the left stands what the shop has. We call these things its assets.",
          cue: "start:left",
        },
        {
          say: "On the right stands whose it is. All of it came from Nila. This is her capital, a part of the owner's equity.",
          cue: "start:right",
        },
        {
          say: "What comes from others and has to be paid back is a liability. Everything comes from somebody, so both sides are always equal.",
          cue: "start:left,right",
          formula: "A = L + OE",
        },
      ],
    },
    {
      id: "moves",
      title: "The balance never breaks",
      lines: [
        {
          say: "She buys furniture for sixty, in cash. One asset turns into another. The right side stays as it is.",
          cue: "furniture:left",
          formula: "+60 - 60 = 0",
        },
        {
          say: "Next, she gets goods for eighty from Rafi Traders, and will pay later. The shop now owes Rafi eighty. That's a liability.",
          cue: "goods:rafi",
          formula: "",
        },
        {
          say: "Goods to sell are written as an expense, called purchases. An expense makes the owner's part smaller.",
          cue: "goods:owner",
          formula: "0 = +80 - 80",
        },
        {
          say: "Then she sells kits for ninety in cash. What she earns by selling is revenue. Cash grows, and so does her part.",
          cue: "sale:cash,owner,left,right",
          formula: "+90 = +90",
        },
        {
          say: "So the owner's equity grows with capital and revenue. It falls with expenses and drawings, the money that she takes out.",
          cue: "moves:4",
          formula: "OE = C + R - E - D",
        },
        {
          say: "Paying Rafi back makes both sides smaller. Rent also takes cash, but it comes off her own part.",
          cue: "moves:6",
          formula: "A = L + OE",
        },
      ],
      stop: {
        question: "Which transaction changes only the left side, the assets?",
        choices: [
          "She borrows money from a bank",
          "She buys a printer for cash",
          "She pays the rent in cash",
          "She buys a printer on credit",
        ],
        answer: 1,
        because:
          "The printer comes in and cash goes out, both on the left. A loan and a printer on credit also add a liability. Rent makes the owner's part smaller.",
      },
    },
    {
      id: "events",
      title: "Event or transaction?",
      lines: [
        {
          say: "Nila hires a helper. That's an event, but no taka has moved, and nobody owes anything yet.",
          cue: "events:event",
          formula: "",
        },
        {
          say: "At the end of the month she pays his salary. This can be measured in money, and it changes the equation. So it is a transaction.",
          cue: "events:transaction",
        },
        {
          say: "Every transaction is an event. But many events are no transactions.",
          cue: "events:event,transaction",
        },
      ],
    },
    {
      id: "sides",
      title: "Debit and credit",
      lines: [
        {
          say: "Each thing in the equation gets its own page, an account. The left side of an account is called debit, and the right side credit.",
          cue: "sides",
        },
        {
          say: "Assets stand on the left of the equation, so they grow with a debit. Expenses and drawings do the same.",
          cue: "rules:2",
        },
        {
          say: "Liabilities, capital and revenue belong to the right. So they grow with a credit.",
          cue: "rules:5",
        },
        {
          say: "Each transaction is written twice, as a debit and as a credit of the same amount. This is the double entry system.",
          cue: "rules:5",
          formula: "\\text{total Dr} = \\text{total Cr}",
        },
        {
          say: "Many teachers sort accounts into personal, real and nominal ones. The three rules then lead to the same sides.",
          cue: "kinds",
        },
      ],
      stop: {
        question: "Nila pays 24,000 Tk of rent in cash. What do you write?",
        say: "Nila pays twenty-four thousand taka of rent in cash. What do you write?",
        choices: [
          "Debit cash, credit rent",
          "Debit rent, credit cash",
          "Debit rent, credit capital",
          "Debit cash, credit capital",
        ],
        answer: 1,
        because:
          "Rent is an expense and grows: debit. Cash is an asset and falls: credit.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write the equation, and explain its three parts with one example each.",
          cue: "write:1",
        },
        {
          say: "For a list of transactions, draw a table: one row for each, with what happens to assets, liabilities and owner's equity.",
          cue: "write:2",
        },
        {
          say: "For the rules, remember only this: assets, expenses and drawings grow with a debit, and all the rest with a credit.",
          cue: "write:4",
        },
        {
          say: "Then add up both sides. If they differ, one half of a transaction is missing.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const own = rand.of([250000, 300000, 400000]);
    const loan = rand.of([100000, 150000, 200000]);
    const machine = rand.of([120000, 160000, 180000]);
    const assets = rand.of([420000, 560000, 640000]);
    const debts = rand.of([130000, 170000, 240000]);
    const capital = rand.of([200000, 260000]);
    const revenue = rand.of([90000, 110000]);
    const expenses = rand.of([40000, 50000, 60000]);
    const drawings = rand.of([10000, 15000]);
    const sold = rand.of([30000, 45000, 50000]);
    return [
      number(
        `A shop has assets of ${money(assets)} Tk and owes ${money(debts)} Tk. How big is the owner's equity?`,
        assets - debts,
        "Tk",
        `$OE = A - L = ${inMath(assets)} - ${inMath(debts)} = ${inMath(assets - debts)}$ Tk.`,
        0.5,
      ),
      number(
        `An owner starts with ${money(own)} Tk in cash. The business borrows ${money(loan)} Tk and buys a machine for ${money(machine)} Tk in cash. How big are its total assets now?`,
        own + loan,
        "Tk",
        `The start and the loan bring $${inMath(own)} + ${inMath(loan)} = ${inMath(own + loan)}$ Tk. The machine only turns cash into another asset.`,
        0.5,
      ),
      number(
        `The capital is ${money(capital)} Tk. In the year there are revenues of ${money(revenue)} Tk, expenses of ${money(expenses)} Tk and drawings of ${money(drawings)} Tk. How big is the owner's equity at the end?`,
        capital + revenue - expenses - drawings,
        "Tk",
        `$${inMath(capital)} + ${inMath(revenue)} - ${inMath(expenses)} - ${inMath(drawings)} = ${inMath(capital + revenue - expenses - drawings)}$ Tk. Drawings are no expense, but they make the owner's part smaller too.`,
        0.5,
      ),
      choice(
        rand,
        `Goods are sold on credit for ${money(sold)} Tk. What happens to the equation?`,
        [
          "Assets and owner's equity grow",
          "Assets and liabilities grow",
          "Nothing, because no cash has come",
          "Liabilities fall, owner's equity grows",
        ],
        "The customer owes money now. This claim is an asset, called accounts receivable or debtors. The sale is revenue, so the owner's part grows.",
      ),
      sort(
        rand,
        "Which side makes these accounts grow?",
        {
          Debit: ["Furniture", "Salary", "Drawings"],
          Credit: ["Sales", "Bank loan", "Capital"],
        },
        "Assets, expenses and drawings grow with a debit. Liabilities, capital and revenue grow with a credit.",
      ),
      sort(
        rand,
        "Transaction, or only an event?",
        {
          Transaction: [
            "Fire destroys goods worth 5,000 Tk",
            "Goods are bought on credit",
            "A machine loses value by wear",
          ],
          "Only an event": [
            "A customer asks for a price",
            "An order for next month is signed",
          ],
        },
        "Ask twice: can it be measured in money, and does it change the equation now? No outside person is needed: fire and wear make the assets smaller.",
      ),
      order(
        rand,
        "Find the debit and the credit of a transaction. Put the steps in order.",
        [
          "See that money or a debt has changed",
          "Name the two accounts",
          "Say for each if it grows or falls",
          "Use the rule for its kind of account",
        ],
        "The rule comes last. First you need the two accounts and their directions.",
      ),
    ];
  },
  written: [
    (rand) => {
      const cash = rand.of([300000, 400000, 600000]);
      const machine = rand.of([120000, 150000, 180000]);
      const goods = rand.of([40000, 50000, 60000]);
      const sale = rand.of([70000, 80000, 90000]);
      const rent = rand.of([10000, 15000]);
      const [a, l] = [cash - rent + sale, goods];
      const oe = cash - goods + sale - rent;
      return {
        ask: `Sumon starts a repair shop. Show the impact of each transaction on the accounting equation, and check it at the end.\n\n1. He starts with ${money(cash)} Tk in cash.\n2. He buys a machine for ${money(machine)} Tk in cash.\n3. He buys goods for ${money(goods)} Tk on credit.\n4. He makes a credit sale of ${money(sale)} Tk.\n5. He pays ${money(rent)} Tk of rent.`,
        guide: [
          [1, "$A = L + OE$, with a column for each"],
          [
            4,
            `One row for each transaction:${table(
              ["", "A", "L", "OE"],
              [
                ["1", cash, "0", cash],
                ["2", `+${money(machine)}, -${money(machine)}`, "0", "0"],
                ["3", "0", goods, -goods],
                ["4", sale, "0", sale],
                ["5", -rent, "0", -rent],
                ["**All**", a, l, oe],
              ],
            )}\n\nBrackets mean minus. If you treat the goods as an asset, transaction 3 is +${money(goods)} in A and in L. That is right too, but say so.`,
          ],
          [
            1,
            `Check: $${inMath(l)} + ${inMath(oe)} = ${inMath(a)}$ Tk, so both sides are equal`,
          ],
        ],
      };
    },
    () => ({
      ask: "When does an event become a transaction? Explain with examples, and show why the two words do not mean the same.",
      guide: [
        [
          1,
          "A transaction is an event that can be measured in money and changes the accounting equation",
        ],
        [
          1,
          "A transaction happens, so it is always an event: goods are sold for cash, and cash and owner's equity both grow",
        ],
        [
          1,
          "Many events change nothing in the equation: a new manager is hired, a customer asks for a price",
        ],
        [
          1,
          "The same matter can become a transaction later: when the manager gets his first salary, cash and owner's equity fall",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "56818cd6-1b97-4018-93e7-719d305af3cb",
      "b88e76fc-5b52-471f-b419-aa7beb20783d",
    ],
    final: [
      "0ee8e7b7-027a-4103-a470-a0da66b3b535",
      "4187155b-9a13-4883-8a0a-70d76e4c99bc",
      "56818cd6-1b97-4018-93e7-719d305af3cb",
      "2809e679-fa9f-41c3-ab93-280428420ea0",
      "2d3c67a5-3e40-4e0d-9716-6ac14734ad57",
      "29019454-75c8-4aea-8e5e-f1cbde4fd2f9",
    ],
  },
};
export default lesson;
