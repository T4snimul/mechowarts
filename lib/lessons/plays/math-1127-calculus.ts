import { graph } from "../draw";
import type { Play } from "../types";
import {
  join,
  mark,
  ring,
  tidy,
  type Frame,
} from "@/data/lessons/math-1127/parts-math-a";

const continuity: Play = {
  knobs: [
    { id: "c", name: "Right slope c", from: 0, to: 4, step: 0.1, start: 3 },
    { id: "d", name: "Offset d", from: -3, to: 1, step: 0.1, start: 0 },
  ],
  goals: [
    {
      ask: "Make the curve continuous at $x = 1$.",
      hint: "The right branch must reach height 1 at $x = 1$, so $c + d = 1$.",
      done: ({ c, d }) => Math.abs(c + d - 1) < 0.06,
    },
    {
      ask: "Now also make it differentiable at $x = 1$: the two slopes must match.",
      hint: "The left branch has slope 2 at $x = 1$, so set $c = 2$ and keep the heights equal.",
      done: ({ c, d }) => Math.abs(c - 2) < 0.06 && Math.abs(c + d - 1) < 0.06,
    },
    {
      ask: "Go back and make the right branch flat, still joining the curve at $x = 1$.",
      hint: "With $c = 0$, continuity asks for $d = 1$.",
      done: ({ c, d }) => Math.abs(c) < 0.06 && Math.abs(d - 1) < 0.06,
    },
  ],
  show: ({ c, d }) => {
    const frame: Frame = {
      at: [60, 40, 560, 320],
      x: [-0.1, 2.2],
      y: [-3, 10],
      xMarks: [1],
      yMarks: [1],
    };
    const right = c + d;
    return {
      label: `The curve x squared up to x = 1, and the line c x + d after it, with c = ${tidy(c)} and d = ${tidy(d)}.`,
      draw: [
        graph({
          ...frame,
          curves: [
            { f: (x) => x * x, from: 0, to: 1 },
            { f: (x) => c * x + d, from: 1, to: 2.2, tone: "action" },
          ],
        }),
        mark(frame, 1, 1),
        Math.abs(right - 1) < 0.01 ? [] : ring(frame, 1, right),
      ],
      read: [
        ["Left height", "1"],
        ["Right height", tidy(right)],
        ["Left slope", "2"],
        ["Right slope", tidy(c)],
      ],
    };
  },
};

const parallel: Play = {
  knobs: [
    {
      id: "c",
      name: "Point c",
      from: -1.9,
      to: 1.9,
      step: 0.05,
      start: 0,
    },
  ],
  goals: [
    {
      ask: "Move the point to the right of zero so the tangent is parallel to the chord.",
      hint: "The chord from $(-2,-2)$ to $(2,2)$ has slope 1. Set $3c^2 - 3 = 1$.",
      done: ({ c }) => c > 0 && Math.abs(3 * c * c - 4) < 0.15,
    },
    {
      ask: "Now make the tangent horizontal.",
      hint: "Solve $3c^2 - 3 = 0$. There are two answers.",
      done: ({ c }) => Math.abs(3 * c * c - 3) < 0.1,
    },
    {
      ask: "Find the point to the left of zero whose tangent is parallel to the chord.",
      hint: "The equation $3c^2 - 4 = 0$ has one root on each side of zero.",
      done: ({ c }) => c < 0 && Math.abs(3 * c * c - 4) < 0.15,
    },
  ],
  show: ({ c }) => {
    const frame: Frame = {
      at: [60, 40, 560, 300],
      x: [-2.2, 2.2],
      y: [-3.5, 3.5],
    };
    const f = (x: number) => x ** 3 - 3 * x;
    const slope = 3 * c * c - 3;
    const y = f(c);
    const dx = Math.min(0.7, 1.4 / (1 + Math.abs(slope)));
    return {
      label: `The cubic x cubed minus three x, the chord from minus two to two, and the tangent at c = ${tidy(c)}, whose slope is ${tidy(slope)}.`,
      draw: [
        graph({
          ...frame,
          curves: [
            { f, part: "curve" },
            {
              f: (x) => x,
              from: -2,
              to: 2,
              part: "chord",
              dashed: true,
            },
          ],
        }),
        join(
          frame,
          [
            [c - dx, y - slope * dx],
            [c + dx, y + slope * dx],
          ],
          { part: "tangent", tone: "action" },
        ),
        mark(frame, c, y, { tone: "action" }),
      ],
      read: [
        ["c", tidy(c)],
        ["Tangent slope", tidy(slope)],
        ["Chord slope", "1"],
      ],
    };
  },
};

export const plays: Record<string, Play> = {
  "limit-continuity": continuity,
  "rolle-mean-value": parallel,
};
