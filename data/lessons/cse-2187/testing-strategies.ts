import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { oval } from "./parts-software";

/** Wish, specification and software, and what is compared with what. */
const twice = [
  box(20, 150, 170, 100, ["what the", "user needs"], { part: "need" }),
  box(255, 150, 170, 100, ["specifi-", "cation"], { part: "spec" }),
  box(490, 150, 170, 100, ["software"], { part: "soft" }),
  path("M560 254V310H350V258M341 272L350 256L359 272", {
    part: "verify",
    tone: "action",
  }),
  text(455, 342, "verification", { part: "verify", tone: "action" }),
  path("M590 146V80H105V142M96 128L105 144L114 128", {
    part: "validate",
    tone: "action",
  }),
  text(347, 48, "validation", { part: "validate", tone: "action" }),
];

type Way = "down" | "up";
/**
 * A main module with two below it, and two more below the first of them. On
 * the way down the missing ones are stubs. On the way up a driver calls.
 */
const tree = (way: Way): Draw => {
  const w = 130;
  const module = (x: number, y: number, name: string, part: string): Draw =>
    box(x - w / 2, y, w, 60, name, { part });
  const link = (x1: number, y1: number, x2: number, y2: number, part = "") =>
    line(x1, y1 + 60, x2, y2, part ? { part } : {});
  if (way === "down")
    return [
      module(340, 20, "main", "ready"),
      link(340, 20, 190, 150, "ready"),
      link(340, 20, 490, 150, "stubs"),
      module(190, 150, "move", "ready"),
      box(425, 150, w, 60, "stub", {
        part: "stubs",
        tone: "action",
        dashed: true,
      }),
      link(190, 150, 100, 280, "stubs"),
      link(190, 150, 280, 280, "stubs"),
      box(35, 280, w, 60, "stub", {
        part: "stubs",
        tone: "action",
        dashed: true,
      }),
      box(215, 280, w, 60, "stub", {
        part: "stubs",
        tone: "action",
        dashed: true,
      }),
      arrow(620, 30, 620, 330, { part: "way", tone: "action" }),
      text(520, 384, "top down", { part: "way", tone: "action" }),
    ];
  return [
    box(275, 20, w, 60, "main", { part: "later", tone: "soft" }),
    line(340, 80, 190, 150, { part: "later", tone: "soft" }),
    line(340, 80, 490, 150, { part: "later", tone: "soft" }),
    box(425, 150, w, 60, "sense", { part: "later", tone: "soft" }),
    box(125, 150, w, 60, "driver", {
      part: "driver",
      tone: "action",
      dashed: true,
    }),
    link(190, 150, 100, 280, "driver"),
    link(190, 150, 280, 280, "driver"),
    module(100, 280, "motor", "ready"),
    module(280, 280, "brake", "ready"),
    path("M20 264H360V356H20z", { part: "cluster", dashed: true }),
    text(190, 386, "a cluster", { part: "cluster" }),
    arrow(620, 330, 620, 30, { part: "way", tone: "action" }),
    text(520, 384, "bottom up", { part: "way", tone: "action" }),
  ];
};

const spot = (x: number, part: string) => circle(x, 215, 8, [], { part });
/** The levels that a pump accepts, and where to test. */
const ranges = [
  box(20, 150, 170, 90, [], { part: "wrong" }),
  box(190, 150, 300, 90, [], { part: "valid", tone: "action" }),
  box(490, 150, 170, 90, [], { part: "wrong" }),
  text(105, 118, "too low", { part: "wrong" }),
  text(340, 118, "valid", { part: "valid", tone: "action" }),
  text(575, 118, "too high", { part: "wrong" }),
  [85, 340, 595].map((x) => spot(x, "inside")),
  [172, 208, 472, 508].map((x) => spot(x, "edge")),
  text(190, 274, "9 | 10", { part: "edge" }),
  text(490, 274, "90 | 91", { part: "edge" }),
  text(85, 185, "5", { part: "inside" }),
  text(340, 185, "50", { part: "inside" }),
  text(595, 185, "95", { part: "inside" }),
];

const lesson: Lesson = {
  id: "testing-strategies",
  course: "CSE 2187",
  title: "Testing levels and black box tests",
  topics: ["Software Integration and Testing"],
  asked:
    "In every one of the eight finals, in small parts of 2 to 5 marks: aims of testing, verification and validation, the levels, top-down and bottom-up integration, and black box tests. One class test gave 10 marks for the levels.",
  recap: "write",
  stages: {
    twice: {
      label:
        "Three boxes: what the user needs, the specification, the software. Verification compares the software with the specification. Validation compares it with what the user needs.",
      draw: twice,
    },
    levels: {
      head: ["Test", "Of", "Looks back at"],
      rows: [
        ["Unit", "a module", "its code"],
        ["Integration", "a group", "the design"],
        ["Validation", "all of it", "requirements"],
        ["System", "all, and its world", "system plan"],
      ],
    },
    down: {
      label:
        "Top-down: the main module and the module move are real. The three modules below them are replaced by stubs, drawn dashed.",
      draw: tree("down"),
    },
    up: {
      label:
        "Bottom-up: the lowest modules motor and brake form a cluster. A dashed driver above them calls them. The modules further up come later.",
      draw: tree("up"),
    },
    compare: {
      head: ["", "Top-down", "Bottom-up"],
      rows: [
        ["Starts at", "main module", "lowest modules"],
        ["Helper", "stubs", "drivers"],
        ["Shows early", "the control", "the real work"],
        ["Weak", "stubs give little data", "no whole program until the end"],
      ],
    },
    black: {
      label:
        "A black box. Inputs go in on the left, outputs come out on the right. What is inside can't be seen.",
      draw: [
        path("M230 110H450V290H230z", { fill: true, part: "inside" }),
        arrow(60, 160, 222, 160, { part: "in" }),
        arrow(60, 240, 222, 240, { part: "in" }),
        text(140, 118, "inputs", { part: "in" }),
        arrow(458, 200, 620, 200, { part: "out", tone: "action" }),
        text(540, 158, "output", { part: "out", tone: "action" }),
        text(340, 330, "as specified?", { part: "out", tone: "action" }),
      ],
    },
    ranges: {
      label:
        "A line of levels from 0 to 100. From 10 to 90 they are valid, below too low, above too high. Test points lie at 5, 50 and 95, and on both sides of the borders: 9 and 10, 90 and 91.",
      draw: ranges,
    },
    links: {
      label:
        "Three objects in ovals: card, account and cash. Arrows between them say opens and pays out.",
      draw: [
        oval(100, 200, 80, 44, "card"),
        arrow(184, 200, 266, 200, { tone: "action" }),
        text(225, 150, "opens", { tone: "action" }),
        oval(350, 200, 80, 44, "account"),
        arrow(434, 200, 496, 200, { tone: "action" }),
        text(465, 150, "pays", { tone: "action" }),
        oval(580, 200, 80, 44, "cash"),
      ],
    },
    live: {
      head: ["", "Alpha", "Beta"],
      rows: [
        ["Where", "at the developer's", "at the user's"],
        ["Developer", "watches", "is not there"],
        ["World", "controlled", "real"],
      ],
    },
    debug: {
      points: [
        "**Brute force**: print everything, and search in it",
        "**Backtracking**: from the symptom back through the code",
        "**Cause elimination**: list the causes, and rule them out by tests",
      ],
    },
    write: {
      steps: [
        "Aim: find errors. Verification and validation, a line each",
        "Four levels, each with what it looks back at",
        "Integration: the tree with stubs or drivers",
        "Black box: classes and borders, with your own numbers",
        "Good sides and limits",
      ],
    },
  },
  scenes: [
    {
      id: "aim",
      title: "Why we test",
      lines: [
        {
          say: "Testing means running a program to find errors. So a good test is one that finds an error nobody knew.",
          cue: "twice:soft",
        },
        {
          say: "It can show that there are errors. It can never prove that there are none.",
          cue: "twice:soft",
        },
        {
          say: "Verification asks: do we build the product right? It compares the work with the specification.",
          text: "**Verification** asks: do we build the product right? It compares the work with the specification.",
          cue: "twice:verify,spec,soft",
        },
        {
          say: "Validation asks: do we build the right product? It compares it with what the user really needs.",
          text: "**Validation** asks: do we build the right product? It compares it with what the user really needs.",
          cue: "twice:validate,need,soft",
        },
      ],
    },
    {
      id: "levels",
      title: "From small to large",
      lines: [
        {
          say: "Start small. A unit test checks one module alone. Then the integration test joins modules, and checks what passes between them.",
          cue: "levels:2",
        },
        {
          say: "Validation testing checks the whole software against its requirements. The system test adds hardware, people and other programs.",
          cue: "levels:4",
        },
        {
          say: "Each level looks back at one step of the life cycle. That is how you map tests to a model.",
          cue: "levels",
        },
      ],
      stop: {
        question:
          "Two modules pass all their own tests. But one sends metres, and the other expects millimetres. Which test finds this first?",
        choices: [
          "The unit test",
          "The integration test",
          "The beta test",
          "The system test",
        ],
        answer: 1,
        because:
          "Each module is right on its own. The error sits between them, and the integration test is the first one that joins them.",
      },
    },
    {
      id: "integration",
      title: "Joining the modules",
      lines: [
        {
          say: "Never join all modules at once. When this big bang fails, nobody knows where to look.",
          cue: "down",
        },
        {
          say: "Top-down starts with the main module. Those that are missing are replaced by stubs, which give simple answers.",
          text: "**Top-down** starts with the main module. Those that are missing are replaced by **stubs**, which give simple answers.",
          cue: "down:ready,stubs,way",
        },
        {
          say: "Bottom-up starts with a cluster of the lowest modules. A driver calls them, because their caller isn't there yet.",
          text: "**Bottom-up** starts with a cluster of the lowest modules. A **driver** calls them, because their caller isn't there yet.",
          cue: "up:driver,cluster,ready,way",
        },
        {
          say: "Learn this comparison. And after each step, run the old tests again. That is called regression testing.",
          text: "Learn this comparison. And after each step, run the old tests again. That is called **regression testing**.",
          cue: "compare",
        },
      ],
    },
    {
      id: "black",
      title: "The black box",
      lines: [
        {
          say: "In a black box test you don't look at the code. You give inputs, and compare the output with the specification.",
          cue: "black:in,out",
        },
        {
          say: "Nobody can try every input. So divide them into classes that should behave alike, and take one value from each.",
          cue: "ranges:valid,wrong,inside",
        },
        {
          say: "Errors love the borders. So also test the last value inside, and the first one outside.",
          cue: "ranges:edge",
        },
        {
          say: "Or draw the objects and their links as a graph, and test every link. That is graph based testing.",
          text: "Or draw the objects and their links as a graph, and test every link. That is **graph based testing**.",
          cue: "links",
        },
        {
          say: "Such tests need no code, and users can do them. But a path that never ran stays hidden. For that you need white box tests.",
          cue: "black:inside",
        },
      ],
      stop: {
        question:
          "A field accepts the numbers 1 to 100. Which set of tests is the best?",
        say: "A field accepts the numbers one to one hundred. Which set of tests is the best?",
        choices: [
          "1, 2, 3, 4, 5",
          "20, 40, 50, 60, 80",
          "50, 51, 52, 53, 54",
          "0, 1, 50, 100, 101",
        ],
        answer: 3,
        because:
          "It has one value from the middle, and both sides of each border. The other sets never leave the valid class.",
      },
    },
    {
      id: "live",
      title: "Users, and the search for causes",
      lines: [
        {
          say: "Then real users come. In an alpha test they work at the developer's place, and the developer watches them.",
          cue: "live",
        },
        {
          say: "In a beta test they use it at home or at work, alone, and report what goes wrong.",
          cue: "live",
        },
        {
          say: "When a test fails, debugging begins: the search for the cause. There are three ways to do it.",
          cue: "debug",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the aim, and one line each for verification and validation.",
          cue: "write:1",
        },
        {
          say: "For levels and integration, name the partner of each level, and draw the tree with its stubs or its driver.",
          cue: "write:3",
        },
        {
          say: "For black box tests, take the system from the question. Write down its classes and its borders with real numbers.",
          cue: "write:4",
        },
        {
          say: "Close with good sides and limits.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const low = rand.of([5, 10, 20]);
    const high = rand.of([60, 80, 120]);
    const modules = rand.of([3, 4, 5]);
    return [
      sort(
        rand,
        "Which test is it?",
        {
          Unit: [
            "One function gets wrong inputs, all alone",
            "The programmer checks a single class",
          ],
          Integration: [
            rand.of([
              "Does the value from the sensor module reach the display module?",
              "The parser and the printer run together for the first time",
            ]),
          ],
          Validation: ["Every requirement in the list is ticked off"],
          System: [
            rand.of([
              "The robot runs with motors, network and workers",
              "The power is cut, and the plant has to start again",
            ]),
          ],
        },
        "One module, joined modules, the whole software, and the software in its real surroundings.",
      ),
      choice(
        rand,
        `A thermostat accepts ${low} to ${high} degrees. Which four values test its borders?`,
        [
          `${low - 1}, ${low}, ${high}, ${high + 1}`,
          `${low}, ${low + 1}, ${high - 1}, ${high}`,
          `${low + 1}, ${low + 2}, ${high - 2}, ${high - 1}`,
          `0, ${low + 5}, ${high - 5}, ${high * 2}`,
        ],
        "Take the last value inside and the first one outside, at each end. A wrong `<` in place of `<=` shows up only there.",
      ),
      sort(
        rand,
        "Top-down or bottom-up integration?",
        {
          "Top-down": [
            "It needs stubs",
            rand.of([
              "The main control is tested first",
              "The menu can be shown to the customer early",
            ]),
          ],
          "Bottom-up": [
            "It needs drivers",
            "It works with clusters",
            rand.of([
              "The program as a whole exists only at the end",
              "The lowest functions are tested first",
            ]),
          ],
        },
        "A stub stands in for a module that is called. A driver stands in for the one that calls.",
      ),
      number(
        `A main module calls ${modules} modules, and each of them calls 2 more. You start top-down with only the main module. How many stubs do you need for the first test?`,
        modules,
        "stubs",
        `Only the modules that the main one calls directly are needed now, so ${modules}. The ${2 * modules} lowest ones are not called yet.`,
        0.5,
      ),
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "The program does all that is written in the specification. But the users don't need it. What went wrong?",
            ["Validation", "Verification", "Unit testing", "Debugging"],
            "The product was built right, but it isn't the right product.",
          ],
          [
            "The users need a list by date. The specification says so, but the program sorts by name. Which check finds it?",
            [
              "Verification: it doesn't do what is written",
              "Validation: the specification is wrong",
              "Debugging: the cause is already known",
              "Beta test: only users can see it",
            ],
            "The program differs from its specification. So the product isn't built right.",
          ],
        ]),
      ),
      order(
        rand,
        "Put the steps of bottom-up integration in order.",
        [
          "Join low modules into a cluster",
          "Write a driver that calls the cluster",
          "Test the cluster",
          "Remove the driver, and join the cluster to the module above",
        ],
        "Then the same begins one level higher, until the main module is reached.",
      ),
      choice(
        rand,
        rand.of([
          "A total is wrong. You start where it is printed, and follow the code against its direction. What is this called?",
          "You go from the wrong output, step by step, to the lines that ran before it. Which way of debugging is this?",
        ]),
        [
          "Backtracking",
          "Brute force",
          "Cause elimination",
          "Regression testing",
        ],
        "It works well in small programs. In large ones there are too many ways back.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain top-down and bottom-up integration testing, and compare them.",
      guide: [
        [
          1,
          "Integration testing joins modules that passed their unit tests, and looks for errors between them. It goes in steps, because a big bang hides the causes",
        ],
        [
          1,
          "Top-down: from the main module down, depth first or breadth first. Stubs replace what is missing",
        ],
        [
          1,
          "Bottom-up: clusters of the lowest modules, called by drivers, then upward",
        ],
        [
          1,
          "Top-down shows the main control early, but stubs return little real data. Bottom-up needs no stubs, but the whole program exists only at the end",
        ],
        [1, "Both drawings, and regression tests after each step"],
      ],
      figure: {
        label: "Top-down integration with stubs.",
        draw: tree("down"),
      },
    }),
    (rand) => {
      const [from, to] = rand.of([
        [18, 60],
        [16, 65],
        [21, 70],
      ]);
      return {
        ask: `What is black box testing? A blood bank app accepts donors from ${from} to ${to} years of age. Show how you test this with it.`,
        guide: [
          [
            1,
            "Tests from the outside: inputs go in, and the outputs are compared with the specification. The code isn't used",
          ],
          [
            1,
            `Classes: younger than ${from}, ${from} to ${to}, older than ${to}, and what is no number at all`,
          ],
          [
            1,
            `Borders: ${from - 1} and ${from}, ${to} and ${to + 1}, each with what should come out`,
          ],
          [
            1,
            "Good: no code needed, close to the user, finds missing functions and wrong interfaces",
          ],
          [
            1,
            "Limits: not every input can be tried, and paths that never run stay hidden",
          ],
        ],
      };
    },
  ],
  past: {
    test: ["7322f401-5fb5-4171-a5b9-ff8652987baa"],
    final: [
      "dc66706a-0fc3-4230-ab28-82208ad487d3",
      "99a642e6-efad-43ae-ba5c-374b5c8b9029",
      "10efc668-ee3b-4867-bb67-7505e02c3b5b",
      "faa2352f-1447-4164-bcfe-b1aaaeb6bc45",
      "39ed49a8-6988-44b0-8145-90a9175225ae",
      "365fc8e5-c5d5-4e23-868f-87be2c5fe461",
    ],
  },
};
export default lesson;
