import { arrow, box, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { etched, ion, rx, rxTwo, tidy } from "./parts-chem1127-c";

const lesson: Lesson = {
  id: "etching-metal",
  course: "Chem 1127",
  title: "Etching and removing metal with chemistry",
  topics: ["Chemistry regarding etching and metal removal"],
  asked:
    "No paper in the bank asks for it, so this is as deep as 3 to 5 marks. It uses oxidation, electrode potentials and Faraday's law, which exams do ask.",
  recap: "write",
  stages: {
    attack: {
      label:
        "Copper metal under a solution. Two iron ions with three charges each take one electron from the copper. A copper ion with two charges goes into the solution, and the iron ions have two charges left.",
      draw: [
        path("M40 250H290Q340 300 390 250H640V380H40z", { part: "metal" }),
        text(340, 344, "copper metal", { part: "metal" }),
        text(110, 60, "Fe^{3+}", { part: "iron" }),
        text(110, 100, "Fe^{3+}", { part: "iron" }),
        arrow(140, 128, 196, 230, { part: "iron" }),
        path("M300 258Q250 190 214 236", { part: "electrons", tone: "action" }),
        path("M227.5 229.4L214 236L217.1 221.3", {
          part: "electrons",
          tone: "action",
        }),
        text(262, 180, "2e^−", { part: "electrons", tone: "action" }),
        arrow(340, 262, 340, 130, { part: "leaves", tone: "action" }),
        text(340, 98, "Cu^{2+}", { part: "leaves", tone: "action" }),
        arrow(440, 232, 540, 128, { part: "used" }),
        text(570, 60, "Fe^{2+}", { part: "used" }),
        text(570, 100, "Fe^{2+}", { part: "used" }),
      ],
    },
    masked: {
      label:
        "A cut through a circuit board. Copper lies on the board, and a layer of resist covers it, except for one opening.",
      draw: [
        etched(50, 35, 0),
        text(120, 150, "resist", { part: "mask" }),
        text(580, 150, "copper", { part: "copper" }),
        path("M604 170L620 232", { part: "copper" }),
        arrow(300, 90, 300, 184, { part: "etchant", tone: "action" }),
        arrow(340, 90, 340, 184, { part: "etchant", tone: "action" }),
        arrow(380, 90, 380, 184, { part: "etchant", tone: "action" }),
        text(340, 62, "etchant", { part: "etchant", tone: "action" }),
      ],
    },
    under: {
      label:
        "The same cut after etching. The copper in the opening is gone, down to the board. On both sides the etchant has also eaten in under the resist, with a round edge.",
      draw: [
        etched(50, 35, 38),
        arrow(390, 130, 466, 130, { part: "side", tone: "action" }),
        path("M390 114V170M466 114V196", {
          part: "side",
          tone: "action",
          dashed: true,
        }),
        text(484, 130, "undercut", {
          part: "side",
          tone: "action",
          at: "start",
        }),
        text(120, 150, "resist", { part: "mask" }),
        arrow(340, 206, 340, 262, { part: "down" }),
        text(340, 178, "depth", { part: "down" }),
      ],
    },
    baths: {
      head: ["Metal", "Etchant", "Watch out"],
      rows: [
        [
          "Copper",
          "$\\mathrm{FeCl_3}$ or $\\mathrm{CuCl_2}$",
          "used bath is toxic",
        ],
        ["Aluminium", "NaOH", "$\\mathrm{H_2}$ gas, no flame; burns skin"],
        ["Steel", "$\\mathrm{FeCl_3}$, HCl", "acid fumes"],
        ["Rust on steel", "warm dilute HCl", "add an inhibitor"],
      ],
    },
    current: {
      label:
        "Electrochemical machining. A shaped tool stands in a hollow of the steel work, with a small gap. The tool is the cathode, minus, the work is the anode, plus. Salt water flows through the gap, and hydrogen bubbles leave the tool.",
      draw: [
        path("M80 170H216V244H424V170H560V360H80z", { part: "work" }),
        text(320, 304, "steel work, anode +", { part: "work" }),
        box(246, 50, 148, 164, ["tool", "−"], { part: "tool" }),
        arrow(120, 104, 226, 178, { part: "flow", tone: "action" }),
        text(116, 80, "salt water", { part: "flow", tone: "action" }),
        path("M320 50V14H630V170M630 186V330H560", { part: "battery" }),
        path("M618 170h24M604 186h52", { part: "battery" }),
        text(596, 160, "−", { part: "battery" }),
        text(590, 206, "+", { part: "battery" }),
        [
          [408, 150],
          [404, 122],
          [414, 96],
          [406, 70],
        ].map(([x, y]) => circle(x, y, 5, [], { part: "gas", tone: "action" })),
        text(430, 92, "H_2", { part: "gas", tone: "action", at: "start" }),
        ion(230, 226, "", { part: "gap", only: true, tone: "action" }),
        ion(410, 226, "", { part: "gap", only: true, tone: "action" }),
      ],
    },
    write: {
      steps: [
        "Etching: an oxidizer takes electrons, the metal dissolves",
        "Condition: $E^0$ of the oxidizer above that of the metal",
        "Resist covers what stays. Rinse, then strip it",
        "Undercut: the bath also eats sideways",
        "With current: work is the anode, $m = ItM/(nF)$",
      ],
    },
  },
  scenes: [
    {
      id: "attack",
      title: "Corrosion on purpose",
      lines: [
        {
          say: "Copper, printed circuits, small gears: you can cut them without any knife. A liquid dissolves the metal where you want it gone.",
          cue: "attack:metal,leaves",
        },
        {
          say: "The liquid holds an oxidizer. Here it is iron with three plus charges. Each iron ion takes one electron from the copper.",
          cue: "attack:iron,electrons",
          formula: rx("Fe^3+ + e^- -> Fe^2+"),
        },
        {
          say: "A copper atom that loses two electrons becomes an ion, and leaves the metal. That is all of etching.",
          cue: "attack:leaves,electrons,used",
          formula: rx("Cu + 2Fe^3+ -> Cu^2+ + 2Fe^2+"),
        },
        {
          say: "Will it run? Compare the potentials. The oxidizer must have the higher one, and iron has it.",
          cue: "attack:iron,used,leaves",
          formula: "E^0 = 0.77 - 0.34 = 0.43\\text{ V}",
        },
      ],
      stop: {
        question: "Why does dilute hydrochloric acid alone hardly etch copper?",
        choices: [
          "It is too weak as an acid",
          "Copper is covered by a hard oxide",
          "$\\mathrm{H^+}$ has a lower potential than copper",
          "It has no colour, so it is no oxidizer",
        ],
        answer: 2,
        because:
          "$\\mathrm{H^+}$ has 0 V and copper 0.34 V. So $\\mathrm{H^+}$ can't take electrons from copper. Zinc or iron, below 0 V, do dissolve in it.",
      },
    },
    {
      id: "board",
      title: "A circuit board",
      lines: [
        {
          say: "Cover the copper that should stay with a resist, a film that the bath can't attack.",
          cue: "masked:mask,copper",
          formula: "",
        },
        {
          say: "Then the etchant works only through the openings. Warm and moving, it is faster, since fresh liquid must reach the metal.",
          cue: "masked:etchant",
        },
        {
          say: "But the liquid eats in all directions. It also goes sideways, under the edge of the resist: the undercut.",
          cue: "under:side,mask",
          formula:
            "\\text{etch factor} = \\dfrac{\\text{depth}}{\\text{undercut}}",
        },
        {
          say: "So thin lines need thin copper, and the drawing is made a little wider than the line should be. Spraying straight down helps too.",
          cue: "under:side,down,copper",
        },
      ],
      stop: {
        question:
          "Etching goes 40 µm deep, with an etch factor of 2. How wide is the undercut on each side?",
        say: "Etching goes forty micrometres deep, with an etch factor of two. How wide is the undercut on each side?",
        choices: ["80 µm", "20 µm", "40 µm", "10 µm"],
        answer: 1,
        because:
          "Undercut is depth over etch factor: $40/2 = 20$ µm. An even bath without spray has a factor of about 1.",
      },
    },
    {
      id: "baths",
      title: "Other metals, other baths",
      lines: [
        {
          say: "Copper can also be etched by copper chloride. It has a nice side: the bath makes more of itself, and only needs air and acid.",
          cue: "baths:1",
          formula: rx("Cu + CuCl2 -> 2CuCl"),
        },
        {
          say: "Aluminium dissolves in caustic soda. That gives hydrogen, so keep flames away, and let the gas out.",
          cue: "baths:2",
          formula: rxTwo("2Al + 2NaOH + 6H2O -> 2Na[Al(OH)4] + 3H2"),
        },
        {
          say: "Before steel is coated, acid takes off its rust. This is called pickling. An inhibitor protects the metal below.",
          cue: "baths:4",
          formula: rxTwo("Fe2O3 + 6HCl -> 2FeCl3 + 3H2O"),
        },
      ],
    },
    {
      id: "current",
      title: "Let a current do it",
      lines: [
        {
          say: "Very hard steel is slow to cut. So make it the anode, and let a big current take its atoms away.",
          cue: "current:work,battery",
          formula: rx("Fe -> Fe^2+ + 2e^-"),
        },
        {
          say: "The tool is the cathode. There only hydrogen forms, so the tool does not wear at all.",
          cue: "current:tool,gas",
          formula: rx("2H2O + 2e^- -> H2 + 2OH^-"),
        },
        {
          say: "Salt water rushes through the gap. It carries the current, and washes heat and iron hydroxide away.",
          cue: "current:flow",
        },
        {
          say: "Faraday's law gives the speed. A thousand amperes take away about seventeen grams of iron in a minute.",
          cue: "current:work,battery",
          formula:
            "\\dfrac{m}{t} = \\dfrac{IM}{nF} = \\dfrac{1000 \\times 55.85}{2 \\times 96500}\\ \\tfrac{\\text{g}}{\\text{s}}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say who takes the electrons, and write both the half reactions and the whole one.",
          cue: "write:2",
        },
        {
          say: "Draw the cut through the board, with resist, copper and undercut.",
          cue: "write:4",
        },
        {
          say: "For machining with current, mark the work as anode and the tool as cathode, and add Faraday's law.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const grams = rand.of([2, 5, 8]);
    const gap = rand.of([160, 200, 250]);
    const depth = rand.of([35, 70]);
    const factor = rand.of([1, 2]);
    const amps = rand.of([500, 800, 1500]);
    const [metal, name, mass, n, dense] = rand.of([
      ["Fe", "iron", 55.85, 2, 7.87],
      ["Al", "aluminium", 26.98, 3, 2.7],
      ["Ti", "titanium", 47.87, 4, 4.51],
    ] as const);
    const perMinute = (amps * 60 * mass) / (n * 96500);
    return [
      number(
        `Copper is etched by $${rx("Cu + 2FeCl3 -> CuCl2 + 2FeCl2")}$. How much $\\mathrm{FeCl_3}$ do ${grams} g of copper need, in g? (Cu = 63.55, $\\mathrm{FeCl_3}$ = 162.2)`,
        (grams / 63.55) * 2 * 162.2,
        "g",
        `$\\dfrac{${grams}}{63.55} \\times 2 \\times 162.2 = ${tidy((grams / 63.55) * 2 * 162.2)}$ g. One copper needs two iron ions, because each takes only one electron.`,
      ),
      number(
        `A gap between two tracks should be ${gap} µm wide at the top of the copper. It is ${depth} µm deep, and the etch factor is ${factor}. How wide must the opening in the resist be, in µm?`,
        gap - (2 * depth) / factor,
        "µm",
        `The undercut is $${depth}/${factor} = ${depth / factor}$ µm on each side, so $${gap} - 2 \\times ${depth / factor} = ${gap - (2 * depth) / factor}$ µm.`,
      ),
      number(
        `Electrochemical machining of ${name} uses ${amps} A. How many grams of ${name} are removed in a minute? (${metal} = ${mass}, it leaves as $\\mathrm{${metal}^{${n}+}}$, F = 96500 C)`,
        perMinute,
        "g",
        `$\\dfrac{${amps} \\times 60 \\times ${mass}}{${n} \\times 96500} = ${tidy(perMinute, 2)}$ g.`,
      ),
      number(
        `${tidy(perMinute, 2)} g of ${name} are removed in a minute. Its density is ${dense} g/cm³. How many cm³ is that?`,
        tidy(perMinute, 2) / dense,
        "cm³",
        `$${tidy(perMinute, 2)}/${dense} = ${tidy(perMinute / dense, 2)}$ cm³ in a minute, whatever the hardness is.`,
      ),
      choice(
        rand,
        "$E^0$: $\\mathrm{Fe^{3+}/Fe^{2+}}$ 0.77 V, Cu 0.34 V, $\\mathrm{H^+}$ 0 V, Ag 0.80 V. Which metal can standard $\\mathrm{Fe^{3+}}$ etch?",
        [
          "Copper, but not silver",
          "Silver, but not copper",
          "Both copper and silver",
          "Neither of the two",
        ],
        "The oxidizer needs the higher potential. 0.77 V is above copper, and just below silver.",
      ),
      order(
        rand,
        "Make a circuit board. In which order?",
        [
          "Clean the copper",
          "Put resist on the tracks",
          "Etch the open copper away",
          "Rinse with water",
          "Strip the resist",
        ],
        "Resist sticks only to clean copper. It has to stay until the etchant is washed off.",
      ),
      sort(
        rand,
        "Electrochemical machining: work or tool?",
        {
          Work: ["It is the anode", "Its metal is oxidized"],
          Tool: [
            "It is the cathode",
            "Hydrogen forms on it",
            "It keeps its shape",
          ],
        },
        "Metal leaves at the anode. At the cathode only water is reduced, so nothing of the tool is lost.",
      ),
    ];
  },
  written: [
    (rand) => {
      const amps = rand.of([600, 1200, 2000]);
      const rate = (amps * 60 * 55.85) / (2 * 96500);
      return {
        ask: `Explain electrochemical machining of steel with a drawing and both electrode reactions. How much iron does a current of ${amps} A remove in a minute, in grams and in cm³? (Fe = 55.85, it leaves as $\\mathrm{Fe^{2+}}$, density 7.87 g/cm³, F = 96500 C)`,
        guide: [
          [
            1,
            "Drawing: work as anode, plus, tool as cathode, minus, a narrow gap with flowing salt water",
          ],
          [
            2,
            `$${rx("Fe -> Fe^2+ + 2e^-")}$ and $${rx("2H2O + 2e^- -> H2 + 2OH^-")}$. The iron ends as hydroxide sludge`,
          ],
          [
            1,
            `$m = \\dfrac{ItM}{nF} = \\dfrac{${amps} \\times 60 \\times 55.85}{2 \\times 96500} = ${tidy(rate)}$ g`,
          ],
          [
            1,
            `$${tidy(rate)}/7.87 = ${tidy(tidy(rate) / 7.87)}$ cm³. The hardness of the steel does not matter, and the tool does not wear`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
