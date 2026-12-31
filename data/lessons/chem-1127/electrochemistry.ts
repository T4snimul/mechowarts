import { arrow, cell, circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  beaker,
  galvanic,
  hydrogenElectrode,
  ion,
  plate,
  rx,
  surface,
  tidy,
} from "./parts-chem1127-c";

/** Two hydrogen electrodes. The left one is the standard, and the anode. */
const hydrogenCell: Draw = [
  beaker(60, 200, 210, 190, "she"),
  beaker(410, 200, 210, 190, "test"),
  path(surface(238, 60, 130, 170, 210, 232, 270), { part: "she" }),
  path(surface(238, 410, 448, 470, 510, 550, 620), { part: "test" }),
  hydrogenElectrode(150, "she"),
  hydrogenElectrode(530, "test", true),
  path("M210 330V170H470V330M232 330V192H448V330M210 330H232M448 330H470", {
    part: "bridge",
  }),
  path("M150 112V40H310M370 40H530V112", { part: "wire" }),
  circle(340, 40, 30, "V", { part: "wire" }),
  arrow(208, 68, 288, 68, { part: "electrons", tone: "action" }),
  text(248, 98, "electrons", { part: "electrons", tone: "action" }),
  text(165, 364, "H^+: 1 M", { part: "she" }),
  text(515, 364, "H^+: ?", { part: "test" }),
];

const lesson: Lesson = {
  id: "electrochemistry",
  course: "Chem 1127",
  title: "Electrochemistry: cells, Nernst equation and electrolysis",
  topics: ["Electro-chemistry"],
  asked:
    "Once in the bank, in the 2025 final for 5 marks: a cell of two hydrogen electrodes that measures pH. The lecture slides go much further, so the rest is here as deep as 3 to 5 marks.",
  recap: "write",
  stages: {
    daniell: {
      label:
        "The Daniell cell. On the left a zinc plate in zinc sulphate, the anode, minus. On the right a copper plate in copper sulphate, the cathode, plus. A salt bridge joins the solutions. Electrons run through the wire from zinc to copper.",
      draw: galvanic({
        left: "Zn",
        right: "Cu",
        ions: ["Zn^{2+}", "Cu^{2+}"],
      }),
    },
    series: {
      head: ["Half reaction", "$E^0$ in V"],
      rows: [
        [`$${rx("Ag^+ + e^- -> Ag")}$`, "+0.80"],
        [`$${rx("Cu^2+ + 2e^- -> Cu")}$`, "+0.34"],
        [`$${rx("2H^+ + 2e^- -> H2")}$`, "0"],
        [`$${rx("Fe^2+ + 2e^- -> Fe")}$`, "−0.44"],
        [`$${rx("Zn^2+ + 2e^- -> Zn")}$`, "−0.76"],
      ],
    },
    hydrogen: {
      label:
        "Two hydrogen electrodes in one cell. In each, hydrogen gas flows over a platinum foil in an acid. The left one is the standard, with one mole of hydrogen ions in a litre. The right one holds the test solution. A salt bridge joins them, and electrons run from left to right.",
      draw: hydrogenCell,
    },
    electrolysis: {
      label:
        "Electrolysis of copper sulphate with two copper plates in one beaker. A battery pulls electrons from the left plate, the anode, plus, which dissolves. It pushes them into the right plate, the cathode, minus, where copper settles.",
      draw: [
        beaker(170, 180, 340, 210, "bath"),
        path(surface(226, 170, 238, 262, 418, 442, 510), { part: "bath" }),
        plate(250, 110, 230, "anode"),
        plate(430, 110, 230, "cathode"),
        path("M412 260q-10 14 0 28q-10 12 0 26q-8 12 4 24", {
          part: "cathode",
          tone: "action",
        }),
        cell(250, 50, 180, "", { part: "battery" }),
        path("M250 50V110M430 50V110", { part: "battery" }),
        text(306, 26, "+", { part: "battery" }),
        text(374, 26, "−", { part: "battery" }),
        text(222, 140, "anode +", { part: "anode", at: "end" }),
        text(458, 140, "cathode −", { part: "cathode", at: "start" }),
        arrow(230, 98, 230, 56, { part: "electrons", tone: "action" }),
        arrow(450, 56, 450, 98, { part: "electrons", tone: "action" }),
        text(214, 76, "electrons", {
          part: "electrons",
          tone: "action",
          at: "end",
        }),
        text(466, 76, "electrons", {
          part: "electrons",
          tone: "action",
          at: "start",
        }),
        ion(296, 280, "+", { part: "ions" }),
        arrow(320, 280, 384, 280, { part: "ions" }),
        text(340, 330, "Cu^{2+}", { part: "ions" }),
      ],
    },
    compare: {
      head: ["", "Galvanic", "Electrolytic"],
      rows: [
        ["Reaction", "runs by itself", "forced by a battery"],
        ["Energy", "chemical to electrical", "electrical to chemical"],
        ["Anode", "minus, oxidation", "plus, oxidation"],
        ["Cathode", "plus, reduction", "minus, reduction"],
      ],
    },
    write: {
      steps: [
        "Cell: anode on the left, $\\mathrm{Zn\\,|\\,Zn^{2+}\\,||\\,Cu^{2+}\\,|\\,Cu}$",
        "$E^0_{\\text{cell}} = E^0_{\\text{right}} - E^0_{\\text{left}}$",
        "$E = E^0 - \\dfrac{0.0591}{n}\\log Q$ at 25 °C",
        "$\\Delta G = -nFE$, negative when it runs by itself",
        "Faraday: $m = \\dfrac{ItM}{nF}$, $F = 96\\,500$ C",
      ],
    },
  },
  scenes: [
    {
      id: "daniell",
      title: "A cell from two metals",
      lines: [
        {
          say: "Zinc gives its electrons to copper ions gladly. If the two touch, we only get heat. So keep them apart, and join them by a wire.",
          cue: "daniell:anode,cathode",
          formula: rx("Zn + Cu^2+ -> Zn^2+ + Cu"),
        },
        {
          say: "On the left, zinc dissolves and leaves its electrons. Oxidation happens at the anode, always. Here it is the minus side.",
          cue: "daniell:anode",
          formula: rx("Zn -> Zn^2+ + 2e^-"),
        },
        {
          say: "The electrons run through the wire to the copper, and do work on the way.",
          cue: "daniell:wire,electrons",
        },
        {
          say: "There, copper ions take them and settle as metal. Reduction happens at the cathode, always.",
          cue: "daniell:cathode",
          formula: rx("Cu^2+ + 2e^- -> Cu"),
        },
        {
          say: "Now the left side has too many plus ions, the right too few. The salt bridge sends ions to both, or the current would stop.",
          cue: "daniell:bridge",
          formula: "",
        },
      ],
      stop: {
        question: "What moves through the salt bridge?",
        choices: [
          "Electrons, from copper back to zinc",
          "Copper ions, to the zinc plate",
          "Water only",
          "Ions of its salt, minus ones to the zinc side",
        ],
        answer: 3,
        because:
          "Electrons only move in the wire. In the bridge, minus ions go to the anode side, where plus ions pile up, and plus ions go to the cathode side.",
      },
    },
    {
      id: "potential",
      title: "Electrode potentials",
      lines: [
        {
          say: "One half cell alone can't be measured. So all are measured against hydrogen, and hydrogen is called zero.",
          cue: "series:3",
        },
        {
          say: "The more positive the number, the more that ion wants electrons. The more negative, the more easily the metal gives them away.",
          cue: "series",
        },
        {
          say: "The voltage of a cell is the right one minus the left one: cathode minus anode.",
          cue: "daniell:meter,anode,cathode",
          formula: "E^0 = 0.34 - (-0.76) = 1.10\\text{ V}",
        },
        {
          say: "A positive voltage means that the reaction runs by itself. Then its free energy falls.",
          cue: "daniell:meter,electrons",
          formula: "\\Delta G^0 = -nFE^0 = -212\\text{ kJ}",
        },
      ],
      stop: {
        question:
          "An iron nail lies in a solution of copper sulphate. What happens?",
        choices: [
          "Copper settles on the nail, and iron dissolves",
          "Nothing, because there is no wire",
          "Iron settles, and copper dissolves",
          "Hydrogen gas is the only product",
        ],
        answer: 0,
        because:
          "$E^0 = 0.34 - (-0.44) = 0.78$ V is positive with iron as anode. The more negative metal gives electrons to the ion of the other.",
      },
    },
    {
      id: "nernst",
      title: "When it is not one molar",
      lines: [
        {
          say: "Those values hold for one mole in a litre. For other concentrations, Nernst corrects them. Q is products over reactants.",
          text: "Those values hold for one mole in a litre. For other concentrations, Nernst corrects them. $Q$ is products over reactants.",
          cue: "daniell:anode,cathode",
          formula: "E = E^0 - \\dfrac{0.0591}{n}\\log Q",
        },
        {
          say: "While the cell works, zinc ions increase and copper ions run out. So the voltage falls, and at equilibrium it is zero.",
          cue: "daniell:anode,cathode,meter",
          formula:
            "E = 1.10 - \\dfrac{0.0591}{2}\\log\\dfrac{[\\mathrm{Zn^{2+}}]}{[\\mathrm{Cu^{2+}}]}",
        },
      ],
    },
    {
      id: "ph",
      title: "A cell that measures pH",
      lines: [
        {
          say: "Take two hydrogen electrodes. One is the standard, with one mole of hydrogen ions in a litre. The other stands in the test solution.",
          cue: "hydrogen:she,test",
          formula: "",
        },
        {
          say: "Say the test solution has more than one mole. Then ions are reduced there, so it is the cathode, and stands on the right.",
          cue: "hydrogen:test,electrons",
          formula: "\\mathrm{Pt|H_2|H^+(1\\,M)\\,||\\,H^+(x)|H_2|Pt}",
        },
        {
          say: "Both have the same standard potential, zero. Only the concentrations are left, and the logarithm of x is minus the pH.",
          text: "Both have the same standard potential, zero. Only the concentrations are left, and $\\log x$ is minus the pH.",
          cue: "hydrogen:wire,she,test",
          formula: "E = 0.0591\\log x = -0.0591\\,\\mathrm{pH}",
        },
        {
          say: "Here the pH is below zero. Most solutions are weaker. Then the test side is the anode, and the minus sign goes.",
          cue: "hydrogen:test",
          formula: "\\mathrm{pH} = \\dfrac{E}{0.0591}\\quad (x < 1)",
        },
      ],
    },
    {
      id: "electrolysis",
      title: "Current from outside",
      lines: [
        {
          say: "In electrolysis, a battery forces a reaction that would not run alone. This is how copper is purified, and how metals are plated.",
          cue: "electrolysis:battery,electrons",
          formula: "",
        },
        {
          say: "Oxidation is still at the anode. But the battery pulls electrons out there, so the anode is plus this time.",
          cue: "electrolysis:anode,electrons",
          formula: rx("Cu -> Cu^2+ + 2e^-"),
        },
        {
          say: "Copper ions cross over, and become metal at the cathode.",
          cue: "electrolysis:ions,cathode",
          formula: rx("Cu^2+ + 2e^- -> Cu"),
        },
        {
          say: "Count the electrons, and you know the mass. A mole of them is one faraday, ninety six thousand five hundred coulombs.",
          cue: "electrolysis:cathode,electrons",
          formula: "m = \\dfrac{ItM}{nF}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the cell with anode and cathode, both signs, and the way of the electrons. Then write its notation.",
          cue: "write:1",
        },
        {
          say: "For the voltage, take right minus left. Never multiply the potentials by the number of electrons.",
          cue: "write:2",
        },
        {
          say: "For pH, start from Nernst, and say which side is the cathode.",
          cue: "write:3",
        },
        {
          say: "Compare a galvanic with an electrolytic cell by who drives it, and by the signs.",
          cue: "compare",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [low, lowE, high, highE] = rand.of([
      ["Zn", -0.76, "Ag", 0.8],
      ["Fe", -0.44, "Cu", 0.34],
      ["Ni", -0.25, "Ag", 0.8],
      ["Zn", -0.76, "Ni", -0.25],
    ] as const);
    const emf = highE - lowE;
    const [zn, cu] = rand.of([
      [1, 0.01],
      [0.1, 0.001],
      [0.01, 1],
      [0.001, 0.1],
    ]);
    const real = 1.1 - 0.02955 * Math.log10(zn / cu);
    const volts = rand.of([0.148, 0.207, 0.266, 0.355]);
    const amps = rand.of([1.5, 2, 2.5]);
    const minutes = rand.of([20, 30, 45]);
    const mass = (amps * minutes * 60 * 63.55) / (2 * 96500);
    const e = rand.of([0.78, 1.1, 1.56]);
    return [
      number(
        `A cell is made of ${low} with $E^0 = ${lowE}$ V and ${high} with $E^0 = ${highE}$ V, both standard. What is its voltage?`,
        emf,
        "V",
        `The more positive one is the cathode: $${highE} - (${lowE}) = ${tidy(emf, 2)}$ V.`,
      ),
      number(
        `A Daniell cell, $E^0 = 1.10$ V, has $[\\mathrm{Zn^{2+}}] = ${zn}$ M and $[\\mathrm{Cu^{2+}}] = ${cu}$ M at 25 °C. What is its voltage? Give three decimals.`,
        real,
        "V",
        `$E = 1.10 - \\dfrac{0.0591}{2}\\log\\dfrac{${zn}}{${cu}} = 1.10 - 0.0296 \\times (${tidy(Math.log10(zn / cu), 0)}) = ${tidy(real, 3)}$ V.`,
        0.8,
      ),
      number(
        `A hydrogen electrode in a solution is joined to a standard hydrogen electrode, which is the cathode. The voltage is ${volts} V at 25 °C, with $\\mathrm{H_2}$ at 1 atm on both sides. What is the pH?`,
        volts / 0.0591,
        "",
        `The test side is the anode, so $\\mathrm{pH} = \\dfrac{E}{0.0591} = \\dfrac{${volts}}{0.0591} = ${tidy(volts / 0.0591)}$.`,
      ),
      number(
        `A current of ${amps} A flows for ${minutes} minutes through copper sulphate. How much copper settles, in g? (Cu = 63.55, F = 96500 C)`,
        mass,
        "g",
        `$m = \\dfrac{ItM}{nF} = \\dfrac{${amps} \\times ${minutes * 60} \\times 63.55}{2 \\times 96500} = ${tidy(mass, 3)}$ g. The time is in seconds, and copper needs 2 electrons.`,
      ),
      number(
        `Two electrons pass in a cell reaction with $E^0 = ${e}$ V. What is $\\Delta G^0$, in kJ, with its sign? (F = 96500 C)`,
        (-2 * 96500 * e) / 1000,
        "kJ",
        `$\\Delta G^0 = -nFE^0 = -2 \\times 96500 \\times ${e} = ${tidy(-2 * 96500 * e, 0)}$ J, or ${tidy((-2 * 96500 * e) / 1000)} kJ.`,
      ),
      sort(
        rand,
        "Galvanic cell, electrolytic cell, or both?",
        {
          Galvanic: ["Its anode is minus", "Its reaction runs by itself"],
          Electrolytic: ["Its anode is plus", "Needs a battery"],
          Both: ["Oxidation is at the anode", "Electrons enter at the cathode"],
        },
        "The names follow the reaction: anode is oxidation. Only the sign depends on who pushes the electrons.",
      ),
      order(
        rand,
        "Follow the electrons and the charge in a Daniell cell, from the start.",
        [
          "A zinc atom leaves its electrons in the plate",
          "The electrons run through the wire",
          "They reach the copper plate",
          "A copper ion takes them there and becomes metal",
        ],
        "Electrons start at the anode and end at the cathode. In the solutions, only ions move.",
      ),
      choice(
        rand,
        "In a galvanic cell of silver and copper, all standard, how many electrons pass and what is $E^0$? ($E^0$: Ag 0.80 V, Cu 0.34 V)",
        [
          "$n = 2$, and $E^0 = 0.46$ V",
          "$n = 2$, and $E^0 = 1.26$ V",
          "$n = 1$, and $E^0 = 1.14$ V",
          "$n = 2$, and $E^0 = -0.46$ V",
        ],
        "$0.80 - 0.34 = 0.46$ V. The silver half reaction runs twice, but its potential is not doubled.",
      ),
    ];
  },
  written: [
    (rand) => {
      const x = rand.of([2, 3, 4]);
      const e = 0.0591 * Math.log10(x);
      return {
        ask: `A standard hydrogen electrode is joined with a hydrogen electrode in a strong acid of more than 1 M. Both have hydrogen at 1 atm and 25 °C. Write the cell notation, and derive the equation for the pH of the acid. What are pH and concentration when the voltage is ${tidy(e, 4)} V?`,
        guide: [
          [
            1,
            "The stronger acid is reduced, so it is the cathode: $\\mathrm{Pt\\,|\\,H_2\\,|\\,H^+(1\\,M)\\,||\\,H^+(x)\\,|\\,H_2\\,|\\,Pt}$",
          ],
          [
            1,
            `Reaction in all: $\\mathrm{H^+}(x) \\rightarrow \\mathrm{H^+}(1\\text{ M})$, with $n = 1$ and $E^0 = 0$`,
          ],
          [1, "Nernst: $E = 0 - 0.0591\\log\\dfrac{1}{x} = 0.0591\\log x$"],
          [
            1,
            "$\\mathrm{pH} = -\\log x$, so $\\mathrm{pH} = -\\dfrac{E}{0.0591}$",
          ],
          [
            1,
            `$\\mathrm{pH} = -\\dfrac{${tidy(e, 4)}}{0.0591} = ${tidy(-Math.log10(x), 2)}$, and $x = 10^{${tidy(Math.log10(x), 2)}} = ${tidy(10 ** tidy(Math.log10(x), 2), 1)}$ M`,
          ],
        ],
        figure: {
          label:
            "The two hydrogen electrodes with their salt bridge. The standard is on the left.",
          draw: hydrogenCell,
        },
      };
    },
    () => ({
      ask: "Draw a Daniell cell. Mark anode, cathode, both signs, the way of the electrons and of the ions. Write both half reactions, and calculate its standard voltage from $E^0$ = −0.76 V for zinc and +0.34 V for copper.",
      guide: [
        [
          2,
          "Drawing: Zn in $\\mathrm{Zn^{2+}}$ on the left, Cu in $\\mathrm{Cu^{2+}}$ on the right, a wire with a voltmeter, a salt bridge",
        ],
        [
          1,
          "Zn is the anode, minus. Cu is the cathode, plus. Electrons go from Zn to Cu, anions of the bridge to the zinc side",
        ],
        [1, `$${rx("Zn -> Zn^2+ + 2e^-")}$ and $${rx("Cu^2+ + 2e^- -> Cu")}$`],
        [1, "$E^0 = 0.34 - (-0.76) = 1.10$ V"],
      ],
      figure: {
        label: "The Daniell cell.",
        draw: galvanic({
          left: "Zn",
          right: "Cu",
          ions: ["Zn^{2+}", "Cu^{2+}"],
        }),
      },
    }),
  ],
  past: {
    test: [],
    final: ["6197c5f7-24bd-4e6b-85d6-76e326a60723"],
  },
};
export default lesson;
