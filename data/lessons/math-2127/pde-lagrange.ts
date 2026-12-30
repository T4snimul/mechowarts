import { circle, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { space, threads, tidy, times, type Place } from "./parts-pde";

/** A sphere, and the plane x + y + 2z = c that cuts it. */
const ball = space({ zero: [300, 225], unit: 78, turn: -35, above: 12 });
const size = Math.sqrt(6);
const axis: Place = [1 / size, 1 / size, 2 / size];
const across: Place = [1 / Math.sqrt(2), -1 / Math.sqrt(2), 0];
const along: Place = [
  axis[1] * across[2] - axis[2] * across[1],
  axis[2] * across[0] - axis[0] * across[2],
  axis[0] * across[1] - axis[1] * across[0],
];
/** `up` along the axis, then `a` and `b` in the plane. */
const inPlane = (up: number, a: number, b: number) =>
  axis.map((one, i) => up * one + a * across[i] + b * along[i]) as Place;
const [CUT, SPHERE] = [0.9, 2.1];
const ring = Math.sqrt(SPHERE ** 2 - CUT ** 2);
const corners = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
].map(([a, b]) => inPlane(CUT, 2.35 * a, 2.35 * b));

const lesson: Lesson = {
  id: "pde-lagrange",
  course: "Math 2127",
  title: "Lagrange's method",
  topics: ["First order Linear and non-linear equations"],
  asked:
    "In eight of the nine finals in our bank, for 3 to 6 marks, and in the class tests of 2023 and 2026 for 4 to 7. Five of these finals ask for the surface through a given curve.",
  recap: "write",
  stages: {
    threads: {
      label:
        "Axes x, y and z. An arch stands at the wall where x is zero. From each of its points a straight thread runs to the front. All threads are parallel, and together they make a surface like a slanted tunnel.",
      draw: threads(0.5, 0.5),
    },
    pairs: {
      steps: [
        "${\\dfrac{dx}{2} = \\dfrac{dy}{1} = \\dfrac{dz}{1}}$",
        "First two: ${y - \\dfrac x2 = c_1}$",
        "First and third: ${z - \\dfrac x2 = c_2}$",
        "${\\varphi\\left(y - \\dfrac x2, \\; z - \\dfrac x2\\right) = 0}$",
      ],
    },
    arch: {
      steps: [
        "The curve: ${x = 0}$, ${z = 4 - y^2}$",
        "On it ${c_1 = y}$ and ${c_2 = 4 - y^2}$",
        "So ${c_2 = 4 - c_1^2}$",
        "${z - \\dfrac x2 = 4 - \\left(y - \\dfrac x2\\right)^2}$",
      ],
    },
    multipliers: {
      steps: [
        "${\\dfrac{dx}{z - 2y} = \\dfrac{dy}{2x - z} = \\dfrac{dz}{y - x}}$",
        "Each is also ${\\dfrac{l\\,dx + m\\,dy + n\\,dz}{lP + mQ + nR}}$",
        "$1, 1, 2$ give 0: ${x + y + 2z = c_1}$",
        "$x, y, z$ give 0: ${x^2 + y^2 + z^2 = c_2}$",
      ],
    },
    circle: {
      label:
        "A sphere that is cut by a slanted plane. The cut is a circle. It stands at a right angle to the line in the direction one, one, two.",
      draw: [
        circle(...ball.at([0, 0, 0]), SPHERE * 78, [], { part: "sphere" }),
        corners.map((corner, i) =>
          ball.line(corner, corners[(i + 1) % 4], {
            part: "plane",
            tone: "soft",
          }),
        ),
        ball.line(inPlane(-2.9, 0, 0), inPlane(2.75, 0, 0), {
          part: "axis",
          dashed: true,
        }),
        ball.curve(
          (t) => inPlane(CUT, ring * Math.cos(t), ring * Math.sin(t)),
          0,
          2 * Math.PI,
          { part: "thread", tone: "action" },
        ),
        text(95, 335, "sphere", { part: "sphere" }),
        text(80, 60, "plane", { part: "plane" }),
        text(500, 40, "(1, 1, 2)", { part: "axis" }),
        text(590, 230, "thread", { part: "thread", tone: "action" }),
      ],
    },
    tricks: {
      head: ["You see", "Do this"],
      rows: [
        ["Two fractions, only two letters", "Integrate"],
        ["A third letter is left", "Put in $c_1$"],
        ["${lP + mQ + nR = 0}$", "${l\\,dx + \\dots = 0}$"],
        ["0 with ${\\dfrac1x, \\dfrac1y, \\dfrac1z}$", "${xyz = c}$"],
        ["Nothing gives 0", "Differences"],
      ],
    },
    write: {
      steps: [
        "Read off $P$, $Q$ and $R$",
        "${\\dfrac{dx}{P} = \\dfrac{dy}{Q} = \\dfrac{dz}{R}}$",
        "Two solutions: ${u = c_1}$, ${v = c_2}$",
        "${\\varphi(u, v) = 0}$, with $\\varphi$ arbitrary",
        "With a curve: link $c_1$ and $c_2$ on it",
      ],
    },
  },
  scenes: [
    {
      id: "threads",
      title: "A surface made of threads",
      lines: [
        {
          say: "This arch stands at a wall. From each of its points a thread leaves, and all together they make a surface.",
          cue: "threads:arch,threads,sheet",
        },
        {
          say: "Lagrange's equation says how the threads run. p and q come only in the first power, so it is called linear.",
          text: "Lagrange's equation says how the threads run. $p$ and $q$ come only in the first power, so it is called **linear**.",
          cue: "threads:threads",
          formula: "Pp + Qq = R",
        },
        {
          say: "At every point, the direction P, Q, R lies in the surface. So if you walk along it, you never leave the surface.",
          text: "At every point, the direction $(P, Q, R)$ lies in the surface. So if you walk along it, you never leave the surface.",
          cue: "threads:threads,sheet",
        },
        {
          say: "That is why we look for the threads first. These are Lagrange's auxiliary equations for them.",
          text: "That is why we look for the threads first. These are Lagrange's **auxiliary equations** for them.",
          cue: "threads:threads",
          formula: "\\dfrac{dx}{P} = \\dfrac{dy}{Q} = \\dfrac{dz}{R}",
        },
      ],
    },
    {
      id: "pairs",
      title: "Take two fractions",
      lines: [
        {
          say: "Here is the equation of the picture. Write what stands before p, before q, and on the right, below the three fractions.",
          text: "Here is the equation of the picture. Write what stands before $p$, before $q$, and on the right, below the three fractions.",
          cue: "pairs:1",
          formula: "2p + q = 1",
        },
        {
          say: "Now take two fractions that hold only two letters, and integrate. You get a constant, c one.",
          text: "Now take two fractions that hold only two letters, and integrate. You get a constant, $c_1$.",
          cue: "pairs:2",
        },
        {
          say: "Another pair gives a second constant, c two. The two constants together name one thread.",
          text: "Another pair gives a second constant, $c_2$. The two constants together name one thread.",
          cue: "pairs:3",
        },
        {
          say: "Any function phi of the two gives a surface that solves the equation. That is the general solution.",
          text: "Any function $\\varphi$ of the two gives a surface that solves the equation. That is the **general solution**.",
          cue: "pairs:4",
        },
      ],
    },
    {
      id: "arch",
      title: "The surface through a curve",
      lines: [
        {
          say: "Exams often give a curve too. The surface has to go through it, like our threads through the arch.",
          cue: "threads:arch",
          formula: "x = 0, \\quad z = 4 - y^2",
        },
        {
          say: "Write both constants for the points of the curve. Here x is zero, so they get very short.",
          text: "Write both constants for the points of the curve. Here $x = 0$, so they get very short.",
          cue: "arch:2",
        },
        {
          say: "Now find how the second constant depends on the first one, without x, y or z.",
          text: "Now find how $c_2$ depends on $c_1$, without $x$, $y$ or $z$.",
          cue: "arch:3",
        },
        {
          say: "Last, put back what the two constants stand for. This is the only surface through the arch.",
          cue: "arch:4",
        },
      ],
      stop: {
        question:
          "$c_1 = y - 3x$ and $c_2 = z - x$. Which surface goes through the line $x = 0$, $z = 5y$?",
        say: "Here are two constants, and a line. Which surface goes through this line?",
        choices: [
          "$z = 5y + x$",
          "$z = 5y - 15x$",
          "$z = 5y - 14x$",
          "$z = 5y - 2x$",
        ],
        answer: 2,
        because:
          "On the line $c_1 = y$ and $c_2 = 5y$, so $c_2 = 5c_1$. That is $z - x = 5(y - 3x)$, and so $z = 5y - 14x$.",
      },
    },
    {
      id: "multipliers",
      title: "Multipliers",
      lines: [
        {
          say: "In this equation, no two fractions go together. Each one holds a letter too many.",
          cue: "multipliers:1",
          formula: "(z - 2y)p + (2x - z)q = y - x",
        },
        {
          say: "But you may multiply above and below, and add. Look for l, m and n that make the sum below zero.",
          text: "But you may multiply above and below, and add. Look for $l$, $m$ and $n$ that make the sum below zero.",
          cue: "multipliers:2",
        },
        {
          say: "Then the sum above is zero too, and you integrate it. One, one, two works here.",
          cue: "multipliers:3",
        },
        {
          say: "x, y, z works as well. So we have two constants, and phi of both is the solution.",
          text: "$x, y, z$ works as well. So we have two constants, and $\\varphi$ of both is the solution.",
          cue: "multipliers:4",
          formula: "\\varphi(c_1, c_2) = 0",
        },
        {
          say: "You can see it, too. The first is a plane, and the second a sphere. They cut in a circle, so here each thread is a circle.",
          cue: "circle:sphere,plane,axis,thread",
        },
      ],
      stop: {
        question:
          "$P = x(y - z)$, $Q = y(z - x)$, $R = z(x - y)$. The multipliers 1, 1, 1 give 0. Which others do?",
        say: "Look at P, Q and R. The multipliers one, one, one give zero. Which others do?",
        choices: [
          "$\\dfrac1x, \\dfrac1y, \\dfrac1z$",
          "$x, y, z$",
          "$y, z, x$",
          "$1, -1, 0$",
        ],
        answer: 0,
        because:
          "$\\dfrac Px + \\dfrac Qy + \\dfrac Rz = (y - z) + (z - x) + (x - y) = 0$. Integrated, this gives $xyz = c$.",
      },
    },
    {
      id: "tricks",
      title: "Which way to take",
      lines: [
        {
          say: "Look for a simple pair first. If a third letter is left, take it out with the constant you already have.",
          cue: "tricks:2",
          formula: "",
        },
        {
          say: "Then try multipliers: small numbers, then x, y, z, then one over them.",
          text: "Then try multipliers: small numbers, then $x, y, z$, then one over them.",
          cue: "tricks:4",
        },
        {
          say: "If nothing gives zero, take differences. Often the same difference stands below too, and you get logarithms.",
          cue: "tricks:5",
          formula: "\\dfrac{d(x - y)}{P - Q} = \\dfrac{d(y - z)}{Q - R}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name P, Q and R with their signs, and write the auxiliary equations.",
          text: "Name $P$, $Q$ and $R$ with their signs, and write the auxiliary equations.",
          cue: "write:2",
        },
        {
          say: "Say which fractions or multipliers you take, and find two constants.",
          cue: "write:3",
        },
        {
          say: "Write phi of u and v equals zero, and say that phi is arbitrary.",
          text: "Write $\\varphi(u, v) = 0$, and say that $\\varphi$ is arbitrary.",
          cue: "write:4",
        },
        {
          say: "If a curve is given, go on, and find the one surface through it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([2, 3, 4]);
    const [a, b, c] = rand.of([
      [2, 3, 4],
      [3, 1, 2],
      [4, 1, 3],
    ]);
    const [m, r, x, y] = rand.of([
      [2, 3, 1, 4],
      [3, 1, 2, 5],
      [1, 4, 2, 5],
    ]);
    const z = r * x + (y - m * x) ** 2;
    const [fade, t, top] = rand.of([
      [0.1, 5, 50],
      [0.05, 20, 80],
      [0.2, 10, 60],
    ]);
    const v = rand.of([2, 3]);
    return [
      sort(
        rand,
        "Which of these are linear in $p$ and $q$, so that Lagrange's method works?",
        {
          Linear: ["$x^2p + zq = y$", "$p + 3q = z^2$", "$yp = xq + 1$"],
          "Not linear": ["$pq = z$", "$p^2 + q = x$"],
        },
        "Only $p$ and $q$ count here: both in the first power, and never multiplied with each other. $P$, $Q$ and $R$ may hold $x$, $y$ and $z$ in any way.",
      ),
      choice(
        rand,
        `$xp + ${k}yq = R$. What do the first two fractions give?`,
        [
          `$\\dfrac{y}{x^${k}} = c_1$`,
          `$x^${k}y = c_1$`,
          `$y - ${k}x = c_1$`,
          `$\\dfrac{x}{y^${k}} = c_1$`,
        ],
        `$\\dfrac{dx}{x} = \\dfrac{dy}{${k}y}$ gives $${k}\\ln x = \\ln y$ and a constant. So $y$ over $x^${k}$ stays the same.`,
      ),
      choice(
        rand,
        `$(${times(b, "z")} - ${times(c, "y")})p + (${times(c, "x")} - ${times(a, "z")})q = ${times(a, "y")} - ${times(b, "x")}$. Which numbers are good multipliers?`,
        [
          `$${a}, ${b}, ${c}$`,
          `$${c}, ${b}, ${a}$`,
          `$${b}, ${c}, ${a}$`,
          "$1, 1, 1$",
        ],
        `$${a}P + ${b}Q + ${c}R = 0$, because each of $x$, $y$ and $z$ comes twice, with opposite signs.`,
      ),
      number(
        `The surface $p + ${times(m, "q")} = ${r}$ goes through the curve $x = 0$, $z = y^2$. How big is $z$ at $x = ${x}$, $y = ${y}$?`,
        z,
        "",
        `$c_1 = y - ${times(m, "x")}$ and $c_2 = z - ${times(r, "x")}$. On the curve $c_2 = c_1^2$, so $z = ${times(r, "x")} + (y - ${times(m, "x")})^2 = ${z}$.`,
      ),
      number(
        `Ink runs down a river and fades: $\\dfrac{\\partial C}{\\partial t} + ${v}\\dfrac{\\partial C}{\\partial x} = -${fade}\\,C$. At $t = 0$ its highest value is ${top}. How high is it at $t = ${t}$?`,
        top * Math.exp(-fade * t),
        "",
        `Along a thread $\\dfrac{dt}{1} = \\dfrac{dC}{-${fade}C}$, so $C = c_2\\,e^{-${fade}t}$. The top runs along with the speed ${v}, and is $${top}\\,e^{-${tidy(fade * t)}} = ${tidy(top * Math.exp(-fade * t))}$.`,
      ),
      order(
        rand,
        "Find the surface through a curve. What comes first?",
        [
          "Write the auxiliary equations",
          "Integrate to $u = c_1$ and $v = c_2$",
          "Put the points of the curve into $u$ and $v$",
          "Find the link between $c_1$ and $c_2$",
          "Put $u$ and $v$ back for $c_1$ and $c_2$",
        ],
        "The curve is needed only at the end. It picks one surface out of all those that solve the equation.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c] = rand.of([
        [2, 5, 3],
        [3, 2, 4],
        [0, 0, 0],
      ]);
      // The second way to ask: nothing gives zero, so it takes differences.
      if (!a)
        return {
          ask: "Find the general solution of $(y + z - x)p + (z + x - y)q = x + y - z$ with Lagrange's method.",
          guide: [
            [
              1,
              "$\\dfrac{dx}{y + z - x} = \\dfrac{dy}{z + x - y} = \\dfrac{dz}{x + y - z}$",
            ],
            [
              1,
              "Differences: each is $\\dfrac{d(x - y)}{-2(x - y)} = \\dfrac{d(y - z)}{-2(y - z)}$",
            ],
            [1, "Integrate: $\\dfrac{x - y}{y - z} = c_1$"],
            [
              1,
              "The sum: each is also $\\dfrac{d(x + y + z)}{x + y + z}$, so $(x - y)(x + y + z)^2 = c_2$",
            ],
            [
              1,
              "$\\varphi\\left(\\dfrac{x - y}{y - z}, \\; (x - y)(x + y + z)^2\\right) = 0$, with $\\varphi$ arbitrary",
            ],
          ],
        };
      return {
        ask: `Define a linear partial differential equation of the first order. Then solve $(${b}z - ${c}y)p + (${c}x - ${a}z)q = ${a}y - ${b}x$.`,
        guide: [
          [
            1,
            "$Pp + Qq = R$: $p$ and $q$ come only in the first power, and are not multiplied with each other",
          ],
          [
            1,
            `$\\dfrac{dx}{${b}z - ${c}y} = \\dfrac{dy}{${c}x - ${a}z} = \\dfrac{dz}{${a}y - ${b}x}$`,
          ],
          [
            1,
            `Multipliers $${a}, ${b}, ${c}$ give 0: $${a}x + ${b}y + ${c}z = c_1$`,
          ],
          [
            1,
            "Multipliers $x, y, z$ give 0: $x\\,dx + y\\,dy + z\\,dz = 0$, so $x^2 + y^2 + z^2 = c_2$",
          ],
          [
            1,
            `$\\varphi(${a}x + ${b}y + ${c}z, \\; x^2 + y^2 + z^2) = 0$, with $\\varphi$ arbitrary`,
          ],
        ],
      };
    },
    (rand) => {
      const k = rand.of([2, 3, 4]);
      const m = rand.of([1, 2, 5]);
      const back = k === 2 ? "y^2" : `x${k === 3 ? "" : "^2"}y^2`;
      return {
        ask: `Find the surface that satisfies $xp + yq = ${k}z$ and passes through the curve $x = 1$, $z = y^2 + ${m}$.`,
        guide: [
          [1, `$\\dfrac{dx}{x} = \\dfrac{dy}{y} = \\dfrac{dz}{${k}z}$`],
          [1, "First two: $\\dfrac yx = c_1$"],
          [1, `First and third: $\\dfrac{z}{x^${k}} = c_2$`],
          [1, `On the curve $c_1 = y$ and $c_2 = y^2 + ${m}$`],
          [1, `So $c_2 = c_1^2 + ${m}$`],
          [
            1,
            `$z = x^${k}\\left(\\dfrac{y^2}{x^2} + ${m}\\right) = ${back} + ${times(m, `x^${k}`)}$`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [
      "250c6007-0ae3-4dee-b767-71d03c577bdf",
      "ddd71354-05cf-4dbb-96da-506542987f81",
      "ff111942-6dc2-453f-86b2-a5aeb5f98c9a",
    ],
    final: [
      "a7843f32-49e5-46a0-a8b7-cc32decee6fe",
      "1c74639d-8422-4445-84db-de6bef9183ff",
      "8b15b003-5c04-46f9-8bef-3e575b7fd71c",
      "b157ac0b-4f7c-4ff4-ba95-21789239dec4",
      "e5b5f916-b96a-48ff-a9b5-d77b31fc2735",
      "f7ef0852-6785-4270-aa97-2ba8b9e759f0",
    ],
  },
};
export default lesson;
