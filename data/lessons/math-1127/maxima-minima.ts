import { graph, path, placeIn, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, join, mark } from "./parts-math-a";
import { net, through, type Space } from "./parts-math1127-b";

const wave: Frame = { at: [60, 40, 560, 300], x: [0, 4.4], y: [0, 7] };
const cubic = (x: number) => x ** 3 - 6 * x * x + 9 * x + 1;

const volume: Frame = { at: [390, 90, 250, 220], x: [0, 9], y: [0, 480] };
const boxOf = (x: number) => x * (18 - 2 * x) ** 2;
// The sheet of 18 by 18 is 270 wide, and 3 are cut off at each corner.
const [L, T, S, C] = [30, 50, 270, 45];
const corners: Draw = [
  [L, T],
  [L + S - C, T],
  [L, T + S - C],
  [L + S - C, T + S - C],
].map(([x, y]) =>
  path(`M${x} ${y}h${C}v${C}h${-C}z`, { part: "cut", tone: "action" }),
);

const spots: [string, string, (x: number, y: number) => number, Space][] = [
  [
    "bowl",
    "min",
    (x, y) => 0.8 * (x * x + y * y),
    { at: [115, 270], unit: 66 },
  ],
  [
    "dome",
    "max",
    (x, y) => 1.6 - 0.8 * (x * x + y * y),
    { at: [340, 270], unit: 66 },
  ],
  [
    "saddle",
    "saddle",
    (x, y) => 0.8 + 0.8 * (x * x - y * y),
    { at: [565, 270], unit: 66 },
  ],
];
const few = [-1, -0.5, 0, 0.5, 1];

const lesson: Lesson = {
  id: "maxima-minima",
  course: "Math 1127",
  title: "Maxima and minima, in one and two variables",
  topics: [
    "Taylor's expansion of function of several variables Maxima and Minima (Single and Several variables)",
  ],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: a practical maximum such as a box, or the extreme points of a function of x and y, for 5 to 7 marks.",
  recap: "write",
  stages: {
    wave: {
      label:
        "A curve that rises to a top at x equals one, falls to a valley at x equals three, and rises again. At both places the tangent is level.",
      draw: [
        graph({
          ...wave,
          xMarks: [1, 3],
          curves: [{ f: cubic, part: "curve", to: 4.15 }],
        }),
        through(wave, 1, 5, 0, 70, { part: "top", tone: "action" }),
        through(wave, 3, 1, 0, 70, { part: "low", tone: "action" }),
        mark(wave, 1, 5, { part: "top", tone: "action" }),
        mark(wave, 3, 1, { part: "low", tone: "action" }),
        text(placeIn(wave)(1, 5)[0], 88, "f'' < 0", {
          part: "top",
          tone: "action",
        }),
        text(placeIn(wave)(3, 1)[0], 258, "f'' > 0", {
          part: "low",
          tone: "action",
        }),
      ],
    },
    box: {
      label:
        "Left, a square sheet of 18 by 18 with a square of side x cut from each corner. Right, the volume of the box against x. It is greatest at x equals three.",
      draw: [
        path(`M${L} ${T}h${S}v${S}h${-S}z`, { part: "sheet" }),
        corners,
        path(`M${L + C} ${T + C}h${S - 2 * C}v${S - 2 * C}h${2 * C - S}z`, {
          part: "sheet",
          dashed: true,
        }),
        text(L + C / 2, T + C / 2, "x", { part: "cut", tone: "action" }),
        text(L + S / 2, T + S / 2, "18 − 2x", { part: "sheet" }),
        text(L + S / 2, T + S + 30, "18", { part: "sheet" }),
        graph({
          ...volume,
          xName: "x",
          yName: "V",
          xMarks: [3],
          curves: [{ f: boxOf, part: "volume" }],
        }),
        join(
          volume,
          [
            [3, 0],
            [3, 432],
          ],
          { part: "best", tone: "action", dashed: true },
        ),
        mark(volume, 3, 432, { part: "best", tone: "action" }),
        text(placeIn(volume)(3, 432)[0] + 42, 90, "432", {
          part: "best",
          tone: "action",
          at: "start",
        }),
      ],
    },
    boxSteps: {
      steps: [
        "$V = x(18-2x)^2 = 4x^3 - 72x^2 + 324x$",
        "$V' = 12x^2 - 144x + 324$ $= 12(x-3)(x-9)$",
        "$V' = 0$ at $x = 3$ and $x = 9$. At 9 nothing is left",
        "$V'' = 24x - 144$. At 3 it is $-72 < 0$: maximum",
        "${V = 3 \\cdot 12^2 = 432}$",
      ],
    },
    taylor: {
      steps: [
        "$f(a+h,\\, b+k) = f(a,b)$",
        "$+\\,(hf_x + kf_y)$",
        "$+\\,\\dfrac{1}{2!}\\left(h^2f_{xx} + 2hkf_{xy} + k^2f_{yy}\\right)$",
        "$+\\,\\cdots$ with all derivatives at $(a,b)$",
      ],
    },
    shapes: {
      label:
        "Three small surfaces: a bowl with a lowest point, a dome with a highest point, and a saddle that rises one way and falls the other way.",
      draw: spots.map(([part, name, f, space]) => [
        net(space, f, few, few, { part }),
        text(space.at[0], 372, name, { part, tone: "action" }),
      ]),
    },
    test: {
      head: ["At $f_x = f_y = 0$", "The point is"],
      rows: [
        ["$rt - s^2 > 0$, $r > 0$", "a minimum"],
        ["$rt - s^2 > 0$, $r < 0$", "a maximum"],
        ["$rt - s^2 < 0$", "a saddle point"],
        ["$rt - s^2 = 0$", "not decided"],
      ],
    },
    example: {
      steps: [
        "${f_x = 3x^2 - 6y = 0}$ and ${f_y = 6y - 6x = 0}$",
        "$y = x$, so ${3x^2 - 6x = 0}$: points $(0,0)$ and $(2,2)$",
        "${r = 6x}$, ${s = -6}$, ${t = 6}$",
        "$(0,0)$: ${rt - s^2 = 0 - 36 < 0}$, saddle",
        "$(2,2)$: ${72 - 36 > 0}$ and ${r = 12 > 0}$, minimum ${f = -4}$",
      ],
    },
    write: {
      steps: [
        "One variable: solve $f' = 0$, then look at the sign of $f''$",
        "In words: write the quantity with one letter, then the same",
        "Two variables: solve $f_x = 0$ and $f_y = 0$ together",
        "At each point find $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$ and $rt - s^2$",
        "Name the point, and give the value of $f$ there",
      ],
    },
  },
  scenes: [
    {
      id: "wave",
      title: "Where the tangent is level",
      lines: [
        {
          say: "At the top of a hill the ground is level. In a valley it is level too.",
          cue: "wave:curve,top,low",
          formula: "f = x^3 - 6x^2 + 9x + 1",
        },
        {
          say: "So for a smooth curve, look for the points where the slope is zero.",
          cue: "wave:top,low",
          formula: "f' = 3(x-1)(x-3) = 0",
        },
        {
          say: "The second derivative tells them apart. Negative means the curve bends down, so this is a maximum.",
          cue: "wave:top",
          formula: "f''(1) = -6",
        },
        {
          say: "Positive means it bends up: a minimum.",
          cue: "wave:low",
          formula: "f''(3) = 6",
        },
        {
          say: "If it is zero, nothing is decided. Then check how the sign of the slope changes.",
          cue: "wave:curve",
          formula: "f'' = 0 \\;?",
        },
      ],
    },
    {
      id: "box",
      title: "A practical one",
      lines: [
        {
          say: "Cut four equal squares from the corners of a sheet, and fold the sides up. Which cut gives the biggest box?",
          cue: "box:sheet,cut",
          formula: "",
        },
        {
          say: "Write the volume with one letter only: the height x, times the base.",
          text: "Write the volume with one letter only: the height $x$, times the base.",
          cue: "boxSteps:1",
        },
        {
          say: "Put the derivative to zero. One answer, nine, cuts the whole sheet away, so it falls out.",
          text: "Put the derivative to zero. One answer, $x = 9$, cuts the whole sheet away, so it falls out.",
          cue: "boxSteps:3",
        },
        {
          say: "At three the second derivative is negative. That is the maximum.",
          text: "At $x = 3$ the second derivative is negative. That is the maximum.",
          cue: "box:volume,best",
          formula: "V_{max} = 432",
        },
      ],
      stop: {
        question:
          "At a point $f' = 0$ and $f'' = 0$. What do you know about this point?",
        say: "At a point, the first and the second derivative are both zero. What do you know about this point?",
        choices: [
          "It is a point of inflection",
          "It is a minimum",
          "Nothing yet: test the sign of $f'$ on both sides",
          "It is neither a maximum nor a minimum",
        ],
        answer: 2,
        because:
          "$x^4$ has a minimum at 0, $-x^4$ a maximum, and $x^3$ neither. All three have $f' = f'' = 0$ there.",
      },
    },
    {
      id: "taylor",
      title: "Two variables",
      lines: [
        {
          say: "For a function of x and y, Taylor's expansion shows what happens near a point.",
          text: "For a function of $x$ and $y$, Taylor's expansion shows what happens near a point.",
          cue: "taylor:1",
          formula: "",
        },
        {
          say: "First come the two slopes. At a top or a valley, both of them must be zero.",
          cue: "taylor:2",
        },
        {
          say: "Then the bracket with the second derivatives decides. Is it positive for every step, negative for every step, or both?",
          cue: "taylor:3",
        },
        {
          say: "Always positive is a bowl. Always negative is a dome. Both is a saddle: up one way, down the other.",
          cue: "shapes",
        },
      ],
    },
    {
      id: "test",
      title: "The test",
      lines: [
        {
          say: "Call the second derivatives r, s and t. Then r t minus s squared tells which one it is.",
          text: "Call the second derivatives $r$, $s$ and $t$. Then $rt - s^2$ tells which one it is.",
          cue: "test:0",
          formula: "r = f_{xx},\\; s = f_{xy},\\; t = f_{yy}",
        },
        {
          say: "Positive is a real extreme point, and the sign of r says which. Negative is a saddle.",
          text: "Positive is a real extreme point, and the sign of $r$ says which. Negative is a saddle.",
          cue: "test:4",
        },
        {
          say: "An example. Both slopes are zero at two points.",
          cue: "example:2",
          formula: "f = x^3 + 3y^2 - 6xy",
        },
        {
          say: "Test each point on its own. The first is a saddle, the second a minimum.",
          cue: "example:5",
        },
      ],
      stop: {
        question:
          "At a point $f_x = f_y = 0$, $r = -2$, $s = 1$ and $t = -3$. What is it?",
        say: "At a point both slopes are zero. Look at r, s and t. What is this point?",
        choices: ["A maximum", "A minimum", "A saddle point", "Not decided"],
        answer: 0,
        because:
          "$rt - s^2 = 6 - 1 = 5 > 0$, so it is an extreme point. $r$ is negative, so the surface bends down: a maximum.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "With one variable: first derivative zero, then the sign of the second one.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "In a problem in words, first get down to one letter. Throw away answers that make no sense.",
          cue: "write:2",
        },
        {
          say: "With two variables, solve both equations together. Don't lose a solution by dividing by x.",
          text: "With two variables, solve both equations together. Don't lose a solution by dividing by $x$.",
          cue: "write:3",
        },
        {
          say: "Test every point, name it, and give the value of the function there.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([1, 2]);
    const c = rand.of([1, 3, 5]);
    const side = rand.of([12, 24, 30]);
    const b = rand.of([1, 3]);
    const q = rand.of([3, 4]);
    const [r, s, t, what] = rand.of([
      [2, 1, 3, 0],
      [-2, 1, -5, 1],
      [2, 3, 1, 2],
      [-1, 2, 3, 2],
      [4, -2, 3, 0],
    ]);
    const names = ["A minimum", "A maximum", "A saddle point", "Not decided"];
    const [x0, y0] = rand.of([
      [2, 3],
      [3, 1],
      [5, 2],
    ]);
    return [
      number(
        `What is the local maximum value of $f = x^3 - ${3 * k * k}x + ${c}$?`,
        2 * k ** 3 + c,
        "",
        `$f' = 3x^2 - ${3 * k * k} = 0$ at $x = \\pm ${k}$. $f'' = 6x$ is negative at $x = -${k}$. There $f = -${k ** 3} + ${3 * k ** 3} + ${c} = ${2 * k ** 3 + c}$.`,
      ),
      number(
        `From a square sheet of ${side} cm by ${side} cm you cut equal squares at the corners and fold up an open box. Which side of the squares gives the largest volume?`,
        side / 6,
        "cm",
        `$V = x(${side} - 2x)^2$ and $V' = (${side} - 2x)(${side} - 6x)$. $x = ${side / 2}$ leaves no base, so $x = ${side}/6 = ${side / 6}$ cm.`,
      ),
      number(
        `$f = x^2 + ${b === 1 ? "" : b}xy + ${q}y^2$. What is $rt - s^2$ at $(0, 0)$?`,
        4 * q - b * b,
        "",
        `$r = 2$, $s = ${b}$, $t = ${2 * q}$. So $rt - s^2 = ${4 * q} - ${b * b} = ${4 * q - b * b}$. It is positive and $r > 0$: a minimum.`,
      ),
      choice(
        rand,
        `At a point $f_x = f_y = 0$, $r = ${r}$, $s = ${s}$ and $t = ${t}$. What is it?`,
        [names[what], ...names.filter((_, i) => i !== what)],
        `$rt - s^2 = ${r * t} - ${s * s} = ${r * t - s * s}$. ${what === 2 ? "It is negative, so this is a saddle, whatever the sign of $r$ is." : `It is positive, and $r$ is ${r > 0 ? "positive, so the surface bends up" : "negative, so the surface bends down"}.`}`,
      ),
      number(
        `Expand $f = x^2y$ with Taylor's theorem about $(${x0}, ${y0})$, with the steps $h$ and $k$. Which number stands in front of $hk$?`,
        2 * x0,
        "",
        `The term is $\\dfrac{1}{2!}\\cdot 2hk\\,f_{xy} = hk\\,f_{xy}$. Here $f_{xy} = 2x$, and at $x = ${x0}$ that is ${2 * x0}.`,
      ),
      sort(
        rand,
        "What does each function have at $(0, 0)$?",
        {
          Minimum: ["$x^2 + y^2$", "$2x^2 + 5y^4$"],
          Maximum: ["$1 - x^2 - y^2$"],
          "Saddle point": ["$x^2 - y^2$", "$xy$"],
        },
        "$xy$ is positive when $x$ and $y$ have the same sign, and negative when not. $2x^2 + 5y^4$ is never below 0, even though $rt - s^2 = 0$ does not decide.",
      ),
      order(
        rand,
        "Find the extreme points of $f(x, y)$. What comes first?",
        [
          "Find $f_x$ and $f_y$",
          "Solve $f_x = 0$ and $f_y = 0$ together",
          "Find $r$, $s$ and $t$ at each solution",
          "Look at the sign of $rt - s^2$",
          "If it is positive, look at the sign of $r$",
        ],
        "The test is only for points where both slopes are zero, so these come first. The sign of $r$ matters only after $rt - s^2 > 0$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [p, q, x, y] = rand.of([
        [9, 9, 6, 6],
        [6, 6, 4, 4],
        [3, 6, 8, 16],
      ]);
      return {
        ask: `Find all maxima, minima and saddle points of $f = x^3 + ${p}y^2 - ${2 * q}xy$.`,
        guide: [
          [
            1,
            `$f_x = 3x^2 - ${2 * q}y = 0$ and $f_y = ${2 * p}y - ${2 * q}x = 0$`,
          ],
          [
            1,
            `$y = ${q === p ? "" : q / p}x$, so $x = 0$ or $x = ${x}$: the points are $(0,0)$ and $(${x}, ${y})$`,
          ],
          [1, `$r = 6x$, $s = -${2 * q}$, $t = ${2 * p}$`],
          [1, `$(0,0)$: $rt - s^2 = -${4 * q * q} < 0$, a saddle point`],
          [
            1,
            `$(${x}, ${y})$: $rt - s^2 = ${12 * p * x} - ${4 * q * q} = ${12 * p * x - 4 * q * q} > 0$ and $r = ${6 * x} > 0$, a minimum`,
          ],
          [
            1,
            `The minimum value is $f = ${x ** 3 + p * y * y - 2 * q * x * y}$. There is no maximum`,
          ],
        ],
      };
    },
    (rand) => {
      const [v, x] = rand.of([
        [32, 4],
        [108, 6],
        [256, 8],
      ]);
      return {
        ask: `An open tank with a square base has to hold ${v} m³. Find the side of the base and the height that need the least sheet metal.`,
        guide: [
          [
            1,
            `Base $x$, height $h$: $x^2h = ${v}$, so $h = \\dfrac{${v}}{x^2}$`,
          ],
          [
            1,
            `Area without a lid: $S = x^2 + 4xh = x^2 + \\dfrac{${4 * v}}{x}$`,
          ],
          [
            1,
            `$S' = 2x - \\dfrac{${4 * v}}{x^2} = 0$, so $x^3 = ${2 * v}$ and $x = ${x}$ m`,
          ],
          [1, `$S'' = 2 + \\dfrac{${8 * v}}{x^3} > 0$, so it is a minimum`],
          [1, `$h = ${v / (x * x)}$ m, and $S = ${x * x + (4 * v) / x}$ m²`],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};

export default lesson;
