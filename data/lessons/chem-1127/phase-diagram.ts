import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { waterDiagram } from "./parts-chem1127-b";

/** Heating at 1 atm: it meets the curves at 0 and at 100 °C. */
const water: Draw = [
  waterDiagram,
  line(90, 200, 620, 200, { part: "one", tone: "action", dashed: true }),
  text(40, 200, "1 atm", { part: "one", small: true }),
  dot(249, 200, { part: "one", tone: "action" }),
  dot(423, 200, { part: "one", tone: "action" }),
  path("M249 210V370M423 210V370", { part: "one", dashed: true, tone: "soft" }),
  text(240, 400, "0 °C", { part: "one", small: true }),
  text(423, 400, "100 °C", { part: "one", small: true }),
];

const carbon: Draw = [
  arrow(80, 370, 650, 370),
  arrow(80, 370, 80, 20),
  text(646, 402, "temperature", { at: "end" }),
  text(98, 20, "pressure", { at: "start" }),
  path("M100 352Q220 320 300 210", { part: "sublime" }),
  path("M300 210L372 50", { part: "melt" }),
  path("M300 210Q470 175 580 70", { part: "boil" }),
  text(190, 130, "solid", { part: "solid" }),
  text(440, 100, "liquid", { part: "liquid" }),
  text(480, 260, "gas", { part: "gas" }),
  dot(300, 210, { part: "triple", tone: "action" }),
  text(318, 240, "5.1 atm", { part: "triple", tone: "action", at: "start" }),
  line(90, 310, 620, 310, { part: "one", tone: "action", dashed: true }),
  text(40, 310, "1 atm", { part: "one", small: true }),
  dot(210, 310, { part: "one", tone: "action" }),
];

const lesson: Lesson = {
  id: "phase-diagram",
  course: "Chem 1127",
  title: "Phase diagram of water: areas, curves and the triple point",
  topics: ["Phase diagram of monocomponent system."],
  asked:
    "Once in the five finals of the bank (2024), for 5 marks: draw the diagram of ice, water and vapour, and apply the phase rule to it.",
  recap: "write",
  stages: {
    water: {
      label:
        "Phase diagram of water, not to scale. Three curves meet at the triple point O. OB rises to it between ice and vapour. OA rises to the right between water and vapour and ends at the critical point A. OC between ice and water is steep and leans to the left.",
      draw: water,
    },
    carbon: {
      label:
        "Phase diagram of carbon dioxide. The curve between solid and liquid leans to the right. The triple point lies at 5.1 atmospheres, so at one atmosphere there is only solid and gas.",
      draw: carbon,
    },
    freedom: {
      head: ["Place", "$P$", "$F$", "You choose"],
      rows: [
        ["area", "1", "2", "$T$ and $p$"],
        ["curve", "2", "1", "$T$ or $p$"],
        ["point O", "3", "0", "nothing"],
      ],
    },
    write: {
      steps: [
        "Axes: temperature and pressure. Curves OA, OB, OC from O",
        "OC leans to the left",
        "Areas: one phase, $F = 2$",
        "Curves: two phases, $F = 1$",
        "O: 0.01 °C (older books: 0.0098), 4.58 mm Hg, three phases, $F = 0$",
      ],
    },
  },
  scenes: [
    {
      id: "map",
      title: "A map of water",
      lines: [
        {
          say: "Choose a temperature and a pressure. This map tells you whether water is ice, liquid or vapour there.",
          cue: "water:ice,water,steam",
        },
        {
          say: "Follow one atmosphere from left to right. You heat ice. At zero degrees it melts, and at one hundred degrees the water boils.",
          cue: "water:one",
        },
        {
          say: "Lower the pressure, and boiling comes earlier. On a high mountain, water boils below one hundred degrees.",
          cue: "water:boil,one",
        },
      ],
    },
    {
      id: "curves",
      title: "Three curves",
      lines: [
        {
          say: "On a curve, two phases live together. O A is the vapour pressure of water.",
          text: "On a curve, two phases live together. OA is the vapour pressure of water.",
          cue: "water:boil",
        },
        {
          say: "It ends at the critical point, at three hundred and seventy-four degrees. Beyond that, liquid and vapour can't be told apart.",
          cue: "water:critical,boil",
        },
        {
          say: "O B is the curve of sublimation. There, ice turns into vapour without melting.",
          text: "OB is the curve of sublimation. There, ice turns into vapour without melting.",
          cue: "water:sublime",
        },
        {
          say: "O C is the melting curve. For water it leans to the left. That is unusual.",
          text: "OC is the melting curve. For water it leans to the left. That is unusual.",
          cue: "water:melt",
        },
        {
          say: "Ice needs more room than water. Pressure prefers the smaller volume, so it helps the ice to melt, and the melting point falls.",
          cue: "water:melt,ice,water",
          formula:
            "\\dfrac{dp}{dT} = \\dfrac{\\Delta H}{T(V_{water} - V_{ice})} < 0",
        },
        {
          say: "If you cool water very quietly, it can stay liquid below zero. This dashed curve is metastable: one crystal, and it all freezes.",
          cue: "water:cool",
          formula: "",
        },
      ],
      stop: {
        question:
          "Ice is at −1 °C. You press on it harder and harder, at the same temperature. What can happen?",
        say: "Ice is just below its melting point. You press on it harder and harder, at the same temperature. What can happen?",
        choices: [
          "It turns into vapour",
          "It melts",
          "It stays ice at any pressure",
          "Its melting point rises above 0 °C",
        ],
        answer: 1,
        because:
          "Go straight up in the diagram. The melting curve leans to the left, so you cross it and get into the area of water.",
      },
    },
    {
      id: "freedom",
      title: "Apply the phase rule",
      lines: [
        {
          say: "Water is one component. So the phase rule becomes three minus the number of phases.",
          cue: "freedom",
          formula: "F = 1 - P + 2 = 3 - P",
        },
        {
          say: "In an area there is one phase and two freedoms. Change temperature and pressure a little, and it is still water. It is bivariant.",
          cue: "water:ice,water,steam",
          formula: "F = 3 - 1 = 2",
        },
        {
          say: "On a curve there are two phases and one freedom. Choose the temperature, and the pressure is fixed. It is univariant.",
          cue: "water:sublime,melt,boil",
          formula: "F = 3 - 2 = 1",
        },
        {
          say: "At O all three phases meet. Nothing is free. Change anything, and one phase disappears. It is invariant.",
          cue: "water:triple",
          formula: "F = 3 - 3 = 0",
        },
        {
          say: "This triple point lies at about one hundredth of a degree and a very low pressure. It is not the same as the melting point under air.",
          cue: "water:triple,one",
          formula: "0.01\\ ^\\circ\\text{C},\\quad 4.58\\ \\text{mm Hg}",
        },
      ],
    },
    {
      id: "carbon",
      title: "Compare carbon dioxide",
      lines: [
        {
          say: "Most substances look like carbon dioxide. The solid is denser than the liquid, so the melting curve leans to the right.",
          cue: "carbon:melt",
          formula: "",
        },
        {
          say: "Its triple point lies above one atmosphere. So under air, dry ice never melts. It goes straight to gas.",
          cue: "carbon:one,triple",
        },
      ],
      stop: {
        question: "How could you see liquid carbon dioxide?",
        choices: [
          "Heat dry ice slowly under 1 atm",
          "Cool the gas under 1 atm to −100 °C",
          "Keep it under more than 5.1 atm",
          "Lower the pressure below 1 atm",
        ],
        answer: 2,
        because:
          "The area of the liquid begins at the triple point. Below its pressure of 5.1 atm there is no liquid at any temperature.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw both axes and the three curves from one point.",
          cue: "write:1",
        },
        {
          say: "Let the melting curve lean to the left, because ice is lighter than water.",
          cue: "write:2",
        },
        {
          say: "Then apply the rule to an area and to a curve, each with its equation.",
          cue: "write:4",
        },
        {
          say: "And close with the triple point, its values and its zero freedom.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [place, phases, what] = rand.of([
      ["inside the area of the vapour", 1, "one phase"],
      ["on the curve between ice and vapour", 2, "ice and vapour"],
      ["on the curve between ice and water", 2, "ice and water"],
      ["at the triple point", 3, "all three phases"],
    ] as const);
    const [t, p, phase, reason] = rand.of([
      ["20 °C", "1 atm", "Liquid", "It lies between 0 and 100 °C at 1 atm"],
      [
        "50 °C",
        "0.01 atm",
        "Vapour",
        "The vapour pressure of water at 50 °C is 0.12 atm. The pressure is lower, so no liquid can stay",
      ],
      ["−10 °C", "1 atm", "Solid", "It lies left of the melting curve"],
      [
        "110 °C",
        "5 atm",
        "Liquid",
        "The vapour pressure at 110 °C is 1.4 atm. The pressure is higher, so the water does not boil",
      ],
    ] as const);
    const states = ["Solid", "Liquid", "Vapour"];
    return [
      number(
        `How many degrees of freedom has water ${place}?`,
        3 - phases,
        "",
        `There ${phases === 1 ? "is" : "are"} ${what}: $F = 1 - ${phases} + 2 = ${3 - phases}$.`,
        1,
      ),
      choice(
        rand,
        `What is the stable state of water at ${t} and ${p}?`,
        [phase, ...states.filter((one) => one !== phase), "All three together"],
        `${reason}.`,
      ),
      sort(
        rand,
        "How many degrees of freedom does pure water have there?",
        {
          "$F = 0$": ["At the triple point"],
          "$F = 1$": ["Water boiling", "Ice melting", "Ice that sublimes"],
          "$F = 2$": ["Only ice", "Only vapour"],
        },
        "One phase leaves two freedoms, two phases one, and three phases none. Boiling, melting and subliming always mean two phases.",
      ),
      sort(
        rand,
        "Which one is it?",
        {
          Water: [
            "Its melting curve leans to the left",
            "Its solid floats on its liquid",
          ],
          "Carbon dioxide": [
            "Its melting curve leans to the right",
            "Its solid sublimes at 1 atm",
          ],
        },
        "Ice is less dense than water, so pressure melts it. The triple point of carbon dioxide lies above 1 atm, so there is no liquid under air.",
      ),
      choice(
        rand,
        "In a pressure cooker, water boils above 100 °C. Why?",
        [
          "At the higher pressure, OA is reached at a higher temperature",
          "At the higher pressure, OC is reached at a higher temperature",
          "The water in it is above the critical point",
          "The water in it is at the triple point",
        ],
        "Water boils where its vapour pressure equals the pressure above it. Along OA, more pressure belongs to more temperature.",
      ),
      choice(
        rand,
        "What happens to pure water beyond its critical point?",
        [
          "Liquid and vapour can no longer be told apart",
          "Ice, water and vapour are in equilibrium",
          "The liquid freezes because of the high pressure",
          "Liquid and vapour stay separated by a surface",
        ],
        "The surface between liquid and vapour disappears at the critical point, 374 °C and 218 atm. OA ends there.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Draw the phase diagram of water with all names. Apply the phase rule to one area, one curve and the triple point. Why does the melting curve have a negative slope?",
      guide: [
        [
          1,
          "Diagram: temperature and pressure, OA, OB, and OC, which leans to the left. The three areas are named",
        ],
        [
          1,
          "The points: O at 0.01 °C (or 0.0098 °C, as in older books) and 4.58 mm Hg, A at 374 °C and 218 atm. The dashed curve is supercooled water",
        ],
        [1, "Area: $P = 1$, $F = 1 - 1 + 2 = 2$. Curve: $P = 2$, $F = 1$"],
        [1, "Triple point: $P = 3$, $F = 0$, so nothing can change"],
        [
          1,
          "Ice has a larger volume than water, so pressure helps melting and lowers the melting point",
        ],
      ],
      figure: {
        label: "Phase diagram of water, not to scale.",
        draw: waterDiagram,
      },
    }),
  ],
  past: {
    test: [],
    final: ["ef69160d-6dd6-4a76-9415-abacb444f63e"],
  },
};
export default lesson;
