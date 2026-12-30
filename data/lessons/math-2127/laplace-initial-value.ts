import { dot, graph, line, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { fraction, tidy, type Frame } from "./parts-fourier";
import { besselJ0, damped, detour, times } from "./parts-laplace";

const answer: Frame = { at: [80, 50, 530, 290], x: [0, 3], y: [-0.08, 0.26] };
const solution = (t: number) =>
  (Math.exp(-2 * t) * (Math.sin(3 * t) + Math.sin(2 * t))) / 5;
const motion: Frame = { at: [70, 50, 540, 290], x: [0, 8], y: [-0.6, 1.15] };

const lesson: Lesson = {
  id: "laplace-initial-value",
  course: "Math 2127",
  title: "Differential equations by Laplace",
  topics: ["Solution of boundary value problems"],
  asked:
    "Eight of the nine finals, for 4 to 6 marks. Four of them had a damped sine on the right side, and three an equation with t in front of the derivatives.",
  recap: "write",
  stages: {
    way: {
      label:
        "Four boxes. From the equation in t there is a hard way to its solution. The other way goes down with L to algebra in s, across to y of s, and up again with the inverse transform.",
      draw: detour("equation in t", "Y(t)"),
    },
    rules: {
      head: ["In $t$", "In $s$"],
      rows: [
        ["$Y'$", "$sy - Y(0)$"],
        ["$Y''$", "$s^2y - s\\,Y(0) - Y'(0)$"],
        ["$5\\,u(t)$, a step", "$5/s$"],
        ["$t\\,Y$", "$-\\dfrac{dy}{ds}$"],
        ["$t\\,Y''$", "$-\\dfrac{d}{ds}L\\{Y''\\}$"],
      ],
    },
    solve: {
      steps: [
        "${s^2y - 1 + 4sy + 13y}$ ${= \\dfrac{2}{(s+2)^2+4}}$",
        "${y = \\dfrac{1}{p+9}\\left[1 + \\dfrac{2}{p+4}\\right]}$, ${\\;p = (s+2)^2}$",
        "${\\dfrac{p+6}{(p+9)(p+4)} = \\dfrac{3/5}{p+9} + \\dfrac{2/5}{p+4}}$",
        "$Y(t) = \\frac15e^{-2t}(\\sin 3t + \\sin 2t)$",
      ],
    },
    answer: {
      label:
        "The solution. It starts at zero with a slope, rises to a peak, swings a little below zero, and dies out.",
      draw: [
        graph({
          ...answer,
          xName: "t",
          curves: [{ f: solution, part: "curve", tone: "action" }],
        }),
        graph({
          ...answer,
          curves: [{ f: (t) => t, to: 0.24, part: "start", dashed: true }],
        }).slice(-1),
        dot(...placeIn(answer)(0, 0), { part: "start" }),
        text(140, 60, "slope 1", { part: "start", at: "start" }),
        text(330, 180, "Y(t)", { part: "curve", tone: "action" }),
      ],
    },
    motion: {
      label:
        "Three ways back to zero. With little damping the body swings with smaller and smaller waves. With critical damping it goes back fast and does not swing. With strong damping it creeps back slowly.",
      draw: [
        graph({
          ...motion,
          xName: "t",
          curves: [
            { f: damped(0.8, 4), part: "swing", tone: "action" },
            { f: damped(4, 4), part: "critical" },
            { f: damped(10, 4), part: "slow", dashed: true },
          ],
        }),
        text(178, 362, "swings", { part: "swing", tone: "action" }),
        text(255, 70, "strong damping", { part: "slow", at: "start" }),
        line(209, 230, 322, 326, { part: "critical", tone: "soft" }),
        text(332, 336, "critical", { part: "critical", at: "start" }),
      ],
    },
    cases: {
      head: ["Damping", "Roots", "Motion"],
      rows: [
        ["${\\beta^2 < 4mK}$", "a pair", "swings, and dies out"],
        ["${\\beta^2 = 4mK}$", "one, twice", "critical: no swing any more"],
        ["${\\beta^2 > 4mK}$", "two real ones", "creeps back slowly"],
      ],
    },
    bessel: {
      steps: [
        "${-\\tfrac{d}{ds}\\big[s^2y - 2s\\big] + (sy - 2)}$ ${- 9\\,dy/ds = 0}$",
        "${(s^2+9)\\dfrac{dy}{ds} + s\\,y = 0}$",
        "${\\dfrac{dy}{y} = \\dfrac{-s\\,ds}{s^2+9}}$, so ${y = \\dfrac{c}{\\sqrt{s^2+9}}}$",
        "$Y = c\\,J_0(3t)$, and ${Y(0) = 2}$ gives ${c = 2}$",
      ],
    },
    waves: {
      label:
        "The Bessel function. It starts at two with a flat top, and swings around zero with slowly falling waves.",
      draw: [
        graph({
          at: [70, 50, 540, 290],
          x: [0, 6],
          y: [-1.1, 2.3],
          xName: "t",
          yMarks: [2],
          curves: [
            {
              f: (t) => 2 * besselJ0(3 * t),
              part: "curve",
              tone: "action",
            },
          ],
        }),
        text(220, 100, "2 J_0(3t)", {
          part: "curve",
          tone: "action",
          at: "start",
        }),
      ],
    },
    write: {
      steps: [
        "Transform **every** term, with the starting values",
        "Collect $y$, and solve for it",
        "Split into parts, complete the square",
        "Go back to $Y(t)$",
        "Check $Y(0)$ and $Y'(0)$",
      ],
    },
  },
  scenes: [
    {
      id: "way",
      title: "The way round",
      lines: [
        {
          say: "A differential equation is hard work in time. So take the way round through s.",
          text: "A differential equation is hard work in time. So take the way round through $s$.",
          cue: "way:start,hard,answer",
        },
        {
          say: "Down there a derivative is only a factor s. What is left is algebra.",
          text: "Down there a derivative is only a factor $s$. What is left is algebra.",
          cue: "way:start,down,below",
        },
        {
          say: "Then come back with an inverse transform. The starting values are in it already, so no constants are left over.",
          cue: "way:below,up,answer",
        },
        {
          say: "These are the rules you need. We write little y for the transform of capital Y.",
          text: "These are the rules you need. We write $y(s)$ for the transform of $Y(t)$.",
          cue: "rules",
        },
      ],
      stop: {
        question: "$Y' + 3Y = 0$ and $Y(0) = 4$. What is $y(s)$?",
        say: "Y prime plus three Y is zero, and Y starts at four. What is its transform?",
        choices: [
          "$\\dfrac{-4}{s+3}$",
          "$\\dfrac{4}{s-3}$",
          "$\\dfrac{4}{s(s+3)}$",
          "$\\dfrac{4}{s+3}$",
        ],
        answer: 3,
        because:
          "$sy - 4 + 3y = 0$, so $y(s+3) = 4$. Back in time that is $4e^{-3t}$, which starts at 4.",
      },
    },
    {
      id: "solve",
      title: "One that exams like",
      lines: [
        {
          say: "Here is an equation of the kind that came four times. Y starts at zero, with the slope one.",
          text: "Here is an equation of the kind that came four times, with ${Y(0) = 0}$ and ${Y'(0) = 1}$.",
          cue: "solve:0",
          formula: "Y'' + 4Y' + 13Y = e^{-2t}\\sin 2t",
        },
        {
          say: "Transform every term. The right side needs the first shift.",
          cue: "solve:1",
        },
        {
          say: "Solve for y. The same square stands in both brackets. Call it p, and the rest gets easy.",
          text: "Solve for $y$. The same square stands in both brackets. Call it $p$, and the rest gets easy.",
          cue: "solve:2",
        },
        {
          say: "Now split it into parts, as if p were the letter. Both parts are sines with a shift.",
          text: "Now split it into parts, as if $p$ were the letter. Both parts are sines with a shift.",
          cue: "solve:4",
        },
        {
          say: "Check it at the start. The value is zero. The slope is three fifths and two fifths, so one.",
          text: "Check it at the start. The value is 0. The slope is $\\frac35 + \\frac25 = 1$.",
          cue: "answer:curve,start",
          formula: "Y = \\tfrac15e^{-2t}(\\sin 3t + \\sin 2t)",
        },
      ],
    },
    {
      id: "motion",
      title: "A spring with damping",
      lines: [
        {
          say: "A mass on a spring with a damper gives the same kind of equation.",
          cue: "motion:swing",
          formula: "mX'' + \\beta X' + KX = 0",
        },
        {
          say: "The bottom of its transform is this square. Everything depends on whether it has real roots.",
          cue: "cases:0",
          formula: "ms^2 + \\beta s + K",
        },
        {
          say: "With little damping you get a pair of roots, and the mass swings.",
          cue: "motion:swing",
          formula: "\\beta^2 < 4mK",
        },
        {
          say: "With two real roots it creeps back. Just between them lies critical damping: no swing any more.",
          cue: "motion:slow,critical",
          formula: "\\beta^2 > 4mK \\qquad \\beta^2 = 4mK",
        },
      ],
      stop: {
        question: "$X'' + 6X' + 9X = 0$. How does it move back to zero?",
        say: "X double prime, plus six X prime, plus nine X is zero. How does it move back to zero?",
        choices: [
          "It swings, with smaller and smaller waves",
          "It does not swing: critical damping",
          "It swings forever",
          "It creeps: two different real roots",
        ],
        answer: 1,
        because:
          "$\\beta^2 = 36$ and $4mK = 36$. The bottom is $(s+3)^2$, a double root. So $X = e^{-3t}(A + Bt)$.",
      },
    },
    {
      id: "bessel",
      title: "With t in front",
      lines: [
        {
          say: "In three finals a t stood in front. Then no simple method works, but Laplace does. Say Y starts at two, with no slope.",
          text: "In three finals a $t$ stood in front. Then no simple method works, but Laplace does. Say $Y(0) = 2$, $Y'(0) = 0$.",
          cue: "bessel:0",
          formula: "tY'' + Y' + 9tY = 0",
        },
        {
          say: "Each t is minus a derivative by s.",
          text: "Each $t$ is minus a derivative by $s$.",
          cue: "bessel:1",
        },
        {
          say: "Almost everything cancels. An equation of first order is left, and you can separate it.",
          cue: "bessel:3",
        },
        {
          say: "One over this root is the transform of the Bessel function. The starting value gives the constant.",
          cue: "bessel:4",
          formula: "L\\{J_0(at)\\} = \\dfrac{1}{\\sqrt{s^2+a^2}}",
        },
        {
          say: "It looks like a cosine that slowly dies out.",
          cue: "waves:curve",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Transform every term, and put the starting values in at once.",
          cue: "write:1",
        },
        {
          say: "Solve for y, split it into parts, and go back.",
          text: "Solve for $y$, split it into parts, and go back.",
          cue: "write:4",
        },
        {
          say: "Then check the starting values. It takes ten seconds, and it finds most mistakes.",
          cue: "write:5",
        },
        {
          say: "For a motion, name all three cases.",
          cue: "cases",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a, b] = rand.of([
      [1, 2],
      [1, 3],
      [2, 3],
    ]);
    const c = rand.of([4, 6]);
    const p = rand.of([2, 3]);
    const q = rand.of([1, 4, 5]);
    const w = rand.of([5, 7]);
    const [m, k] = rand.of([
      [1, 9],
      [2, 8],
      [4, 25],
    ]);
    const [up, low] = rand.of([
      [12, 4],
      [10, 5],
      [6, 8],
    ]);
    const value = (c * (Math.exp(-a) - Math.exp(-b))) / (b - a);
    return [
      number(
        `$Y'' + ${a + b}Y' + ${a * b}Y = 0$, $Y(0) = 0$ and $Y'(0) = ${c}$. How big is $Y(1)$?`,
        value,
        "",
        `$y = \\dfrac{${c}}{(s + ${a})(s + ${b})}$, so $Y = ${times(c / (b - a))}(e^{-${times(a)}t} - e^{-${b}t})$. At $t = 1$ that is ${tidy(value, 3)}.`,
      ),
      choice(
        rand,
        `$Y'' + ${w}Y = 0$, $Y(0) = ${p}$ and $Y'(0) = ${q}$. What is $y(s)$?`,
        [
          `$\\dfrac{${p}s + ${q}}{s^2 + ${w}}$`,
          `$\\dfrac{${p}s - ${q}}{s^2 + ${w}}$`,
          `$\\dfrac{${times(q)}s + ${p}}{s^2 + ${w}}$`,
          `$\\dfrac{${p + q}}{s^2 + ${w}}$`,
        ],
        `$s^2y - ${p}s - ${q} + ${w}y = 0$. On the other side both signs turn. The $s$ goes with $Y(0)$.`,
      ),
      number(
        `A mass of ${m} kg hangs on a spring with $K = ${k}$ N/m. Which $\\beta$ gives critical damping?`,
        2 * Math.sqrt(m * k),
        "N s/m",
        `$\\beta^2 = 4mK = 4 \\cdot ${m} \\cdot ${k} = ${4 * m * k}$, so $\\beta = ${2 * Math.sqrt(m * k)}$.`,
      ),
      number(
        `$I'' + ${low + 1}I' + ${low}I = ${up}\\,u(t)$, and everything starts at 0. Which value does $I$ reach after a long time?`,
        up / low,
        "",
        `$I(s) = \\dfrac{${up}}{s(s + 1)(s + ${low})}$. The pole at 0 gives $\\dfrac{${up}}{1 \\cdot ${low}} = ${tidy(up / low)}$. Both other parts die out.`,
      ),
      sort(
        rand,
        "How does it move after you let it go?",
        {
          "Swings, and dies out": ["$X'' + X' + 4X = 0$"],
          "Swings forever": ["$X'' + 9X = 0$"],
          "Does not swing": ["$X'' + 5X' + 4X = 0$", "$X'' + 4X' + 4X = 0$"],
        },
        "Compare $\\beta^2$ with $4mK$: $1 < 16$, $0 < 36$, $25 > 16$ and $16 = 16$. Without damping nothing takes the energy out.",
      ),
      choice(
        rand,
        "What is $L\\{t\\,Y''\\}$?",
        [
          "$-s^2y' - 2sy + Y(0)$",
          "$-s^2y' + Y(0)$",
          "$s^2y' + 2sy - Y(0)$",
          "$-s^2y' - 2sy$",
        ],
        "$-\\dfrac{d}{ds}\\big[s^2y - s\\,Y(0) - Y'(0)\\big]$. $s^2y$ is a product, so it gives two terms. $Y'(0)$ is a constant and goes away.",
      ),
      order(
        rand,
        "Solve a differential equation with Laplace. What comes first?",
        [
          "Transform both sides",
          "Put in $Y(0)$ and $Y'(0)$",
          "Solve for $y(s)$",
          "Split into partial fractions",
          "Transform back to $Y(t)$",
        ],
        "The starting values come in before the algebra. So there are no constants to find at the end.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([1, 2, 3]);
      const [w, r] = rand.of([
        [3, 1],
        [4, 2],
      ]);
      const by = w * w - r * r;
      return {
        ask: `Solve with the Laplace transform: $Y'' + ${2 * a}Y' + ${a * a + w * w}Y = e^{-${times(a)}t}\\sin ${times(r)}t$, with $Y(0) = 0$ and $Y'(0) = 1$.`,
        guide: [
          [
            1,
            `$(s^2 + ${2 * a}s + ${a * a + w * w})\\,y - 1 = \\dfrac{${r}}{(s + ${a})^2 + ${r * r}}$`,
          ],
          [
            1,
            `With $p = (s + ${a})^2$: $y = \\dfrac{p + ${r * r + r}}{(p + ${w * w})(p + ${r * r})}$`,
          ],
          [
            2,
            `$y = ${fraction(by - r, by)}\\cdot\\dfrac{1}{p + ${w * w}} + ${fraction(r, by)}\\cdot\\dfrac{1}{p + ${r * r}}$`,
          ],
          [
            1,
            `$Y(t) = e^{-${times(a)}t}\\left(${fraction(by - r, by * w)}\\sin ${w}t + ${fraction(1, by)}\\sin ${times(r)}t\\right)$. Check: $Y'(0) = ${fraction(by - r, by)} + ${fraction(r, by)} = 1$`,
          ],
        ],
      };
    },
    () => ({
      ask: "A body of mass $m$ is fixed to a spring with the constant $K$, and a damper pulls against its motion with $\\beta\\,dX/dt$. It is pulled to $X_0$ and let go from rest. Find $X(t)$ with the Laplace transform, and discuss all cases.",
      guide: [
        [
          1,
          "$mX'' + \\beta X' + KX = 0$. With $2\\alpha = \\beta/m$ and $\\omega^2 = K/m$: $X'' + 2\\alpha X' + \\omega^2X = 0$",
        ],
        [
          1,
          "$x(s) = X_0\\,\\dfrac{(s + \\alpha) + \\alpha}{(s + \\alpha)^2 + \\omega^2 - \\alpha^2}$",
        ],
        [
          2,
          "$\\alpha < \\omega$, with $q = \\sqrt{\\omega^2 - \\alpha^2}$: $X = X_0e^{-\\alpha t}\\left(\\cos qt + \\dfrac\\alpha q\\sin qt\\right)$. It swings, and dies out",
        ],
        [
          1,
          "$\\alpha = \\omega$: $X = X_0e^{-\\alpha t}(1 + \\alpha t)$. Critical damping, no swing",
        ],
        [
          1,
          "$\\alpha > \\omega$, with $r = \\sqrt{\\alpha^2 - \\omega^2}$: $\\cosh rt$ and $\\sinh rt$ in place of $\\cos$ and $\\sin$. It creeps back",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "18f82e2d-4fdf-476b-acf3-acb871e10e27",
      "949a14a3-f321-45ff-be9a-696b7d017330",
      "f13c8bd7-7ac3-4e30-8f05-32df7d4d9045",
      "a890ca78-f690-425b-ab7f-8fa39d085bc3",
      "40443311-a70b-4551-9f15-dbf352971857",
      "73c0bd55-4000-435b-be0d-aad4321eccfa",
    ],
  },
};
export default lesson;
