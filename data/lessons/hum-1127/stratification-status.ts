import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person } from "./parts-hum1127-b";

const layer = (
  x: number,
  i: number,
  part: string,
  gap: number,
  tone?: "action",
): Draw => {
  const top = 60 + i * 72;
  const half = (y: number) => ((y - 20) / 300) * 140 + 14;
  const [a, b] = [top, top + 72 - gap];
  return path(
    `M${x - half(a)} ${a}H${x + half(a)}L${x + half(b)} ${b}H${x - half(b)}z`,
    { part, tone },
  );
};
const openClosed: Draw = [
  [0, 1, 2, 3].map((i) => layer(166, i, "closed", 14)),
  [0, 1, 2, 3].map((i) => layer(506, i, "open", 0)),
  text(166, 26, "closed", { part: "closed" }),
  text(506, 26, "open", { part: "open", tone: "action" }),
  arrow(486, 318, 486, 170, { part: "open", tone: "action" }),
  arrow(530, 170, 530, 318, { part: "open", tone: "action" }),
  text(166, 376, "born in, stay in", { part: "closed" }),
  text(506, 376, "people can move", { part: "open", tone: "action" }),
];

const spoke = (
  x: number,
  y: number,
  words: string,
  part: string,
  tone?: "action",
): Draw => {
  const size = Math.hypot(x - 340, y - 200);
  const from = 74 / size;
  const to = 1 - (y === 200 ? 68 : 40) / size;
  return [
    line(
      340 + (x - 340) * from,
      200 + (y - 200) * from,
      340 + (x - 340) * to,
      200 + (y - 200) * to,
      { part, tone },
    ),
    text(x, y, words, { part, tone }),
  ];
};
const statuses: Draw = [
  circle(340, 200, 66, [], { part: "nadia" }),
  person(340, 246, 92, { part: "nadia" }),
  spoke(118, 70, "daughter", "born"),
  spoke(90, 200, "woman", "born"),
  spoke(118, 330, "aged 21", "born"),
  spoke(552, 70, "student", "earned", "action"),
  spoke(590, 200, "captain", "earned", "action"),
  spoke(552, 330, "tutor", "earned", "action"),
  text(118, 390, "ascribed", { part: "born" }),
  text(552, 390, "achieved", { part: "earned", tone: "action" }),
];

const torn: Draw = [
  person(340, 260, 150, { part: "self" }),
  arrow(290, 190, 130, 190, { part: "one", tone: "action" }),
  arrow(390, 190, 550, 190, { part: "two", tone: "action" }),
  text(110, 90, "mother:", { part: "one" }),
  text(110, 126, "a sick child", { part: "one" }),
  text(566, 90, "engineer:", { part: "two" }),
  text(566, 126, "a night shift", { part: "two" }),
  text(340, 320, "role conflict", { part: "self", tone: "action" }),
];

const lesson: Lesson = {
  id: "stratification-status",
  course: "Hum 1127",
  title: "Social stratification, status and role",
  topics: ["Stratification", "Status and Role"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: forms and theories of stratification, and status against role.",
  recap: "write",
  stages: {
    pyramids: {
      label:
        "Two pyramids in four layers. In the closed one there are gaps between the layers: people stay where they are born. In the open one the layers touch, and arrows go up and down.",
      draw: openClosed,
    },
    forms: {
      head: ["Form", "Rank comes from", "Open?"],
      rows: [
        ["Slavery", "being owned", "closed"],
        ["Caste", "birth, religion", "closed"],
        ["Estate", "land, birth, law", "mostly closed"],
        ["Class", "money, job, school", "open, in part"],
      ],
    },
    theories: {
      head: ["Who", "Why there are layers"],
      rows: [
        ["Marx", "some own the factories, others only their labour"],
        ["Weber", "three things: class, status and party"],
        [
          "Davis and Moore, 1945",
          "high rewards bring able people to hard jobs",
        ],
      ],
    },
    mobility: {
      head: ["Mobility", "Example"],
      rows: [
        ["Upward", "a clerk becomes a manager"],
        ["Downward", "a rich trader goes bankrupt"],
        ["Horizontal", "a teacher moves to another school"],
        ["Between generations", "a farmer's daughter is a judge"],
      ],
    },
    statuses: {
      label:
        "A young woman in the middle with six statuses around her. Ascribed, on the left: daughter, woman, aged 21. Achieved, on the right: student, captain, tutor.",
      draw: statuses,
    },
    pair: {
      head: ["", "Status", "Role"],
      rows: [
        ["Is", "a place in society", "what people expect there"],
        ["You", "occupy it", "play it"],
        ["Example", "teacher", "prepare, teach, mark"],
      ],
    },
    torn: {
      label:
        "A woman stands between two arrows that pull her apart: as a mother she has a sick child, as an engineer she has a night shift. This is role conflict.",
      draw: torn,
    },
    write: {
      steps: [
        "Stratification: groups ranked in layers, with unequal wealth, power, honour",
        "Forms: slavery, caste, estate, class. Closed and open",
        "Theories: Marx, Weber, Davis and Moore. One line on each",
        "Status is the place, role is the behaviour. Linton, 1936",
        "Ascribed and achieved, role conflict and role strain, with examples",
      ],
    },
  },
  scenes: [
    {
      id: "layers",
      title: "Society in layers",
      lines: [
        {
          say: "Rock lies in layers, one on the other. Societies do too: some groups have more money, power and honour.",
          cue: "pyramids",
        },
        {
          say: "Social stratification means this ranking of whole groups. It lasts, and children inherit much of it.",
          cue: "pyramids",
        },
        {
          say: "In a closed system you stay in the layer of your birth. In an open one you can move up, or down.",
          cue: "pyramids:closed,open",
        },
        {
          say: "Books name four forms. Slavery and caste are closed, estates nearly so, and class is partly open.",
          cue: "forms:4",
        },
      ],
      stop: {
        question: "Why is class called more open than caste?",
        choices: [
          "In a class society everybody has the same income",
          "Class has no effect on children",
          "Class depends partly on money, job and schooling, which can change",
          "Caste depends on the work a person chooses",
        ],
        answer: 2,
        because:
          "Birth fixes caste for life. A person can win or lose a class position, though the start of the parents still counts a lot.",
      },
    },
    {
      id: "theories",
      title: "Why are there layers?",
      lines: [
        {
          say: "Karl Marx saw two main classes. The owners of factories and land live from the labour of those who own nothing else.",
          cue: "theories:1",
        },
        {
          say: "Max Weber found three sources: class is about money, status about honour, and party about power.",
          cue: "theories:2",
        },
        {
          say: "Kingsley Davis and Wilbert Moore said that society needs it. High pay draws able people to hard and important jobs.",
          cue: "theories:3",
        },
        {
          say: "Critics ask back: does a film star matter more than a nurse? And how many able children never get a chance?",
          cue: "theories:3",
        },
        {
          say: "Moving between layers is called social mobility. A school for all is one of its strongest engines.",
          cue: "mobility:4",
        },
      ],
      stop: {
        question:
          "An old professor has little money, but everybody greets him with respect. Whose theory explains this best?",
        choices: [
          "Weber, because honour is a source of rank of its own",
          "Marx, because the professor owns no factory",
          "Davis and Moore, because professors are paid best",
          "Ogburn, because respect changes later than things",
        ],
        answer: 0,
        because:
          "For Weber, money and honour are two different things. In a view with only owners and workers, his respect would have no place.",
      },
    },
    {
      id: "status",
      title: "Status and role",
      lines: [
        {
          say: "Now look at one person. Nadia has many places in society at once. Each such place is a status.",
          cue: "statuses:nadia,born,earned",
        },
        {
          say: "She did nothing for some of them. She was born a daughter. Such a status is ascribed.",
          cue: "statuses:nadia,born",
        },
        {
          say: "Others she reached by her own work, such as captain of the team. These are achieved.",
          cue: "statuses:nadia,earned",
        },
        {
          say: "A role is what people expect from someone in that place. Ralph Linton put it so: you occupy a status, and you play a role.",
          cue: "pair:2",
        },
        {
          say: "One status can outshine all the others, as with a famous player. That is the master status.",
          cue: "statuses:nadia,earned",
        },
      ],
      stop: {
        question: "Which one is an ascribed status?",
        choices: [
          "Being a doctor",
          "Being the eldest son",
          "Being a prisoner",
          "Being a husband",
        ],
        answer: 1,
        because:
          "Nobody chooses or earns the order of birth. The other three follow from something that the person did.",
      },
    },
    {
      id: "conflict",
      title: "When roles collide",
      lines: [
        {
          say: "A child is ill, and the night shift begins. Two statuses ask for two things at once. This is role conflict.",
          cue: "torn",
        },
        {
          say: "Role strain is a pull inside one role. A teacher should be a friend to her students, and also give them bad marks.",
          cue: "pair:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For stratification: the definition, the four forms with open or closed, and the theories in one line each.",
          cue: "write:3",
        },
        {
          say: "For status and role: one is the place, the other the behaviour. Then ascribed and achieved, with examples.",
          cue: "write:5",
        },
        {
          say: "Draw one person with statuses around her. It answers half of the question.",
          cue: "statuses",
        },
      ],
    },
  ],
  practice: (rand) => [
    sort(
      rand,
      "Ascribed or achieved status?",
      {
        Ascribed: ["Granddaughter", "Member of a caste by birth", "Prince"],
        Achieved: ["Engineer", "Champion in chess", "Member of parliament"],
      },
      "Ask whether the person had to do something for it. Birth and age are ascribed.",
    ),
    sort(
      rand,
      "Status or role?",
      {
        Status: ["Nurse", "Father", "Class captain"],
        Role: [
          "Giving medicine on time",
          "Caring for the children",
          "Speaking for the class",
        ],
      },
      "A status is a noun for a place. A role is the behaviour that people expect in it.",
    ),
    choice(
      rand,
      rand.of([
        "A police officer has to arrest his own brother. What does he feel?",
        "A referee finds that her daughter plays in one of the two teams. What does she feel?",
        "A student has an exam on the day of her sister's wedding. What does she feel?",
      ]),
      [
        "Role conflict: two statuses ask for different things",
        "Role strain: one single role pulls in two directions",
        "Downward mobility: a rank in society is lost",
        "A master status: one status hides all of the others",
      ],
      "Two different statuses of the same person collide, one in the family and one outside. In role strain the pull is inside one role.",
    ),
    sort(
      rand,
      "Which kind of mobility is it?",
      {
        Upward: ["A worker becomes the owner of a workshop"],
        Downward: ["A landowner loses all land to the river and pulls a van"],
        Horizontal: [
          "An engineer changes to a firm with the same post and pay",
          "A driver of a bus becomes a driver of a truck",
        ],
      },
      "Vertical mobility changes the rank, up or down. Horizontal mobility changes only the place.",
    ),
    sort(
      rand,
      "Whose idea is it?",
      {
        Marx: ["Owners live from the labour of the workers"],
        Weber: ["Money, honour and power are three different ladders"],
        "Davis and Moore": [
          "Unequal pay is useful for society",
          "Hard jobs need high rewards to find able people",
        ],
      },
      "Marx looks at ownership, Weber at three sources of rank, and Davis and Moore at a use for the whole society.",
    ),
    choice(
      rand,
      "Which system fixes the place of a person most fully by birth?",
      ["Caste", "Class", "Status by achievement", "Democracy"],
      "One is born into a caste, marries within it by its rules, and cannot leave it by work or money.",
    ),
  ],
  written: [
    () => ({
      ask: "Define social stratification. Describe its main forms, and explain any two theories about it.",
      guide: [
        [
          2,
          "Ranking of whole groups in layers, with unequal wealth, power and honour, passed on to children",
        ],
        [2, "Slavery, caste, estate and class, with closed or open"],
        [
          3,
          "Two of: Marx (owners and workers), Weber (class, status, party), Davis and Moore, 1945 (useful for society), with one criticism",
        ],
      ],
    }),
    () => ({
      ask: "Distinguish between status and role. Explain ascribed and achieved status, and role conflict, with an example for each.",
      guide: [
        [
          2,
          "Status: a place in society. Role: the behaviour expected in it. One occupies a status and plays a role (Linton, 1936)",
        ],
        [1, "Ascribed: without own effort, such as daughter"],
        [1, "Achieved: by own effort, such as engineer"],
        [1, "Role conflict: two statuses ask for different things at once"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
