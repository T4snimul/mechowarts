import {
  arc,
  across,
  beside,
  block,
  chainLine,
  cos,
  cut,
  cutOff,
  cuttingLine,
  eyeAt,
  hatch,
  joinCircles,
  prism,
  rod,
  setSquare,
  sin,
  three,
  tidy,
  toward,
  turned,
  view,
  type Body,
  type Point,
  type Solid,
} from "@/data/lessons/me-1130/parts-me1130-lab";
import { box, dot, line, text, type Draw } from "../draw";
import type { Play } from "../types";

// ---- Two set squares -------------------------------------------------------

const P: Point = [330, 280];

// ---- A plate on an A4 sheet ------------------------------------------------

/** The free space on the sheet in mm, and how big it is drawn. */
const room = 190;
const onPaper = (long: number, up: number, down: number) => (long * up) / down;

// ---- A part with a foot, a wall and a groove -------------------------------

const footed = (foot: number, wall: number, groove: number): Solid => [
  block(0, 100, 0, 60, 0, foot),
  block(0, wall, 0, 60, 0, 70),
  ...(groove ? [cut(block(wall, 101, 20, 40, foot - groove, foot + 1))] : []),
];
/** The groove never cuts through the foot. */
const depthOf = (foot: number, groove: number) => Math.min(groove, foot - 5);

// ---- An arc between two circles --------------------------------------------

const [R1, R2, apart] = [40, 30, 140];

// ---- A box in perspective --------------------------------------------------

const room3: Solid = [block(0, 120, 0, 90, 0, 100)];

// ---- A cube that is turned -------------------------------------------------

const cube: Solid = [block(-50, 50, -50, 50, -50, 50)];
const lengths = (turn: number, tilt: number) => [
  Math.hypot(cos(turn), sin(turn) * sin(tilt)),
  Math.hypot(sin(turn), cos(turn) * sin(tilt)),
  cos(tilt),
];

// ---- A plate with two holes ------------------------------------------------

const [plainHole, big, narrow] = [
  { x: 32, y: 22, r: 14 },
  { x: 96, y: 42, r: 16 },
  { x: 96, y: 42, r: 10 },
];
const plate: Solid = [
  block(0, 130, 0, 64, 0, 34),
  cut(rod([32, 22, -1], [0, 0, 1], 14, 40)),
  cut(rod([96, 42, -1], [0, 0, 1], 10, 40)),
  cut(rod([96, 42, 18], [0, 0, 1], 16, 20)),
];
/** How wide a round hole looks when it is cut at this depth. */
const looks = (hole: { y: number; r: number }, y: number) =>
  Math.abs(y - hole.y) < hole.r
    ? 2 * Math.sqrt(hole.r ** 2 - (y - hole.y) ** 2)
    : 0;

// ---- A block with its front corner cut off ---------------------------------

const cornered = (deep: number, high: number, slope: number): Solid => {
  const whole = block(0, 80, 0, 60, 0, 60);
  if (!deep || high === 60) return [whole];
  // A slope that is drawn a little further, so that it leaves no thin skin.
  const rise = (60 - high) / deep;
  const away: Body = slope
    ? prism(
        "x",
        [
          [-1, high - rise],
          [deep + 1 / rise, 61],
          [-1, 61],
        ],
        -1,
        81,
      )
    : block(-1, 81, -1, deep, high || -1, 61);
  return [whole, cut(away)];
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-equipment": {
    knobs: [
      {
        id: "one",
        name: "30-60 square",
        unit: "°",
        from: 30,
        to: 90,
        step: 30,
        start: 30,
      },
      {
        id: "two",
        name: "45 square on it",
        unit: "°",
        from: -90,
        to: 90,
        step: 45,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Draw a line at 75° to the blade.",
        hint: "One square gives 30° or 60°, the other adds 45°.",
        done: ({ one, two }) => one + two === 75,
      },
      {
        ask: "Now draw a line at 15°.",
        hint: "Turn the second square the other way, so that it takes 45° away.",
        done: ({ one, two }) => one + two === 15,
      },
      {
        ask: "Draw a line that leans to the left and stands at 30° to the blade on that side.",
        hint: "Counted from the right, that is 150°. Which two angles make 150?",
        done: ({ one, two }) => one + two === 150,
      },
    ],
    show: ({ one, two }) => {
      const sum = one + two;
      return {
        label: `A set square with ${one} degrees stands on the blade. ${two ? `The other one ${two > 0 ? "adds" : "takes away"} ${Math.abs(two)} degrees. ` : ""}The line stands at ${sum} degrees.`,
        draw: [
          line(30, 280, 650, 280),
          text(600, 312, "blade"),
          // The same square each time: its short edge is 130, its long one 225.
          one === 90
            ? setSquare(P, 90, 0, 130, {}, 0.42, 225)
            : setSquare(P, one, 0, one === 30 ? 225 : 130),
          two
            ? setSquare(P, two, one, 140, two > 0 ? {} : { dashed: true })
            : [],
          line(...P, ...toward(P, sum, sum < 0 ? 140 : 250), {
            tone: "action",
          }),
          sum > 5 ? arc(P, 60, 1, sum - 1, { tone: "action" }) : [],
          text(90, 40, `${String(sum).replace("-", "−")}°`, { tone: "action" }),
        ],
        read: [
          ["Angles", `${one}° ${two < 0 ? "−" : "+"} ${Math.abs(two)}°`],
          ["Line at", `${String(sum).replace("-", "−")}°`],
        ],
      };
    },
  },
  "lab-scale-dimensioning": {
    knobs: [
      {
        id: "long",
        name: "Real length",
        unit: "mm",
        from: 20,
        to: 1200,
        step: 20,
        start: 900,
      },
      { id: "up", name: "Paper", from: 1, to: 10, step: 1, start: 1 },
      { id: "down", name: "Part", from: 1, to: 10, step: 1, start: 1 },
    ],
    goals: [
      {
        ask: "A plate is 900 mm long, and the sheet has 190 mm of room. Draw it as big as it fits, with a usual scale: 1:2, 1:5 or 1:10.",
        hint: "Leave Paper at 1. At which scale does 900 become less than 190 for the first time?",
        done: ({ long, up, down }) => long === 900 && up === 1 && down === 5,
      },
      {
        ask: "A small lock is only 20 mm long. Draw it 100 mm long.",
        hint: "Now the paper gets the bigger number.",
        done: ({ long, up, down }) =>
          long === 20 && Math.abs(up / down - 5) < 1e-9,
      },
      {
        ask: "On a sheet at 1:10, a frame is 60 mm long. Set its real length.",
        hint: "The part is ten times as long as its picture.",
        done: ({ long, up, down }) => long === 600 && up === 1 && down === 10,
      },
    ],
    show: ({ long, up, down }) => {
      const paper = onPaper(long, up, down);
      const fits = paper <= room;
      const w = Math.min(paper, room + 14) * 3;
      const h = Math.min(paper * 0.45, 86) * 3;
      const [x, y] = fits ? [340 - w / 2, 170 - h / 2] : [55, 40];
      return {
        label: `A plate of ${long} millimetres at a scale of ${up} to ${down}. On paper it is ${tidy(paper, 1)} millimetres long${fits ? " and fits" : ", too long for the sheet"}.`,
        draw: [
          box(55, 4, 570, 390, [], { tone: "soft" }),
          fits
            ? [
                box(x, y, w, h, [], { tone: "action" }),
                w > 110
                  ? across(x, x + w, y + h + 52, String(long), {
                      from: y + h,
                    })
                  : text(340, y + h + 32, String(long)),
              ]
            : [
                line(x, y, x + w, y, { tone: "action" }),
                line(x, y, x, y + h, { tone: "action" }),
                line(x, y + h, x + w, y + h, { tone: "action" }),
                text(340, 346, "too long for the sheet"),
              ],
        ],
        read: [
          ["Scale", `${up}:${down}`],
          ["On paper", `${tidy(paper, 1)} mm`],
          ["Number at the dimension", `${long}`],
        ],
      };
    },
  },
  "lab-orthographic": {
    knobs: [
      {
        id: "foot",
        name: "Height of the foot",
        unit: "mm",
        from: 10,
        to: 60,
        step: 5,
        start: 20,
      },
      {
        id: "wall",
        name: "Width of the wall",
        unit: "mm",
        from: 20,
        to: 80,
        step: 5,
        start: 30,
      },
      {
        id: "groove",
        name: "Depth of a groove",
        unit: "mm",
        from: 0,
        to: 30,
        step: 5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Bring a dashed line into the front view.",
        hint: "Something has to lie behind the front face. The groove runs along the middle of the foot.",
        done: ({ foot, groove }) => depthOf(foot, groove) > 0,
      },
      {
        ask: "The whole part is 70 mm high. Put the level dashed line exactly at half its height.",
        hint: "The line is the bottom of the groove: height of the foot minus depth of the groove.",
        done: ({ foot, groove }) =>
          depthOf(foot, groove) > 0 && foot - depthOf(foot, groove) === 35,
      },
      {
        ask: "Now take the groove away, and make an L whose foot is half as high as the wall and sticks out half of the width.",
        hint: "The part is 100 mm wide and 70 mm high.",
        done: ({ foot, wall, groove }) => !groove && foot === 35 && wall === 50,
      },
    ],
    show: ({ foot, wall, groove }) => {
      const deep = depthOf(foot, groove);
      const part = footed(foot, wall, deep);
      const views = three(part, [100, 60, 70], {
        x: 40,
        y: 350,
        scale: 1.8,
        gap: 50,
      });
      const dashes = [views.front, views.top, views.right].map((one) =>
        one.dashes(),
      );
      return {
        label: `Three views of a part with a foot ${foot} high, a wall ${wall} wide${deep ? ` and a groove ${deep} deep in the foot` : ""}, and its isometric picture. The front view has ${dashes[0]} dashed lines.`,
        draw: [
          views.draw,
          text(130, 386, "front"),
          text(324, 386, "right"),
          text(250, 40, "top", { at: "start" }),
          view(part, "iso", { at: [452, 230], scale: 1.4, hidden: false }).draw,
        ],
        read: [
          ["Dashed lines in front", `${dashes[0]}`],
          ["Dashed lines from the right", `${dashes[2]}`],
          ...(deep
            ? [
                ["Bottom of the groove", `${foot - deep} mm up`] as [
                  string,
                  string,
                ],
              ]
            : []),
        ],
      };
    },
  },
  "lab-geometric-construction": {
    knobs: [
      {
        id: "r",
        name: "Radius of the arc",
        unit: "mm",
        from: 10,
        to: 120,
        step: 5,
        start: 20,
      },
      {
        id: "around",
        name: "0 between, 1 around",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The circles have radii of 40 mm and 30 mm, and their centres are 140 mm apart. Find the smallest arc between them that touches both.",
        hint: "There is a gap between the circles. How wide is it, and which part of it is the radius?",
        done: ({ r, around }) => !around && r === 35,
      },
      {
        ask: "Now lay the smallest arc around both circles.",
        hint: "It has to reach from one far side to the other: 40 + 140 + 30 is its diameter.",
        done: ({ r, around }) => around === 1 && r === 105,
      },
      {
        ask: "Go back between them. Put C exactly 100 mm from the centre of the left circle.",
        hint: "From outside, both radii add up. The left circle has 40 mm.",
        done: ({ r, around }) => !around && r === 60,
      },
    ],
    show: ({ r, around }) => {
      const s = 1.9;
      const { centre, draw } = joinCircles(
        [208, 306],
        R1 * s,
        [208 + apart * s, 306],
        R2 * s,
        r * s,
        around === 1,
      );
      const [d1, d2] = around ? [r - R1, r - R2] : [r + R1, r + R2];
      return {
        label: `Two circles, and an arc with a radius of ${r} millimetres ${around ? "around" : "between"} them. ${centre ? "It touches both." : "It is too small to reach both."}`,
        draw: [draw, centre ? [] : text(340, 60, "too small")],
        read: [
          ["C to the left centre", d1 > 0 ? `${d1} mm` : "none"],
          ["C to the right centre", d2 > 0 ? `${d2} mm` : "none"],
          ["Needed together", `${apart} mm or more`],
        ],
      };
    },
  },
  "lab-oblique-perspective": {
    knobs: [
      {
        id: "side",
        name: "Eye to the right",
        unit: "cm",
        from: -60,
        to: 260,
        step: 20,
        start: 220,
      },
      {
        id: "high",
        name: "Eye height",
        unit: "cm",
        from: 20,
        to: 240,
        step: 10,
        start: 60,
      },
      {
        id: "away",
        name: "Distance",
        unit: "cm",
        from: 100,
        to: 900,
        step: 50,
        start: 250,
      },
    ],
    goals: [
      {
        ask: "The box is 100 cm high. Look on top of it.",
        hint: "You see the top when the horizon lies above it.",
        done: ({ high }) => high > 100,
      },
      {
        ask: "Make the back edge look at least 90% as long as the front edge.",
        hint: "Close by, depth looks strong. Where does it look flat?",
        done: ({ away }) => away / (away + 90) >= 0.9,
      },
      {
        ask: "Stand so that you see only the front face, and nothing else.",
        hint: "The vanishing point has to lie inside the front face. The box is 120 cm wide.",
        done: ({ side, high }) =>
          side >= 0 && side <= 120 && high > 0 && high <= 100,
      },
    ],
    show: ({ side, high, away }) => {
      const s = 1.35;
      const at: Point = [190, 392];
      const seen = view(room3, eyeAt([side, -away, high]), {
        at,
        scale: s,
        hidden: false,
      });
      const point: Point = [at[0] + side * s, at[1] - high * s];
      const share = (100 * away) / (away + 90);
      return {
        label: `A box in one-point perspective. The eye is ${high} centimetres high and ${away} away. The back edge looks ${tidy(share, 0)} percent as long as the front edge.`,
        draw: [
          line(20, point[1], 660, point[1], { tone: "soft" }),
          (
            [
              [0, 100],
              [120, 100],
              [120, 0],
              [0, 0],
            ] as Point[]
          ).map(([x, z]) =>
            line(...seen.at(x, 0, z), ...point, {
              dashed: true,
              tone: "action",
            }),
          ),
          seen.draw,
          dot(...point, { tone: "action" }),
          text(80, point[1] - 24, "horizon"),
        ],
        read: [
          ["Horizon", `${high} cm high`],
          ["Back edge", `${tidy(share, 0)}% of the front edge`],
        ],
      };
    },
  },
  "lab-isometric": {
    knobs: [
      {
        id: "turn",
        name: "Walk around it",
        unit: "°",
        from: 0,
        to: 90,
        step: 1,
        start: 20,
      },
      {
        id: "tilt",
        name: "Look down",
        unit: "°",
        from: 0,
        to: 90,
        step: 1,
        start: 15,
      },
    ],
    goals: [
      {
        ask: "This is a cube. Make it isometric: all three edges look equally long, within 1%.",
        hint: "First walk until width and depth are equal. Then look down until the height is as long as they are.",
        done: ({ turn, tilt }) => {
          const all = lengths(turn, tilt);
          return Math.max(...all) - Math.min(...all) <= 0.01;
        },
      },
      {
        ask: "Now find a plain front view.",
        hint: "Then the width and the height are true, and the depth has disappeared.",
        done: ({ turn, tilt }) => !turn && !tilt,
      },
      {
        ask: "Make a dimetric picture: width and depth are equal, but the height is over 95%.",
        hint: "Stand at the corner again, but look down much less.",
        done: ({ turn, tilt }) => turn === 45 && tilt > 0 && cos(tilt) > 0.95,
      },
    ],
    show: ({ turn, tilt }) => {
      const [w, d, h] = lengths(turn, tilt);
      const seen = view(cube, turned(turn, tilt), {
        at: [340, 205],
        scale: 2,
        hidden: false,
      });
      return {
        label: `A cube, seen from ${turn} degrees to the right and ${tilt} degrees above. Its width looks ${tidy(100 * w, 0)} percent long, its depth ${tidy(100 * d, 0)} and its height ${tidy(100 * h, 0)}.`,
        draw: seen.draw,
        read: [
          ["Width", `${tidy(100 * w, 1)}%`],
          ["Depth", `${tidy(100 * d, 1)}%`],
          ["Height", `${tidy(100 * h, 1)}%`],
        ],
      };
    },
  },
  "lab-auxiliary-views": {
    knobs: [
      {
        id: "angle",
        name: "Slope",
        unit: "°",
        from: 0,
        to: 75,
        step: 1,
        start: 30,
      },
    ],
    goals: [
      {
        ask: "The slanted face is 80 mm long. Set the slope so that it looks only 40 mm long from above.",
        hint: "From above you see 80 times the cosine of the slope.",
        done: ({ angle }) => angle === 60,
      },
      {
        ask: "Make the face equally long in the view from above and in the view from the right.",
        hint: "From the right you see 80 times the sine. When are sine and cosine equal?",
        done: ({ angle }) => angle === 45,
      },
      {
        ask: "Leave the face slanted, but let the top view show more than 98% of its length.",
        hint: "For small angles the cosine is close to 1.",
        done: ({ angle }) => angle > 0 && cos(angle) > 0.98,
      },
    ],
    show: ({ angle }) => {
      const [wide, up] = [80 * cos(angle), 80 * sin(angle)];
      const n = [sin(angle), 0, cos(angle)] as const;
      const mid = [10 + wide / 2, 20, 15 + up / 2] as const;
      const part: Solid = [
        prism(
          "y",
          [
            [0, 0],
            [10 + wide, 0],
            [10 + wide, 15],
            [10, 15 + up],
            [0, 15 + up],
          ],
          0,
          40,
        ),
        cut(rod([mid[0] + n[0], 20, mid[2] + n[2]], [-n[0], 0, -n[2]], 12, 7)),
      ];
      const d = 10 * n[0] + (15 + up) * n[2];
      const at: Point = [50, 398];
      const flat = ([x, , z]: readonly number[]) =>
        Math.abs(x * n[0] + z * n[2] - d) > 0.02;
      const aux = beside(angle, d, 14);
      return {
        label: `A part with a face that slopes at ${angle} degrees: front view, top view above it, and beside the slope an auxiliary view with its true length of 80. From above it looks ${tidy(wide, 1)} long.`,
        draw: [
          view(part, "front", { at, scale: 1.9 }).draw,
          view(part, "top", { at: [50, 158], scale: 1.9, hidden: false }).draw,
          view(part, aux, {
            at,
            scale: 1.9,
            hidden: false,
            tone: "action",
            skip: flat,
          }).draw,
          view(part, "iso", { at: [440, 330], scale: 1.4, hidden: false }).draw,
          text(50, 50, "from above", { at: "start" }),
        ],
        read: [
          ["True length", "80 mm"],
          ["From above", `${tidy(wide, 1)} mm`],
          ["From the right", `${tidy(up, 1)} mm`],
        ],
      };
    },
  },
  "lab-sectional-views": {
    knobs: [
      {
        id: "y",
        name: "Cut behind the front face",
        unit: "mm",
        from: 2,
        to: 62,
        step: 1,
        start: 12,
      },
    ],
    goals: [
      {
        ask: "The left hole has a diameter of 28 mm. Move the cut until it looks that wide in the section.",
        hint: "Only a cut through the axis shows the full width.",
        done: ({ y }) => y === plainHole.y,
      },
      {
        ask: "Find a cut that shows no hole at all.",
        hint: "Stay close to an edge of the plate. The section is then one hatched field.",
        done: ({ y }) => !looks(plainHole, y) && !looks(big, y),
      },
      {
        ask: "One cut can go through all three circles. Find it.",
        hint: "Look at the top view: the line has to cross the left hole and the smaller circle on the right.",
        done: ({ y }) => looks(plainHole, y) > 0 && looks(narrow, y) > 0,
      },
    ],
    show: ({ y }) => {
      const half: Solid = [...plate, cutOff([0, -1, 0], -y)];
      const s = 2.4;
      const above = view(plate, "top", {
        at: [180, 180],
        scale: s,
        hidden: false,
      });
      const seen = view(half, "front", {
        at: [180, 340],
        scale: s,
        hidden: false,
      });
      const [left, right] = [looks(plainHole, y), looks(big, y)];
      return {
        label: `A plate with two holes, seen from above, with a cutting plane ${y} millimetres behind its front face. Below it the section. The left hole looks ${tidy(left, 1)} wide in it, the right one ${tidy(right, 1)}.`,
        draw: [
          above.draw,
          cuttingLine([above.at(-14, y, 0), above.at(144, y, 0)], "A", {
            tone: "action",
          }),
          seen.draw,
          hatch(
            half,
            [0, y + 0.02, 0],
            [
              [1, 0, 0],
              [0, 0, 1],
            ],
            140,
            seen.at,
            6,
            { tone: "action" },
          ),
          left ? chainLine(seen.at(32, 0, -4), seen.at(32, 0, 38)) : [],
          right ? chainLine(seen.at(96, 0, -4), seen.at(96, 0, 38)) : [],
          text(336, 386, "section A-A"),
        ],
        read: [
          ["Left hole looks", left ? `${tidy(left, 1)} mm wide` : "not cut"],
          ["Right hole looks", right ? `${tidy(right, 1)} mm wide` : "not cut"],
        ],
      };
    },
  },
  "lab-missing-views": {
    knobs: [
      {
        id: "deep",
        name: "Cut from the front",
        unit: "mm",
        from: 0,
        to: 50,
        step: 5,
        start: 15,
      },
      {
        id: "high",
        name: "Cut down to",
        unit: "mm",
        from: 0,
        to: 60,
        step: 5,
        start: 45,
      },
      {
        id: "slope",
        name: "0 step, 1 slope",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The block is 60 mm deep and 60 mm high. Make a step whose line lies in the middle of the top view, and 20 mm above the lower edge in the front view.",
        hint: "The line in the top view shows how deep the cut is, the one in the front view how low it goes.",
        done: ({ deep, high, slope }) => deep === 30 && high === 20 && !slope,
      },
      {
        ask: "Keep front and top view exactly as they are, but make another part.",
        hint: "Only the right view tells the two apart.",
        done: ({ deep, high, slope }) =>
          deep === 30 && high === 20 && slope === 1,
      },
      {
        ask: "Now find a part with a line in the top view, but none in the front view.",
        hint: "Let the slanted face run all the way down to the lower edge.",
        done: ({ deep, high, slope }) => slope === 1 && high === 0 && deep > 0,
      },
    ],
    show: ({ deep, high, slope }) => {
      const part = cornered(deep, high, slope);
      const views = three(part, [80, 60, 60], {
        x: 40,
        y: 350,
        scale: 1.9,
        gap: 56,
      });
      const marks: Draw = [
        text(116, 386, "front"),
        text(305, 386, "right"),
        text(212, 30, "top", { at: "start" }),
      ];
      const cutAway = deep > 0 && high < 60;
      return {
        label: `Front, top and right view of a block${cutAway ? ` with a ${slope ? "slope" : "step"} at its upper front edge, ${deep} deep and down to ${high}` : " with nothing cut away"}, and its isometric picture.`,
        draw: [
          views.draw,
          marks,
          view(part, "iso", { at: [440, 224], scale: 1.5, hidden: false }).draw,
        ],
        read: [
          [
            "Line in the top view",
            cutAway && (slope || high) ? `${deep} mm from the front` : "none",
          ],
          [
            "Line in the front view",
            cutAway && high ? `${high} mm up` : "none",
          ],
        ],
      };
    },
  },
};
