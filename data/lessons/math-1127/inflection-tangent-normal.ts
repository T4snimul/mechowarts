import { graph, line, placeIn, text } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, join, mark, tidy } from "./parts-math-a";
import { corner, through } from "./parts-math1127-b";

// One step is as long up as it is to the right, or a right angle looks wrong.
const plain: Frame = { at: [60, 60, 546, 252], x: [-5, 8], y: [0, 6] };
const at = placeIn(plain);
const root = (x: number) => 2 * Math.sqrt(Math.max(0, x));
const [Tx, Ty] = at(-4, 0);
const [Mx] = at(4, 0);
const [Gx] = at(6, 0);
const P = at(4, 4);

const cross: Frame = { at: [170, 20, 340, 340], x: [0, 1.7], y: [0, 1.7] };
const wave: Frame = { at: [60, 40, 560, 300], x: [0, 4.4], y: [0, 7] };
const cubic = (x: number) => x ** 3 - 6 * x * x + 9 * x + 1;
const far: Frame = { at: [60, 25, 560, 360], x: [-3.2, 5.4], y: [-5, 9] };
const bent = (x: number) => (x * x) / (x - 1);

const lesson: Lesson = {
  id: "inflection-tangent-normal",
  course: "Math 1127",
  title: "Tangent, normal, inflection and asymptotes",
  topics: ["Points of inflection", "Tangent", "Normal and Asymptotes"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: a tangent and a normal at a point, the angle between two curves, points of inflection or all asymptotes, for 3 to 6 marks each.",
  recap: "write",
  stages: {
    lengths: {
      label:
        "The curve y squared equals four x, with its tangent and its normal at the point P four, four. The tangent meets the x axis at T, the normal at G. M is the foot straight below P.",
      draw: [
        graph({ ...plain, curves: [{ f: root, from: 0, part: "curve" }] }),
        join(
          plain,
          [
            [-4, 0],
            [7.6, 5.8],
          ],
          { part: "tangent", tone: "action" },
        ),
        join(
          plain,
          [
            [3, 6],
            [6, 0],
          ],
          { part: "normal" },
        ),
        corner(P, at(6, 5), at(6, 0), { part: "normal" }),
        join(
          plain,
          [
            [4, 0],
            [4, 4],
          ],
          { part: "foot", dashed: true },
        ),
        mark(plain, 4, 4, { part: "curve tangent normal foot" }),
        text(P[0] - 28, P[1] + 46, "P", {
          part: "curve tangent normal foot",
        }),
        text(Tx, Ty + 28, "T", { part: "tangent foot" }),
        text(Mx, Ty + 28, "M", { part: "foot" }),
        text(Gx, Ty + 28, "G", { part: "normal foot" }),
        line(Tx, Ty + 52, Mx - 6, Ty + 52, { part: "sub", tone: "action" }),
        line(Mx + 6, Ty + 52, Gx, Ty + 52, { part: "sub", tone: "action" }),
        text((Tx + Mx) / 2, Ty + 78, "subtangent", {
          part: "sub",
          tone: "action",
        }),
        text((Mx + Gx) / 2 + 12, Ty + 78, "subnormal", {
          part: "sub",
          tone: "action",
        }),
      ],
    },
    method: {
      steps: [
        "Slope of the curve at $P$: ${m = y'(x_1)}$",
        "Tangent: ${y - y_1 = m(x - x_1)}$",
        "Normal: ${y - y_1 = -\\dfrac{1}{m}(x - x_1)}$",
        "Here ${2yy' = 4}$, so ${m = \\dfrac{2}{y} = \\dfrac12}$ at $(4,4)$",
        "Tangent ${y = \\dfrac{x}{2} + 2}$, normal ${y = -2x + 12}$",
      ],
    },
    sizes: {
      head: ["Length", "Formula", "Here"],
      rows: [
        ["Subtangent", "$\\dfrac{y}{m}$", "$8$"],
        ["Subnormal", "$y\\,m$", "$2$"],
        ["Tangent $PT$", "$\\dfrac{y}{m}\\sqrt{1+m^2}$", "$8.94$"],
        ["Normal $PG$", "$y\\sqrt{1+m^2}$", "$4.47$"],
      ],
    },
    cross: {
      label:
        "The curves y equals x squared and y squared equals x meet at one, one. Their tangents there have the slopes two and one half.",
      draw: [
        graph({
          ...cross,
          curves: [
            { f: (x) => x * x, part: "curves" },
            { f: Math.sqrt, part: "curves" },
          ],
        }),
        through(cross, 1, 1, 2, 130, { part: "lines", tone: "action" }),
        through(cross, 1, 1, 0.5, 130, { part: "lines", tone: "action" }),
        mark(cross, 1, 1, { part: "lines curves" }),
        text(466, 40, "m_1 = 2", {
          part: "lines",
          tone: "action",
          at: "start",
        }),
        text(530, 118, "m_2 = ½", {
          part: "lines",
          tone: "action",
          at: "start",
        }),
      ],
    },
    bend: {
      label:
        "A curve that first bends down, over its top, and then bends up, through its valley. In between, at x equals two, it changes over, and its tangent cuts through it.",
      draw: [
        graph({
          ...wave,
          xMarks: [2],
          curves: [
            { f: cubic, part: "down", to: 2 },
            { f: cubic, part: "up", from: 2, to: 4.15 },
          ],
        }),
        through(wave, 2, 3, -3, 130, { part: "change", tone: "action" }),
        mark(wave, 2, 3, { part: "change", tone: "action" }),
        text(placeIn(wave)(1, 5)[0], 88, "bends down", { part: "down" }),
        text(530, 280, "bends up", { part: "up", at: "start" }),
      ],
    },
    far: {
      label:
        "The curve x squared over x minus one, in two branches. An upright dashed line at x equals one and a slanted dashed line x plus one are its asymptotes.",
      draw: [
        graph({
          ...far,
          curves: [
            { f: bent, to: 0.95, part: "curve" },
            { f: bent, from: 1.05, part: "curve" },
            {
              f: (x) => x + 1,
              part: "slant",
              tone: "action",
              dashed: true,
            },
          ],
        }),
        join(
          far,
          [
            [1, -5],
            [1, 9],
          ],
          { part: "upright", tone: "action", dashed: true },
        ),
        text(placeIn(far)(1, 0)[0] + 18, 350, "x = 1", {
          part: "upright",
          tone: "action",
          at: "start",
        }),
        text(620, 196, "y = x + 1", {
          part: "slant",
          tone: "action",
          at: "end",
        }),
      ],
    },
    slant: {
      steps: [
        "Upright: the denominator is zero at $x = 1$, the top is not",
        "Slanted ${y = mx + c}$: ${m = \\lim\\limits_{x\\to\\infty}\\dfrac{y}{x}}$",
        "${m = \\lim\\dfrac{x}{x-1} = 1}$",
        "${c = \\lim(y - mx) = \\lim\\dfrac{x}{x-1} = 1}$",
        "So ${y = x + 1}$",
      ],
    },
    write: {
      steps: [
        "Slopes: tangent $m$, normal $-1/m$",
        "Subtangent $\\dfrac{y}{m}$, subnormal $ym$",
        "Angle of two curves: $\\tan\\theta = \\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|$",
        "Inflection: $y'' = 0$ **and** a new sign",
        "Asymptotes: zeros of the denominator, then $m = \\lim\\dfrac{y}{x}$, $c = \\lim(y-mx)$",
      ],
    },
  },
  scenes: [
    {
      id: "tangent",
      title: "Tangent and normal",
      lines: [
        {
          say: "The tangent touches the curve at P and has the same slope there.",
          text: "The **tangent** touches the curve at $P$ and has the same slope there.",
          cue: "lengths:curve,tangent",
          formula: "y^2 = 4x",
        },
        {
          say: "The normal goes through the same point, at a right angle to the tangent.",
          text: "The **normal** goes through the same point, at a right angle to the tangent.",
          cue: "lengths:curve,tangent,normal",
        },
        {
          say: "So find the slope m first. The normal has minus one over m.",
          text: "So find the slope $m$ first. The normal has $-1/m$.",
          cue: "method:3",
          formula: "",
        },
        {
          say: "Here m is one half. That gives both equations.",
          text: "Here $m = \\frac12$. That gives both equations.",
          cue: "method:5",
        },
        {
          say: "On the x axis, the piece under the tangent is the subtangent. The piece under the normal is the subnormal.",
          text: "On the $x$ axis, the piece under the tangent is the subtangent. The piece under the normal is the subnormal.",
          cue: "lengths:foot,sub",
        },
        {
          say: "All four lengths come from y and m, with two right triangles.",
          text: "All four lengths come from $y$ and $m$, with two right triangles.",
          cue: "sizes:4",
        },
      ],
      stop: {
        question:
          "A curve has the slope $4$ at $P$. What is the slope of its normal at $P$?",
        say: "A curve has the slope four at P. What is the slope of its normal at P?",
        choices: ["$-4$", "$\\dfrac14$", "$-\\dfrac14$", "$4$"],
        answer: 2,
        because:
          "The two slopes multiply to $-1$, because the lines are perpendicular: $4\\cdot\\left(-\\frac14\\right) = -1$.",
      },
    },
    {
      id: "cross",
      title: "Two curves that cross",
      lines: [
        {
          say: "The angle between two curves is the angle between their tangents at the point where they meet.",
          cue: "cross:curves,lines",
          formula: "\\tan\\theta = \\left|\\dfrac{m_1-m_2}{1+m_1m_2}\\right|",
        },
        {
          say: "Here the tangent of the angle is three quarters, so it is about thirty seven degrees. When m one times m two is minus one, they cross at a right angle.",
          text: "Here $\\tan\\theta = \\frac34$, so $\\theta \\approx 37°$. When $m_1m_2 = -1$, they cross at a right angle.",
          cue: "cross:lines",
        },
      ],
    },
    {
      id: "bend",
      title: "Point of inflection",
      lines: [
        {
          say: "This curve first bends down, and then it bends up.",
          cue: "bend:down,up",
          formula: "y = x^3 - 6x^2 + 9x + 1",
        },
        {
          say: "Where it changes over is the point of inflection. The tangent there cuts through the curve.",
          text: "Where it changes over is the **point of inflection**. The tangent there cuts through the curve.",
          cue: "bend:change",
          formula: "y'' = 6x - 12 = 0 \\Rightarrow x = 2",
        },
        {
          say: "Zero alone is not enough. The second derivative must change its sign.",
          cue: "bend:down,change,up",
        },
      ],
      stop: {
        question: "Does $y = x^4$ have a point of inflection at $x = 0$?",
        say: "Does the curve y equals x to the fourth have a point of inflection at zero?",
        choices: [
          "Yes, because $y'' = 0$ there",
          "No, because $y''$ is not zero there",
          "Yes, because $y' = 0$ there",
          "No, because $y''$ does not change its sign",
        ],
        answer: 3,
        because:
          "$y'' = 12x^2$ is zero at 0, but positive on both sides. The curve bends up all the time.",
      },
    },
    {
      id: "far",
      title: "Asymptotes",
      lines: [
        {
          say: "An asymptote is a line that the curve comes closer and closer to, far away from the origin.",
          text: "An **asymptote** is a line that the curve comes closer and closer to, far away from the origin.",
          cue: "far:curve,upright,slant",
          formula: "y = \\dfrac{x^2}{x-1}",
        },
        {
          say: "Where the denominator becomes zero, there is an upright one.",
          cue: "far:curve,upright",
        },
        {
          say: "For a slanted one, find m from y over x, and then c from what is left.",
          text: "For a slanted one, find $m$ from $y/x$, and then $c$ from what is left.",
          cue: "slant:4",
          formula: "",
        },
        {
          say: "Both limits are one. So the line is x plus one.",
          text: "Both limits are 1. So the line is $y = x + 1$.",
          cue: "far:curve,slant",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Find the slope at the point first. Everything about tangent and normal follows from it.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "For two curves, find where they meet, and compare the slopes there.",
          cue: "write:3",
        },
        {
          say: "For an inflection, show the change of sign. For asymptotes, look for upright and for slanted ones.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([1, 2, 3]);
    const b = rand.of([1, 2, 4]);
    const [m, xn] = rand.of([
      [4, 1],
      [6, 2],
      [8, 3],
    ]);
    const c = rand.of([1, 2, 3]);
    const h = rand.of([2, 3, 5]);
    const [m1, m2] = rand.of([
      [3, 1],
      [4, 1],
      [5, 2],
    ]);
    const angle = (Math.atan((m1 - m2) / (1 + m1 * m2)) * 180) / Math.PI;
    const k = rand.of([1, 2, 3]);
    const d = rand.of([1, 2, 3]);
    const e = rand.of([2, 4, 5]);
    return [
      number(
        `Where does the tangent of $y = x^2 + ${b === 1 ? "" : b}x$ at $x = ${a}$ cut the $y$ axis? Give $y$.`,
        -a * a,
        "",
        `$y' = 2x + ${b} = ${2 * a + b}$ and $y = ${a * a + a * b}$ at $x = ${a}$. At $x = 0$: $y = ${a * a + a * b} - ${2 * a + b}\\cdot ${a} = ${tidy(-a * a)}$.`,
      ),
      number(
        `What is the slope of the normal to $y = x^2 + 2x$ at $x = ${xn}$? Three decimals.`,
        -1 / m,
        "",
        `The slope of the curve is $2x + 2 = ${m}$. The normal has $-1/${m} = ${tidy(-1 / m, 3)}$.`,
      ),
      number(
        `Find the length of the subtangent of $y^2 = ${4 * c}x$ at the point with $x = ${h}$.`,
        2 * h,
        "",
        `$2yy' = ${4 * c}$, so $m = ${2 * c}/y$. Subtangent: $y/m = y^2/${2 * c} = ${4 * c * h}/${2 * c} = ${2 * h}$. It is always $2x$ on this kind of parabola.`,
      ),
      number(
        `Two curves meet, and their slopes there are ${m1} and ${m2}. At which angle do they cross? One decimal.`,
        angle,
        "°",
        `$\\tan\\theta = \\dfrac{${m1} - ${m2}}{1 + ${m1}\\cdot ${m2}} = \\dfrac{${m1 - m2}}{${1 + m1 * m2}}$, so $\\theta = ${tidy(angle, 1)}°$.`,
      ),
      number(
        `At which $x$ does $y = x^3 - ${3 * k}x^2 + 5x$ have its point of inflection?`,
        k,
        "",
        `$y'' = 6x - ${6 * k} = 0$ at $x = ${k}$, and it changes from negative to positive there.`,
      ),
      number(
        `$y = \\dfrac{x^2 + ${e}x + 1}{x - ${d}}$ has the slanted asymptote $y = x + c$. What is $c$?`,
        e + d,
        "",
        `$c = \\lim(y - x) = \\lim\\dfrac{(${e} + ${d})x + 1}{x - ${d}} = ${e + d}$.`,
      ),
      sort(
        rand,
        "Which kinds of asymptote does each curve have?",
        {
          "Upright and slanted": ["$y = x + \\dfrac{1}{x}$"],
          "Upright and level": [
            "$y = \\dfrac{1}{x-2}$",
            "$y = \\dfrac{2x}{x+3}$",
          ],
          None: ["$y = x^3$", "$y = \\sin x$"],
        },
        "A zero of the denominator gives an upright one. $y \\to$ a number gives a level one, and $y/x \\to m \\ne 0$ can give a slanted one.",
      ),
      order(
        rand,
        "Find the slanted asymptote $y = mx + c$. What comes first?",
        [
          "Divide $y$ by $x$",
          "Let $x \\to \\infty$ to get $m$",
          "Form $y - mx$",
          "Let $x \\to \\infty$ again to get $c$",
        ],
        "$c$ is what is left after $mx$ is taken away, so $m$ has to be known first.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, x, y] = rand.of([
        [1, 4, 4],
        [2, 8, 8],
        [1, 9, 6],
        [3, 12, 12],
      ]);
      const m = (2 * a) / y;
      const n = y / (2 * a);
      return {
        ask: `For the parabola $y^2 = ${4 * a}x$ find the tangent and the normal at $(${x}, ${y})$, and the lengths of the subtangent and the subnormal.`,
        guide: [
          [
            1,
            `$2yy' = ${4 * a}$, so $m = \\dfrac{${2 * a}}{${y}} = \\dfrac{1}{${n}}$`,
          ],
          [
            1,
            `Tangent: $y - ${y} = \\dfrac{1}{${n}}(x - ${x})$, or $y = \\dfrac{x}{${n}} + ${y - x / n}$`,
          ],
          [
            1,
            `Normal: $y - ${y} = -${n}(x - ${x})$, or $y = -${n}x + ${y + n * x}$`,
          ],
          [1, `Subtangent: $\\dfrac{y}{m} = ${y / m}$`],
          [1, `Subnormal: $ym = ${y * m}$`],
        ],
      };
    },
    (rand) => {
      const k = rand.of([1, 2]);
      const [p, q] = rand.of([
        [3, 1],
        [2, 2],
        [1, 3],
      ]);
      return {
        ask: `(i) Find the points of inflection of $y = x^4 - ${4 * k}x^3$. (ii) Find all asymptotes of $y = \\dfrac{x^2 + ${p === 1 ? "" : p}x}{x - ${q}}$.`,
        guide: [
          [1, `(i) $y'' = 12x^2 - ${24 * k}x = 12x(x - ${2 * k})$`],
          [
            1,
            `It is zero at $x = 0$ and $x = ${2 * k}$, and changes its sign at both`,
          ],
          [
            1,
            `The points are $(0, 0)$ and $(${2 * k}, ${tidy(-16 * k ** 4)})$`,
          ],
          [
            1,
            `(ii) Upright: $x = ${q}$, because the top is $${q * q + p * q} \\ne 0$ there`,
          ],
          [
            2,
            `Slanted: $m = \\lim\\dfrac{y}{x} = 1$ and $c = \\lim(y - x) = \\lim\\dfrac{${p + q}x}{x - ${q}} = ${p + q}$, so $y = x + ${p + q}$`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
