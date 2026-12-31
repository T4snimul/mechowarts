import { dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  num,
  partial,
  ratio,
  sum,
  times,
  type Frame,
} from "./parts-math1227-c";

const near: Frame = { at: [80, 50, 520, 310], x: [0, 3], y: [-1.1, 1.25] };
const far: Frame = { at: [80, 50, 520, 310], x: [0, 16], y: [-1.15, 1.25] };

const lesson: Lesson = {
  id: "ode-series",
  course: "Math 1227",
  title: "Solutions as series: Taylor and Frobenius",
  topics: [
    "Second order equations with variable coefficient",
    "Taylor and Frobenius methods",
  ],
  asked:
    "Both topics are in the syllabus, but no paper in our question bank asks for them. So this lesson is as deep as a question of 4 or 5 marks: a few terms of a series.",
  recap: "write",
  stages: {
    near: {
      label:
        "The solution of the example, and three polynomials that try to follow it. All start at one. The more terms a polynomial has, the longer it stays on the curve.",
      draw: [
        graph({
          ...near,
          xName: "x",
          yName: "y",
          yMarks: [1],
          curves: [
            { f: partial(2), part: "two", tone: "soft" },
            { f: partial(3), part: "three", tone: "soft" },
            { f: partial(5), part: "five", tone: "soft" },
            { f: partial(40), part: "true", tone: "action" },
          ],
        }),
        dot(...placeIn(near)(0, 1), { part: "true", tone: "action" }),
        text(292, 336, "2 terms", { part: "two", at: "end" }),
        text(286, 84, "3 terms", { part: "three", at: "end" }),
        text(500, 84, "5 terms", { part: "five", at: "start" }),
        text(465, 182, "solution", {
          part: "true",
          tone: "action",
          at: "start",
        }),
      ],
    },
    points: {
      head: ["Point 0 is", "Test", "Method"],
      rows: [
        ["ordinary", "$P$, $Q$ finite", "Power series"],
        ["regular singular", "$xP$, $x^2Q$ finite", "Frobenius"],
        ["irregular", "one of these not", "neither"],
      ],
    },
    taylor: {
      steps: [
        "Given: ${y(0) = 1}$ and ${y'(0) = 0}$",
        "${y'' = -xy' - 2y}$, so ${y''(0) = -2}$",
        "${y''' = -xy'' - 3y'}$, so ${y'''(0) = 0}$",
        "${y'''' = -xy''' - 4y''}$, so ${y''''(0) = 8}$",
        "${y = 1 - \\dfrac{2x^2}{2!} + \\dfrac{8x^4}{4!} - \\ldots}$",
      ],
    },
    series: {
      steps: [
        "Put in ${y = \\sum a_nx^n}$",
        "All with $x^n$: ${(n+2)\\left[(n+1)a_{n+2} + a_n\\right] = 0}$",
        "${a_{n+2} = -\\dfrac{a_n}{n + 1}}$",
        "${a_2 = -a_0}$, ${a_4 = \\dfrac{a_0}{3}}$ and ${a_3 = -\\dfrac{a_1}{2}}$",
        "${y = a_0\\left(1 - x^2 + \\dfrac{x^4}{3} - \\ldots\\right)}$ ${+\\,a_1\\left(x - \\dfrac{x^3}{2} + \\ldots\\right)}$",
      ],
    },
    frobenius: {
      steps: [
        "Try ${y = x^r(a_0 + a_1x + a_2x^2 + \\ldots)}$",
        "Lowest power: ${r(2r - 1)\\,a_0 = 0}$",
        "So ${r = 0}$ or ${r = \\dfrac12}$",
        "The rest: ${a_n = -\\dfrac{a_{n-1}}{(n + r)(2n + 2r - 1)}}$",
      ],
    },
    far: {
      label:
        "The two Frobenius solutions. One starts at one and goes down. The other begins like a root of x, straight up from zero. Both swing with growing length.",
      draw: [
        graph({
          ...far,
          xName: "x",
          yName: "y",
          curves: [
            { f: (x) => Math.cos(Math.sqrt(2 * x)), part: "zero" },
            {
              f: (x) => Math.sin(Math.sqrt(2 * x)) / Math.SQRT2,
              part: "half",
              tone: "action",
            },
          ],
        }),
        text(220, 110, "r = ½", { part: "half", tone: "action", at: "start" }),
        text(395, 125, "r = 0", { part: "zero", at: "start" }),
      ],
    },
    write: {
      steps: [
        "Test the point: ordinary or regular singular",
        "Ordinary: ${y = \\sum a_nx^n}$. Singular: ${y = \\sum a_nx^{n+r}}$",
        "Bring all terms to the same power of $x$",
        "Set each factor to zero. The lowest power gives $r$",
        "Write the recurrence, and a few terms of each solution",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A polynomial that follows",
      lines: [
        {
          say: "Here x stands in front of y prime, and no substitution removes it. Most such equations have no simple solution.",
          text: "Here $x$ stands in front of $y'$, and no simple rule helps. Most such equations have no solution in known functions.",
          cue: "near:true",
          formula: "y'' + xy' + 2y = 0",
        },
        {
          say: "But near a point, a polynomial can follow the curve. Two terms are good for a short way only.",
          cue: "near:true,two",
        },
        {
          say: "Each new term keeps it on the curve a little longer. So we write the solution as an endless series.",
          cue: "near:true,three,five",
          formula: "y = a_0 + a_1x + a_2x^2 + \\ldots",
        },
      ],
    },
    {
      id: "points",
      title: "Which method",
      lines: [
        {
          say: "First divide, so that y double prime stands alone. Then look at P and Q at the point zero.",
          text: "First divide, so that $y''$ stands alone. Then look at $P$ and $Q$ at the point $x = 0$.",
          cue: "points:0",
          formula: "y'' + P(x)\\,y' + Q(x)\\,y = 0",
        },
        {
          say: "If both are finite there, the point is ordinary, and a power series works.",
          text: "If both are finite there, the point is **ordinary**, and a power series works.",
          cue: "points:1",
        },
        {
          say: "If one is infinite, multiply P by x once, and Q twice. If that repairs both, the point is regular singular.",
          text: "If one is infinite at $x = 0$, take $xP$ and $x^2Q$. If that repairs both, the point is **regular singular**.",
          cue: "points:2",
        },
      ],
      stop: {
        question: "What kind of point is $x = 0$ for $x^2y'' + 3xy' + y = 0$?",
        say: "Look at this equation. What kind of point is zero?",
        choices: [
          "Regular singular",
          "Ordinary",
          "Irregular",
          "That depends on the start values",
        ],
        answer: 0,
        because:
          "$P = \\dfrac3x$ and $Q = \\dfrac{1}{x^2}$ are infinite at 0. But $xP = 3$ and $x^2Q = 1$ are finite. So Frobenius works.",
      },
    },
    {
      id: "series",
      title: "At an ordinary point",
      lines: [
        {
          say: "The Taylor way: the start values give the first two terms. The equation gives the second derivative.",
          cue: "taylor:2",
          formula: "y'' + xy' + 2y = 0",
        },
        {
          say: "Differentiate the equation again and again. Each time you get one more value at zero.",
          cue: "taylor:5",
        },
        {
          say: "The other way finds all terms at once. Put the series in, and collect what stands with x to the n.",
          text: "The other way finds all terms at once. Put the series in, and collect what stands with $x^n$.",
          cue: "series:2",
        },
        {
          say: "This sum has to be zero for each n. So each term gives the one after the next. That is the recurrence.",
          text: "This sum has to be zero for each $n$. So $a_n$ gives $a_{n+2}$. That is the **recurrence**.",
          cue: "series:3",
        },
        {
          say: "The first two stay free. They are the two constants of the solution.",
          text: "$a_0$ and $a_1$ stay free. They are the two constants of the solution.",
          cue: "series:5",
        },
      ],
    },
    {
      id: "frobenius",
      title: "At a singular point",
      lines: [
        {
          say: "Here a power series may miss a solution. So Frobenius puts a power x to the r in front.",
          text: "Here a power series may miss a solution. So Frobenius puts a power $x^r$ in front.",
          cue: "frobenius:1",
          formula: "2xy'' + y' + y = 0",
        },
        {
          say: "The lowest power of x gives an equation for r alone. It is called the indicial equation.",
          text: "The lowest power of $x$ gives an equation for $r$ alone. It is called the **indicial equation**.",
          cue: "frobenius:3",
        },
        {
          say: "Each r has its own recurrence, and gives its own solution. One of them starts like a square root.",
          text: "Each $r$ has its own recurrence, and gives its own solution. One of them starts like $\\sqrt x$.",
          cue: "far:zero,half",
          formula:
            "\\begin{gathered}y_1 = 1 - x + \\tfrac{x^2}{6} - \\ldots\\\\y_2 = \\sqrt x\\left(1 - \\tfrac x3 + \\tfrac{x^2}{30} - \\ldots\\right)\\end{gathered}",
        },
        {
          say: "Be careful when the two values of r are equal, or a whole number apart. Then the second solution may need a logarithm.",
          text: "Be careful when the two values of $r$ are equal, or a whole number apart. Then the second solution may need $\\ln x$.",
          cue: "frobenius:3",
          formula: "",
        },
      ],
      stop: {
        question:
          "The lowest power gives $3r(r - 1) + 2r = 0$. Which values can $r$ have?",
        say: "The lowest power gives three r times r minus one, plus two r, equals zero. Which values can r have?",
        choices: [
          "$0$ and $\\dfrac13$",
          "$0$ and $1$",
          "$0$ and $-\\dfrac23$",
          "$0$ and $\\dfrac23$",
        ],
        answer: 0,
        because: "$3r^2 - 3r + 2r = r(3r - 1) = 0$.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Test the point, and say which series you use, and why.",
          cue: "write:2",
        },
        {
          say: "Bring everything to one power of x, and set its factor to zero.",
          text: "Bring everything to one power of $x$, and set its factor to zero.",
          cue: "write:4",
        },
        {
          say: "Write the recurrence and the first terms. Three or four terms are enough.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([4, 6, 10]);
    const w = rand.of([2, 3, 5]);
    const a = rand.of([1, 2, 3]);
    const [p, q, c, r1, r2] = rand.of([
      [2, 3, -1, 0.5, -1],
      [4, 0, -3, 1.5, -0.5],
      [2, -5, 6, 2, 1.5],
      [2, 1, -3, 1.5, -1],
    ]);
    return [
      sort(
        rand,
        "What kind of point is $x = 0$ for each equation?",
        {
          Ordinary: ["$y'' + xy' + y = 0$", "$(1 + x)\\,y'' + y = 0$"],
          "Regular singular": [
            "$xy'' + y' + y = 0$",
            "$x^2y'' + xy' + (x^2 - 4)\\,y = 0$",
          ],
          Irregular: ["$x^3y'' + y = 0$"],
        },
        "Divide by the factor of $y''$. For the last kind $x^2Q = \\dfrac1x$ is still infinite at 0.",
      ),
      choice(
        rand,
        `Put $y = \\sum a_nx^n$ into $y'' + ${w}y = 0$. What is $a_{n+2}$?`,
        [
          `$-\\dfrac{${w}\\,a_n}{(n+1)(n+2)}$`,
          `$-\\dfrac{${w}\\,a_n}{n(n-1)}$`,
          `$\\dfrac{${w}\\,a_n}{(n+1)(n+2)}$`,
          `$-\\dfrac{${w}\\,a_n}{n+2}$`,
        ],
        `$y''$ has $(n+2)(n+1)a_{n+2}$ with $x^n$, and $${w}y$ has $${w}a_n$. Their sum is zero.`,
      ),
      number(
        `$y'' + xy' + ${k}y = 0$, $y(0) = 1$ and $y'(0) = 0$. How big is $a_4$, the factor of $x^4$ in the series?`,
        (k * (k + 2)) / 24,
        "",
        `$(n+2)(n+1)a_{n+2} = -(n + ${k})a_n$. So $a_2 = -\\dfrac{${k}}{2} = -${k / 2}$, and $a_4 = -\\dfrac{${k + 2}}{12}a_2 = ${num((k * (k + 2)) / 24, 3)}$.`,
      ),
      number(
        `$y' = x + y^2$ and $y(0) = ${a}$. How big is $y''(0)$, which you need for the Taylor series?`,
        1 + 2 * a ** 3,
        "",
        `$y'(0) = ${a * a}$. Differentiate the equation: $y'' = 1 + 2yy'$. At 0: $1 + 2\\cdot ${a}\\cdot ${a * a} = ${1 + 2 * a ** 3}$.`,
      ),
      number(
        `You put $y = \\sum a_nx^{n+r}$ into $${sum([p, "x^2y''"], [q, "xy'"])} + (x ${c < 0 ? "-" : "+"} ${Math.abs(c)})\\,y = 0$. What is the bigger value of $r$?`,
        Math.max(r1, r2),
        "",
        `The lowest power gives $${p}r(r-1) ${q ? `${q < 0 ? "-" : "+"} ${times(Math.abs(q))}r ` : ""}${c < 0 ? "-" : "+"} ${Math.abs(c)} = 0$. The $x$ in the bracket makes a higher power, so it does not count here. The roots are $${num(r1)}$ and $${num(r2)}$.`,
      ),
      order(
        rand,
        "Put the steps of the Frobenius method in order.",
        [
          "Show that $x = 0$ is a regular singular point",
          "Put $y = \\sum a_nx^{n+r}$ into the equation",
          "Find $r$ from the lowest power",
          "Write the recurrence for each $r$",
          "Write the first terms of both solutions",
        ],
        "The recurrence holds $r$, so $r$ has to be known before you can find numbers.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([1, 3, 4]);
      const a2 = ratio(k, 2);
      const a4 = ratio(k * (k + 2), 24);
      const a3 = ratio(k + 1, 6);
      const a5 = ratio((k + 1) * (k + 3), 120);
      const put = (size: string) => (size === "1" ? "" : size);
      return {
        ask: `Find the power series solution of $y'' + xy' + ${times(k)}y = 0$ about $x = 0$, up to $x^5$.`,
        guide: [
          [
            1,
            "$P = x$ and $Q$ is constant, so $x = 0$ is an ordinary point. Put $y = \\sum a_nx^n$",
          ],
          [1, `Collect $x^n$: $(n+2)(n+1)a_{n+2} + (n + ${k})a_n = 0$`],
          [1, `$a_2 = -${put(a2)}a_0$ and $a_4 = ${put(a4)}a_0$`],
          [1, `$a_3 = -${put(a3)}a_1$ and $a_5 = ${put(a5)}a_1$`],
          [
            1,
            `$y = a_0\\left(1 - ${put(a2)}x^2 + ${put(a4)}x^4 - \\ldots\\right) + a_1\\left(x - ${put(a3)}x^3 + ${put(a5)}x^5 - \\ldots\\right)$`,
          ],
        ],
      };
    },
    (rand) => {
      const [p, q] = rand.of([
        [3, 1],
        [3, 2],
        [4, 1],
      ]);
      const s = ratio(p - q, p);
      const one = (top: number, below: number, name: string) =>
        below === top ? name : `\\dfrac{${name}}{${below / top}}`;
      return {
        ask: `Use the method of Frobenius to find two solutions of $${p}xy'' + ${times(q)}y' + y = 0$ for $x > 0$. Give three terms of each.`,
        guide: [
          [
            1,
            `$xP = \\dfrac{${q}}{${p}}$ and $x^2Q = \\dfrac{x}{${p}}$ are finite, so $x = 0$ is a regular singular point. Put $y = \\sum a_nx^{n+r}$`,
          ],
          [
            1,
            `Lowest power: $${p}r(r-1) + ${times(q)}r = 0$, so $r = 0$ or $r = ${s}$`,
          ],
          [1, `$a_n = -\\dfrac{a_{n-1}}{(n+r)(${p}(n+r-1) + ${q})}$`],
          [
            1,
            `$r = 0$: $y_1 = 1 - ${one(1, q, "x")} + \\dfrac{x^2}{${2 * q * (p + q)}} - \\ldots$`,
          ],
          [
            1,
            `$r = ${s}$: $y_2 = x^{${p - q}/${p}}\\left(1 - \\dfrac{x}{${2 * p - q}} + \\dfrac{x^2}{${2 * (2 * p - q) * (3 * p - q)}} - \\ldots\\right)$`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
