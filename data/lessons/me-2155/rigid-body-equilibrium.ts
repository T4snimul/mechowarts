import { circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  bar,
  cos,
  force,
  pin,
  push,
  roller,
  shape,
  sin,
  span,
  tidy,
  turn,
} from "./parts-statics";

/** A lever on a shaft at O. Its end A is 0.4 m to the right and 0.3 m up. */
const lever = [
  bar(120, 320, 400, 110, 18),
  circle(120, 320, 16),
  dot(400, 110),
  text(94, 354, "O"),
  text(384, 72, "A"),
  line(400, 110, 400, 372, { part: "arm", dashed: true }),
  force(400, 110, 270, 140, { part: "force", tone: "action" }),
  text(422, 220, "200 N", { part: "force", tone: "action", at: "start" }),
  span(120, 372, 400, 372, "", { part: "arm" }),
  text(260, 344, "0.4 m", { part: "arm" }),
  turn(120, 320, 52, 130, 50, { part: "moment", tone: "action" }),
  text(90, 236, "M", { part: "moment", tone: "action" }),
];

/** The smallest force that turns the lever as much: across the lever. */
const least = [
  bar(120, 320, 400, 110, 18),
  circle(120, 320, 16),
  dot(400, 110),
  text(94, 354, "O"),
  text(384, 72, "A"),
  span(142, 372, 422, 162, "", { part: "long" }),
  text(320, 300, "0.5 m", { part: "long", at: "start" }),
  force(400, 110, -53.13, 112, { part: "small", tone: "action" }),
  text(486, 200, "160 N", { part: "small", tone: "action", at: "start" }),
  path("M416 98l12 16l-16 12", { part: "small", tone: "action" }),
  text(446, 98, "90°", { part: "small", at: "start", tone: "action" }),
];

/** A slanting force of 200 N at A, split into 120 N and 160 N. */
const split = [
  bar(130, 350, 370, 170, 18),
  circle(130, 350, 16),
  dot(370, 170),
  text(100, 384, "O"),
  text(344, 142, "A"),
  force(370, 170, 53.13, 160, { part: "whole" }),
  text(484, 40, "200 N", { part: "whole", at: "start" }),
  force(370, 170, 0, 96, { part: "side", tone: "action" }),
  text(482, 170, "120 N", { part: "side", tone: "action", at: "start" }),
  force(370, 170, 90, 128, { part: "up", tone: "action" }),
  text(350, 70, "160 N", { part: "up", tone: "action", at: "end" }),
  line(146, 350, 370, 350, { part: "up", dashed: true }),
  text(276, 380, "0.4 m", { part: "up" }),
  line(370, 184, 370, 350, { part: "side", dashed: true }),
  text(390, 270, "0.3 m", { part: "side", at: "start" }),
];

/** A wheel turned by two hands. */
const couple = [
  circle(340, 200, 112),
  circle(340, 200, 14),
  path("M228 200H326M354 200H452M340 214V312"),
  force(228, 200, 270, 110, { part: "left", tone: "action" }),
  text(206, 280, "80 N", { part: "left", tone: "action", at: "end" }),
  force(452, 200, 90, 110, { part: "right", tone: "action" }),
  text(474, 120, "80 N", { part: "right", tone: "action", at: "start" }),
  span(228, 366, 452, 366, "", { part: "gap" }),
  text(340, 342, "d = 0.25 m", { part: "gap" }),
  line(452, 200, 452, 366, { part: "gap", dashed: true }),
  line(228, 310, 228, 366, { part: "gap", dashed: true }),
  turn(340, 200, 58, 20, 150, { part: "moment", tone: "action" }),
];

/** Left: a force at A. Right: the same force at B, and a couple. */
const moved = [
  bar(50, 210, 270, 210, 20),
  dot(60, 210),
  dot(260, 210),
  text(60, 250, "B"),
  text(284, 180, "A"),
  force(260, 210, 270, 130, { part: "first", tone: "action" }),
  text(240, 300, "300 N", { part: "first", tone: "action", at: "end" }),
  span(60, 150, 260, 150, "", { part: "gap" }),
  text(160, 122, "0.2 m", { part: "gap" }),
  text(335, 210, "="),
  bar(410, 210, 630, 210, 20),
  dot(420, 210),
  dot(620, 210),
  text(394, 180, "B"),
  text(620, 250, "A"),
  force(420, 210, 270, 130, { part: "second", tone: "action" }),
  text(442, 310, "300 N", { part: "second", tone: "action", at: "start" }),
  turn(420, 210, 74, 100, 12, { part: "extra", tone: "action" }),
  text(484, 112, "60 N·m", { part: "extra", tone: "action", at: "start" }),
];

const beam = [
  bar(100, 200, 580, 200, 22),
  pin(100, 211),
  roller(580, 211),
  text(60, 200, "A"),
  text(620, 200, "B"),
  push(260, 188, 270, 120, { part: "load", tone: "action" }),
  text(282, 100, "900 N", { part: "load", tone: "action", at: "start" }),
  span(100, 320, 260, 320, "1 m", { part: "gaps" }),
  span(260, 320, 580, 320, "2 m", { part: "gaps" }),
];
/** The beam alone, with the reactions instead of its supports. */
const beamFree = [
  bar(130, 200, 580, 200, 22),
  dot(130, 200),
  dot(580, 200),
  text(150, 160, "A"),
  text(604, 160, "B"),
  push(280, 188, 270, 120, { part: "load" }),
  text(302, 100, "900 N", { part: "load", at: "start" }),
  push(130, 212, 90, 110, { part: "ay", tone: "action" }),
  text(152, 300, "A_y", { part: "ay", tone: "action", at: "start" }),
  push(116, 200, 0, 90, { part: "ax", tone: "action" }),
  text(60, 168, "A_x", { part: "ax", tone: "action" }),
  push(580, 212, 90, 110, { part: "b", tone: "action" }),
  text(558, 300, "B", { part: "b", tone: "action", at: "end" }),
  span(130, 366, 280, 366, "", { part: "gaps" }),
  text(205, 394, "1 m", { part: "gaps" }),
  span(280, 366, 580, 366, "", { part: "gaps" }),
  text(430, 394, "2 m", { part: "gaps" }),
];

/** The lever of a written question, with names instead of numbers. */
const asked = [
  bar(150, 330, 430, 130, 18),
  circle(150, 330, 16),
  dot(430, 130),
  text(120, 364, "O"),
  text(414, 92, "A"),
  line(166, 330, 420, 330, { dashed: true }),
  arc(150, 330, 100, 0, 35.5),
  text(268, 300, "θ"),
  force(430, 130, 270, 130, { tone: "action" }),
  text(452, 220, "F", { tone: "action", at: "start" }),
  text(276, 200, "L", { at: "end" }),
];

/** An L-shaped crank with a pin at B. */
const crank = [
  shape([
    [170, 80],
    [200, 80],
    [200, 280],
    [540, 280],
    [540, 310],
    [170, 310],
  ]),
  dot(185, 295),
  dot(410, 295),
  dot(520, 295),
  text(160, 334, "B", { at: "end" }),
  text(410, 256, "C"),
  text(520, 256, "D"),
  dot(185, 96),
  text(185, 50, "A"),
  force(202, 96, 0, 120, { tone: "action" }),
  text(344, 96, "P", { tone: "action", at: "start" }),
  span(130, 96, 130, 295, "a", { other: true }),
  span(185, 350, 410, 350, "b"),
  span(410, 350, 520, 350, "c"),
];

const lesson: Lesson = {
  id: "rigid-body-equilibrium",
  course: "ME 2155",
  title: "Moments, couples and a rigid body at rest",
  topics: ["Statics of particles and rigid bodies"],
  asked:
    "In every final since 2015, for 5 or 6 marks, often twice in one paper, and in the class tests of 2023 and 2024. Most questions ask for the moment of a force, for a couple, or for a force moved to another point.",
  recap: "write",
  stages: {
    lever: {
      label:
        "A lever on a shaft at O. Its end A is 0.4 metres to the right of O and 0.3 metres above it. A force of 200 newtons pulls A straight down.",
      draw: lever,
    },
    least: {
      label:
        "The same lever, 0.5 metres long. A force of 160 newtons at A stands at a right angle to the lever.",
      draw: least,
    },
    split: {
      label:
        "A slanting force of 200 newtons at A, split into 120 newtons to the right and 160 newtons up.",
      draw: split,
    },
    couple: {
      label:
        "A wheel with two equal and opposite forces of 80 newtons, 0.25 metres apart. The left one points down and the right one up.",
      draw: couple,
    },
    moved: {
      label:
        "On the left a force of 300 newtons down at A, 0.2 metres from B. On the right the same force at B, together with a clockwise couple of 60 newton metres.",
      draw: moved,
    },
    supports: {
      head: ["Support", "It stops", "Unknowns"],
      rows: [
        ["Roller, cable", "One direction", "1 force"],
        ["Pin, hinge", "Both directions", "2 forces"],
        ["Fixed end", "Both, and turning", "2 forces, 1 moment"],
      ],
    },
    beam: {
      label:
        "A beam of three metres with a pin at A and a roller at B. A load of 900 newtons pushes down one metre from A.",
      draw: beam,
    },
    beamFree: {
      label:
        "The free body diagram of the beam: the load down, the pin forces A x and A y, and the roller force B up.",
      draw: beamFree,
    },
    write: {
      steps: [
        "$M = Fd$, with $d$ at 90° to the force",
        "By parts: $M_O = xF_y - yF_x$",
        "Moving a force adds the couple $Fd$",
        "Force and couple to one force: $d = M/F$",
        "At rest: $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M = 0$",
      ],
    },
  },
  scenes: [
    {
      id: "moment",
      title: "The moment of a force",
      lines: [
        {
          say: "A particle can only move. A rigid body can also turn. How strongly a force turns it is called the moment of the force.",
          cue: "lever:force,moment",
        },
        {
          say: "The moment is the force times its arm. The arm is the shortest distance from the point to the line of the force.",
          cue: "lever:arm,force",
          formula: "M_O = Fd",
        },
        {
          say: "So here the arm is the horizontal distance, and not the length of the lever. The moment turns clockwise.",
          cue: "lever:arm,moment",
          formula: "M_O = 200 \\times 0.4 = 80\\ \\text{N}\\cdot\\text{m}",
        },
        {
          say: "Which smallest force at A does the same? The one with the longest arm. It stands at a right angle to the lever.",
          cue: "least:small,long",
          formula: "F_{min} = \\dfrac{80}{0.5} = 160\\ \\text{N}",
        },
      ],
      stop: {
        question:
          "You turn a nut with a spanner. Your pull points exactly at the nut. How big is the moment?",
        choices: [
          "As big as it can be",
          "Zero, because the force has no arm",
          "Pull times the length of the spanner",
          "Half of the biggest one",
        ],
        answer: 1,
        because:
          "The line of the force goes through the nut. So its distance to the nut is zero, and it does not turn it at all.",
      },
    },
    {
      id: "parts",
      title: "Split it first",
      lines: [
        {
          say: "Often the arm is hard to see. Then split the force into two parts, and add their moments.",
          cue: "split:whole,side,up",
        },
        {
          say: "This is Varignon's theorem: the moment of a force is the sum of the moments of its components.",
          cue: "split:side,up",
          formula: "M_O = xF_y - yF_x",
        },
        {
          say: "The part that points up turns counterclockwise, so it is plus. The part to the right turns clockwise, so it is minus.",
          cue: "split:up,side",
          formula: "M_O = 64 - 36 = 28\\ \\text{N}\\cdot\\text{m}",
        },
      ],
    },
    {
      id: "couple",
      title: "Couples",
      lines: [
        {
          say: "Two equal and opposite forces with a gap between them make a couple. Together they push nowhere. They only turn.",
          cue: "couple:left,right,gap",
          formula: "M = Fd = 80 \\times 0.25 = 20\\ \\text{N}\\cdot\\text{m}",
        },
        {
          say: "A couple has the same moment about every point. So you may put it anywhere on the body.",
          cue: "couple:moment",
        },
        {
          say: "This lets us move a force. Push at B instead of A, with the same force. The body no longer turns as before.",
          cue: "moved:first,second",
          formula: "",
        },
        {
          say: "So add the couple that is missing: the moment that the old force had about B. Now both pictures do the same to the body.",
          cue: "moved:second,extra,gap",
          formula: "M_B = 300 \\times 0.2 = 60\\ \\text{N}\\cdot\\text{m}",
        },
        {
          say: "It also works backwards. A force and a couple become one single force, moved to the side by the moment over the force.",
          cue: "moved:first,gap",
          formula: "d = \\dfrac{M}{F}",
        },
      ],
      stop: {
        question:
          "A couple of 40 N·m acts at the end of a beam 2 m long. How big is its moment about the other end?",
        say: "A couple of forty newton metres acts at the end of a beam, two metres long. How big is its moment about the other end?",
        choices: ["80 N·m", "20 N·m", "0", "40 N·m"],
        answer: 3,
        because:
          "A couple has no resultant force. So its moment is the same about every point.",
      },
    },
    {
      id: "rest",
      title: "At rest",
      lines: [
        {
          say: "A rigid body is at rest when nothing pushes it away, and nothing turns it. That gives three equations.",
          cue: "beam",
          formula: "\\sum F_x = \\sum F_y = \\sum M = 0",
        },
        {
          say: "Take the supports away, and draw what they did. A roller gives one force, a pin two, and a fixed end also a moment.",
          cue: "supports:3",
        },
        {
          say: "So this is the free body diagram of the beam.",
          cue: "beamFree:ax,ay,b,load",
        },
        {
          say: "Take moments about A first. Both forces at A have no arm there, so only one unknown is left.",
          cue: "beamFree:b,load,gaps",
          formula: "3B - 900 = 0, \\quad B = 300\\ \\text{N}",
        },
        {
          say: "The other two equations give the forces at the pin.",
          cue: "beamFree:ax,ay",
          formula: "A_y = 600\\ \\text{N}, \\quad A_x = 0",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the point first, and then the moment: force times the shortest distance. Say whether it is clockwise.",
          cue: "write:1",
        },
        {
          say: "For a slanting force, use its two parts, with plus for counterclockwise.",
          cue: "write:2",
        },
        {
          say: "Move a force to another point, and add the couple.",
          cue: "write:3",
        },
        {
          say: "A force and a couple together become one force, moved to the side.",
          cue: "write:4",
        },
        {
          say: "For a body at rest, draw it without its supports. Then take moments about the point with the most unknown forces.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const f = rand.of([80, 120, 150]);
    const long = rand.of([0.5, 0.6, 0.8]);
    const lean = rand.of([30, 50, 60]);
    const turned = rand.of([18, 36, 54]);
    const hand = rand.of([0.3, 0.45, 0.6]);
    const x = rand.of([0.2, 0.3, 0.5]);
    const y = rand.of([0.1, 0.15]);
    const fx = rand.of([60, 90]);
    const fy = rand.of([80, 110]);
    const big = rand.of([200, 250, 400]);
    const spin = rand.of([50, 80, 120]);
    const load = rand.of([600, 800, 1200]);
    const from = rand.of([1, 1.5, 3]);
    return [
      number(
        `A lever of ${long} m goes up from a shaft, ${lean}° above the horizontal. A vertical force of ${f} N pulls its end down. How big is the moment about the shaft?`,
        f * long * cos(lean),
        "N·m",
        `The arm is horizontal: $d = ${long}\\cos ${lean}^\\circ = ${tidy(long * cos(lean), 3)}$ m. So $M = ${tidy(f * long * cos(lean), 2)}$ N·m.`,
      ),
      number(
        `A moment of ${turned} N·m is needed about a shaft. You push at the end of a lever that is ${hand} m long. What is the smallest force that does it?`,
        turned / hand,
        "N",
        `Push at a right angle to the lever. Then the arm is the whole length: $F = ${turned}/${hand} = ${tidy(turned / hand)}$ N.`,
      ),
      number(
        `A force acts at the point x = ${x} m, y = ${y} m. Its components are $F_x = ${fx}$ N to the right and $F_y = ${fy}$ N up. How big is its moment about the origin? Counterclockwise is plus.`,
        x * fy - y * fx,
        "N·m",
        `$M = xF_y - yF_x = ${x} \\times ${fy} - ${y} \\times ${fx} = ${tidy(x * fy - y * fx, 2)}$ N·m.`,
      ),
      number(
        `A force of ${big} N and a couple of ${spin} N·m act on a plate. One single force shall replace both. How far is its line from the line of the first force, in millimetres?`,
        (1000 * spin) / big,
        "mm",
        `$d = M/F = ${spin}/${big} = ${tidy(spin / big, 3)}$ m, or ${tidy((1000 * spin) / big)} mm. The size and the direction of the force stay the same.`,
      ),
      sort(
        rand,
        "How many unknowns does each support give, in a plane?",
        {
          One: ["A roller", "A cable"],
          Two: ["A pin", "A hinge on a wall"],
          Three: ["A beam end fixed in a wall"],
        },
        "Ask what the support stops: one direction, both, or both and turning.",
      ),
      number(
        `A beam of 4 m lies on a pin at A and a roller at B, at its ends. A load of ${load} N acts ${from} m from A. How big is the force at B?`,
        (load * from) / 4,
        "N",
        `Moments about A: $4B = ${load} \\times ${from}$, so $B = ${tidy((load * from) / 4)}$ N.`,
      ),
      choice(
        rand,
        "You move a force to another point of a rigid body, off its own line. What must you add, so that nothing changes?",
        [
          "A couple, equal to the old moment about the new point",
          "An opposite force at the old point",
          "A second force, equal to the first one",
          "Nothing, because a force may slide",
        ],
        "A force may slide only along its own line. Off this line its moment changes, and the couple makes up for it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const f = rand.of([120, 180, 240]);
      const long = rand.of([0.4, 0.6]);
      const lean = rand.of([40, 50, 55]);
      const heavy = 2 * f;
      const m = f * long * cos(lean);
      return {
        ask: `A vertical force F = ${f} N acts at the end A of a lever with L = ${long} m and θ = ${lean}°, as shown. Find (i) its moment about O, (ii) the horizontal force at A with the same moment, (iii) the smallest force at A with the same moment, (iv) how far from the shaft, along the lever, a vertical force of ${heavy} N has the same moment.`,
        guide: [
          [
            1.5,
            `$M_O = ${f} \\times ${long}\\cos ${lean}^\\circ = ${tidy(m, 2)}$ N·m, clockwise`,
          ],
          [
            1.5,
            `Horizontal, to the right: the arm is $${long}\\sin ${lean}^\\circ = ${tidy(long * sin(lean), 3)}$ m, so ${tidy(m / (long * sin(lean)))} N`,
          ],
          [
            1.5,
            `Smallest: at 90° to OA, so $${tidy(m, 2)}/${long} = ${tidy(m / long)}$ N, down to the right`,
          ],
          [
            1.5,
            `$${heavy} \\times s\\cos ${lean}^\\circ = ${tidy(m, 2)}$, so $s = ${tidy(m / (heavy * cos(lean)), 3)}$ m, half of the lever`,
          ],
        ],
        figure: {
          label:
            "A lever from the shaft O up to A, with a vertical force at A.",
          draw: asked,
        },
      };
    },
    (rand) => {
      const p = rand.of([60, 90, 120]);
      const a = rand.of([80, 120]);
      const c = rand.of([40, 50, 60]);
      const m = (p * a) / 1000;
      return {
        ask: `A horizontal force P = ${p} N pulls the crank at A to the right, as shown. a = ${a} mm, b = 150 mm and c = ${c} mm. (i) Replace P by a force and a couple at B. (ii) Find two vertical forces at C and D that give the same couple.`,
        guide: [
          [1, `The force at B: ${p} N to the right`],
          [
            2,
            `The couple: $M_B = ${p} \\times ${a / 1000} = ${tidy(m, 2)}$ N·m, clockwise`,
          ],
          [
            2,
            `The two forces are equal and opposite, ${c} mm apart: $F = ${tidy(m, 2)}/${c / 1000} = ${tidy(m / (c / 1000))}$ N`,
          ],
          [
            1,
            "To turn clockwise, the force at C points up and the one at D points down. The distance b does not matter for a couple",
          ],
        ],
        figure: {
          label:
            "An L-shaped crank with a pin at B. A is at height a above B. C and D lie to the right of B.",
          draw: crank,
        },
      };
    },
  ],
  past: {
    test: [
      "4302218e-839e-4a65-a001-25e25e52890a",
      "6982c25c-de9c-4516-8dd9-781a4a388a6d",
      "e1b1fe1c-9a9e-4452-809b-9eb0681247ee",
    ],
    final: [
      "725982df-b044-4edb-9db9-ceb26c979e10",
      "84aa6a30-cfe4-4835-8bd9-c7a2185b20b7",
      "dd1d78d7-97b4-4d9f-b569-d127553bf61e",
      "6ada83da-04f3-4dd6-b37f-9e701990d79f",
      "a9d03408-0046-433b-a969-2803c40c135d",
      "13ebb7e3-594a-4ff8-9916-24c8f33674d9",
    ],
  },
};
export default lesson;
