import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { timeline } from "./parts-hum1127-b";

const long = timeline([
  { when: "stone age", what: ["stone", "tools"], part: "stone" },
  { when: "8000 BC", what: ["farming", "spreads"], part: "farm" },
  { when: "3200 BC", what: ["writing", "in cities"], part: "write" },
  { when: "1450", what: ["printing", "press"], part: "print" },
  { when: "1769", what: ["engine", "of Watt"], part: "steam" },
  { when: "1947", what: ["the", "transistor"], part: "chip" },
]);

const wave = (x: number, h: number) =>
  `M${x} 320C${x + 60} 320 ${x + 50} ${320 - h} ${x + 110} ${320 - h}C${x + 180} ${320 - h} ${x + 170} 320 ${x + 240} 320`;
const waves: Draw = [
  arrow(10, 320, 668, 320),
  path(wave(16, 120), { part: "one" }),
  path(wave(206, 180), { part: "two" }),
  path(wave(396, 240), { part: "three", tone: "action" }),
  text(110, 168, "farming", { part: "one" }),
  text(300, 108, "industry", { part: "two" }),
  text(500, 48, "information", { part: "three", tone: "action" }),
  text(106, 290, "land", { part: "one", small: true }),
  text(320, 290, "machines", { part: "two", small: true }),
  text(506, 290, "knowledge", { part: "three", small: true, tone: "action" }),
  text(640, 352, "time", { small: true }),
];

const four: Draw = [
  // A cylinder with its piston, and a wheel.
  path("M30 110h64v70h-64zM62 110v-12M94 145h26M58 116v58M58 145h36", {
    part: "r1",
  }),
  circle(134, 145, 14, [], { part: "r1" }),
  path("M54 92q8 -12 0 -24M72 92q8 -12 0 -24", { part: "r1" }),
  // A lamp.
  circle(255, 130, 34, [], { part: "r2" }),
  path("M241 161v18h28v-18M243 187h24M241 134l8 -14l6 14l6 -14l8 14", {
    part: "r2",
  }),
  // A chip.
  path(
    "M395 108h60v60h-60zM405 108v-14M425 108v-14M445 108v-14M405 168v14M425 168v14M445 168v14M395 118h-14M395 138h-14M395 158h-14M455 118h14M455 138h14M455 158h14",
    { part: "r3" },
  ),
  // Machines that talk to each other.
  path("M595 138L560 98M595 138L632 98M595 138L556 176M595 138L634 176", {
    part: "r4",
    tone: "action",
  }),
  circle(595, 138, 15, [], { part: "r4", tone: "action" }),
  [
    [552, 90],
    [640, 90],
    [548, 184],
    [642, 184],
  ].map(([x, y]) => circle(x, y, 11, [], { part: "r4", tone: "action" })),
  [170, 340, 510].map((x) => line(x, 60, x, 330, { tone: "soft" })),
  text(85, 236, "steam", { part: "r1" }),
  text(255, 236, "electricity", { part: "r2" }),
  text(425, 236, "computers", { part: "r3" }),
  text(596, 236, "networks", { part: "r4", tone: "action" }),
  text(85, 280, "from 1760", { part: "r1", small: true }),
  text(255, 280, "from 1870", { part: "r2", small: true }),
  text(425, 280, "from 1970", { part: "r3", small: true }),
  text(596, 280, "today", { part: "r4", small: true }),
];

const bangla = timeline(
  [
    { when: "1862", what: ["first", "railway"], part: "rail" },
    { when: "1901", what: ["lamps in", "Dhaka"], part: "lamp" },
    { when: "1980s", what: ["garment", "factories"], part: "cloth" },
    { when: "2018", what: ["first", "satellite"], part: "space" },
    { when: "2022", what: ["metro", "rail"], part: "metro" },
  ],
  { from: 80, to: 590 },
);

const lesson: Lesson = {
  id: "tech-history",
  course: "Hum 1127",
  title: "Technology in history",
  topics: ["Historical Perspectives of Technology"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: the great stages of technology, and how each one changed society.",
  recap: "write",
  stages: {
    long: {
      label:
        "A line of time: stone tools in the stone age, farming spreads around 8000 BC, writing around 3200 BC, the printing press around 1450, the steam engine of Watt in 1769, the transistor in 1947. The distances are not to scale.",
      draw: long,
    },
    waves: {
      label:
        "Three waves that overlap, each higher than the one before: farming, which rests on land, industry, which rests on machines, and information, which rests on knowledge.",
      draw: waves,
    },
    change: {
      head: ["Age", "Work", "Society"],
      rows: [
        ["Hunters", "all find food", "small, nearly equal"],
        ["Farming", "most till land", "villages, lords"],
        ["Industry", "factory, clock", "cities, classes"],
        ["Information", "services, data", "networks"],
      ],
    },
    four: {
      label:
        "The four industrial revolutions as pictures: a steam cylinder, a lamp, a chip and a network of machines.",
      draw: four,
    },
    bangla: {
      label:
        "A line of time for Bangladesh: the first railway in 1862, electric lamps in Dhaka in 1901, garment factories in the 1980s, the first satellite in 2018, metro rail in Dhaka in 2022. The distances are not to scale.",
      draw: bangla,
    },
    rules: {
      points: [
        "New things are built from old ones",
        "The pace grows: more parts, more combinations",
        "A need helps, but an idea can also come first",
        "Each step gives power to some and takes it from others",
      ],
    },
    write: {
      steps: [
        "Technology: tools and the knowledge to make and use them",
        "Stages: hunting, farming, industry, information",
        "Toffler's three waves, 1980",
        "Four industrial revolutions: steam, electricity, computers, networks",
        "For each: what changed in work, and what in society",
      ],
    },
  },
  scenes: [
    {
      id: "long",
      title: "A very long line",
      lines: [
        {
          say: "Technology is more than machines. It is tools, and the knowledge to make and to use them.",
          cue: "long",
        },
        {
          say: "For most of our history, people made tools of stone, and hunted and gathered their food.",
          cue: "long:stone",
        },
        {
          say: "Then they began to farm. Food could be stored, so villages grew, and later cities, where writing began.",
          cue: "long:farm,write",
        },
        {
          say: "In Europe, Gutenberg printed with movable letters around fourteen fifty. Books became cheap, and ideas travelled.",
          text: "In Europe, Gutenberg printed with movable letters around 1450. Books became cheap, and ideas travelled.",
          cue: "long:print",
        },
        {
          say: "Look at the last steps. Between farming and writing lie thousands of years, and between Watt and the transistor less than two hundred.",
          cue: "long:steam,chip",
        },
      ],
      stop: {
        question: "Why could cities grow only after farming?",
        choices: [
          "Farmers needed kings to tell them what to do",
          "Farming made food that could be stored for people who did not farm",
          "Hunters were not able to build a house",
          "Cities needed printed books and steam engines",
        ],
        answer: 1,
        because:
          "A store of grain feeds potters, builders and clerks. Hunters have to follow their food.",
      },
    },
    {
      id: "waves",
      title: "Three waves",
      lines: [
        {
          say: "Alvin Toffler described history as three waves. The first is farming, and whoever owns land has power.",
          text: "Alvin Toffler described history as three waves (1980). The first is farming, and whoever owns land has power.",
          cue: "waves:one",
        },
        {
          say: "The second is industry. Now machines and capital count. People move to cities and work by the clock.",
          cue: "waves:two",
        },
        {
          say: "The third is information. Knowledge counts most, and work can travel through a cable.",
          cue: "waves:three",
        },
        {
          say: "The waves overlap. In Bangladesh you find a plough, a garment factory and a software office in one district.",
          cue: "waves",
        },
      ],
      stop: {
        question:
          "A country lives mainly from factories. Which change fits the second wave?",
        choices: [
          "People move to the towns, and the clock rules their day",
          "Families move after the animals that they hunt",
          "Most value comes from data and design",
          "Power rests only on the size of the fields",
        ],
        answer: 0,
        because:
          "A machine needs its workers at one place and at one time. So industry brings cities and fixed hours.",
      },
    },
    {
      id: "four",
      title: "Four industrial revolutions",
      lines: [
        {
          say: "Inside the industrial age we count four steps. First came steam, coal and iron, from about seventeen sixty in Britain.",
          text: "Inside the industrial age we count four steps. First came steam, coal and iron, from about 1760 in Britain.",
          cue: "four:r1",
        },
        {
          say: "James Watt did not invent the steam engine. He made an older one use far less coal.",
          cue: "four:r1",
        },
        {
          say: "The second brought electricity, steel and the assembly line. Goods for the masses became cheap.",
          cue: "four:r2",
        },
        {
          say: "The third brought electronics. A computer could now steer a machine.",
          cue: "four:r3",
        },
        {
          say: "In the fourth, machines are joined in networks, and they sense, learn and decide. Mechatronics stands right here.",
          cue: "four:r4",
        },
      ],
      stop: {
        question:
          "A robot arm sends its data to the cloud, and a program there says when a bearing will fail. Which industrial revolution is this?",
        choices: ["The first", "The second", "The third", "The fourth"],
        answer: 3,
        because:
          "A robot that follows its program belongs to the third. The network and the program that learns from its data make it the fourth.",
      },
    },
    {
      id: "bangla",
      title: "Our own line",
      lines: [
        {
          say: "Bengal had its own high technology: muslin, woven by hand and traded far away. Machine cloth from Britain helped to ruin it.",
          cue: "change:3",
        },
        {
          say: "The railway came in eighteen sixty-two, from Darshana to Jagati. Electric lamps lit Dhaka in nineteen hundred and one.",
          text: "The railway came in 1862, from Darshana to Jagati. Electric lamps lit Dhaka in 1901.",
          cue: "bangla:rail,lamp",
        },
        {
          say: "From the nineteen eighties on, garment factories brought millions of women into paid work. That changed families too.",
          text: "From the 1980s on, garment factories brought millions of women into paid work. That changed families too.",
          cue: "bangla:cloth",
        },
        {
          say: "The lesson of history: a new technology is never only a tool. It changes who works, and who has power.",
          cue: "rules:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define technology, and go through the stages. For each, name the tool and the change in society.",
          cue: "write:2",
        },
        {
          say: "Use the three waves or the four industrial revolutions as your frame, with their dates.",
          cue: "write:4",
        },
        {
          say: "Do not stop at the machine. Say what followed: steam, so factories, so cities, so new classes.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => [
    order(
      rand,
      "Put these in order of time, the oldest first.",
      [
        "Farming",
        "Writing",
        "Printing with movable letters in Europe",
        "Steam engine of James Watt",
        "Transistor",
        "World Wide Web",
      ],
      "About 8000 BC, about 3200 BC, about 1450, 1769, 1947 and 1989. The steps come faster and faster.",
    ),
    sort(
      rand,
      "To which industrial revolution does it belong?",
      {
        First: ["A steam engine drives a cotton mill"],
        Second: ["An electric assembly line builds cars"],
        Third: [
          "A programmable controller runs a press",
          "A simple robot repeats its program",
        ],
        Fourth: ["Networked machines learn from their own data"],
      },
      "Steam, electricity, computers, and then networks that learn. Ask what drives or steers the machine.",
    ),
    sort(
      rand,
      "Which of Toffler's waves is it?",
      {
        Farming: ["A family lives from its own field"],
        Industry: [
          "Workers clock in at a steel mill",
          "Goods are made in millions, all alike",
        ],
        Information: [
          "A designer in Rajshahi sells her work online",
          "A firm earns with data and programs",
        ],
      },
      "Land, machines or knowledge: ask what creates the value.",
    ),
    choice(
      rand,
      "What did James Watt contribute to the steam engine?",
      [
        "He improved an older engine, so that it used much less coal",
        "He built the very first engine that worked with steam",
        "He was the first who used an engine to make electricity",
        "He invented the assembly line that steam engines drove",
      ],
      "Newcomen had an engine in 1712. Watt gave it a separate condenser, with a patent in 1769. Most inventions improve something that is there.",
    ),
    choice(
      rand,
      rand.of([
        "Which was a social effect of the printing press?",
        "The press of Gutenberg changed Europe. In which way?",
      ]),
      [
        "Books became cheap, so ideas and reading spread",
        "Factories moved from the towns to the villages",
        "People stopped farming and went back to hunting",
        "Kings could for the first time collect taxes in money",
      ],
      "Before, each book was copied by hand. Cheap copies carried science, news and new ideas on faith to many people.",
    ),
  ],
  written: [
    () => ({
      ask: "Describe the main stages of technology from hunting to the information age. For each stage, name one tool and one change in society.",
      guide: [
        [1, "Technology: tools, and the knowledge to make and use them"],
        [1, "Hunting: stone tools, small and nearly equal groups"],
        [1, "Farming: plough and store, then villages, cities and rulers"],
        [
          1,
          "Industry: steam and electricity, then factories, cities and classes",
        ],
        [
          1,
          "Information: computer and network, then services and work from far",
        ],
      ],
    }),
    () => ({
      ask: "What are the four industrial revolutions? Discuss how the fourth one may change work in Bangladesh.",
      guide: [
        [
          4,
          "Steam (from about 1760), electricity (from about 1870), electronics (from about 1970), networks and learning machines (today)",
        ],
        [1, "Risk: simple sewing or office work can be done by machines"],
        [1, "Chance: new work in repair, programming and design"],
        [1, "What is needed: training, and rules that protect workers"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
