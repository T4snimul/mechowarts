import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** A program and its three modules, the last of them with two of its own. */
const tree = ([top, ...rest]: string[]): Draw => [
  box(230, 20, 220, 70, top, { part: "top" }),
  path("M340 90v30M110 150V120H570V150M340 120v30", { part: "below" }),
  [16, 246, 476].map((x, i) =>
    box(x, 150, 188, 70, rest[i], { part: "below" }),
  ),
  path("M570 220v30M454 280V250H580V280", { part: "below" }),
  box(374, 280, 160, 70, rest[3], { part: "below" }),
  box(552, 280, 116, 70, rest[4], { part: "below" }),
];

// ---- What it costs ---------------------------------------------------------

const all: Graph = { at: [60, 44, 480, 300], x: [0, 16], y: [0, 130] };
const at = placeIn(all);
const write = (n: number) => 144 / n;
const join = (n: number) => 4 * n;
const least = 6;
const cost: Draw = [
  graph({
    ...all,
    xName: "number of modules",
    yName: "cost",
    curves: [
      { f: write, from: 1.2, part: "write" },
      { f: join, part: "join" },
      {
        f: (n) => write(n) + join(n),
        from: 1.2,
        part: "sum",
        tone: "action",
      },
    ],
  }),
  text(at(16, 0)[0] + 10, at(0, write(16))[1], "to write", {
    part: "write",
    at: "start",
  }),
  text(at(16, 0)[0] + 10, at(0, join(16))[1] + 6, "to join", {
    part: "join",
    at: "start",
  }),
  text(at(8.6, 0)[0], at(0, 82)[1], "both", {
    part: "sum",
    tone: "action",
    at: "end",
  }),
  dot(at(least, 0)[0], at(0, write(least) + join(least))[1], {
    part: "sum",
    tone: "action",
  }),
  line(
    at(least, 0)[0],
    at(0, 0)[1],
    at(least, 0)[0],
    at(0, write(least) + join(least))[1] + 8,
    { part: "sum", tone: "soft", dashed: true },
  ),
];

/** Two modules that pass a value, and two that share a variable. */
const pairs: Draw = [
  box(40, 40, 200, 70, "steering", { part: "good" }),
  box(40, 240, 200, 70, "motor", { part: "good" }),
  arrow(140, 112, 140, 236, { part: "good", tone: "action" }),
  text(156, 174, "speed", { part: "good", tone: "action", at: "start" }),
  text(140, 350, "low coupling", { part: "good" }),
  box(330, 40, 150, 70, "steering", { part: "bad" }),
  box(510, 40, 150, 70, "motor", { part: "bad" }),
  box(400, 240, 190, 70, "global data", { part: "bad", tone: "action" }),
  [
    [411, 455],
    [579, 535],
  ].map(([up, down]) => [
    arrow(up, 114, down, 236, { part: "bad" }),
    arrow(down, 236, up, 114, { part: "bad" }),
  ]),
  text(495, 350, "high coupling", { part: "bad" }),
];

const cohesion: [name: string, meaning: string][] = [
  ["Functional", "one single job"],
  ["Sequential", "one feeds the next"],
  ["Communicational", "same data"],
  ["Procedural", "steps in order"],
  ["Temporal", "same moment"],
  ["Logical", "similar jobs"],
  ["Coincidental", "by chance"],
];
const coupling: [name: string, meaning: string][] = [
  ["Data", "single values are passed"],
  ["Stamp", "a whole structure is passed"],
  ["Control", "a flag says what to do"],
  ["External", "same device or file format"],
  ["Common", "both use global data"],
  ["Content", "reaches into the other"],
];

const lesson: Lesson = {
  id: "software-modules",
  course: "CSE 2187",
  title: "Modules, coupling and cohesion",
  topics: ["Software modularization"],
  asked:
    "Once in eight finals: a short note on modularization and one more term, for 2 marks together.",
  recap: "write",
  stages: {
    tree: {
      label:
        "A robot program on top. Below it the modules sense, plan and move, and below move the modules motor and arm.",
      draw: tree(["robot", "sense", "plan", "move", "motor", "arm"]),
    },
    gains: {
      points: [
        "Easier to understand",
        "Several people work side by side",
        "Each module is tested alone",
        "A change stays in one place",
        "The next project uses it again",
      ],
    },
    cost: {
      label:
        "Cost against the number of modules. Writing gets cheaper with more modules, joining them gets more expensive. The sum is least in between.",
      draw: cost,
    },
    cohesion: { head: ["Cohesion", "Why it's together"], rows: cohesion },
    coupling: { head: ["Coupling", "What joins them"], rows: coupling },
    pairs: {
      label:
        "On the left the steering passes a speed to the motor. On the right the steering and the motor both read and write global data.",
      draw: pairs,
    },
    write: {
      steps: [
        "Modularization: software in named parts, one job each",
        "A small tree of modules",
        "Four gains, with an example",
        "Cohesion high: best functional, worst coincidental",
        "Coupling low: best data, worst content",
        "Hide the inside, show only the functions",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "Divide the work",
      lines: [
        {
          say: "Think of a robot program in one single piece. Nobody understands it, and every change breaks something else.",
          cue: "tree:top",
        },
        {
          say: "Modularization divides the software into named parts, the modules. Each one has its own job.",
          text: "**Modularization** divides the software into named parts, the **modules**. Each one has its own job.",
          cue: "tree:top,below",
        },
        {
          say: "Now you can test a module alone, change it without fear, and use it again in the next robot.",
          cue: "gains",
        },
      ],
    },
    {
      id: "cost",
      title: "How many modules?",
      lines: [
        {
          say: "Small modules are easier to write. So the more, the better?",
          cue: "cost:write",
        },
        {
          say: "No, because they have to work together, and every connection costs something too.",
          cue: "cost:write,join",
        },
        {
          say: "The whole cost is least in between. Neither one giant, nor a hundred dwarfs.",
          cue: "cost:sum",
        },
      ],
    },
    {
      id: "cohesion",
      title: "Inside a module",
      lines: [
        {
          say: "Cohesion says how closely the things inside a module belong together. You want it high.",
          text: "**Cohesion** says how closely the things inside a module belong together. You want it high.",
          cue: "cohesion",
        },
        {
          say: "The best module does one single job, such as reading the temperature.",
          cue: "cohesion:1",
        },
        {
          say: "Further down it gets worse. A module for all errors is logical, because its jobs are only similar.",
          cue: "cohesion:6",
        },
        {
          say: "At the bottom is a drawer full of odds and ends. Nothing in it belongs together.",
          cue: "cohesion:7",
        },
      ],
      stop: {
        question:
          "One function sets the clock, clears the memory and closes the valves, because all this happens when the plant starts. Which cohesion is it?",
        choices: ["Functional", "Logical", "Temporal", "Coincidental"],
        answer: 2,
        because:
          "Only the moment joins these jobs, so it's temporal. It's still better than chance, because there is a reason.",
      },
    },
    {
      id: "coupling",
      title: "Between modules",
      lines: [
        {
          say: "Coupling says how much modules depend on each other. You want it low.",
          text: "**Coupling** says how much modules depend on each other. You want it low.",
          cue: "pairs",
        },
        {
          say: "Pass one plain value, and the motor doesn't care who sent it. This is data coupling, the best kind.",
          cue: "pairs:good",
        },
        {
          say: "Share a global variable, and a mistake in one module shows up in the other. Try to find that.",
          cue: "pairs:bad",
        },
        {
          say: "From top to bottom it gets worse. The worst module reaches into another one and changes it.",
          cue: "coupling",
        },
        {
          say: "So hide how a module works, and show only what it can do. A class does it with private and public.",
          text: "So hide how a module works, and show only what it can do. A class does it with `private` and `public`.",
          cue: "pairs:good",
        },
      ],
      stop: {
        question:
          "`move(true)` drives forward, and `move(false)` stops and opens the gripper. Which coupling is that?",
        say: "Move with true drives forward, and move with false stops and opens the gripper. Which coupling is that?",
        choices: ["Control", "Data", "Common", "Content"],
        answer: 0,
        because:
          "The flag tells the module what to do, so the caller has to know its inside. Two functions would be better.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a short note, define it, draw a small tree, and give the gains.",
          cue: "write:3",
        },
        {
          say: "For more marks, add cohesion and coupling, each with its best and its worst kind.",
          cue: "write:5",
        },
        {
          say: "End with hiding: a good module shows its functions, and keeps the rest for itself.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [work, price, best] = rand.of([
      [180, 5, 6],
      [128, 2, 8],
      [100, 4, 5],
      [98, 2, 7],
    ]);
    const modules = rand.of([5, 6, 8, 9]);
    const steps = (from: [string, string][], skip: number) =>
      from.filter((_, i) => i !== skip).map(([name]) => name);
    return [
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "A module finds the largest value in a list, and does nothing else. Which cohesion does it have?",
            ["Functional", "Procedural", "Temporal", "Logical"],
            "One single job: that's functional cohesion, the best kind.",
          ],
          [
            "One module reads the keyboard, the camera or the network. The caller picks which. Which cohesion does it have?",
            ["Logical", "Functional", "Sequential", "Temporal"],
            "The jobs are of a similar kind, all of them input, but only one is done at a time. That's logical.",
          ],
          [
            "One module filters the signal, and turns the filtered signal into a temperature. Which cohesion does it have?",
            ["Sequential", "Coincidental", "Logical", "Temporal"],
            "What comes out of the first step goes into the second. That's sequential, close to the best kind.",
          ],
          [
            "One module prints a date, sorts names and stops a motor. Which cohesion does it have?",
            ["Coincidental", "Sequential", "Communicational", "Functional"],
            "Nothing joins these jobs. They're together by chance.",
          ],
        ]),
      ),
      sort(
        rand,
        "Which kind of coupling is it?",
        {
          Data: [
            rand.of([
              "A calls `setSpeed(40)` of B",
              "A calls `area(3, 5)` of B and uses the result",
            ]),
          ],
          Control: [
            rand.of([
              "A passes a flag, and B prints or saves because of it",
              "A passes a code from 1 to 3, and B picks one of three jobs",
            ]),
          ],
          Common: [
            rand.of([
              "A and B both write the global variable `mode`",
              "A and B share a global list of alarms",
            ]),
          ],
          Content: [
            rand.of([
              "A changes a variable that lies inside B",
              "A jumps into the middle of B",
            ]),
          ],
        },
        "Data: plain values. Control: a value that decides what B does. Common: global data. Content: one module reaches into the other.",
      ),
      order(
        rand,
        "Put these kinds of cohesion in order, the best one first.",
        steps(cohesion.slice(0, 6), rand.of([1, 2, 3])),
        "From the best to the worst: functional, sequential, communicational, procedural, temporal, logical, coincidental.",
      ),
      order(
        rand,
        "Put these kinds of coupling in order, the best one first.",
        steps(coupling, rand.of([1, 3])),
        "From the best to the worst: data, stamp, control, external, common, content.",
      ),
      number(
        `Writing a program costs $${work}/n$ thousand Tk when it has $n$ modules, and joining them costs $${price}n$. Which $n$ is the cheapest?`,
        best,
        "modules",
        `The sum $${work}/n + ${price}n$ is least where both parts are equal: $n^2 = ${work}/${price} = ${work / price}$, so $n = ${best}$.`,
        0,
      ),
      number(
        `In a badly made program each of the ${modules} modules is connected with every other one. How many connections are there?`,
        (modules * (modules - 1)) / 2,
        "",
        `$n(n - 1)/2 = ${modules} \\times ${modules - 1}/2 = ${(modules * (modules - 1)) / 2}$. In a tree there are only ${modules - 1}.`,
        0,
      ),
      choice(
        rand,
        ...rand.of<[string, string[], string]>([
          [
            "What does information hiding give you?",
            [
              "The inside of a module can change, and the others don't notice",
              "Nobody is allowed to read the code",
              "The program needs no interfaces",
              "The program runs faster",
            ],
            "The others know only the functions. As long as these stay the same, the inside is free to change.",
          ],
          [
            "Which pair do you want in a good design?",
            [
              "High cohesion, low coupling",
              "High cohesion, high coupling",
              "Low cohesion, low coupling",
              "Low cohesion, high coupling",
            ],
            "Inside a module everything should belong together, and between modules there should be as little as possible.",
          ],
        ]),
      ),
    ];
  },
  written: [
    (rand) => {
      const [name, names, one, value] = rand.of([
        [
          "a washing machine",
          ["washer", "sensors", "program", "drives", "heater", "drum"],
          "the heater module only keeps the water at a temperature",
          "the wanted temperature",
        ],
        [
          "a greenhouse",
          ["greenhouse", "sensors", "climate", "outputs", "window", "fan"],
          "the fan module only turns the fan at a speed",
          "the wanted speed",
        ],
        [
          "a lift",
          ["lift", "buttons", "route", "drives", "motor", "door"],
          "the door module only opens and closes the door",
          "the command to open",
        ],
      ]);
      return {
        ask: `What is modularization? Explain with cohesion and coupling what makes a good module. Use the software of ${name} as your example.`,
        guide: [
          [
            1,
            "Dividing software into separate, named modules that work together. Each can be written, tested and changed alone",
          ],
          [
            1,
            `A tree of modules: ${names[0]} on top, then ${names.slice(1, 4).join(", ")}, and below them ${names.slice(4).join(" and ")}`,
          ],
          [
            1,
            `Cohesion, how closely the inside belongs together, should be high: ${one}. Best: functional. Worst: coincidental`,
          ],
          [
            1,
            `Coupling, how much modules depend on each other, should be low: pass only a value, such as ${value}. Best: data. Worst: content`,
          ],
          [
            1,
            "The gains: easier to understand, work side by side, tests of each part, use again. Too many modules cost more to join",
          ],
        ],
        figure: {
          label: `The modules as a tree: ${names[0]}, below it ${names.slice(1, 4).join(", ")}, and below ${names[3]} the modules ${names.slice(4).join(" and ")}.`,
          draw: tree(names),
        },
      };
    },
  ],
  past: {
    test: [],
    final: ["3026a0be-5ff4-4db3-af69-65f5cb7819b4"],
  },
};
export default lesson;
