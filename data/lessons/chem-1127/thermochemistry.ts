import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-chem1127-b";

/** Two levels of enthalpy, one arrow down and one up. */
const levels: Draw = [
  arrow(40, 350, 40, 40),
  text(58, 36, "H", { at: "start" }),
  line(80, 110, 230, 110, { part: "exo" }),
  text(155, 82, "reactants", { part: "exo" }),
  line(180, 280, 330, 280, { part: "exo" }),
  text(255, 308, "products", { part: "exo" }),
  arrow(205, 116, 205, 274, { part: "exo", tone: "action" }),
  text(224, 190, "ΔH < 0", { part: "exo", tone: "action", at: "start" }),
  text(190, 372, "exothermic", { part: "exo" }),
  line(400, 280, 550, 280, { part: "endo" }),
  text(475, 308, "reactants", { part: "endo" }),
  line(500, 110, 650, 110, { part: "endo" }),
  text(575, 82, "products", { part: "endo" }),
  arrow(525, 274, 525, 116, { part: "endo", tone: "action" }),
  text(544, 190, "ΔH > 0", { part: "endo", tone: "action", at: "start" }),
  text(515, 372, "endothermic", { part: "endo" }),
];

/** Ethanol: from the elements to the burnt products, on two ways. */
const hess: Draw = [
  text(330, 50, "2C + 3H_2 + 3½O_2", { part: "start form both" }),
  line(150, 80, 610, 80, { part: "start form both" }),
  text(200, 176, "C_2H_5OH + 3O_2", { part: "middle form burn" }),
  line(60, 206, 330, 206, { part: "middle form burn" }),
  text(330, 384, "2CO_2 + 3H_2O", { part: "end burn both" }),
  line(60, 350, 610, 350, { part: "end burn both" }),
  arrow(180, 86, 180, 150, { part: "form", tone: "action" }),
  text(198, 118, "ΔH_f = ?", { part: "form", tone: "action", at: "start" }),
  arrow(180, 212, 180, 344, { part: "burn", tone: "action" }),
  text(198, 280, "−1367", { part: "burn", tone: "action", at: "start" }),
  arrow(500, 86, 500, 344, { part: "both", tone: "action" }),
  text(482, 250, "−1644.4", { part: "both", tone: "action", at: "end" }),
];

/** Enthalpy of both sides against temperature. */
const kirchhoff: Draw = [
  arrow(70, 350, 640, 350),
  arrow(70, 350, 70, 30),
  text(88, 26, "H", { at: "start" }),
  text(634, 384, "T"),
  line(120, 200, 560, 70, { part: "reactants" }),
  text(330, 90, "reactants", { part: "reactants" }),
  line(120, 300, 560, 235, { part: "products" }),
  text(360, 310, "products", { part: "products" }),
  arrow(180, 184, 180, 286, { part: "first", tone: "action" }),
  text(196, 236, "ΔH_1", { part: "first", tone: "action", at: "start" }),
  arrow(500, 90, 500, 238, { part: "second", tone: "action" }),
  text(516, 165, "ΔH_2", { part: "second", tone: "action", at: "start" }),
  text(180, 384, "T_1", { part: "first" }),
  text(500, 384, "T_2", { part: "second" }),
];

/** Work of a gas that expands: under the curve, and under one step. */
const work: Draw = [
  [0, 340].map((dx) => [
    arrow(40 + dx, 330, 310 + dx, 330),
    arrow(40 + dx, 330, 40 + dx, 40),
    text(58 + dx, 36, "p", { at: "start" }),
    text(302 + dx, 360, "V"),
  ]),
  path("M90 330V90Q130 210 270 240V330z", { part: "slow", tone: "action" }),
  path("M110 300L132 322M125 215L230 320M150 200L268 318M190 222L268 300", {
    part: "slow",
    tone: "soft",
  }),
  text(180, 392, "reversible", { part: "slow" }),
  path("M430 90Q470 210 610 240", { part: "fast", dashed: true }),
  path("M430 330V240H610V330z", { part: "fast", tone: "action" }),
  path("M440 262L502 324M470 252L542 324M520 252L592 324M568 252L604 288", {
    part: "fast",
    tone: "soft",
  }),
  text(520, 392, "irreversible", { part: "fast" }),
];

const lesson: Lesson = {
  id: "thermochemistry",
  course: "Chem 1127",
  title: "Thermochemistry: heats of reaction, Hess and Kirchhoff",
  topics: ["Thermochemistry"],
  asked:
    "Three questions in the finals of 2023 and 2025, for 3 to 4 marks: a heat of formation from a heat of combustion, Kirchhoff's equation, and reversible against irreversible processes.",
  recap: "write",
  stages: {
    levels: {
      label:
        "Enthalpy levels. In an exothermic reaction the products lie lower than the reactants. In an endothermic one they lie higher.",
      draw: levels,
    },
    heats: {
      head: ["Heat of", "For one mole that"],
      rows: [
        ["formation", "forms from its elements"],
        ["combustion", "burns completely in oxygen"],
        ["sublimation", "goes from solid to gas"],
        ["fusion", "melts"],
        [
          "neutralization",
          "of water forms from $\\mathrm{H^+}$ and $\\mathrm{OH^-}$",
        ],
      ],
    },
    hess: {
      label:
        "Carbon, hydrogen and oxygen can become carbon dioxide and water directly, with minus 1644.4 kilojoules, or through ethanol: first its heat of formation, then its combustion with minus 1367.",
      draw: hess,
    },
    kirchhoff: {
      label:
        "Enthalpy against temperature. The line of the reactants is steeper than that of the products, so the distance between them, the heat of reaction, grows with temperature.",
      draw: kirchhoff,
    },
    work: {
      label:
        "Pressure against volume for a gas that expands between the same two states. The reversible work is the whole area under the curve. The irreversible work, against the low final pressure, is a smaller rectangle.",
      draw: work,
    },
    paths: {
      head: ["Reversible", "Irreversible"],
      rows: [
        ["endlessly slow, small steps", "in a finite time"],
        ["in equilibrium all the time", "only at start and end"],
        ["can go back the same way", "leaves a change outside"],
        ["gives the most work", "gives less work"],
        ["an ideal", "all real processes"],
      ],
    },
    write: {
      steps: [
        "Define each heat for one mole, at 1 atm and 25 °C",
        "$\\Delta H = \\sum \\Delta H_f(\\text{products}) - \\sum \\Delta H_f(\\text{reactants})$",
        "Elements in their normal state: $\\Delta H_f = 0$",
        "Kirchhoff: $\\Delta H_2 - \\Delta H_1 = \\Delta C_p(T_2 - T_1)$",
        "Reversible: slow, in equilibrium, most work",
      ],
    },
  },
  scenes: [
    {
      id: "heat",
      title: "Heat in, heat out",
      lines: [
        {
          say: "Every substance holds energy. At constant pressure we call it enthalpy. A reaction changes it, and the difference is heat.",
          cue: "levels",
          formula: "\\Delta H = H_{products} - H_{reactants}",
        },
        {
          say: "If the products lie lower, heat comes out. The sign is minus, and the reaction is exothermic.",
          cue: "levels:exo",
        },
        {
          say: "If they lie higher, the reaction takes heat in. That is endothermic, with plus.",
          cue: "levels:endo",
        },
        {
          say: "Each kind of heat has a name, and always means one mole. Learn what happens to that mole.",
          cue: "heats",
          formula: "",
        },
      ],
      stop: {
        question: "Which equation belongs to the heat of formation of methane?",
        choices: [
          "$\\mathrm{C + 2H_2 \\to CH_4}$",
          "$\\mathrm{CO_2 + 4H_2 \\to CH_4 + 2H_2O}$",
          "$\\mathrm{C + 4H \\to CH_4}$",
          "$\\mathrm{CH_4 + 2O_2 \\to CO_2 + 2H_2O}$",
        ],
        answer: 0,
        because:
          "Formation starts from the elements in their normal state: solid carbon and $\\mathrm{H_2}$ gas. The last one is combustion.",
      },
    },
    {
      id: "hess",
      title: "Hess's law",
      lines: [
        {
          say: "Enthalpy depends only on the state. So the total heat is the same on every way from start to end. That is Hess's law.",
          cue: "hess:start,end,both",
        },
        {
          say: "Use it for ethanol. Nobody can make it directly from carbon, hydrogen and oxygen. But we can burn it, and measure that heat.",
          cue: "hess:middle,burn",
          formula: "\\mathrm{C_2H_5OH + 3O_2 \\to 2CO_2 + 3H_2O}",
        },
        {
          say: "The direct way is easy: two moles of carbon dioxide and three moles of water from their elements.",
          cue: "hess:both",
          formula: "-787 - 857.4 = -1644.4\\ \\text{kJ}",
        },
        {
          say: "Both ways are equal. So the formation is the direct way, minus the combustion.",
          cue: "hess:form,burn,both",
          formula: "\\Delta H_f = 1367 - 1644.4 = -277.4",
        },
        {
          say: "The oxygen counts as zero. It is an element in its normal state.",
          cue: "write:3",
          formula: "",
        },
      ],
    },
    {
      id: "kirchhoff",
      title: "Kirchhoff's equation",
      lines: [
        {
          say: "Tables give heats at twenty-five degrees. What is the heat at another temperature?",
          cue: "kirchhoff:first",
          formula: "\\Delta H = H_p - H_r",
        },
        {
          say: "Warm both sides. The enthalpy of each one grows with its own heat capacity.",
          cue: "kirchhoff:reactants,products",
          formula: "\\left(\\dfrac{\\partial H}{\\partial T}\\right)_p = C_p",
        },
        {
          say: "So the distance between them changes with the difference of the heat capacities, products minus reactants.",
          cue: "kirchhoff:first,second",
          formula: "\\dfrac{d(\\Delta H)}{dT} = \\Delta C_p",
        },
        {
          say: "Integrate between two temperatures. If delta C p is constant, it is simple.",
          text: "Integrate between two temperatures. If $\\Delta C_p$ is constant, it is simple.",
          cue: "kirchhoff",
          formula: "\\Delta H_2 - \\Delta H_1 = \\Delta C_p(T_2 - T_1)",
        },
      ],
      stop: {
        question:
          "The heat capacity of the products is the same as that of the reactants. What happens to $\\Delta H$ when it gets hotter?",
        say: "The heat capacity of the products is the same as that of the reactants. What happens to the heat of reaction when it gets hotter?",
        choices: [
          "It grows in proportion to $T$",
          "It becomes zero",
          "It stays the same",
          "It changes its sign",
        ],
        answer: 2,
        because:
          "$\\Delta C_p = 0$, so both lines are parallel and the distance between them stays.",
      },
    },
    {
      id: "paths",
      title: "Slowly or at once",
      lines: [
        {
          say: "Let a gas push a piston. Lower the pressure in endlessly small steps, and it is always in equilibrium. You could turn back at any moment. This is reversible.",
          cue: "work:slow",
          formula: "",
        },
        {
          say: "Drop the pressure at once, and the gas pushes only against the low pressure. This is irreversible, and it gives less work.",
          cue: "work:fast",
        },
        {
          say: "Every real process is irreversible. The reversible one is the limit that we compare with.",
          cue: "paths",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define each heat for one mole, with the conditions.",
          cue: "write:1",
        },
        {
          say: "In a calculation, write the balanced equation first. Then products minus reactants, each times its number of moles.",
          cue: "write:2",
        },
        {
          say: "Set the elements to zero, and keep every sign in brackets.",
          cue: "write:3",
        },
        {
          say: "For Kirchhoff, start from the difference of the enthalpies, take the derivative, and integrate.",
          cue: "write:4",
        },
        {
          say: "Compare the two processes in pairs: speed, equilibrium, way back and work.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    // Name, formula, carbon atoms, half of the hydrogen atoms, combustion.
    const [name, formula, c, h, burn] = rand.of([
      ["ethane", "C_2H_6", 2, 3, -1560.7],
      ["butane", "C_4H_{10}", 4, 5, -2877.6],
      ["ethyne", "C_2H_2", 2, 1, -1299.6],
      ["liquid benzene", "C_6H_6", 6, 3, -3267.6],
      ["liquid methanol", "CH_3OH", 1, 2, -726.1],
    ] as const);
    const made = -393.5 * c - 285.8 * h;
    const [fuel, fuelFormula, c2, h2, form] = rand.of([
      ["methane", "CH_4", 1, 2, -74.8],
      ["liquid hexane", "C_6H_{14}", 6, 7, -198.7],
      ["liquid octane", "C_8H_{18}", 8, 9, -250.1],
    ] as const);
    const made2 = -393.5 * c2 - 285.8 * h2;
    const [equation, left, right, sum] = rand.of([
      [
        "N_2 + 3H_2 \\to 2NH_3",
        "29.1 for $\\mathrm{N_2}$, 28.8 for $\\mathrm{H_2}$ and 35.1 for $\\mathrm{NH_3}$",
        2 * 35.1 - 29.1 - 3 * 28.8,
        "2(35.1) - 29.1 - 3(28.8)",
      ],
      [
        "N_2 + O_2 \\to 2NO",
        "29.1 for $\\mathrm{N_2}$, 29.4 for $\\mathrm{O_2}$ and 29.8 for NO",
        2 * 29.8 - 29.1 - 29.4,
        "2(29.8) - 29.1 - 29.4",
      ],
      [
        "2CO + O_2 \\to 2CO_2",
        "29.1 for CO, 29.4 for $\\mathrm{O_2}$ and 37.1 for $\\mathrm{CO_2}$",
        2 * 37.1 - 2 * 29.1 - 29.4,
        "2(37.1) - 2(29.1) - 29.4",
      ],
    ] as const);
    const hotter = rand.of([100, 200, 300]);
    const melt = rand.of([6, 8, 11]);
    const boil = rand.of([35, 45, 52]);
    const times = (count: number, value: string) =>
      count === 1 ? `(${value})` : `${count}(${value})`;
    return [
      number(
        `The heat of combustion of ${name}, $\\mathrm{${formula}}$, is ${burn} kJ/mol. The heats of formation of $\\mathrm{CO_2(g)}$ and $\\mathrm{H_2O(l)}$ are −393.5 and −285.8 kJ/mol. What is its heat of formation, with its sign?`,
        tidy(made - burn, 1),
        "kJ/mol",
        `One mole gives ${c} $\\mathrm{CO_2}$ and ${h} $\\mathrm{H_2O}$: $${times(c, "-393.5")} + ${times(h, "-285.8")} = ${tidy(made)}$. So $\\Delta H_f = ${tidy(made)} - (${burn}) = ${tidy(made - burn, 1)}$ kJ/mol.`,
        1,
      ),
      number(
        `The heat of formation of ${fuel}, $\\mathrm{${fuelFormula}}$, is ${form} kJ/mol. The heats of formation of $\\mathrm{CO_2(g)}$ and $\\mathrm{H_2O(l)}$ are −393.5 and −285.8 kJ/mol. What is its heat of combustion, with its sign?`,
        tidy(made2 - form, 1),
        "kJ/mol",
        `Products minus reactants: $${times(c2, "-393.5")} + ${times(h2, "-285.8")} - (${form}) = ${tidy(made2 - form, 1)}$ kJ/mol. Oxygen counts as zero.`,
        1,
      ),
      number(
        `Heat capacities in J/(mol K): ${left}. The reaction $\\mathrm{${equation}}$ runs ${hotter} K hotter than in the table. By how many kJ does $\\Delta H$ change, with its sign?`,
        tidy((right * hotter) / 1000, 3),
        "kJ",
        `$\\Delta C_p = ${sum} = ${tidy(right)}$ J/K. Times ${hotter} K: ${tidy(right * hotter)} J, which is ${tidy((right * hotter) / 1000, 3)} kJ.`,
      ),
      number(
        `At the same temperature, a substance takes ${melt} kJ/mol to melt and ${boil} kJ/mol to evaporate. What is its heat of sublimation?`,
        melt + boil,
        "kJ/mol",
        `By Hess's law the way through the liquid costs as much as the direct way: $${melt} + ${boil} = ${melt + boil}$ kJ/mol.`,
      ),
      sort(
        rand,
        "Reversible or irreversible?",
        {
          Reversible: [
            "Always in equilibrium",
            "Gives the most work",
            "Endlessly slow",
          ],
          Irreversible: [
            "A gas rushes into a vacuum",
            "Every process in a real machine",
          ],
        },
        "A reversible process is an ideal limit in tiny steps. Real processes run in a finite time and lose some of the work.",
      ),
      sort(
        rand,
        "Does it take heat in, or give heat out?",
        {
          Exothermic: [
            "Natural gas burns",
            "An acid neutralizes a base",
            "Vapour becomes water",
          ],
          Endothermic: ["Ice melts", "Iodine sublimes"],
        },
        "Melting, evaporating and subliming pull particles apart, and that needs heat. The way back gives it out again.",
      ),
      choice(
        rand,
        "Which substance has a standard heat of formation of zero?",
        [
          "Oxygen gas, $\\mathrm{O_2}$",
          "Ozone gas, $\\mathrm{O_3}$",
          "Liquid water, $\\mathrm{H_2O}$",
          "Oxygen atoms, $\\mathrm{O}$",
        ],
        "Zero belongs to an element in its normal state at 25 °C and 1 atm. For oxygen that is the gas $\\mathrm{O_2}$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Derive Kirchhoff's equation for the heat of a reaction at constant pressure. Integrate it between two temperatures, and say when $\\Delta H$ does not depend on temperature.",
      guide: [
        [
          1,
          "$\\Delta H = H_p - H_r$, the enthalpies of products and reactants",
        ],
        [
          1,
          "Derivative at constant pressure: $\\dfrac{d(\\Delta H)}{dT} = \\left(\\dfrac{\\partial H_p}{\\partial T}\\right)_p - \\left(\\dfrac{\\partial H_r}{\\partial T}\\right)_p$",
        ],
        [
          1,
          "$\\left(\\dfrac{\\partial H}{\\partial T}\\right)_p = C_p$, so $\\dfrac{d(\\Delta H)}{dT} = \\Delta C_p$",
        ],
        [
          1,
          "$\\Delta H_2 - \\Delta H_1 = \\Delta C_p(T_2 - T_1)$ for a constant $\\Delta C_p$. When $\\Delta C_p = 0$, the heat stays the same",
        ],
      ],
      figure: {
        label: "Enthalpy of reactants and products against temperature.",
        draw: kirchhoff,
      },
    }),
    (rand) => {
      const [name, formula, oxygen, c, h, burn] = rand.of([
        ["liquid pentane", "C_5H_{12}", "8", 5, 6, -3509],
        ["liquid hexane", "C_6H_{14}", "\\tfrac{19}{2}", 6, 7, -4163],
      ] as const);
      const made = -393.5 * c - 285.8 * h;
      return {
        ask: `Define heat of formation and heat of combustion. The heat of combustion of ${name}, $\\mathrm{${formula}}$, is ${burn} kJ/mol. The heats of formation of $\\mathrm{CO_2(g)}$ and $\\mathrm{H_2O(l)}$ are −393.5 and −285.8 kJ/mol. Calculate its heat of formation.`,
        guide: [
          [
            1,
            "Formation: enthalpy change when one mole forms from its elements in their normal states. Combustion: when one mole burns completely in oxygen",
          ],
          [1, `$\\mathrm{${formula} + ${oxygen}O_2 \\to ${c}CO_2 + ${h}H_2O}$`],
          [
            1,
            `$${burn} = ${c}(-393.5) + ${h}(-285.8) - \\Delta H_f$, with zero for $\\mathrm{O_2}$`,
          ],
          [
            1,
            `$\\Delta H_f = ${tidy(made, 1)} + ${-burn} = ${tidy(made - burn, 1)}$ kJ/mol`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "e3719f31-80f0-4e45-8e82-1c7c3e35cff4",
      "e9208b5a-a059-4ec6-b244-ae954b9b0021",
      "a941dd81-af7e-4b4b-b4f6-b5a5f1e63f21",
    ],
  },
};
export default lesson;
