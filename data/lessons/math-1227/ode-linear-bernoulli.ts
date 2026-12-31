import {
  arrow,
  cell,
  coil,
  dot,
  graph,
  line,
  placeIn,
  resistor,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { drop, num, sum, times, type Frame } from "./parts-math1227-c";

const rise: Frame = { at: [100, 50, 510, 300], x: [0, 4.6], y: [0, 1.18] };
const family: Frame = { at: [80, 40, 520, 330], x: [0, 3], y: [-1.5, 7] };
const wave: Frame = { at: [60, 40, 560, 330], x: [0, 7.4], y: [-0.5, 0.6] };
/** L = R = 1 and an angular frequency of 3. */
const steady = (t: number) => (Math.sin(3 * t) - 3 * Math.cos(3 * t)) / 10;

const lesson: Lesson = {
  id: "ode-linear-bernoulli",
  course: "Math 1227",
  title: "Linear equations and Bernoulli's equation",
  topics: ["Linear and Bernoulli's form"],
  asked:
    "Nine of the eleven finals from 2014 to 2024, for 3 to 6 marks each time, and two class tests. Six of the finals had a Bernoulli equation, and five had a circuit.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A battery E, a switch, a resistor R and a coil L in one loop. The current i flows from the plus side of the battery through the switch.",
      draw: [
        cell(90, 90, 240, "E", { down: true, part: "source" }),
        line(90, 90, 140, 90, { part: "switch" }),
        line(140, 90, 190, 58, { part: "switch", tone: "action" }),
        dot(140, 90, { part: "switch" }),
        dot(198, 90, { part: "switch" }),
        line(198, 90, 240, 90),
        resistor(240, 90, 200, "R", { part: "R" }),
        line(440, 90, 560, 90),
        arrow(465, 62, 525, 62, { part: "current", tone: "action" }),
        text(495, 34, "i", { part: "current", tone: "action" }),
        coil(560, 90, 240, "L", { down: true, part: "L" }),
        line(90, 330, 560, 330),
      ],
    },
    rise: {
      label:
        "The current rises fast at first, and then slowly comes close to E over R. After the time L over R it has reached 63 percent.",
      draw: [
        drop(rise, 1, 1 - Math.exp(-1), { part: "tau" }),
        graph({
          ...rise,
          xName: "t",
          yName: "i",
          xMarks: [[1, "L/R"]],
          yMarks: [
            [1, "E/R"],
            [1 - Math.exp(-1), "63%"],
          ],
          curves: [
            { f: () => 1, dashed: true, tone: "soft", part: "end" },
            { f: (t) => 1 - Math.exp(-t), tone: "action", part: "curve" },
          ],
        }),
      ],
    },
    why: {
      steps: [
        "Multiply by $\\mu(x)$: ${\\mu y' + \\mu Py = \\mu Q}$",
        "We want on the left: ${(\\mu y)' = \\mu y' + \\mu'y}$",
        "So ${\\mu' = \\mu P}$, and ${\\mu = e^{\\int P\\,dx}}$",
        "${\\mu y = \\displaystyle\\int\\mu Q\\,dx + c}$",
      ],
    },
    example: {
      steps: [
        "Divide by $x$: ${y' + \\dfrac2x\\,y = 4x}$",
        "${\\mu = e^{\\int 2\\,dx/x} = e^{2\\ln x} = x^2}$",
        "${(x^2y)' = 4x^3}$",
        "${x^2y = x^4 + c}$",
        "${y = x^2 + \\dfrac{c}{x^2}}$",
      ],
    },
    family: {
      label:
        "The curves y equals x squared plus c over x squared. The one through the point one, three is marked. For large x they all come close to the parabola, which is dashed.",
      draw: [
        graph({
          ...family,
          xName: "x",
          yName: "y",
          xMarks: [1, 2],
          yMarks: [3],
          curves: [
            { f: (x) => x * x, dashed: true, part: "all" },
            ...[-2, -0.6, 0.6, 5].map((c) => ({
              f: (x: number) => (x ? x * x + c / (x * x) : NaN),
              part: "all",
            })),
            {
              f: (x: number) => (x ? x * x + 2 / (x * x) : NaN),
              part: "one",
              tone: "action" as const,
            },
          ],
        }),
        dot(...placeIn(family)(1, 3), { part: "one", tone: "action" }),
      ],
    },
    turned: {
      steps: [
        "${\\dfrac{dy}{dx} = \\dfrac{y}{x + y^2}}$ is not linear in $y$",
        "Turn it: ${\\dfrac{dx}{dy} - \\dfrac{x}{y} = y}$, linear in $x$",
        "${\\mu = e^{-\\int dy/y} = \\dfrac1y}$",
        "${\\dfrac xy = \\displaystyle\\int dy = y + c}$",
      ],
    },
    sine: {
      label:
        "The current for a sine voltage. After a short time it is only a wave, which is dashed at the start.",
      draw: [
        graph({
          ...wave,
          xName: "t",
          yName: "i",
          curves: [
            { f: steady, dashed: true, part: "steady" },
            {
              f: (t) => steady(t) + 0.3 * Math.exp(-t),
              tone: "action",
              part: "all",
            },
          ],
        }),
      ],
    },
    bernoulli: {
      steps: [
        "Divide by $y^2$: ${y^{-2}y' + y^{-1} = x}$",
        "Put ${z = y^{-1}}$. Then ${z' = -y^{-2}y'}$",
        "${z' - z = -x}$: linear",
        "${\\mu = e^{-x}}$ gives ${z = x + 1 + c\\,e^x}$",
        "${y = \\dfrac{1}{x + 1 + c\\,e^x}}$",
      ],
    },
    write: {
      steps: [
        "Bring it to ${y' + Py = Q}$, with 1 in front of $y'$",
        "${\\mu = e^{\\int P\\,dx}}$",
        "${\\mu y = \\displaystyle\\int\\mu Q\\,dx + c}$",
        "Not linear in $y$? Try ${\\dfrac{dx}{dy}}$",
        "$y^n$ on the right: divide by it, and put ${z = y^{1-n}}$",
      ],
    },
  },
  scenes: [
    {
      id: "circuit",
      title: "A coil resists",
      lines: [
        {
          say: "Close this switch. The battery wants to push a current through the resistor, but the coil resists every change.",
          cue: "circuit:switch,source,R,L",
        },
        {
          say: "The voltages of the coil and of the resistor add up to that of the battery.",
          cue: "circuit:source,R,L",
          formula: "L\\dfrac{di}{dt} + Ri = E",
        },
        {
          say: "Here the unknown and its derivative only stand in the first power. Such an equation is linear.",
          text: "Here the unknown and its derivative only stand in the first power. Such an equation is **linear**.",
          cue: "circuit:current",
          formula: "\\dfrac{dy}{dx} + P(x)\\,y = Q(x)",
        },
      ],
    },
    {
      id: "why",
      title: "The integrating factor",
      lines: [
        {
          say: "The left side looks almost like the derivative of a product. A factor, mu, can make it one.",
          text: "The left side looks almost like the derivative of a product. A factor $\\mu$ can make it one.",
          cue: "why:1",
          formula: "\\dfrac{dy}{dx} + Py = Q",
        },
        {
          say: "Compare with the product rule. The derivative of mu has to be mu times P.",
          text: "Compare with the product rule: $\\mu'$ has to be $\\mu P$.",
          cue: "why:2",
        },
        {
          say: "That gives e to the integral of P. It is called the integrating factor.",
          text: "That gives $e$ to the integral of $P$. It is called the **integrating factor**.",
          cue: "why:3",
        },
        {
          say: "Now the left side is one derivative. Integrate both sides, and you are done.",
          cue: "why:4",
        },
      ],
      stop: {
        question: "What is the integrating factor of $xy' + 3y = x^2$?",
        say: "Look at this equation. What is its integrating factor?",
        choices: ["$x^3$", "$e^{3x}$", "$3\\ln x$", "$\\dfrac{1}{x^3}$"],
        answer: 0,
        because:
          "First divide by $x$: $P = \\dfrac3x$, not 3. Then $e^{3\\ln x} = x^3$.",
      },
    },
    {
      id: "example",
      title: "One example",
      lines: [
        {
          say: "First divide by x, so that y prime stands alone. Many errors begin here.",
          text: "First divide by $x$, so that $y'$ stands alone. Many errors begin here.",
          cue: "example:1",
          formula: "xy' + 2y = 4x^2",
        },
        {
          say: "The factor is x squared. Multiply, and the left side is the derivative of x squared y.",
          text: "The factor is $x^2$. Multiply, and the left side is the derivative of $x^2y$.",
          cue: "example:3",
        },
        {
          say: "Integrate, and add c at once. Then divide by x squared, the constant too.",
          text: "Integrate, and add $c$ at once. Then divide by $x^2$, the constant too.",
          cue: "example:5",
        },
        {
          say: "If the curve passes through one, three, then c is two.",
          text: "If the curve passes through $(1, 3)$, then $c = 2$.",
          cue: "family:one",
          formula: "y = x^2 + \\dfrac{2}{x^2}",
        },
        {
          say: "Sometimes y stands everywhere, but x only once. Then turn the equation round, and solve for x.",
          text: "Sometimes $y$ stands everywhere, but $x$ only once. Then turn the equation round, and solve for $x$.",
          cue: "turned",
          formula: "",
        },
      ],
    },
    {
      id: "current",
      title: "Back to the circuit",
      lines: [
        {
          say: "Divide by L. The factor is e to the R t over L, and the start current is zero.",
          text: "Divide by $L$. The factor is $e^{Rt/L}$, and the start current is zero.",
          cue: "rise:curve",
          formula: "i = \\dfrac ER\\left(1 - e^{-Rt/L}\\right)",
        },
        {
          say: "After the time L over R the current has reached sixty three percent of its end value.",
          text: "After the time $\\dfrac LR$ the current has reached 63% of its end value.",
          cue: "rise:tau,curve,end",
        },
        {
          say: "With a sine voltage you need this integral. The part with e dies out, and a wave is left.",
          text: "With a sine voltage you need this integral. The part with $e$ dies out, and a wave is left.",
          cue: "sine:all,steady",
          formula:
            "\\begin{gathered}\\textstyle\\int e^{at}\\sin\\omega t\\,dt\\\\= \\tfrac{e^{at}(a\\sin\\omega t - \\omega\\cos\\omega t)}{a^2 + \\omega^2}\\end{gathered}",
        },
      ],
    },
    {
      id: "bernoulli",
      title: "Bernoulli's equation",
      lines: [
        {
          say: "Here a power of y stands on the right. So it is not linear, but Bernoulli found a trick.",
          text: "Here a power of $y$ stands on the right. So it is not linear, but Bernoulli found a trick.",
          cue: "bernoulli:0",
          formula: "y' + y = xy^2",
        },
        {
          say: "Divide by this power. Then the second term gets a new name, z.",
          text: "Divide by this power. Then the second term gets a new name, $z$.",
          cue: "bernoulli:2",
        },
        {
          say: "Now it is linear in z. Solve it as before, and go back to y at the end.",
          text: "Now it is linear in $z$. Solve it as before, and go back to $y$ at the end.",
          cue: "bernoulli:5",
        },
      ],
      stop: {
        question:
          "$y' + 2y = 3x\\,y^4$. You put $z = y^{-3}$. Which equation does $z$ have?",
        say: "Look at this Bernoulli equation. You put z equal to y to the minus three. Which equation does z have?",
        choices: [
          "$z' - 6z = -9x$",
          "$z' + 2z = 3x$",
          "$z' + 6z = 9x$",
          "$z' - 6z = 3x$",
        ],
        answer: 0,
        because:
          "$y^{-4}y' + 2y^{-3} = 3x$ and $z' = -3y^{-4}y'$. So $-\\tfrac13z' + 2z = 3x$. Multiply every term by $-3$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Bring it to the standard form, with nothing in front of y prime.",
          text: "Bring it to the standard form, with nothing in front of $y'$.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Find the factor, multiply, and integrate.",
          cue: "write:3",
        },
        {
          say: "If that fails, try it with x and y exchanged. And with a power of y on the right, divide by it first.",
          text: "If that fails, try it with $x$ and $y$ exchanged. And with a power of $y$ on the right, divide by it first.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([2, 3]);
    const [k, a] = rand.of([
      [1, 5],
      [2, 6],
      [1, 9],
      [3, 7],
    ]);
    const [E, R, L, t] = rand.of([
      [24, 8, 4, 0.5],
      [12, 4, 2, 0.25],
      [30, 6, 3, 0.5],
      [20, 5, 2, 0.8],
    ]);
    const i = (E / R) * (1 - Math.exp((-R * t) / L));
    const p = rand.of([3, 4]);
    const b = rand.of([2, 5]);
    const from = rand.of([2, 5, 10]);
    const logistic = 1 / (1 + (from - 1) * Math.exp(-2));
    return [
      choice(
        rand,
        `What is the integrating factor of $(1 + x^2)\\,y' + ${2 * n}xy = 1$?`,
        [
          `$(1 + x^2)^${n}$`,
          `$e^{${n}x^2}$`,
          `$${n}\\ln(1 + x^2)$`,
          `$\\dfrac{1}{(1 + x^2)^${n}}$`,
        ],
        `Divide by $1 + x^2$ first: $P = \\dfrac{${2 * n}x}{1 + x^2}$, and $\\int P\\,dx = ${n}\\ln(1 + x^2)$. So the factor is $(1 + x^2)^${n}$.`,
      ),
      number(
        `$xy' + 2y = ${4 * k}x^2$, and $y(1) = ${a}$. How big is $y(2)$?`,
        4 * k + (a - k) / 4,
        "",
        `$(x^2y)' = ${4 * k}x^3$, so $x^2y = ${times(k)}x^4 + c$ with $c = ${a - k}$. At $x = 2$: $4y = ${16 * k} + ${a - k} = ${16 * k + a - k}$.`,
      ),
      sort(
        rand,
        "Which kind is each equation?",
        {
          "Linear in $y$": ["$y' + y\\cos x = x$", "$xy' - y = x^3$"],
          "Linear in $x$": [
            "$\\dfrac{dx}{dy} + xy = y^3$",
            "$(x + y^3)\\,dy = y\\,dx$",
          ],
          Bernoulli: ["$y' + xy = y^3$", "$y' - y = e^x\\sqrt y$"],
        },
        "Look where only a first power stands. $(x + y^3)\\,dy = y\\,dx$ becomes $\\dfrac{dx}{dy} - \\dfrac xy = y^2$. A root of $y$ is a power too.",
      ),
      number(
        `A coil of ${L} H and a resistor of ${R} Ω are connected to ${E} V at $t = 0$. How big is the current after ${t} s? Give two decimals.`,
        i,
        "A",
        `$i = \\dfrac ER(1 - e^{-Rt/L}) = ${num(E / R)}\\,(1 - e^{-${num((R * t) / L)}}) \\approx ${num(i)}$ A.`,
      ),
      choice(
        rand,
        `$y' + ${b}y = x\\,y^${p}$, and you put $z = y^{-${p - 1}}$. Which equation does $z$ have?`,
        [
          `$z' - ${b * (p - 1)}z = -${p - 1}x$`,
          `$z' + ${b}z = x$`,
          `$z' + ${b * (p - 1)}z = ${p - 1}x$`,
          `$z' - ${b * (p - 1)}z = x$`,
        ],
        `$z' = -${p - 1}y^{-${p}}y'$. Divide the equation by $y^${p}$ and multiply it by $-${p - 1}$.`,
      ),
      number(
        `$y' - y = -y^2$, and $y(0) = \\dfrac{1}{${from}}$. How big is $y(2)$? Give two decimals.`,
        logistic,
        "",
        `$z = \\dfrac1y$ gives $z' + z = 1$, so $z = 1 + c\\,e^{-x}$ with $c = ${from - 1}$. At $x = 2$: $z \\approx ${num(1 / logistic, 3)}$, and $y \\approx ${num(logistic)}$.`,
      ),
      order(
        rand,
        "Put the steps for a Bernoulli equation in order.",
        [
          "Divide by $y^n$",
          "Put $z = y^{1-n}$ and replace $y'$",
          "Find the integrating factor of the linear equation",
          "Integrate, with the constant $c$",
          "Write $y^{1-n}$ for $z$ again",
        ],
        "Only after the division does $y^{1-n}$ stand there by itself.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [n, m, k] = rand.of([
        [2, 1, 3],
        [3, 1, 4],
        [2, 3, 5],
        [3, 2, 5],
      ]);
      // (x^n y)' = q x^(n + m), and q / (n + m + 1) is whole.
      const q = k * (n + m + 1);
      const start = k + rand.of([1, 2]);
      return {
        ask: `What is an integrating factor? Solve $x\\dfrac{dy}{dx} + ${n}y = ${q}x^${m + 1}$ with $y(1) = ${start}$.`,
        guide: [
          [
            1,
            "A function that the equation is multiplied by, so that it becomes exact. For $y' + Py = Q$ it is $e^{\\int P\\,dx}$",
          ],
          [
            1,
            `Divide by $x$: $y' + \\dfrac{${n}}{x}y = ${q}x${m === 1 ? "" : `^${m}`}$`,
          ],
          [1, `$\\mu = e^{${n}\\ln x} = x^${n}$`],
          [1, `$x^${n}y = \\int ${q}x^${n + m}\\,dx = ${k}x^${n + m + 1} + c$`],
          [
            1,
            `$y(1) = ${start}$ gives $c = ${start - k}$, so $y = ${k}x^${m + 1} + \\dfrac{${start - k}}{x^${n}}$`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([1, 2, 3]);
      return {
        ask: `Name the type of $\\dfrac{dy}{dx} + \\dfrac yx = ${times(k)}x^2y^3$, and solve it with $y(1) = 1$.`,
        guide: [
          [1, "It is a Bernoulli equation with $n = 3$"],
          [1, `Divide by $y^3$ and put $z = y^{-2}$, so $z' = -2y^{-3}y'$`],
          [1, `$z' - \\dfrac2x z = -${2 * k}x^2$`],
          [
            1,
            `$\\mu = e^{-2\\ln x} = x^{-2}$, so $\\dfrac{z}{x^2} = -${2 * k}x + c$`,
          ],
          [
            1,
            `$y(1) = 1$ gives $c = ${1 + 2 * k}$, so $\\dfrac{1}{y^2} = ${sum([1 + 2 * k, "x^2"], [-2 * k, "x^3"])}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "77077b45-fc11-42f4-b047-9c4db4d7bab3",
      "7d2a31d8-3573-4a28-a83e-4e241d208878",
    ],
    final: [
      "f67c043a-0017-46e7-8a08-fc7b4b2c8cb7",
      "1d3e022d-f094-431a-8294-16b1b5bebf70",
      "10a454e5-fa3f-417a-aced-3513ecccee8c",
      "65ff5fcc-3029-4076-b11d-cbe689bfde1c",
      "839626a6-69d4-4a2f-ac9d-bfe5e72819fe",
      "a866b1b4-e0ef-4ae0-a098-99ad4f84c39f",
    ],
  },
};
export default lesson;
