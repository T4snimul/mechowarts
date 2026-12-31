import {
  box,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, isA } from "./parts-cpp";
import { actor, dashedArrow, oval } from "./parts-software";

/**
 * The use case diagram of a bike app. `names` are the ovals from top to
 * bottom, first on the left and then on the right.
 */
const casesDrawing = (
  title: string,
  [first, second, extra]: string[],
  [always, pays, repairs]: string[],
  [user, payer, helper]: string[],
): Draw => [
  box(112, 16, 456, 390, [], { part: "system", tone: "action" }),
  text(340, 44, title, { part: "system", tone: "action" }),
  oval(216, 128, 86, 34, first, { part: "cases include" }),
  oval(216, 232, 86, 34, second, { part: "cases extend pay" }),
  oval(218, 354, 92, 34, extra, { part: "cases extend" }),
  oval(484, 128, 62, 34, always, { part: "cases include" }),
  oval(484, 232, 62, 34, pays, { part: "cases pay" }),
  oval(466, 354, 84, 34, repairs, { part: "cases" }),
  dashedArrow(305, 128, 418, 128, { part: "include" }),
  text(362, 104, "«include»", { part: "include", small: true }),
  dashedArrow(305, 232, 418, 232, { part: "pay" }),
  text(362, 208, "«include»", { part: "pay", small: true }),
  dashedArrow(216, 317, 216, 270, { part: "extend" }),
  text(234, 294, "«extend»", { part: "extend", small: true, at: "start" }),
  actor(54, 230, user, { part: "actors user" }),
  line(78, 262, 136, 146, { part: "links" }),
  line(80, 268, 131, 240, { part: "links" }),
  line(80, 280, 128, 336, { part: "links" }),
  actor(626, 120, payer, { part: "actors" }),
  line(600, 168, 546, 220, { part: "links" }),
  actor(626, 276, helper, { part: "actors" }),
  line(600, 324, 550, 343, { part: "links" }),
];
const bikes = casesDrawing(
  "bike app",
  ["rent bike", "return bike", "report fault"],
  ["log in", "pay", "repair bike"],
  ["Rider", "Bank", "Staff"],
);

/** A class with its three rooms. */
const rooms = (
  x: number,
  y: number,
  w: number,
  name: string,
  data: string[],
  acts: string[],
  part: string,
): Draw => {
  const h = (list: string[]) => list.length * 36 + 14;
  const row = (one: string, i: number, top: number, look: Look) =>
    text(x + 14, top + 25 + i * 36, one, { ...look, at: "start" });
  return [
    box(x, y, w, 50, name, { part: `${part} name` }),
    data.length
      ? [
          box(x, y + 50, w, h(data), [], { part: `${part} data` }),
          data.map((one, i) => row(one, i, y + 50, { part: `${part} data` })),
        ]
      : [],
    acts.length
      ? [
          box(x, y + 50 + (data.length ? h(data) : 0), w, h(acts), [], {
            part: `${part} acts`,
          }),
          acts.map((one, i) =>
            row(one, i, y + 50 + (data.length ? h(data) : 0), {
              part: `${part} acts`,
            }),
          ),
        ]
      : [],
  ];
};

const diamond = (x: number, y: number, look: Look & { fill?: boolean }) =>
  path(`M${x} ${y}l18 -11l18 11l-18 11z`, look);

const classes = [
  rooms(20, 30, 150, "Station", [], [], "station"),
  rooms(20, 262, 150, "Rider", [], [], "rider"),
  rooms(430, 20, 220, "Bike", ["- number", "# speed"], ["+ lock( )"], "bike"),
  rooms(430, 292, 220, "EBike", ["- battery"], [], "ebike"),
  diamond(172, 55, { part: "has" }),
  line(208, 55, 428, 55, { part: "has" }),
  text(240, 30, "0..1", { part: "has", small: true }),
  text(410, 30, "*", { part: "has", small: true }),
  line(172, 287, 300, 287, { part: "rents" }),
  path("M300 287V140H428", { part: "rents" }),
  text(204, 262, "0..1", { part: "rents", small: true }),
  text(394, 116, "0..1", { part: "rents", small: true }),
  text(284, 214, "rents", { part: "rents", at: "end" }),
  isA(540, 290, 540, 208, { part: "is", tone: "action" }),
];

const lesson: Lesson = {
  id: "uml-diagrams",
  course: "CSE 2187",
  title: "UML: use case and class diagrams",
  topics: ["Object Oriented Analysis and Design (using UML)"],
  asked:
    "In two of the eight finals, for 3 or 4 marks a part, and twice for 10 marks in class tests. Nearly always you draw and explain a use case diagram of some app.",
  recap: "write",
  stages: {
    family: {
      head: ["Diagram", "Shows"],
      rows: [
        ["Use case", "who does what"],
        ["Class", "classes and links"],
        ["Sequence", "messages in order"],
        ["Activity", "steps, decisions"],
        ["State", "life of one object"],
        ["Deployment", "what runs where"],
      ],
    },
    bikes: {
      label:
        "A use case diagram of a bike app. The rider rents, returns and reports a fault. Rent includes log in, return includes pay, and report fault extends return. The bank takes part in pay, and staff repairs bikes.",
      draw: bikes,
    },
    one: {
      label:
        "The class Bike with three rooms: its name on top, then its data, then its functions.",
      draw: [
        rooms(
          40,
          60,
          270,
          "Bike",
          ["- number: int", "# speed: float"],
          ["+ lock( )", "+ unlock( )"],
          "bike",
        ),
        text(360, 85, "name", { part: "name", at: "start" }),
        text(360, 153, "what it knows", { part: "data", at: "start" }),
        text(360, 239, "what it can do", { part: "acts", at: "start" }),
        text(40, 330, "- private", { part: "signs", at: "start" }),
        text(250, 330, "# protected", { part: "signs", at: "start" }),
        text(500, 330, "+ public", { part: "signs", at: "start" }),
      ],
    },
    classes: {
      label:
        "A class diagram. A station has many bikes, with an open diamond at the station. A rider has no bike or one, and a bike has no rider or one. EBike points to Bike with an open triangle: it is a bike.",
      draw: classes,
    },
    ends: {
      label:
        "Four kinds of lines. Plain: association. Open diamond: aggregation. Filled diamond: composition. Open triangle: inheritance.",
      draw: [
        line(30, 60, 250, 60, { part: "plain" }),
        text(290, 60, "knows: association", { part: "plain", at: "start" }),
        diamond(30, 150, { part: "open" }),
        line(66, 150, 250, 150, { part: "open" }),
        text(290, 150, "has: aggregation", { part: "open", at: "start" }),
        diamond(30, 240, { part: "filled", fill: true }),
        line(66, 240, 250, 240, { part: "filled" }),
        text(290, 240, "owns: composition", { part: "filled", at: "start" }),
        isA(30, 330, 250, 330, { part: "tri", tone: "action" }),
        text(290, 330, "is a: inheritance", {
          part: "tri",
          at: "start",
          tone: "action",
        }),
      ],
    },
    code: {
      steps: code(
        "class Bike {",
        "  int number;",
        "protected: float speed;",
        "public: void lock();",
        "};",
        "class EBike : public Bike {",
        "  int battery;",
        "};",
      ),
    },
    write: {
      steps: [
        "Box with the name of the system",
        "Who uses it? These are the actors",
        "What do they want? Ovals, each with a verb",
        "Plain lines from actors to ovals",
        "Always: include. Sometimes: extend",
        "One sentence for each actor",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "One language for all",
      lines: [
        {
          say: "An investor, a customer and a programmer look at one plan. Not all of them can read code, but all can read a drawing.",
          cue: "bikes",
        },
        {
          say: "UML, the unified modeling language, is a set of standard drawings. So everybody understands them in the same way.",
          text: "**UML**, the unified modeling language, is a set of standard drawings. So everybody understands them in the same way.",
          cue: "family",
        },
        {
          say: "Mistakes show up while they're still on paper. Two of the drawings you should be able to make: use case and class.",
          cue: "family:2",
        },
      ],
    },
    {
      id: "usecase",
      title: "The use case diagram",
      lines: [
        {
          say: "Take an app for sharing bikes. Draw the system as a box, with its name on top.",
          cue: "bikes:system",
        },
        {
          say: "Outside stand the actors. An actor uses the system or helps it: a person, or another system such as a bank.",
          text: "Outside stand the **actors**. An actor uses the system or helps it: a person, or another system such as a bank.",
          cue: "bikes:actors",
        },
        {
          say: "Inside are the use cases, as ovals. Each one is something that an actor wants to get done, so it starts with a verb.",
          text: "Inside are the **use cases**, as ovals. Each one is something that an actor wants to get done, so it starts with a verb.",
          cue: "bikes:cases",
        },
        {
          say: "A plain line joins an actor to each use case that they take part in.",
          cue: "bikes:links,actors",
        },
      ],
      stop: {
        question: "Which of these is a use case of the bike app?",
        choices: [
          "The bank",
          "Find a bike nearby",
          "The table of all bikes",
          "The green button on page two",
        ],
        answer: 1,
        because:
          "It is a goal of the rider, and it has a verb. The bank is an actor. A table and a button are only parts inside the system.",
      },
    },
    {
      id: "include",
      title: "Always or sometimes",
      lines: [
        {
          say: "Nobody can rent without logging in. So rent includes log in. The dashed arrow points to the part that is needed.",
          cue: "bikes:include",
        },
        {
          say: "A fault is reported only sometimes, when a bike comes back. So report fault extends return bike.",
          cue: "bikes:extend",
        },
        {
          say: "Look at the arrow. It points from the extra to the main use case. This is where most marks are lost.",
          cue: "bikes:extend",
        },
        {
          say: "Remember: include means always, and extend means sometimes.",
          cue: "bikes:include,extend",
        },
      ],
    },
    {
      id: "class",
      title: "The class diagram",
      lines: [
        {
          say: "A class diagram shows what the program is built of. A class is a box with three rooms: name, data and functions.",
          cue: "one:name,data,acts",
        },
        {
          say: "Minus means private, plus means public, and the hash sign means protected.",
          cue: "one:signs,data,acts",
        },
        {
          say: "A line joins classes that know each other. The numbers at its ends say how many. A rider has no bike, or one.",
          cue: "classes:rents,rider,bike",
        },
        {
          say: "The open triangle means is a. An e-bike is a bike, so the arrow points up to the base class.",
          cue: "classes:is,ebike,bike",
        },
        {
          say: "In C plus plus, the triangle turns into a colon and the name of the base.",
          text: "In C++, the triangle turns into a colon and the name of the base.",
          cue: "code:6",
        },
        {
          say: "The open diamond stands at the whole. A station has bikes, but they can live without it.",
          cue: "classes:has,station,bike",
        },
        {
          say: "When the parts die with the whole, fill the diamond. An order owns its lines, for example.",
          cue: "ends:open,filled",
        },
      ],
      stop: {
        question:
          "A house has rooms. When the house is torn down, its rooms are gone too. Which sign stands at the house?",
        choices: [
          "An open triangle",
          "An open diamond",
          "A filled diamond",
          "No sign, only a line",
        ],
        answer: 2,
        because:
          "The parts can't live without the whole. This is composition, and its diamond is filled.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Read the story twice. People and other systems become actors, and their verbs become use cases.",
          cue: "write:3",
        },
        {
          say: "Draw the lines, and add at least one include and one extend, with the right arrows.",
          cue: "write:5",
        },
        {
          say: "Then explain it: one sentence for each actor. The drawing alone rarely earns all the marks.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [system, people, goals] = rand.of([
      [
        "a cinema app",
        ["Visitor", "Card company"],
        ["Book a seat", "Cancel a ticket", "Choose a film"],
      ],
      [
        "a hospital app",
        ["Patient", "Doctor"],
        ["Make an appointment", "See test results", "Write a prescription"],
      ],
      [
        "a cloud printer",
        ["Student", "Technician"],
        ["Print a file", "Pay for pages", "Refill the paper"],
      ],
    ]);
    const grippers = rand.of([4, 6, 8]);
    const fingers = rand.of([3, 4, 5]);
    return [
      sort(
        rand,
        `Actor or use case? The system is ${system}.`,
        { Actor: people, "Use case": goals },
        "Actors are somebody, or another system. Use cases are something to get done, so they start with a verb.",
      ),
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "Every order in a shop needs a payment. How do you draw this?",
            [
              "Dashed arrow from “order” to “pay”, «include»",
              "Dashed arrow from “pay” to “order”, «extend»",
              "Dashed arrow from “pay” to “order”, «include»",
              "Plain line between “order” and “pay”",
            ],
            "It happens always, so it's include. The arrow points to what is included.",
          ],
          [
            "While paying, a customer can use a gift card, but few do. How do you draw this?",
            [
              "Dashed arrow from “use gift card” to “pay”, «extend»",
              "Dashed arrow from “pay” to “use gift card”, «extend»",
              "Dashed arrow from “pay” to “use gift card”, «include»",
              "Plain line between “pay” and “use gift card”",
            ],
            "It happens only sometimes, so it's extend. The arrow starts at the extra, and points to the main use case.",
          ],
        ]),
      ),
      sort(
        rand,
        "Which link is it?",
        {
          Inheritance: ["A drone is a robot"],
          Composition: [
            rand.of([
              "A book owns its pages",
              "An invoice owns its lines",
              "A chess board owns its squares",
            ]),
          ],
          Aggregation: [
            rand.of([
              "A team has players, who can join another team",
              "A library has readers, who can move to another one",
            ]),
          ],
          Association: ["A teacher gives a mark to a student"],
        },
        "“Is a” means inheritance. Parts that die with the whole mean composition, parts that live on mean aggregation. All other links are plain associations.",
      ),
      number(
        `In a class diagram, a filled diamond stands at \`Gripper\`, and “2..${fingers}” at \`Finger\`. A factory has ${grippers} grippers. What is the largest number of finger objects?`,
        grippers * fingers,
        "fingers",
        `The numbers say 2 to ${fingers} fingers for each gripper. So at most $${grippers} \\times ${fingers} = ${grippers * fingers}$.`,
        0.5,
      ),
      order(
        rand,
        "Put the work on a use case diagram in order.",
        [
          "Draw the box of the system",
          "Place the actors outside",
          "Write the use cases in ovals",
          "Join actors and use cases with lines",
          "Add include and extend",
        ],
        "First the border, then who, then what. The dashed arrows come last, because they join use cases that are already there.",
      ),
      choice(
        rand,
        rand.of([
          "You want to show which message is sent first, and which one answers it. Which diagram do you draw?",
          "A sensor calls a controller, and the controller calls a motor. Which diagram shows this order best?",
        ]),
        [
          "Sequence diagram",
          "Class diagram",
          "Use case diagram",
          "Deployment diagram",
        ],
        "Only the sequence diagram has time in it, running from top to bottom. The class diagram shows the structure, without any order.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define a use case diagram. Draw and explain one for an app that shares washing machines in a hostel: users book a machine and collect their clothes, and sometimes report a fault. A mobile bank takes the money, and a worker repairs the machines.",
      guide: [
        [
          1,
          "A UML diagram that shows the actors, the use cases of a system, and how they are joined. It shows what the system does, and not how",
        ],
        [
          1,
          "The box with its name, actors outside, use cases with verbs inside, and plain lines between them",
        ],
        [
          1,
          "«include» for what is always needed, such as booking to log in. «extend» for the extra, such as report fault to collect clothes",
        ],
        [
          1,
          "One sentence for each actor: the user books and collects, the bank takes part in paying, the worker repairs",
        ],
      ],
      figure: {
        label: "The use case diagram of the washing app.",
        draw: casesDrawing(
          "washing app",
          ["book", "collect", "report fault"],
          ["log in", "pay", "repair"],
          ["User", "Bank", "Worker"],
        ),
      },
    }),
    () => ({
      ask: "How does UML help to design software? Explain it with the class diagram of a small example.",
      guide: [
        [
          1,
          "Standard drawings that customers, designers and programmers read in the same way, so that mistakes are found before the code",
        ],
        [
          1,
          "A class diagram with names, data and functions, and `-`, `#` or `+` in front of them",
        ],
        [
          1,
          "At least two links with their signs and numbers, such as “is a” and “has”. From there to C++ code it's a small step",
        ],
      ],
      figure: {
        label: "Station, Bike, EBike and Rider with their links.",
        draw: classes,
      },
    }),
  ],
  past: {
    test: [
      "5f903378-eb30-4f31-9fec-4f2aa2b7f674",
      "c1179a0a-f5a0-4221-baca-68a5afe9df25",
    ],
    final: [
      "82aa4962-17b4-49bc-905e-8ed7ce492317",
      "8b937675-868c-4c63-8873-6a40c659a68b",
      "c1d783e1-a726-43a0-8439-79e5a268019d",
      "2f30c31e-e2f4-4ce2-8215-0c8a5f5c67f6",
    ],
  },
};
export default lesson;
