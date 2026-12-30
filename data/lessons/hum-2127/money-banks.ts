import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-economics";

/** Who has what, and what each one wants instead. */
const barter: Draw = [
  ["farmer", "rice", 250, 30],
  ["tailor", "shirts", 460, 270],
  ["fisher", "fish", 40, 270],
].map(([name, goods, x, y]) => [
  box(Number(x), Number(y), 180, 96, [String(name), `has ${goods}`], {
    part: "all",
  }),
]);

const lesson: Lesson = {
  id: "money-banks",
  course: "Hum 2127",
  title: "Money, banks and the money market",
  topics: ["Money management"],
  asked:
    "In four of the ten finals we have, for 2 to 6 marks each: what money does, central and commercial banks, the quantity theory, and the money market.",
  recap: "write",
  stages: {
    barter: {
      label:
        "Three people without money. The farmer has rice and wants a shirt. The tailor has shirts and wants fish. The fisher has fish and wants rice. No two of them can trade.",
      draw: [
        barter,
        arrow(434, 100, 540, 262, { part: "wants", tone: "action" }),
        arrow(456, 330, 226, 330, { part: "wants", tone: "action" }),
        arrow(130, 266, 246, 100, { part: "wants", tone: "action" }),
        text(340, 298, "wants", { part: "wants", tone: "action" }),
      ],
    },
    jobs: {
      head: ["Money is", "Example"],
      rows: [
        ["a medium of exchange", "you pay for rice"],
        ["a measure of value", "every price is in taka"],
        ["a store of value", "you keep it for next year"],
        ["a standard for later payments", "a loan is paid back in taka"],
      ],
    },
    kinds: {
      head: ["Commodity money", "Fiat money"],
      rows: [
        ["gold, silver, salt", "notes, coins"],
        ["worth something by itself", "only paper or cheap metal"],
        ["accepted for its material", "accepted by law and trust"],
        ["hard to make more", "the state can issue more"],
      ],
    },
    cards: {
      head: ["", "Debit card", "Credit card"],
      rows: [
        ["Whose money", "your own", "a loan of the bank"],
        ["You pay", "at once", "later"],
        ["Interest", "none", "if you pay late"],
        ["Is it money?", "no, the deposit is", "no, it is a debt"],
      ],
    },
    bank: {
      label:
        "Savers give deposits to a bank, and the bank gives loans to borrowers. Above it stands the central bank, which sets rules and lends to the bank.",
      draw: [
        box(10, 250, 150, 90, "savers", { part: "savers" }),
        box(265, 250, 150, 90, "bank", { part: "bank", tone: "action" }),
        box(494, 250, 176, 90, "borrowers", { part: "borrowers" }),
        arrow(164, 295, 261, 295, { part: "savers" }),
        text(212, 266, "6%", { part: "savers", tone: "action" }),
        arrow(419, 295, 490, 295, { part: "borrowers" }),
        text(454, 266, "10%", { part: "borrowers", tone: "action" }),
        box(215, 40, 250, 90, "central bank", { part: "central" }),
        arrow(300, 134, 300, 246, { part: "central" }),
        arrow(380, 246, 380, 134, { part: "central" }),
        text(286, 190, "rules, loans", { part: "central", at: "end" }),
        text(394, 190, "reserves", { part: "central", at: "start" }),
        text(212, 372, "deposits", { part: "savers" }),
        text(454, 372, "loans", { part: "borrowers" }),
      ],
    },
    two: {
      head: ["", "Central bank", "Commercial bank"],
      rows: [
        ["Aim", "a stable economy", "profit"],
        ["Works with", "state, banks", "people, firms"],
        ["Notes", "issues them", "may not"],
        ["Loans", "controls them", "gives them"],
        ["Number", "one", "many"],
      ],
    },
    theory: {
      head: ["", "$M$", "$V$", "$T$", "$P$"],
      rows: [
        ["Before", "1000", "5", "500", "10"],
        ["After", "2000", "5", "500", "20"],
      ],
    },
    market: {
      label:
        "The money market is for loans of up to one year. The capital market is for longer loans and for shares.",
      draw: [
        path("M30 210H650M30 196V224M250 196V224", { part: "short long" }),
        text(250, 254, "1 year", { part: "short long" }),
        box(40, 60, 200, 100, ["money", "market"], {
          part: "short",
          tone: "action",
        }),
        box(280, 60, 360, 100, ["capital market:", "bonds, shares"], {
          part: "long",
        }),
        text(30, 254, "0", { part: "short long" }),
        text(610, 254, "time", { part: "short long" }),
      ],
    },
    papers: {
      head: ["Instrument", "Who borrows"],
      rows: [
        ["Call money", "one bank from another"],
        ["Treasury bill", "the government"],
        ["Certificate of deposit", "a bank from its savers"],
        ["Commercial paper", "a big firm, only on its good name"],
        ["Banker's acceptance", "a trader. His bank promises to pay"],
      ],
    },
    write: {
      steps: [
        "Money: anything that everybody accepts as payment",
        "Four functions, an example each",
        "Central against commercial: a table of five rows",
        "$MV = PT$, and an example with numbers",
        "Money market: up to one year, with its five papers",
      ],
    },
  },
  scenes: [
    {
      id: "barter",
      title: "Life without money",
      lines: [
        {
          say: "Imagine a village without money. The farmer has rice and wants a shirt. But the tailor wants fish.",
          cue: "barter:all",
        },
        {
          say: "Each one has what somebody needs, but no two of them can trade. That is the trouble with barter.",
          cue: "barter:all,wants",
        },
        {
          say: "Money solves it, because everybody accepts it. That is also its definition.",
          cue: "jobs:1",
        },
        {
          say: "It measures value, so that you can compare rice with shirts. It keeps value for later. And loans are counted in it.",
          cue: "jobs:4",
        },
      ],
      stop: {
        question:
          "A shop writes 'Phone 15,000 Tk' in its window. Which function of money is this?",
        say: "A shop writes the price of a phone in its window. Which function of money is this?",
        choices: [
          "Medium of exchange",
          "Measure of value",
          "Store of value",
          "Standard for later payments",
        ],
        answer: 1,
        because:
          "Nobody has paid yet. The taka only says how much the phone is worth, so that you can compare it with others.",
      },
    },
    {
      id: "kinds",
      title: "What money is made of",
      lines: [
        {
          say: "Gold is commodity money. Even without a state it would be worth something.",
          cue: "kinds:2",
        },
        {
          say: "A banknote is fiat money. The paper is worth almost nothing. It works because the law says so, and because we trust it.",
          cue: "kinds:4",
        },
        {
          say: "Most money today is only a number in a bank account. A debit card moves this number at once.",
          cue: "cards:2",
        },
        {
          say: "A credit card is a small loan: the bank pays now, and you pay later. So no card is money itself.",
          cue: "cards:4",
        },
      ],
    },
    {
      id: "banks",
      title: "Two kinds of banks",
      lines: [
        {
          say: "A commercial bank takes deposits and lends them on. It lives from the gap between the two interest rates.",
          cue: "bank:savers,bank,borrowers",
        },
        {
          say: "Above all banks stands one central bank. Here it is Bangladesh Bank.",
          cue: "bank:central,bank",
        },
        {
          say: "It issues the notes, keeps the reserves of the banks, and wants stable prices. It does not work for profit.",
          cue: "two:3",
        },
        {
          say: "Commercial banks work with people and firms, and they do want profit.",
          cue: "two:5",
        },
      ],
    },
    {
      id: "theory",
      title: "Does more money mean more goods?",
      lines: [
        {
          say: "An island has a thousand taka. Each note is used five times a year, and five hundred goods are sold. So the average price is ten taka.",
          cue: "theory:1",
          formula: "MV = PT",
        },
        {
          say: "Now the money doubles overnight. There are still only five hundred goods.",
          cue: "theory:2",
          formula: "P = \\dfrac{MV}{T}",
        },
        {
          say: "So the price doubles as well. This is the quantity theory: when speed and trade stay the same, prices follow money.",
          cue: "theory:2",
        },
      ],
      stop: {
        question:
          "Money grows by 9% and trade by 4%. $V$ stays the same. What happens to prices, roughly?",
        say: "Money grows by nine percent, and trade by four percent. The speed of money stays the same. What happens to prices, roughly?",
        choices: [
          "They rise by 13%",
          "They rise by 9%",
          "They rise by 5%",
          "They fall by 5%",
        ],
        answer: 2,
        because:
          "$P = MV/T$. More money lifts prices, and more goods hold them down: $9 - 4 = 5$. Exactly it is $1.09/1.04 - 1 = 4.8\\%$.",
      },
    },
    {
      id: "market",
      title: "Money for a short time",
      lines: [
        {
          say: "The money market is where money is lent for up to one year. Longer loans and shares belong to the capital market.",
          cue: "market:short,long",
        },
        {
          say: "Banks lend to each other for one night. The government sells treasury bills. Big firms sell commercial paper.",
          cue: "papers:4",
        },
        {
          say: "Such papers are safe, and quickly turned into cash. That is what the short market is for.",
          cue: "papers:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define money by what it does. Then give the four functions with one example each.",
          cue: "write:2",
        },
        {
          say: "Compare the two kinds of banks in a table, not in a long text.",
          cue: "write:3",
        },
        {
          say: "For the quantity theory, explain the letters, and double the money in a small example.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const speed = rand.of([4, 5, 6]);
    const trade = rand.of([200, 250, 400]);
    const price = rand.of([15, 20, 30]);
    const money = (price * trade) / speed;
    const more = rand.of([8, 10, 12]);
    const goods = rand.of([3, 5]);
    return [
      number(
        `In a small economy, each taka is used ${speed} times a year, and ${trade} goods are sold at ${price} Tk on average. How much money is there? Use the quantity theory.`,
        money,
        "Tk",
        `$MV = PT$, so $M = ${price} \\times ${trade} / ${speed} = ${tidy(money)}$ Tk.`,
        0.5,
      ),
      number(
        `The amount of money grows by ${more}%, and trade by ${goods}%. The speed of money stays the same. By about how many percent do prices rise?`,
        tidy(100 * ((1 + more / 100) / (1 + goods / 100) - 1)),
        "%",
        `Roughly $${more} - ${goods} = ${more - goods}\\%$. Exactly it is $1.${String(more).padStart(2, "0")}/1.${String(goods).padStart(2, "0")} - 1 = ${tidy(100 * ((1 + more / 100) / (1 + goods / 100) - 1))}\\%$. Both count here.`,
        6,
      ),
      sort(
        rand,
        "Which function of money is it?",
        {
          Exchange: ["You pay the bus driver"],
          Measure: ["You compare the prices of two phones"],
          Store: ["You save for a laptop"],
          "Later payment": ["You sign a loan for three years"],
        },
        "Ask what the money does at this moment: pay, measure, wait, or count a debt.",
      ),
      sort(
        rand,
        "Central bank or commercial bank?",
        {
          "Central bank": [
            "It issues banknotes",
            "It keeps the foreign reserves of the country",
            "It lends to a bank that no other bank helps",
          ],
          "Commercial bank": [
            "It opens a savings account for a student",
            "It gives a loan to a small factory",
          ],
        },
        "The central bank works with the state and the banks. A commercial bank works with people and firms.",
      ),
      sort(
        rand,
        "Money market or capital market?",
        {
          "Money market": [
            "A treasury bill for 91 days",
            "A loan between two banks for one night",
            "Commercial paper for six months",
          ],
          "Capital market": ["Shares of a company", "A bond for ten years"],
        },
        "The line is one year. Shares have no end at all.",
      ),
      choice(
        rand,
        "Why is a credit card not counted as money?",
        [
          "It is a loan that you still have to pay back with money",
          "It is made of plastic",
          "Not every shop accepts it",
          "It is issued by a bank and not by the state",
        ],
        "The card only puts off the payment. The money is the deposit with which you pay the bill later.",
      ),
      order(
        rand,
        "A saver puts money in a bank. Put what happens in order.",
        [
          "The bank takes the deposit",
          "It keeps a part as reserve",
          "It lends the rest to a factory",
          "The factory pays interest to the bank",
          "The bank pays a smaller interest to the saver",
        ],
        "What stays between the two interest rates pays for the work and the risk of the bank.",
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([2000, 3000, 6000]);
      const v = rand.of([4, 6]);
      const t = rand.of([500, 1000]);
      const p = (m * v) / t;
      return {
        ask: `Explain the quantity theory of money. Money is ${m} Tk, its speed ${v} and trade ${t} goods a year. Find the price level. What happens if the money doubles?`,
        guide: [
          [
            2,
            "$MV = PT$: money times its speed is the price level times trade. All four letters explained",
          ],
          [
            1,
            "When $V$ and $T$ stay the same, prices change in the same proportion as money",
          ],
          [1, `$P = ${m} \\times ${v} / ${t} = ${tidy(p)}$ Tk`],
          [
            1,
            `With ${2 * m} Tk, $P = ${tidy(2 * p)}$ Tk. There are no more goods, so only prices double`,
          ],
          [
            1,
            "Its limit: $V$ and $T$ are not always fixed. With idle factories, more money can also bring more goods",
          ],
        ],
      };
    },
    () => ({
      ask: "Distinguish between a central bank and a commercial bank.",
      guide: [
        [1, "Aim: a stable economy and stable prices, against profit"],
        [1, "Customers: the state and the banks, against people and firms"],
        [1, "Notes: only the central bank issues them"],
        [
          1,
          "Credit: the central bank controls it, commercial banks give the loans. One central bank, many commercial ones",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "fa7b55c3-c378-4e82-885c-2c86df349a20",
      "83cd939f-76bb-4c2f-86d5-f8e52e5020cc",
      "27b2e2d3-a4fe-4297-9f0c-abb5c8c4911a",
      "9b3a8355-f7e0-45ee-9f82-94513a7a9371",
      "bc788fc7-ff6d-4912-879a-047c253c9a32",
      "e3f55df6-3d68-447c-8930-c9407812b1cb",
    ],
  },
};
export default lesson;
