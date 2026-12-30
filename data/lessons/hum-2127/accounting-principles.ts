import {
  arrow,
  box,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { money } from "./parts-economics";

/** What happens in the shop goes into a book, and from there to the readers. */
const job: Draw = [
  text(20, 90, "She buys", { part: "identify", at: "start" }),
  text(20, 160, "She sells", { part: "identify", at: "start" }),
  text(20, 230, "She pays", { part: "identify", at: "start" }),
  arrow(160, 90, 240, 130, { part: "identify" }),
  arrow(160, 160, 240, 160, { part: "identify" }),
  arrow(160, 230, 240, 190, { part: "identify" }),
  // An open book with some lines in it.
  path(
    "M340 100C315 84 285 84 260 92V238C285 230 315 230 340 246C365 230 395 230 420 238V92C395 84 365 84 340 100V246",
    { part: "record" },
  ),
  path(
    "M280 128q22 -4 42 4M280 160q22 -4 42 4M280 192q22 -4 42 4M358 132q20 -8 42 -4M358 164q20 -8 42 -4M358 196q20 -8 42 -4",
    { part: "record", tone: "action" },
  ),
  arrow(438, 130, 506, 96, { part: "tell" }),
  arrow(438, 160, 506, 160, { part: "tell" }),
  arrow(438, 190, 506, 224, { part: "tell" }),
  text(522, 90, "Nila", { part: "tell", at: "start" }),
  text(522, 160, "the bank", { part: "tell", at: "start" }),
  text(522, 230, "tax office", { part: "tell", at: "start" }),
  text(84, 330, "identify", { part: "identify", tone: "action" }),
  text(340, 330, "measure, record", { part: "record", tone: "action" }),
  text(582, 330, "communicate", { part: "tell", tone: "action" }),
];

/** The reports stand in the shop. Some readers are inside, some outside. */
const users: Draw = [
  path("M190 40H490V330H190z", { part: "inside" }),
  text(340, 366, "the shop", { part: "inside" }),
  text(340, 84, "managers", { part: "inside", tone: "action" }),
  text(340, 284, "staff", { part: "inside", tone: "action" }),
  box(270, 144, 140, 80, "Reports"),
  arrow(340, 141, 340, 108, { part: "inside" }),
  arrow(340, 227, 340, 260, { part: "inside" }),
  arrow(267, 165, 150, 112, { part: "bank" }),
  text(84, 100, "bank", { part: "bank", tone: "action" }),
  arrow(267, 205, 150, 258, { part: "supplier" }),
  text(84, 280, "supplier", { part: "supplier", tone: "action" }),
  arrow(413, 165, 526, 112, { part: "investor" }),
  text(594, 100, "investor", { part: "investor", tone: "action" }),
  arrow(413, 205, 526, 258, { part: "tax" }),
  text(594, 280, "tax office", { part: "tax", tone: "action" }),
];

/** One purse at home, one cash box in the shop, and a wall between them. */
const wall: Draw = [
  box(20, 90, 230, 150, ["Nila at home", "house rent"], { part: "home" }),
  box(430, 90, 230, 150, ["Nila's shop", "shop rent"], {
    part: "shop",
    tone: "action",
  }),
  path("M340 20V310", { dashed: true, part: "home shop" }),
  text(135, 290, "not in the books", { part: "home" }),
  text(545, 290, "in the books", { part: "shop", tone: "action" }),
];

/** A sale that is delivered in December and paid in January. */
const when: Draw = [
  arrow(20, 200, 662, 200),
  line(400, 60, 400, 340, { dashed: true }),
  text(210, 40, "December", { part: "december" }),
  text(540, 40, "January", { part: "january" }),
  dot(90, 200, { part: "cost" }),
  arrow(90, 268, 90, 212, { part: "cost" }),
  text(90, 294, "kits bought", { part: "cost" }),
  dot(300, 200, { part: "goods", tone: "action" }),
  arrow(300, 132, 300, 188, { part: "goods", tone: "action" }),
  text(300, 106, "delivery", { part: "goods", tone: "action" }),
  dot(540, 200, { part: "money" }),
  arrow(540, 268, 540, 212, { part: "money" }),
  text(540, 294, "money comes", { part: "money" }),
];

const lesson: Lesson = {
  id: "accounting-principles",
  course: "Hum 2127",
  title: "Ideas and rules of accounting",
  topics: ["Basic concepts and principles of accounting"],
  asked:
    "In eight of the ten finals we have, for 3 to 5 marks, and twice in a class test: what accounting is, who uses it, and its assumptions or principles.",
  recap: "write",
  stages: {
    job: {
      label:
        "What Nila buys, sells and pays is identified, then measured and recorded in a book. From the book it is communicated to Nila, the bank and the tax office.",
      draw: job,
    },
    users: {
      label:
        "The reports stand inside the shop. Managers and staff read them there. The bank, the supplier, the investor and the tax office read them from outside.",
      draw: users,
    },
    aims: {
      points: [
        "Keep a full record in money",
        "Find the profit or loss of a period",
        "Show what the business has and owes",
        "Help people to decide",
        "Meet the law and the tax office",
      ],
    },
    gaap: {
      head: ["GAAP", "What it holds"],
      rows: [
        ["4 assumptions", "what everybody takes for granted"],
        ["4 principles", "how to write things down"],
        ["4 constraints", "how far to go with it"],
      ],
    },
    wall: {
      label:
        "Nila at home and Nila's shop, with a wall between them. Her house rent is not in the books. The rent of the shop is.",
      draw: wall,
    },
    assume: {
      head: ["Assumption", "Meaning"],
      rows: [
        ["Economic entity", "the business is apart from its owner"],
        ["Going concern", "it will go on, with no end in sight"],
        ["Periodicity", "its life is cut into equal periods"],
        ["Monetary unit", "only what money can measure"],
      ],
    },
    when: {
      label:
        "A line of time. Kits are bought and handed over in December. The money for them comes in January.",
      draw: when,
    },
    principles: {
      head: ["Principle", "Meaning"],
      rows: [
        ["Historical cost", "write the price that was paid"],
        ["Revenue recognition", "a sale counts when it is delivered"],
        ["Matching", "costs go beside the revenue they earned"],
        ["Full disclosure", "tell all that could change a decision"],
      ],
    },
    limits: {
      head: ["Constraint", "Meaning"],
      rows: [
        ["Cost and benefit", "a report must be worth its cost"],
        ["Industry practice", "a bank may do it in its own way"],
        ["Materiality", "very small things may be made simple"],
        ["Conservatism", "in doubt, take the lower profit"],
      ],
    },
    write: {
      steps: [
        "Define: identify, measure, record, communicate",
        "Users: internal and external, and what each asks",
        "Assumptions: entity, going concern, periodicity, money",
        "Principles: cost, revenue, matching, disclosure",
        "A small example for each",
      ],
    },
  },
  scenes: [
    {
      id: "job",
      title: "A memory for the shop",
      lines: [
        {
          say: "Nila opens a small shop for robot kits. She buys, sells, pays and borrows. After a year, did she earn anything?",
          cue: "job",
        },
        {
          say: "Nobody can keep all that in mind. So first, she picks out the events that matter for money. We call that identifying.",
          cue: "job:identify",
        },
        {
          say: "Then she measures each one in taka and records it in a book, day by day.",
          cue: "job:record",
        },
        {
          say: "From the book she makes reports for those who need them. She communicates. These four steps together are accounting.",
          cue: "job:tell",
        },
        {
          say: "What is it for? To know the profit, to know what the shop has and owes, to decide well, and to satisfy the tax office.",
          cue: "aims",
        },
      ],
    },
    {
      id: "users",
      title: "Who reads the reports",
      lines: [
        {
          say: "Some users are inside the business: managers and staff. They ask which kit sells best, or if there is money for a new machine.",
          cue: "users:inside",
        },
        {
          say: "These are internal users. Managerial accounting works for them.",
          cue: "users:inside",
        },
        {
          say: "The others stand outside. A bank asks if its loan will come back. An investor asks how much profit there is.",
          cue: "users:bank,investor",
        },
        {
          say: "A supplier asks if he will be paid in time, and the tax office asks if the tax is right. Financial accounting serves these external users.",
          cue: "users:supplier,tax",
        },
      ],
      stop: {
        question: "Which of these is an internal user?",
        choices: [
          "The bank that gave a loan",
          "The manager who plans next month",
          "The supplier who sells on credit",
          "The tax office",
        ],
        answer: 1,
        because:
          "Internal users run the business and work in it. All the others see it from outside, through its financial statements.",
      },
    },
    {
      id: "assume",
      title: "Four assumptions",
      lines: [
        {
          say: "Strangers can only trust the reports if all businesses follow the same rules. They are called generally accepted accounting principles.",
          text: "Strangers can only trust the reports if all businesses follow the same rules. They are called generally accepted accounting principles, or GAAP.",
          cue: "gaap",
        },
        {
          say: "They start with four assumptions. Economic entity: Nila and her shop are two. Her house rent never goes into the books of the shop.",
          cue: "wall:home,shop",
        },
        {
          say: "Going concern: the shop will go on. So nobody writes its furniture at the price of a hurried sale.",
          cue: "assume:2",
        },
        {
          say: "Periodicity: its long life is cut into equal periods, mostly years, with a report for each.",
          cue: "assume:3",
        },
        {
          say: "Monetary unit: only what money can measure goes into the books. A clever team is worth a lot, but you won't find it there.",
          cue: "assume:4",
        },
      ],
    },
    {
      id: "principles",
      title: "Four principles",
      lines: [
        {
          say: "Historical cost: write a thing at the price that was paid, even if it would cost more today.",
          cue: "principles:1",
        },
        {
          say: "Revenue recognition: a sale counts when the kits are handed over. The money may come in January, but the sale belongs to December.",
          cue: "when:goods,december",
        },
        {
          say: "Matching: what these kits cost belongs to December too. Cost and revenue side by side give a true profit.",
          cue: "when:cost,goods,december",
        },
        {
          say: "Full disclosure: tell the readers all that could change their decision, such as a big case in court.",
          cue: "principles:4",
        },
        {
          say: "And four constraints keep it sensible. For example, a cheap stapler is simply an expense, though it lasts for years. That's materiality.",
          cue: "limits",
        },
      ],
      stop: {
        question:
          "Nila delivers kits in December. She is paid in January. When does the revenue count?",
        choices: [
          "In January, when the cash comes",
          "In December, when she delivers",
          "Half in each month",
          "When she has bought new kits",
        ],
        answer: 1,
        because:
          "She has earned it by delivering. Until the money comes, the customer owes it to her. Cash and revenue are two different things.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the definition, use the four words: identify, measure, record, communicate.",
          cue: "write:1",
        },
        {
          say: "For the users, make two groups, and write for each one what they want to know.",
          cue: "write:2",
        },
        {
          say: "Assumptions and principles are not the same list. Read which one the question wants.",
          cue: "write:4",
        },
        {
          say: "Give one line of meaning and one small example for each. The example shows that you understood it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const premium = rand.of([12000, 18000, 24000, 36000]);
    const [month, left] = rand.of([
      ["1 October", 3],
      ["1 September", 4],
      ["1 July", 6],
      ["1 April", 9],
    ] as [string, number][]);
    const kits = rand.of([20, 30, 40]);
    const cost = rand.of([600, 700, 800]);
    const price = cost + rand.of([250, 300, 400]);
    const rents = rand.of([
      [15000, 9000],
      [18000, 12000],
      [20000, 14000],
    ]);
    const [paid, now] = rand.of([
      [50000, 65000],
      [80000, 95000],
      [120000, 150000],
    ]);
    return [
      number(
        `On ${month} a shop pays ${money(premium)} Tk of insurance for the next twelve months. Its year ends on 31 December. How much of it is an expense of this year?`,
        (premium * left) / 12,
        "Tk",
        `Only ${left} of the twelve months lie in this year: $${left}/12$ of ${money(premium)} Tk is ${money((premium * left) / 12)} Tk. The rest belongs to the next year. That is the matching principle.`,
        0.5,
      ),
      number(
        `In November a shop buys ${kits} kits for ${cost} Tk each. In December it hands all of them over for ${money(price)} Tk each. The customer pays in January. How much profit do these kits bring in December?`,
        kits * (price - cost),
        "Tk",
        `Revenue counts at the delivery, and its cost is put beside it: $${kits} \\times (${price} - ${cost}) = ${kits * (price - cost)}$ Tk. January has only the cash.`,
        0.5,
      ),
      choice(
        rand,
        `The owner pays from the shop's money: ${money(rents[0])} Tk of rent for the shop and ${money(rents[1])} Tk of rent for his flat. How much rent is an expense of the shop?`,
        [
          `${money(rents[0])} Tk`,
          `${money(rents[0] + rents[1])} Tk`,
          `${money(rents[0] - rents[1])} Tk`,
          `${money(rents[1])} Tk`,
        ],
        "The business is an economic entity apart from its owner. The rent of the flat is money that the owner takes out: drawings.",
      ),
      choice(
        rand,
        `A machine was bought for ${money(paid)} Tk. A new one of the same kind costs ${money(now)} Tk today. At which price does it stand in the books, before depreciation?`,
        [
          `${money(paid)} Tk, by historical cost`,
          `${money(now)} Tk, by full disclosure`,
          `${money((paid + now) / 2)} Tk, by conservatism`,
          `${money(now)} Tk, by going concern`,
        ],
        "The price that was paid is a fact with a bill behind it. Today's price is a guess, and it changes all the time.",
      ),
      sort(
        rand,
        "Assumption or principle?",
        {
          Assumption: ["Economic entity", "Going concern", "Periodicity"],
          Principle: ["Matching", "Full disclosure", "Historical cost"],
        },
        "Assumptions are taken for granted before you start. Principles say how to write things down.",
      ),
      sort(
        rand,
        "Who is inside the business, and who is outside?",
        {
          Internal: ["Production manager", "Sales staff"],
          External: ["Bank", "Tax office", "Supplier"],
        },
        "Internal users use the numbers to run the business. External users decide if they lend, sell or invest.",
      ),
      order(
        rand,
        "Accounting is a chain of four activities. Put them in order.",
        [
          "Identify the events that matter for money",
          "Measure them in taka",
          "Record them by date",
          "Communicate them in reports",
        ],
        "These four words are the definition of accounting. Learn them in this order.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain what accounting does. Name its two groups of users, and say what they want to know from it.",
      guide: [
        [
          1,
          "It identifies, measures and records the economic events of an organization, and communicates them to those who are interested",
        ],
        [
          1,
          "Internal users: managers plan and control, staff look at pay and jobs",
        ],
        [
          1,
          "External users who bring money or goods: investors ask about profit, banks and suppliers ask if they will be paid",
        ],
        [
          1,
          "Other external users: the tax office checks the tax, customers ask if the business will last",
        ],
      ],
    }),
    () => ({
      ask: "What do accountants take for granted before they write anything down? Begin with a definition of accounting, and give an example for each assumption.",
      guide: [
        [
          1,
          "Identifying, measuring, recording and communicating economic events to interested users",
        ],
        [
          1,
          "Economic entity: the business is apart from its owner. Example: the owner's house rent is no expense of the shop",
        ],
        [
          1,
          "Going concern: it goes on without an end in sight. Example: a machine is written off over its whole life, not at once",
        ],
        [
          1,
          "Periodicity: its life is cut into equal periods. Example: an income statement for every year",
        ],
        [
          1,
          "Monetary unit: only what money can measure is recorded. Example: a salary is written, the skill of the worker is not",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "5f171066-ae3e-4db4-b597-07b184ccda8d",
      "d6bbabf5-a18f-48b2-aab0-66ebf369f9fe",
    ],
    final: [
      "19a376d9-178e-4130-82f4-ed05fca6aa6c",
      "56097af3-f3bb-4070-9bdb-6a8225d4a22c",
      "d6bbabf5-a18f-48b2-aab0-66ebf369f9fe",
      "28c3acb5-0c8c-431b-a3e5-c1305fc533ad",
      "8357ace4-1fcf-4b2c-9cfd-9c360e61f442",
      "ef9f24e7-8cd4-4240-a2ed-c5f77abdf24a",
    ],
  },
};
export default lesson;
