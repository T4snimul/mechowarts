import { arrow, box, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-hum1127-b";

const shirt = (x: number, y: number, part: string) =>
  path(
    `M${x - 16} ${y - 40}Q${x} ${y - 26} ${x + 16} ${y - 40}L${x + 52} ${y - 18}L${x + 38} ${y + 6}L${x + 28} ${y}V${y + 46}H${x - 28}V${y}L${x - 38} ${y + 6}L${x - 52} ${y - 18}z`,
    { part, tone: "action" },
  );
const route: Draw = [
  // A cotton plant.
  path("M80 160V96M80 130q-24 -4 -30 -26M80 118q24 -4 30 -26", {
    part: "cotton",
  }),
  circle(80, 82, 14, [], { part: "cotton" }),
  circle(46, 92, 12, [], { part: "cotton" }),
  circle(114, 82, 12, [], { part: "cotton" }),
  text(80, 190, "cotton", { part: "cotton" }),
  text(80, 224, "from Texas", {
    part: "cotton",
    small: true,
    at: "middle",
  }),
  // A roll of cloth.
  path(
    "M250 330a16 30 0 1 0 32 0a16 30 0 1 0 -32 0M266 300H346a16 30 0 0 1 0 60H266M262 330a4 8 0 1 0 8 0a4 8 0 1 0 -8 0",
    { part: "cloth" },
  ),
  text(306, 392, "cloth in China", { part: "cloth", small: true }),
  shirt(400, 120, "sew"),
  text(400, 190, "sewn", { part: "sew" }),
  text(400, 224, "in Gazipur", { part: "sew", small: true }),
  path("M540 300h110l-10 -34h-90zM552 300v60h86v-60M580 360v-34h28v34", {
    part: "shop",
  }),
  text(590, 392, "sold in Berlin", { part: "shop", small: true }),
  arrow(130, 244, 236, 306, { part: "cloth", tone: "action" }),
  arrow(330, 290, 366, 246, { part: "sew", tone: "action" }),
  arrow(456, 240, 536, 290, { part: "shop", tone: "action" }),
];

const system: Draw = [
  circle(230, 205, 198, [], { part: "outer" }),
  circle(230, 205, 142, [], { part: "semi" }),
  circle(230, 205, 56, "core", { part: "core", tone: "action" }),
  text(230, 112, "semi-periphery", { part: "semi", small: true }),
  text(230, 38, "periphery", { part: "outer" }),
  arrow(288, 226, 400, 266, { part: "core out", tone: "action" }),
  arrow(388, 302, 280, 254, { part: "outer in" }),
  text(446, 140, "out: machines,", {
    part: "core out",
    tone: "action",
    at: "start",
    small: true,
  }),
  text(446, 172, "brands, loans", {
    part: "core out",
    tone: "action",
    at: "start",
    small: true,
  }),
  text(446, 260, "in: raw goods,", {
    part: "outer in",
    at: "start",
    small: true,
  }),
  text(446, 292, "cheap labour", {
    part: "outer in",
    at: "start",
    small: true,
  }),
];

const steps: Draw = [
  box(20, 280, 640, 80, "dignity: every human being, 1948", {
    part: "base",
  }),
  box(20, 190, 184, 90, ["freedom:", "speech, vote"], { part: "g1" }),
  box(212, 140, 226, 140, ["equality:", "school, health,", "fair work"], {
    part: "g2",
    tone: "action",
  }),
  box(446, 90, 214, 190, ["solidarity:", "peace, clean", "environment"], {
    part: "g3",
  }),
  text(112, 162, "1st", { part: "g1" }),
  text(325, 112, "2nd", { part: "g2", tone: "action" }),
  text(553, 62, "3rd", { part: "g3" }),
];

const lesson: Lesson = {
  id: "globalization-rights",
  course: "Hum 1127",
  title: "Globalization and human rights",
  topics: ["Globalization and Human Rights"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: what globalization is, its good and bad sides, and what human rights are.",
  recap: "write",
  stages: {
    route: {
      label:
        "The way of a shirt around the world: cotton from a farm in Texas, cloth from China, sewn in Gazipur, sold in Berlin.",
      draw: route,
    },
    kinds: {
      head: ["Globalization", "Example"],
      rows: [
        ["Economic", "trade, factories, workers abroad"],
        ["Political", "UN, WTO, climate treaties"],
        ["Cultural", "football, films, food"],
        ["Technical", "internet, container ships"],
      ],
    },
    system: {
      label:
        "Three rings after Wallerstein: the core in the middle, then the semi-periphery, and the periphery outside. Machines, brands and loans go out from the core. Raw goods and cheap labour go in.",
      draw: system,
    },
    sides: {
      head: ["Gain", "Danger"],
      rows: [
        ["jobs, also for women", "low pay, unsafe factories"],
        ["cheap goods, new ideas", "small makers give up"],
        ["money sent home", "workers cheated abroad"],
        ["the world watches", "one culture covers others"],
      ],
    },
    steps: {
      label:
        "Human rights as a building. The base is the dignity of every human being, 1948. On it stand three blocks. First: freedom, speech and vote. Second: equality, school, health and fair work. Third: solidarity, peace and a clean environment.",
      draw: steps,
    },
    marks: {
      points: [
        "Universal: for everybody, everywhere",
        "Inalienable: nobody can take or sell them",
        "Indivisible: one cannot be traded for another",
        "The state must respect and protect them",
      ],
    },
    duty: {
      head: ["Who", "What they must do"],
      rows: [
        ["State", "laws, inspectors, courts"],
        ["Firm", "safe work, fair pay, no child labour"],
        ["Buyer abroad", "check the makers, pay enough"],
        ["Engineer", "build safely, speak about danger"],
      ],
    },
    write: {
      steps: [
        "Globalization: growing links of goods, money, people and ideas",
        "Kinds: economic, political, cultural, technical",
        "Two sides. Wallerstein, 1974: core and periphery",
        "Human rights: universal declaration, 10 December 1948, 30 articles",
        "Join both with one case, such as the garment industry",
      ],
    },
  },
  scenes: [
    {
      id: "route",
      title: "The journey of a shirt",
      lines: [
        {
          say: "Read the label in your shirt. Its cotton may come from Texas, and its cloth from China.",
          cue: "route:cotton,cloth",
        },
        {
          say: "It was sewn in Gazipur, and it is sold in Berlin. Thousands of people who never meet work on it.",
          cue: "route:sew,shop",
        },
        {
          say: "Globalization means this: links of goods, money, people and ideas grow across all borders.",
          cue: "route",
        },
        {
          say: "It is economic, but also political, cultural and technical. Without containers and the internet, it would be slow.",
          cue: "kinds:4",
        },
      ],
      stop: {
        question: "Which is an example of cultural globalization?",
        choices: [
          "A bank in Dhaka borrows from a bank in London",
          "Two countries sign a treaty on rivers",
          "Teenagers in Khulna and in Seoul sing the same songs",
          "A ship carries four thousand containers",
        ],
        answer: 2,
        because:
          "Songs, tastes and ideas cross the border here. The others are economic, political and technical links.",
      },
    },
    {
      id: "sides",
      title: "Who gains?",
      lines: [
        {
          say: "Immanuel Wallerstein saw the world as one system. In the core sit the firms with brands, machines and capital.",
          text: "Immanuel Wallerstein saw the world as one system (1974). In the core sit the firms with brands, machines and capital.",
          cue: "system:core",
        },
        {
          say: "The periphery gives raw goods and cheap labour, and keeps only a small part of the value.",
          cue: "system:outer,in",
        },
        {
          say: "But countries can move. Some that were poor sixty years ago now sell their own cars and phones.",
          cue: "system:semi",
        },
        {
          say: "So weigh both sides: jobs and ideas on the one hand, low pay and unsafe work on the other.",
          cue: "sides:4",
        },
        {
          say: "Culture is mixed too. A foreign food chain sells rice dishes here. Roland Robertson called this glocalization.",
          cue: "kinds:3",
        },
      ],
      stop: {
        question:
          "Suppose a shirt sells for 2000 taka in Berlin, and the sewing woman gets 40 of them. How would Wallerstein explain this?",
        say: "Suppose a shirt sells for two thousand taka in Berlin, and the sewing woman gets forty of them. How would Wallerstein explain this?",
        choices: [
          "The core keeps most of the value, and the periphery gives cheap labour",
          "Sewing takes no skill, so it has no value",
          "The shop in Berlin makes no profit from the shirt",
          "Prices are always the same in every country",
        ],
        answer: 0,
        because:
          "Brand, design and shops sit in the core and take the largest part. Here the work in the periphery gets $40/2000 = 2\\%$.",
      },
    },
    {
      id: "rights",
      title: "Rights of every human being",
      lines: [
        {
          say: "After the Second World War, the United Nations wrote down what no state may do to a person, and what each person may claim.",
          cue: "steps:base",
        },
        {
          say: "The Universal Declaration of Human Rights is from the tenth of December, nineteen forty-eight. It has thirty articles.",
          text: "The Universal Declaration of Human Rights is from 10 December 1948. It has 30 articles.",
          cue: "steps:base",
        },
        {
          say: "Karel Vasak sorted rights into three generations. The first is freedom: to speak, to believe and to vote.",
          cue: "steps:g1,base",
        },
        {
          say: "The second is equality: school, health and fair work. The third belongs to all together: peace and a clean environment.",
          cue: "steps:g2,g3,base",
        },
        {
          say: "Such rights are universal, nobody can take them away, and one cannot be traded for another.",
          cue: "marks:3",
        },
      ],
      stop: {
        question:
          "A minister says: first we give people jobs, and later we may let them speak freely. Which feature of human rights does he forget?",
        choices: [
          "They are universal",
          "They are written down",
          "They are paid by the state",
          "They are indivisible",
        ],
        answer: 3,
        because:
          "Indivisible means that one right is not a price for another. People need work and a free voice.",
      },
    },
    {
      id: "duty",
      title: "Where both meet",
      lines: [
        {
          say: "When Rana Plaza fell in twenty thirteen, buyers from many countries had to answer for work that was done far away.",
          text: "When Rana Plaza fell in 2013, buyers from many countries had to answer for work that was done far away.",
          cue: "duty:3",
        },
        {
          say: "Many brands then signed an accord on safety, with independent inspectors. Global trade also brought global eyes.",
          cue: "duty:3",
        },
        {
          say: "The state, the firm, the buyer and the engineer each have a duty. Nobody can point only at the others.",
          cue: "duty:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define globalization, name its kinds, and weigh two gains against two dangers.",
          cue: "write:3",
        },
        {
          say: "For human rights, give the declaration with its date, the three generations and the features.",
          cue: "write:4",
        },
        {
          say: "Then join the two with a case, such as garments or workers abroad.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const price = rand.of([1500, 2000, 2400, 3000]);
    const wage = rand.of([30, 45, 60]);
    const sent = rand.of([300, 400, 500]);
    const rate = rand.of([110, 120]);
    const fee = rand.of([2, 3, 5]);
    return [
      number(
        `A jacket sells abroad for Tk ${price}. The workers who sewed it get Tk ${wage} for it. What percent of the price is that? One decimal.`,
        tidy((100 * wage) / price),
        "%",
        `$${wage}/${price} \\times 100 = ${tidy((100 * wage) / price)}\\%$. The rest goes to cloth, transport, shops, brand and taxes.`,
        3,
      ),
      number(
        `A worker abroad sends ${sent} dollars home. The fee is ${fee}% and one dollar gives Tk ${rate}. How many taka reach the family?`,
        tidy(sent * (1 - fee / 100) * rate),
        "Tk",
        `After the fee, $${sent} \\times ${tidy(1 - fee / 100, 2)} = ${tidy(sent * (1 - fee / 100), 2)}$ dollars are left. Times ${rate}: Tk ${tidy(sent * (1 - fee / 100) * rate)}.`,
        1,
      ),
      sort(
        rand,
        "Which generation of human rights?",
        {
          First: ["Freedom of speech", "A fair trial"],
          Second: ["Free primary school", "Fair wages"],
          Third: ["A clean environment", "Peace"],
        },
        "First: freedom of the person. Second: equal chances in life. Third: rights that peoples share.",
      ),
      sort(
        rand,
        "Which kind of globalization?",
        {
          Economic: ["A garment order from Spain", "Workers go to Malaysia"],
          Political: ["Many states sign a climate treaty"],
          Cultural: [
            "A Korean series is a hit in Bogura",
            "Yoga classes in Dhaka",
          ],
        },
        "Goods, money and labour are economic, treaties political, and tastes and ideas cultural.",
      ),
      order(
        rand,
        "Follow the shirt from its raw material to the buyer.",
        [
          "Cotton is picked",
          "Yarn is spun",
          "Cloth is woven and dyed",
          "The shirt is sewn",
          "It crosses the sea in a container",
          "A shop sells it",
        ],
        "Each step may be in another country, and each one adds value and cost.",
      ),
      choice(
        rand,
        "What does it mean that human rights are universal?",
        [
          "They hold for every human being, everywhere",
          "They hold for all citizens who pay their taxes",
          "They hold wherever a government has agreed to them",
          "They hold for everybody who lives in a democracy",
        ],
        "One has them as a human being. A government can break them, but it does not give them.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is globalization? Discuss its effects on the garment workers of Bangladesh, with two gains and two dangers.",
      guide: [
        [
          1,
          "Growing links of goods, money, people and ideas across borders, with its kinds",
        ],
        [
          2,
          "Gains: paid work for millions, above all women, new skills, income from exports",
        ],
        [
          2,
          "Dangers: low wages, unsafe buildings, orders that can move to another country",
        ],
        [
          1,
          "Core and periphery: only a small part of the price stays here. Wallerstein, 1974",
        ],
        [1, "Your judgement, with one way to make it fairer"],
      ],
    }),
    () => ({
      ask: "What are human rights? Name their features and three generations, and say how an engineer can protect them.",
      guide: [
        [
          1,
          "Rights that every human being has. Universal Declaration, 10 December 1948",
        ],
        [1, "Universal, inalienable, indivisible"],
        [
          2,
          "Three generations: freedom, equality, solidarity, with an example each",
        ],
        [
          1,
          "Engineer: safe buildings and machines, no misuse of data, speaking up about danger",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
