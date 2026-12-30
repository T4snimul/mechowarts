import { arrow, box, graph, path, text, type Graph } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

const plot: Graph = { at: [60, 50, 560, 300], x: [0, 10], y: [0, 10] };

/** A machine: early faults, quiet years, and then wear. */
const bathtub = (t: number) =>
  1.3 + 7.5 * Math.exp(-1.7 * t) + 7.5 * Math.exp(1.5 * (t - 10));

/** Software without any change, and with a change at 3, 5.2 and 7.4. */
const ideal = (t: number) => 1.1 + 7.5 * Math.exp(-1.6 * t);
const level = (k: number) => 1.1 + 1.1 * k;
const real = (t: number) => {
  if (t < 3) return ideal(t);
  const k = Math.min(2, Math.floor((t - 3) / 2.2));
  const past = t - 3 - k * 2.2;
  const top = level(k) + 3.6;
  return past < 0.2
    ? level(k) + (3.6 * past) / 0.2
    : level(k + 1) + (top - level(k + 1)) * Math.exp(-2.6 * (past - 0.2));
};

/** The failure curve of software: the plan, and what changes make of it. */
const spikes = [
  graph({
    ...plot,
    xName: "time",
    yName: "failures",
    curves: [
      { f: ideal, part: "ideal", dashed: true },
      { f: real, part: "real", tone: "action" },
    ],
  }),
  text(585, 290, "ideal", { part: "ideal" }),
  [3, 5.2, 7.4].map((t) =>
    arrow(60 + t * 56, 396, 60 + t * 56, 358, { part: "change" }),
  ),
  text(360, 74, "after changes", { part: "real", tone: "action" }),
];

const layers = [
  box(200, 20, 280, 80, "tools", { part: "tools" }),
  box(140, 115, 400, 80, "methods", { part: "methods" }),
  box(80, 210, 520, 80, "process", { part: "process", tone: "action" }),
  box(20, 305, 640, 80, "a focus on quality", { part: "quality" }),
];

const lesson: Lesson = {
  id: "software-process",
  course: "CSE 2187",
  title: "Software, its four layers and its process",
  topics: ["Software process"],
  asked:
    "In six of the eight finals, mostly for 3 or 4 marks: define software and give its characteristics, or explain why software engineering is a layered technology. Two class tests gave 8 marks for the characteristics or the application areas.",
  recap: "write",
  stages: {
    has: {
      label: "Software is three things: programs, data and documents.",
      draw: [
        box(20, 90, 640, 240, [], { part: "all" }),
        text(340, 130, "software", { part: "all", tone: "action" }),
        box(45, 180, 180, 110, "programs", { part: "one" }),
        box(250, 180, 180, 110, "data", { part: "two" }),
        box(455, 180, 180, 110, "documents", { part: "three" }),
      ],
    },
    features: {
      points: [
        "It is engineered. It is not manufactured",
        "It doesn't wear out",
        "Most of it is custom built, not put together from standard parts",
      ],
    },
    wear: {
      label:
        "The failure rate of a machine over time. It is high at first, then low for a long time, and it rises again when parts wear out. The curve has the shape of a bathtub.",
      draw: [
        graph({
          ...plot,
          xName: "time",
          yName: "failures",
          curves: [
            { f: bathtub, to: 2.6, part: "early", tone: "action" },
            { f: bathtub, from: 2.6, to: 7.3, part: "middle" },
            { f: bathtub, from: 7.3, part: "late", tone: "action" },
          ],
        }),
        text(180, 130, "hidden faults", {
          part: "early",
          tone: "action",
          at: "start",
        }),
        text(330, 270, "quiet years", { part: "middle" }),
        text(520, 190, "wear", { part: "late", tone: "action" }),
      ],
    },
    spikes: {
      label:
        "The failure rate of software. A dashed line falls and stays low. The real curve jumps up at every change, falls again, and ends higher each time.",
      draw: spikes,
    },
    layers: {
      label:
        "Four layers on top of each other. At the bottom a focus on quality, then the process, then methods, and tools on top.",
      draw: layers,
    },
    process: {
      label:
        "Three phases in a row: define, develop, support. Below all of them lies one long bar, the umbrella activities.",
      draw: [
        box(10, 90, 190, 110, ["define", "what?"], { part: "one" }),
        arrow(203, 145, 241, 145, { part: "two" }),
        box(245, 90, 190, 110, ["develop", "how?"], { part: "two" }),
        arrow(438, 145, 476, 145, { part: "three" }),
        box(480, 90, 190, 110, ["support", "change"], { part: "three" }),
        box(10, 250, 660, 80, "umbrella activities", {
          part: "umbrella",
          tone: "action",
        }),
      ],
    },
    version: {
      label:
        "A version number with three parts. The first goes up when a change breaks old programs, the second for a new function, the third for a repair.",
      draw: [
        ["2", "4", "1"].map((digit, i) => {
          const part = ["major", "minor", "patch"][i];
          return [
            box(60 + i * 200, 110, 120, 110, digit, { part, tone: "action" }),
            i ? text(20 + i * 200, 200, ".", { part }) : [],
            text(120 + i * 200, 72, part, { part }),
            text(120 + i * 200, 262, ["breaks", "adds", "repairs"][i], {
              part,
            }),
          ];
        }),
      ],
    },
    areas: {
      head: ["Area", "Two examples"],
      rows: [
        ["System", "compiler, operating system"],
        ["Real time", "airbag control, radar"],
        ["Business", "payroll, stock keeping"],
        ["Engineering", "CAD, circuit simulation"],
        ["Embedded", "washing machine, engine control"],
        ["Web and AI", "online shop, face recognition"],
      ],
    },
    write: {
      steps: [
        "Software: programs, data and documents",
        "Three features, with both failure curves",
        "Four layers, quality at the bottom",
        "Three phases, and umbrella activities over all",
        "Areas: a name and two examples each",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "More than a program",
      lines: [
        {
          say: "Software is more than code. It is the programs, the data they work with, and the documents that explain them.",
          cue: "has:one,two,three",
        },
        {
          say: "You can't touch it. That gives it three features, and exams ask for them again and again.",
          cue: "has:all",
        },
        {
          say: "First, software is engineered, but not manufactured. A copy costs nothing. So almost all the money goes into design.",
          cue: "features:1",
        },
      ],
    },
    {
      id: "wear",
      title: "It doesn't wear out",
      lines: [
        {
          say: "Now look at a machine. When it's new, it fails often, because of hidden faults from the factory.",
          cue: "wear:early",
        },
        {
          say: "They are repaired, and for years little happens. Then dust, heat and wear do their work, and it fails more and more.",
          cue: "wear:middle,late",
        },
        {
          say: "The curve looks like a bathtub, high at both ends. That's why it's called the bathtub curve.",
          text: "The curve looks like a bathtub, high at both ends. That's why it's called the **bathtub curve**.",
          cue: "wear",
        },
        {
          say: "Software has no wear, and this is its second feature. Its first faults are removed, and then the curve should stay flat.",
          cue: "spikes:ideal",
        },
        {
          say: "But we change it. Every change brings new faults. Before they are all gone, the next change comes.",
          cue: "spikes:real,change",
        },
        {
          say: "So the curve climbs step by step. Software doesn't wear out, but it does get worse.",
          text: "So the curve climbs step by step. Software doesn't wear out, but it does **deteriorate**.",
          cue: "spikes:real",
        },
        {
          say: "Third, most of it is still made to order. A machine uses standard bolts and bearings. Software is only learning that.",
          cue: "features:3",
        },
      ],
      stop: {
        question:
          "A program fails more often than five years ago. Its computer is fine. What is the most likely reason?",
        choices: [
          "Its code wore out with use",
          "Some bits got lost in copying",
          "Changes brought in new faults",
          "Every program has a fixed life",
        ],
        answer: 2,
        because:
          "Code doesn't age. Each change can bring new faults, so the failure rate climbs with every one of them.",
      },
    },
    {
      id: "layers",
      title: "Four layers",
      lines: [
        {
          say: "Software engineering means building software in a planned and measured way. It is called a layered technology.",
          cue: "layers",
        },
        {
          say: "At the bottom lies quality. Everything else rests on this aim.",
          cue: "layers:quality",
        },
        {
          say: "On it lies the process. It says what is done, when, and in which order. It holds the layers together.",
          cue: "layers:process",
        },
        {
          say: "Methods tell you how: how to analyse, design, code and test. Tools make this work faster.",
          cue: "layers:methods,tools",
        },
      ],
    },
    {
      id: "process",
      title: "The process",
      lines: [
        {
          say: "Every process has three phases. Define what is needed. Develop it. Then support it for as long as it's used.",
          cue: "process:one,two,three",
        },
        {
          say: "Support means four kinds of change: correct faults, adapt to a new system, add functions, and rebuild old code in time.",
          cue: "process:three",
        },
        {
          say: "Some work goes on all the time: tracking, quality checks, keeping versions and watching risks. These are the umbrella activities.",
          text: "Some work goes on all the time: tracking, quality checks, keeping versions and watching risks. These are the **umbrella activities**.",
          cue: "process:umbrella",
        },
        {
          say: "Versions have their own rule. A repair raises the last number, a new function the middle one.",
          cue: "version:minor,patch",
        },
        {
          say: "A change that breaks old programs raises the first. The numbers behind it go back to zero.",
          cue: "version:major",
          formula: "2.4.1 \\;\\to\\; 3.0.0",
        },
      ],
      stop: {
        question:
          "The version is 1.3.2. You add a function, and everything old still works. What comes next?",
        say: "The version is one, three, two. You add a function, and everything old still works. What comes next?",
        choices: ["1.4.0", "1.4.2", "1.3.3", "2.0.0"],
        answer: 0,
        because:
          "A new function raises the middle number, and the last one starts again from zero.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define software with its three parts. Then give the features, and draw both failure curves. The curves earn marks.",
          cue: "write:2",
        },
        {
          say: "Draw the layers with quality at the bottom, and write one sentence about each.",
          cue: "write:3",
        },
        {
          say: "When areas are asked, give each one a name and two examples. Learn these.",
          cue: "areas",
        },
        {
          say: "And system engineering? It plans the whole machine, with hardware and people. Software is one part of it, as in a robot.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const major = rand.of([1, 2, 3]);
    const minor = rand.of([2, 4, 6]);
    const patch = rand.of([3, 5, 7]);
    const from = `${major}.${minor}.${patch}`;
    return [
      sort(
        rand,
        "A machine, or software?",
        {
          Machine: [
            "Dust and heat make it fail more often",
            "Every copy costs material and work",
            rand.of([
              "A broken part is replaced by a new one",
              "After quiet years it wears out",
            ]),
          ],
          Software: [
            "Each change makes the failures jump up",
            "Nearly all the cost is in the design",
            rand.of([
              "A thousand copies cost as much as one",
              "There are no spare parts for it",
            ]),
          ],
        },
        "A machine wears out and is made again for every customer. Software is designed once, copied for free, and only gets worse through changes.",
      ),
      order(
        rand,
        "Put the four layers in order, from the bottom to the top.",
        ["A focus on quality", "The process", "Methods", "Tools"],
        "Quality carries everything. The process orders the work, methods say how to do it, and tools help.",
      ),
      choice(
        rand,
        `A library has the version ${from}. First you repair a fault. Then you add a function, and old programs still work. Which version is it now?`,
        [
          `${major}.${minor + 1}.0`,
          `${major}.${minor + 1}.${patch + 1}`,
          `${major + 1}.0.0`,
          `${major}.${minor}.${patch + 2}`,
        ],
        `The repair gives ${major}.${minor}.${patch + 1}. The new function raises the middle number, and the last one goes back to zero.`,
      ),
      sort(
        rand,
        "Which kind of change is it?",
        {
          Correct: ["The total was wrong when a list was empty"],
          Adapt: [
            rand.of([
              "The program has to run on a new operating system",
              "The tax law changed, so the sums must follow it",
            ]),
          ],
          Add: [
            rand.of([
              "Users also want to print the report",
              "Users want a dark screen for the night",
            ]),
          ],
          Rebuild: ["Old code is rewritten, so that later changes are easy"],
        },
        "The names in the books are corrective, adaptive, perfective and preventive. The last one is also called re-engineering.",
      ),
      choice(
        rand,
        rand.of([
          "Which layer says in which order the work is done, and who does what?",
          "Which layer holds the other layers together?",
        ]),
        ["The process", "The methods", "The tools", "The focus on quality"],
        "The process is the glue: it orders the work, the milestones and the checks. Methods only say how one kind of work is done.",
      ),
      sort(
        rand,
        "Which area does the program belong to?",
        {
          System: ["A compiler", "A driver for a printer"],
          Embedded: [
            rand.of(["The control of a microwave oven", "The brakes of a car"]),
            "The timer in a washing machine",
          ],
          Engineering: [
            rand.of(["A program that draws gears", "A circuit simulator"]),
          ],
        },
        "System software serves other programs. Embedded software lives inside a product. Engineering software calculates, draws and simulates.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is software? Describe its main characteristics with drawings.",
      guide: [
        [
          1,
          "Programs that do the work when they run, the data they use, and the documents that describe them",
        ],
        [
          1,
          "It is engineered and not manufactured: copying is free, so quality and cost come from the design",
        ],
        [
          1,
          "It doesn't wear out: the bathtub curve of a machine beside the curve of software",
        ],
        [
          1,
          "But it deteriorates: each change brings new faults, so the curve jumps up and ends higher",
        ],
        [
          1,
          "Most of it is custom built, although reuse of ready components grows",
        ],
      ],
      figure: {
        label:
          "The failure rate of software: the ideal curve, and the real one with a jump at each change.",
        draw: spikes,
      },
    }),
    () => ({
      ask: "Define software engineering. Why is it called a layered technology?",
      guide: [
        [
          1,
          "It applies a systematic, disciplined and measurable way of working to the development, operation and maintenance of software",
        ],
        [
          1,
          "The drawing of four layers. Each rests on the one below, and a focus on quality carries them all",
        ],
        [
          1,
          "Process: the frame of the work, with its order, milestones and results. Methods: the technical how-to. Tools: automatic help for both",
        ],
      ],
      figure: {
        label: "Quality at the bottom, then process, methods and tools.",
        draw: layers,
      },
    }),
  ],
  past: {
    test: [
      "5875342a-a034-46c1-90c0-dc25441b65f6",
      "bc391d9a-e42e-4125-9d40-d99058898bdf",
    ],
    final: [
      "e819cb39-b02a-45e9-b97f-a672b577cd94",
      "504fc963-d240-42fc-bc47-4ec836d2e900",
      "152cce62-5a6f-4d23-82b2-1492b7a28c83",
      "8ab796fc-19a3-432b-92c0-5d25600496dc",
      "9ffa60a2-a688-4d08-8960-e5f5f992af70",
      "0a22cf0c-4a1f-4ced-8097-4233f3ad85e2",
    ],
  },
};
export default lesson;
