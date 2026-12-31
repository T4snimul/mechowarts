import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  along,
  axes,
  num,
  slope,
  sum,
  times,
  trace,
  type Frame,
} from "./parts-math1227-c";

/** One unit is as long on both axes, so that a slope looks like it is. */
const plane: Frame = { at: [70, 40, 540, 330], x: [0, 4.4], y: [0, 2.689] };
const place = placeIn(plane);
/** dy/dx = (y^2 - x^2) / 2xy, written with v = y/x. */
const steep = (v: number) => (v * v - 1) / (2 * v);
/** x^2 + y^2 = Cx, the solutions, as half circles. */
const halfCircle = (C: number) =>
  along(0, Math.PI, (t) => [
    (C / 2) * (1 - Math.cos(t)),
    (C / 2) * Math.sin(t),
  ]);
/** A ray from the origin, with the slope at some points of it. */
const ray = (v: number, part: string) => {
  const end = Math.min(4.3, 2.55 / v);
  const [x, y] = place(end, v * end);
  return [
    line(70, 370, x, y, { part, dashed: true, tone: "soft" }),
    path(
      [0.24, 0.45, 0.66, 0.87]
        .map((t) => slope(plane, [t * end, v * t * end], steep(v), 24))
        .join(""),
      { part },
    ),
  ];
};

const cross: Frame = { at: [80, 40, 500, 330], x: [-0.6, 4], y: [-0.4, 4] };
const lines: Frame = { at: [70, 40, 540, 330], x: [-4, 4], y: [-1.6, 3.6] };

const lesson: Lesson = {
  id: "ode-homogeneous",
  course: "Math 1227",
  title: "Homogeneous equations: y = vx",
  topics: ["First order differential equations-exact"],
  asked:
    "Four finals and three class tests, for 3 to 4 marks in a final and more in a class test. One of them asks for the proof that y = vx separates the variables. Lines that have to be shifted came once, and so did Clairaut's equation.",
  recap: "write",
  stages: {
    rays: {
      label:
        "Three dashed rays from the origin. On each ray all the slope strokes are parallel. On the ray y equals x they are level.",
      draw: [
        axes({ ...plane, xName: "x", yName: "y" }),
        ray(0.4, "low"),
        ray(1, "mid"),
        ray(2.2, "high"),
        text(600, 118, "y = 0.4x", { part: "low", at: "end" }),
        text(420, 58, "y = x", { part: "mid", at: "start" }),
        text(228, 58, "y = 2.2x", { part: "high", at: "start" }),
      ],
    },
    circles: {
      label:
        "Four half circles of different size that all start at the origin. Each has its top on the dashed ray y equals x. The one through the point one, two is marked.",
      draw: [
        axes({ ...plane, xName: "x", yName: "y", xMarks: [1], yMarks: [2] }),
        line(70, 370, ...place(2.65, 2.65), {
          part: "tops",
          dashed: true,
          tone: "soft",
        }),
        [1, 2, 3, 4].map((C) => [
          trace(plane, halfCircle(C), { part: "family" }),
          path(slope(plane, [C / 2, C / 2], 0, 22), {
            part: "tops",
            tone: "action",
          }),
        ]),
        trace(plane, halfCircle(5), { part: "one", tone: "action" }),
        dot(...place(1, 2), { part: "one", tone: "action" }),
      ],
    },
    test: {
      head: ["Equation", "Degree of its terms", ""],
      rows: [
        ["$(x^2 - y^2)\\,dx + 2xy\\,dy = 0$", "2, 2 and 2", "yes"],
        ["$(x^2 + y)\\,dx + xy\\,dy = 0$", "2, 1 and 2", "no"],
        ["$\\dfrac{dy}{dx} = e^{y/x}$", "only $\\dfrac yx$", "yes"],
      ],
    },
    proof: {
      steps: [
        "Homogeneous: ${\\dfrac{dy}{dx} = F\\left(\\dfrac yx\\right)}$",
        "Put $y = vx$. Then ${\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}}$",
        "${v + x\\dfrac{dv}{dx} = F(v)}$",
        "${\\dfrac{dv}{F(v) - v} = \\dfrac{dx}{x}}$: separated",
      ],
    },
    example: {
      steps: [
        "${v + x\\dfrac{dv}{dx} = \\dfrac{v^2x^2 - x^2}{2x\\cdot vx} = \\dfrac{v^2 - 1}{2v}}$",
        "${x\\dfrac{dv}{dx} = \\dfrac{v^2 - 1}{2v} - v = -\\dfrac{v^2 + 1}{2v}}$",
        "${\\dfrac{2v\\,dv}{v^2 + 1} = -\\dfrac{dx}{x}}$",
        "${\\ln(v^2 + 1) = -\\ln x + \\ln C}$",
        "${v^2 + 1 = \\dfrac Cx}$, so ${x^2 + y^2 = Cx}$",
      ],
    },
    shift: {
      label:
        "Two lines that cross at the point one, two. New axes, dashed, have their zero in that point.",
      draw: [
        axes({ ...cross, xName: "x", yName: "y" }),
        trace(
          cross,
          [
            [-0.4, 2.7],
            [3.9, 0.55],
          ],
          { part: "lines" },
        ),
        trace(
          cross,
          [
            [-0.15, -0.3],
            [1.95, 3.9],
          ],
          { part: "lines" },
        ),
        arrow(
          placeIn(cross)(-0.5, 2)[0],
          placeIn(cross)(1, 2)[1],
          placeIn(cross)(3.8, 2)[0],
          placeIn(cross)(1, 2)[1],
          { part: "new", dashed: true, tone: "action" },
        ),
        arrow(
          placeIn(cross)(1, 0)[0],
          placeIn(cross)(1, -0.3)[1],
          placeIn(cross)(1, 0)[0],
          placeIn(cross)(1, 3.8)[1],
          { part: "new", dashed: true, tone: "action" },
        ),
        dot(...placeIn(cross)(1, 2), { part: "new", tone: "action" }),
        text(572, 200, "X", { part: "new", tone: "action", at: "start" }),
        text(232, 50, "Y", { part: "new", tone: "action", at: "end" }),
        text(290, 158, "(h, k)", {
          part: "new",
          tone: "action",
          at: "start",
        }),
        text(415, 305, "x + 2y = 5", { part: "lines", at: "end" }),
        text(372, 62, "y = 2x", { part: "lines", at: "start" }),
      ],
    },
    others: {
      head: ["Equation", "Put"],
      rows: [
        [
          "$\\dfrac{ax + by + c}{px + qy + r}$, lines cross",
          "$x = X + h$, $y = Y + k$",
        ],
        ["The same, lines parallel", "$z = ax + by$"],
        ["$\\dfrac{dy}{dx} = F(x + y)$", "$z = x + y$"],
        ["$y = px + f(p)$, with $p = \\dfrac{dy}{dx}$", "$p = c$"],
      ],
    },
    clairaut: {
      label:
        "Many straight lines, y equals c x minus c squared. They all touch one parabola, which is a solution too.",
      draw: [
        graph({
          ...lines,
          xName: "x",
          yName: "y",
          curves: [
            ...[-1.75, -1.25, -0.75, -0.25, 0.25, 0.75, 1.25, 1.75].map(
              (c) => ({
                f: (x: number) => c * x - c * c,
                part: "lines",
                tone: "soft" as const,
              }),
            ),
            {
              f: (x: number) => (x * x) / 4,
              part: "touch",
              tone: "action" as const,
            },
          ],
        }),
      ],
    },
    write: {
      steps: [
        "Say why it is homogeneous: every term has the same degree",
        "$y = vx$, and ${\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}}$",
        "Take $v$ to the other side, separate, integrate",
        "Put $v = \\dfrac yx$ back, then use the start value",
        "Lines with constants: shift to where they cross first",
      ],
    },
  },
  scenes: [
    {
      id: "rays",
      title: "One slope on each ray",
      lines: [
        {
          say: "In some equations the slope only depends on the ratio of y to x.",
          text: "In some equations the slope only depends on the ratio $\\dfrac yx$.",
          cue: "rays",
          formula: "\\dfrac{dy}{dx} = \\dfrac{y^2 - x^2}{2xy}",
        },
        {
          say: "On a ray from the origin this ratio is the same everywhere. So all slopes on the ray are equal.",
          cue: "rays:low",
        },
        {
          say: "Another ray has another ratio, and so another slope. Here, on y equals x, it is zero.",
          text: "Another ray has another ratio, and so another slope. Here, on $y = x$, it is zero.",
          cue: "rays:mid",
        },
        {
          say: "Such an equation is called homogeneous. Its solutions are copies of one curve in all sizes.",
          text: "Such an equation is called **homogeneous**. Its solutions are copies of one curve in all sizes.",
          cue: "circles:family,tops",
        },
      ],
    },
    {
      id: "test",
      title: "How to see it",
      lines: [
        {
          say: "You find it by counting. Add the powers of x and y in each term. All terms need the same sum.",
          text: "You find it by counting. Add the powers of $x$ and $y$ in each term. All terms need the same sum.",
          cue: "test:1",
          formula: "",
        },
        {
          say: "In the second one, a single y has degree one, and the others have two. So it is not homogeneous.",
          text: "In the second one, $y$ alone has degree 1, and the others have 2. So it is not homogeneous.",
          cue: "test:2",
        },
        {
          say: "A function of y over x is always fine.",
          text: "A function of $\\dfrac yx$ is always fine.",
          cue: "test:3",
        },
      ],
      stop: {
        question: "Which equation is homogeneous?",
        choices: [
          "$\\dfrac{dy}{dx} = \\dfrac{x + y}{x + 2}$",
          "$(x^3 + y^3)\\,dx = xy^2\\,dy$",
          "$(x^2 + y^2)\\,dx = x\\,dy$",
          "$\\dfrac{dy}{dx} = xy + y^2$",
        ],
        answer: 1,
        because:
          "$x^3$, $y^3$ and $xy^2$ all have degree 3. In the others, the terms have different degrees, for example $x$ and 2, or $x^2$ and $x$.",
      },
    },
    {
      id: "method",
      title: "Put y = vx",
      lines: [
        {
          say: "The ratio is what matters, so give it a name, v. Then y is v times x.",
          text: "The ratio is what matters, so give it a name, $v$. Then $y = vx$.",
          cue: "proof:1",
        },
        {
          say: "v changes with x too. So use the product rule. Many students forget the second part.",
          text: "$v$ changes with $x$ too. So use the product rule. Many students forget the second part.",
          cue: "proof:2",
        },
        {
          say: "Put it in, and bring v to the right. Now v and x stand on different sides.",
          text: "Put it in, and bring $v$ to the right. Now $v$ and $x$ stand on different sides.",
          cue: "proof:4",
        },
      ],
      stop: {
        question:
          "$\\dfrac{dy}{dx} = 1 + \\dfrac yx$, and you put $y = vx$. What is left for $x\\dfrac{dv}{dx}$?",
        say: "The slope is one plus y over x, and you put y equal to v times x. What is left for x times the derivative of v?",
        choices: ["$1$", "$1 + v$", "$v$", "$1 + 2v$"],
        answer: 0,
        because:
          "$v + x\\dfrac{dv}{dx} = 1 + v$. The $v$ cancels, and $dv = \\dfrac{dx}{x}$ is left.",
      },
    },
    {
      id: "example",
      title: "One example",
      lines: [
        {
          say: "Back to the first equation. With v x for y, every x cancels on the right.",
          text: "Back to the first equation. With $vx$ for $y$, every $x$ cancels on the right.",
          cue: "example:1",
          formula: "\\dfrac{dy}{dx} = \\dfrac{y^2 - x^2}{2xy}",
        },
        {
          say: "Subtract v, and separate.",
          text: "Subtract $v$, and separate.",
          cue: "example:3",
        },
        {
          say: "Integrate, and put y over x back for v. The solutions are circles.",
          text: "Integrate, and put $\\dfrac yx$ back for $v$. The solutions are circles.",
          cue: "example:5",
        },
        {
          say: "If the curve goes through the point one, two, then C is five.",
          text: "If the curve goes through $(1, 2)$, then ${C = 1 + 4 = 5}$.",
          cue: "circles:one",
          formula: "x^2 + y^2 = 5x",
        },
      ],
    },
    {
      id: "others",
      title: "Other substitutions",
      lines: [
        {
          say: "Constants spoil the degree here. Top and bottom are two lines, so find where they cross.",
          cue: "shift:lines",
          formula: "\\dfrac{dy}{dx} = \\dfrac{x + 2y - 5}{2x - y}",
        },
        {
          say: "Put new axes through that point. The constants are gone, and you can go on with Y equals v X.",
          text: "Put new axes through that point. The constants are gone, and you can go on with $Y = vX$.",
          cue: "shift:new",
          formula: "\\dfrac{dY}{dX} = \\dfrac{X + 2Y}{2X - Y}",
        },
        {
          say: "Parallel lines never cross. Then give the part that repeats a new name, z.",
          text: "Parallel lines never cross. Then give the part that repeats a new name, $z$.",
          cue: "others:3",
          formula: "",
        },
        {
          say: "The last one is Clairaut's equation. Write c for p, and you have a family of lines.",
          text: "The last one is Clairaut's equation. Write $c$ for $p$, and you have a family of lines.",
          cue: "clairaut:lines",
          formula: "y = px - p^2",
        },
        {
          say: "The curve that all these lines touch is a solution too. It is called the singular solution.",
          text: "The curve that all these lines touch is a solution too. It is called the **singular solution**.",
          cue: "clairaut:lines,touch",
          formula: "x = 2p \\;\\Rightarrow\\; y = \\dfrac{x^2}{4}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say why it is homogeneous. Then put y equal to v x, with the product rule.",
          text: "Say why it is homogeneous. Then put ${y = vx}$, with the product rule.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "Separate and integrate. Don't forget to put y over x back.",
          text: "Separate and integrate. Don't forget to put $\\dfrac yx$ back.",
          cue: "write:4",
        },
        {
          say: "When there are constants in the lines, shift the axes first.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([3, 4, 5]);
    const [a, b, k] = rand.of([
      [1, 2, 3],
      [2, 3, 2],
      [2, 1, 4],
    ]);
    const m = rand.of([0.4, 0.75, 1.5]);
    const start = rand.of([1, 2, 3]);
    const end = Math.sqrt(12 + 16 * start * start);
    const [h, l] = rand.of([
      [1, 3],
      [2, 5],
      [1, 4],
      [3, 7],
    ]);
    const c = rand.of([1, 2, 3]);
    return [
      sort(
        rand,
        "Which equations are homogeneous?",
        {
          Homogeneous: [
            "$x\\,dy = (x + 3y)\\,dx$",
            "$(x^2 + xy)\\,dy = y^2\\,dx$",
            "$\\dfrac{dy}{dx} = \\sin\\dfrac yx$",
          ],
          "Not homogeneous": [
            "$x\\,dy = (x + y + 1)\\,dx$",
            "$(x^2 + y)\\,dy = xy\\,dx$",
          ],
        },
        "Count the powers of each term. The 1 has degree 0, and $y$ next to $x^2$ has degree 1, so those two fail.",
      ),
      number(
        `A homogeneous equation gives the slope ${m} at the point $(${a}, ${b})$. Which slope does it give at $(${a * k}, ${b * k})$?`,
        m,
        "",
        `Both points have the same ratio $\\dfrac yx = ${b % a ? `\\dfrac{${b}}{${a}}` : b / a}$. They lie on one ray from the origin, so the slope is the same.`,
      ),
      choice(
        rand,
        `Put $y = vx$ into $\\dfrac{dy}{dx} = \\dfrac{x^2 + ${n}y^2}{xy}$. What is $x\\dfrac{dv}{dx}$?`,
        [
          `$\\dfrac1v + ${n - 1}v$`,
          `$\\dfrac1v + ${n}v$`,
          `$\\dfrac1v + ${n + 1}v$`,
          `$v + ${n - 1}v^2$`,
        ],
        `The right side is $\\dfrac1v + ${n}v$, and the left side is $v + x\\dfrac{dv}{dx}$. Subtract $v$.`,
      ),
      number(
        `$\\dfrac{dy}{dx} = \\dfrac{x^2 + 2y^2}{xy}$, and $y(1) = ${start}$. How big is $y(2)$? Give two decimals.`,
        end,
        "",
        `$y = vx$ gives $\\dfrac{v\\,dv}{1 + v^2} = \\dfrac{dx}{x}$, so $x^2 + y^2 = Cx^4$. The start gives $C = ${1 + start * start}$. At $x = 2$: $y^2 = ${16 * (1 + start * start)} - 4 = ${12 + 16 * start * start}$, so $y \\approx ${num(end)}$.`,
      ),
      number(
        `You want to make $\\dfrac{dy}{dx} = \\dfrac{x + y - ${h + l}}{x - y + ${l - h}}$ homogeneous with $x = X + h$ and $y = Y + k$. How big is $h$?`,
        h,
        "",
        `Both lines have to be zero at $(h, k)$: $h + k = ${h + l}$ and $h - k = -${l - h}$. Add them: $2h = ${2 * h}$. And $k = ${l}$.`,
      ),
      choice(
        rand,
        `What is the singular solution of $y = px - ${times(c)}p^2$, with $p = \\dfrac{dy}{dx}$?`,
        [
          `$y = \\dfrac{x^2}{${4 * c}}$`,
          `$y = \\dfrac{x^2}{${2 * c}}$`,
          `$y = -\\dfrac{x^2}{${4 * c}}$`,
          `$y = cx - ${times(c)}c^2$`,
        ],
        `Differentiate by $p$: $0 = x - ${2 * c}p$, so $p = \\dfrac{x}{${2 * c}}$. Then $y = \\dfrac{x^2}{${2 * c}} - \\dfrac{x^2}{${4 * c}} = \\dfrac{x^2}{${4 * c}}$. The lines $y = cx - ${times(c)}c^2$ are the general solution.`,
      ),
      order(
        rand,
        "Put the steps for a homogeneous equation in order.",
        [
          "Check that all terms have the same degree",
          "Write $y = vx$ and $\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$",
          "Bring $v$ to the right and separate $v$ from $x$",
          "Integrate both sides",
          "Write $\\dfrac yx$ for $v$ again",
        ],
        "Only a homogeneous equation separates after $y = vx$, so the check comes first.",
      ),
    ];
  },
  written: [
    (rand) => {
      const n = rand.of([2, 3, 4]);
      const start = rand.of([1, 2]);
      const C = 1 + (n - 1) * start * start;
      const u = sum([1, "x^2"], [n - 1, "y^2"]);
      return {
        ask: `Show that $y = vx$ turns a homogeneous equation $\\dfrac{dy}{dx} = F\\left(\\dfrac yx\\right)$ into one with separated variables. Then solve $\\dfrac{dy}{dx} = \\dfrac{x^2 + ${n}y^2}{xy}$ with $y(1) = ${start}$.`,
        guide: [
          [1, "$y = vx$, so $\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}$"],
          [
            1,
            "$x\\dfrac{dv}{dx} = F(v) - v$, so $\\dfrac{dv}{F(v) - v} = \\dfrac{dx}{x}$. Each side has one variable",
          ],
          [
            1,
            `Here $F(v) = \\dfrac1v + ${n}v$, so $x\\dfrac{dv}{dx} = \\dfrac{1 + ${times(n - 1)}v^2}{v}$`,
          ],
          [
            1,
            `$\\dfrac{v\\,dv}{1 + ${times(n - 1)}v^2} = \\dfrac{dx}{x}$ gives $\\dfrac{1}{${2 * (n - 1)}}\\ln(1 + ${times(n - 1)}v^2) = \\ln x + c$`,
          ],
          [
            1,
            `$1 + ${times(n - 1)}v^2 = Cx^${2 * (n - 1)}$, so $${u} = Cx^${2 * n}$`,
          ],
          [1, `$y(1) = ${start}$ gives $C = ${C}$: $${u} = ${C}x^${2 * n}$`],
        ],
      };
    },
    (rand) => {
      const [h, k] = rand.of([
        [1, 1],
        [2, 1],
        [3, 2],
      ]);
      return {
        ask: `Solve $\\dfrac{dy}{dx} = \\dfrac{x + 2y - ${h + 2 * k}}{2x - y - ${2 * h - k}}$.`,
        guide: [
          [
            1,
            `The lines $x + 2y = ${h + 2 * k}$ and $2x - y = ${2 * h - k}$ cross at $(${h}, ${k})$. Put $x = X + ${h}$, $y = Y + ${k}$`,
          ],
          [
            1,
            "$\\dfrac{dY}{dX} = \\dfrac{X + 2Y}{2X - Y}$, which is homogeneous. Put $Y = vX$",
          ],
          [
            1,
            "$X\\dfrac{dv}{dX} = \\dfrac{1 + 2v}{2 - v} - v = \\dfrac{1 + v^2}{2 - v}$",
          ],
          [
            1,
            "$\\displaystyle\\int\\dfrac{2 - v}{1 + v^2}\\,dv = \\ln X + c$, so ${2\\tan^{-1}v - \\tfrac12\\ln(1 + v^2) = \\ln X + c}$",
          ],
          [
            1,
            `$2\\tan^{-1}\\dfrac{y - ${k}}{x - ${h}} = \\tfrac12\\ln\\left((x - ${h})^2 + (y - ${k})^2\\right) + c$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "0d3caeef-4ddb-40a6-b845-b8d38015662c",
      "46eb6f58-f14e-4b9a-9d3d-854e4df172b1",
      "8ef9796c-98a7-43d7-b916-fc71acf763c4",
    ],
    final: [
      "d0212cb1-5a3d-4955-b88c-90961b9ebe2e",
      "3fa49627-d538-40d1-a918-6a918ef6ca97",
      "1a2b018b-6e12-4990-b96c-fd6d14ed381e",
      "cbd9b5a9-4cd0-4cc0-beba-3752490c26a2",
      "01e9926d-a81b-464d-8715-bc9a648f2edc",
      "f78fd8f1-607d-45ec-89aa-f7de4778ee5f",
    ],
  },
};
export default lesson;
