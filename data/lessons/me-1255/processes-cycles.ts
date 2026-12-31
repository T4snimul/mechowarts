import { dot, graph, path, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { frame, tidy } from "./parts-thermo-a";

const procPlot = {
  ...frame,
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
  xName: "V",
  yName: "p",
};
const place = placeIn(procPlot);
const [ax, ay] = place(2, 2);
const [bx, by] = place(8, 5);

const process = [
  graph({
    ...procPlot,
    curves: [
      {
        f: (x) => 2 + 3 * ((x - 2) / 6) ** 2,
        from: 2,
        to: 8,
        part: "rev",
        tone: "action",
      },
      {
        f: (x) => 2 + 0.5 * (x - 2),
        from: 2,
        to: 8,
        part: "irrev",
        dashed: true,
      },
    ],
  }),
  dot(ax, ay, { part: "ends" }),
  dot(bx, by, { part: "ends" }),
  text(ax - 18, ay + 6, "A", { part: "ends", at: "end" }),
  text(bx + 18, by - 10, "B", { part: "ends", at: "start" }),
  text(265, 314, "reversible", { part: "rev", small: true }),
  text(262, 180, "irreversible", { part: "irrev", small: true }),
];

const cyclePlot = {
  ...frame,
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
  xName: "V",
  yName: "p",
};
const cp = placeIn(cyclePlot);
const p1 = cp(2, 1.5);
const p2 = cp(2, 8);
const p3 = cp(8, 6.5);
const p4 = cp(8, 1.5);
const up = cp(5, 9.7);
const down = cp(5, 0.2);
/** Which way the cycle runs. */
const head = (x: number, y: number, angle: number) => {
  const wing = (turn: number) =>
    `${x - 15 * Math.cos(angle + turn)} ${y - 15 * Math.sin(angle + turn)}`;
  return path(`M${wing(0.45)}L${x} ${y}L${wing(-0.45)}`, {
    part: "loop",
    tone: "action",
  });
};
const cycle = [
  graph({
    ...cyclePlot,
    curves: [],
  }),
  path(
    `M${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}Q${up[0]} ${up[1]} ${p3[0]} ${p3[1]}L${p4[0]} ${p4[1]}Q${down[0]} ${down[1]} ${p1[0]} ${p1[1]}Z`,
    { part: "loop", tone: "action" },
  ),
  ...([p1, p2, p3, p4] as [number, number][]).map(([x, y]) =>
    dot(x, y, { part: "points" }),
  ),
  text(p1[0] - 18, p1[1] + 4, "1", { part: "points", at: "end" }),
  text(p2[0] - 18, p2[1] + 4, "2", { part: "points", at: "end" }),
  text(p3[0] + 18, p3[1] + 4, "3", { part: "points", at: "start" }),
  text(p4[0] + 18, p4[1] + 4, "4", { part: "points", at: "start" }),
  head(190, 195, -Math.PI / 2),
  head(347, 95, 0.15),
  head(490, 231, Math.PI / 2),
  head(333, 315.4, Math.PI),
  text(340, 222, "W = area", { part: "area" }),
];

const lesson: Lesson = {
  id: "processes-cycles",
  course: "ME 1255",
  title: "Processes, cycles and reversibility",
  topics: ["Process and Cycles"],
  asked:
    "Three finals (2019, 2022 and 2023) asked 2 to 4 marks on cycles, reversible and irreversible processes and the conditions for reversibility. No class test has asked it yet.",
  recap: "write",
  stages: {
    process: {
      label:
        "A pressure-volume graph with states A and B joined by a curved reversible path and a straight dashed irreversible path.",
      draw: process,
    },
    cycle: {
      label:
        "A closed loop on a pressure-volume graph that runs clockwise through states one to four, with the enclosed area marked as work.",
      draw: cycle,
    },
    types: {
      head: ["Reversible", "Irreversible"],
      rows: [
        ["No friction", "Friction present"],
        ["Very slow, near equilibrium", "Fast, far from equilibrium"],
        ["Heat crosses a tiny gap in T", "Heat crosses a big gap in T"],
        ["No free expansion", "Sudden expansion"],
        ["Can be undone exactly", "Cannot be undone"],
      ],
    },
    write: {
      steps: [
        "Define the process, or the cycle if it returns to its start",
        "Draw the path on a p V diagram and label the states",
        "For a cycle, state that $\\Delta U = 0$, so $Q_{net} = W_{net}$",
        "For reversibility, list: slow, no friction, no finite $\\Delta T$, no free expansion",
        "Contrast with a real irreversible process",
      ],
    },
  },
  scenes: [
    {
      id: "process",
      title: "Process and path",
      lines: [
        {
          say: "A process is the path from one state to another. The same two states can be joined by many different paths.",
          cue: "process:ends",
        },
        {
          say: "On a p V diagram, each path is a different process, with its own work and its own heat.",
          cue: "process:rev,irrev",
        },
        {
          say: "A reversible process is slow enough to stay almost in equilibrium at every instant.",
          cue: "process:rev",
        },
        {
          say: "It has no friction and no sudden expansion across a finite pressure difference.",
          cue: "process:rev",
        },
        {
          say: "An irreversible process has friction or happens fast, so the path cannot be undone exactly.",
          cue: "process:irrev",
        },
      ],
      stop: {
        question:
          "A gas expands quickly through a valve into an empty tank. What kind of process is this?",
        choices: [
          "Irreversible, because it is sudden and unrestrained",
          "Reversible, because no heat enters the gas",
          "Reversible, because the tank is insulated",
          "Reversible, because the gas does no work",
        ],
        answer: 0,
        because:
          "A sudden expansion across a finite pressure difference cannot be reversed. Being adiabatic does not make a process reversible.",
      },
    },
    {
      id: "cycle",
      title: "Cycle",
      lines: [
        {
          say: "A cycle begins and ends at the same state. Inside it the state changes, but the start and end are equal.",
          cue: "cycle:points",
        },
        {
          say: "Internal energy is a property, so its net change over a whole cycle is zero.",
          cue: "cycle:loop",
          formula: "\\Delta U_{cycle} = 0",
        },
        {
          say: "By the first law, net heat in equals net work out. Both equal the area inside the p V loop.",
          cue: "cycle:area",
          formula: "Q_{net} = W_{net}",
        },
        {
          say: "Clockwise on the p V diagram gives work out. Anticlockwise needs work in.",
          cue: "cycle:loop",
        },
      ],
      stop: {
        question:
          "A heat engine cycle does 150 kJ of net work. How much net heat does it receive?",
        say: "A heat engine cycle does one hundred and fifty kilojoules of net work. How much net heat does it receive?",
        choices: ["150 kJ", "0 kJ", "75 kJ", "300 kJ"],
        answer: 0,
        because:
          "For a cycle the change in internal energy is zero, so net heat equals net work, which is 150 kJ.",
      },
    },
    {
      id: "conditions",
      title: "When a process is reversible",
      lines: [
        {
          say: "The first condition is no friction. Friction turns work into heat, and you cannot get that work back.",
          cue: "types:1",
        },
        {
          say: "The second is an infinitely slow process, so the system is always almost in equilibrium.",
          cue: "types:2",
        },
        {
          say: "The third is no heat transfer across a finite temperature difference. Heat must cross only a tiny gap.",
          cue: "types:3",
        },
        {
          say: "The fourth is no free expansion, and every part of the path must be reversible.",
          cue: "types:4",
        },
      ],
      stop: {
        question: "Which condition belongs to a reversible process?",
        choices: [
          "Heat flows across an infinitesimally small temperature difference",
          "A piston rubs against its cylinder",
          "A gas rushes into an empty space",
          "The process finishes in a fraction of a second",
        ],
        answer: 0,
        because:
          "A reversible process stays in equilibrium at every moment. That needs a tiny temperature gap, no friction and very slow change.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First define the process. If it returns to its start, call it a cycle.",
          cue: "write:1",
        },
        {
          say: "Draw the path on a p V diagram and label the states in order.",
          cue: "write:2",
        },
        {
          say: "For a cycle, state that internal energy has zero net change, so net heat equals net work.",
          cue: "write:3",
          formula: "Q_{net} = W_{net}",
        },
        {
          say: "For a reversible process, list: very slow, no friction, no finite temperature difference, no free expansion.",
          cue: "write:4",
        },
        {
          say: "Say that a real process is irreversible because of friction and finite differences.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const qin = rand.of([500, 600, 750, 900]);
    const qout = rand.of([200, 300, 350, 400]);
    const heatIn = rand.of([400, 500, 800, 1000]);
    const work = rand.of([100, 150, 200, 250]);
    const net = qin - qout;
    const eta = (work / heatIn) * 100;
    return [
      number(
        `A cycle receives ${qin} kJ of heat and rejects ${qout} kJ. What net work does it do?`,
        net,
        "kJ",
        `For a cycle $Q_{net} = W_{net}$, so $W = ${qin} - ${qout} = ${net}$ kJ.`,
      ),
      number(
        `A cycle receives ${heatIn} kJ of heat and does ${work} kJ of net work. What is its thermal efficiency in percent?`,
        eta,
        "%",
        `Thermal efficiency is net work over heat supplied: $\\eta = ${work}/${heatIn} \\times 100 = ${tidy(eta, 1)}$%.`,
      ),
      choice(
        rand,
        "Which statement is true for every thermodynamic cycle?",
        [
          "Net heat equals net work",
          "Net work is always zero",
          "Heat and work are state properties",
          "Internal energy increases each cycle",
        ],
        "Internal energy returns to its starting value over a cycle, so its net change is zero and net heat equals net work.",
      ),
      choice(
        rand,
        "Which pair are both conditions for a reversible process?",
        [
          "Infinitely slow and no friction",
          "Fast and no friction",
          "Slow and across a finite temperature gap",
          "Adiabatic and free expansion",
        ],
        "A reversible process stays near equilibrium and has no friction, no finite temperature gap and no free expansion.",
      ),
      sort(
        rand,
        "Reversible or irreversible?",
        {
          Reversible: [
            "Infinitely slow compression",
            "Frictionless piston motion",
            "Heat flow at almost equal temperatures",
          ],
          Irreversible: [
            "Sudden expansion into a vacuum",
            "Piston rubbing in a cylinder",
            "Heat flow across a large temperature gap",
          ],
        },
        "Reversible processes are slow, frictionless and cross only infinitesimal differences. Real sudden or rubbing processes are irreversible.",
      ),
      order(
        rand,
        "Show that net heat equals net work for a cycle. Put the steps in order.",
        [
          "Start with the first law for a closed system",
          "Note that internal energy returns to its initial value",
          "Write $\\Delta U = 0$ for the whole cycle",
          "Conclude that $Q_{net} = W_{net}$",
        ],
        "The first law is $Q = \\Delta U + W$. For a cycle $\\Delta U$ is zero, so $Q_{net} = W_{net}$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const qin = rand.of([640, 720, 800]);
      const qout = rand.of([400, 480, 520]);
      const net = qin - qout;
      const eta = (net / qin) * 100;
      return {
        ask: `(a) Define a thermodynamic cycle and show that its net heat equals its net work. (b) Distinguish a reversible process from an irreversible process, and list the conditions for reversibility. (c) A cycle receives ${qin} kJ of heat and rejects ${qout} kJ. Find its net work and thermal efficiency.`,
        guide: [
          [
            1,
            "A cycle is a process whose final state is the same as its initial state",
          ],
          [
            1,
            "By the first law $Q = \\Delta U + W$; over a cycle $\\Delta U = 0$, so $Q_{net} = W_{net}$",
          ],
          [
            1,
            "Reversible: slow, in equilibrium throughout, can be undone exactly; irreversible: friction, finite differences, sudden change",
          ],
          [
            2,
            "Conditions: infinitely slow or quasi-static, no friction, no heat transfer across a finite temperature difference, no free expansion",
          ],
          [1, `Net work $= ${qin} - ${qout} = ${net}$ kJ`],
          [
            1,
            `Efficiency $\\eta = ${net}/${qin} \\times 100 = ${tidy(eta, 1)}$%`,
          ],
        ],
        figure: {
          label:
            "A closed cycle on a pressure-volume diagram through states one to four with the enclosed area marked as work.",
          draw: cycle,
        },
      };
    },
    () => ({
      ask: "Why is a real process always irreversible? Give one example, and explain why a reversible process cannot be achieved in practice.",
      guide: [
        [
          1,
          "Real processes have friction, which converts work to heat and cannot be undone",
        ],
        [
          1,
          "They happen at finite speed, so pressure and temperature are not uniform and equilibrium is not maintained",
        ],
        [
          1,
          "Example: a piston moving in a cylinder with friction, or heat flowing across a finite temperature difference",
        ],
        [
          1,
          "Reversibility needs an infinitely slow, frictionless process, which would take infinite time",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "4101053a-cbf3-49fe-b7ee-ff36ce7aa5a4",
      "4305c2fe-7f93-40c9-928f-44396f26c0de",
      "a3ee0393-c3bb-47d2-9f5b-3faf221bfdf9",
    ],
  },
};
export default lesson;
