import {
  change,
  evenFrame,
  field,
  joined,
  show,
  small_arrow,
  traced,
  type P2,
} from "@/data/lessons/math-1227/parts-math1227-b";
import { arrow, circle, dot, line, placeIn, text } from "../draw";
import type { Play } from "../types";

const rad = (degrees: number) => (degrees * Math.PI) / 180;
const near = (one: number, other: number, room = 0.01) =>
  Math.abs(one - other) <= room;
const FULL = 2 * Math.PI;

// ---- The slope in a direction ----------------------------------------------

const HILL = evenFrame(340, 205, 72, [-4, 4], [-2.7, 2.7]);
const slopes = ({ x, turn }: Record<string, number>) => {
  const [gx, gy] = [-2 * x, -4];
  return {
    slope: gx * Math.cos(rad(turn)) + gy * Math.sin(rad(turn)),
    steepest: Math.hypot(gx, gy),
  };
};
const gradient: Play = {
  knobs: [
    {
      id: "turn",
      name: "Direction",
      unit: "°",
      from: 0,
      to: 355,
      step: 5,
      start: 0,
    },
    { id: "x", name: "x of the point", from: 0, to: 3, step: 0.5, start: 2 },
  ],
  goals: [
    {
      ask: "The curves belong to $\\phi = 20 - x^2 - 2y^2$, and the point is $(x, 1)$. Turn the arrow until $\\phi$ grows fastest.",
      hint: "That is the direction of $\\nabla\\phi = -2x\\,\\hat i - 4\\,\\hat j$. It points to the inside.",
      done: (now) => slopes(now).slope >= 0.995 * slopes(now).steepest,
    },
    {
      ask: "Find a direction in which $\\phi$ does not change at first.",
      hint: "Go along the level curve, at a right angle to the gradient.",
      done: (now) => near(slopes(now).slope / slopes(now).steepest, 0, 0.045),
    },
    {
      ask: "At which $x$ is the steepest slope exactly 5? Point the arrow that way too.",
      hint: "$|\\nabla\\phi| = \\sqrt{4x^2 + 16} = 5$.",
      done: (now) => now.x === 1.5 && slopes(now).slope >= 0.995 * 5,
    },
  ],
  show: (now) => {
    const at = placeIn(HILL);
    const { slope, steepest } = slopes(now);
    const [ux, uy] = [Math.cos(rad(now.turn)), Math.sin(rad(now.turn))];
    return {
      label: `Level curves of a hill, seen from above. From the point (${now.x}, 1) an arrow goes in the direction ${now.turn} degrees. Along it the slope is ${show(slope)}.`,
      draw: [
        [2, 5, 9, 14].map((c) => {
          const b = Math.sqrt(c / 2);
          return [
            traced(
              HILL,
              (t) => [Math.sqrt(c) * Math.cos(t), b * Math.sin(t)],
              0,
              FULL,
              {
                tone: "soft",
              },
            ),
            text(...at(0, -b + 0.26), show(20 - c), {
              small: true,
              tone: "soft",
            }),
          ];
        }),
        arrow(...at(now.x, 1), ...at(now.x + 1.1 * ux, 1 + 1.1 * uy), {
          tone: "action",
        }),
        dot(...at(now.x, 1)),
      ],
      read: [
        ["Slope along the arrow", show(slope)],
        ["Steepest slope here", show(steepest)],
      ],
    };
  },
};

// ---- A small square that a flow carries --------------------------------------

const FLOW = evenFrame(340, 205, 78, [-4, 4], [-2.5, 2.5]);
const flow: Play = {
  knobs: [
    { id: "a", name: "a", from: -2, to: 2, step: 0.5, start: 1 },
    { id: "b", name: "b", from: -2, to: 2, step: 0.5, start: 1 },
    { id: "c", name: "c", from: -2, to: 2, step: 0.5, start: 0 },
  ],
  goals: [
    {
      ask: "The flow is $\\vec V = (ax + by)\\,\\hat i + (cx + y)\\,\\hat j$. It carries the dashed square to the teal shape. Choose $a$ so that the area stays the same.",
      hint: "$\\nabla\\cdot\\vec V = a + 1$ has to be zero.",
      done: ({ a }) => a === -1,
    },
    {
      ask: "Now let nothing turn: make the curl zero, but keep $b$ away from zero.",
      hint: "$\\nabla\\times\\vec V = (c - b)\\,\\hat k$.",
      done: ({ b, c }) => b === c && b !== 0,
    },
    {
      ask: "Make a flow without divergence whose curl is $2\\hat k$.",
      hint: "You need $a = -1$ and $c = b + 2$. It does not look like a wheel, but a small paddle in it would turn.",
      done: ({ a, b, c }) => a === -1 && c - b === 2,
    },
  ],
  show: ({ a, b, c }) => {
    const at = placeIn(FLOW);
    const V = (x: number, y: number): P2 => [a * x + b * y, c * x + y];
    const [xs, ys] = [
      [-3, -2, -1, 0, 1, 2, 3],
      [-2, -1, 0, 1, 2],
    ];
    const longest = Math.max(
      ...xs.flatMap((x) => ys.map((y) => Math.hypot(...V(x, y)))),
    );
    const carried = ([x, y]: P2): P2 => {
      const steps = 40;
      for (let i = 0; i < steps; i++) {
        const [u, v] = V(x, y);
        const h = 0.2 / steps;
        const [p, q] = V(x + (u * h) / 2, y + (v * h) / 2);
        [x, y] = [x + p * h, y + q * h];
      }
      return [x, y];
    };
    const corners: P2[] = [
      [0.8, 0.8],
      [-0.8, 0.8],
      [-0.8, -0.8],
      [0.8, -0.8],
    ];
    return {
      label: `A flow with the divergence ${show(a + 1)} and the curl ${show(c - b)}. It has carried a small square around the middle a short way.`,
      draw: [
        field(FLOW, V, xs, ys, 0.95 / longest, { tone: "soft" }),
        joined(
          corners.map((p) => at(...p)),
          { dashed: true },
          true,
        ),
        joined(
          corners.map((p) => at(...carried(p))),
          { tone: "action" },
          true,
        ),
      ],
      read: [
        ["Divergence", show(a + 1)],
        ["Curl", `${show(c - b)} k`],
        ["Area of the square", `× ${show(Math.exp(0.2 * (a + 1)))}`],
      ],
    };
  },
};

// ---- A loop in a field ---------------------------------------------------------

const LOOP = evenFrame(340, 205, 84, [-3.8, 3.8], [-2.3, 2.3]);
/** 4π, −π or 0. */
const pi = (value: number) =>
  value === 0
    ? "0"
    : `${Math.abs(value) === 1 ? (value < 0 ? "−" : "") : show(value)}π`;
const around = ({ c, r }: Record<string, number>) => 2 * c * r * r;
const loop: Play = {
  knobs: [
    { id: "c", name: "Centre at x", from: -2, to: 2, step: 0.5, start: 1 },
    { id: "r", name: "Radius", from: 0.5, to: 1.5, step: 0.5, start: 1 },
  ],
  goals: [
    {
      ask: "$\\vec F = x^2\\,\\hat j$, and the loop goes counterclockwise. Place it so that $\\oint \\vec F\\cdot d\\vec r = 0$.",
      hint: "The right half goes up with the field, the left half goes down against it. When are both equally strong?",
      done: ({ c }) => c === 0,
    },
    {
      ask: "Make the integral $4\\pi$.",
      hint: "The curl is $2x$, on average $2c$ inside. Times the area: $2c\\cdot\\pi r^2$.",
      done: (now) => near(around(now), 4),
    },
    {
      ask: "Now make it $-4.5\\pi$.",
      hint: "$2c\\,r^2 = -4.5$. Try the biggest radius.",
      done: (now) => near(around(now), -4.5),
    },
  ],
  show: ({ c, r }) => {
    const at = placeIn(LOOP);
    const tip = (t: number) => at(c + r * Math.cos(t), r * Math.sin(t));
    return {
      label: `Arrows that point up and grow with the distance from the middle. A loop with the radius ${r} has its centre at x = ${show(c)}. Around it the field adds up to ${show(around({ c, r }))} pi.`,
      draw: [
        field(
          LOOP,
          (x) => [0, x * x],
          [-3.5, -2.8, -2.1, -1.4, -0.7, 0.7, 1.4, 2.1, 2.8, 3.5],
          [-1.5, 0, 1.5],
          0.1,
          {
            tone: "soft",
          },
        ),
        line(...at(0, -2.2), ...at(0, 2.2), { tone: "soft", dashed: true }),
        traced(LOOP, (t) => [c + r * Math.cos(t), r * Math.sin(t)], 0, FULL, {
          tone: "action",
        }),
        small_arrow(...tip(-0.3), ...tip(0.05), { tone: "action" }, 20),
        small_arrow(
          ...tip(Math.PI - 0.3),
          ...tip(Math.PI + 0.05),
          { tone: "action" },
          20,
        ),
        dot(...at(c, 0)),
      ],
      read: [
        ["Curl at the centre", `${show(2 * c)} k`],
        ["Area", pi(r * r)],
        ["∮ F·dr", pi(around({ c, r }))],
      ],
    };
  },
};

// ---- What a matrix does to a square ----------------------------------------------

const SQUARE = evenFrame(170, 330, 70, [-2.3, 7], [-0.3, 3.3]);
const square: Play = {
  knobs: [
    { id: "a", name: "a", from: -1, to: 3, step: 1, start: 2 },
    { id: "b", name: "b", from: -1, to: 4, step: 1, start: 1 },
  ],
  goals: [
    {
      ask: "$A = \\begin{bmatrix}a&b\\\\1&2\\end{bmatrix}$ sends the dashed square to the teal shape. Make it flat, so that no inverse can bring it back.",
      hint: "It is flat when both arrows lie on one line: $|A| = 2a - b = 0$.",
      done: ({ a, b }) => 2 * a === b,
    },
    {
      ask: "Keep the area at 1, but turn the square over: $|A| = -1$.",
      hint: "$2a - b = -1$, for example with $a = 1$.",
      done: ({ a, b }) => 2 * a - b === -1,
    },
    {
      ask: "Set $a = 2$. For which $b$ has the inverse only whole numbers?",
      hint: "The inverse is the adjoint divided by $|A| = 4 - b$. Dividing by 1 does no harm.",
      done: ({ a, b }) => a === 2 && b === 3,
    },
  ],
  show: ({ a, b }) => {
    const at = placeIn(SQUARE);
    const d = 2 * a - b;
    const inverse = `[${[2, -b].map((v) => show(v)).join("  ")} ; −1  ${show(a)}]`;
    return {
      label: `A matrix with the columns (${show(a)}, 1) and (${show(b)}, 2) turns the unit square into a shape with the area ${show(Math.abs(d))}.`,
      draw: [
        arrow(...at(-2.2, 0), ...at(7.1, 0), { tone: "soft" }),
        arrow(...at(0, -0.3), ...at(0, 3.5), { tone: "soft" }),
        joined(
          [at(0, 0), at(1, 0), at(1, 1), at(0, 1)],
          { dashed: true },
          true,
        ),
        joined(
          [at(0, 0), at(a, 1), at(a + b, 3), at(b, 2)],
          { tone: "action" },
          true,
        ),
        arrow(...at(0, 0), ...at(a, 1), { tone: "action" }),
        arrow(...at(0, 0), ...at(b, 2), { tone: "action" }),
      ],
      read: [
        ["|A|", show(d)],
        [
          "Inverse",
          d === 0
            ? "none"
            : d === 1
              ? inverse
              : `${inverse} / ${d < 0 ? `(${show(d)})` : show(d)}`,
        ],
      ],
    };
  },
};

// ---- Two equations ---------------------------------------------------------------

const PLANE = evenFrame(120, 270, 70, [-1.2, 7.4], [-1.8, 3.5]);
/** The part of the line ax + by = c that is on the sheet. */
const lineIn = (a: number, b: number, c: number): P2[] => {
  const { x, y } = PLANE;
  const ends: P2[] = [];
  const keep = (p: P2) => {
    const inside =
      p[0] >= x[0] - 1e-9 &&
      p[0] <= x[1] + 1e-9 &&
      p[1] >= y[0] - 1e-9 &&
      p[1] <= y[1] + 1e-9;
    if (inside && !ends.some((q) => near(q[0], p[0]) && near(q[1], p[1])))
      ends.push(p);
  };
  if (b !== 0) x.forEach((v) => keep([v, (c - a * v) / b]));
  if (a !== 0) y.forEach((v) => keep([(c - b * v) / a, v]));
  return ends.slice(0, 2);
};
const lines: Play = {
  knobs: [
    { id: "p", name: "p", from: -2, to: 6, step: 1, start: 1 },
    { id: "q", name: "q", from: 0, to: 12, step: 1, start: 3 },
  ],
  goals: [
    {
      ask: "The black line is $x + 2y = 4$, the teal one $2x + py = q$. Find values without any solution.",
      hint: "Make the lines parallel: the row $(2, p)$ has to be twice the row $(1, 2)$. But $q$ must not be twice 4.",
      done: ({ p, q }) => p === 4 && q !== 8,
    },
    {
      ask: "Now find infinitely many solutions.",
      hint: "The whole second row, with $q$, has to be twice the first one.",
      done: ({ p, q }) => p === 4 && q === 8,
    },
    {
      ask: "Let the lines cross at $(2, 1)$, and only there.",
      hint: "Put the point into the second equation: $4 + p = q$. And $p$ is not 4.",
      done: ({ p, q }) => p !== 4 && 4 + p === q,
    },
  ],
  show: ({ p, q }) => {
    const at = placeIn(PLANE);
    const [first, second] = [lineIn(1, 2, 4), lineIn(2, p, q)];
    const y = (q - 8) / (p - 4);
    const x = 4 - 2 * y;
    const one = p !== 4;
    const inside =
      one &&
      x >= PLANE.x[0] &&
      x <= PLANE.x[1] &&
      y >= PLANE.y[0] &&
      y <= PLANE.y[1];
    const solution = one
      ? `x = ${show(x)}, y = ${show(y)}`
      : q === 8
        ? "infinitely many"
        : "none";
    return {
      label: `Two lines. The second one is 2x ${p < 0 ? "−" : "+"} ${Math.abs(p)}y = ${q}. Solutions: ${solution}.`,
      draw: [
        arrow(...at(-1.2, 0), ...at(7.5, 0), { tone: "soft" }),
        arrow(...at(0, -1.8), ...at(0, 3.6), { tone: "soft" }),
        joined(first.map((end) => at(...end))),
        second.length === 2
          ? joined(
              second.map((end) => at(...end)),
              { tone: "action" },
            )
          : [],
        inside ? dot(...at(x, y), { tone: "action" }) : [],
      ],
      read: [
        ["ρ(A)", one ? "2" : "1"],
        ["ρ(A|B)", one || q !== 8 ? "2" : "1"],
        ["Solution", solution],
      ],
    };
  },
};

// ---- Three row operations ----------------------------------------------------------

const START = [
  [1, 2, -1],
  [2, 3, 1],
  [-1, 1, -8],
];
const reduce = ({ r, s, t }: Record<string, number>) => {
  const second = START[1].map((v, j) => v + r * START[0][j]);
  const third = START[2].map((v, j) => v + s * START[0][j] + t * second[j]);
  return [START[0], second, third];
};
const step = (row: number, value: number, by: string) =>
  value === 0
    ? []
    : [
        `R_${row} ${value < 0 ? "−" : "+"} ${Math.abs(value) === 1 ? "" : Math.abs(value)}${by}`,
      ];
const rows: Play = {
  knobs: [
    {
      id: "r",
      name: "Row 2: add r times row 1",
      from: -4,
      to: 4,
      step: 1,
      start: 0,
    },
    {
      id: "s",
      name: "Row 3: add s times row 1",
      from: -4,
      to: 4,
      step: 1,
      start: 0,
    },
    {
      id: "t",
      name: "Then add t times the new row 2",
      from: -4,
      to: 4,
      step: 1,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Make both numbers below the first 1 zero.",
      hint: "Row 2 starts with 2, so take away two times row 1. Row 3 starts with −1, so add row 1 once.",
      done: (now) => reduce(now)[1][0] === 0 && reduce(now)[2][0] === 0,
    },
    {
      ask: "Now make the whole third row zero. What is the rank?",
      hint: "With $r = -2$ and $s = 1$ the rows are $(0, -1, 3)$ and $(0, 3, -9)$. Which $t$ clears the last one?",
      done: (now) => reduce(now)[2].every((v) => v === 0),
    },
    {
      ask: "Find another way: the third row is zero, but $r$ is not $-2$. Is the rank the same?",
      hint: "Row 3 loses five times row 1 in total: $s + tr = -5$, with $t = 3$. Try $r = -1$.",
      done: (now) => now.r !== -2 && reduce(now)[2].every((v) => v === 0),
    },
  ],
  show: (now) => {
    const after = reduce(now);
    const left = after.filter((row) => row.some((v) => v !== 0)).length;
    return {
      label: `A matrix with three rows, and the same after the row operations. The new third row is ${after[2].map((v) => show(v)).join(", ")}.`,
      draw: change(
        START,
        after,
        [
          ...step(2, now.r, "R_1"),
          ...step(3, now.s, "R_1"),
          ...step(3, now.t, "R_2"),
        ],
        { cw: 66, rh: 64 },
      ),
      read: [
        ["Rows that are not zero", String(left)],
        ["Rank", left === 2 ? "2" : "not seen yet"],
      ],
    };
  },
};

// ---- Arrows that keep their line -----------------------------------------------------

const eigen = ({ c, turn }: Record<string, number>) => {
  const v: P2 = [Math.cos(rad(turn)), Math.sin(rad(turn))];
  const w: P2 = [v[0] + c * v[1], 2 * v[0] + v[1]];
  const angle =
    (Math.atan2(v[0] * w[1] - v[1] * w[0], v[0] * w[0] + v[1] * w[1]) * 180) /
    Math.PI;
  return { v, w, angle };
};
const turning: Play = {
  knobs: [
    {
      id: "turn",
      name: "Direction of v",
      unit: "°",
      from: 0,
      to: 355,
      step: 5,
      start: 0,
    },
    { id: "c", name: "c", from: -2, to: 2, step: 1, start: 2 },
  ],
  goals: [
    {
      ask: "$A = \\begin{bmatrix}1&c\\\\2&1\\end{bmatrix}$ with $c = 2$. Turn $\\vec v$ until $A\\vec v$ points the same way.",
      hint: "$|A - \\lambda I| = 0$ gives $\\lambda = 3$ and $-1$. For 3 you need $y = x$.",
      done: (now) => now.c === 2 && near(eigen(now).angle, 0, 1),
    },
    {
      ask: "Still with $c = 2$: find an arrow that is turned right around.",
      hint: "That is the eigenvalue $-1$, with $y = -x$.",
      done: (now) => now.c === 2 && near(Math.abs(eigen(now).angle), 180, 1),
    },
    {
      ask: "Choose a $c$ for which no arrow keeps its line. Turn $\\vec v$ all the way to be sure.",
      hint: "$(1-\\lambda)^2 = 2c$. When has this no real solution?",
      done: ({ c }) => c < 0,
    },
  ],
  show: (now) => {
    const { v, w, angle } = eigen(now);
    const [cx, cy, unit] = [340, 205, 58];
    const at = (p: P2, more = 0): P2 => {
      const size = Math.hypot(...p) || 1;
      const far = unit + more / size;
      return [cx + p[0] * far, cy - p[1] * far];
    };
    // The name of v stands beside it, on the side away from Av.
    const side = angle >= 0 ? -1 : 1;
    const beside: P2 = [
      cx + (unit + 20) * v[0] - side * v[1] * 22,
      cy - (unit + 20) * v[1] - side * v[0] * 22,
    ];
    const root = Math.sqrt(2 * now.c);
    return {
      label: `The arrow v at ${now.turn} degrees, and the arrow Av. From v to Av is an angle of ${show(angle, 0)} degrees.`,
      draw: [
        arrow(140, cy, 540, cy, { tone: "soft" }),
        arrow(cx, 398, cx, 8, { tone: "soft" }),
        circle(cx, cy, unit, [], { tone: "soft", dashed: true }),
        arrow(cx, cy, ...at(w), { tone: "action" }),
        arrow(cx, cy, ...at(v)),
        text(...at(w, Math.abs(w[1]) > 2.6 * Math.abs(w[0]) ? 0 : 34), "Av", {
          tone: "action",
          at: "middle",
        }),
        text(...beside, "v"),
      ],
      read: [
        ["From v to Av", `${show(angle, 0)}°`],
        ["Length", `× ${show(Math.hypot(...w))}`],
        [
          "Eigenvalues",
          now.c < 0
            ? "none is real"
            : now.c === 0
              ? "1, twice"
              : `${show(1 + root)} and ${show(1 - root)}`,
        ],
      ],
    };
  },
};

// ---- Curves of a quadratic form --------------------------------------------------------

const FORM = evenFrame(340, 205, 66, [-3, 3], [-3, 3]);
const forms: Play = {
  knobs: [
    { id: "b", name: "b", from: -2, to: 2, step: 0.5, start: 0.5 },
    { id: "c", name: "c", from: -1, to: 4, step: 0.5, start: 2 },
  ],
  goals: [
    {
      ask: "$Q = x^2 + 2bxy + cy^2$. Make it indefinite: some curves with $Q > 0$, others with $Q < 0$.",
      hint: "One eigenvalue has to be negative, so $|A| = c - b^2 < 0$.",
      done: ({ b, c }) => c < b * b,
    },
    {
      ask: "Find values for which only parallel lines are left.",
      hint: "Then one eigenvalue is zero: $c = b^2$, and $Q = (x + by)^2$.",
      done: ({ b, c }) => c === b * b,
    },
    {
      ask: "Make ellipses whose axes are turned by exactly 45 degrees.",
      hint: "By symmetry $x$ and $y$ need the same number, so $c = 1$. And $b$ is small, but not zero.",
      done: ({ b, c }) => c === 1 && b !== 0 && Math.abs(b) < 1,
    },
  ],
  show: ({ b, c }) => {
    const at = placeIn(FORM);
    const middle = (1 + c) / 2;
    const half = Math.hypot((1 - c) / 2, b);
    const [low, high] = [middle - half, middle + half];
    const flat = Math.abs(low) < 1e-9;
    const kind = flat
      ? "one eigenvalue is 0"
      : low > 0
        ? "positive definite"
        : "indefinite";
    /** The curve Q = value, cut where it leaves the sheet. */
    const curve = (value: number) => {
      const pieces: P2[][] = [[]];
      for (let turn = 0; turn <= 360; turn += 1.5) {
        const [u, v] = [Math.cos(rad(turn)), Math.sin(rad(turn))];
        const q = (u * u + 2 * b * u * v + c * v * v) / value;
        const r = q > 0 ? 1 / Math.sqrt(q) : Infinity;
        if (r <= 2.9) pieces[pieces.length - 1].push(at(r * u, r * v));
        else if (pieces[pieces.length - 1].length) pieces.push([]);
      }
      return pieces
        .filter((piece) => piece.length > 1)
        .map((piece) => joined(piece, { tone: value > 0 ? "action" : "ink" }));
    };
    return {
      label: `Curves on which the form stays the same, for b = ${show(b)} and c = ${show(c)}. It is ${flat ? "flat in one direction" : kind}.`,
      draw: [
        arrow(...at(-3.1, 0), ...at(3.1, 0), { tone: "soft" }),
        arrow(...at(0, -2.95), ...at(0, 3), { tone: "soft" }),
        text(...at(3.4, 0), "x"),
        text(...at(0.35, 2.75), "y"),
        [0.5, 2, 4.5, -0.5, -2].map(curve),
      ],
      read: [
        ["|A|", show(c - b * b)],
        ["Eigenvalues", `${show(high)} and ${show(low)}`],
        ["Kind", kind],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  gradient,
  "divergence-curl": flow,
  "stokes-green": loop,
  "matrix-inverse": square,
  "matrix-rank": lines,
  "normal-form": rows,
  "cayley-hamilton": turning,
  "quadratic-forms": forms,
};
