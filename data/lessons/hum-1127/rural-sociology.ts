import { arrow, box, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { house, person, pyramid, tidy } from "./parts-hum1127-b";

const tree = (x: number, y: number, part: string): Draw => [
  path(`M${x} ${y}v-22`, { part }),
  circle(x, y - 36, 14, [], { part }),
];
const village: Draw = [
  path("M0 40q90 34 180 0t180 0t180 0t140 0", { tone: "soft", part: "nature" }),
  path("M0 72q90 34 180 0t180 0t180 0t140 0", { tone: "soft", part: "nature" }),
  [0, 1, 2].map((i) =>
    [0, 1].map((k) =>
      path(
        `M${30 + i * 96} ${120 + k * 74}h86v62h-86zM${42 + i * 96} ${140 + k * 74}h62M${42 + i * 96} ${162 + k * 74}h62`,
        { part: "fields" },
      ),
    ),
  ),
  text(170, 294, "fields", { part: "fields" }),
  tree(352, 196, "home"),
  house(384, 200, 48, 32, { part: "home", tone: "action" }),
  house(462, 200, 48, 32, { part: "home", tone: "action" }),
  house(424, 262, 48, 32, { part: "home", tone: "action" }),
  tree(530, 262, "home"),
  text(430, 294, "one kin group", { part: "home", tone: "action" }),
  path("M574 196a42 24 0 1 0 84 0a42 24 0 1 0 -84 0z", { part: "home" }),
  text(616, 244, "pond", { part: "home", small: true }),
  path("M10 330H670M10 362H670", { part: "bazaar" }),
  text(340, 396, "road to the bazaar", { part: "bazaar" }),
];

const land = pyramid(
  [
    { name: ["large owners", "7.5 acres and more"], part: "large" },
    { name: ["middle farmers", "2.5 to 7.5 acres"], part: "middle" },
    { name: ["small farmers", "under 2.5 acres"], part: "small" },
    { name: ["landless", "work for a wage"], part: "none" },
  ],
  { cx: 190, half: 176, names: 392 },
);

const patron: Draw = [
  person(330, 130, 110, { part: "patron", tone: "action" }),
  text(454, 60, "patron", { part: "patron", tone: "action" }),
  [180, 280, 380, 480].map((x) => person(x, 370, 84, { part: "clients" })),
  text(584, 336, "clients", { part: "clients" }),
  arrow(290, 160, 218, 262, { part: "down", tone: "action" }),
  arrow(442, 262, 370, 160, { part: "up" }),
  text(200, 180, "land, loan,", { part: "down", tone: "action", at: "end" }),
  text(200, 214, "protection", { part: "down", tone: "action", at: "end" }),
  text(450, 180, "labour, vote,", { part: "up", at: "start" }),
  text(450, 214, "loyalty", { part: "up", at: "start" }),
];

const council: Draw = [
  box(230, 14, 220, 56, "chairman", { part: "chair", tone: "action" }),
  path("M340 70V96M52 96H628", { part: "chair" }),
  [0, 1, 2].map((i) => {
    const x = 26 + i * 220;
    return [
      [0, 1, 2].map((k) => [
        path(`M${x + 26 + k * 68} 96V124`, { part: "wards" }),
        box(x + k * 68, 124, 52, 52, String(i * 3 + k + 1), { part: "wards" }),
      ]),
      path(`M${x} 244v16h188v-16M${x + 94} 260v22`, { part: "women" }),
      box(x, 282, 188, 72, ["1 woman's", "seat"], {
        part: "women",
        tone: "action",
      }),
    ];
  }),
  text(340, 210, "9 wards, 1 member each", { part: "wards" }),
  text(340, 388, "each seat stands for 3 wards", { part: "women" }),
];

const lesson: Lesson = {
  id: "rural-sociology",
  course: "Hum 1127",
  title: "Rural sociology and power in the village",
  topics: ["Rural sociology", "Rural power structure"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: features of rural society, and who holds power in a village.",
  recap: "write",
  stages: {
    village: {
      label:
        "A village by a river. There are fields, a group of houses of one kin group around a yard with trees and a pond, and a road to the bazaar.",
      draw: village,
    },
    compare: {
      head: ["", "Rural", "Urban"],
      rows: [
        ["Work", "farming, fishing", "industry, services"],
        ["Ties", "close, for life", "many, short"],
        ["Family", "larger, some joint", "mostly small"],
        ["Control", "custom, shame", "law, police"],
      ],
    },
    land: {
      label:
        "A pyramid of land ownership in four levels. A few large owners with seven and a half acres and more are on top, then middle farmers, then small farmers, and at the base landless people who work for a wage.",
      draw: land,
    },
    patron: {
      label:
        "A patron stands above four clients. Land, loans and protection go down to them. Labour, votes and loyalty go up to the patron.",
      draw: patron,
    },
    council: {
      label:
        "The union parishad: a chairman, nine wards with one member each, and below them three seats for women, each for three wards.",
      draw: council,
    },
    sources: {
      head: ["Source of power", "How it works"],
      rows: [
        ["Land", "others need it to live"],
        ["Kin group", "many hands, many votes"],
        ["Money", "loans, shops, money from abroad"],
        ["Office", "union parishad, committees"],
        ["Links", "party, police, NGOs"],
      ],
    },
    write: {
      steps: [
        "Rural sociology studies people, groups and change in the village",
        "Features: farming, close ties, custom, slow change",
        "Power, after Weber: to get your will even against others",
        "Sources: land, kin group, money, office, links",
        "Old and new: matbor and samaj, then union parishad and party",
      ],
    },
  },
  scenes: [
    {
      id: "village",
      title: "Looking at a village",
      lines: [
        {
          say: "Rural sociology studies life in the village: its people, its groups, and how they change.",
          cue: "village",
        },
        {
          say: "Many families live from the land. So the river, the rain and the harvest decide the year.",
          cue: "village:nature,fields",
        },
        {
          say: "Houses stand in groups, and often one kin group shares the yard and the pond. People know each other for life.",
          cue: "village:home",
        },
        {
          say: "Compare it with the city. Ties are close, families are larger, and custom and shame keep order.",
          cue: "compare:4",
        },
        {
          say: "But the road changes this. Phones, buses and money from abroad bring the village nearer to the city.",
          cue: "village:bazaar",
        },
      ],
      stop: {
        question: "Which is a typical feature of a rural society?",
        choices: [
          "People meet mostly in one role, such as customer",
          "Order rests mainly on police and courts",
          "Neighbours are often relatives and know each other for life",
          "Most people work in offices and factories",
        ],
        answer: 2,
        because:
          "Close ties that last a lifetime mark the village. The other three describe a city.",
      },
    },
    {
      id: "land",
      title: "Land makes ranks",
      lines: [
        {
          say: "Who is high and who is low in a village? For centuries, land gave the answer.",
          cue: "land",
        },
        {
          say: "On top are a few large owners. They let others work on their land for a share of the crop.",
          cue: "land:large",
        },
        {
          say: "Below them are middle and small farmers. A small farmer owns less than two and a half acres.",
          cue: "land:middle,small",
        },
        {
          say: "The base is the landless. They live from daily wages, so they depend on those above them.",
          cue: "land:none",
        },
      ],
    },
    {
      id: "power",
      title: "How power works",
      lines: [
        {
          say: "Max Weber defined power as the chance to carry out your will, even when others are against it.",
          cue: "patron:patron",
        },
        {
          say: "In a village this often works through a patron. He gives land to till, a loan, or help in a quarrel.",
          cue: "patron:patron,down",
        },
        {
          say: "His clients give labour, votes and loyalty. Both sides gain, but the patron can leave more easily.",
          cue: "patron:clients,up",
        },
        {
          say: "The elders, called matbors, lead the samaj, and settle quarrels in a village court, the shalish.",
          cue: "patron:patron,clients",
        },
      ],
      stop: {
        question:
          "A landless man votes for the owner of the field that he tills, although he likes another candidate. What explains this best?",
        choices: [
          "Cultural lag between things and rules",
          "A patron and client relation: he depends on the land",
          "The looking-glass self of the landless man",
          "The hidden curriculum of the village school",
        ],
        answer: 1,
        because:
          "He could lose the field. Dependence turns economic power into political power.",
      },
    },
    {
      id: "change",
      title: "New sources of power",
      lines: [
        {
          say: "The state gives power too. The lowest elected council is the union parishad. Its chairman leads it.",
          cue: "council:chair",
        },
        {
          say: "Each of nine wards elects one member. And three seats are kept for women, one for every three wards.",
          cue: "council:wards,women",
        },
        {
          say: "Today land is only one source of power. A big kin group, money, an office or links to a party count as well.",
          cue: "sources:5",
        },
        {
          say: "So a young trader with money from abroad may win against an old landlord. Power in the village has moved.",
          cue: "sources:3",
        },
      ],
      stop: {
        question:
          "How many elected people sit in a union parishad with its chairman, nine ward members and the reserved seats for women?",
        choices: ["9", "10", "12", "13"],
        answer: 3,
        because:
          "$1 + 9 + 3 = 13$. The three women each stand for three wards.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "On rural society, define the field, and compare village and city in a small table.",
          cue: "write:2",
        },
        {
          say: "On power, begin with Weber. Then give the sources, with land first, and explain the patron and his clients.",
          cue: "write:4",
        },
        {
          say: "End with change: from the matbor and his land to office, party, money and education.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const homes = rand.of([200, 400, 600]);
    const none = rand.of([15, 20, 30]);
    const small = rand.of([40, 50]);
    const crop = rand.of([24, 30, 36, 42]);
    return [
      number(
        `A village has ${homes} households. ${none}% are landless and ${small}% are small farmers. How many households are middle or large farmers?`,
        (homes * (100 - none - small)) / 100,
        "households",
        `The rest is $100 - ${none} - ${small} = ${100 - none - small}\\%$, and $${homes} \\times ${tidy((100 - none - small) / 100, 2)} = ${(homes * (100 - none - small)) / 100}$.`,
      ),
      number(
        `A sharecropper harvests ${crop} maunds of paddy. The owner takes one third for the land. How many maunds stay with the sharecropper?`,
        (crop * 2) / 3,
        "maunds",
        `The owner gets $${crop}/3 = ${crop / 3}$, so $${crop} - ${crop / 3} = ${(crop * 2) / 3}$ maunds stay. Who sets this share has power over the other.`,
      ),
      sort(
        rand,
        "What goes from the patron to the client, and what comes back?",
        {
          "From the patron": [
            "Land to till",
            "A loan before the harvest",
            "Help in a police case",
          ],
          "From the client": [
            "Labour at harvest time",
            "A vote in the election",
            "Public loyalty in a quarrel",
          ],
        },
        "The patron gives what is scarce, and gets support back. This is why the tie lasts, though it is not equal.",
      ),
      sort(
        rand,
        "An old or a new source of power in the village?",
        {
          Old: [
            "Large holdings of land",
            "The rank of the kin group",
            "The role of matbor",
          ],
          New: [
            "Money sent from abroad",
            "Links to a political party",
            "A post in an NGO",
          ],
        },
        "Land, birth and custom are the old base. Office, party, money from outside and education have joined them.",
      ),
      choice(
        rand,
        "What did Max Weber mean by power?",
        [
          "The chance to carry out your will, even against others",
          "The right to own as much land as you wish",
          "The respect that people feel for an old person",
          "The number of relatives who live in your village",
        ],
        "Land, respect and kin can be sources of power. Power itself is the chance to get your will.",
      ),
      order(
        rand,
        "Put the ranks by land in order, from the most to the least.",
        ["Large owner", "Middle farmer", "Small farmer", "Landless labourer"],
        "In the usual division, a small farmer has under 2.5 acres, a middle one up to 7.5, and a large one more.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Describe the power structure of a village in Bangladesh. What are the sources of power, and how have they changed?",
      guide: [
        [1, "Power after Weber: to carry out one's will even against others"],
        [
          2,
          "Land as the old base: large owners on top, the landless at the bottom",
        ],
        [
          2,
          "Patron and client: land, loans and protection against labour, votes and loyalty",
        ],
        [1, "Kin group, samaj, matbor and shalish"],
        [
          2,
          "Change: union parishad, party links, money from trade or abroad, NGOs, education",
        ],
      ],
    }),
    () => ({
      ask: "What does rural sociology study? Compare rural and urban society in four points.",
      guide: [
        [
          1,
          "The study of village people, their groups and institutions, and how these change",
        ],
        [
          4,
          "Four points, such as work, ties, family and control, with both sides for each",
        ],
        [1, "Roads, phones and migration make the line between them weaker"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
