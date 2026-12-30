import {
  box,
  circle,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-software";

/** The cost of quality and its parts, each with examples below. */
const tree: Draw = [
  box(210, 16, 260, 60, "cost of quality"),
  path("M340 76v26M110 132V102H570V132M340 102v30"),
  box(16, 132, 188, 60, "prevention", { part: "prevention" }),
  box(246, 132, 188, 60, "appraisal", { part: "appraisal" }),
  box(476, 132, 188, 60, "failure", { part: "failure" }),
  text(110, 226, "planning", { part: "prevention", small: true }),
  text(110, 258, "training", { part: "prevention", small: true }),
  text(340, 226, "inspection", { part: "appraisal", small: true }),
  text(340, 258, "tests", { part: "appraisal", small: true }),
  path("M570 192v98M420 316V290H588V316", { part: "failure" }),
  box(346, 316, 150, 56, "internal", { part: "failure" }),
  box(514, 316, 150, 56, "external", { part: "failure", tone: "action" }),
  text(420, 398, "repair", { part: "failure", small: true }),
  text(588, 398, "returns", { part: "failure", small: true, tone: "action" }),
];

/** Who talks with whom in the three teams of Mantei. */
const teams: Draw = (() => {
  const people = (spots: number[][], look: Look, first?: Look): Draw =>
    spots.map(([x, y], i) => circle(x, y, 15, [], i || !first ? look : first));
  const links = (
    spots: number[][],
    pairs: [number, number][],
    look: Look,
  ): Draw =>
    pairs.map(([i, j]) => {
      const [[x1, y1], [x2, y2]] = [spots[i], spots[j]];
      const far = Math.hypot(x2 - x1, y2 - y1);
      const [dx, dy] = [((x2 - x1) / far) * 17, ((y2 - y1) / far) * 17];
      return line(x1 + dx, y1 + dy, x2 - dx, y2 - dy, look);
    });
  const ring = [0, 1, 2, 3, 4].map((i) => {
    const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    return [112 + 82 * Math.cos(angle), 158 + 82 * Math.sin(angle)];
  });
  const all = ring.flatMap((_, i) =>
    ring.slice(i + 1).map((_, j): [number, number] => [i, i + 1 + j]),
  );
  const groups = [
    [340, 60],
    [285, 140],
    [395, 140],
    [255, 230],
    [315, 230],
    [365, 230],
    [425, 230],
  ];
  const star = [
    [568, 60],
    [488, 220],
    [528, 220],
    [568, 220],
    [608, 220],
    [648, 220],
  ];
  return [
    links(ring, all, { part: "dd" }),
    people(ring, { part: "dd" }),
    links(
      groups,
      [
        [0, 1],
        [0, 2],
        [1, 3],
        [1, 4],
        [3, 4],
        [2, 5],
        [2, 6],
        [5, 6],
      ],
      { part: "cd" },
    ),
    people(groups, { part: "cd" }, { part: "cd", tone: "action" }),
    links(
      star,
      [
        [0, 1],
        [0, 2],
        [0, 3],
        [0, 4],
        [0, 5],
      ],
      { part: "cc" },
    ),
    people(star, { part: "cc" }, { part: "cc", tone: "action" }),
    [
      ["democratic", "decentralized", 112, "dd"],
      ["controlled", "decentralized", 340, "cd"],
      ["controlled", "centralized", 568, "cc"],
    ].map(([one, two, x, part]) => [
      text(Number(x), 300, String(one), { part: String(part), small: true }),
      text(Number(x), 332, String(two), { part: String(part), small: true }),
    ]),
    text(340, 20, "leader", { part: "cd", tone: "action", small: true }),
    text(568, 20, "leader", { part: "cc", tone: "action", small: true }),
  ];
})();

const lesson: Lesson = {
  id: "software-quality",
  course: "CSE 2187",
  title: "Software quality and the team",
  topics: ["Support Processes and Software Quality"],
  asked:
    "The cost of quality came in four of the eight finals, for 3 to 5 marks. The team, its players and the four P's came in six finals, for 3 to 6 marks.",
  recap: "write",
  stages: {
    late: {
      head: ["Fault found in", "Relative cost"],
      rows: [
        ["Requirements", "1"],
        ["Design", "3 to 6"],
        ["Coding", "10"],
        ["Tests by the developers", "15 to 40"],
        ["Test of the whole system", "30 to 70"],
        ["Use by the customer", "40 to 1000"],
      ],
    },
    both: {
      head: ["Quality control", "Quality assurance"],
      rows: [
        ["Checks the product", "Checks the way of working"],
        ["Reviews, inspections, tests", "Plans, audits, reports"],
        ["Finds faults", "Sees that faults get prevented"],
      ],
    },
    group: {
      points: [
        "Writes the plan for quality",
        "Helps to choose the process",
        "Reviews if the team follows it",
        "Audits some of the results",
        "Records each deviation, until it's solved",
        "Reports to the management",
      ],
    },
    tree: {
      label:
        "A tree. The cost of quality splits into prevention, appraisal and failure. Failure splits into internal and external.",
      draw: tree,
    },
    measures: {
      head: ["Quality", "What you measure"],
      rows: [
        ["Correctness", "defects per KLOC"],
        ["Maintainability", "mean time to change"],
        ["Integrity", "attacks it withstands"],
        ["Usability", "time to learn it, work done with it"],
      ],
    },
    ps: {
      head: ["The four P's", "What the manager does"],
      rows: [
        ["People", "finds, trains and leads them"],
        ["Product", "fixes the scope first"],
        ["Process", "chooses the model and the steps"],
        ["Project", "plans it and watches it"],
      ],
    },
    players: {
      head: ["Player", "Role"],
      rows: [
        ["Senior manager", "sets the business goals"],
        ["Project manager", "plans, motivates, controls"],
        ["Practitioner", "designs, codes, tests"],
        ["Customer", "says what is needed"],
        ["End user", "works with it"],
      ],
    },
    leader: {
      points: [
        "**M**otivation: people do their best",
        "**O**rganization: from the idea to the product",
        "**I**deas: room for something new",
        "And: solves problems, takes charge, rewards, builds the team",
      ],
    },
    teams: {
      label:
        "Three teams. Democratic: five people, each joined to all others. Controlled decentralized: a leader, two group leaders and their groups. Controlled centralized: a leader, and each member is joined only to the leader.",
      draw: teams,
    },
    factors: {
      head: ["Factor", "Centralized", "Democratic"],
      rows: [
        ["Difficulty", "low", "high"],
        ["Size", "large", "small"],
        ["Team lasts", "short", "long"],
        ["Modularity", "high", "low"],
        ["Reliability", "high", "lower"],
        ["Date", "strict", "loose"],
        ["Talking", "little", "much"],
      ],
    },
    coordinate: {
      head: ["Coordination", "For example"],
      rows: [
        ["Formal, impersonal", "documents, schedules"],
        ["Formal, interpersonal", "reviews, inspections"],
        ["Informal", "group meetings"],
        ["Electronic", "e-mail, video calls"],
        ["Network", "advice from outside the team"],
      ],
    },
    write: {
      steps: [
        "Cost of quality: definition and tree",
        "Two examples for each kind",
        "Assurance: the group and its six duties",
        "$DRE = E/(E + D)$, near 1 when $D \\to 0$",
        "Four P's, five players, one sentence each",
        "Teams: three small drawings, and when each fits",
      ],
    },
  },
  scenes: [
    {
      id: "early",
      title: "Catch it early",
      lines: [
        {
          say: "A wrong sentence in the requirements takes a minute to correct. In a robot that is sold, the same fault costs a fortune.",
          cue: "late",
        },
        {
          say: "Quality control compares each result with what was asked. Assurance looks at the way of working.",
          text: "**Quality control** compares each result with what was asked. **Assurance** looks at the way of working.",
          cue: "both",
        },
        {
          say: "An independent group does this. It plans, reviews and audits, and it reports to the management.",
          cue: "group",
        },
      ],
    },
    {
      id: "cost",
      title: "What quality costs",
      lines: [
        {
          say: "Everything that is spent for quality, or because it is missing, is the cost of quality.",
          text: "Everything that is spent for quality, or because it is missing, is the **cost of quality**.",
          cue: "tree",
        },
        {
          say: "Prevention stops faults before they are made: planning, reviews and training.",
          cue: "tree:prevention",
        },
        {
          say: "Appraisal looks at what is made: inspections and tests.",
          cue: "tree:appraisal",
        },
        {
          say: "Failure is the price of a fault. Before the delivery it's internal, such as a repair. After it, it's external, such as returns and help lines.",
          cue: "tree:failure",
        },
      ],
      stop: {
        question:
          "Your team tests a new version for a week and finds nothing. Which cost is this week?",
        choices: [
          "Prevention",
          "Appraisal",
          "Internal failure",
          "No cost of quality",
        ],
        answer: 1,
        because:
          "Testing is appraisal, whatever it finds. Failure costs start when a fault has to be repaired.",
      },
    },
    {
      id: "measure",
      title: "How good is it?",
      lines: [
        {
          say: "How well do you catch faults? The defect removal efficiency compares the errors found before the delivery with the defects found after it.",
          text: "How well do you catch faults? The **defect removal efficiency** compares the errors $E$ found before the delivery with the defects $D$ found after it.",
          cue: "tree:appraisal,failure",
          formula: "DRE = \\dfrac{E}{E + D}",
        },
        {
          say: "With ninety errors and ten defects, it's zero point nine. The ideal is one, and you come near it when hardly a defect gets through.",
          cue: "tree:appraisal,failure",
          formula: "DRE = \\dfrac{90}{90 + 10} = 0.9",
        },
        {
          say: "Quality itself has four measures. It's correct, easy to change, safe from attacks, and easy to use.",
          cue: "measures",
          formula: "",
        },
      ],
    },
    {
      id: "people",
      title: "Who makes it good?",
      lines: [
        {
          say: "Managing a project means four P's: people, product, process and project. People come first.",
          cue: "ps",
        },
        {
          say: "Five players take part. The customer orders the software, and the end user works with it. They can be different people.",
          cue: "players",
        },
        {
          say: "The leader motivates, organizes, and leaves room for ideas. This is the MOI model.",
          cue: "leader",
        },
      ],
    },
    {
      id: "teams",
      title: "Three kinds of team",
      lines: [
        {
          say: "Mantei describes three teams. In the democratic one, nobody leads for long, and all talk with all. Good for hard problems.",
          cue: "teams:dd",
        },
        {
          say: "In the centralized one, all goes through the leader. That's quick, when the work is simple and splits well.",
          cue: "teams:cc",
        },
        {
          say: "The third one is between them: a leader, and groups that solve their problems together.",
          cue: "teams:cd",
        },
        {
          say: "Seven factors decide, such as how hard the work is, how well it splits, and how strict the date is.",
          cue: "factors",
        },
        {
          say: "Every team has to coordinate. Kraul and Streeter found five ways, from documents to advice from outside.",
          cue: "coordinate",
        },
      ],
      stop: {
        question:
          "Nobody knows yet how to solve the problem, and its parts hang closely together. Which team fits?",
        choices: [
          "Controlled centralized",
          "Any team, if it's large",
          "Democratic decentralized",
          "One person alone",
        ],
        answer: 2,
        because:
          "Hard problems and parts that can't be split need a lot of talk, and there everybody talks with everybody. It takes more time, though.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the cost of quality, define it, draw the tree, and give two examples for each kind.",
          cue: "write:2",
        },
        {
          say: "For assurance, say what the group does. For the removal of defects, write the formula, and when it comes near one.",
          cue: "write:4",
        },
        {
          say: "For people, name the P's or the players with one sentence each. Teams get three small drawings.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [errors, defects] = rand.of([
      [184, 16],
      [135, 15],
      [228, 12],
      [102, 18],
    ]);
    const [found, wish, most] = rand.of([
      [171, 0.95, 9],
      [138, 0.92, 12],
      [126, 0.9, 14],
    ]);
    const [threat, security] = rand.of([
      [0.3, 0.9],
      [0.2, 0.75],
      [0.5, 0.96],
    ]);
    return [
      number(
        `The team finds ${errors} errors before the delivery, and the users report ${defects} defects after it. Find the DRE.`,
        errors / (errors + defects),
        "",
        `$DRE = ${errors} / (${errors} + ${defects}) = ${tidy(errors / (errors + defects), 3)}$. Only the errors found before the delivery stand on top.`,
        1,
      ),
      number(
        `A team finds ${found} errors before the delivery. The DRE has to be ${wish}. How many defects may reach the users at most?`,
        most,
        "defects",
        `$${found} / (${found} + D) = ${wish}$, so $D = ${found}/${wish} - ${found} = ${most}$.`,
        1,
      ),
      sort(
        rand,
        "Which part of the cost of quality is it?",
        {
          Prevention: [
            rand.of([
              "A course about safe programming",
              "Planning the quality work",
            ]),
          ],
          Appraisal: [
            rand.of([
              "A week of testing before the release",
              "Inspecting finished modules",
            ]),
          ],
          "Internal failure": [
            rand.of([
              "Repairing a fault that a test has found",
              "Working out why a test failed",
            ]),
          ],
          "External failure": [
            rand.of([
              "A help line for angry customers",
              "Replacing units that customers sent back",
            ]),
          ],
        },
        "Prevention comes before the fault, appraisal looks for it, and failure pays for it. The delivery separates internal from external.",
      ),
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "What does the quality assurance group do, and not the programmers in their quality control?",
            [
              "Audits whether the team follows its process",
              "Tests its own module",
              "Repairs a fault",
              "Compares its own code with the design",
            ],
            "Assurance looks at the way of working, and it's independent of the team. The other three belong to making or checking the product.",
          ],
          [
            "What brings the DRE closer to 1?",
            [
              "Fewer defects that reach the users",
              "Delivering earlier, with less testing",
              "Counting only what the users report",
              "Writing more lines of code",
            ],
            "$DRE = E/(E + D)$. It's 1 only when $D = 0$, so nothing gets through to the users.",
          ],
        ]),
      ),
      sort(
        rand,
        rand.of([
          "A software company makes an app for a hospital. Who is who?",
          "A hospital orders an app from a software company. Which player is it?",
        ]),
        {
          "Senior manager": ["The head of the software company"],
          "Project manager": ["The one who plans the work of the team"],
          Practitioner: [
            rand.of(["The programmer of the app", "The tester of the app"]),
          ],
          Customer: ["The office of the hospital that orders it"],
          "End user": [
            rand.of([
              "The nurse who opens it every day",
              "The doctor who looks up patients in it",
            ]),
          ],
        },
        "The customer decides what is made. The end user works with it, and is often somebody else.",
      ),
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "The work is simple and large, splits into clear modules, and has a fixed date. Which team fits best?",
            [
              "Controlled centralized",
              "Democratic decentralized",
              "A new team each week",
              "A team without any leader",
            ],
            "Clear modules need little talk, and a leader who decides is quick. A democratic team would need more time.",
          ],
          [
            "Which is a formal way to coordinate, between people?",
            [
              "An inspection of the design",
              "The schedule on the wall",
              "A chat during lunch",
              "Advice from a friend in another company",
            ],
            "Reviews and inspections are formal and interpersonal. A schedule is formal but impersonal, a chat is informal, and the friend belongs to your network.",
          ],
        ]),
      ),
      number(
        `An attack of one kind comes with a probability of ${threat} in a given time. The software stops it with a probability of ${security}. How big is the integrity for this kind of attack?`,
        1 - threat * (1 - security),
        "",
        `Integrity $= 1 - \\text{threat} \\times (1 - \\text{security}) = 1 - ${threat} \\times ${tidy(1 - security)} = ${tidy(1 - threat * (1 - security), 3)}$. It's low only when attacks are likely and seldom stopped.`,
        0.5,
      ),
    ];
  },
  written: [
    (rand) => {
      const [thing, before, after] = rand.of([
        [
          "a ticket machine",
          "correcting the wrong price before the machines are set up",
          "sending somebody to every station",
        ],
        [
          "a small drone",
          "correcting the landing code and testing it again",
          "taking back drones that have crashed",
        ],
        [
          "a blood pressure meter",
          "changing the display code before the sale",
          "calling back all meters that were sold",
        ],
      ]);
      return {
        ask: `Define quality control and the cost of quality. Classify the cost of quality, with examples from the software of ${thing}.`,
        guide: [
          [
            1,
            "Quality control: reviews, inspections and tests that compare every work product with its specification, and give feedback to the process",
          ],
          [
            1,
            "Cost of quality: all costs of reaching quality, and of the work that is needed because quality is missing",
          ],
          [
            1,
            "Prevention: quality planning, formal technical reviews, training, test equipment. Appraisal: inspection within and between processes, testing",
          ],
          [
            2,
            `Failure, internal: a fault found before the delivery, such as ${before}. External: found after it, such as ${after}`,
          ],
        ],
        figure: {
          label:
            "The cost of quality splits into prevention, appraisal and failure, and failure into internal and external.",
          draw: tree,
        },
      };
    },
    (rand) => {
      const [app, order, use] = rand.of([
        [
          "controls the lifts of a hospital",
          "the administration of the hospital",
          "nurses, patients and visitors",
        ],
        [
          "counts the stock of a store for spare parts",
          "the owner of the store",
          "the people who sell there",
        ],
        [
          "leads drivers to a free place in a car park",
          "the operator of the car park",
          "the drivers",
        ],
      ]);
      return {
        ask: `A small company gets an order for software that ${app}. Name the players of this project with their roles. Then describe the three ways to organize its team.`,
        guide: [
          [
            1,
            "Senior manager: the head of the company, who sets the business goals. Project manager: plans, motivates, organizes and controls the team",
          ],
          [
            1,
            "Practitioners: the engineers and programmers, who design, code and test",
          ],
          [1, `Customer: ${order}, who says what is needed. End users: ${use}`],
          [
            2,
            "Democratic decentralized: no permanent leader, decisions together, for hard problems. Controlled decentralized: a leader and groups with group leaders. Controlled centralized: the leader solves and coordinates, talk runs up and down, for simple work that splits well",
          ],
          [
            1,
            "Your choice with a reason, such as controlled centralized, because the parts are known and the date is fixed",
          ],
        ],
        figure: {
          label:
            "Three teams: everybody joined to everybody, a leader with two groups, and a leader joined to each member.",
          draw: teams,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "2e62acea-0c92-4502-aee9-f765be699b8b",
      "d92b3550-ff52-486c-9f3e-f41108585781",
      "560a123b-2c4b-46fe-9f6f-5d44d67e4ffb",
      "388960ba-40d3-4d41-9599-4d1c00193915",
      "33cd7567-e94a-44e5-9753-e54b1bbe1831",
      "f42661b9-ed2a-4178-a69d-35a6d9c455a4",
    ],
  },
};
export default lesson;
