import { arrow, box, circle, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { equals, plus, square } from "./parts-dynamics";
import {
  arc,
  bar,
  cos,
  force,
  pin,
  sin,
  surface,
  tidy,
  toward,
  turn,
} from "./parts-statics";

/** Two pulleys in one piece, with a load on each. */
const pulleys = [
  circle(320, 170, 150, [], { part: "outer" }),
  circle(320, 170, 75, [], { part: "inner" }),
  pin(320, 170, { tone: "soft" }),
  dot(320, 170),
  line(320, 170, ...toward(320, 170, 160, 75), { part: "inner" }),
  text(290, 132, "r_1", { part: "inner" }),
  line(320, 170, ...toward(320, 170, 25, 150), { part: "outer" }),
  text(424, 156, "r_2", { part: "outer", at: "start" }),
  line(245, 170, 245, 340, { part: "a" }),
  box(212, 340, 66, 56, "A", { part: "a" }),
  arrow(190, 392, 190, 334, { part: "a", tone: "action" }),
  text(172, 362, "v_A", { part: "a", tone: "action", at: "end" }),
  line(470, 170, 470, 340, { part: "b" }),
  box(437, 340, 66, 56, "B", { part: "b" }),
  arrow(526, 340, 526, 398, { part: "b", tone: "action" }),
  text(544, 370, "v_B", { part: "b", tone: "action", at: "start" }),
  turn(320, 170, 112, 130, 72, { part: "omega", tone: "action" }),
  text(396, 88, "ω", { part: "omega", tone: "action" }),
];

/** A rod in the shape of 3, 4 and 5: A below on the right, B above it. */
const rodAt = (x: number, part: string) => [
  bar(x, 110, x + 90, 230, 10, { part }),
  text(x - 8, 82, "B", { part }),
  text(x + 82, 262, "A", { part }),
];
const steps = [
  rodAt(40, "all"),
  arrow(130, 230, 202, 230, { part: "all", tone: "action" }),
  text(174, 200, "v_A", { part: "all", tone: "action" }),
  arrow(40, 110, 40, 164, { part: "all", tone: "action" }),
  text(22, 192, "v_B", { part: "all", tone: "action", at: "start" }),
  text(110, 330, "plane motion", { part: "all" }),
  equals(234, 170),
  rodAt(276, "slide"),
  arrow(276, 110, 348, 110, { part: "slide", tone: "action" }),
  arrow(366, 230, 438, 230, { part: "slide", tone: "action" }),
  text(366, 90, "v_A", { part: "slide", tone: "action" }),
  text(346, 330, "slide", { part: "slide" }),
  plus(458, 270),
  rodAt(560, "turn"),
  arrow(560, 110, 488, 164, { part: "turn", tone: "action" }),
  text(486, 194, "v_{B/A}", { part: "turn", tone: "action" }),
  turn(650, 230, 62, 80, 120, { part: "turn", tone: "action" }),
  text(650, 146, "ω", { part: "turn", tone: "action" }),
  text(570, 330, "turn about A", { part: "turn" }),
];

/** The same rod between a wall and the floor: 500 pixels for a metre. */
const ladder = (numbers = true) => [
  surface(184, 40, 184, 346, { part: "tracks", tone: "soft" }),
  surface(184, 346, 600, 346, { part: "tracks", tone: "soft" }),
  bar(200, 130, 350, 330, 12, { part: "rod" }),
  circle(200, 130, 14, [], { part: "rod" }),
  circle(350, 330, 14, [], { part: "rod" }),
  text(222, 100, "B", { part: "rod", at: "start" }),
  text(334, 376, "A", { part: "rod", at: "end" }),
  arrow(366, 330, 486, 330, { part: "va", tone: "action" }),
  text(500, 306, "v_A", { part: "va", tone: "action" }),
  arrow(200, 146, 200, 236, { part: "vb", tone: "action" }),
  text(216, 226, "v_B", { part: "vb", tone: "action", at: "start" }),
  numbers
    ? [
        line(216, 130, 350, 130, { part: "c", dashed: true }),
        line(350, 314, 350, 130, { part: "c", dashed: true }),
        dot(350, 130, { part: "c" }),
        text(366, 108, "C", { part: "c", at: "start" }),
        text(286, 102, "0.3 m", { part: "c", small: true }),
        text(364, 220, "0.4 m", { part: "c", small: true, at: "start" }),
        turn(350, 130, 44, 190, 262, { part: "c" }),
      ]
    : [],
];

/** v_B = v_A + v_B/A, 220 pixels for one m/s. */
const triangle = [
  arrow(200, 90, 464, 90, { part: "a" }),
  text(332, 56, "v_A = 1.2", { part: "a" }),
  arrow(200, 90, 200, 288, { part: "b" }),
  text(180, 190, "v_B", { part: "b", at: "end" }),
  arrow(464, 90, 202, 286, { part: "rel", tone: "action" }),
  text(362, 210, "v_{B/A}", { part: "rel", tone: "action", at: "start" }),
  square(200, 90, 270, { part: "b" }),
  dot(200, 90),
  bar(520, 250, 580, 330, 8, { part: "rod", tone: "soft" }),
  text(612, 270, "rod", { part: "rod", tone: "soft" }),
];

/** A wheel that rolls to the right. */
const wheel = [
  surface(120, 370, 620, 370, { tone: "soft" }),
  circle(320, 230, 140, []),
  dot(320, 230),
  arrow(320, 230, 420, 230, { part: "axle", tone: "action" }),
  text(438, 230, "v", { part: "axle", tone: "action", at: "start" }),
  dot(320, 90, { part: "top" }),
  arrow(320, 90, 520, 90, { part: "top", tone: "action" }),
  text(538, 90, "2v", { part: "top", tone: "action", at: "start" }),
  line(320, 370, 320, 90, { part: "c", dashed: true }),
  dot(320, 370, { part: "c" }),
  text(298, 344, "C", { part: "c", at: "end" }),
  dot(180, 230, { part: "side", only: true }),
  arrow(180, 230, 280, 130, { part: "side", tone: "action", only: true }),
];

/** A rod between the floor and a slope of 60 degrees. */
const [cornerX, floorY] = [250, 350];
const lean = 27;
const rodLong = 300;
const up = (rodLong * sin(lean)) / sin(60);
const slopeEnd: [number, number] = toward(cornerX, floorY, 120, up);
const footX = slopeEnd[0] + rodLong * cos(lean);
const between = [
  surface(...toward(cornerX, floorY, 120, 260), cornerX, floorY, {
    tone: "soft",
  }),
  surface(cornerX, floorY, 640, floorY, { tone: "soft" }),
  bar(...slopeEnd, footX, floorY, 10),
  dot(...slopeEnd),
  dot(footX, floorY),
  text(slopeEnd[0] + 10, slopeEnd[1] - 28, "B", { at: "start" }),
  text(footX + 4, floorY - 30, "A", { at: "start" }),
  force(footX + 6, floorY, 0, 100, { tone: "action" }),
  text(footX + 84, floorY - 30, "v_A", { tone: "action" }),
  text((slopeEnd[0] + footX) / 2 + 12, (slopeEnd[1] + floorY) / 2 - 28, "L"),
  arc(footX, floorY, 96, 180 - lean, 180),
  text(footX - 112, floorY - 22, "θ", { at: "end" }),
  line(cornerX, floorY, 90, floorY, { tone: "soft", dashed: true }),
  arc(cornerX, floorY, 56, 120, 180),
  text(160, floorY - 26, "60°", { small: true }),
];

const lesson: Lesson = {
  id: "plane-motion-velocity",
  course: "ME 2155",
  title: "Plane motion: velocities",
  topics: [
    "General plane motion",
    "Absolute& Relative velocity and acceleration",
  ],
  asked:
    "In the finals of 2016, 2017, 2018 and 2025, for 5 or 6 marks each. Two forms: a double pulley with loads, and a rod whose ends move along given tracks.",
  recap: "write",
  stages: {
    pulleys: {
      label:
        "Two pulleys in one piece on a fixed axle. Load A hangs on the left from the small one with radius r 1, load B on the right from the big one with radius r 2. A goes up, so the pulley turns clockwise and B goes down.",
      draw: pulleys,
    },
    steps: {
      label:
        "The motion of a rod AB is a slide, in which both ends have the velocity of A, plus a turn about A, in which B moves at a right angle to the rod.",
      draw: steps,
    },
    ladder: {
      label:
        "A rod AB leans on a wall. A moves to the right on the floor and B moves down the wall. C lies above A and to the right of B. It is 0.4 metres from A and 0.3 metres from B.",
      draw: ladder(),
    },
    triangle: {
      label:
        "From one point, v A points to the right and v B down. The arrow from the tip of v A to the tip of v B is v B relative to A. It stands at a right angle to the rod.",
      draw: triangle,
    },
    wheel: {
      label:
        "A wheel rolls to the right. The point C at the ground is at rest, the axle has the velocity v, and the top has 2v.",
      draw: wheel,
    },
    write: {
      steps: [
        "Pulley: $v = r\\omega, \\ a_t = r\\alpha, \\ a_n = r\\omega^2$",
        "Rod: draw $\\vec v_A$ and $\\vec v_B$ on their tracks",
        "Lines at right angles to them cross at $C$",
        "$\\omega = v_A/CA$, and which way it turns",
        "$v_B = CB \\cdot \\omega$",
        "Or the triangle $\\vec v_B = \\vec v_A + \\vec v_{B/A}$",
      ],
    },
  },
  scenes: [
    {
      id: "turn",
      title: "Turning about an axle",
      lines: [
        {
          say: "A pulley turns about its axle. All its points have the same angular velocity, omega. But a point far out has a longer way, so it is faster.",
          cue: "pulleys:inner,outer,omega",
          formula: "v = r\\omega",
        },
        {
          say: "A cable moves like the rim that it leaves. So the load has the speed of the rim, and its tangential acceleration.",
          cue: "pulleys:a,inner",
          formula: "v_A = r_1\\omega \\qquad a_A = r_1\\alpha",
        },
        {
          say: "With a steady alpha you can use the equations of straight motion, with angles in place of lengths. One turn is two pi radians.",
          cue: "pulleys:omega,inner,outer",
          formula: "\\theta = \\omega_0t + \\tfrac12\\alpha t^2",
        },
        {
          say: "A point of the rim goes around in a circle. So it also has a normal acceleration, towards the axle.",
          cue: "pulleys:outer,omega",
          formula: "a_n = r\\omega^2",
        },
      ],
      stop: {
        question:
          "$r_1 = 0.1$ m and $r_2 = 0.2$ m. Load A on the small pulley rises with 0.5 m/s. How fast does B on the big one fall?",
        say: "Look at the two radii. Load A on the small pulley rises with half a metre per second. How fast does B on the big one fall?",
        choices: ["0.5 m/s", "0.25 m/s", "2 m/s", "1 m/s"],
        answer: 3,
        because:
          "$\\omega = 0.5/0.1 = 5$ rad/s for both. So $v_B = 0.2 \\times 5 = 1$ m/s.",
      },
    },
    {
      id: "both",
      title: "Slide and turn",
      lines: [
        {
          say: "Now a rod that leans on a wall and slips. It slides and turns at the same time. That is general plane motion.",
          cue: "ladder:rod,tracks,va,vb",
        },
        {
          say: "Take it apart. First the whole rod moves like A, without turning. Then it turns about A.",
          cue: "steps",
        },
        {
          say: "So B has the velocity of A, plus the length times omega. This second part always stands at a right angle to the rod.",
          cue: "steps:turn,slide",
          formula:
            "\\vec v_B = \\vec v_A + \\vec v_{B/A}, \\quad v_{B/A} = l\\omega",
        },
      ],
      stop: {
        question:
          "Why is the velocity of B relative to A at a right angle to the rod?",
        choices: [
          "Because B can only move down the wall",
          "Because the rod can't get longer or shorter",
          "Because A moves along the floor",
          "Because omega is constant",
        ],
        answer: 1,
        because:
          "A part along the rod would stretch it. Seen from A, B can only go around in a circle.",
      },
    },
    {
      id: "triangle",
      title: "With a triangle",
      lines: [
        {
          say: "A moves to the right with one point two metres per second. B can only move down. The rod is half a metre long.",
          text: "A moves to the right with 1.2 m/s. B can only move down. The rod is 0.5 m long.",
          cue: "ladder:rod,va,vb,tracks",
        },
        {
          say: "Draw v A. From its tip, go at a right angle to the rod, until you meet the line of v B.",
          text: "Draw $\\vec v_A$. From its tip, go at a right angle to the rod, until you meet the line of $\\vec v_B$.",
          cue: "triangle:a,rel,b,rod",
        },
        {
          say: "Now solve the triangle. Without a right angle in it, you need the sine rule.",
          cue: "triangle:a,rel,b",
          formula: "v_B = 0.9 \\qquad v_{B/A} = 1.5\\ \\text{m/s}",
        },
        {
          say: "Divide by the length, and you have omega. B goes to the left of A and down, so the rod turns counterclockwise.",
          cue: "steps:turn",
          formula: "\\omega = \\dfrac{1.5}{0.5} = 3\\ \\text{rad/s}",
        },
      ],
    },
    {
      id: "centre",
      title: "The point at rest",
      lines: [
        {
          say: "There is a faster way. At every moment the rod turns about one point that is at rest. It is called the instantaneous centre, C.",
          cue: "ladder:c,rod",
        },
        {
          say: "Seen from C, every velocity is at a right angle. So draw a line at a right angle to v A, and one to v B. They cross at C.",
          text: "Seen from C, every velocity is at a right angle. So draw a line at a right angle to $\\vec v_A$, and one to $\\vec v_B$. They cross at C.",
          cue: "ladder:c,va,vb,rod",
        },
        {
          say: "Now it is a pulley with its axle at C. The distance to A gives omega, and the distance to B gives its velocity.",
          cue: "ladder:c,va,vb",
          formula:
            "\\omega = \\tfrac{1.2}{0.4} = 3, \\ v_B = 0.3 \\times 3 = 0.9",
        },
        {
          say: "When a wheel rolls, C is the point on the ground. So the top moves twice as fast as the axle.",
          cue: "wheel:c,axle,top",
          formula: "v = r\\omega",
        },
      ],
      stop: {
        question:
          "A bicycle drives with 5 m/s. How fast does the highest point of its wheel move over the road?",
        say: "A bicycle drives with five metres per second. How fast does the highest point of its wheel move over the road?",
        choices: ["5 m/s", "10 m/s", "0", "2.5 m/s"],
        answer: 1,
        because:
          "It is twice as far from C as the axle: $2r\\omega = 2 \\times 5 = 10$ m/s. The point on the ground has 0.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a pulley, find omega and alpha from one cable. Then use the radius of the other one.",
          cue: "write:1",
        },
        {
          say: "For a rod, first draw the directions that its ends can have.",
          cue: "write:2",
        },
        {
          say: "Then find the instantaneous centre, and both distances to it.",
          cue: "write:3",
        },
        {
          say: "They give omega, and the other velocity. Say which way the rod turns.",
          cue: "write:5",
        },
        {
          say: "Or draw the triangle of the velocities. Use it as a check.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const rpm = rand.of([120, 300, 600]);
    const r = rand.of([0.15, 0.2, 0.25]);
    const w0 = rand.of([2, 3, 5]);
    const alpha = rand.of([1, 2, 4]);
    const t = rand.of([4, 5, 6]);
    const angle = w0 * t + 0.5 * alpha * t * t;
    const long = rand.of([0.6, 0.8, 1.5]);
    const theta = rand.of([35, 50, 65]);
    const vA = rand.of([0.6, 0.9, 1.4]);
    const wheelV = rand.of([4, 6, 12]);
    const [small, big] = rand.of([
      [0.1, 0.25],
      [0.12, 0.3],
      [0.15, 0.2],
    ]);
    const load = rand.of([0.3, 0.6, 0.9]);
    return [
      number(
        `A disc with a radius of ${r} m turns at ${rpm} r/min. How fast is a point on its rim?`,
        ((rpm * 2 * Math.PI) / 60) * r,
        "m/s",
        `$\\omega = 2\\pi \\times ${rpm}/60 = ${tidy((rpm * 2 * Math.PI) / 60, 2)}$ rad/s. So $v = r\\omega = ${tidy(((rpm * 2 * Math.PI) / 60) * r, 2)}$ m/s.`,
      ),
      number(
        `A pulley starts with ${w0} rad/s and speeds up with ${alpha} rad/s². How many turns does it make in ${t} s?`,
        angle / (2 * Math.PI),
        "turns",
        `$\\theta = ${w0} \\times ${t} + \\tfrac12 \\times ${alpha} \\times ${t}^2 = ${angle}$ rad. Divide by $2\\pi$: ${tidy(angle / (2 * Math.PI), 2)} turns.`,
      ),
      number(
        `Two pulleys are one piece, with radii ${small} m and ${big} m. The load on the small one rises with ${load} m/s. How fast does the load on the big one move?`,
        (load / small) * big,
        "m/s",
        `$\\omega = ${load}/${small} = ${tidy(load / small, 2)}$ rad/s for both. So the other load has $${big} \\times ${tidy(load / small, 2)} = ${tidy((load / small) * big, 2)}$ m/s.`,
      ),
      number(
        `A rod leans on an upright wall and makes ${theta}° with the floor. Its foot moves away from the wall with ${vA} m/s. How fast does its upper end move down?`,
        vA / Math.tan((theta * Math.PI) / 180),
        "m/s",
        `C is above the foot, at $L\\sin ${theta}^\\circ$, and beside the upper end, at $L\\cos ${theta}^\\circ$. So $v_B = v_A\\,\\dfrac{\\cos ${theta}^\\circ}{\\sin ${theta}^\\circ} = ${tidy(vA / Math.tan((theta * Math.PI) / 180), 2)}$ m/s.`,
      ),
      number(
        `A rod ${long} m long leans on an upright wall and makes ${theta}° with the floor. Its foot moves away from the wall with ${vA} m/s. How big is its angular velocity?`,
        vA / (long * sin(theta)),
        "rad/s",
        `$CA = ${long}\\sin ${theta}^\\circ = ${tidy(long * sin(theta), 3)}$ m. So $\\omega = v_A/CA = ${tidy(vA / (long * sin(theta)), 2)}$ rad/s.`,
      ),
      choice(
        rand,
        `A wheel rolls with ${wheelV} m/s and does not slip. How fast is the point of the rim that is just as high as the axle?`,
        [
          `${tidy(wheelV * Math.SQRT2, 2)} m/s`,
          `${wheelV} m/s`,
          `${2 * wheelV} m/s`,
          "0",
        ],
        `It is $\\sqrt2\\,r$ away from C, the point on the ground. So it has $\\sqrt2 \\times ${wheelV} = ${tidy(wheelV * Math.SQRT2, 2)}$ m/s: ${wheelV} m/s along the road and ${wheelV} m/s up or down.`,
      ),
      order(
        rand,
        "You use the instantaneous centre of a rod. Put the steps in order.",
        [
          "Draw the directions of $\\vec v_A$ and $\\vec v_B$",
          "Draw a line at a right angle to each",
          "Call the point where they cross C",
          "Find $\\omega$ from $v_A$ and the distance CA",
          "Find $v_B$ from $\\omega$ and the distance CB",
        ],
        "The directions come from the tracks, so you know them before any size.",
      ),
    ];
  },
  written: [
    (rand) => {
      const long = rand.of([0.5, 0.8, 1.2]);
      const theta = rand.of([20, 25, 35]);
      const v = rand.of([0.9, 1.5, 2.4]);
      const rel = (v * sin(60)) / cos(60 - theta);
      const vB = (v * cos(theta)) / cos(60 - theta);
      return {
        ask: `The rod AB is L = ${long} m long. A moves to the right along the floor with $v_A$ = ${v} m/s, and B moves down a slope of 60°. At this moment θ = ${theta}°. Find (i) the angular velocity of the rod, (ii) the velocity of B.`,
        guide: [
          [
            1,
            "Directions: $\\vec v_A$ to the right, $\\vec v_B$ down the slope, $\\vec v_{B/A}$ at a right angle to AB",
          ],
          [1, "The triangle $\\vec v_B = \\vec v_A + \\vec v_{B/A}$, drawn"],
          [
            1,
            `Its angles: 60° between $\\vec v_A$ and $\\vec v_B$, ${90 - theta}° between $\\vec v_A$ and $\\vec v_{B/A}$, and ${30 + theta}°`,
          ],
          [
            1.5,
            `(i) $v_{B/A} = ${v}\\,\\dfrac{\\sin 60^\\circ}{\\sin ${30 + theta}^\\circ} = ${tidy(rel, 3)}$ m/s, so $\\omega = v_{B/A}/L = ${tidy(rel / long, 2)}$ rad/s, counterclockwise`,
          ],
          [
            1.5,
            `(ii) $v_B = ${v}\\,\\dfrac{\\sin ${90 - theta}^\\circ}{\\sin ${30 + theta}^\\circ} = ${tidy(vB, 2)}$ m/s, down the slope`,
          ],
        ],
        figure: {
          label:
            "A rod AB of the length L. A is on the floor and moves to the right. B is on a slope that rises to the left at 60 degrees. The rod makes the angle theta with the floor.",
          draw: between,
        },
      };
    },
    (rand) => {
      const [r1, r2] = rand.of([
        [0.1, 0.2],
        [0.08, 0.16],
        [0.12, 0.24],
      ]);
      const w0 = rand.of([2, 3]);
      const alpha = rand.of([1.5, 2.5]);
      const t = rand.of([2, 4]);
      const v0 = tidy(w0 * r1, 3);
      const a = tidy(alpha * r1, 3);
      const angle = w0 * t + 0.5 * alpha * t * t;
      return {
        ask: `$r_1$ = ${r1} m and $r_2$ = ${r2} m. Load A has a constant acceleration of ${a} m/s² and a first velocity of ${v0} m/s, both upwards. Find (i) the number of turns of the pulley in ${t} s, (ii) the velocity of B after ${t} s and how far it has moved, (iii) the size of the acceleration of a point on the outer rim at t = 0.`,
        guide: [
          [
            1,
            `$\\omega_0 = ${v0}/${r1} = ${w0}$ rad/s and $\\alpha = ${a}/${r1} = ${alpha}$ rad/s², both clockwise`,
          ],
          [
            1.5,
            `(i) $\\theta = \\omega_0t + \\tfrac12\\alpha t^2 = ${tidy(angle, 2)}$ rad, which is ${tidy(angle / (2 * Math.PI), 2)} turns`,
          ],
          [
            1.5,
            `(ii) $\\omega = ${tidy(w0 + alpha * t, 2)}$ rad/s, so $v_B = r_2\\omega = ${tidy(r2 * (w0 + alpha * t), 2)}$ m/s down, and $r_2\\theta = ${tidy(r2 * angle, 2)}$ m down`,
          ],
          [
            1,
            `(iii) $a_t = r_2\\alpha = ${tidy(r2 * alpha, 3)}$ and $a_n = r_2\\omega_0^2 = ${tidy(r2 * w0 * w0, 3)}$ m/s²`,
          ],
          [
            1,
            `$a = \\sqrt{a_t^2 + a_n^2} = ${tidy(Math.hypot(r2 * alpha, r2 * w0 * w0), 3)}$ m/s²`,
          ],
        ],
        figure: {
          label:
            "Two pulleys in one piece. Load A hangs on the left from the small one with radius r 1, load B on the right from the big one with radius r 2.",
          draw: pulleys,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "e9fb35db-e9e6-49a3-9eaf-b0675b01089e",
      "f4a7bd88-8547-49f7-afb0-cbc2c9e330d0",
      "885cec4c-3529-48cd-9133-f8c59f59cb90",
      "3191811d-9008-4ad3-b1a0-7ba5b841c850",
      "07e75960-ffd2-44d7-a260-a4a72d426281",
    ],
  },
};
export default lesson;
