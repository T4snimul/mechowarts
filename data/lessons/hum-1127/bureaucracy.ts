import { circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { command, levelsOf, office } from "./parts-hum1127-b";

const field: Draw = [
  office(300, 12, 300, "ministries", { part: "top" }),
  command(300, 64, 300, 100, { part: "line" }),
  office(300, 100, 340, "division: commissioner", { part: "division" }, 56),
  command(300, 156, 150, 206, { part: "line" }),
  command(300, 156, 450, 206, { part: "line" }),
  office(150, 206, 270, "district: DC", { part: "district", tone: "action" }),
  office(450, 206, 200, "other DCs", { part: "district" }),
  command(150, 258, 90, 312, { part: "line" }),
  command(150, 258, 330, 312, { part: "line" }),
  office(90, 312, 160, "UNO", { part: "upazila", tone: "action" }),
  office(330, 312, 220, "other UNOs", { part: "upazila" }),
  path("M600 30V360M590 344L600 362L610 344", { part: "line", tone: "action" }),
  text(600, 390, "orders", { part: "line", tone: "action" }),
];

const nodes: [number, number][] = [
  [340, 60],
  [170, 180],
  [510, 180],
  [80, 310],
  [250, 310],
  [430, 310],
  [600, 310],
];
const join = (a: number, b: number) => {
  const [x1, y1] = nodes[a];
  const [x2, y2] = nodes[b];
  const size = Math.hypot(x2 - x1, y2 - y1);
  const [dx, dy] = [((x2 - x1) / size) * 26, ((y2 - y1) / size) * 26];
  return `M${x1 + dx} ${y1 + dy}L${x2 - dx} ${y2 - dy}`;
};
const twoCharts: Draw = [
  nodes.map(([x, y]) => circle(x, y, 26, [], { part: "formal informal" })),
  path(
    [
      [0, 1],
      [0, 2],
      [1, 3],
      [1, 4],
      [2, 5],
      [2, 6],
    ]
      .map(([a, b]) => join(a, b))
      .join(""),
    { part: "formal" },
  ),
  path(
    [
      [0, 4],
      [4, 5],
      [3, 4],
      [1, 5],
      [5, 0],
    ]
      .map(([a, b]) => join(a, b))
      .join(""),
    { part: "informal", tone: "action", dashed: true },
  ),
  text(384, 36, "formal: orders", { part: "formal", at: "start" }),
  text(340, 380, "informal: tea, friendship, help", {
    part: "informal",
    tone: "action",
  }),
];

const lesson: Lesson = {
  id: "bureaucracy",
  course: "Hum 1127",
  title: "Formal organization and bureaucracy",
  topics: ["Formal Organization & bureaucracy"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 to 7 marks: Weber's features of a bureaucracy, and its good and bad sides.",
  recap: "write",
  stages: {
    field: {
      label:
        "A chart of offices of the field administration of Bangladesh. The ministries are on top. Below them is a division with its commissioner, then districts with a deputy commissioner, DC, then upazilas with an upazila nirbahi officer, UNO. Orders go down.",
      draw: field,
    },
    formal: {
      head: ["", "Formal", "Informal"],
      rows: [
        ["Made by", "a plan", "the members"],
        ["Rules", "written", "habit, trust"],
        ["You are", "a post", "a person"],
        ["Example", "a hospital", "friends at tea"],
      ],
    },
    six: {
      points: [
        "Division of work: each office has its own task",
        "Hierarchy: each answers to the one above",
        "Written rules and files",
        "Impersonal: the same for friend and stranger",
        "Posts by merit: exams and training",
        "Office and private life kept apart, with a fixed salary",
      ],
    },
    charts: {
      label:
        "Seven offices in three levels. Solid lines of command run down from the head. Dashed lines join some of them across the chart: friends who help each other.",
      draw: twoCharts,
    },
    good: {
      head: ["Good", "But it can turn into"],
      rows: [
        ["Clear rules", "red tape: a paper for every paper"],
        ["The same for all", "a cold wall, no help in a special case"],
        ["Work divided", "it is not my desk"],
        ["Long careers", "fear of anything new"],
      ],
    },
    critics: {
      head: ["Who", "What they saw"],
      rows: [
        ["Merton, 1940", "the rule becomes the goal"],
        ["Michels, 1911", "a few on top keep the power"],
        ["Parkinson, 1955", "work grows until the time is full"],
      ],
    },
    write: {
      steps: [
        "Formal organization: planned, for a goal, with written rules",
        "Bureaucracy, after Weber: six features, each with an example",
        "Good: fast, fair and the same each time",
        "Bad: red tape, goal displacement, power of a few",
        "Informal groups live inside, and often make it work",
      ],
    },
  },
  scenes: [
    {
      id: "field",
      title: "A chart of offices",
      lines: [
        {
          say: "Millions of people need birth papers, roads and exams. Nobody can organise that by knowing everyone.",
          cue: "field",
        },
        {
          say: "So we build formal organizations. They are planned for a goal, with posts and written rules.",
          cue: "formal:3",
        },
        {
          say: "The state is the clearest example. Orders go from the ministry to the division and the district, and then to the upazila.",
          cue: "field:line,top,division,district,upazila",
        },
        {
          say: "The officer changes every few years. The post stays, with its duties. That is the point of the chart.",
          cue: "field:district,upazila",
        },
      ],
      stop: {
        question: "What makes an organization formal?",
        choices: [
          "Its members wear a uniform and speak politely",
          "It has more than one hundred members",
          "Its members like each other and meet often",
          "It was planned for a goal, with posts and written rules",
        ],
        answer: 3,
        because:
          "A small office with posts and rules is formal. A large circle of friends is not.",
      },
    },
    {
      id: "six",
      title: "Weber's six features",
      lines: [
        {
          say: "Max Weber studied this form and called it bureaucracy. He listed what a pure one would look like.",
          cue: "six",
        },
        {
          say: "Work is divided, and offices stand in a hierarchy. Each one answers to the one above.",
          cue: "six:2",
        },
        {
          say: "How many people can one manager lead? The fewer they are, the more levels the office needs.",
          cue: "six:2",
        },
        {
          say: "Rules are written, and decisions go into files. The rule is the same for a friend and for a stranger.",
          cue: "six:4",
        },
        {
          say: "People get a post by merit, such as an exam. And the office is not theirs. They cannot sell it or give it to a son.",
          cue: "six:6",
        },
        {
          say: "This is an ideal type: a pure picture to compare with. No real office has all six fully.",
          cue: "six",
        },
      ],
      stop: {
        question:
          "An officer gives a licence to his cousin without the papers that all others must bring. Which feature does he break most clearly?",
        choices: [
          "Division of work",
          "Impersonal treatment by rules",
          "A fixed salary",
          "Hierarchy",
        ],
        answer: 1,
        because:
          "The rule should be blind to who stands before the desk. A cousin has to bring the same papers.",
      },
    },
    {
      id: "bad",
      title: "Good servant, bad master",
      lines: [
        {
          say: "Weber thought that no other form works so exactly and so fast. Each good side also has a dark one.",
          cue: "good:1",
        },
        {
          say: "Rules protect us from favour. But when only the form counts, we get red tape.",
          cue: "good:2",
        },
        {
          say: "Robert Merton saw that clerks may follow the rule and forget its purpose. This is goal displacement.",
          cue: "critics:1",
        },
        {
          say: "Robert Michels warned of an iron law of oligarchy: in the end a few people on top hold the power.",
          cue: "critics:2",
        },
      ],
      stop: {
        question:
          "A hospital sends away a bleeding patient because one form is missing. What is the best name for this?",
        choices: [
          "The iron law of oligarchy",
          "Charismatic authority",
          "Goal displacement",
          "An informal organization",
        ],
        answer: 2,
        because:
          "The form should help to treat patients. Here the form has become more important than the treatment.",
      },
    },
    {
      id: "informal",
      title: "The other chart",
      lines: [
        {
          say: "Beside the official chart there is a second one, which nobody has printed. People drink tea, trust each other and help.",
          cue: "charts:informal",
        },
        {
          say: "This informal organization can carry news faster than any file. It can also protect lazy friends.",
          cue: "charts:formal,informal",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a formal organization, and then bureaucracy with the name of Weber.",
          cue: "write:1",
        },
        {
          say: "Give his six features, each with half a sentence of example from an office you know.",
          cue: "write:2",
        },
        {
          say: "Then weigh it: two good sides, two bad ones, with Merton or Michels. Draw a small chart of offices if there is time.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [workers, span] = rand.of([
      [64, 4],
      [64, 8],
      [27, 3],
      [125, 5],
      [36, 6],
      [81, 9],
      [16, 4],
    ] as const);
    const levels = levelsOf(workers, span);
    const managers = levels.slice(1).reduce((sum, one) => sum + one, 0);
    return [
      number(
        `An office has ${workers} workers. Each manager leads ${span} people, and one head stands on top. How many managers are there in all, with the head?`,
        managers,
        "managers",
        `Divide by ${span} again and again until one is left: $${levels.slice(1).join(" + ")} ${levels.length > 2 ? `= ${managers}` : ""}$. If each manager led more people, fewer levels would be needed.`,
        0,
      ),
      sort(
        rand,
        "Formal or informal organization?",
        {
          Formal: [
            "A bank with posts and files",
            "The army",
            "A university with statutes",
          ],
          Informal: [
            "Colleagues who eat lunch together",
            "Friends who warn each other of a check",
          ],
        },
        "Formal ones are planned and have written rules. Informal ones grow by themselves, often inside a formal one.",
      ),
      sort(
        rand,
        "A strength or a weakness of bureaucracy?",
        {
          Strength: [
            "The same rule for rich and poor",
            "Work goes on when an officer leaves",
            "Posts by exam and not by family",
          ],
          Weakness: [
            "A form counts more than the person",
            "Nobody feels responsible for a new case",
          ],
        },
        "Both sides come from the same features: rules, divided work and posts.",
      ),
      choice(
        rand,
        "Why did Weber call his list an ideal type?",
        [
          "It is a pure picture, with which we compare real offices",
          "It is the best form of office that ever really existed",
          "It is the form that every citizen would like to have",
          "It is a list of rules that each office has to sign",
        ],
        "Ideal means here: pure, as an idea. Weber did not say that it is perfect or that it exists in full.",
      ),
      order(
        rand,
        "Put the offices in order, from the top of the chart downwards.",
        [
          "Ministry in Dhaka",
          "Divisional commissioner",
          "Deputy commissioner of a district",
          "Upazila nirbahi officer",
        ],
        "The state is divided into divisions, these into districts, and these into upazilas.",
      ),
      choice(
        rand,
        rand.of([
          "In a club that began as equal friends, the same three people have now led it for fifteen years and decide alone. Which idea explains it?",
          "A union was founded for all workers. Now a small circle of leaders controls its money and news. Which idea explains it?",
        ]),
        [
          "Michels: the iron law of oligarchy",
          "Merton: goal displacement",
          "Weber: authority by tradition",
          "Ogburn: cultural lag",
        ],
        "Leaders of a large organization know more and control the news, so power gathers in a few hands.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is bureaucracy? Explain Max Weber's features of it, with examples from Bangladesh.",
      guide: [
        [
          1,
          "A formal organization with offices, hierarchy and written rules, described by Max Weber",
        ],
        [
          4,
          "Features: division of work, hierarchy, written rules and files, impersonality, posts by merit, office apart from private life",
        ],
        [
          1,
          "Examples, such as ministry, district and upazila, or civil service exams",
        ],
        [1, "It is an ideal type: a pure picture and no real office"],
      ],
    }),
    () => ({
      ask: "Bureaucracy is needed, and it is also a problem. Discuss. What role does informal organization play?",
      guide: [
        [
          2,
          "Needed: equal treatment, exact work, work that goes on when people change",
        ],
        [
          2,
          "Problem: red tape, goal displacement (Merton), rule by a few (Michels)",
        ],
        [
          2,
          "Informal organization: ties that nobody planned. It speeds up help and news, but can also protect wrong habits",
        ],
        [
          1,
          "Your own judgement with a remedy, such as online forms or a citizen's charter",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
