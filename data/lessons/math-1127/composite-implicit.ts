import {
  arrow,
  box,
  circle,
  graph,
  line,
  placeIn,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { type Frame, join, mark, tidy } from "./parts-math-a";
import { ellipse, ellipseFrame, through } from "./parts-math1127-b";

const oval: Frame = ellipseFrame;
const [px, py] = placeIn(oval)(1, 2);

/** z on top, x and y below it, and t at the bottom. */
const tree: Draw = [
  line(315, 74, 195, 176, { part: "left" }),
  line(365, 74, 485, 176, { part: "right" }),
  line(195, 224, 315, 326, { part: "left" }),
  line(485, 224, 365, 326, { part: "right" }),
  circle(340, 50, 34, "z", { part: "left right" }),
  circle(170, 200, 34, "x", { part: "left" }),
  circle(510, 200, 34, "y", { part: "right" }),
  circle(340, 350, 34, "t", { part: "left right" }),
  text(225, 100, "∂z/∂x", { part: "left", at: "end", tone: "action" }),
  text(225, 304, "dx/dt", { part: "left", at: "end", tone: "action" }),
  text(455, 100, "∂z/∂y", { part: "right", at: "start", tone: "action" }),
  text(455, 304, "dy/dt", { part: "right", at: "start", tone: "action" }),
];

const lesson: Lesson = {
  id: "composite-implicit",
  course: "Math 1127",
  title: "Composite and implicit functions",
  topics: ["Differentiation of composite and implicit functions"],
  asked:
    "The bank has no Math 1127 question yet. This is standard first-year depth: a slope from an equation in x and y, or a chain rule with two paths, for 4 to 6 marks.",
  recap: "write",
  stages: {
    chain: {
      label:
        "Three boxes. x goes in, u is x squared plus one, y is u cubed. On the arrows stand the two rates, two x and three u squared.",
      draw: [
        box(10, 130, 100, 90, "x", { part: "x" }),
        box(240, 130, 190, 90, "u = x^2 + 1", { part: "u" }),
        box(550, 130, 120, 90, "y = u^3", { part: "y" }),
        arrow(110, 175, 236, 175, { part: "first", tone: "action" }),
        arrow(430, 175, 546, 175, { part: "second", tone: "action" }),
        text(172, 140, "× 2x", { part: "first", tone: "action" }),
        text(488, 140, "× 3u^2", { part: "second", tone: "action" }),
        line(60, 230, 60, 300, { part: "all" }),
        line(60, 300, 610, 300, { part: "all" }),
        arrow(610, 300, 610, 226, { part: "all" }),
        text(335, 335, "× 2x · 3u^2", { part: "all" }),
      ],
    },
    tree: {
      label:
        "A tree. z stands on top, x and y below it, and t at the bottom. Two paths lead from z to t, one through x and one through y. Each branch carries its derivative.",
      draw: tree,
    },
    two: {
      steps: [
        "$z = x^2y$, with $x = t^2$ and $y = 3t$",
        "Path through $x$: ${2xy \\cdot 2t = 12t^4}$",
        "Path through $y$: ${x^2 \\cdot 3 = 3t^4}$",
        "Add the paths: $\\dfrac{dz}{dt} = 15t^4$",
        "Check: ${z = t^4 \\cdot 3t = 3t^5}$, so $15t^4$",
      ],
    },
    oval: {
      label:
        "A slanted oval, the curve x squared plus x y plus y squared equals seven, with its tangent at the point one, two.",
      draw: [
        graph({ ...oval, xName: "x", yName: "y" }),
        join(oval, ellipse, { part: "curve" }),
        through(oval, 1, 2, -0.8, 130, { part: "tangent", tone: "action" }),
        mark(oval, 1, 2, { part: "tangent", tone: "action" }),
        text(px + 26, py - 18, "(1, 2)", {
          part: "tangent",
          tone: "action",
          at: "start",
        }),
      ],
    },
    implicit: {
      steps: [
        "$x^2 + xy + y^2 = 7$",
        "Differentiate each term: ${2x + (y + xy') + 2yy' = 0}$",
        "Collect $y'$: ${(x + 2y)\\,y' = -(2x + y)}$",
        "$y' = -\\dfrac{2x+y}{x+2y}$",
        "At $(1, 2)$: $y' = -\\dfrac{4}{5}$",
      ],
    },
    special: {
      head: ["You see", "Do this"],
      rows: [
        ["$x$ in the power, as $y = x^x$", "Take $\\ln$ of both sides first"],
        [
          "$x$ and $y$ both given by $t$",
          "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$",
        ],
        [
          "$y''$ of an implicit curve",
          "Differentiate $y'$ again, then put $y'$ in",
        ],
      ],
    },
    write: {
      steps: [
        "Chain: $\\dfrac{dy}{dx} = \\dfrac{dy}{du}\\cdot\\dfrac{du}{dx}$",
        "Two paths: $\\dfrac{dz}{dt} = \\dfrac{\\partial z}{\\partial x}\\dfrac{dx}{dt} + \\dfrac{\\partial z}{\\partial y}\\dfrac{dy}{dt}$",
        "Implicit: every $y$ gives a factor $y'$",
        "Short way: $f(x,y) = 0$ gives $\\dfrac{dy}{dx} = -\\dfrac{f_x}{f_y}$",
        "Put the point in only at the end",
      ],
    },
  },
  scenes: [
    {
      id: "chain",
      title: "A function inside a function",
      lines: [
        {
          say: "Here x makes u, and u makes y. So y is a composite function of x: one function inside another.",
          text: "Here $x$ makes $u$, and $u$ makes $y$. So $y$ is a **composite function** of $x$: one function inside another.",
          cue: "chain:x,u,y",
          formula: "y = (x^2+1)^3",
        },
        {
          say: "When x moves a little, u moves two x times as much.",
          text: "When $x$ moves a little, $u$ moves $2x$ times as much.",
          cue: "chain:x,first,u",
        },
        {
          say: "And y moves three u squared times as much as u.",
          text: "And $y$ moves $3u^2$ times as much as $u$.",
          cue: "chain:u,second,y",
        },
        {
          say: "One factor after the other: so the rates are multiplied. That is the chain rule.",
          cue: "chain:all,first,second",
          formula: "\\dfrac{dy}{dx} = 3u^2\\cdot 2x = 6x(x^2+1)^2",
        },
      ],
    },
    {
      id: "tree",
      title: "Two paths",
      lines: [
        {
          say: "Now z depends on x and y, and both depend on t. Draw it as a tree.",
          text: "Now $z$ depends on $x$ and $y$, and both depend on $t$. Draw it as a tree.",
          cue: "tree",
          formula: "",
        },
        {
          say: "A change of t reaches z on two paths. Multiply along each path.",
          text: "A change of $t$ reaches $z$ on two paths. Multiply along each path.",
          cue: "tree:left",
        },
        {
          say: "Then add the paths. The curly d means: only this letter moves.",
          text: "Then add the paths. The curly $\\partial$ means: only this letter moves.",
          cue: "tree:left,right",
          formula:
            "\\dfrac{dz}{dt} = \\dfrac{\\partial z}{\\partial x}\\dfrac{dx}{dt} + \\dfrac{\\partial z}{\\partial y}\\dfrac{dy}{dt}",
        },
        {
          say: "An example. The two paths give twelve and three, so together fifteen t to the fourth.",
          text: "An example. The two paths give $12t^4$ and $3t^4$, so together $15t^4$.",
          cue: "two:4",
          formula: "",
        },
        {
          say: "You can check it. Put x and y into z first, and then differentiate.",
          text: "You can check it. Put $x$ and $y$ into $z$ first, and then differentiate.",
          cue: "two:5",
        },
      ],
      stop: {
        question:
          "$z = xy$, with $x = \\cos t$ and $y = \\sin t$. What is $\\dfrac{dz}{dt}$?",
        say: "Here z is x times y. x is cosine t and y is sine t. What is the derivative of z by t?",
        choices: [
          "$-\\sin t\\cos t$",
          "$\\cos^2 t - \\sin^2 t$",
          "$\\cos^2 t + \\sin^2 t$",
          "$\\cos t - \\sin t$",
        ],
        answer: 1,
        because:
          "Path through $x$: $y\\cdot(-\\sin t) = -\\sin^2 t$. Path through $y$: $x\\cdot\\cos t = \\cos^2 t$. Add them.",
      },
    },
    {
      id: "implicit",
      title: "When y is hidden",
      lines: [
        {
          say: "This curve mixes x and y. We can't easily write y alone. Still, it has a slope at each point.",
          text: "This curve mixes $x$ and $y$. We can't easily write $y$ alone. Still, it has a slope at each point.",
          cue: "oval:curve",
          formula: "x^2 + xy + y^2 = 7",
        },
        {
          say: "Differentiate every term by x. But y is a function of x, so each y gives a factor y prime.",
          text: "Differentiate every term by $x$. But $y$ is a function of $x$, so each $y$ gives a factor $y'$.",
          cue: "implicit:2",
          formula: "",
        },
        {
          say: "The middle term is a product. It needs the product rule, and this is the step most students miss.",
          cue: "implicit:2",
        },
        {
          say: "Collect y prime, and divide. Only now put the point in.",
          text: "Collect $y'$, and divide. Only now put the point in.",
          cue: "implicit:5",
        },
        {
          say: "Minus four fifths. The tangent goes down, as the picture shows.",
          text: "$-\\dfrac45$. The tangent goes down, as the picture shows.",
          cue: "oval:tangent",
          formula: "y'(1,2) = -\\dfrac{4}{5}",
        },
        {
          say: "There is a short way. Bring all to one side, call it f, and use its partial derivatives.",
          text: "There is a short way. Bring all to one side, call it $f$, and use its partial derivatives.",
          cue: "oval:curve,tangent",
          formula: "\\dfrac{dy}{dx} = -\\dfrac{f_x}{f_y}",
        },
      ],
      stop: {
        question:
          "What is the derivative of $x^2y^3$ by $x$ on an implicit curve?",
        say: "What is the derivative of x squared times y cubed by x, on an implicit curve?",
        choices: [
          "$2x\\cdot 3y^2\\,y'$",
          "$2xy^3$",
          "$2xy^3 + 3x^2y^2$",
          "$2xy^3 + 3x^2y^2\\,y'$",
        ],
        answer: 3,
        because:
          "Use the product rule. $x^2$ gives $2x\\,y^3$. $y^3$ gives $3y^2\\,y'$, because $y$ is itself a function of $x$.",
      },
    },
    {
      id: "special",
      title: "Three special cases",
      lines: [
        {
          say: "When x stands in the power, take the logarithm first. Then the power comes down as a factor.",
          text: "When $x$ stands in the power, take the logarithm first. Then the power comes down as a factor.",
          cue: "special:1",
          formula: "y = x^x \\Rightarrow y' = x^x(1 + \\ln x)",
        },
        {
          say: "When both come from a third letter t, divide the two rates.",
          text: "When both come from a third letter $t$, divide the two rates.",
          cue: "special:2",
          formula: "",
        },
        {
          say: "And for the second derivative of an implicit curve, differentiate y prime once more.",
          text: "And for the second derivative of an implicit curve, differentiate $y'$ once more.",
          cue: "special:3",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Along a chain, multiply. For several paths, add.",
          cue: "write:2",
          formula: "",
        },
        {
          say: "In an implicit equation, every y brings a y prime, and products need the product rule.",
          text: "In an implicit equation, every $y$ brings a $y'$, and products need the product rule.",
          cue: "write:3",
        },
        {
          say: "Or use minus f x over f y. Don't forget the minus, and don't turn the fraction over.",
          text: "Or use $-f_x/f_y$. Don't forget the minus, and don't turn the fraction over.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const a = rand.of([1, 2]);
    const b = rand.of([1, 3]);
    const n = rand.of([2, 3]);
    const slope = 2 * a * n * (a * a + b) ** (n - 1);
    const c = rand.of([2, 3]);
    const k = rand.of([1, 5]);
    const path1 = (2 * 4 + c * 2 * k) * 4;
    const path2 = c * 4 * k;
    const [p, q] = rand.of([
      [1, 2],
      [2, 1],
      [3, 1],
      [2, 6],
    ]);
    const s = -(2 * p + q) / (p + 2 * q);
    const m = rand.of([2, 3, 4]);
    const [t, d] = rand.of([
      [1, 4],
      [1, 8],
      [2, 4],
      [2, 8],
    ]);
    return [
      number(
        `$y = (x^2 + ${b})^${n}$. What is $\\dfrac{dy}{dx}$ at $x = ${a}$?`,
        slope,
        "",
        `Outside: $${n}u${n > 2 ? `^${n - 1}` : ""}$ with $u = ${a * a + b}$. Inside: $2x = ${2 * a}$. Together $${n * (a * a + b) ** (n - 1)} \\cdot ${2 * a} = ${slope}$.`,
      ),
      number(
        `$z = x^2 + ${c}xy$, with $x = t^2$ and $y = ${k === 1 ? "" : k}t$. What is $\\dfrac{dz}{dt}$ at $t = 2$?`,
        path1 + path2,
        "",
        `At $t = 2$: $x = 4$, $y = ${2 * k}$. Path through $x$: $(2x + ${c}y)\\cdot 2t = ${path1}$. Path through $y$: $${c}x\\cdot ${k} = ${path2}$. Sum: $${path1 + path2}$.`,
      ),
      number(
        `The point $(${p}, ${q})$ lies on $x^2 + xy + y^2 = ${p * p + p * q + q * q}$. What is the slope of the tangent there? Two decimals.`,
        s,
        "",
        `$y' = -\\dfrac{2x + y}{x + 2y} = -\\dfrac{${2 * p + q}}{${p + 2 * q}} = ${tidy(s)}$.`,
      ),
      choice(
        rand,
        "$f(x, y) = 0$ defines $y$ as a function of $x$. What is $\\dfrac{dy}{dx}$?",
        [
          "$-\\dfrac{f_x}{f_y}$",
          "$\\dfrac{f_x}{f_y}$",
          "$-\\dfrac{f_y}{f_x}$",
          "$f_x + f_y$",
        ],
        "On the curve $f$ stays 0, so $f_x + f_y\\,y' = 0$. Solve this for $y'$.",
      ),
      choice(
        rand,
        `What is the derivative of $y = x^{${m}x}$ for $x > 0$?`,
        [
          `$${m}x^{${m}x}(1 + \\ln x)$`,
          `$${m}x\\cdot x^{${m}x-1}$`,
          `$${m}x^{${m}x}\\ln x$`,
          `$x^{${m}x}(1 + \\ln x)$`,
        ],
        `$\\ln y = ${m}x\\ln x$. Then $\\dfrac{y'}{y} = ${m}\\ln x + ${m}$. Multiply by $y$. The power rule does not work, because the power is not constant.`,
      ),
      number(
        `$x = t^2$ and $y = t^3 + ${d}t$. What is $\\dfrac{dy}{dx}$ at $t = ${t}$?`,
        (3 * t * t + d) / (2 * t),
        "",
        `$\\dfrac{dy/dt}{dx/dt} = \\dfrac{3t^2 + ${d}}{2t} = \\dfrac{${3 * t * t + d}}{${2 * t}} = ${tidy((3 * t * t + d) / (2 * t))}$.`,
      ),
      sort(
        rand,
        "Which method fits each function best?",
        {
          "Take $\\ln$ first": ["$y = x^{\\sin x}$", "$y = (\\cos x)^x$"],
          "Implicit differentiation": ["$x^3 + y^3 = 5xy$", "$y + e^y = x$"],
          "Plain chain rule": ["$y = \\sin(x^2)$", "$y = e^{\\cos x}$"],
        },
        "Take logarithms when $x$ is in the base and in the power. Go implicit when $y$ can't be written alone.",
      ),
      order(
        rand,
        "Find a formula for the slope of an implicit curve, and then its value at a point. What comes first?",
        [
          "Differentiate both sides by $x$",
          "Bring all terms with $y'$ to one side",
          "Divide, so that $y'$ stands alone",
          "Put the numbers of the point in",
        ],
        "The equation has to be differentiated before there is any $y'$. The formula holds at every point of the curve, so the numbers of one point come last.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [c, x, y] = rand.of([
        [9, 2, 4],
        [18, 4, 8],
        [9, 4, 2],
      ]);
      const top = c * y - 3 * x * x;
      const below = 3 * y * y - c * x;
      return {
        ask: `Find $\\dfrac{dy}{dx}$ for the curve $x^3 + y^3 = ${c}xy$, and the equation of its tangent at $(${x}, ${y})$.`,
        guide: [
          [
            2,
            `$3x^2 + 3y^2y' = ${c}(y + xy')$, with the product rule on the right`,
          ],
          [1, `$y' = \\dfrac{${c}y - 3x^2}{3y^2 - ${c}x}$`],
          [
            1,
            `At $(${x}, ${y})$: $y' = \\dfrac{${top}}{${below}} = ${tidy(top / below)}$`,
          ],
          [1, `Tangent: $y - ${y} = ${tidy(top / below)}\\,(x - ${x})$`],
        ],
      };
    },
    () => ({
      ask: "$z = f(x, y)$ with $x = r\\cos\\theta$ and $y = r\\sin\\theta$. Show that $\\left(\\dfrac{\\partial z}{\\partial r}\\right)^2 + \\dfrac{1}{r^2}\\left(\\dfrac{\\partial z}{\\partial\\theta}\\right)^2 = \\left(\\dfrac{\\partial z}{\\partial x}\\right)^2 + \\left(\\dfrac{\\partial z}{\\partial y}\\right)^2$.",
      guide: [
        [
          1,
          "Two paths each: $z_r = z_xx_r + z_yy_r$ and $z_\\theta = z_xx_\\theta + z_yy_\\theta$",
        ],
        [1, "$z_r = z_x\\cos\\theta + z_y\\sin\\theta$"],
        [1, "$\\dfrac{1}{r}z_\\theta = -z_x\\sin\\theta + z_y\\cos\\theta$"],
        [
          2,
          "Square and add. The mixed terms cancel, and $\\cos^2\\theta + \\sin^2\\theta = 1$ gives the result",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};

export default lesson;
