import { graph, path, placeIn, text, type Graph } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  cocomo,
  estimate,
  inMath,
  money,
  tidy,
  type Class,
} from "./parts-software";

const plot: Graph = { at: [90, 44, 412, 296], x: [0, 100], y: [0, 1000] };
const at = placeIn(plot);

/** Counts of a small project with average weights: 234 points. */
const counts: [string, number, number][] = [
  ["Inputs", 20, 4],
  ["Outputs", 12, 5],
  ["Inquiries", 10, 4],
  ["Files", 4, 10],
  ["Interfaces", 2, 7],
];
const total = counts.reduce((sum, [, n, weight]) => sum + n * weight, 0);

const size = 25;
const example = estimate("organic", size);

/** Three layers of what a project needs. */
const pyramid = [
  path("M340 30L250 150H430z", { part: "people", tone: "action" }),
  path("M250 150L160 270H520L430 150z", { part: "parts" }),
  path("M160 270L70 390H610L520 270z", { part: "tools" }),
  text(340, 118, "people", { part: "people", tone: "action", small: true }),
  text(340, 212, "parts to reuse", { part: "parts" }),
  text(340, 332, "hardware and tools", { part: "tools" }),
];

const lesson: Lesson = {
  id: "cocomo-estimation",
  course: "CSE 2187",
  title: "Function points and COCOMO",
  topics: ["Support Processes and Software Quality"],
  asked:
    "In seven of the eight finals, for 3 to 5 marks: effort, time and people with COCOMO, the function points of a project, or direct against indirect measures. One class test gave 10 marks for COCOMO.",
  recap: "write",
  stages: {
    measures: {
      head: ["Direct: you count it", "Indirect: you work it out"],
      rows: [
        ["Lines of code", "Functionality"],
        ["Cost and effort", "Quality"],
        ["Speed, memory", "Complexity"],
        ["Errors found", "Usability"],
      ],
    },
    weights: {
      head: ["What", "Simple", "Average", "Complex"],
      rows: [
        ["Inputs", "3", "4", "6"],
        ["Outputs", "4", "5", "7"],
        ["Inquiries", "3", "4", "6"],
        ["Files", "7", "10", "15"],
        ["Interfaces", "5", "7", "10"],
      ],
    },
    counts: {
      head: ["What", "Count, weight", "Points"],
      rows: [
        ...counts.map(([name, n, weight]) => [
          name,
          `$${n} \\times ${weight}$`,
          `${n * weight}`,
        ]),
        ["**Total**", "", `**${total}**`],
      ],
    },
    growth: {
      label:
        "Effort against thousands of lines of code. All three curves bend upward. Embedded is the steepest, then semidetached, then organic.",
      draw: [
        graph({
          ...plot,
          xName: "KLOC",
          yName: "effort (person-months)",
          xMarks: [50],
          yMarks: [500],
          curves: (Object.keys(cocomo) as Class[]).map((kind) => ({
            f: (x: number) => (x > 0 ? estimate(kind, x).effort : 0),
            part: kind,
            tone: kind === "embedded" ? ("action" as const) : undefined,
          })),
        }),
        text(at(100, 0)[0] + 8, at(0, 904)[1], "embedded", {
          part: "embedded",
          tone: "action",
          at: "start",
        }),
        text(at(100, 0)[0] + 8, at(0, 521)[1], "semi", {
          part: "semidetached",
          at: "start",
        }),
        text(at(100, 0)[0] + 8, at(0, 302)[1], "organic", {
          part: "organic",
          at: "start",
        }),
      ],
    },
    classes: {
      head: ["Class", "What it is", "$a,\\; b$", "$d$"],
      rows: [
        ["Organic", "small team, known work", "2.4, 1.05", "0.38"],
        ["Semi-detached", "mixed team, medium size", "3.0, 1.12", "0.35"],
        ["Embedded", "tight limits, hardware", "3.6, 1.20", "0.32"],
      ],
    },
    example: {
      steps: [
        `Organic, ${size} KLOC`,
        `$E = 2.4 \\times ${size}^{1.05} = ${tidy(example.effort, 1)}$ person-months`,
        `$D = 2.5 \\times ${tidy(example.effort, 1)}^{0.38} = ${tidy(example.months, 1)}$ months`,
        `$P = ${tidy(example.effort, 1)} / ${tidy(example.months, 1)} = ${tidy(example.people, 1)}$, so ${Math.ceil(example.people)} people`,
      ],
    },
    pyramid: {
      label:
        "The resources as a pyramid: people on top, parts to reuse in the middle, hardware and tools at the bottom.",
      draw: pyramid,
    },
    reuse: {
      head: ["Part", "Risk"],
      rows: [
        ["Off the shelf: buy it, ready", "least"],
        ["Full experience: your own, well known", "low"],
        ["Partial experience: known to few", "look twice"],
        ["New: build it", "plan for it"],
      ],
    },
    write: {
      steps: [
        "Function points: count × weight, add up",
        "$FP = \\text{total} \\times (0.65 + 0.01 \\sum F_i)$",
        "COCOMO: name the class, write $a$, $b$, $c$, $d$",
        "$E = a(KLOC)^b$, $D = cE^d$, $P = E/D$",
        "Units, and people rounded up",
      ],
    },
  },
  scenes: [
    {
      id: "measure",
      title: "How big is it?",
      lines: [
        {
          say: "What will it cost, and how long will it take? Nobody can tell before knowing how big the software is.",
          cue: "measures",
        },
        {
          say: "Some things you can count, such as lines of code, hours or errors. These are direct measures.",
          text: "Some things you can count, such as lines of code, hours or errors. These are **direct** measures.",
          cue: "measures",
        },
        {
          say: "Quality or complexity can't be counted. You work them out from other numbers. These are indirect measures.",
          text: "Quality or complexity can't be counted. You work them out from other numbers. These are **indirect** measures.",
          cue: "measures",
        },
      ],
    },
    {
      id: "points",
      title: "Function points",
      lines: [
        {
          say: "Function points measure what the software does for its users. You can count them before one line is written.",
          text: "**Function points** measure what the software does for its users. You can count them before one line is written.",
          cue: "weights",
        },
        {
          say: "Count inputs, outputs, inquiries, files and interfaces. Each kind has a weight, because a complex one takes more work.",
          cue: "weights",
        },
        {
          say: "Multiply and add up. This project has two hundred and thirty-four points so far.",
          cue: "counts",
        },
        {
          say: "Then rate fourteen factors, such as backup or speed, from zero to five. Zero means no influence, and five means essential.",
          cue: "counts",
          formula: "FP = \\text{total}\\,(0.65 + 0.01 \\sum F_i)",
        },
        {
          say: "Divide by the points that one person makes in a month, and you have the effort. Multiply by the salary, and you have the cost.",
          cue: "counts",
          formula: "E = \\dfrac{FP}{\\text{productivity}}",
        },
      ],
      stop: {
        question:
          "All fourteen factors are average, so each is 3. By which number do you multiply the total?",
        say: "All fourteen factors are average, so each is three. By which number do you multiply the total?",
        choices: ["1.07", "0.68", "0.42", "1.42"],
        answer: 0,
        because:
          "$14 \\times 3 = 42$, so $0.65 + 0.01 \\times 42 = 1.07$. With 0.68, only one factor was counted.",
      },
    },
    {
      id: "cocomo",
      title: "COCOMO",
      lines: [
        {
          say: "Boehm looked at many finished projects. His model, COCOMO, finds the effort from the lines of code, in thousands.",
          cue: "growth",
          formula: "E = a\\,(KLOC)^b",
        },
        {
          say: "There are three classes. A small team with familiar work is organic. Software tied to hardware and strict limits is embedded.",
          cue: "classes",
        },
        {
          say: "The power is above one. So twice the code needs more than twice the effort, most of all for embedded software.",
          cue: "growth:embedded,organic,semidetached",
        },
        {
          say: "The effort then gives the time in months. And effort over time gives the people.",
          cue: "classes",
          formula: "D = 2.5\\,E^{d} \\qquad P = \\dfrac{E}{D}",
        },
      ],
    },
    {
      id: "example",
      title: "One project",
      lines: [
        {
          say: "Take an organic project with twenty-five thousand lines. The effort is about seventy person-months.",
          cue: "example:2",
        },
        {
          say: "The time is about thirteen months, and that needs five point six people. Nobody can hire a part of a person, so take six.",
          cue: "example:4",
        },
        {
          say: "Intermediate COCOMO also multiplies by cost drivers, such as a hard task or a weak team. Its first constants are different.",
          cue: "example",
          formula: "E = a\\,(KLOC)^b \\times EAF",
        },
        {
          say: "Tables in our notes and papers differ a little. When the question prints one, always use its numbers.",
          cue: "classes",
          formula: "",
        },
      ],
      stop: {
        question:
          "The effort is 90 person-months, and the time is 14 months. How many people do you plan?",
        say: "The effort is ninety person-months, and the time is fourteen months. How many people do you plan?",
        choices: ["6", "7", "76", "14"],
        answer: 1,
        because:
          "$90 / 14 = 6.4$. Six people would not be enough, so you plan seven.",
      },
    },
    {
      id: "resources",
      title: "What a project needs",
      lines: [
        {
          say: "People are only one of three resources. A project also needs hardware and tools, and software parts to reuse.",
          cue: "pyramid:people,parts,tools",
        },
        {
          say: "Such parts come in four kinds. The better your team knows a part, the smaller the risk.",
          cue: "reuse",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For function points, make the table, add up, and put the sum of the factors into the formula.",
          cue: "write:2",
        },
        {
          say: "For COCOMO, name the class and write its constants. A microwave oven is embedded, for example.",
          cue: "write:3",
        },
        {
          say: "Then effort, time and people, in this order, each with its unit.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const kloc = rand.of([12, 18, 32, 40]);
    const kind = rand.of<Class>(["organic", "semidetached", "embedded"]);
    const one = estimate(kind, kloc);
    const { a, b, d } = cocomo[kind];
    const given = rand.of([60, 100, 150, 240]);
    const months = 2.5 * given ** 0.35;
    const [ins, outs] = rand.of([
      [15, 10],
      [24, 16],
      [30, 12],
    ]);
    const [asks, files] = rand.of([
      [10, 3],
      [8, 5],
      [12, 4],
    ]);
    const rate = rand.of([2, 3, 4]);
    const raw = ins * 4 + outs * 5 + asks * 4 + files * 10 + 7;
    const factor = 0.65 + 0.14 * rate;
    const points = rand.of([240, 360, 480]);
    const speed = rand.of([6, 8, 10]);
    const pay = rand.of([50000, 60000, 70000]);
    const drivers = rand.of([
      [1.15, 1.06],
      [1.3, 0.91],
      [1.08, 1.17],
    ]);
    const small = rand.of([6, 9, 14]);
    const start = 3.2 * small ** 1.05;
    return [
      number(
        `A project has ${ins} inputs, ${outs} outputs, ${asks} inquiries, ${files} files and 1 interface, all of average weight (4, 5, 4, 10 and 7). Each of the 14 factors is ${rate}. How many function points is that?`,
        raw * factor,
        "FP",
        `Total: $${ins * 4} + ${outs * 5} + ${asks * 4} + ${files * 10} + 7 = ${raw}$. Factor: $0.65 + 0.01 \\times ${14 * rate} = ${tidy(factor)}$. So $FP = ${tidy(raw * factor, 1)}$.`,
      ),
      number(
        `A software has ${points} function points. One person makes ${speed} FP a month, and costs ${money(pay)} Tk a month. What does it cost, in Tk?`,
        (points / speed) * pay,
        "Tk",
        `Effort: $${points} / ${speed} = ${points / speed}$ person-months. Cost: $${points / speed} \\times ${inMath(pay)} = ${inMath((points / speed) * pay)}$ Tk.`,
      ),
      number(
        `Find the effort of ${kind === "organic" ? "an organic" : kind === "embedded" ? "an embedded" : "a semidetached"} project with ${kloc} KLOC. Use basic COCOMO with $a = ${a}$ and $b = ${b}$.`,
        one.effort,
        "person-months",
        `$E = ${a} \\times ${kloc}^{${b}} = ${tidy(one.effort, 1)}$ person-months. The time would be $2.5E^{${d}} = ${tidy(one.months, 1)}$ months.`,
      ),
      number(
        `A semidetached project needs ${given} person-months. How many months does it take? Use $c = 2.5$ and $d = 0.35$.`,
        months,
        "months",
        `$D = 2.5 \\times ${given}^{0.35} = ${tidy(months, 1)}$ months. That is $${given} / ${tidy(months, 1)} = ${tidy(given / months, 1)}$ people on average, so you plan ${Math.ceil(given / months)}.`,
      ),
      number(
        `Intermediate COCOMO for an organic project: ${small} KLOC, $a = 3.2$, $b = 1.05$. Two cost drivers have the factors ${drivers[0]} and ${drivers[1]}. How big is the effort?`,
        start * drivers[0] * drivers[1],
        "person-months",
        `$EAF = ${drivers[0]} \\times ${drivers[1]} = ${tidy(drivers[0] * drivers[1], 3)}$. Then $E = 3.2 \\times ${small}^{1.05} \\times ${tidy(drivers[0] * drivers[1], 3)} = ${tidy(start * drivers[0] * drivers[1], 1)}$. The factors are multiplied, never added.`,
      ),
      sort(
        rand,
        "Direct or indirect measure?",
        {
          Direct: [
            rand.of(["Lines of code", "Memory in use"]),
            rand.of(["Hours that were worked", "Money that was spent"]),
            "Errors that users reported",
          ],
          Indirect: [
            rand.of(["Quality", "Reliability"]),
            rand.of(["Complexity", "Usability"]),
          ],
        },
        "Direct measures are counted or read off. Indirect ones have to be worked out from several direct ones.",
      ),
      choice(
        rand,
        rand.of([
          "Which project is embedded?",
          "For which project do you take the constants 3.6 and 1.20?",
        ]),
        [
          rand.of([
            "The control of an airbag",
            "The software of an insulin pump",
          ]),
          "A new database system by a mixed team",
          "A price list for a small shop",
          "A home page for a sports club",
        ],
        "It is tied to hardware and has hard limits for time and safety. A database system by a mixed team is semidetached. The other two are small and familiar, so organic.",
      ),
    ];
  },
  written: [
    (rand) => {
      const kloc = rand.of([30, 50, 80]);
      const { effort, months, people } = estimate("embedded", kloc);
      return {
        ask: `Explain the COCOMO model. The control software of a lift is estimated at ${money(kloc * 1000)} lines of code. Find the effort, the development time and the people required.`,
        guide: [
          [
            1,
            "Constructive cost model by Boehm: effort, time and staff from the estimated size. It has a basic, an intermediate and an advanced form",
          ],
          [
            1,
            `The software controls hardware within strict limits, so it's embedded: $a = 3.6$, $b = 1.20$, $c = 2.5$, $d = 0.32$. ${kloc} KLOC`,
          ],
          [
            1,
            `$E = 3.6 \\times ${kloc}^{1.20} = ${tidy(effort, 1)}$ person-months`,
          ],
          [
            1,
            `$D = 2.5 \\times ${tidy(effort, 1)}^{0.32} = ${tidy(months, 1)}$ months`,
          ],
          [
            1,
            `$P = ${tidy(effort, 1)} / ${tidy(months, 1)} = ${tidy(people, 1)}$, so ${Math.ceil(people)} people`,
          ],
        ],
      };
    },
    (rand) => {
      const [ins, outs] = rand.of([
        [18, 14],
        [22, 20],
        [28, 16],
      ]);
      const sum = rand.of([35, 40, 45]);
      const speed = rand.of([15, 20]);
      const raw = ins * 3 + outs * 5 + 12 * 4 + 6 * 15 + 3 * 5;
      const factor = 0.65 + 0.01 * sum;
      const points = raw * factor;
      return {
        ask: `A project has ${ins} simple inputs (weight 3), ${outs} average outputs (5), 12 average inquiries (4), 6 complex files (15) and 3 simple interfaces (5). The 14 factors add up to ${sum}. Find the function points. One person makes ${speed} FP a month, 36 defects were found, and there are 300 pages of documents. Find the effort, the quality and the documentation.`,
        guide: [
          [2, `The table: $${ins * 3} + ${outs * 5} + 48 + 90 + 15 = ${raw}$`],
          [
            1,
            `$FP = ${raw} \\times (0.65 + 0.01 \\times ${sum}) = ${raw} \\times ${tidy(factor)} = ${tidy(points, 1)}$`,
          ],
          [
            1,
            `Effort: $${tidy(points, 1)} / ${speed} = ${tidy(points / speed, 1)}$ person-months`,
          ],
          [
            1,
            `Quality: $36 / ${tidy(points, 1)} = ${tidy(36 / points, 3)}$ defects per FP. Documentation: $300 / ${tidy(points, 1)} = ${tidy(300 / points)}$ pages per FP`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "0b4abe5f-a293-480a-b277-02a2e93f206e",
      "51b88fae-8b15-4a9d-a801-1bb88892b7a2",
    ],
    final: [
      "42fc8c36-0c7c-4d19-b12e-b0ffe68089de",
      "8b188402-01bd-400e-b43b-ffa04b503932",
      "e5dad347-9b90-4276-b652-6109fb508db0",
      "875ce1c8-9c67-4632-8e5c-0e5f70b635fb",
      "a065be74-9ae7-4350-9051-f0046d6bf5a5",
      "73851a7e-64c9-4db5-9e9b-4daea9f63d65",
    ],
  },
};
export default lesson;
