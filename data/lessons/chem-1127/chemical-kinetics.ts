import {
  arrow,
  circle,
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
import { rxTwo, tidy } from "./parts-chem1127-c";

/** Concentration against time, both as shares of the start. */
const axes: Graph = {
  at: [90, 50, 520, 300],
  x: [0, 7.4],
  y: [0, 1.08],
  xName: "time",
  yName: "[A]",
};
const at = placeIn(axes);
const first = (t: number) => 0.5 ** t;
const second = (t: number) => 1 / (1 + t);

/** Down from the curve to the axis at every half-life. */
const halves = (
  f: (t: number) => number,
  times: number[],
  part: string,
): Draw =>
  times.map((t) => {
    const [x, y] = at(t, f(t));
    return [
      line(at(0, 0)[0], y, x, y, { part, dashed: true }),
      line(x, y, x, at(0, 0)[1], { part, dashed: true }),
      dot(x, y, { part, tone: "action" }),
    ];
  });

/** A with a start of 1 and B with a start of 5, when both react one to one. */
const left = (t: number) => {
  const grown = Math.exp(4 * 0.12 * t);
  // From ln(b(a-x) / a(b-x)) = -(b-a)kt with a = 1 and b = 5.
  return 1 - (5 * (grown - 1)) / (5 * grown - 1);
};

const lesson: Lesson = {
  id: "chemical-kinetics",
  course: "Chem 1127",
  title: "Chemical kinetics: order, half-life and temperature",
  topics: ["Chemical kinetics"],
  asked:
    "A whole question of 10 or 11 marks in all five finals of the bank: derivations of rate equations and half-lives, reactions of pseudo first order, and the Arrhenius equation. The bank has no class test.",
  recap: "write",
  stages: {
    decay: {
      label:
        "The concentration of A against time. It falls fast at first and slower later, so its slope gets smaller.",
      draw: [
        graph({
          ...axes,
          curves: [{ f: first, part: "curve", tone: "action" }],
        }),
        line(...at(0, 1), ...at(1.443, 0), { part: "early", dashed: true }),
        text(at(0.9, 0)[0] + 20, at(0, 0.72)[1], "steep: fast", {
          part: "early",
          at: "start",
        }),
        line(...at(1.2, 0.281), ...at(4.44, 0), {
          part: "late",
          dashed: true,
        }),
        text(at(3.7, 0)[0], at(0, 0.32)[1], "flat: slow", {
          part: "late",
          at: "start",
        }),
      ],
    },
    compare: {
      head: ["", "Order", "Molecularity"],
      rows: [
        ["What", "sum of the powers", "molecules that meet"],
        ["From", "experiment", "one step of the mechanism"],
        ["Value", "0, 1, 2, also 1.5", "1, 2, rarely 3"],
        ["For", "the whole reaction", "a single step"],
      ],
    },
    equal: {
      label:
        "A first order reaction. The concentration halves after one, two and three equal steps of time.",
      draw: [
        graph({
          ...axes,
          yMarks: [
            [1, "a"],
            [0.5, "a/2"],
            [0.25, "a/4"],
          ],
          curves: [{ f: first, part: "curve" }],
        }),
        halves(first, [1, 2, 3], "steps"),
        text(at(4.4, 0)[0], at(0, 0.6)[1], "equal steps", {
          part: "steps",
          tone: "action",
        }),
      ],
    },
    longer: {
      label:
        "A second order reaction. The first half takes one step of time, the next half two, and the next one four.",
      draw: [
        graph({
          ...axes,
          yMarks: [
            [1, "a"],
            [0.5, "a/2"],
            [0.25, "a/4"],
          ],
          curves: [{ f: second, part: "curve" }],
        }),
        halves(second, [1, 3, 7], "steps"),
        text(at(4.2, 0)[0], at(0, 0.6)[1], "1, then 2, then 4", {
          part: "steps",
          tone: "action",
        }),
      ],
    },
    orders: {
      head: ["Order", "$kt$", "$t_{1/2}$"],
      rows: [
        ["1", "$\\ln\\dfrac{a}{a - x}$", "$\\dfrac{0.693}{k}$"],
        ["2", "$\\dfrac{x}{a(a - x)}$", "$\\dfrac{1}{ka}$"],
        [
          "3",
          "$\\dfrac{1}{2}\\left[\\dfrac{1}{(a - x)^2} - \\dfrac{1}{a^2}\\right]$",
          "$\\dfrac{3}{2ka^2}$",
        ],
      ],
    },
    excess: {
      label:
        "Two reactants against time. B starts five times as high as A, and falls only a little while A is used up.",
      draw: [
        graph({
          at: [90, 50, 520, 300],
          x: [0, 10],
          y: [0, 5.4],
          xName: "time",
          yName: "concentration",
          yMarks: [
            [5, "b"],
            [1, "a"],
          ],
          curves: [
            { f: (t) => 4 + left(t), part: "b" },
            { f: left, part: "a", tone: "action" },
          ],
        }),
        text(420, 160, "B: hardly changes", { part: "b" }),
        text(300, 268, "A: used up", { part: "a", tone: "action" }),
      ],
    },
    lindemann: {
      label:
        "Two molecules of A collide. One takes the energy and becomes A star. A star either loses it in another collision, or breaks up into the product.",
      draw: [
        circle(60, 200, 28, "A", { part: "hit" }),
        circle(124, 200, 28, "A", { part: "hit" }),
        arrow(176, 184, 270, 184, { part: "hit" }),
        text(223, 152, "k_1", { part: "hit" }),
        arrow(270, 216, 176, 216, { part: "back" }),
        text(223, 252, "k_{−1}", { part: "back" }),
        circle(322, 200, 34, "A*", { part: "star", tone: "action" }),
        circle(388, 200, 28, "A", { part: "hit" }),
        arrow(438, 200, 548, 200, { part: "out" }),
        text(493, 166, "k_2", { part: "out" }),
        circle(600, 200, 34, "P", { part: "out" }),
        path("M300 158l-14 -20M322 154v-24M344 158l14 -20", {
          part: "star",
          tone: "action",
        }),
        text(322, 104, "excited", { part: "star", tone: "action" }),
        text(600, 270, "product", { part: "out" }),
        text(92, 270, "collision", { part: "hit" }),
      ],
    },
    hill: {
      label:
        "Energy along the reaction. The reactants stand on one level, the products on a lower one, and a hill lies between. Its height above the reactants is the activation energy. A catalyst makes the hill lower.",
      draw: [
        arrow(70, 390, 70, 20),
        text(86, 24, "energy", { at: "start" }),
        path("M90 250H170C250 250 270 70 330 70C390 70 400 330 480 330H600", {
          part: "hill",
        }),
        path("M170 250C250 250 280 160 330 160C380 160 400 330 480 330", {
          part: "catalyst",
          dashed: true,
          tone: "action",
        }),
        line(180, 250, 610, 250, { part: "ea", dashed: true }),
        line(330, 70, 470, 70, { part: "ea", dashed: true }),
        arrow(450, 250, 450, 74, { part: "ea", tone: "action" }),
        text(466, 160, "E_a", { part: "ea", tone: "action", at: "start" }),
        text(156, 284, "reactants"),
        text(560, 362, "products"),
      ],
    },
    write: {
      steps: [
        "Order from experiment, molecularity from one step",
        "Integrate $dx/dt = k(a - x)(b - x)$, with $x = 0$ at $t = 0$",
        "Half-life: put $x = a/2$, so $t_{1/2} \\propto 1/a^{n-1}$",
        "Large excess: $kb$ is constant, so pseudo first order",
        "$\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_a}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)$ in kelvin",
      ],
    },
  },
  scenes: [
    {
      id: "rate",
      title: "How fast it goes",
      lines: [
        {
          say: "A reaction is fast at first, when there is a lot to react. As the reactants are used up, it slows down.",
          cue: "decay:early,late,curve",
        },
        {
          say: "The rate is the slope of this curve: how much disappears in a second.",
          cue: "decay:early",
          formula: "\\text{rate} = -\\dfrac{d[A]}{dt}",
        },
        {
          say: "Experiments show how the rate depends on each concentration. The sum of the two powers is the order.",
          cue: "compare:3",
          formula: "\\text{rate} = k[A]^m[B]^n",
        },
        {
          say: "Molecularity is something else. It counts the molecules that meet in one single step.",
          cue: "compare:4",
        },
        {
          say: "With several steps, the slowest one sets the rate, like the narrowest place on a road.",
          cue: "compare:4",
          formula: "",
        },
      ],
      stop: {
        question:
          "For one reaction, rate $= k[A]^2[B]$. You double $[A]$ and halve $[B]$. What happens to the rate?",
        say: "Look at this rate equation. You double the concentration of A, and halve that of B. What happens to the rate?",
        choices: [
          "It stays the same",
          "It becomes four times as high",
          "It becomes twice as high",
          "It becomes half as high",
        ],
        answer: 2,
        because:
          "$2^2 \\times \\frac{1}{2} = 2$. Each concentration counts with its own power.",
      },
    },
    {
      id: "half",
      title: "Half-life",
      lines: [
        {
          say: "Half-life is the time until half is left. In a first order reaction it is always the same, wherever you start.",
          cue: "equal:steps",
          formula: "t_{1/2} = \\dfrac{0.693}{k}",
        },
        {
          say: "In a second order reaction two molecules have to meet. When half is left, the next half takes twice as long.",
          cue: "longer:steps",
          formula: "t_{1/2} = \\dfrac{1}{ka}",
        },
        {
          say: "To derive it, integrate the rate equation, and put a half of a for x.",
          text: "To derive it, integrate the rate equation, and put $a/2$ for $x$.",
          cue: "orders:2",
          formula:
            "k = \\dfrac{1}{t}\\cdot\\dfrac{x}{a(a - x)},\\quad x = \\dfrac{a}{2}",
        },
        {
          say: "Third order goes with one over a squared. So measure the half-life for two different starts, and you know the order.",
          text: "Third order goes with $1/a^2$. So measure the half-life for two different starts, and you know the order.",
          cue: "orders:3",
          formula: "n = 1 + \\dfrac{\\log(t_1/t_2)}{\\log(a_2/a_1)}",
        },
      ],
      stop: {
        question:
          "You start with twice the concentration, and the half-life falls to a quarter. What is the order?",
        choices: ["Third", "First", "Second", "Fourth"],
        answer: 0,
        because:
          "$t_{1/2} \\propto 1/a^{n-1}$. A quarter is $1/2^2$, so $n - 1 = 2$ and $n = 3$.",
      },
    },
    {
      id: "two",
      title: "Two different reactants",
      lines: [
        {
          say: "Now A and B react, with different starts a and b. After some time, x of each is gone.",
          text: "Now A and B react, with different starts $a$ and $b$. After some time, $x$ of each is gone.",
          cue: "excess:a,b",
          formula: "\\dfrac{dx}{dt} = k(a - x)(b - x)",
        },
        {
          say: "Split it into two fractions, integrate, and use that x is zero at the start.",
          text: "Split it into two fractions, integrate, and use that $x$ is zero at the start.",
          cue: "excess:a,b",
          formula: "k = \\dfrac{1}{t(a - b)}\\ln\\dfrac{b(a - x)}{a(b - x)}",
        },
        {
          say: "If there is far more of B, it hardly changes. Then k times b is only a constant, and the reaction looks like first order.",
          text: "If there is far more of B, it hardly changes. Then $kb$ is only a constant, and the reaction looks like first order.",
          cue: "excess:b",
          formula: "\\dfrac{dx}{dt} \\approx (kb)(a - x) = k'(a - x)",
        },
        {
          say: "Cane sugar in water does this. A sugar meets a water, so two molecules, but the water never runs out: pseudo first order.",
          cue: "excess:a",
          formula: rxTwo("C12H22O11 + H2O -> C6H12O6 + C6H12O6"),
        },
      ],
    },
    {
      id: "lindemann",
      title: "One molecule alone",
      lines: [
        {
          say: "How can a molecule break up alone, when it needs energy first? Lindemann's answer: it gets the energy in a collision.",
          cue: "lindemann:hit,star",
        },
        {
          say: "The excited molecule lives a short time. It loses the energy in another collision, or it breaks up.",
          cue: "lindemann:star,back,out",
          formula: "\\text{rate} = \\dfrac{k_1k_2[A]^2}{k_{-1}[A] + k_2}",
        },
        {
          say: "At high pressure, collisions are many, and the order is one. At low pressure, A star hardly meets anyone, and the order is two.",
          text: "At high pressure, collisions are many, and the order is one. At low pressure, $A^*$ hardly meets anyone, and the order is two.",
          cue: "lindemann:back,star",
          formula: "\\dfrac{k_1k_2}{k_{-1}}[A] \\quad\\text{or}\\quad k_1[A]^2",
        },
      ],
    },
    {
      id: "heat",
      title: "Why heat helps so much",
      lines: [
        {
          say: "Molecules that meet must get over a hill of energy. Its height is the activation energy.",
          cue: "hill:hill,ea",
          formula: "",
        },
        {
          say: "Only a few have so much energy. Heat raises their number quickly, and that is the exponent in the equation of Arrhenius.",
          cue: "hill:ea",
          formula: "k = A\\,e^{-E_a/RT}",
        },
        {
          say: "Write it for two temperatures and divide. Then A is gone.",
          text: "Write it for two temperatures and divide. Then $A$ is gone.",
          cue: "hill:ea",
          formula:
            "\\ln\\dfrac{k_2}{k_1} = \\dfrac{E_a}{R}\\left(\\dfrac{1}{T_1} - \\dfrac{1}{T_2}\\right)",
        },
        {
          say: "Take sixty kilojoules per mole, and go from two hundred ninety to three hundred kelvin. It is two point three times as fast.",
          cue: "hill:hill,ea",
          formula:
            "\\dfrac{60000}{8.314}\\left(\\dfrac{1}{290} - \\dfrac{1}{300}\\right) = 0.83",
        },
      ],
      stop: {
        question: "A catalyst makes a reaction faster. What does it change?",
        choices: [
          "It lifts the energy of the reactants",
          "It gives a way with a lower activation energy",
          "It makes the products more stable",
          "It raises the temperature of the mixture",
        ],
        answer: 1,
        because:
          "The levels at both ends stay, so $\\Delta H$ stays too. Only the hill between them gets lower.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define order and molecularity by where they come from.",
          cue: "write:1",
        },
        {
          say: "In a derivation, start with the rate equation, integrate, and say what holds at time zero.",
          cue: "write:2",
        },
        {
          say: "For a half-life, put in half of the start, and say how it depends on it.",
          cue: "write:3",
        },
        {
          say: "For pseudo order, say which reactant stays constant, and why.",
          cue: "write:4",
        },
        {
          say: "With Arrhenius, use kelvin, and joules for the energy.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const half = rand.of([20, 35, 50, 70]);
    const share = rand.of([4, 8, 16]);
    const k = rand.of([0.02, 0.04, 0.05]);
    const a = rand.of([0.2, 0.25, 0.5]);
    const ea = rand.of([45, 55, 70, 80]);
    const from = rand.of([290, 300, 310]);
    const change = Math.log(2);
    const up = ((ea * 1000) / 8.314) * (1 / from - 1 / (from + 10));
    const n = rand.of([1, 2, 3]);
    const long = rand.of([240, 320, 400]);
    const [t1, t2] = rand.of([
      [298, 308],
      [300, 315],
      [310, 325],
    ]);
    const needed = (8.314 * change) / (1 / t1 - 1 / t2) / 1000;
    return [
      number(
        `A first order reaction has a half-life of ${half} min. After how many minutes is only $1/${share}$ of the start left?`,
        half * Math.log2(share),
        "min",
        `$1/${share}$ means ${Math.log2(share)} times a half, and every half takes ${half} min: ${half * Math.log2(share)} min.`,
      ),
      number(
        `A second order reaction follows $-\\dfrac{d[A]}{dt} = k[A]^2$ and has $k = ${k}$ L/(mol s). It starts with ${a} mol/L. What is its half-life, in s?`,
        1 / (k * a),
        "s",
        `$t_{1/2} = \\dfrac{1}{ka} = \\dfrac{1}{${k} \\times ${a}} = ${tidy(1 / (k * a))}$ s. For second order it depends on the start.`,
      ),
      number(
        `The half-life of a reaction is ${long} s. With twice the starting concentration it is ${long / 2 ** (n - 1)} s. What is the order?`,
        n,
        "",
        `$t_{1/2} \\propto 1/a^{n-1}$. Twice the start changes it by $1/2^{n-1} = 1/${2 ** (n - 1)}$, so $n = ${n}$.`,
      ),
      number(
        `$E_a$ is ${ea} kJ/mol. By which factor does the rate constant grow from ${from} K to ${from + 10} K? Take $R = 8.314$ J/(mol K).`,
        Math.exp(up),
        "times",
        `$\\ln\\dfrac{k_2}{k_1} = \\dfrac{${ea * 1000}}{8.314}\\left(\\dfrac{1}{${from}} - \\dfrac{1}{${from + 10}}\\right) = ${tidy(up, 3)}$, so the factor is $e^{${tidy(up, 3)}} = ${tidy(Math.exp(up), 2)}$.`,
        3,
      ),
      number(
        `A rate constant doubles when it gets warmer, from ${t1} K to ${t2} K. What is the activation energy, in kJ/mol? Take $R = 8.314$ J/(mol K).`,
        needed,
        "kJ/mol",
        `$E_a = \\dfrac{8.314 \\times \\ln 2}{1/${t1} - 1/${t2}} = ${tidy(needed * 1000, 0)}$ J/mol, which is ${tidy(needed)} kJ/mol.`,
        3,
      ),
      choice(
        rand,
        "An ester reacts with a great excess of water. Why is the reaction of first order?",
        [
          "The concentration of water stays nearly constant and joins $k$",
          "Water is not a part of the reaction at all",
          "Only one molecule takes part in the slow step",
          "The ester is used up before water can react",
        ],
        "The rate is $k[\\text{ester}][\\text{water}]$. With $[\\text{water}]$ constant, $k[\\text{water}]$ is one constant, so only the ester counts.",
      ),
      sort(
        rand,
        "Order or molecularity?",
        {
          Order: [
            "Found by experiment",
            "Can be zero or a fraction",
            "Sum of the powers in the rate equation",
          ],
          Molecularity: [
            "Always a whole number above zero",
            "Counts the molecules that meet in one step",
          ],
        },
        "Order describes what is measured for the whole reaction. Molecularity describes one step of the mechanism.",
      ),
      order(
        rand,
        "Derive the half-life of a second order reaction. In which order?",
        [
          "Write $\\dfrac{dx}{dt} = k(a - x)^2$",
          "Integrate both sides",
          "Find the constant from $x = 0$ at $t = 0$",
          "Put $x = a/2$ and $t = t_{1/2}$",
          "Solve: $t_{1/2} = \\dfrac{1}{ka}$",
        ],
        "The half comes in only after the integration, when the equation holds for every $x$.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "A reaction $A + B \\rightarrow$ products is of first order in A and in B. The starting concentrations $a$ and $b$ are different. Derive the equation for its rate constant. Then show what it becomes when $b$ is much greater than $a$.",
      guide: [
        [
          1,
          "$\\dfrac{dx}{dt} = k(a - x)(b - x)$, where $x$ has reacted after the time $t$",
        ],
        [
          1,
          "Partial fractions: $\\dfrac{1}{a - b}\\left[\\dfrac{1}{b - x} - \\dfrac{1}{a - x}\\right]dx = k\\,dt$",
        ],
        [
          1,
          "Integrated: $\\dfrac{1}{a - b}\\ln\\dfrac{a - x}{b - x} = kt + c$, and $x = 0$ at $t = 0$ gives $c = \\dfrac{1}{a - b}\\ln\\dfrac{a}{b}$",
        ],
        [1, "$k = \\dfrac{1}{t(a - b)}\\ln\\dfrac{b(a - x)}{a(b - x)}$"],
        [
          2,
          "For $b \\gg a$: $a - b \\approx -b$ and $b - x \\approx b$, so $k = \\dfrac{1}{tb}\\ln\\dfrac{a}{a - x}$",
        ],
        [
          1,
          "$kb = k'$ is constant, so $k' = \\dfrac{1}{t}\\ln\\dfrac{a}{a - x}$: first order, called pseudo first order",
        ],
      ],
    }),
    (rand) => {
      const ea = rand.of([48, 58, 65, 75]);
      const from = rand.of([293, 298, 303]);
      const up = ((ea * 1000) / 8.314) * (1 / from - 1 / (from + 10));
      return {
        ask: `Explain with an energy diagram why a small rise of temperature makes a reaction much faster. The activation energy of a reaction is ${ea} kJ/mol. How many times faster is it at ${from + 10} K than at ${from} K? Take $R = 8.314$ J/(mol K).`,
        guide: [
          [
            1,
            "Diagram: reactants, a hill, products. $E_a$ goes from the reactants to the top",
          ],
          [
            1,
            "$k = Ae^{-E_a/RT}$: the share of molecules with at least $E_a$ grows exponentially with $T$",
          ],
          [
            1,
            `$\\ln\\dfrac{k_2}{k_1} = \\dfrac{${ea * 1000}}{8.314}\\left(\\dfrac{1}{${from}} - \\dfrac{1}{${from + 10}}\\right) = ${tidy(up, 3)}$`,
          ],
          [
            1,
            `$\\dfrac{k_2}{k_1} = e^{${tidy(up, 3)}} = ${tidy(Math.exp(tidy(up, 3)), 2)}$ times`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "5c351e4b-72f4-46dc-890b-f31074608741",
      "25a006e7-f8e4-4c84-b3fe-53809d99bc23",
      "cefbf5b9-a8e7-41c7-aeec-cbe3e3846440",
      "ae69605a-cde0-4a39-9f8f-3875ffca02df",
      "de07f1bc-0ce2-4624-9e20-301c59e3465a",
      "55d1b43b-d51d-44b0-8dc7-1abd3b3cc860",
    ],
  },
};
export default lesson;
