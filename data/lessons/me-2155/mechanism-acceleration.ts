import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  bar,
  cos,
  degrees,
  force,
  pin,
  sin,
  span,
  surface,
  tidy,
  toward,
  turn,
} from "./parts-statics";

/** Crank 0.1 m, rod 0.17 m, crank at 53.1 degrees: 1500 pixels for a metre. */
const crankAngle = degrees(Math.atan2(4, 3));
const engine = (crank: string, rod: string, numbers = true) => [
  circle(170, 250, 150, [], { tone: "soft" }),
  line(170, 250, 440, 250, { tone: "soft", dashed: true }),
  surface(400, 284, 660, 284, { part: "slider", tone: "soft" }),
  surface(660, 216, 400, 216, { part: "slider", tone: "soft" }),
  box(445, 222, 80, 56, "D", { part: "slider" }),
  bar(170, 250, 260, 130, 14, { part: "crank" }),
  bar(260, 130, 445, 229, 12, { part: "rod" }),
  dot(170, 250, { part: "crank" }),
  text(150, 262, "A", { part: "crank", at: "end" }),
  dot(260, 130, { part: "crank rod" }),
  text(282, 116, "B", { part: "crank rod", at: "start" }),
  text(194, 176, crank, { part: "crank", small: numbers, at: "end" }),
  text(366, 154, rod, { part: "rod", small: numbers, at: "start" }),
  arc(170, 250, 46, 0, crankAngle, { part: "angles" }),
  text(232, 226, "θ", { part: "angles", at: "start" }),
  arc(485, 250, 108, 151.93, 180, { part: "angles" }),
  text(360, 228, "β", { part: "angles", at: "end" }),
  turn(170, 250, 74, 225, 315, { part: "omega", tone: "action" }),
  text(170, 350, "ω", { part: "omega", tone: "action" }),
  numbers
    ? [
        arrow(260, 130, 180, 70, { part: "vb", tone: "action" }),
        text(166, 52, "v_B", { part: "vb", tone: "action", at: "end" }),
        arrow(440, 250, 328, 250, { part: "vd", tone: "action", only: true }),
        text(348, 278, "v_D", { part: "vd", tone: "action", only: true }),
      ]
    : [],
];

/** v_D = v_B + v_D/B, 230 pixels for one m/s. */
const velocities = [
  line(200, 250, 560, 250, { tone: "soft", dashed: true }),
  arrow(490, 250, 306, 112, { part: "b" }),
  text(410, 154, "v_B = 1", { part: "b", at: "start" }),
  arrow(306, 112, 232.4, 250, { part: "rel" }),
  text(250, 170, "v_{D/B}", { part: "rel", at: "end" }),
  arrow(490, 250, 234, 250, { part: "d", tone: "action" }),
  text(362, 284, "v_D", { part: "d", tone: "action" }),
  dot(490, 250),
];

/** The rod with the acceleration of its ends. */
const accelerations = [
  line(200, 130, 80, 290, { tone: "soft", dashed: true }),
  dot(80, 290, { tone: "soft" }),
  text(60, 300, "A", { tone: "soft", at: "end" }),
  bar(200, 130, 500, 290, 12, { part: "rod" }),
  dot(200, 130, { part: "rod" }),
  text(200, 98, "B", { part: "rod" }),
  dot(500, 290, { part: "rod" }),
  text(500, 326, "D", { part: "rod" }),
  force(188, 130, 233.1, 150, { part: "b", tone: "action" }),
  text(104, 176, "rω^2", { part: "b", tone: "action", at: "end" }),
  force(488, 252, 151.93, 41, { part: "n", tone: "action" }),
  text(478, 196, "lω_{BD}^2", { part: "n", tone: "action", at: "end" }),
  force(512, 280, 61.93, 114, { part: "t" }),
  text(584, 190, "lα", { part: "t", at: "start" }),
];

/** a_D = a_B + both parts of the rod, 26 pixels for one m/s². */
const polygon = [
  line(180, 90, 520, 90, { tone: "soft", dashed: true }),
  dot(440, 90),
  arrow(440, 90, 284, 298, { part: "b" }),
  text(384, 208, "a_B = 10", { part: "b", at: "start" }),
  arrow(284, 298, 221.6, 264.7, { part: "n" }),
  text(236, 312, "lω_{BD}^2", { part: "n", at: "end" }),
  arrow(221.6, 264.7, 314.8, 92, { part: "t" }),
  text(246, 176, "lα", { part: "t", at: "end" }),
  arrow(440, 90, 316, 90, { part: "d", tone: "action" }),
  text(378, 58, "a_D", { part: "d", tone: "action" }),
];

/** The velocity of the piston over one turn, for r = 0.1, l = 0.17, ω = 10. */
const piston = (angle: number) => {
  const beta = Math.asin((0.1 * sin(angle)) / 0.17);
  return -sin(angle) - cos(angle) * Math.tan(beta);
};
const plot = {
  at: [90, 60, 520, 280] as [number, number, number, number],
  x: [0, 385] as [number, number],
  y: [-1.4, 1.4] as [number, number],
};
const place = placeIn(plot);

/** A crank whose collar runs on a rod above it. */
const [cx, cy] = [120, 340];
const crankEnd = toward(cx, cy, 50, 130);
const collar: [number, number] = [
  crankEnd[0] + Math.sqrt(340 ** 2 - (crankEnd[1] - 110) ** 2),
  110,
];
const offset = [
  pin(cx, cy, { tone: "soft" }),
  line(cx, cy, 640, cy, { tone: "soft", dashed: true }),
  line(300, 110, collar[0] - 34, 110, { tone: "soft" }),
  line(collar[0] + 34, 110, 650, 110, { tone: "soft" }),
  box(collar[0] - 34, 88, 68, 44, []),
  bar(cx, cy, ...crankEnd, 12),
  bar(...crankEnd, ...collar, 10),
  dot(cx, cy),
  dot(...crankEnd),
  dot(...collar),
  text(cx - 22, cy - 8, "A", { at: "end" }),
  text(crankEnd[0] - 10, crankEnd[1] - 28, "B", { at: "end" }),
  text(collar[0], 62, "D"),
  text((cx + crankEnd[0]) / 2 - 20, (cy + crankEnd[1]) / 2 - 10, "r", {
    at: "end",
  }),
  text(
    (crankEnd[0] + collar[0]) / 2 + 4,
    (crankEnd[1] + collar[1]) / 2 + 32,
    "l",
    { at: "start" },
  ),
  arc(cx, cy, 44, 0, 50),
  text(cx + 58, cy - 22, "θ", { at: "start" }),
  span(620, 110, 620, cy, "h", {}),
];

const lesson: Lesson = {
  id: "mechanism-acceleration",
  course: "ME 2155",
  title: "Mechanisms: velocity and acceleration",
  topics: [
    "Mechanism-Velocity and acceleration analysis",
    "Absolute& Relative velocity and acceleration",
  ],
  asked:
    "In the finals of 2015 and 2018, for 6 marks each: a crank, a rod and a slider. Both times only the velocities were asked. The acceleration is in the syllabus, and it uses the same steps.",
  recap: "write",
  stages: {
    engine: {
      label:
        "The crank AB turns counterclockwise about A. The rod BD joins it to a piston D, which slides on the level line through A. The crank makes the angle theta with this line, and the rod the angle beta.",
      draw: engine("0.1 m", "0.17 m"),
    },
    velocities: {
      label:
        "The velocity of B points up to the left. Add the velocity of D relative to B, at a right angle to the rod, and you end on the level line. That is the velocity of D.",
      draw: velocities,
    },
    accelerations: {
      label:
        "The rod BD. The acceleration of B points to A. D relative to B has one part along the rod towards B, and one at a right angle to the rod.",
      draw: accelerations,
    },
    polygon: {
      label:
        "Add three arrows: the acceleration of B, the part along the rod and the part across it. They end on the level line, and that is the acceleration of D.",
      draw: polygon,
    },
    piston: {
      label:
        "The velocity of the piston over one turn of the crank. It is zero at 0, 180 and 360 degrees, to the left in the first half and to the right in the second.",
      draw: [
        graph({
          ...plot,
          xName: "θ",
          yName: "v_D",
          xMarks: [90, 180, 270, 360],
          curves: [{ f: piston, to: 360, part: "curve", tone: "action" }],
        }),
        dot(...place(0, 0), { part: "zero" }),
        dot(...place(180, 0), { part: "zero" }),
        dot(...place(360, 0), { part: "zero" }),
        text(...place(136, 0.42), "to the left", { part: "curve" }),
        text(...place(262, -0.86), "to the right", {
          part: "curve",
          at: "start",
        }),
      ],
    },
    write: {
      steps: [
        "Geometry: $l\\sin\\beta = r\\sin\\theta$",
        "$v_B = r\\omega$, at a right angle to the crank",
        "$\\vec v_D = \\vec v_B + \\vec v_{D/B}$: across the track $0$",
        "Along the track: $v_D$",
        "$a_B = r\\omega^2$ and $l\\omega_{BD}^2$ are known",
        "Across the track: $\\alpha_{BD}$. Along it: $a_D$",
      ],
    },
  },
  scenes: [
    {
      id: "engine",
      title: "Crank, rod and piston",
      lines: [
        {
          say: "In an engine, a crank turns about A. A connecting rod joins it to the piston D, and D can only move along one line.",
          cue: "engine:crank,rod,slider,omega",
        },
        {
          say: "The key is point B. It belongs to the crank and to the rod. The crank tells you how B moves, and the rod carries this on to D.",
          cue: "engine:crank,rod",
        },
        {
          say: "Start with the angles. B has one height, seen from both sides. That gives beta.",
          cue: "engine:angles,crank,rod",
          formula:
            "\\sin\\beta = \\dfrac{0.1\\sin 53.1^\\circ}{0.17}, \\ \\beta = 28.1^\\circ",
        },
      ],
    },
    {
      id: "velocity",
      title: "The velocities",
      lines: [
        {
          say: "The crank turns with ten radians per second. So B has one metre per second, at a right angle to the crank.",
          cue: "engine:vb,omega,crank",
          formula: "v_B = r\\omega = 0.1 \\times 10 = 1\\ \\text{m/s}",
        },
        {
          say: "To get D, add what the turning of the rod brings. It is at a right angle to the rod.",
          cue: "velocities",
          formula: "\\vec v_D = \\vec v_B + \\vec v_{D/B}",
        },
        {
          say: "Split everything into x and y. D can't move across its track, so the vertical parts add up to zero. This gives the rod.",
          cue: "velocities:b,rel",
          formula: "0 = 0.6 + 0.15\\omega_{BD}, \\ \\omega_{BD} = -4",
        },
        {
          say: "Counterclockwise is plus. So minus four means that the rod turns clockwise, with four radians per second.",
          text: "Counterclockwise is plus. So $-4$ means that the rod turns clockwise, with 4 rad/s.",
          cue: "engine:rod,omega",
        },
        {
          say: "The horizontal parts then give the piston. It moves to the left with one point one two metres per second.",
          text: "The horizontal parts then give the piston. It moves to the left with 1.12 m/s.",
          cue: "engine:vd,slider,rod",
          formula: "v_D = -0.8 - 0.08 \\times 4 = -1.12",
        },
      ],
      stop: {
        question:
          "At one moment the crank points straight up. How fast is the piston then?",
        choices: [
          "It is at rest",
          "Just as fast as B",
          "Twice as fast as B",
          "Half as fast as B",
        ],
        answer: 1,
        because:
          "$\\vec v_B$ is level then, just like $\\vec v_D$. So $\\vec v_{D/B}$ would have to be level too, but it is at a right angle to the rod. It can only be zero.",
      },
    },
    {
      id: "acceleration",
      title: "The accelerations",
      lines: [
        {
          say: "The accelerations add in the same way. But now each turning part can give two arrows: one towards its centre, and one across.",
          cue: "accelerations",
          formula: "\\vec a_D = \\vec a_B + \\vec a_{D/B}",
        },
        {
          say: "The crank turns steadily. So B has only the normal part, and it points to A.",
          cue: "accelerations:b",
          formula: "a_B = r\\omega^2 = 10\\ \\text{m/s}^2",
        },
        {
          say: "The rod gives a part from D towards B. You know it, because you know omega of the rod.",
          cue: "accelerations:n,rod",
          formula: "l\\omega_{BD}^2 = 0.17 \\times 4^2 = 2.72\\ \\text{m/s}^2",
        },
        {
          say: "And it gives a part across, from alpha. Only its size is unknown. Again D stays on its line, so the vertical parts give alpha.",
          cue: "polygon:b,n,t",
          formula: "0.15\\alpha = 8 - 1.28, \\ \\alpha = 44.8",
        },
        {
          say: "And the horizontal parts give the piston. Its acceleration is four point eight two, to the left.",
          text: "And the horizontal parts give the piston. Its acceleration is 4.82 m/s², to the left.",
          cue: "polygon:d,b,n,t",
          formula: "a_D = -6 - 2.4 + 0.08\\alpha = -4.82",
        },
      ],
      stop: {
        question:
          "A crank of 0.2 m turns at a constant 5 rad/s. What is the acceleration of its end B?",
        say: "A crank of nought point two metres turns at a constant five radians per second. What is the acceleration of its end B?",
        choices: [
          "Zero, because the speed is constant",
          "1 m/s², along the path of B",
          "5 m/s², towards A",
          "5 m/s², away from A",
        ],
        answer: 2,
        because:
          "B goes around in a circle, so $a_n = r\\omega^2 = 0.2 \\times 25 = 5$ m/s². It always points to the centre of the circle.",
      },
    },
    {
      id: "turn",
      title: "Over one turn",
      lines: [
        {
          say: "Over one turn the piston stands still twice. That happens when crank and rod lie on one line. These positions are the dead centres.",
          cue: "piston:zero",
        },
        {
          say: "In between it can even be faster than B, as in our example.",
          cue: "piston:curve",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the mechanism at the given angle, and find the angle of the rod.",
          cue: "write:1",
        },
        {
          say: "Turn revolutions per minute into radians per second. Then find the velocity of B, with its direction.",
          cue: "write:2",
        },
        {
          say: "Write the vector equation. The parts across the track give omega of the rod.",
          cue: "write:3",
        },
        { say: "The parts along the track give the slider.", cue: "write:4" },
        {
          say: "For accelerations, first write both parts that you know already.",
          cue: "write:5",
        },
        {
          say: "Then the same two directions give alpha, and the acceleration of the slider.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rpm = rand.of([600, 1200, 1500]);
    const r = rand.of([0.04, 0.05, 0.08]);
    const w = (rpm * 2 * Math.PI) / 60;
    const l = rand.of([0.2, 0.25, 0.3]);
    const theta = rand.of([30, 40, 60]);
    const beta = degrees(Math.asin((r * sin(theta)) / l));
    const slow = rand.of([10, 20, 30]);
    const rod = (r * slow * cos(theta)) / (l * cos(beta));
    const small = rand.of([0.1, 0.15]);
    const long = rand.of([0.3, 0.6]);
    const spin = rand.of([4, 6, 8]);
    return [
      number(
        `The crank of a pump is ${r} m long and turns at ${rpm} r/min. How fast is its end B?`,
        r * w,
        "m/s",
        `$\\omega = 2\\pi \\times ${rpm}/60 = ${tidy(w)}$ rad/s. So $v_B = ${r} \\times ${tidy(w)} = ${tidy(r * w, 2)}$ m/s.`,
      ),
      number(
        `A crank of ${r} m stands at ${theta}° to the line of the piston. The rod is ${l} m long, and the piston moves on a line through the axle. Which angle β does the rod make with this line?`,
        beta,
        "°",
        `$\\sin\\beta = ${r}\\sin ${theta}^\\circ/${l} = ${tidy(sin(beta), 4)}$, so $\\beta = ${tidy(beta, 2)}^\\circ$.`,
      ),
      number(
        `A crank of ${r} m turns at ${slow} rad/s and stands at ${theta}° to the line of the piston. The rod is ${l} m long and makes ${tidy(beta, 2)}° with that line. How big is the angular velocity of the rod?`,
        rod,
        "rad/s",
        `Across the line of the piston: $r\\omega\\cos\\theta = l\\omega_{BD}\\cos\\beta$. So $\\omega_{BD} = ${tidy(r * slow * cos(theta), 3)}/${tidy(l * cos(beta), 4)} = ${tidy(rod, 2)}$ rad/s.`,
      ),
      choice(
        rand,
        "Crank and rod lie on one line. Which is true at this moment?",
        [
          "The piston is at rest, and the rod turns",
          "The piston is fastest, and the rod turns",
          "The piston and the rod are at rest",
          "The piston is fastest, and the rod does not turn",
        ],
        "$\\vec v_B$ is then at a right angle to the line of the piston, so the piston gets nothing. But one end of the rod moves sideways and the other does not. So the rod turns with $r\\omega/l$.",
      ),
      sort(
        rand,
        "The rod BD drives a slider D. In which direction does each arrow lie?",
        {
          "Along the rod": ["$l\\omega_{BD}^2$"],
          "Across the rod": ["$\\vec v_{D/B}$", "$l\\alpha_{BD}$"],
          "Along the track": ["$\\vec v_D$", "$\\vec a_D$"],
        },
        "Seen from B, D goes around in a circle. So its velocity and its tangential acceleration are across the rod, and its normal acceleration points to B.",
      ),
      number(
        `A crank of ${small} m turns at a steady ${spin} rad/s. The rod is ${long} m long. How big is the acceleration of the piston when the crank points straight at it?`,
        small * spin * spin * (1 + small / long),
        "m/s²",
        `$a_B = r\\omega^2 = ${tidy(small * spin * spin, 2)}$. The rod turns with $r\\omega/l = ${tidy((small * spin) / long, 2)}$ rad/s and adds $l\\omega_{BD}^2 = ${tidy((small * spin) ** 2 / long, 2)}$ in the same direction. Together ${tidy(small * spin * spin * (1 + small / long), 2)} m/s².`,
      ),
    ];
  },
  written: [
    (rand) => {
      const r = rand.of([80, 100]);
      const l = rand.of([240, 300]);
      const h = rand.of([150, 180]);
      const theta = rand.of([40, 50, 60]);
      const rpm = rand.of([90, 120, 180]);
      const w = (rpm * 2 * Math.PI) / 60;
      const vB = (r * w) / 1000;
      const phi = degrees(Math.asin((h - r * sin(theta)) / l));
      const rod = (vB * cos(theta)) / ((l / 1000) * cos(phi));
      const vD =
        vB * sin(theta) - vB * cos(theta) * Math.tan((phi * Math.PI) / 180);
      return {
        ask: `The crank AB turns counterclockwise at a constant ${rpm} r/min. r = ${r} mm, l = ${l} mm and h = ${h} mm. For θ = ${theta}°, find (i) the angular velocity of the rod BD, (ii) the velocity of the collar D.`,
        guide: [
          [
            1,
            `$\\sin\\varphi = (${h} - ${r}\\sin ${theta}^\\circ)/${l}$, so the rod makes $\\varphi = ${tidy(phi, 2)}^\\circ$ with the horizontal`,
          ],
          [
            1,
            `$\\omega = ${tidy(w, 2)}$ rad/s, so $v_B = r\\omega = ${tidy(vB, 3)}$ m/s, at a right angle to AB`,
          ],
          [
            1,
            "$\\vec v_D = \\vec v_B + \\vec v_{D/B}$, with the directions drawn",
          ],
          [
            1.5,
            `(i) Vertical: $0 = v_B\\cos\\theta + l\\omega_{BD}\\cos\\varphi$, so $\\omega_{BD} = ${tidy(-rod, 2)}$ rad/s, which is clockwise`,
          ],
          [
            1.5,
            `(ii) Horizontal: $v_D = -v_B\\sin\\theta + v_B\\cos\\theta\\tan\\varphi = ${tidy(-vD, 3)}$ m/s, so it is to the left`,
          ],
        ],
        figure: {
          label:
            "A crank AB of the length r turns about A. A rod BD of the length l joins it to a collar D, which slides on a level rod at the height h above A.",
          draw: offset,
        },
      };
    },
    (rand) => {
      const r = rand.of([0.05, 0.1]);
      const l = rand.of([0.2, 0.25]);
      const theta = rand.of([30, 45, 60]);
      const w = rand.of([20, 30, 40]);
      const beta = degrees(Math.asin((r * sin(theta)) / l));
      const rod = (-r * w * cos(theta)) / (l * cos(beta));
      const vD = -r * w * sin(theta) + rod * l * sin(beta);
      const n = l * rod * rod;
      const alpha = (r * w * w * sin(theta) - n * sin(beta)) / (l * cos(beta));
      const aD =
        -r * w * w * cos(theta) - n * cos(beta) + alpha * l * sin(beta);
      return {
        ask: `The crank AB turns counterclockwise at a constant ω = ${w} rad/s. r = ${r} m and l = ${l} m. For θ = ${theta}°, find (i) the velocity of the piston D, (ii) its acceleration.`,
        guide: [
          [
            0.5,
            `$\\sin\\beta = r\\sin\\theta/l$, so $\\beta = ${tidy(beta, 2)}^\\circ$`,
          ],
          [
            1,
            `Vertical: $0 = r\\omega\\cos\\theta + l\\omega_{BD}\\cos\\beta$, so $\\omega_{BD} = ${tidy(rod, 2)}$ rad/s, which is clockwise`,
          ],
          [
            1,
            `(i) $v_D = -r\\omega\\sin\\theta + \\omega_{BD}\\,l\\sin\\beta = ${tidy(vD, 2)}$ m/s, so it is to the left`,
          ],
          [
            1,
            `$a_B = r\\omega^2 = ${tidy(r * w * w, 1)}$ m/s² to A, and $l\\omega_{BD}^2 = ${tidy(n, 2)}$ m/s² from D to B`,
          ],
          [
            1.5,
            `Vertical: $0 = -a_B\\sin\\theta + l\\omega_{BD}^2\\sin\\beta + l\\alpha\\cos\\beta$, so $\\alpha = ${tidy(alpha, 1)}$ rad/s²`,
          ],
          [
            1,
            `(ii) $a_D = -a_B\\cos\\theta - l\\omega_{BD}^2\\cos\\beta + l\\alpha\\sin\\beta = ${tidy(aD, 1)}$ m/s². ${aD < 0 ? "Minus is to the left" : "Plus is to the right"}`,
          ],
        ],
        figure: {
          label:
            "A crank of the length r turns about A. A rod of the length l joins its end B to a piston D on the level line through A.",
          draw: engine("r", "l", false),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "52976a14-c57e-4ad4-9d50-06f94330797f",
      "fd3d30de-93ef-4b32-82ae-5dc720d65ac8",
      "885cec4c-3529-48cd-9133-f8c59f59cb90",
    ],
  },
};
export default lesson;
