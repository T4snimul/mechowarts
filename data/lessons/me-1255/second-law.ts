import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { frame, tidy } from "./parts-thermo-a";

const engine = [
  box(220, 18, 240, 64, ["hot T_1"], { part: "hot" }),
  box(260, 140, 160, 90, ["engine"], { part: "engine" }),
  box(220, 300, 240, 64, ["cold T_2"], { part: "cold" }),
  arrow(340, 84, 340, 136, { part: "q1", tone: "action" }),
  arrow(340, 234, 340, 296, { part: "q2", tone: "action" }),
  arrow(424, 185, 600, 185, { part: "w", tone: "action" }),
  text(360, 106, "Q_1", { part: "q1", at: "start", small: true }),
  text(360, 262, "Q_2", { part: "q2", at: "start", small: true }),
  text(515, 160, "W", { part: "w" }),
];

const carnotPlot = {
  ...frame,
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
  xName: "s",
  yName: "T",
  yMarks: [
    [3, "T_2"],
    [7, "T_1"],
  ] as [number, string][],
};
const cp = placeIn(carnotPlot);
const c1 = cp(2.5, 7);
const c2 = cp(7.5, 7);
const c3 = cp(7.5, 3);
const c4 = cp(2.5, 3);

const carnot = [
  graph({ ...carnotPlot, curves: [] }),
  path(
    `M${c1[0]} ${c1[1]}L${c2[0]} ${c2[1]}L${c3[0]} ${c3[1]}L${c4[0]} ${c4[1]}Z`,
    { part: "loop", tone: "action" },
  ),
  arrow(320, c1[1], 360, c1[1], { part: "loop", tone: "action" }),
  arrow(c2[0], 180, c2[0], 210, { part: "loop", tone: "action" }),
  arrow(360, c3[1], 320, c3[1], { part: "loop", tone: "action" }),
  arrow(c4[0], 210, c4[0], 180, { part: "loop", tone: "action" }),
  ...([c1, c2, c3, c4] as [number, number][]).map(([x, y]) =>
    dot(x, y, { part: "points" }),
  ),
  text(c1[0] - 18, c1[1] + 4, "1", { part: "points", at: "end" }),
  text(c2[0] + 18, c2[1] + 4, "2", { part: "points", at: "start" }),
  text(c3[0] + 18, c3[1] + 4, "3", { part: "points", at: "start" }),
  text(c4[0] - 18, c4[1] + 4, "4", { part: "points", at: "end" }),
];

const pmm2 = [
  box(30, 165, 120, 80, ["T"], { part: "source" }),
  arrow(154, 205, 256, 205, { part: "heat", tone: "action" }),
  box(260, 155, 180, 100, ["PMM-2"], { part: "engine" }),
  arrow(444, 205, 620, 205, { part: "work", tone: "action" }),
  text(205, 174, "Q", { part: "heat" }),
  text(535, 174, "W = Q", { part: "work" }),
  text(350, 300, "no cold body", { part: "cold" }),
];

const clausius = [
  box(220, 40, 240, 70, ["hot body"], { part: "hot" }),
  box(220, 290, 240, 70, ["cold body"], { part: "cold" }),
  line(340, 286, 340, 118, { part: "heat", tone: "action", dashed: true }),
  path("M333 132L340 116L347 132", { part: "heat", tone: "action" }),
  text(318, 200, "heat", { part: "heat", at: "end" }),
  text(364, 200, "not by itself", { part: "heat", at: "start" }),
];

const lesson: Lesson = {
  id: "second-law",
  course: "ME 1255",
  title: "The second law and the Carnot cycle",
  topics: ["Laws of Thermodynamics"],
  asked:
    "Five finals (2016, 2017, 2019, 2021 and 2023) asked 2 to 5 marks on the statements of the second law, PMM-2, Carnot's theorem and the maximum efficiency or COP. Two class tests asked 5 and 6 marks on the same ideas.",
  recap: "write",
  stages: {
    engine: {
      label:
        "A heat engine between a hot body at T one and a cold body at T two, taking heat Q one, giving work W and rejecting Q two.",
      draw: engine,
    },
    carnot: {
      label:
        "A Carnot cycle rectangle on a temperature-entropy diagram between T one and T two through four states.",
      draw: carnot,
    },
    pmm2: {
      label:
        "A machine labelled PMM-2 taking heat from one reservoir and giving work with no cold body.",
      draw: pmm2,
    },
    clausius: {
      label:
        "A hot body above a cold body. A dashed arrow from the cold body up to the hot one shows heat that does not flow by itself.",
      draw: clausius,
    },
    compare: {
      head: ["Device", "Useful effect", "Best value"],
      rows: [
        ["Engine", "Work out", "$1 - T_2/T_1$"],
        ["Refrigerator", "Heat from cold", "$T_2/(T_1-T_2)$"],
        ["Heat pump", "Heat to hot", "$T_1/(T_1-T_2)$"],
      ],
    },
    write: {
      steps: [
        "Name the device and its useful effect",
        "State the second law and explain degradation of energy",
        "Convert temperatures to kelvin",
        "Use $\\eta$ or COP for a Carnot device",
        "Compare any claim with the Carnot limit",
      ],
    },
  },
  scenes: [
    {
      id: "engine",
      title: "Heat engine",
      lines: [
        {
          say: "A heat engine takes heat from a hot body, turns part of it into work, and rejects the rest to a cold body.",
          cue: "engine:hot,cold,q1,q2,w",
        },
        {
          say: "No engine can turn all that heat into work. Some energy must always be rejected to the cold body.",
          cue: "engine:q2,cold",
        },
        {
          say: "Its efficiency is work out over heat in, which equals one minus heat rejected over heat in.",
          cue: "engine:w,q1,q2",
          formula: "\\eta = 1 - \\dfrac{Q_2}{Q_1}",
        },
        {
          say: "A thermal reservoir is a body so large that its temperature stays the same when it gives or takes heat, like the sea.",
          cue: "engine:hot,cold",
          formula: "",
        },
        {
          say: "The Kelvin Planck statement says no device can run in a cycle, take heat from one reservoir and produce work with no other change.",
          cue: "engine:hot,engine",
        },
      ],
      stop: {
        question:
          "A cyclic engine takes 600 kJ of heat and rejects 450 kJ to the cold body. What is its efficiency?",
        say: "A cyclic engine takes six hundred kilojoules of heat and rejects four hundred and fifty kilojoules to the cold body. What is its efficiency?",
        choices: ["25%", "75%", "33%", "150%"],
        answer: 0,
        because:
          "Work is $600 - 450 = 150$ kJ, so efficiency is $150/600 = 25\\%$.",
      },
    },
    {
      id: "carnot",
      title: "Carnot cycle",
      lines: [
        {
          say: "Carnot showed the best possible cycle is reversible: two isothermal steps and two adiabatic steps.",
          cue: "carnot:loop",
        },
        {
          say: "On a temperature entropy diagram it is a rectangle between the hot temperature T one and the cold temperature T two.",
          cue: "carnot:loop,points",
        },
        {
          say: "Its efficiency depends only on the two absolute temperatures: one minus T two over T one.",
          cue: "carnot:loop",
          formula: "\\eta_{Carnot} = 1 - \\dfrac{T_2}{T_1}",
        },
        {
          say: "Use kelvin, never degrees Celsius, in this formula. Add two hundred and seventy three to a Celsius reading.",
          cue: "carnot:points",
        },
        {
          say: "Carnot's theorem says no engine between the same two temperatures can be better, and all reversible engines have the same efficiency.",
          cue: "carnot:loop",
        },
      ],
      stop: {
        question:
          "An engine works between 600 K and 300 K. What is its maximum possible efficiency?",
        say: "An engine works between six hundred kelvin and three hundred kelvin. What is its maximum possible efficiency?",
        choices: ["50%", "25%", "75%", "33%"],
        answer: 0,
        because: "For a Carnot engine, $\\eta = 1 - 300/600 = 0.5 = 50\\%$.",
      },
    },
    {
      id: "fridge",
      title: "Refrigerator and heat pump",
      lines: [
        {
          say: "For a refrigerator the useful effect is heat taken from the cold space. Its COP is T two over T one minus T two.",
          cue: "compare:2",
          formula: "COP_{ref} = \\dfrac{T_2}{T_1 - T_2}",
        },
        {
          say: "A heat pump uses the same cycle, but its useful effect is heat delivered to the hot space.",
          cue: "compare:3",
        },
        {
          say: "Its COP is T one over T one minus T two. That is one more than the refrigerator COP.",
          cue: "compare:3",
          formula: "COP_{hp} = \\dfrac{T_1}{T_1 - T_2}",
        },
        {
          say: "A refrigerator or heat pump with a COP above the Carnot value is impossible. A claim that beats it breaks the second law.",
          cue: "compare:3",
        },
      ],
      stop: {
        question:
          "A Carnot refrigerator works between 300 K and 270 K. What is its COP?",
        say: "A Carnot refrigerator works between three hundred kelvin and two hundred and seventy kelvin. What is its COP?",
        choices: ["9", "0.9", "10", "1.1"],
        answer: 0,
        because:
          "For a Carnot refrigerator, $COP = T_2/(T_1 - T_2) = 270/30 = 9$.",
      },
    },
    {
      id: "pmm2",
      title: "Statements and PMM-2",
      lines: [
        {
          say: "The Clausius statement says heat cannot flow from a cold body to a hot body by itself.",
          cue: "clausius:hot,cold,heat",
        },
        {
          say: "A device that turns heat from a single reservoir into work in a cycle is a perpetual motion machine of the second kind.",
          cue: "pmm2:source,heat,engine,work",
        },
        {
          say: "It does not create energy, so the first law allows it. The second law forbids it, so P M M two is impossible.",
          cue: "pmm2:engine,cold",
        },
        {
          say: "The second law is called the law of degradation of energy because every real process spreads energy and leaves less able to do work.",
          cue: "engine:q2,cold",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First name the device and what you want: work out for an engine, heat from the cold space for a refrigerator.",
          cue: "write:1",
        },
        {
          say: "State the second law statement, then explain why it is called the law of degradation of energy.",
          cue: "write:2",
        },
        {
          say: "For a Carnot problem, convert both temperatures to kelvin before using any formula.",
          cue: "write:3",
        },
        {
          say: "For an engine use one minus T two over T one. For a refrigerator use T two over T one minus T two.",
          cue: "write:4",
          formula: "\\eta = 1 - \\dfrac{T_2}{T_1}",
        },
        {
          say: "For a claim, find its efficiency and compare with the Carnot value. If it is higher, the claim is false.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [hot, cold] = rand.of([
      [527, 27],
      [727, 27],
      [927, 327],
      [527, 227],
    ]);
    const t1 = hot + 273;
    const t2 = cold + 273;
    const eta = (1 - t2 / t1) * 100;

    const [fh, fc] = rand.of([
      [27, -3],
      [27, -23],
      [47, -33],
      [27, -13],
    ]);
    const fk1 = fh + 273;
    const fk2 = fc + 273;
    const cop = fk2 / (fk1 - fk2);

    const q1 = rand.of([600, 750, 800, 900]);
    const q2 = rand.of([300, 350, 400, 450]);
    const w = q1 - q2;

    return [
      number(
        `A Carnot engine works between ${hot} °C and ${cold} °C. What is its maximum efficiency in percent?`,
        eta,
        "%",
        `Convert to kelvin first: $T_1 = ${t1}$ K and $T_2 = ${t2}$ K. Then $\\eta = 1 - ${t2}/${t1} = ${tidy(eta, 1)}$%.`,
      ),
      number(
        `A Carnot refrigerator works between ${fh} °C and ${fc} °C. What is its COP?`,
        cop,
        "",
        `$T_1 = ${fk1}$ K and $T_2 = ${fk2}$ K. $COP = T_2/(T_1 - T_2) = ${fk2}/${fk1 - fk2} = ${tidy(cop, 2)}$.`,
      ),
      number(
        `A heat engine receives ${q1} kJ from the hot body and rejects ${q2} kJ to the cold body in each cycle. How much work does it do?`,
        w,
        "kJ",
        `For a cycle, $W = Q_1 - Q_2 = ${q1} - ${q2} = ${w}$ kJ.`,
      ),
      choice(
        rand,
        "Which statement is the Kelvin-Planck statement of the second law?",
        [
          "No cyclic device can turn heat from one reservoir completely into work",
          "Heat cannot flow from a cold body to a hot body by itself",
          "Energy can be converted from one form to another",
          "Two bodies in thermal equilibrium have the same temperature",
        ],
        "Kelvin-Planck forbids a cyclic engine that takes heat from a single reservoir and gives work with no other change.",
      ),
      choice(
        rand,
        "Why is the second law called the law of degradation of energy?",
        [
          "Every real process leaves less energy able to do useful work",
          "Energy is destroyed in every real process",
          "Heat can never be converted into work",
          "Work is converted into heat without any loss of quality",
        ],
        "Energy is conserved, but real processes spread it out at lower temperatures, so less of it can do work.",
      ),
      sort(
        rand,
        "Which formula belongs to which device?",
        {
          "Engine efficiency": ["$W/Q_1$", "$1 - T_2/T_1$"],
          "Refrigerator COP": ["$Q_2/W$", "$T_2/(T_1 - T_2)$"],
          "Heat pump COP": ["$Q_1/W$", "$T_1/(T_1 - T_2)$"],
        },
        "An engine wants work, a refrigerator wants heat from the cold space, and a heat pump wants heat delivered to the hot space.",
      ),
      order(
        rand,
        "Put the four steps of a Carnot engine cycle in order. Start where heat is taken in.",
        [
          "Isothermal expansion at the hot temperature",
          "Reversible adiabatic expansion",
          "Isothermal compression at the cold temperature",
          "Reversible adiabatic compression",
        ],
        "Carnot alternates an isothermal step and an adiabatic step, with heat taken in at $T_1$ and rejected at $T_2$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const t1 = rand.of([800, 900]);
      const t2 = 300;
      const eta = (1 - t2 / t1) * 100;
      const ref = t2 / (t1 - t2);
      const hp = t1 / (t1 - t2);
      return {
        ask: `(a) State the Kelvin-Planck statement of the second law of thermodynamics and state Carnot's theorem. (b) An engine, a refrigerator and a heat pump work between ${t1} K and ${t2} K. Find the maximum efficiency of the engine and the maximum COP of the other two.`,
        guide: [
          [
            2,
            "Kelvin-Planck: no cyclic device can take heat from a single reservoir and produce work with no other effect",
          ],
          [
            1,
            "Carnot's theorem: no engine working between the same two temperatures is more efficient than a reversible engine; all reversible engines have the same efficiency",
          ],
          [1, `Engine: $\\eta = 1 - ${t2}/${t1} = ${tidy(eta, 1)}$%`],
          [1, `Refrigerator: $COP = ${t2}/(${t1} - ${t2}) = ${tidy(ref, 2)}$`],
          [1, `Heat pump: $COP = ${t1}/(${t1} - ${t2}) = ${tidy(hp, 2)}$`],
        ],
        figure: {
          label:
            "A heat engine between a hot body at T one and a cold body at T two, taking heat Q one, giving work W and rejecting Q two.",
          draw: engine,
        },
      };
    },
    () => ({
      ask: "(a) Why is the second law called the law of degradation of energy? (b) What is PMM-2 and why is it impossible? (c) A device claims to take 700 kJ of heat from a reservoir at 500 K and reject 200 kJ to a reservoir at 300 K in a cycle. Check whether the claim violates the second law.",
      guide: [
        [
          1,
          "Energy is conserved but real processes spread it at lower temperatures, leaving less able to do work",
        ],
        [
          1,
          "PMM-2 would convert heat from one reservoir completely into work in a cycle; the Kelvin-Planck statement forbids it",
        ],
        [
          1,
          "Work claimed $= 700 - 200 = 500$ kJ, so claimed efficiency $= 500/700 = 71.4$%",
        ],
        [1, "Carnot limit $= 1 - 300/500 = 40.0$%"],
        [
          1,
          "The claimed efficiency is above the Carnot limit, so the claim violates the second law",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "ec311275-d171-4d9e-8144-41091317ce61",
      "b1e604f5-3fb5-4a09-b6e4-2a180c1c0c11",
    ],
    final: [
      "2e978cd0-b644-4404-bab4-e7a89fbde78a",
      "36e8494b-cd36-4445-bdb7-2fc45e766260",
      "a5530cc6-8036-4503-b659-3bbe28906729",
      "f3b2b135-1b44-4263-bdca-d9d2c9fba2fa",
      "e1e24d0e-c8df-410a-8154-c36aaa144ca0",
      "613f4b04-2bb0-489f-beef-a2e40e04e4d2",
    ],
  },
};
export default lesson;
