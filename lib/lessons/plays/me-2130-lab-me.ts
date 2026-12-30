import { arc, span, tidy, toward } from "@/data/lessons/me-2155/parts-statics";
import {
  paper,
  polygon,
  reach,
  robotArm,
  spot,
} from "@/data/lessons/me-2130/parts-lab-me";
import { box, circle, dot, line, path, text } from "../draw";
import type { Play } from "../types";

/** Where a polar coordinate from the point 2, 2 ends. */
const polar = (r: number, angle: number): [number, number] => [
  2 + r * Math.cos((angle * Math.PI) / 180),
  2 + r * Math.sin((angle * Math.PI) / 180),
];
const near = (
  { r, angle }: Record<string, number>,
  x: number,
  y: number,
  room = 0.12,
) => {
  const [px, py] = polar(r, angle);
  return Math.hypot(px - x, py - y) <= room;
};

/** The arm of the assembly lesson, and the ball that it should take. */
const arm = { foot: [320, 310], links: [150, 110] } as {
  foot: [number, number];
  links: [number, number];
};
const ball: [number, number] = [475, 131];
const handAt = (one: number, two: number) =>
  reach(arm.foot, arm.links, [one, two])[1];
const away = (one: number, two: number, [x, y]: [number, number]) => {
  const hand = handAt(one, two);
  return Math.hypot(hand[0] - x, hand[1] - y);
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "cad-coordinates": {
    knobs: [
      { id: "r", name: "Distance", from: 0, to: 8, step: 0.5, start: 3 },
      {
        id: "angle",
        name: "Angle",
        unit: "°",
        from: 0,
        to: 355,
        step: 1,
        start: 60,
      },
    ],
    goals: [
      {
        ask: "The line starts at 2,2. Type a distance and an angle that end it at 2,6.",
        hint: "The end is straight above the start. Which angle points up, and how far is it?",
        done: (at) => near(at, 2, 6),
      },
      {
        ask: "Now end it at 8,4.5. That is @6,2.5 in the relative way.",
        hint: "The distance is the root of 36 + 6.25. The tangent of the angle is 2.5/6.",
        done: (at) => near(at, 8, 4.5),
      },
      {
        ask: "End it at the origin. You need an angle over 180° for that.",
        hint: "The way to 0,0 goes 2 to the left and 2 down. Its distance is a bit less than 3.",
        done: (at) => near(at, 0, 0, 0.2),
      },
    ],
    show: ({ r, angle }) => {
      const [x, y] = polar(r, angle);
      // The line stops at the end of the paper.
      const reach = Math.min(
        1,
        x > 10.3 ? 8.3 / (x - 2) : 1,
        x < -0.3 ? 2.3 / (2 - x) : 1,
        y > 6.4 ? 4.4 / (y - 2) : 1,
        y < -0.25 ? 2.25 / (2 - y) : 1,
      );
      const end = spot(2 + (x - 2) * reach, 2 + (y - 2) * reach);
      const [sx, sy] = spot(2, 2);
      return {
        label: `A line from the point 2, 2 with a length of ${r} at ${angle} degrees. It ends at ${tidy(x, 2)}, ${tidy(y, 2)}.`,
        draw: [
          paper(),
          line(sx, sy, ...spot(3.6, 2), { dashed: true }),
          angle > 5 ? arc(sx, sy, 40, 0, angle) : [],
          line(sx, sy, ...end, { tone: "action" }),
          circle(sx, sy, 8),
          reach === 1 ? dot(...end, { tone: "action" }) : [],
        ],
        read: [
          ["You type", `@${r}<${angle}`],
          ["The same as", `@${tidy(x - 2, 2)},${tidy(y - 2, 2)}`],
          ["The end is at", `${tidy(x, 2)},${tidy(y, 2)}`],
        ],
      };
    },
  },
  "cad-constructions": {
    knobs: [
      { id: "sides", name: "Sides", from: 4, to: 12, step: 1, start: 5 },
      {
        id: "r",
        name: "Radius",
        unit: "mm",
        from: 5,
        to: 30,
        step: 1,
        start: 20,
      },
      {
        id: "around",
        name: "0 is I, 1 is C",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Draw the head of a bolt with six sides and a key size of 24 mm. It lies around the circle.",
        hint: "Take C. The circle then touches the flat sides, so its radius is half the key size.",
        done: ({ sides, r, around }) => sides === 6 && r === 12 && around === 1,
      },
      {
        ask: "From a round bar of 50 mm, you want the biggest square. Draw it.",
        hint: "The corners lie on the edge of the bar, so take I. And 50 mm is the diameter.",
        done: ({ sides, r, around }) => sides === 4 && r === 25 && around === 0,
      },
      {
        ask: "Inscribe a polygon, so that its outline is longer than 97% of the circle.",
        hint: "The more sides, the closer it gets. The radius changes nothing here.",
        done: ({ sides, around }) =>
          around === 0 && (sides * Math.sin(Math.PI / sides)) / Math.PI > 0.97,
      },
    ],
    show: ({ sides, r, around }) => {
      const corner = around ? r / Math.cos(Math.PI / sides) : r;
      const side = 2 * corner * Math.sin(Math.PI / sides);
      const share = (100 * sides * side) / (2 * Math.PI * r);
      return {
        label: `A polygon with ${sides} sides ${around ? "around" : "in"} a circle with a radius of ${r} millimetres. One side is ${side.toFixed(1)} millimetres long.`,
        draw: [
          circle(240, 210, r * 4.6, [], { dashed: true }),
          polygon(240, 210, corner * 4.6, sides, { tone: "action" }),
          dot(240, 210),
          text(556, 180, around ? "C: around" : "I: inside"),
          text(556, 226, "the circle"),
        ],
        read: [
          ["One side", `${side.toFixed(1)} mm`],
          ["Outline", `${share.toFixed(1)}% of the circle`],
        ],
      };
    },
  },
  "cad-autocad-commands": {
    knobs: [
      { id: "items", name: "Items", from: 2, to: 12, step: 1, start: 4 },
      {
        id: "fill",
        name: "Angle to fill",
        unit: "°",
        from: 60,
        to: 360,
        step: 30,
        start: 360,
      },
    ],
    goals: [
      {
        ask: "A flange needs holes every 45° around the full circle. Make them with one polar array.",
        hint: "Fill 360°. How often do 45° fit into it?",
        done: ({ items, fill }) => items === 8 && fill === 360,
      },
      {
        ask: "Now put 5 holes on a half circle, with one at each end.",
        hint: "Fill 180°. Look at the angle between two holes. Is it 180/5, or something else?",
        done: ({ items, fill }) => items === 5 && fill === 180,
      },
      {
        ask: "Make holes that stand 30° apart, but fill only 120°.",
        hint: "On a part of a circle there is one gap less than holes.",
        done: ({ items, fill }) => items === 5 && fill === 120,
      },
    ],
    show: ({ items, fill }) => {
      const full = fill === 360;
      const step = fill / (full ? items : items - 1);
      const holes = Array.from({ length: items }, (_, i) =>
        toward(240, 210, i * step, 130),
      );
      return {
        label: `${items} holes on a circle, over ${fill} degrees. They stand ${tidy(step, 1)} degrees apart.`,
        draw: [
          circle(240, 210, 185),
          circle(240, 210, 130, [], { dashed: true }),
          circle(240, 210, 50),
          holes.map(([x, y], i) =>
            circle(x, y, 20, [], i ? {} : { tone: "action" }),
          ),
          arc(240, 210, 84, 0, Math.min(step, 359), { tone: "action" }),
          text(560, 210, `${tidy(step, 1)}°`, { tone: "action" }),
          text(560, 164, "between"),
        ],
        read: [
          ["Gaps", `${full ? items : items - 1}`],
          ["Angle between", `${tidy(step, 1)}°`],
        ],
      };
    },
  },
  "cad-solidworks-sketch": {
    knobs: [
      {
        id: "zero",
        name: "Corner on the origin",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
      { id: "sizes", name: "Sizes given", from: 0, to: 2, step: 1, start: 0 },
      {
        id: "pull",
        name: "Pull the corner",
        from: 0,
        to: 60,
        step: 5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Pull the corner by 40 or more, so that only the height of the rectangle changes.",
        hint: "Something has to hold its lower left corner, and one size has to be given: the width.",
        done: ({ zero, sizes, pull }) =>
          zero === 1 && sizes === 1 && pull >= 40,
      },
      {
        ask: "Now let the whole rectangle slide away, without changing its size.",
        hint: "Give both sizes. What holds its place on the plane?",
        done: ({ zero, sizes, pull }) =>
          zero === 0 && sizes === 2 && pull >= 40,
      },
      {
        ask: "Pull as far as you can, and let nothing move at all.",
        hint: "The sketch has to be fully defined. Then no freedom is left.",
        done: ({ zero, sizes, pull }) =>
          zero === 1 && sizes === 2 && pull === 60,
      },
    ],
    show: ({ zero, sizes, pull }) => {
      const free = 4 - 2 * zero - sizes;
      const up = pull * 0.8;
      // What is given can't grow. Without a fixed corner it slides instead.
      const wide = 240 + (sizes > 0 ? 0 : pull);
      const high = 150 + (sizes > 1 ? 0 : up);
      const left = 130 + (sizes > 0 && !zero ? pull : 0);
      const low = 330 - (sizes > 1 && !zero ? up : 0);
      const [x, y] = [left + wide, low - high];
      const tone = free ? "action" : "ink";
      return {
        label: `A sketch of a rectangle with ${free} freedoms left. ${free ? "Parts of it still move when you pull its corner." : "Nothing moves when you pull its corner."}`,
        draw: [
          path("M115 330h30M130 315v30", { tone: "ink" }),
          box(left, y, wide, high, [], { tone }),
          dot(left, low, { tone }),
          dot(x, y, { tone }),
          circle(370 + pull, 180 - up, 13),
          sizes > 0 ? span(left, low + 36, left + wide, low + 36, "60") : [],
          sizes > 1
            ? span(left - 40, low, left - 40, low - high, "38", { other: true })
            : [],
          text(570, 250, free ? `${free} free` : "defined", { tone }),
        ],
        read: [
          ["Freedoms left", `${free}`],
          [
            "The sketch is",
            free ? "blue, under defined" : "black, fully defined",
          ],
        ],
      };
    },
  },
  "cad-assembly": {
    knobs: [
      {
        id: "one",
        name: "First hinge",
        unit: "°",
        from: 20,
        to: 160,
        step: 2,
        start: 110,
      },
      {
        id: "two",
        name: "Second hinge",
        unit: "°",
        from: -90,
        to: 90,
        step: 2,
        start: -80,
      },
    ],
    goals: [
      {
        ask: "Bring the hand to the ball, with the second link bent down.",
        hint: "Keep the second hinge below 0°. First point the arm above the ball, then bend it.",
        done: ({ one, two }) => two < 0 && away(one, two, ball) <= 9,
      },
      {
        ask: "The same ball, but now with the second link bent up.",
        hint: "The second hinge gets the same angle with a plus. The first one has to point lower.",
        done: ({ one, two }) => two > 0 && away(one, two, ball) <= 9,
      },
      {
        ask: "The links are 150 mm and 110 mm long. Reach as far as the arm can.",
        hint: "When is the way from the first hinge to the hand the longest? Both links have to lie in one line.",
        done: ({ one, two }) => away(one, two, arm.foot) >= 259.9,
      },
    ],
    show: ({ one, two }) => {
      const far = away(one, two, arm.foot);
      const has = away(one, two, ball) <= 9;
      return {
        label: `A robot arm. Its first hinge stands at ${one} degrees and its second at ${two}. The hand is ${far.toFixed(0)} millimetres from the first hinge${has ? ", at the ball" : ""}.`,
        draw: [
          robotArm(arm.foot, arm.links, [one, two]),
          circle(...ball, 14, [], { tone: "action" }),
          line(...arm.foot, ...handAt(one, two), {
            dashed: true,
            tone: "action",
          }),
        ],
        read: [
          ["Reach", `${far.toFixed(0)} mm`],
          ["Hand to ball", `${away(one, two, ball).toFixed(0)} mm`],
        ],
      };
    },
  },
};
