import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cycle, table, total, twoSides } from "./parts-accounting";
import { inMath, money } from "./parts-economics";

const ring =
  "Five stages in a ring: journal, ledger, trial balance, financial statements and analysis. From there it starts again every year.";

const lesson: Lesson = {
  id: "trial-balance",
  course: "Hum 2127",
  title: "The accounting cycle and trial balance",
  topics: ["Accounting procedure"],
  asked:
    "The accounting cycle brought 4 marks in three of the ten finals we have, and every big question on financial statements starts from a trial balance.",
  recap: "write",
  stages: {
    cycle: { label: ring, draw: cycle },
    rafi: {
      label:
        "The account of Rafi Traders. On the right, purchases of 80. On the left, cash of 50 and the balance of 30.",
      draw: twoSides(
        ["Dr", "Rafi Traders", "Cr"],
        [
          ["Cash", 50, "paid"],
          ["Balance", 30, "balance", { tone: "action" }],
        ],
        [["Purchases", 80, "goods"]],
        80,
      ),
    },
    trial: {
      label:
        "The trial balance of the shop. Debit: cash 150, furniture 60, debtors 30, purchases 80, rent 24, drawings 6. Credit: capital 200, creditors 30, sales 120. Both sides come to 350.",
      draw: twoSides(
        ["Debit", "Balances", "Credit"],
        [
          ["Cash", 150, "debit"],
          ["Furniture", 60, "debit"],
          ["Debtors", 30, "debit"],
          ["Purchases", 80, "debit"],
          ["Rent", 24, "debit"],
          ["Drawings", 6, "debit"],
        ],
        [
          ["Capital", 200, "credit capital"],
          ["Creditors", 30, "credit"],
          ["Sales", 120, "credit"],
        ],
        350,
      ),
    },
    side: {
      head: ["Debit balance", "Credit balance"],
      rows: [
        ["assets", "liabilities"],
        ["expenses, losses", "income, gains"],
        ["purchases", "sales"],
        ["drawings", "capital"],
        ["return inwards", "return outwards"],
      ],
    },
    errors: {
      head: ["Mistake", "Totals differ?"],
      rows: [
        ["only one side posted", "yes"],
        ["wrong amount on one side", "yes"],
        ["entry forgotten", "no"],
        ["entry written twice", "no"],
        ["debit in a wrong account", "no"],
      ],
    },
    write: {
      steps: [
        "The cycle: stages that repeat every period",
        "Draw the ring with its five stages",
        "One line about each stage",
        "Trial balance: name, date, then Dr and Cr",
        "Both totals are equal, but that is no full proof",
      ],
    },
  },
  scenes: [
    {
      id: "cycle",
      title: "The same road every year",
      lines: [
        {
          say: "Every year, the numbers of Nila's shop take the same road through the books. We call it the accounting cycle.",
          cue: "cycle",
        },
        {
          say: "First, each transaction goes into the journal, by date.",
          cue: "cycle:1",
        },
        {
          say: "Second, the amounts are posted to the ledger, account by account.",
          cue: "cycle:2",
        },
        {
          say: "Third, the balances of all accounts are put into one list, the trial balance. It checks the books.",
          cue: "cycle:3",
        },
        {
          say: "Fourth, after some adjustments, we make the financial statements. They show the profit, and what the shop has and owes.",
          cue: "cycle:4",
        },
        {
          say: "Fifth, these numbers are analysed. Then the closing balances open the next year, and the cycle starts again.",
          cue: "cycle:5,again",
        },
      ],
      stop: {
        question: "What comes directly after posting to the ledger?",
        choices: [
          "Writing the journal",
          "Making the balance sheet",
          "Making the trial balance",
          "Analysing the statements",
        ],
        answer: 2,
        because:
          "The ledger gives a balance for each account. The trial balance lists them, and only then are the statements made from it.",
      },
    },
    {
      id: "balance",
      title: "From the ledger to one list",
      lines: [
        {
          say: "Take the account of Rafi Traders. Eighty stands on the right, for the goods. Fifty stands on the left, for what Nila paid.",
          cue: "rafi:goods,paid",
        },
        {
          say: "The right side is bigger by thirty. So it has a credit balance of thirty. Rafi is a creditor: the shop owes him money.",
          cue: "rafi:balance",
          formula: "80 - 50 = 30 \\text{ Cr}",
        },
        {
          say: "Do this for each account, and write every balance on its own side of the list.",
          cue: "trial",
          formula: "",
        },
        {
          say: "On the debit side stands what the shop has, what it spent, and what Nila took out. Debtors are customers who owe money, like Sadia with thirty.",
          cue: "trial:debit",
        },
        {
          say: "On the credit side stand the capital, the debts, and the sales.",
          cue: "trial:credit",
        },
        {
          say: "Every entry had equal debits and credits. So both sides must reach the same total: three hundred and fifty.",
          cue: "trial:total",
        },
      ],
    },
    {
      id: "side",
      title: "Which side?",
      lines: [
        {
          say: "Sometimes you get balances without their sides. Then use the rules: whatever grows with a debit has a debit balance.",
          cue: "side:4",
        },
        {
          say: "Returns cross over. Return inwards comes from customers and makes sales smaller, so it's a debit. Return outwards is a credit.",
          cue: "side:5",
        },
        {
          say: "Is only the capital missing? Then it is the amount that makes both totals equal.",
          cue: "trial:capital,total",
        },
      ],
      stop: {
        question:
          "A trial balance has “Discount 2,500 Tk” in the credit column. What is it?",
        say: "A trial balance has a discount of two thousand five hundred taka in the credit column. What is it?",
        choices: [
          "An expense: it was given to customers",
          "An income: it was received from suppliers",
          "A debt: it has to be paid",
          "An asset: it belongs to the shop",
        ],
        answer: 1,
        because:
          "On the credit side stand income, debts and capital. A discount from a supplier makes goods cheaper, so it is income. In the debit column it would be an expense.",
      },
    },
    {
      id: "errors",
      title: "What it can't see",
      lines: [
        {
          say: "If the totals differ, there is a mistake: only one side was posted, or one amount was copied wrongly.",
          cue: "errors:2",
        },
        {
          say: "But equal totals don't prove that all is right. A forgotten entry is missing on both sides.",
          cue: "errors:3",
        },
        {
          say: "The same with an entry that was written twice, or with a debit that went to a wrong account.",
          cue: "errors:5",
        },
        {
          say: "Until a difference is explained, it is parked in a suspense account.",
          cue: "errors:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what the cycle is, then draw the ring with its five stages.",
          cue: "write:2",
        },
        {
          say: "Write one line for each stage: what goes in, and what comes out.",
          cue: "write:3",
        },
        {
          say: "Some books count more stages. They split off the adjusting and the closing entries. That is right too.",
          cue: "cycle:4,5",
        },
        {
          say: "A trial balance needs the name, the date, and two equal totals.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const cash = rand.of([45000, 60000, 72000]);
    const machine = rand.of([150000, 180000, 210000]);
    const bought = rand.of([90000, 120000]);
    const salary = rand.of([18000, 25000]);
    const sales = rand.of([140000, 165000, 190000]);
    const owed = rand.of([20000, 35000]);
    const debits = cash + machine + bought + salary;
    const wrong = rand.of([4000, 6500, 9000]);
    const smaller = rand.of([310000, 420000]);
    const bill = rand.of([60000, 75000, 90000]);
    const settled = rand.of([25000, 40000]);
    const back = rand.of([3000, 5000]);
    return [
      number(
        `These are all balances of a business: cash ${money(cash)}, machinery ${money(machine)}, purchases ${money(bought)}, salaries ${money(salary)}, sales ${money(sales)}, creditors ${money(owed)} Tk, and the capital. How big is the capital?`,
        debits - sales - owed,
        "Tk",
        `Debit total: ${money(debits)} Tk. On the credit side stand ${money(sales)} and ${money(owed)} Tk. The rest is the capital: ${money(debits - sales - owed)} Tk.`,
        0.5,
      ),
      number(
        `Goods for ${money(bill)} Tk were sold to a customer on credit. He sent goods of ${money(back)} Tk back and paid ${money(settled)} Tk. What is the debit balance of his account?`,
        bill - back - settled,
        "Tk",
        `Debit ${money(bill)} Tk, credit $${inMath(back)} + ${inMath(settled)}$ Tk. The balance is ${money(bill - back - settled)} Tk, and he is a debtor.`,
        0.5,
      ),
      number(
        `The debit column comes to ${money(smaller + 2 * wrong)} Tk and the credit column to ${money(smaller)} Tk. There is one mistake: a credit balance stands in the debit column. How big is this balance?`,
        wrong,
        "Tk",
        `It is missing on one side and too much on the other, so the difference is twice the balance: $${inMath(2 * wrong)}/2 = ${inMath(wrong)}$ Tk.`,
        0.5,
      ),
      choice(
        rand,
        "Which mistake makes the totals of a trial balance differ?",
        [
          "Rent was debited, but cash was not credited",
          "A cash sale was never written down",
          "A loan was journalized and posted twice",
          "Furniture was debited to the machinery account",
        ],
        "Only a mistake on one side breaks the balance. The other three keep debits and credits equal, so the trial balance doesn't notice.",
      ),
      sort(
        rand,
        "Debit or credit column of the trial balance?",
        {
          Debit: ["Carriage outwards", "Return inwards", "Sundry debtors"],
          Credit: ["Bank overdraft", "Return outwards", "Commission received"],
        },
        "Costs, assets and what makes sales smaller are debits. Debts, income and what makes purchases smaller are credits.",
      ),
      order(
        rand,
        "Put the stages of the accounting cycle in order.",
        [
          "Journal",
          "Ledger",
          "Trial balance",
          "Financial statements",
          "Analysis",
        ],
        "By date, by account, as a check, as a report, and then as a decision.",
      ),
      choice(
        rand,
        "Goods left on the shelf on 31 December are usually given below a trial balance, and not in it. Why?",
        [
          "They are counted at the end, and no entry has been made for them yet",
          "They are an expense, and expenses are left out",
          "They belong to the supplier until they are sold",
          "They would make the credit column too big",
        ],
        "The trial balance holds purchases and the opening stock. The closing stock is found by counting, and it goes into both statements as an adjustment.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Which stages do transactions pass through in a year, until people can decide with them? Define the accounting cycle, and explain each stage.",
      guide: [
        [
          1,
          "The stages through which transactions pass in every accounting period, from the first record to the reports. The closing balances then open the next period",
        ],
        [
          1,
          "Journal: every transaction by date, with debit and credit. Ledger: the same amounts sorted by account, each with a balance",
        ],
        [
          1,
          "Trial balance: a list of all balances. Its two equal totals check the books",
        ],
        [
          1,
          "Financial statements: income statement and balance sheet, after adjustments. Analysis: the numbers are compared, so that people can decide",
        ],
      ],
      figure: { label: ring, draw: cycle },
    }),
    (rand) => {
      const machine = rand.of([240000, 260000, 300000]);
      const goods = rand.of([110000, 130000, 150000]);
      const sales = rand.of([210000, 230000, 250000]);
      const cash = rand.of([35000, 48000]);
      const salary = rand.of([28000, 32000]);
      const loan = rand.of([60000, 80000]);
      const debits: [string, number][] = [
        ["Cash", cash],
        ["Machinery", machine],
        ["Sundry debtors", 26000],
        ["Purchases", goods],
        ["Return inwards", 4000],
        ["Salaries", salary],
        ["Drawings", 9000],
      ];
      const known: [string, number][] = [
        ["Bank loan", loan],
        ["Sundry creditors", 31000],
        ["Sales", sales],
        ["Return outwards", 3000],
        ["Commission received", 5000],
      ];
      const capital = total(debits) - total(known);
      const list = [
        known[2],
        debits[0],
        known[0],
        debits[5],
        debits[1],
        known[1],
        debits[4],
        debits[3],
        known[4],
        debits[2],
        known[3],
        debits[6],
      ];
      return {
        ask: `From these balances of Comet Printers on 31 December, prepare a trial balance. The capital is not given: find it.${table(["Account", "Tk"], list)}`,
        guide: [
          [1, "Title: Trial balance of Comet Printers as on 31 December"],
          [
            2,
            `Debit balances:${table(["Account", "Dr (Tk)"], [...debits, ["**Total**", total(debits)]])}`,
          ],
          [
            1,
            `Credit balances:${table(["Account", "Cr (Tk)"], [...known, ["**Without capital**", total(known)]])}`,
          ],
          [
            1,
            `Capital: $${inMath(total(debits))} - ${inMath(total(known))} = ${inMath(capital)}$ Tk, on the credit side. Then both totals are ${money(total(debits))} Tk`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: ["ab97e800-d56e-45d4-b504-3f28d8f50e9f"],
  },
};
export default lesson;
