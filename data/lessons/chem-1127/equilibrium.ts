import {
  arrow,
  dot,
  graph,
  path,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { ammonia, rx, tidy } from "./parts-chem1127-c";

/** The rates of A to B and back, with constants 1 and 0.5. */
const ahead = (t: number) => 1 / 3 + (2 / 3) * Math.exp(-1.5 * t);
const back = (t: number) => 0.5 * (1 - ahead(t));

/** Free energy of a mixture, in units of RT. Its lowest point is at K = e. */
const free: Graph = {
  at: [110, 60, 480, 270],
  x: [0, 1],
  y: [-1.5, 0.15],
};
const mixture = (x: number) =>
  -x + (x > 0 ? x * Math.log(x) : 0) + (x < 1 ? (1 - x) * Math.log(1 - x) : 0);
const low = Math.E / (1 + Math.E);
const inFree = placeIn(free);

const lesson: Lesson = {
  id: "equilibrium",
  course: "Chem 1127",
  title: "Chemical equilibrium: K, Le Chatelier and free energy",
  topics: ["Chemical equilibrium."],
  asked:
    "In four of the five finals of the bank, for 8 to 11 marks: expressions for Kc and Kp, Le Chatelier's principle for ammonia, why equilibrium is dynamic, and its link to free energy. The bank has no class test.",
  recap: "write",
  stages: {
    rates: {
      label:
        "Two rates against time. The forward rate falls, the backward rate rises from zero, and they meet. After that both stay the same, and neither is zero.",
      draw: [
        graph({
          at: [90, 50, 520, 300],
          x: [0, 4.5],
          y: [0, 1.05],
          xName: "time",
          yName: "rate",
          curves: [
            { f: ahead, part: "ahead", tone: "action" },
            { f: back, part: "back" },
          ],
        }),
        text(180, 130, "forward", {
          part: "ahead",
          tone: "action",
          at: "start",
        }),
        text(236, 318, "backward", { part: "back", at: "start" }),
        path("M380 350V230", { part: "meet", dashed: true }),
        text(480, 218, "equal rates", { part: "meet" }),
      ],
    },
    kinds: {
      head: ["Equilibrium", "Phases", "Example"],
      rows: [
        ["Homogeneous", "one", `$${rx("H2 + I2 <=> 2HI")}$`],
        [
          "Heterogeneous",
          "two or more",
          `$${rx("CaCO3 <=> CaO + CO2")}$, so $K_p = p_{\\mathrm{CO_2}}$`,
        ],
      ],
    },
    pcl: {
      head: ["", "$\\mathrm{PCl_5}$", "$\\mathrm{PCl_3}$", "$\\mathrm{Cl_2}$"],
      rows: [
        ["Start", "1", "0", "0"],
        ["Then", "$1 - x$", "$x$", "$x$"],
        [
          "Share of $P$",
          "$\\frac{1 - x}{1 + x}$",
          "$\\frac{x}{1 + x}$",
          "$\\frac{x}{1 + x}$",
        ],
      ],
    },
    nh: {
      head: ["", "$\\mathrm{N_2}$", "$\\mathrm{H_2}$", "$\\mathrm{NH_3}$"],
      rows: [
        ["Start", "1", "3", "0"],
        ["Then", "$1 - x$", "$3 - 3x$", "$2x$"],
        [
          "Share of $P$",
          "$\\frac{1 - x}{4 - 2x}$",
          "$\\frac{3 - 3x}{4 - 2x}$",
          "$\\frac{2x}{4 - 2x}$",
        ],
      ],
    },
    yields: {
      label:
        "Percent of ammonia at equilibrium against pressure, for two temperatures. Both curves rise with pressure. The one for 400 degrees lies far above the one for 500 degrees.",
      draw: [
        graph({
          at: [100, 50, 500, 290],
          x: [0, 400],
          y: [0, 60],
          xName: "P (atm)",
          yName: "NH_3 (%)",
          xMarks: [100, 200, 300],
          yMarks: [20, 40],
          curves: [
            { f: (p) => ammonia(400, p), part: "cold", tone: "action" },
            { f: (p) => ammonia(500, p), part: "hot" },
          ],
        }),
        text(330, 112, "400 °C", { part: "cold", tone: "action" }),
        text(500, 282, "500 °C", { part: "hot" }),
      ],
    },
    free: {
      label:
        "Free energy against how far the reaction has gone. The curve is a valley. From both sides the reaction runs down to the lowest point, and that is equilibrium.",
      draw: [
        graph({
          ...free,
          yName: "G",
          curves: [{ f: mixture, part: "curve" }],
        }),
        dot(...inFree(low, mixture(low)), { part: "low", tone: "action" }),
        text(inFree(low, 0)[0], inFree(0, mixture(low))[1] + 34, "ΔG = 0", {
          part: "low",
          tone: "action",
        }),
        arrow(...inFree(0.16, -0.36), ...inFree(0.42, -0.86), {
          part: "from",
          tone: "action",
        }),
        arrow(...inFree(0.97, -0.86), ...inFree(0.86, -1.08), {
          part: "to",
          tone: "action",
        }),
        text(110, 390, "reactants", { at: "start" }),
        text(610, 390, "products", { at: "end" }),
        text(214, 290, "Q < K", { part: "from" }),
        text(600, 170, "Q > K", { part: "to" }),
      ],
    },
    hoff: {
      label:
        "The logarithm of K against one over T. For an exothermic reaction the line rises to the right, to the cold side. For an endothermic one it falls.",
      draw: [
        graph({
          at: [110, 50, 480, 290],
          x: [0, 1],
          y: [0, 1],
          xName: "1/T",
          yName: "ln K",
          curves: [
            {
              f: (x) => 0.12 + 0.75 * x,
              from: 0.1,
              to: 0.95,
              part: "exo",
              tone: "action",
            },
            {
              f: (x) => 0.87 - 0.75 * x,
              from: 0.1,
              to: 0.95,
              part: "endo",
            },
          ],
        }),
        text(560, 60, "exothermic", { part: "exo", tone: "action" }),
        text(500, 306, "endothermic", { part: "endo" }),
        text(150, 372, "hot", { at: "start" }),
        text(490, 372, "cold", { at: "end" }),
      ],
    },
    write: {
      steps: [
        "Dynamic: both rates equal, neither zero",
        "Moles at the start, then with $x$, then concentration or share of $P$",
        "Name the disturbance, the side that weakens it, the result",
        "$\\Delta G = \\Delta G^0 + RT\\ln Q$, at equilibrium 0",
        "$\\Delta G^0 = -RT\\ln K$ in joules, with kelvin",
      ],
    },
  },
  scenes: [
    {
      id: "both",
      title: "Both ways at once",
      lines: [
        {
          say: "Nitrogen and hydrogen give ammonia. But ammonia also breaks up again, at the same time.",
          cue: "rates:ahead,back",
          formula: rx("N2 + 3H2 <=> 2NH3"),
        },
        {
          say: "The forward reaction gets slower, the backward one gets faster, until both rates are equal.",
          cue: "rates:ahead,back,meet",
        },
        {
          say: "Now nothing seems to change. But both reactions go on, so the equilibrium is dynamic, and never static.",
          cue: "rates:meet",
        },
        {
          say: "When all is in one phase, we call it homogeneous. With a solid and a gas it is heterogeneous, and the pure solid stays out of K.",
          text: "When all is in one phase, we call it homogeneous. With a solid and a gas it is heterogeneous, and the pure solid stays out of $K$.",
          cue: "kinds",
          formula: "",
        },
      ],
      stop: {
        question: "A closed vessel has reached equilibrium. What is true?",
        choices: [
          "The reactions have stopped",
          "There is as much product as reactant",
          "The forward and the backward rate are equal",
          "All of the reactants are used up",
        ],
        answer: 2,
        because:
          "Rates are equal, amounts need not be. How much product there is depends on $K$.",
      },
    },
    {
      id: "k",
      title: "The constant K",
      lines: [
        {
          say: "Products over reactants, each to the power of its number in the equation. At one temperature this is always the same.",
          cue: "nh:1",
          formula:
            "K_c = \\dfrac{[\\mathrm{NH_3}]^2}{[\\mathrm{N_2}][\\mathrm{H_2}]^3}",
        },
        {
          say: "Gases also have a constant from partial pressures. Delta n is the moles of gas on the right, minus those on the left.",
          text: "Gases also have a constant from partial pressures. $\\Delta n$ is the moles of gas on the right, minus those on the left.",
          cue: "nh:1",
          formula: "K_p = K_c(RT)^{\\Delta n}",
        },
        {
          say: "Start with one mole of phosphorus pentachloride. A part x breaks up, so in all there are one plus x moles.",
          text: "Start with one mole of phosphorus pentachloride. A part $x$ breaks up, so in all there are $1 + x$ moles.",
          cue: "pcl:2",
          formula: rx("PCl5 <=> PCl3 + Cl2"),
        },
        {
          say: "Divide each by the volume, and you have the concentrations. Its share of all the moles, times the pressure, gives the partial pressure.",
          cue: "pcl:3",
          formula:
            "K_c = \\dfrac{x^2}{(1 - x)V},\\quad K_p = \\dfrac{x^2P}{1 - x^2}",
        },
        {
          say: "For ammonia, start with one nitrogen and three hydrogen. Divide by the volume again, and mind the powers.",
          cue: "nh:2",
          formula: "K_c = \\dfrac{4x^2V^2}{27(1 - x)^4}",
        },
        {
          say: "With pressures, remember that four moles become four minus two x in all.",
          text: "With pressures, remember that four moles become $4 - 2x$ in all.",
          cue: "nh:3",
          formula: "K_p = \\dfrac{16x^2(2 - x)^2}{27(1 - x)^4P^2}",
        },
      ],
      stop: {
        question: `For $${rx("2SO2 + O2 <=> 2SO3")}$, all gases, which is right?`,
        say: "Look at this equation. All three are gases. Which is right?",
        choices: [
          "$K_p = K_c/(RT)$",
          "$K_p = K_c$",
          "$K_p = K_c(RT)$",
          "$K_p = K_c(RT)^2$",
        ],
        answer: 0,
        because: "$\\Delta n = 2 - 3 = -1$, so $K_p = K_c(RT)^{-1}$.",
      },
    },
    {
      id: "shift",
      title: "Le Chatelier's principle",
      lines: [
        {
          say: "Disturb an equilibrium, and it moves to the side that weakens the disturbance. That is Le Chatelier's principle.",
          cue: "yields:cold,hot",
          formula: rx("N2 + 3H2 <=> 2NH3"),
        },
        {
          say: "Add hydrogen, and some of it is used up: more ammonia forms, until the ratio is K again.",
          text: "Add hydrogen, and some of it is used up: more ammonia forms, until the ratio is $K$ again.",
          cue: "nh:2",
        },
        {
          say: "Press the gas into a smaller volume. The pressure is weakened by having fewer molecules. Four become two, so ammonia wins.",
          cue: "yields:cold",
        },
        {
          say: "The forward reaction gives off heat. In a hotter vessel the backward one takes heat up, so less ammonia is left.",
          cue: "yields:hot",
          formula: "\\Delta H = -92\\text{ kJ}",
        },
        {
          say: "Factories still use around four hundred fifty degrees, because cold gas reacts too slowly. A catalyst only saves time: K stays.",
          text: "Factories still use around 450 °C, because cold gas reacts too slowly. A catalyst only saves time: $K$ stays.",
          cue: "yields:cold,hot",
          formula: "",
        },
      ],
    },
    {
      id: "free",
      title: "Free energy",
      lines: [
        {
          say: "Why does it stop there? Free energy falls from both sides, and equilibrium is the lowest point.",
          cue: "free:from,to,low",
          formula: "\\Delta G = 0",
        },
        {
          say: "For each gas, free energy grows with the logarithm of its pressure. Added up, with Q as the ratio of the pressures now, it gives this.",
          text: "For each gas, free energy grows with the logarithm of its pressure. Added up, with $Q$ as the ratio of the pressures now, it gives this.",
          cue: "free:from,to",
          formula: "\\Delta G = \\Delta G^0 + RT\\ln Q",
        },
        {
          say: "At equilibrium the left side is zero, and Q is K. So K depends only on the temperature. That is the law of chemical equilibrium.",
          text: "At equilibrium the left side is zero, and $Q$ is $K$. So $K$ depends only on the temperature. That is the law of chemical equilibrium.",
          cue: "free:low",
          formula: "\\Delta G^0 = -RT\\ln K_p",
        },
        {
          say: "Van 't Hoff's equation gives the change with temperature. When a reaction gives off heat, K gets smaller as it gets hotter.",
          text: "Van 't Hoff's equation gives the change with temperature. When a reaction gives off heat, $K$ gets smaller as it gets hotter.",
          cue: "hoff:exo",
          formula:
            "\\ln\\dfrac{K_2}{K_1} = \\dfrac{\\Delta H}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)",
        },
      ],
      stop: {
        question:
          "A reaction has a $K$ far above 1. What is the sign of $\\Delta G^0$?",
        say: "A reaction has a K far above one. What is the sign of delta G zero?",
        choices: [
          "Zero, because it is at equilibrium",
          "Negative",
          "Positive",
          "It can't be known without $\\Delta H$",
        ],
        answer: 1,
        because:
          "$\\Delta G^0 = -RT\\ln K$, and $\\ln K$ is positive for $K > 1$. Only $\\Delta G$ is zero at equilibrium, not $\\Delta G^0$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Dynamic means equal rates. Draw the two curves that meet.",
          cue: "write:1",
        },
        {
          say: "For an expression of K, make the table of moles first, and add them all up.",
          text: "For an expression of $K$, make the table of moles first, and add them all up.",
          cue: "write:2",
        },
        {
          say: "With Le Chatelier, name the disturbance first, then the side that weakens it.",
          cue: "write:3",
        },
        {
          say: "In the derivation, write free energy with Q, and then set it to zero.",
          text: "In the derivation, write free energy with $Q$, and then set it to zero.",
          cue: "write:4",
        },
        {
          say: "In numbers, watch the sign, and that R is in joules.",
          text: "In numbers, watch the sign, and that $R$ is in joules.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const x = rand.of([0.2, 0.4, 0.5, 0.6]);
    const p = rand.of([1, 2, 3]);
    const kp = (x * x * p) / (1 - x * x);
    const power = rand.of([3, 5, 8, 12]);
    const digit = rand.of([2, 4, 6]);
    const big = digit * 10 ** power;
    const g = (-8.314 * 298 * Math.log(big)) / 1000;
    const kc = rand.of([0.02, 0.04, 0.05]);
    const t = rand.of([500, 600, 700]);
    const heat = rand.of([-40, -60, -80]);
    const fall = ((heat * 1000) / 8.314) * (1 / 400 - 1 / 420);
    const a = rand.of([0.2, 0.3, 0.4]);
    const b = rand.of([1, 1.5, 2]);
    const c = rand.of([0.6, 0.8, 1.2]);
    return [
      number(
        `$${rx("PCl5 <=> PCl3 + Cl2")}$. Of one mole of $\\mathrm{PCl_5}$, ${x * 100}% has broken up at equilibrium, and the total pressure is ${p} atm. What is $K_p$, in atm?`,
        kp,
        "atm",
        `$K_p = \\dfrac{x^2P}{1 - x^2} = \\dfrac{${tidy(x * x, 2)} \\times ${p}}{${tidy(1 - x * x, 2)}} = ${tidy(kp, 3)}$ atm.`,
        3,
      ),
      number(
        `At equilibrium 1 L holds ${a} mol of $\\mathrm{N_2}$, ${b} mol of $\\mathrm{H_2}$ and ${c} mol of $\\mathrm{NH_3}$. What is $K_c$ for $${rx("N2 + 3H2 <=> 2NH3")}$?`,
        c ** 2 / (a * b ** 3),
        "",
        `$K_c = \\dfrac{${c}^2}{${a} \\times ${b}^3} = ${tidy(c ** 2 / (a * b ** 3), 3)}$. Hydrogen counts with the power 3.`,
        3,
      ),
      number(
        `$K_p$ of a reaction is $${digit} \\times 10^{${power}}$ at 298 K. What is $\\Delta G^0$, in kJ/mol, with its sign? Take $R = 8.314$ J/(mol K).`,
        g,
        "kJ/mol",
        `$\\Delta G^0 = -8.314 \\times 298 \\times \\ln(${digit} \\times 10^{${power}}) = ${tidy(g * 1000, 0)}$ J/mol, so ${tidy(g)} kJ/mol.`,
      ),
      number(
        `$${rx("PCl5 <=> PCl3 + Cl2")}$ has $K_c = ${kc}$ mol/L at ${t} K. What is $K_p$, in atm? Take $R = 0.0821$ L atm/(mol K).`,
        kc * 0.0821 * t,
        "atm",
        `$\\Delta n = 2 - 1 = 1$, so $K_p = K_cRT = ${kc} \\times 0.0821 \\times ${t} = ${tidy(kc * 0.0821 * t, 2)}$ atm.`,
        3,
      ),
      number(
        `A reaction has $\\Delta H = ${heat}$ kJ/mol. What is $K$ at 420 K divided by $K$ at 400 K? Take $R = 8.314$ J/(mol K).`,
        Math.exp(fall),
        "",
        `$\\ln\\dfrac{K_2}{K_1} = \\dfrac{${heat * 1000}}{8.314}\\left(\\dfrac{1}{400} - \\dfrac{1}{420}\\right) = ${tidy(fall, 3)}$, so the ratio is ${tidy(Math.exp(fall), 3)}. It gives off heat, so $K$ falls.`,
        3,
      ),
      sort(
        rand,
        `$${rx("2SO2 + O2 <=> 2SO3")}$ gives off heat, and all are gases. Which way does each change move it?`,
        {
          "To $\\mathrm{SO_3}$": [
            "More oxygen",
            "A smaller volume",
            "Taking $\\mathrm{SO_3}$ away",
          ],
          "To $\\mathrm{SO_2}$": ["A higher temperature", "A lower pressure"],
          "Not at all": ["A catalyst"],
        },
        "Three molecules become two, so pressure helps $\\mathrm{SO_3}$. Heat helps the way back. A catalyst speeds up both ways equally.",
      ),
      choice(
        rand,
        `What is $K_p$ for $${rx("CaCO3 <=> CaO + CO2")}$, where only $\\mathrm{CO_2}$ is a gas?`,
        [
          "$p_{\\mathrm{CO_2}}$",
          "$p_{\\mathrm{CO_2}} \\cdot p_{\\mathrm{CaO}}$",
          "$p_{\\mathrm{CO_2}}/p_{\\mathrm{CaCO_3}}$",
          "$1/p_{\\mathrm{CO_2}}$",
        ],
        "The two solids are pure, so their activity is 1 and they don't appear. The gas stands on the right, so on top.",
      ),
    ];
  },
  written: [
    (rand) => {
      const p = rand.of([2, 4, 5]);
      const kp = rand.of([0.5, 1, 1.5]);
      const x = Math.sqrt(kp / (p + kp));
      return {
        ask: `$${rx("PCl5 <=> PCl3 + Cl2")}$ starts with one mole of $\\mathrm{PCl_5}$ in a volume $V$. The part $x$ breaks up. Derive $K_c$ and $K_p$. Then find $x$ for $K_p = ${kp}$ atm and a total pressure of ${p} atm.`,
        guide: [
          [1, "At equilibrium: $1 - x$, $x$ and $x$ moles, $1 + x$ in all"],
          [
            1,
            "$K_c = \\dfrac{(x/V)(x/V)}{(1 - x)/V} = \\dfrac{x^2}{(1 - x)V}$",
          ],
          [
            2,
            "Partial pressures $\\dfrac{1 - x}{1 + x}P$, $\\dfrac{x}{1 + x}P$, $\\dfrac{x}{1 + x}P$, so $K_p = \\dfrac{x^2P}{(1 - x)(1 + x)} = \\dfrac{x^2P}{1 - x^2}$",
          ],
          [
            1,
            `$x^2 = \\dfrac{K_p}{P + K_p} = \\dfrac{${kp}}{${p + kp}} = ${tidy(kp / (p + kp), 3)}$, so $x = ${tidy(x, 2)}$`,
          ],
        ],
      };
    },
    () => ({
      ask: "Derive the law of chemical equilibrium from free energy, for a reaction of ideal gases $aA + bB \\rightleftharpoons cC + dD$. Say why $K_p$ depends only on the temperature.",
      guide: [
        [1, "For one mole of each gas: $G = G^0 + RT\\ln p$"],
        [1, "$\\Delta G = (cG_C + dG_D) - (aG_A + bG_B)$"],
        [
          1,
          "Together: $\\Delta G = \\Delta G^0 + RT\\ln\\dfrac{p_C^c\\,p_D^d}{p_A^a\\,p_B^b}$",
        ],
        [
          1,
          "At equilibrium $\\Delta G = 0$, and the ratio is $K_p$, so $\\Delta G^0 = -RT\\ln K_p$",
        ],
        [
          1,
          "$\\Delta G^0$ is for the standard pressure, so at one temperature it is a constant. Then $K_p$ is one too",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "ae072ecf-e61c-44fc-ae8a-d2568e1d2d9b",
      "39e502f7-6105-480f-ab9c-d1b59f285a92",
      "8c07efaf-cdfc-4d10-aa5a-6b0e1a5b370a",
      "1327c772-bd0e-4368-aaf6-840d3c90be56",
      "18781fb1-0553-4978-8827-8962359a3e3b",
      "42ac4f49-ad47-4bd1-8c6e-a283d6454e0b",
    ],
  },
};
export default lesson;
