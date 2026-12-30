import { arrow, box, chain, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** The document in the middle, and the four who work with it. */
const readers = [
  path("M245 110H405L435 140V310H245zM405 110V140H435", {
    part: "srs",
    tone: "action",
  }),
  text(340, 215, "SRS", { part: "srs", tone: "action" }),
  box(20, 40, 170, 80, "customer", { part: "customer" }),
  arrow(168, 124, 239, 160, { part: "customer" }),
  box(490, 40, 170, 80, "designer", { part: "designer" }),
  arrow(441, 160, 512, 124, { part: "designer" }),
  box(20, 300, 170, 80, "manager", { part: "manager" }),
  arrow(239, 262, 168, 296, { part: "manager" }),
  box(490, 300, 170, 80, "tester", { part: "tester" }),
  arrow(441, 262, 512, 296, { part: "tester" }),
];

const lesson: Lesson = {
  id: "software-requirements",
  course: "CSE 2187",
  title: "Requirements, SRS and scope",
  topics: ["Software Requirements", "Software specification"],
  asked:
    "Rarely: in two of the eight finals, for 3 and 4 marks. One asked what an SRS is and what it's for, the other what software scope means.",
  recap: "write",
  stages: {
    vague: {
      label:
        "On the left a wish: close fast. On the right a requirement: close in 0.4 seconds. Between them stands the question how fast.",
      draw: [
        box(20, 150, 210, 110, ["the gripper", "closes fast"], {
          part: "wish",
        }),
        arrow(235, 205, 435, 205, { part: "ask", tone: "action" }),
        text(335, 172, "how fast?", { part: "ask", tone: "action" }),
        box(440, 150, 220, 110, ["it closes", "within 0.4 s"], {
          part: "clear",
        }),
        text(125, 298, "a wish", { part: "wish" }),
        text(550, 298, "a requirement", { part: "clear" }),
      ],
    },
    kinds: {
      head: ["Functional", "Non-functional"],
      rows: [
        ["Stops when the tank is full", "Reacts within 2 seconds"],
        ["Sends a message when it is empty", "Runs 30 days without stop"],
        ["Shows the level on a phone", "Only the owner can open it"],
      ],
    },
    way: {
      label:
        "Four steps in a row: ask, analyse, write, check. An arrow leads back from checking to asking.",
      draw: [
        chain(["ask", "analyse", "write", "check"], { y: 160, h: 90, gap: 36 }),
        path("M600 210V290H80V214M71 228L80 212L89 228", {
          part: "back",
          tone: "action",
        }),
        text(340, 322, "something is missing", {
          part: "back",
          tone: "action",
        }),
      ],
    },
    readers: {
      label:
        "The SRS, a document in the middle. The customer gives into it. The designer, the tester and the manager take from it.",
      draw: readers,
    },
    contents: {
      steps: [
        "Purpose and scope",
        "Users and surroundings",
        "Functions, one by one",
        "Interfaces to people and other systems",
        "Speed, safety and other limits",
        "How it will be tested and accepted",
      ],
    },
    scope: {
      points: [
        "Functions: what it does, and what it doesn't",
        "Performance: how fast, how much",
        "Constraints: hardware, memory, money",
        "Interfaces: what it is connected to",
        "Reliability: how seldom it may fail",
      ],
    },
    write: {
      steps: [
        "SRS: what the software has to do, agreed and complete",
        "Four who need it: customer, designer, tester, manager",
        "What, never how",
        "Scope: functions, performance, constraints, interfaces, reliability",
        "Planning: estimate people, cost and time",
      ],
    },
  },
  scenes: [
    {
      id: "clear",
      title: "From a wish to a requirement",
      lines: [
        {
          say: "A customer says: the gripper has to close fast. For them that may be two seconds. For you it's a blink.",
          cue: "vague:wish",
        },
        {
          say: "Nobody can test such a sentence. So ask how fast, and write down a number.",
          cue: "vague:ask",
        },
        {
          say: "Now it is a requirement: a clear statement of what the software must do, or how well. Somebody can check it.",
          text: "Now it is a **requirement**: a clear statement of what the software must do, or how well. Somebody can check it.",
          cue: "vague:clear",
        },
      ],
    },
    {
      id: "kinds",
      title: "Two kinds",
      lines: [
        {
          say: "Take the software of a water pump. Functional requirements say what it does, such as stopping when the tank is full.",
          cue: "kinds:1",
        },
        {
          say: "Non-functional ones say how well it does it: how fast, how safe, how reliable, and under which limits.",
          cue: "kinds",
        },
      ],
      stop: {
        question: "Which of these can be tested as it stands?",
        choices: [
          "The app is easy to use",
          "The pump reacts as fast as possible",
          "The pump stops within 2 seconds",
          "The screen looks modern",
        ],
        answer: 2,
        because:
          "Only this one has a limit that you can measure. The others mean something different to everybody who reads them.",
      },
    },
    {
      id: "way",
      title: "How you get them",
      lines: [
        {
          say: "First ask. Talk with users and watch them at work, because they forget to say what is normal for them.",
          cue: "way:1",
        },
        {
          say: "Analyse the wishes: sort them, and look for gaps and contradictions.",
          cue: "way:2",
        },
        {
          say: "Write them down, and let the customer check them. If something is missing, start again.",
          cue: "way:3,4,back",
        },
      ],
    },
    {
      id: "srs",
      title: "The SRS",
      lines: [
        {
          say: "The result is one document, the software requirements specification, or SRS. It is what customer and developer agree on.",
          text: "The result is one document, the **software requirements specification**, or SRS. It is what customer and developer agree on.",
          cue: "readers:srs,customer",
        },
        {
          say: "The designer builds from it. The tester makes a test for each requirement. The manager estimates cost and time.",
          cue: "readers:designer,tester,manager",
        },
        {
          say: "It says what the software does, and never how. The how belongs in the design.",
          cue: "contents:3",
        },
        {
          say: "These are its usual chapters. It should be complete, clear, free of contradictions, and easy to change.",
          cue: "contents",
        },
      ],
      stop: {
        question: "Which sentence does not belong in an SRS?",
        choices: [
          "The list is sorted with quicksort",
          "The list is sorted by name",
          "The list appears within 1 second",
          "The list can be printed",
        ],
        answer: 0,
        because:
          "Which algorithm sorts is a decision of the design. The customer only cares that the list is sorted, and how fast.",
      },
    },
    {
      id: "scope",
      title: "The scope",
      lines: [
        {
          say: "Before a plan comes the scope. It draws the border: what the software will do, and what it won't.",
          text: "Before a plan comes the **scope**. It draws the border: what the software will do, and what it won't.",
          cue: "scope:1",
        },
        {
          say: "It names functions, performance, constraints, interfaces and reliability.",
          cue: "scope",
        },
        {
          say: "With it a manager can plan. The aim of planning is a sensible estimate of people, cost and time.",
          cue: "write:5",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what the SRS is, and then who uses it for what. Four users give you four purposes.",
          cue: "write:2",
        },
        {
          say: "Add that it says what, and never how, with one requirement as an example.",
          cue: "write:3",
        },
        {
          say: "For scope, give its five parts, and say that every estimate starts from them.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const seconds = rand.of([2, 3, 5]);
    const people = rand.of([50, 100, 200]);
    const machine = rand.of([
      ["lift", "Opens the door at each floor", "Calls for help by a button"],
      ["ticket machine", "Prints a ticket", "Gives change back"],
      ["parking gate", "Opens after payment", "Counts the free places"],
    ]);
    return [
      sort(
        rand,
        `The software of a ${machine[0]}: functional or non-functional?`,
        {
          Functional: [machine[1], machine[2]],
          "Non-functional": [
            `Answers within ${seconds} seconds`,
            `Serves ${people} people in an hour`,
            "Loses no data when the power fails",
          ],
        },
        "Functional ones are things it does. The others say how fast, how much or how safely it does them.",
      ),
      choice(
        rand,
        rand.of([
          "A customer writes: “The report must come quickly.” What is the best requirement?",
          "“The report must come quickly.” Which sentence belongs in the SRS instead?",
        ]),
        [
          `The report is ready within ${seconds} seconds`,
          "The report comes as quickly as possible",
          "The report is written by a fast algorithm",
          "The report comes quicker than before",
        ],
        "It has a number, so a test can say yes or no. An algorithm would already be part of the design.",
      ),
      order(
        rand,
        "Put the steps to an SRS in order.",
        [
          "Ask customers and watch users",
          "Sort the wishes and find contradictions",
          "Write the requirements down",
          "Let the customer check them",
        ],
        "The books call these steps elicitation, analysis, specification and validation.",
      ),
      sort(
        rand,
        "SRS or design?",
        {
          SRS: [
            "Only a doctor can open a patient's file",
            rand.of([
              "The alarm starts at 80 degrees",
              "A receipt is sent after each payment",
            ]),
          ],
          Design: [
            "The data is kept in a linked list",
            rand.of([
              "Three classes share the work",
              "The module `Timer` calls `Alarm`",
            ]),
          ],
        },
        "The SRS says what the user gets. How the program is built inside comes later, in the design.",
      ),
      choice(
        rand,
        rand.of([
          "Why does a tester need the SRS?",
          "What does the SRS give to a tester?",
        ]),
        [
          "Each requirement tells what a test must show",
          "It shows which lines of code have errors",
          "It names the person who wrote each module",
          "It lists the errors of the last version",
        ],
        "A test compares what the software does with what it should do. The SRS says what it should do.",
      ),
      choice(
        rand,
        "What is the objective of software project planning?",
        [
          "Sensible estimates of resources, cost and schedule",
          "A complete design before the coding starts",
          "A proof that the software has no errors",
          "A list of all classes and functions",
        ],
        "Planning gives the manager a frame for such estimates. It starts from the scope, and it's updated while the project runs.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a software requirements specification? Which purposes does it serve?",
      guide: [
        [
          1,
          "A document that says completely and clearly what the software has to do, with its limits and interfaces, and without how it is built",
        ],
        [
          1,
          "It is the agreement between customer and developer, and the base for changes later",
        ],
        [
          1,
          "It is the base for the design, for the tests, and for estimates of cost and time",
        ],
      ],
      figure: {
        label: "The SRS and the four who work with it.",
        draw: readers,
      },
    }),
    () => ({
      ask: "What does software scope mean? What is the objective of project planning?",
      guide: [
        [
          1,
          "Scope: a clear description of what the software will do, and where its border lies",
        ],
        [
          1,
          "It covers functions, performance, constraints, interfaces and reliability",
        ],
        [
          1,
          "Planning: a frame in which the manager can make sensible estimates of resources, cost and schedule",
        ],
        [
          1,
          "They are made at the start, within limited time, and updated as the project goes on",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "e498b696-015d-40a0-b184-2c05debb2ec6",
      "3a9cbc51-f627-4d71-8854-85baaae87aff",
    ],
  },
};
export default lesson;
