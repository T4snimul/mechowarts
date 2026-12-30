import { chain, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { table, twoSides } from "./parts-accounting";
import { inMath, money } from "./parts-economics";

const lesson: Lesson = {
  id: "journal-ledger",
  course: "Hum 2127",
  title: "Journal and ledger",
  topics: ["Journal and Ledger"],
  asked:
    "In seven of the ten finals we have, and in a class test: journal entries for four to eight transactions (4 to 8 marks), and the journal, the ledger or their difference (3 or 4).",
  recap: "write",
  stages: {
    flow: {
      label:
        "Three books in a row. The journal is ordered by date, the ledger by account, and the trial balance checks both.",
      draw: [
        chain(["Journal", "Ledger", ["Trial", "balance"]], { y: 170 }),
        text(107, 262, "by date", { part: "1", tone: "action" }),
        text(340, 262, "by account", { part: "2", tone: "action" }),
        text(573, 262, "a check", { part: "3", tone: "action" }),
      ],
    },
    entries: {
      head: ["Particulars", "Dr", "Cr"],
      rows: [
        ["1 Jan: Cash A/c Dr", "200", ""],
        ["Capital A/c Cr", "", "200"],
        ["5 Jan: Furniture A/c Dr", "60", ""],
        ["Cash A/c Cr", "", "60"],
        ["9 Jan: Purchases A/c Dr", "80", ""],
        ["Rafi Traders A/c Cr", "", "80"],
      ],
    },
    more: {
      head: ["Particulars", "Dr", "Cr"],
      rows: [
        ["Mar: Cash A/c Dr", "90", ""],
        ["Sales A/c Cr", "", "90"],
        ["Apr: Rafi Traders A/c Dr", "50", ""],
        ["Cash A/c Cr", "", "50"],
        ["Dec: Rent A/c Dr", "24", ""],
        ["Cash A/c Cr", "", "24"],
      ],
    },
    special: {
      head: ["Case", "Debit", "Credit"],
      rows: [
        ["by cheque", "Salary", "Bank"],
        ["to the bank", "Bank", "Cash"],
        ["sent back", "Rafi", "Return out"],
        ["wear", "Depreciation", "Furniture"],
        ["for herself", "Drawings", "Cash"],
      ],
    },
    cash: {
      label:
        "The cash account as a T. On the left: capital 200 and sales 90. On the right: furniture 60, Rafi 50, rent 24, drawings 6 and the balance of 150. Both sides come to 290.",
      draw: twoSides(
        ["Dr", "Cash A/c", "Cr"],
        [
          ["Capital", 200, "capital debits"],
          ["Sales", 90, "sales debits"],
        ],
        [
          ["Furniture", 60, "furniture credits"],
          ["Rafi", 50, "rafi credits"],
          ["Rent", 24, "rent credits"],
          ["Drawings", 6, "drawings credits"],
          ["Balance", 150, "balance", { tone: "action" }],
        ],
        290,
      ),
    },
    running: {
      head: ["Cash A/c", "Dr or Cr", "Balance"],
      rows: [
        ["To Capital A/c", "200 Dr", "200"],
        ["By Furniture A/c", "60 Cr", "140"],
        ["To Sales A/c", "90 Dr", "230"],
        ["By Rafi Traders A/c", "50 Cr", "180"],
        ["By Rent A/c", "24 Cr", "156"],
        ["By Drawings A/c", "6 Cr", "150"],
      ],
    },
    compare: {
      head: ["", "Journal", "Ledger"],
      rows: [
        ["Order", "by date", "by account"],
        ["Comes", "first", "second"],
        ["Shows", "one whole transaction", "all about one account"],
        ["Has", "a narration", "a balance"],
      ],
    },
    write: {
      steps: [
        "Title: Journal of ..., for the month of ...",
        "Columns: date, particulars, ref, Dr, Cr",
        "Debit line first, then the credit line, then a narration",
        "Add up: total Dr = total Cr",
        "Ledger: one T for each account, with its balance",
      ],
    },
  },
  scenes: [
    {
      id: "books",
      title: "From one book to the next",
      lines: [
        {
          say: "Nila's shop has many transactions in a year. Each one is written down on the day it happens, in the journal.",
          cue: "flow:1",
        },
        {
          say: "The journal runs by date, like a diary. That's why it is also called the book of first entry.",
          cue: "flow:1",
        },
        {
          say: "But how much cash is there now? For that, the same amounts go into a second book, the ledger. It has a page for each account.",
          cue: "flow:2",
        },
        {
          say: "Last, a trial balance checks both books. First the journal.",
          cue: "flow:3",
        },
      ],
    },
    {
      id: "entries",
      title: "Journal entries",
      lines: [
        {
          say: "On the first of January, Nila starts with two hundred in cash. Cash is an asset and grows: debit. Capital grows too: credit.",
          cue: "entries:2",
        },
        {
          say: "Furniture for sixty, in cash. Furniture grows: debit. Cash falls: credit.",
          cue: "entries:4",
        },
        {
          say: "Goods for eighty from Rafi Traders. There is a name, and no word about cash. So it is on credit, and Rafi's account is credited.",
          cue: "entries:6",
        },
        {
          say: "Goods to sell are called purchases when they come, and sales when they go.",
          cue: "more:2",
        },
        {
          say: "She pays Rafi fifty. The debt falls, so his account is debited. And rent is an expense: debit rent, credit cash.",
          cue: "more:6",
        },
        {
          say: "Below each entry comes the narration, a short line in brackets that says what happened.",
          text: "Below each entry comes the narration, a short line such as (rent paid in cash).",
          cue: "more:6",
        },
      ],
      stop: {
        question:
          "Nila sells kits to Sadia for 30,000 Tk. Nothing more is said. Which entry is right?",
        say: "Nila sells kits to Sadia for thirty thousand taka. Nothing more is said. Which entry is right?",
        choices: [
          "Debit Cash, credit Sales",
          "Debit Sales, credit Sadia",
          "Debit Sadia, credit Sales",
          "Debit Sadia, credit Purchases",
        ],
        answer: 2,
        because:
          "A name without a word about cash means credit. Sadia owes the money now, so her account is a debtor and grows with a debit.",
      },
    },
    {
      id: "special",
      title: "Where marks are lost",
      lines: [
        {
          say: "Read each transaction slowly. Paid by cheque: then the bank is credited, and cash stays as it is.",
          cue: "special:1",
        },
        {
          say: "Cash put into the bank is an entry too: debit bank, credit cash.",
          cue: "special:2",
        },
        {
          say: "Goods sent back to a supplier make the debt smaller. Debit the supplier, and credit return outwards.",
          cue: "special:3",
        },
        {
          say: "Wear moves no cash, but it's a cost. Debit depreciation, credit the furniture.",
          cue: "special:4",
        },
        {
          say: "What Nila takes for herself is drawings, here six in cash. It is no expense of the shop.",
          cue: "special:5",
        },
      ],
    },
    {
      id: "ledger",
      title: "The ledger",
      lines: [
        {
          say: "Now open a page for cash, in the shape of a T. Go through the journal, and copy every line about cash.",
          cue: "cash:head",
        },
        {
          say: "Was cash debited? Then write the amount on the left, with the name of the other account: capital, and sales.",
          cue: "cash:debits",
        },
        {
          say: "Was cash credited? Then it goes to the right: furniture, Rafi, rent and drawings.",
          cue: "cash:credits",
        },
        {
          say: "The left side has two hundred and ninety, the right side one hundred and forty. What is missing is the balance: a hundred and fifty.",
          cue: "cash:balance,total",
          formula: "290 - 140 = 150",
        },
        {
          say: "Another form has a new balance after each line. There, a debit starts with the word To, and a credit with the word By.",
          cue: "running",
          formula: "",
        },
      ],
      stop: {
        question:
          "In the account of Rafi Traders, 80,000 Tk stand on the right and 50,000 Tk on the left. What does it mean?",
        say: "In the account of Rafi Traders, eighty thousand taka stand on the right and fifty thousand on the left. What does it mean?",
        choices: [
          "Rafi owes Nila 30,000 Tk",
          "Nila still owes Rafi 30,000 Tk",
          "Nila has paid 30,000 Tk too much",
          "Nila owes Rafi 130,000 Tk",
        ],
        answer: 1,
        because:
          "The credit side is bigger by 30,000 Tk. A credit balance on a supplier's account is a debt of the shop.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the difference, make a small table: order, time, what each one shows, and how it ends.",
          cue: "compare",
        },
        {
          say: "For entries, start with the title and the five columns. They bring marks too.",
          cue: "write:2",
        },
        {
          say: "Write the debit first, then the credit a little to the right, and the narration below.",
          cue: "write:3",
        },
        {
          say: "Then add up both columns. If they differ, look for the entry with only one side.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const start = rand.of([300000, 400000, 500000]);
    const machine = rand.of([90000, 120000, 150000]);
    const sales = rand.of([60000, 75000, 85000]);
    const salary = rand.of([15000, 20000, 25000]);
    const banked = rand.of([50000, 80000]);
    const bought = rand.of([70000, 90000, 110000]);
    const back = rand.of([5000, 8000, 10000]);
    const paid = rand.of([40000, 45000]);
    const cheque = rand.of([18000, 22000, 26000]);
    return [
      number(
        `Post to the cash account and find its balance: started with ${money(start)} Tk in cash, bought a machine for ${money(machine)} Tk in cash, sold goods for ${money(sales)} Tk in cash, put ${money(banked)} Tk of cash into the bank, paid salary by cheque ${money(salary)} Tk.`,
        start - machine + sales - banked,
        "Tk",
        `Debit side: $${inMath(start)} + ${inMath(sales)}$. Credit side: $${inMath(machine)} + ${inMath(banked)}$. The balance is ${money(start - machine + sales - banked)} Tk. The cheque belongs to the bank account.`,
        0.5,
      ),
      number(
        `A shop buys goods from Mita Stores for ${money(bought)} Tk on credit, sends goods of ${money(back)} Tk back, and pays her ${money(paid)} Tk. How big is the credit balance of her account?`,
        bought - back - paid,
        "Tk",
        `Credit side ${money(bought)} Tk, debit side $${inMath(back)} + ${inMath(paid)}$ Tk. So the shop still owes ${money(bought - back - paid)} Tk.`,
        0.5,
      ),
      choice(
        rand,
        `Salary of ${money(cheque)} Tk is paid by cheque. Which entry is right?`,
        [
          "Debit Salary, credit Bank",
          "Debit Salary, credit Cash",
          "Debit Bank, credit Salary",
          "Debit Drawings, credit Bank",
        ],
        "A salary is an expense and grows with a debit. A cheque takes money out of the bank, so Bank is credited and Cash stays untouched.",
      ),
      choice(
        rand,
        `Furniture loses ${money(back)} Tk of its value by wear in a year. Which entry is right?`,
        [
          "Debit Depreciation, credit Furniture",
          "Debit Furniture, credit Depreciation",
          "Debit Depreciation, credit Cash",
          "Debit Purchases, credit Furniture",
        ],
        "Depreciation is an expense, so it is debited. The furniture is worth less, so it is credited. No cash moves. Some books credit an account called accumulated depreciation instead.",
      ),
      sort(
        rand,
        "Journal or ledger?",
        {
          Journal: [
            "It is written first",
            "It runs by date",
            "Each entry has a narration",
          ],
          Ledger: ["It has a page for each account", "It gives the balances"],
        },
        "The journal tells the story day by day. The ledger collects the same amounts account by account.",
      ),
      sort(
        rand,
        "Goods are sold to Sadia on credit, and later she pays in cash. Where do these lines stand?",
        {
          Debit: ["Sadia, on the day of the sale", "Cash, when she pays"],
          Credit: ["Sales, on the day of the sale", "Sadia, when she pays"],
        },
        "First: debit Sadia, credit Sales. Later: debit Cash, credit Sadia. Then her account is back at zero.",
      ),
      order(
        rand,
        "Record a transaction, from the bill to the balance. Put the steps in order.",
        [
          "Read the bill and see which accounts change",
          "Write the entry in the journal",
          "Post both amounts to the ledger accounts",
          "Find the balance of each account",
        ],
        "Analyse, journalize, post, balance. Copying from the journal to the ledger is called posting.",
      ),
    ];
  },
  written: [
    (rand) => {
      const cash = rand.of([400000, 500000, 600000]);
      const tools = rand.of([80000, 100000, 120000]);
      const machine = rand.of([150000, 180000, 200000]);
      const goods = rand.of([60000, 70000, 90000]);
      const sold = rand.of([110000, 130000, 140000]);
      const back = rand.of([4000, 6000]);
      const pay = rand.of([20000, 25000]);
      const entries: (string | number)[][] = [
        ["**2 May** Cash A/c Dr", cash, ""],
        ["Equipment A/c Dr", tools, ""],
        ["Capital A/c Cr", "", cash + tools],
        ["**5 May** Machinery A/c Dr", machine, ""],
        ["Cash A/c Cr", "", machine],
        ["**8 May** Purchases A/c Dr", goods, ""],
        ["Rony Traders A/c Cr", "", goods],
        ["**14 May** Cash A/c Dr", sold, ""],
        ["Sales A/c Cr", "", sold],
        ["**17 May** Rony Traders A/c Dr", back, ""],
        ["Return out A/c Cr", "", back],
        ["**30 May** Salary A/c Dr", pay, ""],
        ["Cash A/c Cr", "", pay],
      ];
      const sum = cash + tools + machine + goods + sold + back + pay;
      const balance = cash + sold - machine - pay;
      return {
        ask: `Journalize these transactions in the books of Orbit Tools for May. Then prepare the cash account.\n\n- 2 May: Started business with cash ${money(cash)} Tk and equipment ${money(tools)} Tk.\n- 5 May: Purchased machinery for cash ${money(machine)} Tk.\n- 8 May: Purchased goods from Rony Traders ${money(goods)} Tk.\n- 14 May: Sold goods for cash ${money(sold)} Tk.\n- 17 May: Returned goods to Rony Traders ${money(back)} Tk.\n- 30 May: Paid salary in cash ${money(pay)} Tk.`,
        guide: [
          [
            1,
            "Title with the name and the month, and the columns date, particulars, ref, Dr and Cr",
          ],
          [
            4,
            `The six entries, each with a short narration:${table(
              ["Particulars", "Dr (Tk)", "Cr (Tk)"],
              [...entries, ["**Total**", sum, sum]],
            )}`,
          ],
          [
            1,
            "Rony Traders is credited, because no cash was paid. The goods that go back make this debt smaller",
          ],
          [
            2,
            `Cash account: ${money(cash)} and ${money(sold)} on the debit side, ${money(machine)} and ${money(pay)} on the credit side, balance ${money(balance)} Tk`,
          ],
        ],
        figure: {
          label:
            "The cash account in the shape of a T, with its balance on the credit side.",
          draw: twoSides(
            ["Dr", "Cash A/c", "Cr"],
            [
              ["Capital", money(cash), "debits"],
              ["Sales", money(sold), "debits"],
            ],
            [
              ["Machinery", money(machine), "credits"],
              ["Salary", money(pay), "credits"],
              ["Balance", money(balance), "balance", { tone: "action" }],
            ],
            money(cash + sold),
          ),
        },
      };
    },
    () => ({
      ask: "Why does a business keep both a journal and a ledger? Explain each book, and show how they differ.",
      guide: [
        [
          1,
          "Journal: the book of first entry. It has every transaction by date, with its debit, its credit and a narration",
        ],
        [
          1,
          "Ledger: the book with a page for each account. The amounts are posted there from the journal",
        ],
        [
          1,
          `The difference, best as a table:${table(
            ["", "Journal", "Ledger"],
            [
              ["Order", "by date", "by account"],
              ["Written", "first", "from the journal"],
              ["Shows", "a whole transaction", "all about one account"],
              ["Ends with", "a narration", "a balance"],
            ],
          )}`,
        ],
      ],
    }),
  ],
  past: {
    test: ["02482279-30c9-42df-bdd0-ac67dc7b8086"],
    final: [
      "a24e3b90-73de-4d53-8e3b-50e4fbf04f9a",
      "ac2f7328-a3f7-4466-9083-2ee413a8af18",
      "a5c68789-4810-4868-833f-339ff379d5a1",
      "74bbe382-e436-4ef9-b05e-a058b08337ca",
      "9a270243-26c2-4a21-bdc5-eaff9e4bdd63",
      "a2e4af1b-38b9-4a1c-bc07-547b06ff21bf",
    ],
  },
};
export default lesson;
