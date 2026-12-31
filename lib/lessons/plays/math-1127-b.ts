import { graph, line, path, placeIn, text } from "../draw";
import type { Play } from "../types";
import {
  join,
  mark,
  tidy,
  type Frame,
} from "@/data/lessons/math-1127/parts-math-a";
import {
  arc3,
  arrow3,
  axes3,
  corner,
  ellipse,
  ellipseFrame,
  hatch,
  hump,
  HUMP_MEAN,
  humpFrame,
  join3,
  mark3,
  onEllipse,
  spot,
  through,
  type Point3,
  type Space,
} from "@/data/lessons/math-1127/parts-math1127-b";

const near = (a: number, b: number, room: number) => Math.abs(a - b) < room;

// ---- How good are the first n terms of e^x? --------------------------------

/** The first n terms of the series of e^x: up to the power n - 1. */
function firstTerms(x: number, n: number) {
  let sum = 0;
  let one = 1;
  for (let i = 0; i < n; i++) {
    sum += one;
    one *= x / (i + 1);
  }
  return { sum, next: one };
}
const gapOf = (x: number, n: number) => Math.exp(x) - firstTerms(x, n).sum;
/** The Lagrange form, with the worst place between 0 and x. */
const limitOf = (x: number, n: number) => firstTerms(x, n).next * Math.exp(x);

const remainders: Play = {
  knobs: [
    { id: "x", name: "Place x", from: 0.2, to: 2.5, step: 0.1, start: 2 },
    { id: "n", name: "Terms n", from: 1, to: 9, step: 1, start: 2 },
  ],
  goals: [
    {
      ask: "Use only three terms. Bring the gap below 0.05, but keep $x$ at 0.5 or more.",
      hint: "Set $n = 3$. The series is best close to zero, so make $x$ smaller.",
      done: ({ x, n }) => n === 3 && x > 0.49 && gapOf(x, n) < 0.05,
    },
    {
      ask: "Now go to $x = 2$ or further, and bring the gap below 0.1.",
      hint: "Far from zero, only more terms help. Raise $n$ one by one.",
      done: ({ x, n }) => x > 1.99 && gapOf(x, n) < 0.1,
    },
    {
      ask: "How many terms give $e$ itself with an error surely below 0.001? Find the smallest $n$.",
      hint: "$e = e^1$, so set $x = 1$. Look at the limit from Lagrange, not only at the gap.",
      done: ({ x, n }) => near(x, 1, 0.01) && n === 7,
    },
  ],
  show: ({ x, n }) => {
    const frame: Frame = {
      at: [60, 40, 560, 320],
      x: [0, 2.7],
      y: [0, 13],
      xMarks: [1, 2],
      yMarks: [5, 10],
    };
    const { sum } = firstTerms(x, n);
    const small = (value: number) =>
      value < 0.00005 ? "below 0.0001" : tidy(value, 4);
    return {
      label: `The curve e to the x, and the sum of the first ${n} terms of its series. At x = ${tidy(x)} the gap between them is ${small(gapOf(x, n))}.`,
      draw: [
        graph({
          ...frame,
          curves: [
            { f: Math.exp, to: 2.55 },
            {
              f: (t) => firstTerms(t, n).sum,
              to: 2.55,
              tone: "action",
              dashed: true,
            },
          ],
        }),
        join(
          frame,
          [
            [x, 0],
            [x, sum],
          ],
          { tone: "soft", dashed: true },
        ),
        join(frame, [
          [x, sum],
          [x, Math.exp(x)],
        ]),
        mark(frame, x, Math.exp(x)),
        mark(frame, x, sum, { tone: "action" }),
        text(110, 70, "e^x", { at: "start" }),
        text(110, 112, n === 1 ? "1 term" : `${n} terms`, {
          at: "start",
          tone: "action",
        }),
      ],
      read: [
        ["e^x", tidy(Math.exp(x), 4)],
        ["Sum", tidy(sum, 4)],
        ["Gap", small(gapOf(x, n))],
        ["Lagrange: at most", small(limitOf(x, n))],
      ],
    };
  },
};

// ---- Around the oval -------------------------------------------------------

const slopes = (angle: number) => {
  const [x, y] = onEllipse(angle);
  return { x, y, fx: 2 * x + y, fy: x + 2 * y };
};

const implicit: Play = {
  knobs: [
    {
      id: "angle",
      name: "Direction of P",
      from: 0,
      to: 360,
      step: 1,
      start: 20,
      unit: "°",
    },
  ],
  goals: [
    {
      ask: "Find a point where the tangent is level.",
      hint: "$y' = -f_x/f_y$ is zero when $f_x = 0$. Watch $f_x$.",
      done: ({ angle }) => Math.abs(slopes(angle).fx) < 0.1,
    },
    {
      ask: "Find a point where the tangent is upright.",
      hint: "There $y'$ has no value, because $f_y = 0$.",
      done: ({ angle }) => Math.abs(slopes(angle).fy) < 0.1,
    },
    {
      ask: "Find a point where the slope is $-1$.",
      hint: "Then $f_x$ and $f_y$ are equal, so $x = y$.",
      done: ({ angle }) => {
        const { fx, fy } = slopes(angle);
        return near(fx / fy, 1, 0.03);
      },
    },
  ],
  show: ({ angle }) => {
    const { x, y, fx, fy } = slopes(angle);
    const place = placeIn(ellipseFrame);
    const [px, py] = place(x, y);
    const [ox, oy] = place(0, 0);
    const upright = Math.abs(fy) < 0.1;
    const long = Math.hypot(fx, fy);
    // The tangent is perpendicular to (f_x, f_y). One step is as long up.
    const [dx, dy] = [(-fy / long) * 90, (-fx / long) * 90];
    const out = Math.hypot(px - ox, py - oy);
    return {
      label: `The oval x squared plus x y plus y squared equals 7, with the tangent at the point ${tidy(x)}, ${tidy(y)}.`,
      draw: [
        graph(ellipseFrame),
        join(ellipseFrame, ellipse),
        line(px - dx, py - dy, px + dx, py + dy, { tone: "action" }),
        mark(ellipseFrame, x, y, { tone: "action" }),
        text(
          px - ((px - ox) / out) * 32,
          // Beside the x axis, not on it.
          Math.abs(py - oy) < 26
            ? py + (py > oy ? 22 : -22)
            : py - ((py - oy) / out) * 32,
          "P",
          { tone: "action" },
        ),
      ],
      read: [
        ["P", `(${tidy(x)}, ${tidy(y)})`],
        ["f_x = 2x + y", tidy(fx)],
        ["f_y = x + 2y", tidy(fy)],
        ["Slope", upright ? "upright" : tidy(-fx / fy)],
      ],
    };
  },
};

// ---- The box from a sheet --------------------------------------------------

const boxOf = (x: number) => x * (12 - 2 * x) ** 2;

const box: Play = {
  knobs: [
    { id: "x", name: "Cut x", from: 0.2, to: 5.8, step: 0.1, start: 4.5 },
  ],
  goals: [
    {
      ask: "The sheet is 12 by 12. Cut the corners so that the box holds the most.",
      hint: "At the top of the curve the tangent is level: $V' = 12(6-x)(2-x) = 0$.",
      done: ({ x }) => boxOf(x) > 127.9,
    },
    {
      ask: "You need a volume of 100. Make a low box for it.",
      hint: "Go to the left of the top, and read the volume.",
      done: ({ x }) => x < 2 && near(boxOf(x), 100, 1),
    },
    {
      ask: "Find another cut with the same volume of about 100.",
      hint: "A curve with a top has most heights twice. Look to the right of the top.",
      done: ({ x }) => x > 2 && near(boxOf(x), 100, 1),
    },
  ],
  show: ({ x }) => {
    const frame: Frame = {
      at: [400, 90, 240, 230],
      x: [0, 6],
      y: [0, 140],
      xMarks: [2, 6],
    };
    const [left, top, side] = [30, 66, 270];
    const cut = (x / 12) * side;
    const rest = side - 2 * cut;
    return {
      label: `A sheet of 12 by 12 with squares of ${tidy(x)} cut from its corners. Beside it, the volume of the box for every cut. Here it is ${tidy(boxOf(x), 1)}.`,
      draw: [
        path(
          `M${left + cut} ${top}h${rest}v${cut}h${cut}v${rest}h${-cut}v${cut}h${-rest}v${-cut}h${-cut}v${-rest}h${cut}z`,
        ),
        path(`M${left + cut} ${top + cut}h${rest}v${rest}h${-rest}z`, {
          dashed: true,
          tone: "action",
        }),
        [0, side - cut].flatMap((dx) =>
          [0, side - cut].map((dy) =>
            path(`M${left + dx} ${top + dy}h${cut}v${cut}h${-cut}z`, {
              tone: "soft",
              dashed: true,
            }),
          ),
        ),
        text(left + cut / 2, top - 26, "x"),
        graph({ ...frame, curves: [{ f: boxOf }] }),
        text(400, 40, "Volume"),
        mark(frame, x, boxOf(x), { tone: "action" }),
        through(frame, x, boxOf(x), 12 * (6 - x) * (2 - x), 46, {
          tone: "action",
        }),
      ],
      read: [
        ["Height", tidy(x)],
        ["Base", `${tidy(12 - 2 * x)} × ${tidy(12 - 2 * x)}`],
        ["Volume", tidy(boxOf(x), 1)],
      ],
    };
  },
};

// ---- Tangent and normal of y^2 = 4x ----------------------------------------

const lengths: Play = {
  knobs: [
    { id: "x", name: "x of P", from: 0.5, to: 4, step: 0.05, start: 3.2 },
  ],
  goals: [
    {
      ask: "Make the subtangent 4 long.",
      hint: "$T$ lies as far left of zero as $M$ lies right of it. So the subtangent is $2x$.",
      done: ({ x }) => near(x, 2, 0.03),
    },
    {
      ask: "Make a tangent of $45^\\circ$.",
      hint: "Its slope has to be 1. On $y^2 = 4x$ the slope is $2/y$.",
      done: ({ x }) => near(x, 1, 0.03),
    },
    {
      ask: "Make the normal from $P$ to $G$ 4 long. Does the subnormal change?",
      hint: "The subnormal is always 2. So $PG^2 = y^2 + 4 = 4x + 4$.",
      done: ({ x }) => near(x, 3, 0.03),
    },
  ],
  show: ({ x }) => {
    const frame: Frame = {
      at: [60, 60, 546, 252],
      x: [-5, 8],
      y: [0, 6],
    };
    const y = 2 * Math.sqrt(x);
    const at = placeIn(frame);
    const [P, T, M, G] = [at(x, y), at(-x, 0), at(x, 0), at(x + 2, 0)];
    const low = T[1];
    const reach = Math.min(8, 6 / (1 / Math.sqrt(x)) - x);
    return {
      label: `The curve y squared equals 4 x. The tangent at P meets the axis at T, the normal meets it at G, and M is below P. T M is ${tidy(2 * x)} and M G is 2.`,
      draw: [
        graph({
          ...frame,
          curves: [{ f: (t) => 2 * Math.sqrt(Math.max(0, t)), from: 0 }],
        }),
        join(
          frame,
          [
            [-x, 0],
            [reach, (reach + x) / Math.sqrt(x)],
          ],
          { tone: "action" },
        ),
        join(frame, [
          [x, y],
          [x + 2, 0],
        ]),
        corner(P, T, G),
        join(
          frame,
          [
            [x, 0],
            [x, y],
          ],
          { dashed: true, tone: "soft" },
        ),
        mark(frame, x, y),
        text(P[0] - (x < 0.9 ? 40 : 14), P[1] - 28, "P"),
        text(T[0], low + 28, "T"),
        text(M[0], low + 28, "M"),
        text(G[0], low + 28, "G"),
        line(T[0], low + 56, M[0] - 4, low + 56, { tone: "action" }),
        line(M[0] + 4, low + 56, G[0], low + 56),
      ],
      read: [
        ["Slope at P", tidy(1 / Math.sqrt(x))],
        ["Subtangent TM", tidy(2 * x)],
        ["Subnormal MG", "2"],
        ["Normal PG", tidy(Math.sqrt(4 * x + 4))],
      ],
    };
  },
};

// ---- The circle that fits a sine wave --------------------------------------

/** The curvature of sin x, with the sign of its second derivative. */
const bend = (x: number) => -Math.sin(x) / (1 + Math.cos(x) ** 2) ** 1.5;

const curvature: Play = {
  knobs: [
    { id: "x", name: "Place x", from: 0.1, to: 6.2, step: 0.05, start: 0.5 },
  ],
  goals: [
    {
      ask: "Find a place where the curve $y = \\sin x$ bends the most.",
      hint: "There the circle is the smallest. Look at a top or at a bottom.",
      done: ({ x }) => Math.abs(bend(x)) > 0.99,
    },
    {
      ask: "Find the place where it does not bend at all.",
      hint: "Between bending down and bending up, $y'' = 0$. That is a point of inflection.",
      done: ({ x }) => Math.abs(bend(x)) < 0.02,
    },
    {
      ask: "Find a place where the curve is concave up, and the circle has the radius 2.",
      hint: "Concave up is right of the middle. Then move a little away from the bottom.",
      done: ({ x }) => bend(x) > 0 && near(1 / bend(x), 2, 0.12),
    },
  ],
  show: ({ x }) => {
    // One step is as long up as to the right, or the circle is no circle.
    const frame: Frame = {
      at: [40, 100, 600, 206.25],
      x: [0, 6.4],
      y: [-1.1, 1.1],
      xMarks: [[Math.PI, "π"]],
    };
    const k = bend(x);
    const y = Math.sin(x);
    const flat = Math.abs(k) < 0.02;
    const place = placeIn(frame);
    const turn = Math.atan(Math.cos(x));
    const r = 1 / k;
    const [cx, cy] = [x - r * Math.sin(turn), y + r * Math.cos(turn)];
    // A big circle is only drawn near its point.
    const wide = Math.min(Math.PI, 3.4 * Math.abs(k));
    let pen = "M";
    let d = "";
    for (let i = -60; i <= 60; i++) {
      const a = turn + (Math.sign(k) * wide * i) / 60;
      const [px, py] = place(cx + r * Math.sin(a), cy - r * Math.cos(a));
      if (py < -8 || py > 412 || px < 4 || px > 676) {
        pen = "M";
        continue;
      }
      d += `${pen}${px} ${py}`;
      pen = "L";
    }
    const [mx, my] = place(cx, cy);
    const seen = !flat && my > 0 && my < 405 && mx > 12 && mx < 668;
    return {
      label: flat
        ? `The curve sin x. At x = ${tidy(x)} it is almost straight, so only its tangent is drawn.`
        : `The curve sin x with the circle that fits it at x = ${tidy(x)}. Its radius is ${tidy(Math.abs(r))}, and it lies ${k > 0 ? "above" : "below"} the curve.`,
      draw: [
        graph({ ...frame, curves: [{ f: Math.sin, to: 2 * Math.PI }] }),
        flat
          ? through(frame, x, y, Math.cos(x), 150, { tone: "action" })
          : path(d, { tone: "action" }),
        seen
          ? [
              join(
                frame,
                [
                  [cx, cy],
                  [x, y],
                ],
                { tone: "soft", dashed: true },
              ),
              mark(frame, cx, cy, { tone: "soft" }),
            ]
          : [],
        mark(frame, x, y, { tone: "action" }),
      ],
      read: [
        ["y''", tidy(-Math.sin(x))],
        ["Radius", flat ? "very big" : tidy(Math.abs(r))],
        ["Curvature", tidy(Math.abs(k))],
        ["It is", flat ? "straight" : k > 0 ? "concave up" : "concave down"],
      ],
    };
  },
};

// ---- An area that grows, and its slope -------------------------------------

const height = (x: number) => x * x - 4 * x + 3;
const grown = (x: number) => (x * (x - 3) ** 2) / 3;

const theorem: Play = {
  knobs: [{ id: "x", name: "End x", from: 0, to: 4.2, step: 0.05, start: 0.4 }],
  goals: [
    {
      ask: "Move $x$ until the area $A$ stops growing for the first time.",
      hint: "$A' = f$. So $A$ stops where $f$ crosses zero.",
      done: ({ x }) => x < 2 && Math.abs(height(x)) < 0.05,
    },
    {
      ask: "Go on until the area above and the area below cancel.",
      hint: "Below the axis the area counts as negative. Watch for $A = 0$.",
      done: ({ x }) => x > 2 && grown(x) < 0.005,
    },
    {
      ask: "Go further right, until $A$ grows with the slope 1.",
      hint: "The slope of $A$ is the height of $f$. Solve $x^2 - 4x + 3 = 1$.",
      done: ({ x }) => x > 3 && near(height(x), 1, 0.1),
    },
  ],
  show: ({ x }) => {
    const upper: Frame = {
      at: [80, 34, 520, 150],
      x: [0, 4.4],
      y: [-1.2, 4],
    };
    const lower: Frame = {
      at: [80, 250, 520, 116],
      x: [0, 4.4],
      y: [0, 2.1],
      xMarks: [1, 2, 3, 4],
    };
    const [px, py] = placeIn(upper)(x, height(x));
    const [, qy] = placeIn(lower)(x, grown(x));
    return {
      label: `Above, the curve f of x with the area from zero to x = ${tidy(x)}. Below, that area as its own curve A. A is ${tidy(grown(x))}, and its slope is ${tidy(height(x))}, the height of f.`,
      draw: [
        x > 0 ? hatch(upper, height, 0, x, { gap: 9 }) : [],
        graph({ ...upper, curves: [{ f: height, to: 4.2 }] }),
        graph({
          ...lower,
          curves: [{ f: grown, to: 4.2, tone: "action" }],
        }),
        line(px, py, px, qy, { dashed: true, tone: "soft" }),
        mark(upper, x, height(x)),
        mark(lower, x, grown(x), { tone: "action" }),
        through(lower, x, grown(x), height(x), 48),
        text(44, 34, "f"),
        text(44, 250, "A", { tone: "action" }),
      ],
      read: [
        ["Height f(x)", tidy(height(x))],
        ["Area A(x)", tidy(grown(x))],
        ["Slope of A", tidy(height(x))],
      ],
    };
  },
};

// ---- A rectangle as big as the wave ----------------------------------------

const level: Play = {
  knobs: [{ id: "c", name: "Place ξ", from: 0, to: 4, step: 0.05, start: 0.3 }],
  goals: [
    {
      ask: "Take the height of the curve at $\\xi$, and make the rectangle as big as the area under the curve. Stay in the left half.",
      hint: "The rectangle has the area $4 f(\\xi)$. It has to reach $14.67$.",
      done: ({ c }) => c < 2 && near(hump(c), HUMP_MEAN, 0.04),
    },
    {
      ask: "Find a second $\\xi$ that does the same.",
      hint: "The curve is the same on both sides of $x = 2$.",
      done: ({ c }) => c > 2 && near(hump(c), HUMP_MEAN, 0.04),
    },
    {
      ask: "Now make the biggest rectangle that a height of the curve can give.",
      hint: "Use the greatest value $M$. The area under the curve is always less than $M(b-a)$.",
      done: ({ c }) => hump(c) > 4.995,
    },
  ],
  show: ({ c }) => {
    const place = placeIn(humpFrame);
    const [left, floor] = place(0, 0);
    const [right, top] = place(4, hump(c));
    return {
      label: `The curve 1 plus 4 x minus x squared from 0 to 4, with the area below it. A rectangle has the height of the curve at ${tidy(c)}. Its area is ${tidy(4 * hump(c))}, and the area under the curve is 14.67.`,
      draw: [
        hatch(humpFrame, hump, 0, 4, { gap: 18 }),
        graph({
          ...humpFrame,
          xMarks: [2, 4],
          curves: [{ f: hump, to: 4 }],
        }),
        path(`M${left} ${floor}V${top}H${right}V${floor}`, {
          tone: "action",
        }),
        join(
          humpFrame,
          [
            [c, 0],
            [c, hump(c)],
          ],
          { tone: "action", dashed: true },
        ),
        mark(humpFrame, c, hump(c), { tone: "action" }),
      ],
      read: [
        ["Height f(ξ)", tidy(hump(c))],
        ["Rectangle", tidy(4 * hump(c))],
        ["Under the curve", "14.67"],
      ],
    };
  },
};

// ---- A point on the line AB ------------------------------------------------

const A: Point3 = [3, 1, 4];
const B: Point3 = [1, 4, -2];
/** From A at t = 0 to B at t = 1, and beyond. AB is 7 long. */
const onAB = (t: number): Point3 => [3 - 2 * t, 1 + 3 * t, 4 - 6 * t];

const section: Play = {
  knobs: [
    {
      id: "t",
      name: "Way from A",
      from: -0.4,
      to: 1.4,
      step: 0.01,
      start: 0.2,
    },
  ],
  goals: [
    {
      ask: "Put $R$ in the middle of $AB$.",
      hint: "Then $AR$ and $RB$ are equal, and each coordinate is a mean.",
      done: ({ t }) => near(t, 0.5, 0.012),
    },
    {
      ask: "Find where the line goes through the plane $z = 0$. Which ratio is it?",
      hint: "Move $R$ until its last coordinate is about zero. $AR$ is then twice $RB$.",
      done: ({ t }) => Math.abs(onAB(t)[2]) < 0.05,
    },
    {
      ask: "Now divide $AB$ from outside, in the ratio $5:1$.",
      hint: "Go past $B$, until $AR$ is five times $RB$.",
      done: ({ t }) => t > 1 && near(t, 1.25, 0.012),
    },
  ],
  show: ({ t }) => {
    const space: Space = { at: [270, 196], unit: 36 };
    const R = onAB(t);
    const place = spot(space);
    const beside = (point: Point3, words: string, action = false) => {
      const [x, y] = place(point);
      return text(x + (action ? 26 : -26), y + (action ? -12 : 14), words, {
        tone: action ? "action" : "ink",
      });
    };
    const [ar, rb] = [Math.abs(t) * 7, Math.abs(1 - t) * 7];
    const side =
      rb < 0.01 || ar < 0.01
        ? "at an end"
        : t > 0 && t < 1
          ? "inside"
          : "outside";
    return {
      label: `The line from A 3, 1, 4 to B 1, 4, minus 2, with the floor z = 0. R is at ${R.map((one) => tidy(one)).join(", ")}, ${side === "at an end" ? "at an end of A B" : `${side} A B`}.`,
      draw: [
        axes3(space, [4.4, 7.4, 4.6], { tone: "soft" }),
        join3(
          space,
          [
            [4, 0, 0],
            [4, 6.4, 0],
            [0, 6.4, 0],
          ],
          { tone: "soft", dashed: true },
        ),
        join3(space, [onAB(-0.4), onAB(1.4)], { tone: "soft", dashed: true }),
        join3(space, [A, B]),
        join3(space, [A, R], { tone: "action" }),
        mark3(space, A),
        mark3(space, B),
        mark3(space, R, { tone: "action" }),
        beside(A, "A"),
        beside(B, "B"),
        beside(R, "R", true),
      ],
      read: [
        ["R", `(${R.map((one) => tidy(one)).join(", ")})`],
        ["AR", tidy(ar)],
        ["RB", tidy(rb)],
        ["AR : RB", rb < 0.01 ? "no value" : `${tidy(ar / rb)} : 1`],
        ["R is", side],
      ],
    };
  },
};

// ---- Three angles that depend on each other --------------------------------

const degrees = (cos: number) => (Math.acos(cos) * 180) / Math.PI;
/** The third cosine, or nothing when no line has the other two. */
function third(alpha: number, beta: number) {
  const [l, m] = [alpha, beta].map((one) => Math.cos((one * Math.PI) / 180));
  const rest = 1 - l * l - m * m;
  // 30 and 60 degrees leave exactly nothing, but not in a computer.
  if (rest < -1e-9) return { l, m };
  const n = Math.sqrt(Math.max(0, rest));
  return { l, m, n: n < 1e-6 ? 0 : n };
}

const directions: Play = {
  knobs: [
    {
      id: "alpha",
      name: "Angle α with x",
      from: 0,
      to: 180,
      step: 1,
      start: 75,
      unit: "°",
    },
    {
      id: "beta",
      name: "Angle β with y",
      from: 0,
      to: 180,
      step: 1,
      start: 50,
      unit: "°",
    },
  ],
  goals: [
    {
      ask: "Make all three angles equal, within one degree.",
      hint: "Then $3l^2 = 1$, so each cosine is $0.577$.",
      done: ({ alpha, beta }) => {
        const { n } = third(alpha, beta);
        if (n === undefined) return false;
        const all = [alpha, beta, degrees(n)];
        return Math.max(...all) - Math.min(...all) < 1.01;
      },
    },
    {
      ask: "Lay the line flat into the $xy$ plane, so that $\\gamma = 90^\\circ$.",
      hint: "Then $n = 0$ and $l^2 + m^2 = 1$. Try two angles that add up to $90^\\circ$.",
      done: ({ alpha, beta }) => third(alpha, beta).n === 0,
    },
    {
      ask: "Find two angles that no line can have together.",
      hint: "$l^2 + m^2$ may not be more than 1. Make both angles small.",
      done: ({ alpha, beta }) => third(alpha, beta).n === undefined,
    },
  ],
  show: ({ alpha, beta }) => {
    const { l, m, n } = third(alpha, beta);
    const space: Space = { at: [310, 236], unit: 62 };
    const O: Point3 = [0, 0, 0];
    const read: [string, string][] = [
      ["l² + m²", tidy(l * l + m * m, 4)],
      ["n²", n === undefined ? "negative" : tidy(n * n, 4)],
      ["γ", n === undefined ? "no such line" : `${tidy(degrees(n), 1)}°`],
    ];
    const axes = axes3(space, [3.4, 3.8, 3.5]);
    if (n === undefined)
      return {
        label: `The three axes without a line. No line can make ${alpha} degrees with the x axis and ${beta} degrees with the y axis.`,
        draw: [axes, text(500, 90, "No such line", { tone: "action" })],
        read,
      };
    const P: Point3 = [3 * l, 3 * m, 3 * n];
    const foot: Point3 = [P[0], P[1], 0];
    return {
      label: `A line from the origin that makes ${alpha} degrees with the x axis, ${beta} degrees with the y axis and ${tidy(degrees(n), 1)} degrees with the z axis.`,
      draw: [
        axes,
        join3(space, [O, foot, P], { tone: "soft", dashed: true }),
        arc3(space, [1, 0, 0], P, 1, { tone: "soft" }),
        arc3(space, [0, 1, 0], P, 1.25, { tone: "soft" }),
        arc3(space, [0, 0, 1], P, 1.5, { tone: "soft" }),
        arrow3(space, O, P, { tone: "action" }),
      ],
      read,
    };
  },
};

// ---- A line goes through a plane -------------------------------------------

const onLine = (r: number): Point3 => [2 + r, 5 + 2 * r, 2 + r];
/** What x + 2y + 2z - 9 gives: three times the distance, with a sign. */
const over = (r: number) => 7 * r + 7;

const meeting: Play = {
  knobs: [
    { id: "r", name: "Number r", from: -3, to: 1, step: 0.05, start: 0.4 },
  ],
  goals: [
    {
      ask: "Move the point along the line until it lies in the plane $x + 2y + 2z = 9$.",
      hint: "The point is $(2+r, 5+2r, 2+r)$. Put it into the plane: $16 + 7r = 9$.",
      done: ({ r }) => near(r, -1, 0.02),
    },
    {
      ask: "At $r = 0$ the distance from the plane is 2.33. Find the point on the other side that is just as far away.",
      hint: "The plane is at $r = -1$. Go as far to its other side.",
      done: ({ r }) => near(r, -2, 0.02),
    },
    {
      ask: "Where does the line go through the plane $y = 0$?",
      hint: "Solve $5 + 2r = 0$.",
      done: ({ r }) => near(r, -2.5, 0.02),
    },
  ],
  show: ({ r }) => {
    const space: Space = { at: [300, 215], unit: 40 };
    const P = onLine(r);
    const [px, py] = spot(space)(P);
    const value = over(r);
    const inside = Math.abs(value) < 0.001;
    // The foot of the perpendicular to the plane.
    const foot: Point3 = [
      P[0] - value / 9,
      P[1] - (2 * value) / 9,
      P[2] - (2 * value) / 9,
    ];
    return {
      label: `A plane that cuts the three axes, and a line through it. The point with r = ${tidy(r)} is ${inside ? "in the plane" : `${tidy(Math.abs(value) / 3)} away from the plane`}.`,
      draw: [
        axes3(space, [9.9, 6.6, 5.2], { tone: "soft" }),
        join3(space, [
          [9, 0, 0],
          [0, 4.5, 0],
          [0, 0, 4.5],
          [9, 0, 0],
        ]),
        join3(space, [onLine(-3), onLine(1)], { tone: "action" }),
        inside ? [] : join3(space, [P, foot], { dashed: true }),
        mark3(space, onLine(-1)),
        mark3(space, P, { tone: "action" }),
        text(px - 18, py - 26, "P", { tone: "action" }),
      ],
      read: [
        ["P", `(${P.map((one) => tidy(one)).join(", ")})`],
        ["x + 2y + 2z", tidy(value + 9)],
        ["Distance from the plane", tidy(Math.abs(value) / 3)],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  remainders,
  "composite-implicit": implicit,
  "maxima-minima": box,
  "inflection-tangent-normal": lengths,
  "curvature-concavity": curvature,
  "fundamental-theorem": theorem,
  "integral-mean-value": level,
  "section-projection": section,
  "direction-cosines": directions,
  "planes-lines": meeting,
};
