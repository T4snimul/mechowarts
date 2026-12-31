import { arrow, box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { page, paper, writing } from "./parts-hum1227-c";

const taka = (value: number) => value.toLocaleString("en-US");

const notice = page([
  {
    part: "office",
    name: "office, address",
    y: 18,
    lengths: [200, 150],
    from: 74,
  },
  { part: "number", name: "notice no., date", y: 62, lengths: [290] },
  {
    part: "invite",
    name: "invitation",
    y: 94,
    lengths: [290, 294, 180],
    tone: "action",
  },
  { part: "schedule", name: "schedule", y: 150, lengths: [], nameY: 186 },
  {
    part: "security",
    name: "security, price",
    y: 252,
    lengths: [290, 240],
  },
  { part: "dates", name: "last date, opening", y: 294, lengths: [290, 220] },
  { part: "right", name: "right to refuse", y: 336, lengths: [280] },
  {
    part: "sign",
    name: "signature, title",
    y: 370,
    lengths: [110, 130],
    from: 180,
  },
]);
/** The small table on the page of the notice. */
const table = path(
  "M48 152h294v72h-294zM48 176h294M48 200h294M92 152v72M220 152v72M276 152v72",
  { part: "schedule" },
);

const buys = [
  {
    office: "a district hospital",
    goods: "60 beds and 60 lamps",
    item: "beds",
  },
  {
    office: "a railway workshop",
    goods: "8 welding sets and 20 helmets",
    item: "welding sets",
  },
  {
    office: "a public college",
    goods: "150 chairs and 30 tables",
    item: "chairs",
  },
];

const lesson: Lesson = {
  id: "tender-quotation",
  course: "Hum 1227",
  title: "Tender notice, schedule and quotation",
  topics: ["Tender and Schedule", "Quotation"],
  asked:
    "In five of the ten finals we have: draft a tender notice, mostly for equipment, for 5 to 10 marks. Twice the paper also asked what a quotation is, once for 2 marks.",
  recap: "write",
  stages: {
    way: {
      label:
        "A buyer publishes a notice. Three sellers read it. Each sends a closed envelope with an offer back to the buyer. All are opened together.",
      draw: [
        box(10, 130, 170, 120, "buyer", { part: "buyer" }),
        box(250, 0, 180, 70, "notice", { part: "notice", tone: "action" }),
        path("M96 126V36H242m-14 -8l14 8l-14 8", { part: "notice" }),
        [0, 1, 2].map((i) =>
          box(520, 90 + i * 100, 150, 70, `seller ${i + 1}`, {
            part: "sellers",
          }),
        ),
        path("M438 36H596V82m-8 -14l8 14l8 -14", { part: "notice" }),
        [0, 1, 2].map((i) => [
          path(`M330 ${102 + i * 100}h80v46h-80zl40 26l40 -26`, {
            part: "offers",
            tone: "action",
          }),
          line(512, 125 + i * 100, 420, 125 + i * 100, { part: "offers" }),
          arrow(322, 125 + i * 100, 188, 160 + i * 30, { part: "offers" }),
        ]),
        text(196, 396, "sealed tenders", { part: "offers", small: true }),
      ],
    },
    notice: {
      label:
        "A tender notice on one page: office and address, notice number and date, the invitation, the schedule as a table, security and price of the papers, last date and opening, the right to refuse, signature and title.",
      draw: [notice, table],
    },
    schedule: {
      head: ["No.", "Item", "Qty", "Rate (Tk)"],
      rows: [
        ["1", "Oscilloscope, 100 MHz, 2 channels", "10", "?"],
        ["2", "Soldering station, 60 W", "25", "?"],
        ["3", "Bench supply, 30 V, 5 A", "15", "?"],
      ],
    },
    clock: {
      label:
        "A time line. First the notice, then the sale of the papers, then the last hour for offers at noon, and half an hour later the opening.",
      draw: [
        arrow(20, 200, 664, 200),
        (
          [
            [70, "notice", "2 March", "a"],
            [240, "papers sold", "to 24 March", "b"],
            [430, "last hour", "26th, 12:00", "c"],
            [595, "opening", "12:30", "d"],
          ] as const
        ).map(([x, name, when, part], i) => [
          dot(x, 200, { part, tone: i > 1 ? "action" : undefined }),
          line(x, 176, x, 224, { part }),
          text(x, i % 2 ? 254 : 142, name, { part }),
          text(x, i % 2 ? 288 : 108, when, { part, small: true }),
        ]),
        circle(430, 200, 16, [], { part: "c", tone: "action" }),
      ],
    },
    quote: {
      label:
        "A quotation: the firm on top, then the number and date, to whom, the table of items with rates and total, then the terms: delivery, payment, valid until, guarantee. At the end the signature.",
      draw: [
        paper(20, -6, 350, 420),
        writing(94, 18, [200, 150], { part: "head" }),
        writing(48, 60, [120], { part: "head" }),
        writing(48, 84, [150, 130, 110], { part: "head" }),
        path(
          "M48 138h294v96h-294zM48 162h294M48 186h294M48 210h294M190 138v96M250 138v96",
          { part: "table", tone: "action" },
        ),
        writing(48, 262, [260, 200, 230, 180], { part: "terms" }, 18),
        writing(200, 360, [110, 130], { part: "sign" }),
        text(400, 60, "firm, date, buyer", {
          part: "head",
          at: "start",
          small: true,
        }),
        text(400, 186, "rates, total", {
          part: "table",
          tone: "action",
          at: "start",
          small: true,
        }),
        text(400, 289, "terms, valid until", {
          part: "terms",
          at: "start",
          small: true,
        }),
        text(400, 367, "signature", { part: "sign", at: "start", small: true }),
      ],
    },
    apart: {
      head: ["", "Quotation", "Tender"],
      rows: [
        ["Asked of", "a few sellers", "everybody"],
        ["How", "by letter", "by public notice"],
        ["For", "small, simple", "large, long"],
        ["Judged by", "price", "price, quality"],
        ["Security", "seldom", "yes"],
      ],
    },
    write: {
      steps: [
        "Office, address, notice number, date",
        "Sealed tenders are invited from ... for ...",
        "Schedule: number, item with data, quantity",
        "Price of the papers, security, last hour, opening",
        "Right to refuse, signature, title",
      ],
    },
  },
  scenes: [
    {
      id: "way",
      title: "Why offers come in closed envelopes",
      lines: [
        {
          say: "A public office needs ten machines. If the officer just asked a friend, people would wonder who got rich.",
          cue: "way:buyer",
        },
        {
          say: "So the office publishes a tender notice. It invites every firm that can do the job.",
          cue: "way:buyer,notice,sellers",
        },
        {
          say: "Each firm writes its price and sends it in a sealed envelope. This written offer is the tender.",
          cue: "way:sellers,offers",
        },
        {
          say: "Nobody can see what the others ask. All envelopes are opened together, and the best offer that meets the conditions wins.",
          cue: "way:buyer,offers",
        },
      ],
    },
    {
      id: "notice",
      title: "The tender notice",
      lines: [
        {
          say: "The notice begins with the office and its address, a notice number, and the date.",
          cue: "notice:office,number",
        },
        {
          say: "Then the invitation: sealed tenders are invited, from whom, and for what.",
          cue: "notice:invite",
        },
        {
          say: "The schedule is the table of what is wanted. Each row has the item with its technical data, and the quantity.",
          cue: "schedule",
        },
        {
          say: "Write the data exactly. If the notice says only a good oscilloscope, the cheapest toy will win.",
          cue: "schedule:1",
        },
        {
          say: "In the tender papers this table has an empty column for the rate. The firm fills it in.",
          cue: "schedule:3",
        },
      ],
      stop: {
        question: "What is the schedule in a tender?",
        choices: [
          "The timetable of the office",
          "The list of firms that may take part",
          "The table of items with data and quantities",
          "The letter to the firm that has won",
        ],
        answer: 2,
        because:
          "The schedule says exactly what is wanted and how much. All firms price the same list, so their offers can be compared.",
      },
    },
    {
      id: "money",
      title: "Money and time",
      lines: [
        {
          say: "Each firm adds a tender security, also called earnest money. It is often a few percent of the value.",
          cue: "notice:security",
        },
        {
          say: "Losers get it back. A winner who walks away loses it. So only serious firms take part.",
          cue: "notice:security",
        },
        {
          say: "Give the price of the tender papers, where they are sold, and until when.",
          cue: "clock:a,b",
        },
        {
          say: "Then the last day and hour for the envelopes, and when they are opened. Both are usually on the same day, before the eyes of the firms.",
          cue: "clock:c,d",
        },
        {
          say: "The office keeps the right to refuse any or all tenders. Then the officer signs, with title.",
          cue: "notice:right,sign",
        },
      ],
    },
    {
      id: "quote",
      title: "The quotation",
      lines: [
        {
          say: "For a small purchase a letter is enough. You ask three or four shops for their best rates.",
          cue: "apart:2",
        },
        {
          say: "Their answer is the quotation: the offer of a seller to supply certain goods at a fixed price, on certain terms.",
          cue: "quote:head,table",
        },
        {
          say: "The terms say when they deliver, how you pay, how long the price is valid, and what guarantee you get.",
          cue: "quote:terms",
        },
        {
          say: "A tender is open to all, and for large work. It is judged by price and quality.",
          cue: "apart:4",
        },
      ],
      stop: {
        question:
          "A department needs two office chairs this week. What should it use?",
        choices: [
          "A tender notice in two newspapers",
          "A request for quotations to a few shops",
          "The minutes of a meeting",
          "A tender with ten percent security",
        ],
        answer: 1,
        because:
          "Two chairs are a small, simple purchase. Printing a notice would cost more than the chairs, and take weeks.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the head: office, address, notice number and date.",
          cue: "write:1",
        },
        {
          say: "Write the invitation in one long sentence, and then draw the schedule with at least three rows.",
          cue: "write:3",
        },
        {
          say: "Give all dates with the hour, and the security in taka. Close with the right to refuse, signature and title.",
          cue: "write:5",
        },
        {
          say: "For a quotation, define it first. Then compare it with a tender in a small table.",
          cue: "apart",
        },
      ],
    },
  ],
  practice: (rand) => {
    const { office, goods, item } = rand.of(buys);
    const value = rand.of([400_000, 650_000, 900_000, 1_200_000]);
    const percent = rand.of([2, 2.5, 3]);
    const count = rand.of([12, 15, 20, 40]);
    const rate = rand.of([1500, 1800, 2400]);
    const off = rand.of([5, 10]);
    const net = (count * rate * (100 - off)) / 100;
    const kilo = value / 1000;
    const [missing, effect] = rand.of([
      [
        "the last hour for the envelopes",
        "No firm knows until when it can hand in its offer",
      ],
      [
        "the technical data of the goods",
        "The firms price quite different things, so the offers can't be compared",
      ],
      [
        "the tender security",
        "A firm can win and then walk away without losing anything",
      ],
    ] as const);
    return [
      number(
        `Goods worth about Tk ${taka(value)} are to be bought. The tender security is ${percent}% of that. How many taka must each firm deposit?`,
        (value * percent) / 100,
        "Tk",
        `$${kilo}\\,000 \\times ${percent}/100$ is Tk ${taka((value * percent) / 100)}. In the notice, give the sum in taka, not only the percentage.`,
        0.5,
      ),
      number(
        `A shop quotes ${count} multimeters at Tk ${taka(rate)} each, with ${off}% off the total. What does the buyer pay?`,
        net,
        "Tk",
        `$${count} \\times ${rate} = ${count * rate}$. After ${off}% off, Tk ${taka(net)} is left.`,
        0.5,
      ),
      order(
        rand,
        "Put the steps of a tender in order.",
        [
          "The office publishes the notice",
          "Firms buy the tender papers",
          "Firms fill in their rates and seal the envelope",
          "All envelopes are opened together",
          "The offers are compared",
          "The winner gets the order",
        ],
        "A firm can price only what it has read in the papers. The envelopes stay closed until the hour of opening, so that nobody knows the price of another.",
      ),
      sort(
        rand,
        "Quotation or tender?",
        {
          Quotation: [
            "Four shops get a letter that asks for their rates",
            "Three printers are bought this week",
          ],
          Tender: [
            "A notice in the newspaper invites all firms",
            "A new hall is to be built in two years",
            "Each firm deposits earnest money",
          ],
        },
        "Few sellers and a small purchase: quotation. A public invitation, large work and a security: tender.",
      ),
      choice(
        rand,
        `Which sentence should open the tender notice of ${office}?`,
        [
          `Sealed tenders are invited from experienced suppliers for ${goods}.`,
          `We would be very happy if somebody could sell us some ${item}.`,
          `Dear Sir, please tell us the price of your best ${item}.`,
          `All firms are hereby ordered to deliver ${goods} at once.`,
        ],
        "It says what is wanted, from whom, and in which form. A notice is neither a private letter nor an order.",
      ),
      choice(
        rand,
        `A tender notice leaves out ${missing}. What goes wrong?`,
        [
          effect,
          ...[
            "No firm knows until when it can hand in its offer",
            "The firms price quite different things, so the offers can't be compared",
            "A firm can win and then walk away without losing anything",
          ].filter((one) => one !== effect),
        ],
        "Every line of the notice prevents one trouble. That is the easiest way to remember them all.",
      ),
      choice(
        rand,
        "Which line belongs in the terms of a quotation?",
        [
          "These prices are valid until 30 September.",
          "All tenders will be opened at 3 p.m.",
          "The office may refuse any or all offers.",
          "The earnest money of losers will be paid back.",
        ],
        "The seller tells how long the price holds. The other lines are written by a buyer in a tender notice.",
      ),
    ];
  },
  written: [
    (rand) => {
      const { office, goods } = rand.of(buys);
      return {
        ask: `You are the purchase officer of ${office}. Draft a tender notice for ${goods}.`,
        guide: [
          [1, "Head: name and address of the office, notice number, date"],
          [
            1,
            `Invitation: sealed tenders are invited from experienced suppliers for ${goods}`,
          ],
          [
            2,
            "Schedule as a table: serial number, item with technical data, quantity",
          ],
          [
            1,
            "Where the tender papers can be had, until when, and their price",
          ],
          [1, "Tender security (earnest money) in taka"],
          [1, "Last day and hour for the offers, and the hour of opening"],
          [
            1,
            "The right to accept or refuse any or all tenders. Signature, name, title",
          ],
        ],
        figure: {
          label: "The layout of a tender notice",
          draw: [notice, table],
        },
      };
    },
    () => ({
      ask: "What is a quotation? How does it differ from a tender?",
      guide: [
        [
          1,
          "Quotation: the written offer of a seller to supply certain goods or services at a fixed price, on stated terms (delivery, payment, valid until)",
        ],
        [
          1,
          "It is asked of a few chosen sellers by letter. A tender is invited from all by a public notice",
        ],
        [
          1,
          "It fits small and simple purchases. A tender is for large or long work, with a schedule and a security",
        ],
        [
          1,
          "It is judged mainly by its price. A tender is judged by price and quality, and opened at a fixed hour",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "527cc14f-1ac4-4385-87b0-e6b76eaa9151",
      "18ac4478-4e56-45a4-9570-1560a68cc73b",
      "b58fe175-ee23-4157-86c8-566d8919e464",
      "a9dbdfa2-44d8-4331-bd39-f7932bb9cf1a",
      "df1e480e-f8ad-43f8-b92a-1b5514a833a2",
      "de633acf-bf1e-4b48-b4d9-4d93547ace16",
    ],
  },
};
export default lesson;
