import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { spring } from "./parts-dynamics";
import { cos, force, span, surface, tidy } from "./parts-statics";

/** Two ways from 1 to 2: stairs and a ramp. */
const ways = [
  line(40, 350, 640, 350, { tone: "soft" }),
  path("M110 350V290H190V230H270V170H350V110H430", {
    part: "stairs",
    tone: "action",
  }),
  path("M110 350C260 350 420 330 430 110", { part: "ramp" }),
  dot(110, 350),
  text(88, 326, "1", { at: "end" }),
  dot(430, 110),
  text(430, 78, "2"),
  line(440, 110, 560, 110, { part: "h", tone: "soft", dashed: true }),
  span(540, 110, 540, 350, "h", { part: "h" }),
];

const plot = {
  at: [90, 50, 500, 300] as [number, number, number, number],
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
};
const place = placeIn(plot);
const hollow = (x: number) => 1.5 + 0.42 * (x - 5) ** 2;
const well = [
  graph({
    ...plot,
    xName: "position x",
    yName: "energy",
    curves: [{ f: hollow, from: 0.6, to: 9.4, part: "v" }],
  }),
  text(...place(8.2, 3.2), "V", { part: "v", at: "start" }),
  line(...place(0, 7.8), ...place(10, 7.8), { part: "e", dashed: true }),
  text(...place(5, 8.9), "T + V", { part: "e" }),
  arrow(...place(3.4, hollow(3.4) + 0.2), ...place(3.4, 7.7), {
    part: "t",
    tone: "action",
  }),
  text(...place(3.7, 5.6), "T", { part: "t", tone: "action", at: "start" }),
  dot(...place(5, 1.5), { part: "rest" }),
  text(...place(5, 0.7), "rest", { part: "rest", small: true }),
];

/** A collar on a level rod, 700 pixels for a metre. */
const collar = (numbers = true) => [
  surface(236, 66, 124, 66, { tone: "soft" }),
  path("M180 80l-16 -14h32z"),
  text(150, 100, "A", { at: "end" }),
  line(60, 290, 620, 290, { tone: "soft" }),
  spring(180, 80, 460, 290, { part: "one" }, { turns: 9 }),
  path("M426 266h68v48h-68z", { part: "one" }),
  text(512, 252, "B", { part: "one", at: "start" }),
  line(180, 80, 180, 266, {
    part: "two",
    dashed: true,
    tone: numbers ? "action" : "soft",
  }),
  path("M146 266h68v48h-68z", { part: "two", dashed: true }),
  text(128, 250, "C", { part: "two", at: "end" }),
  span(180, 350, 460, 350, numbers ? "0.4 m" : "x_0", { part: "sizes" }),
  span(80, 80, 80, 290, "", { part: "sizes", tone: "soft" }),
  text(64, 180, numbers ? "0.3" : "h", { part: "sizes", at: "end" }),
  numbers
    ? [
        text(356, 144, "0.5 m", { part: "one", at: "start" }),
        arrow(140, 306, 60, 306, { part: "two", tone: "action" }),
        text(100, 336, "v", { part: "two", tone: "action" }),
      ]
    : [],
];

/** A block that a spring shoots into a loop. */
const loop = (forces = true) => [
  surface(30, 372, 660, 372, { tone: "soft" }),
  surface(30, 290, 30, 372),
  spring(
    30,
    350,
    122,
    350,
    { part: "spring" },
    { turns: 5, wide: 11, lead: 8 },
  ),
  box(122, 332, 42, 38, [], { part: "spring" }),
  text(143, 302, "A", { part: "spring" }),
  circle(420, 232, 138, [], { part: "loop" }),
  line(420, 232, 420, 98, { part: "loop", tone: "soft", dashed: true }),
  text(398, 212, "r", { part: "loop", at: "end" }),
  dot(420, 232, { part: "loop" }),
  text(420, 338, "B", { part: "loop" }),
  box(402, 96, 36, 32, [], { part: "top" }),
  text(454, 78, "D", { part: "top", at: "start" }),
  forces
    ? [
        arrow(398, 112, 316, 112, { part: "v", tone: "action" }),
        text(328, 82, "v", { part: "v", tone: "action", at: "end" }),
        force(412, 130, 270, 66, { part: "top" }),
        text(398, 172, "W", { part: "top", at: "end" }),
        force(430, 130, 270, 50, { part: "top", tone: "action" }),
        text(446, 162, "N", { part: "top", tone: "action", at: "start" }),
      ]
    : [],
];

const lesson: Lesson = {
  id: "conservative-forces",
  course: "ME 2155",
  title: "Potential energy and conservative forces",
  topics: [
    "Conservative force systems",
    "Work done by a conservative force",
    "Potential energy",
  ],
  asked:
    "In the finals of 2015, 2016, 2017, 2022 and 2025, for 5 or 6 marks each. There is almost always a spring: with a collar on a rod, with two blocks, or with a loop.",
  recap: "write",
  stages: {
    ways: {
      label:
        "Two ways lead from point 1 on the floor to point 2 at the height h: stairs and a curved ramp.",
      draw: ways,
    },
    energies: {
      head: ["Force", "Potential energy"],
      rows: [
        ["Weight", "$V_g = mgy$"],
        ["Spring", "$V_e = \\tfrac12kx^2$"],
        ["Gravity far away", "$V_g = -\\dfrac{GMm}{r}$"],
        ["Friction", "none: not conservative"],
      ],
    },
    well: {
      label:
        "The potential energy V over the position is a hollow. The sum T plus V is a level line. What is missing between them is T. At the bottom of the hollow a body can rest.",
      draw: well,
    },
    collar: {
      label:
        "A collar B on a level rod, tied by a spring to A, 0.3 metres above the rod. It starts 0.4 metres beside C, the point straight below A.",
      draw: collar(),
    },
    loop: {
      label:
        "A spring at A shoots a block along a smooth track into a loop of radius r. At the top D the weight and the push of the track both point down.",
      draw: loop(),
    },
    write: {
      steps: [
        "Only weight and springs? No friction? Then:",
        "$T_1 + V_1 = T_2 + V_2$",
        "$V_g = mgy$, from one level that you mark",
        "$V_e = \\tfrac12kx^2$, $x$ = length $-$ free length",
        "Loop: at the top $N = 0$, so $v^2 = gr$",
      ],
    },
  },
  scenes: [
    {
      id: "ways",
      title: "The way does not matter",
      lines: [
        {
          say: "Carry a box from one to two. Take the stairs or the ramp: the weight does the same work. Only the height counts.",
          cue: "ways",
          formula: "U_{1\\to2} = -Wh",
        },
        {
          say: "A force like this is called conservative. Its work depends only on the start and the end. So around a closed way, it is zero.",
          cue: "ways:stairs,ramp",
          formula: "\\oint \\vec F \\cdot d\\vec r = 0",
        },
        {
          say: "Friction is different. It is always against the motion, so a longer way costs more. What it takes becomes heat.",
          cue: "ways:ramp",
          formula: "",
        },
      ],
      stop: {
        question: "Which of these forces is not conservative?",
        choices: [
          "The pull of a spring",
          "The weight of a body",
          "The drag of the air",
          "The gravity on a satellite",
        ],
        answer: 2,
        because:
          "Drag works against every motion, like friction. Go out and back, and it has taken energy twice. The other three give everything back.",
      },
    },
    {
      id: "potential",
      title: "Potential energy",
      lines: [
        {
          say: "A conservative force gives back what you put in. So its work can be stored as one number for each position: the potential energy, V.",
          cue: "energies",
        },
        {
          say: "For the weight, it grows with the height above a level that you choose. For a spring, it grows with the square of the stretch.",
          cue: "energies:2",
        },
        {
          say: "The work of the force is what V loses on the way.",
          cue: "energies",
          formula: "U_{1\\to2} = V_1 - V_2",
        },
        {
          say: "Put this into work and energy. What V loses, T gets. The sum of both stays the same.",
          cue: "well:e,t,v",
          formula: "T_1 + V_1 = T_2 + V_2",
        },
        {
          say: "The force is minus the slope of V. So a body can rest where V has no slope.",
          cue: "well:v,rest",
          formula: "F = -\\dfrac{dV}{dx}",
        },
      ],
    },
    {
      id: "collar",
      title: "A collar on a rod",
      lines: [
        {
          say: "A collar slides on a smooth rod, and a spring pulls it to C. It starts from rest. How fast is it at C?",
          cue: "collar",
          formula: "m = 1.5\\ \\text{kg}, \\quad k = 400\\ \\text{N/m}",
        },
        {
          say: "The free length of the spring is a quarter of a metre. The stretch is the length minus the free length. Find it for both places.",
          text: "The free length of the spring is 0.25 m. The stretch is the length minus the free length. Find it for both places.",
          cue: "collar:one,two,sizes",
          formula: "x_1 = 0.25\\ \\text{m}, \\quad x_2 = 0.05\\ \\text{m}",
        },
        {
          say: "Square each stretch on its own, and then subtract. The square of the difference is wrong.",
          cue: "collar:one,two",
          formula: "V_1 = 200(0.25)^2 = 12.5\\ \\text{J}",
        },
        {
          say: "The rod is level, so the weight does no work. All that the spring loses becomes motion.",
          cue: "collar:two",
          formula: "12.5 = \\tfrac12(1.5)v^2 + 0.5, \\ v = 4",
        },
      ],
      stop: {
        question:
          "A spring of 400 N/m is stretched by 0.1 m. It goes back to a stretch of 0.05 m. How much energy does it give?",
        say: "A spring of four hundred newtons per metre is stretched by ten centimetres. It goes back to half of this stretch. How much energy does it give?",
        choices: ["1.5 J", "0.5 J", "2 J", "1 J"],
        answer: 0,
        because:
          "$200(0.1^2 - 0.05^2) = 2 - 0.5 = 1.5$ J. Half of the stretch keeps only a quarter of the energy.",
      },
    },
    {
      id: "loop",
      title: "Around a loop",
      lines: [
        {
          say: "A spring shoots a block into a loop. How far must you press it, so that the block stays on the track all the way?",
          cue: "loop:spring,loop",
        },
        {
          say: "The danger is at the top. There the weight and the push of the track both point to the centre.",
          cue: "loop:top,v,loop",
          formula: "N + mg = \\dfrac{mv^2}{r}",
        },
        {
          say: "The track can only push. So in the limit, N is just zero. This is the smallest speed at the top.",
          cue: "loop:top,v",
          formula: "N = 0 \\;\\Rightarrow\\; v^2 = gr",
        },
        {
          say: "Now the energy. The spring has to lift the block by two r, and still give it this speed.",
          cue: "loop:spring,loop,top,v",
          formula: "\\tfrac12kx^2 = 2mgr + \\tfrac12mgr = \\tfrac52mgr",
        },
      ],
      stop: {
        question:
          "A block gets just enough energy to reach the height 2r. Does it go around the loop?",
        say: "A block gets just enough energy to reach the height of the top. Does it go around the loop?",
        choices: [
          "Yes, it just makes it",
          "No, it falls off before the top",
          "Yes, but only when it is light",
          "No, it slides back along the track",
        ],
        answer: 1,
        because:
          "It would have no speed at the top, but it needs $v^2 = gr$ there. So it leaves the track before that, and falls in a curve.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First say why energy is conserved: only the weight and springs do work.",
          cue: "write:1",
        },
        {
          say: "Then write this equation for two positions.",
          cue: "write:2",
        },
        {
          say: "Mark the level from which you measure the height.",
          cue: "write:3",
        },
        {
          say: "For a spring, find its length first, and then its stretch.",
          cue: "write:4",
        },
        {
          say: "And in a loop, start at the top, with no push of the track.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([0.5, 2, 5]);
    const h = rand.of([0.4, 0.8, 1.5]);
    const k = rand.of([1000, 2000, 4000]);
    const [a, b, long] = rand.of([
      [0.3, 0.4, 0.5],
      [0.6, 0.8, 1],
      [0.5, 1.2, 1.3],
    ]);
    const free = rand.of([0.2, 0.25]);
    const kC = rand.of([100, 200]);
    const mC = rand.of([1, 2]);
    const given = 0.5 * kC * ((long - free) ** 2 - (a - free) ** 2);
    const r = rand.of([0.3, 0.6, 0.8]);
    const l = rand.of([0.8, 1.2, 2]);
    const swing = rand.of([40, 60, 90]);
    const upper = rand.of([1, 3, 4]);
    const lower = rand.of([2, 5]);
    const kB = rand.of([400, 600]);
    const down = (upper * 9.81) / kB;
    return [
      number(
        `A block of ${m} kg starts from rest and slides down a smooth curved track, ${h} m deep. At the bottom it runs level against a spring of ${k} N/m. How far does it press the spring? Use $g = 9.81$ m/s², and answer in centimetres.`,
        100 * Math.sqrt((2 * m * 9.81 * h) / k),
        "cm",
        `$mgh = \\tfrac12kx^2$: $${tidy(m * 9.81 * h, 2)} = ${k / 2}x^2$. So $x = ${tidy(Math.sqrt((2 * m * 9.81 * h) / k), 3)}$ m, which is ${tidy(100 * Math.sqrt((2 * m * 9.81 * h) / k))} cm.`,
      ),
      number(
        `A collar of ${mC} kg slides on a smooth level rod. A spring of ${kC} N/m with the free length ${free} m joins it to a point ${a} m above the rod. It starts from rest ${b} m beside the point C straight below. How fast is it at C?`,
        Math.sqrt((2 * given) / mC),
        "m/s",
        `The spring is ${long} m long, and then ${a} m. So it gives $${kC / 2}(${tidy(long - free, 2)}^2 - ${tidy(a - free, 2)}^2) = ${tidy(given, 2)}$ J, and $v = ${tidy(Math.sqrt((2 * given) / mC), 2)}$ m/s.`,
      ),
      number(
        `A small car rolls without friction into a loop with a radius of ${r} m. How high above the lowest point of the loop must it start from rest, so that it never leaves the track?`,
        2.5 * r,
        "m",
        `At the top $v^2 = gr$. So $mgh = mg(2r) + \\tfrac12mgr$, and $h = 2.5r = ${tidy(2.5 * r, 2)}$ m.`,
      ),
      number(
        `The cord of a pendulum is ${l} m long. The bob starts from rest where the cord makes ${swing}° with the vertical. How fast is it at the lowest point? Use $g = 9.81$ m/s².`,
        Math.sqrt(2 * 9.81 * l * (1 - cos(swing))),
        "m/s",
        `It comes down by $l(1 - \\cos ${swing}^\\circ) = ${tidy(l * (1 - cos(swing)), 3)}$ m. So $v = \\sqrt{2gh} = ${tidy(Math.sqrt(2 * 9.81 * l * (1 - cos(swing))), 2)}$ m/s. The pull of the cord does no work.`,
      ),
      number(
        `A block of ${upper} kg lies on a block of ${lower} kg, which stands on an upright spring of ${kB} N/m. The upper block is suddenly taken away. What is the highest speed of the lower one? Use $g = 9.81$ m/s².`,
        down * Math.sqrt(kB / lower),
        "m/s",
        `It is fastest where the spring just carries it. This is $${upper}g/k = ${tidy(down * 100, 2)}$ cm higher. Measured from there, $\\tfrac12kx^2 = \\tfrac12mv^2$, so $v = ${tidy(down, 4)}\\sqrt{${kB}/${lower}} = ${tidy(down * Math.sqrt(kB / lower), 2)}$ m/s.`,
      ),
      sort(
        rand,
        "Which forces are conservative?",
        {
          Conservative: ["The weight", "The pull of a spring"],
          "Not conservative": [
            "Kinetic friction",
            "The drag of water",
            "The push of a motor",
          ],
        },
        "The work of a conservative force depends only on the start and the end. Only such a force has a potential energy.",
      ),
      choice(
        rand,
        "You press a spring twice as far as before. How high does it now shoot the same ball straight up?",
        [
          "Four times as high",
          "Twice as high",
          "Eight times as high",
          "$\\sqrt2$ times as high",
        ],
        "$\\tfrac12kx^2 = mgh$, so the height goes with the square of $x$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [h, x0, long] = rand.of([
        [0.3, 0.4, 0.5],
        [0.15, 0.2, 0.25],
        [0.5, 1.2, 1.3],
      ]);
      const free = rand.of([0.1, 0.12]);
      const k = rand.of([150, 300, 500]);
      const m = rand.of([1.2, 2, 3]);
      const [x1, x2] = [long - free, h - free];
      const [v1, v2] = [0.5 * k * x1 * x1, 0.5 * k * x2 * x2];
      return {
        ask: `The spring AB has the constant k = ${k} N/m and the free length ${free} m. The collar has a mass of ${m} kg and starts from rest at $x_0$ = ${x0} m. h = ${h} m, and the rod is smooth. Find the velocity of the collar when it passes C.`,
        guide: [
          [
            0.5,
            "Only the spring does work. The weight and the push of the rod stand across the motion, so energy is conserved",
          ],
          [
            1,
            `Length at B: $\\sqrt{${h}^2 + ${x0}^2} = ${long}$ m, so the stretch is $${tidy(x1, 2)}$ m`,
          ],
          [1, `Length at C: ${h} m, so the stretch is $${tidy(x2, 2)}$ m`],
          [
            1,
            `$V_1 = \\tfrac12 \\times ${k} \\times ${tidy(x1, 2)}^2 = ${tidy(v1, 3)}$ J and $V_2 = ${tidy(v2, 3)}$ J`,
          ],
          [
            1.5,
            `$0 + V_1 = \\tfrac12 \\times ${m}v^2 + V_2$, so $v = ${tidy(Math.sqrt((2 * (v1 - v2)) / m), 2)}$ m/s, to the left`,
          ],
        ],
        figure: {
          label:
            "A collar B on a level rod is tied by a spring to A, at the height h above the rod. It starts at the distance x0 from C, the point straight below A.",
          draw: collar(false),
        },
      };
    },
    (rand) => {
      const m = rand.of([0.2, 0.3, 0.5]);
      const r = rand.of([0.4, 0.5, 0.75]);
      const k = rand.of([400, 600, 900]);
      const x = Math.sqrt((5 * m * 9.81 * r) / k);
      return {
        ask: `A block of ${m} kg is pressed against the spring at A and let go. The track is smooth, and the loop has the radius r = ${r} m. The spring has k = ${k} N/m. Find the smallest deflection of the spring for which the block goes around the loop and never leaves it. How fast is it then at B, the lowest point?`,
        guide: [
          [1, "Free body diagram at D: W and N both point down, to the centre"],
          [1, "$N + mg = mv_D^2/r$, and N can't be negative"],
          [1, `Limit $N = 0$: $v_D^2 = gr = ${tidy(9.81 * r, 3)}$ m²/s²`],
          [
            1.5,
            `Energy from A to D: $\\tfrac12kx^2 = mg(2r) + \\tfrac12mv_D^2 = ${tidy(2.5 * m * 9.81 * r, 3)}$ J, so $x = ${tidy(x * 1000)}$ mm`,
          ],
          [
            0.5,
            `From A to B: $\\tfrac12mv_B^2 = ${tidy(2.5 * m * 9.81 * r, 3)}$ J, so $v_B = \\sqrt{5gr} = ${tidy(Math.sqrt(5 * 9.81 * r), 2)}$ m/s`,
          ],
        ],
        figure: {
          label:
            "A spring at A shoots a block along a smooth track into a loop of radius r, with the lowest point B and the top D.",
          draw: loop(false),
        },
      };
    },
  ],
  past: {
    test: ["2f9e1563-c225-4548-b321-88b0c3c4cbe3"],
    final: [
      "05b4f8c9-265d-4e4a-88bb-3a606a5c3f31",
      "c7efc400-61f0-475b-88fc-73a14ae3b3b4",
      "07048c77-89e1-4bdd-bc15-5f6ebdd0f0ee",
      "529b57e9-501d-49cf-87d0-161851a70715",
      "099c4759-472a-4cbb-80cf-ce74016ebed3",
    ],
  },
};
export default lesson;
