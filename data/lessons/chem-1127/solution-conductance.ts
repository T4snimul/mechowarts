import {
  arrow,
  box,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { acetic, ion, plate, potassium, sci, tidy } from "./parts-chem1127-c";

/** One cubic centimetre of a solution, with some ions in it. */
const cube = (x: number, ions: [number, number][], part: string): Draw => [
  path(
    `M${x} 130h200v200h-200zM${x} 130l40 -36h200l-40 36M${x + 240} 94v200l-40 36`,
    { part },
  ),
  ions.map(([dx, dy], i) =>
    ion(x + dx, 130 + dy, i % 2 ? "−" : "+", { part, tone: "action" }),
  ),
];

const curves: Graph = {
  at: [100, 50, 500, 290],
  x: [0, 0.32],
  y: [0, 420],
  xName: "√c",
  yName: "Λ",
  yMarks: [
    [149.9, "150"],
    [390.7, "391"],
  ],
};
const inCurves = placeIn(curves);

const lesson: Lesson = {
  id: "solution-conductance",
  course: "Chem 1127",
  title: "Conductance of solutions, Kohlrausch and transport numbers",
  topics: ["Electrical properties of solution"],
  asked:
    "In three of the five finals of the bank, for 10, 4 and 5 marks: what dilution does to conductance, transport numbers, and Kohlrausch's law with the solubility of a salt. The bank has no class test.",
  recap: "write",
  stages: {
    cell: {
      label:
        "A glass vessel with a solution. Two platinum plates of area A face each other at the distance l. Wires go up to a bridge with alternating current, which measures the resistance.",
      draw: [
        path("M170 150V370q0 14 14 14H486q14 0 14 -14V150", { part: "glass" }),
        path("M170 190H238M272 190H398M432 190H500", { part: "glass" }),
        path("M240 240L270 214V318L240 344z", { part: "plates" }),
        path("M400 240L430 214V318L400 344z", { part: "plates" }),
        path("M255 227V46H270M415 227V46H410", { part: "bridge" }),
        box(270, 16, 140, 60, "bridge", { part: "bridge" }),
        text(226, 280, "A", { part: "plates", tone: "action", at: "end" }),
        arrow(320, 358, 262, 358, { part: "length", tone: "action" }),
        arrow(350, 358, 408, 358, { part: "length", tone: "action" }),
        text(335, 356, "l", { part: "length", tone: "action" }),
        ion(305, 250, "+", { part: "ions" }),
        arrow(326, 250, 350, 250, { part: "ions" }),
        ion(365, 300, "−", { part: "ions" }),
        arrow(344, 300, 318, 300, { part: "ions" }),
      ],
    },
    cubes: {
      label:
        "Two cubes of one cubic centimetre. Before dilution there are eight ions in it, after dilution only two.",
      draw: [
        cube(
          50,
          [
            [40, 40],
            [100, 30],
            [160, 50],
            [30, 100],
            [95, 95],
            [165, 115],
            [60, 160],
            [130, 165],
          ],
          "before",
        ),
        cube(
          380,
          [
            [60, 60],
            [140, 130],
          ],
          "after",
        ),
        text(150, 366, "1 cm³", { part: "before" }),
        text(480, 366, "1 cm³", { part: "after" }),
        text(170, 60, "before", { part: "before" }),
        text(500, 60, "diluted", { part: "after" }),
      ],
    },
    names: {
      head: ["", "Specific", "Equivalent"],
      rows: [
        ["Sign", "$\\kappa$", "$\\Lambda$"],
        [
          "Of",
          "1 cm³ of solution",
          "1 gram equivalent (molar: 1 mole), in $V$ cm³",
        ],
        ["Unit", "S/cm", "S cm²/eq"],
        ["Diluted", "falls", "rises"],
      ],
    },
    curves: {
      label:
        "Equivalent conductance against the square root of the concentration. The strong salt KCl rises a little to 150 on dilution, on a nearly straight line. Weak acetic acid stays low, and shoots up close to zero concentration, towards 391.",
      draw: [
        graph({
          ...curves,
          curves: [
            { f: (s) => potassium(s * s), part: "strong" },
            {
              f: (s) => acetic(s * s),
              from: 0.0008,
              part: "weak",
              tone: "action",
            },
          ],
        }),
        text(430, 206, "KCl, strong", { part: "strong" }),
        text(430, 304, "acetic acid, weak", { part: "weak", tone: "action" }),
        line(...inCurves(0, 149.9), ...inCurves(0.1, 149.9), {
          part: "limit",
          dashed: true,
        }),
        line(...inCurves(0, 390.7), ...inCurves(0.1, 390.7), {
          part: "limit",
          dashed: true,
        }),
        text(inCurves(0.1, 0)[0] + 16, inCurves(0, 390.7)[1], "limit", {
          part: "limit",
          at: "start",
        }),
      ],
    },
    ions: {
      head: ["Ion", "$\\lambda_\\infty$", "Ion", "$\\lambda_\\infty$"],
      rows: [
        ["$\\mathrm{H^+}$", "349.8", "$\\mathrm{OH^-}$", "198.6"],
        ["$\\mathrm{K^+}$", "73.5", "$\\mathrm{Cl^-}$", "76.3"],
        [
          "$\\mathrm{Na^+}$",
          "50.1",
          "$\\frac{1}{2}\\mathrm{SO_4^{2-}}$",
          "79.8",
        ],
        ["$\\mathrm{Li^+}$", "38.7", "$\\frac{1}{2}\\mathrm{Ba^{2+}}$", "63.6"],
      ],
    },
    race: {
      label:
        "Hydrochloric acid between two plates. The hydrogen ion moves fast to the minus plate, with a long arrow. The chloride ion moves slowly to the plus plate, with a short arrow.",
      draw: [
        path("M80 110V330q0 14 14 14H586q14 0 14 -14V110", { part: "glass" }),
        path("M80 150H118M142 150H538M562 150H600", { part: "glass" }),
        plate(130, 80, 220, "glass"),
        plate(550, 80, 220, "glass"),
        text(130, 46, "cathode −", { part: "glass" }),
        text(550, 46, "anode +", { part: "glass" }),
        ion(460, 200, "+", { part: "plus", tone: "action" }),
        arrow(438, 200, 210, 200, { part: "plus", tone: "action" }),
        text(330, 170, "H^+", { part: "plus", tone: "action" }),
        ion(300, 280, "−", { part: "minus" }),
        arrow(322, 280, 372, 280, { part: "minus" }),
        text(400, 280, "Cl^−", { part: "minus", at: "start" }),
      ],
    },
    boundary: {
      label:
        "A tall tube with hydrochloric acid above cadmium chloride. The cathode is on top, a cadmium anode at the bottom. The boundary between the two solutions moves up by the length l.",
      draw: [
        path("M280 60V350q0 14 14 14h72q14 0 14 -14V60", { part: "tube" }),
        path("M330 30V110M310 110h40", { part: "tube" }),
        path("M330 390V330M310 330h40v-14h-40z", { part: "tube" }),
        text(366, 30, "cathode −", { part: "tube", at: "start" }),
        text(400, 340, "Cd anode +", { part: "tube", at: "start" }),
        line(282, 260, 378, 260, { part: "line", dashed: true }),
        line(282, 160, 378, 160, { part: "line", tone: "action" }),
        arrow(240, 260, 240, 166, { part: "line", tone: "action" }),
        text(218, 212, "l", { part: "line", tone: "action", at: "end" }),
        text(400, 140, "HCl", { part: "line", at: "start" }),
        text(400, 220, "CdCl_2", { part: "line", at: "start" }),
      ],
    },
    write: {
      steps: [
        "$\\kappa = \\dfrac{1}{R}\\cdot\\dfrac{l}{A}$, and $\\Lambda = \\kappa V = \\dfrac{1000\\kappa}{c}$",
        "Diluted: fewer ions in 1 cm³, but $V$ grows more",
        "Kohlrausch: $\\Lambda_\\infty = \\lambda_+ + \\lambda_-$",
        "Solubility: $s = 1000\\kappa/\\Lambda_\\infty$, times the equivalent mass",
        "$t_+ = \\dfrac{u_+}{u_+ + u_-}$, so $t_+ + t_- = 1$",
      ],
    },
  },
  scenes: [
    {
      id: "cell",
      title: "Ions carry the current",
      lines: [
        {
          say: "In a metal, electrons carry the current. In a solution there are none, so ions have to do it.",
          cue: "cell:ions",
        },
        {
          say: "Put two platinum plates into it, and measure the resistance. Alternating current is used, so that nothing collects on the plates.",
          cue: "cell:plates,bridge",
          formula: "R = \\rho\\,\\dfrac{l}{A}",
        },
        {
          say: "Conductance is one over resistance. For a cube of one centimetre it is called specific conductance, kappa.",
          cue: "cell:plates,length",
          formula: "\\kappa = \\dfrac{1}{R}\\cdot\\dfrac{l}{A}",
        },
        {
          say: "The part l over A belongs to the cell. A solution with known kappa tells us its value.",
          text: "The part $l/A$, the cell constant, belongs to the cell. A solution with known $\\kappa$ tells us its value.",
          cue: "cell:length,plates",
        },
      ],
    },
    {
      id: "dilute",
      title: "What dilution does",
      lines: [
        {
          say: "Add water. One cubic centimetre now holds fewer ions, so the specific conductance falls.",
          cue: "cubes:before,after",
          formula: "",
        },
        {
          say: "Equivalent conductance counts all ions of one gram equivalent, however much water they are in.",
          cue: "names:2",
          formula: "\\Lambda = \\kappa V = \\dfrac{1000\\,\\kappa}{c}",
        },
        {
          say: "It rises. A strong salt is split already, but its ions get farther apart, and hold each other back less.",
          cue: "curves:strong",
        },
        {
          say: "In a weak acid, water splits more of the molecules. So there are more ions, and the curve shoots up.",
          cue: "curves:weak",
          formula: "\\alpha = \\dfrac{\\Lambda}{\\Lambda_\\infty}",
        },
        {
          say: "So kappa falls and lambda rises, because the volume grows faster than kappa falls.",
          text: "So $\\kappa$ falls and $\\Lambda$ rises, because the volume grows faster than $\\kappa$ falls.",
          cue: "names:4",
          formula: "\\Lambda = \\kappa V",
        },
      ],
      stop: {
        question: "You dilute a KCl solution ten times. What happens?",
        say: "You dilute a potassium chloride solution ten times. What happens?",
        choices: [
          "Both $\\kappa$ and $\\Lambda$ fall",
          "$\\kappa$ rises and $\\Lambda$ falls",
          "$\\kappa$ falls and $\\Lambda$ rises a little",
          "$\\kappa$ falls and $\\Lambda$ becomes ten times as big",
        ],
        answer: 2,
        because:
          "There are ten times fewer ions in 1 cm³, so $\\kappa$ falls to a bit more than a tenth. All ions of one equivalent together conduct a little better.",
      },
    },
    {
      id: "law",
      title: "Kohlrausch's law",
      lines: [
        {
          say: "When the solution is endlessly thin, each ion moves as if alone. So the conductance is a simple sum.",
          cue: "ions:2",
          formula: "\\Lambda_\\infty = \\lambda_+ + \\lambda_-",
        },
        {
          say: "For a weak acid the curve is too steep to follow to zero. But the law gives its limit, from three strong electrolytes.",
          cue: "curves:limit,weak",
          formula:
            "\\Lambda_{\\mathrm{HAc}} = \\Lambda_{\\mathrm{HCl}} + \\Lambda_{\\mathrm{NaAc}} - \\Lambda_{\\mathrm{NaCl}}",
        },
        {
          say: "It also gives the solubility of a salt that hardly dissolves, such as barium sulphate. So little is dissolved that we can use the limit.",
          cue: "ions:4",
          formula: "\\Lambda_\\infty = 63.6 + 79.8 = 143.4",
        },
        {
          say: "Measure kappa, and take away that of the water. Then solve for the concentration.",
          text: "Measure $\\kappa$, and take away that of the water. Then solve for the concentration.",
          cue: "ions:4",
          formula:
            "\\dfrac{1000 \\times 2.9 \\times 10^{-6}}{143.4} = \\dfrac{2.02}{10^5}\\,\\tfrac{\\text{eq}}{\\text{L}}",
        },
        {
          say: "Times the equivalent mass, it is about two point four milligrams in a litre.",
          cue: "ions:4",
          formula: "\\dfrac{2.02}{10^5} \\times 116.7 = 0.0024\\text{ g/L}",
        },
      ],
    },
    {
      id: "transport",
      title: "Who carries how much",
      lines: [
        {
          say: "Both ions carry current, but not equally. The faster one carries more. Its share is the transport number.",
          cue: "race:plus,minus",
          formula: "t_+ = \\dfrac{u_+}{u_+ + u_-}",
        },
        {
          say: "Only two ions are there, so the two shares add up to one.",
          cue: "race:plus,minus",
          formula: "t_+ + t_- = \\dfrac{u_+ + u_-}{u_+ + u_-} = 1",
        },
        {
          say: "Lithium is the smallest of its group, but the slowest in water. It pulls a thick coat of water along.",
          cue: "ions:4",
          formula: "t_{\\mathrm{Li^+}} = \\dfrac{38.7}{38.7 + 76.3} = 0.34",
        },
        {
          say: "We can watch it. In this tube, hydrogen ions move up to the cathode, and the boundary moves up behind them.",
          cue: "boundary:tube,line",
          formula: "t_+ = \\dfrac{cAl\\,F}{Q}",
        },
      ],
      stop: {
        question:
          "The transport number of $\\mathrm{K^+}$ in KCl is 0.49. What does it mean?",
        say: "The transport number of the potassium ion in potassium chloride is zero point four nine. What does it mean?",
        choices: [
          "49% of the salt has split into ions",
          "$\\mathrm{K^+}$ carries 49% of the current",
          "49% of the ions are $\\mathrm{K^+}$",
          "$\\mathrm{K^+}$ moves at 49% of the speed of $\\mathrm{Cl^-}$",
        ],
        answer: 1,
        because:
          "It is a share of the current. The other 51% go with $\\mathrm{Cl^-}$, so the two are almost equally fast.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define both conductances, with their units.",
          cue: "write:1",
        },
        {
          say: "For dilution, treat kappa and lambda apart, and strong and weak apart too.",
          text: "For dilution, treat $\\kappa$ and $\\Lambda$ apart, and strong and weak apart too.",
          cue: "write:2",
        },
        {
          say: "With Kohlrausch, write the sum first. For solubility, end with grams per litre.",
          cue: "write:4",
        },
        {
          say: "For transport numbers, start from the speeds, and show that the sum is one.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const constant = rand.of([0.5, 0.8, 1.2]);
    const ohms = rand.of([200, 250, 400]);
    const kappa = rand.of([0.0012, 0.0024, 0.0036]);
    const c = rand.of([0.01, 0.02, 0.025]);
    const [salt, name] = rand.of([
      [91, "acetic acid"],
      [85.9, "propionic acid"],
      [104.7, "formic acid"],
    ] as const);
    const now = rand.of([12, 16, 20]);
    const lost = rand.of([0.9, 1.1, 1.3]);
    const slow = rand.of([
      ["Li^+", 38.7],
      ["Na^+", 50.1],
      ["K^+", 73.5],
      ["H^+", 349.8],
    ] as const);
    const share = slow[1] / (slow[1] + 76.3);
    const s = ((1000 * lost * 1e-7) / 140) * 187.8 * 1000;
    return [
      number(
        `A conductance cell with a cell constant of ${constant} cm⁻¹ shows ${ohms} Ω. What is the specific conductance, in mS/cm?`,
        (1000 * constant) / ohms,
        "mS/cm",
        `$\\kappa = \\dfrac{1}{R}\\cdot\\dfrac{l}{A} = \\dfrac{${constant}}{${ohms}} = ${tidy(constant / ohms, 5)}$ S/cm, which is ${tidy((1000 * constant) / ohms, 2)} mS/cm.`,
      ),
      number(
        `A salt solution of ${c} equivalents per litre has $\\kappa = ${kappa}$ S/cm. What is its equivalent conductance, in S cm²/eq?`,
        (1000 * kappa) / c,
        "S cm²/eq",
        `$\\Lambda = \\dfrac{1000\\kappa}{c} = \\dfrac{1000 \\times ${kappa}}{${c}} = ${tidy((1000 * kappa) / c)}$. One equivalent is spread over ${tidy(1000 / c, 0)} cm³.`,
      ),
      number(
        `At infinite dilution $\\Lambda$ is 426.1 for HCl, 126.4 for NaCl and ${salt} for the sodium salt of ${name}, in S cm²/eq. What is it for ${name}?`,
        426.1 + salt - 126.4,
        "S cm²/eq",
        `The $\\mathrm{Na^+}$ and $\\mathrm{Cl^-}$ must drop out: $426.1 + ${salt} - 126.4 = ${tidy(426.1 + salt - 126.4)}$.`,
        1,
      ),
      number(
        `Acetic acid has $\\Lambda = ${now}$ at some concentration, and $\\Lambda_\\infty = 390.7$ S cm²/eq. How many percent of its molecules are ionized?`,
        (100 * now) / 390.7,
        "%",
        `$\\alpha = \\dfrac{\\Lambda}{\\Lambda_\\infty} = \\dfrac{${now}}{390.7} = ${tidy(now / 390.7, 4)}$, so ${tidy((100 * now) / 390.7, 2)}%.`,
      ),
      number(
        `A saturated solution of silver bromide has $\\kappa = ${lost} \\times 10^{-7}$ S/cm, without that of the water. The ions have $\\lambda_\\infty$ = 61.9 and 78.1 S cm²/eq, and AgBr has 187.8 g/mol. How much dissolves, in mg/L?`,
        s,
        "mg/L",
        `$s = \\dfrac{1000 \\times ${lost} \\times 10^{-7}}{61.9 + 78.1} = ${sci((1000 * lost * 1e-7) / 140, 2)}$ mol/L. Times 187.8 g/mol: ${tidy(s, 3)} mg/L.`,
        3,
      ),
      number(
        `In a dilute chloride solution the ions $\\mathrm{${slow[0]}}$ and $\\mathrm{Cl^-}$ have $\\lambda_\\infty$ = ${slow[1]} and 76.3 S cm²/eq. What is the transport number of the cation?`,
        share,
        "",
        `$t_+ = \\dfrac{${slow[1]}}{${slow[1]} + 76.3} = ${tidy(share, 2)}$. The anion has the rest, ${tidy(1 - share, 2)}.`,
        3,
      ),
      sort(
        rand,
        "A solution of acetic acid is diluted with water. What does each do?",
        {
          Rises: [
            "Equivalent conductance",
            "Degree of ionization",
            "Resistance in the same cell",
          ],
          Falls: ["Specific conductance", "Ions in 1 cm³"],
        },
        "More molecules split, but the volume grows faster than the number of ions. So each cubic centimetre holds fewer ions and conducts less.",
      ),
      choice(
        rand,
        "$\\mathrm{Li^+}$ is smaller than $\\mathrm{K^+}$. Why has it the smaller transport number in its chloride?",
        [
          "It carries more water with it, so it moves more slowly",
          "It has a smaller charge than $\\mathrm{K^+}$",
          "LiCl splits less in water than KCl",
          "It is attracted to the anode",
        ],
        "A small ion has a strong field around it. It holds a big shell of water, and that whole ball has to move.",
      ),
    ];
  },
  written: [
    (rand) => {
      const kappa = rand.of([2.7, 2.9, 3.1]);
      const s = (kappa * 1e-3) / 143.4;
      return {
        ask: `State Kohlrausch's law. A saturated solution of barium sulphate has a specific conductance of $${kappa} \\times 10^{-6}$ S/cm at 25 °C, after that of water is subtracted. The equivalent conductances of the ions are 63.6 and 79.8 S cm²/eq. Find its solubility in g/L. ($\\mathrm{BaSO_4}$ = 233.4 g/mol)`,
        guide: [
          [
            1,
            "At infinite dilution each ion adds its own conductance, whatever the other ion is: $\\Lambda_\\infty = \\lambda_+ + \\lambda_-$",
          ],
          [
            1,
            "The solution is so dilute that $\\Lambda \\approx \\Lambda_\\infty = 63.6 + 79.8 = 143.4$ S cm²/eq",
          ],
          [
            2,
            `$s = \\dfrac{1000\\kappa}{\\Lambda_\\infty} = \\dfrac{1000 \\times ${kappa} \\times 10^{-6}}{143.4} = ${sci(s, 2)}$ eq/L`,
          ],
          [
            1,
            `Equivalent mass $233.4/2 = 116.7$ g, so $${sci(s, 2)} \\times 116.7 = ${sci(Number(s.toExponential(2)) * 116.7, 2)}$ g/L`,
          ],
        ],
      };
    },
    () => ({
      ask: "What happens to the specific and to the equivalent (or molar) conductance of an electrolyte when it is diluted? Explain it for a strong and for a weak electrolyte, with a graph.",
      guide: [
        [1, "$\\kappa$ falls: 1 cm³ holds fewer ions after dilution"],
        [
          1,
          "$\\Lambda = \\kappa V$ rises, because $V$ grows more than $\\kappa$ falls",
        ],
        [
          1,
          "Strong: all is split already. The ions are farther apart and disturb each other less, so $\\Lambda$ rises a little",
        ],
        [
          1,
          "Weak: more molecules split, so there are more ions, and $\\Lambda$ rises steeply at high dilution",
        ],
        [
          1,
          "Graph of $\\Lambda$ against $\\sqrt{c}$: nearly straight for KCl, a steep rise near zero for acetic acid",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "7389d414-dff6-48d2-be07-dcabeeb42720",
      "b6b07d84-b42d-4d7c-9d21-6bbd126729ba",
      "87b9e750-c72c-4591-af73-68e8f46f3852",
      "b052dd34-fa9f-46a9-a8e3-1c684fe93600",
      "bf8efbba-d480-4a84-af9a-749fc344fc43",
    ],
  },
};
export default lesson;
