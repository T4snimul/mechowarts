import {
  arrow,
  box,
  graph,
  line,
  path,
  placeIn,
  text,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { lift, spring } from "./parts-dynamics";
import {
  arc,
  cos,
  force,
  push,
  sin,
  span,
  surface,
  tidy,
} from "./parts-statics";

/** A crate that is pulled over the floor. */
const pulled = [
  surface(40, 300, 650, 300, { tone: "soft" }),
  box(110, 220, 110, 78),
  path("M480 220h110v78h-110z", { dashed: true, tone: "soft" }),
  force(222, 244, 30, 120, { part: "f", tone: "action" }),
  text(342, 172, "F", { part: "f", tone: "action" }),
  line(222, 244, 340, 244, { part: "f", tone: "soft", dashed: true }),
  arc(222, 244, 62, 0, 30, { part: "f" }),
  text(296, 224, "α", { part: "f", at: "start" }),
  force(165, 258, 270, 118, { part: "n" }),
  text(147, 364, "W", { part: "n", at: "end" }),
  push(196, 300, 90, 70, { part: "n" }),
  text(214, 364, "N", { part: "n", at: "start" }),
  arrow(108, 284, 40, 284, { part: "friction" }),
  text(70, 254, "F_k", { part: "friction" }),
  span(110, 126, 480, 126, "", { part: "s", tone: "soft" }),
  text(295, 96, "s", { part: "s" }),
];

const plot = {
  at: [110, 50, 460, 290] as [number, number, number, number],
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
};
const place = placeIn(plot);
const stretch = [
  graph({
    ...plot,
    xName: "x",
    yName: "pull",
    xMarks: [
      [3, "x_2"],
      [8, "x_1"],
    ],
    curves: [{ f: (x) => x, to: 9, part: "line" }],
  }),
  text(...place(9.3, 9), "kx", { part: "line", at: "start" }),
  [3, 3.7, 4.4, 5.1, 5.8, 6.5, 7.2, 8].map((x) =>
    line(...place(x, 0), ...place(x, x), { part: "area", tone: "action" }),
  ),
  text(...place(2.8, 5.6), "work", { part: "area", tone: "action" }),
];

/** A block on a spring: 1200 pixels for a metre. */
const springy = (numbers = true) => [
  surface(60, 190, 60, 300),
  surface(60, 300, 650, 300, { tone: "soft" }),
  spring(60, 262, 420, 262, { part: "start" }, { turns: 8 }),
  box(420, 226, 96, 74, numbers ? "4 kg" : "m", { part: "start" }),
  numbers
    ? [
        text(126, 220, "800 N/m", { part: "start", small: true }),
        path("M300 226h96v74h-96z", { part: "middle", dashed: true }),
        path("M209 226h84v74h-84z", { part: "end", dashed: true, only: true }),
        arrow(384, 196, 300, 196, { part: "v", tone: "action" }),
        text(342, 164, "v", { part: "v", tone: "action" }),
        arrow(518, 288, 606, 288, { part: "friction" }),
        text(566, 260, "9.81 N", { part: "friction", small: true }),
        line(300, 302, 300, 354, { part: "marks", tone: "soft" }),
        line(420, 302, 420, 354, { part: "marks", tone: "soft" }),
        span(300, 346, 420, 346, "0.1 m", { part: "marks", small: true }),
        text(300, 126, "relaxed", { part: "middle", small: true }),
        line(300, 142, 300, 222, { part: "middle", tone: "soft" }),
        line(209, 302, 209, 354, { part: "end", tone: "soft", only: true }),
        span(209, 346, 296, 346, "x_2", { part: "end", only: true }),
      ]
    : [
        text(230, 220, "k"),
        arrow(518, 262, 610, 262, { tone: "action" }),
        text(566, 230, "F", { tone: "action" }),
      ],
];

/** A crane that lifts a crate. */
const crane = [
  line(330, 10, 330, 180, { part: "t" }),
  box(265, 180, 130, 90, "500 kg"),
  arrow(330, 150, 330, 60, { part: "t", tone: "action" }),
  text(352, 78, "F", { part: "t", tone: "action", at: "start" }),
  force(330, 270, 270, 104, { part: "w" }),
  text(352, 356, "W", { part: "w", at: "start" }),
  arrow(460, 262, 460, 190, { part: "v", tone: "action" }),
  text(480, 226, "0.8 m/s", { part: "v", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "work-kinetic-energy",
  course: "ME 2155",
  title: "Work and kinetic energy",
  topics: ["Work and kinetic energy"],
  asked:
    "In the finals of 2015, 2017 and 2018, for 6 marks each. Twice it was a block on a rough floor with a spring, and once the power of a motor that lifts a load.",
  recap: "write",
  stages: {
    pulled: {
      label:
        "A crate is pulled over the floor by the distance s. The force F points up at the angle alpha. The weight W and the normal force N are vertical, and the friction F k points back.",
      draw: pulled,
    },
    works: {
      head: ["Force", "Its work"],
      rows: [
        ["Constant", "$F\\cos\\alpha \\cdot s$"],
        ["Weight", "$-W(y_2 - y_1)$"],
        ["Spring", "$\\tfrac12k(x_1^2 - x_2^2)$"],
        ["Friction", "$-\\mu_kN\\,s$"],
        ["Normal force", "$0$"],
      ],
    },
    stretch: {
      label:
        "The pull of a spring grows in a straight line with its stretch x. The area under the line between x 2 and x 1 is the work.",
      draw: stretch,
    },
    spring: {
      label:
        "A block of 4 kilograms on a rough floor is tied to a wall by a spring. It is pulled out by 0.1 metres from the place where the spring is relaxed.",
      draw: springy(),
    },
    crane: {
      label:
        "A cable with the pull F lifts a crate of 500 kilograms with 0.8 metres per second.",
      draw: crane,
    },
    write: {
      steps: [
        "Mark position 1 and position 2",
        "Write $T = \\tfrac12mv^2$ for both",
        "Add the work of each force, with its sign",
        "$T_1 + U_{1\\to2} = T_2$",
        "Fastest where the forces are in balance",
        "Power: $P = Fv$. Motor: $P/\\eta$",
      ],
    },
  },
  scenes: [
    {
      id: "work",
      title: "Force along a way",
      lines: [
        {
          say: "Pull a crate over the floor. Only the part of your pull that points along the way does work.",
          cue: "pulled:f,s",
          formula: "U = F\\cos\\alpha \\cdot s",
        },
        {
          say: "The weight and the normal force stand across the way, so here they do no work. Friction points against the way, so its work is negative.",
          cue: "pulled:n,friction,s",
        },
        {
          say: "The weight does work when the height changes. On the way up it is negative. It doesn't matter which way you take.",
          cue: "works:2",
          formula: "",
        },
        {
          say: "A spring pulls harder, the longer it gets. So its work is the area under this line.",
          cue: "stretch",
          formula: "U = \\tfrac12k(x_1^2 - x_2^2)",
        },
      ],
      stop: {
        question:
          "A block slides 2 m out and 2 m back over a floor. The friction is 10 N. What is its work?",
        say: "A block slides two metres out and two metres back over a floor. The friction is ten newtons. What is its work?",
        choices: ["0", "−20 J", "−40 J", "+40 J"],
        answer: 2,
        because:
          "Friction turns around with the motion. It works against the block on both ways: $-10 \\times 2 - 10 \\times 2 = -40$ J.",
      },
    },
    {
      id: "principle",
      title: "What work does",
      lines: [
        {
          say: "Write Newton's law along the path. For the acceleration, take v times d v over d s. Then time is gone.",
          cue: "pulled:f,friction,s",
          formula: "F_t = m\\,v\\,\\dfrac{dv}{ds}",
        },
        {
          say: "Integrate from one to two. On the right you get half m v squared, at the end and at the start. That is the kinetic energy, T.",
          cue: "pulled:s",
          formula: "\\int_1^2 F_t\\,ds = \\tfrac12mv_2^2 - \\tfrac12mv_1^2",
        },
        {
          say: "So the energy at the start, plus all the work, is the energy at the end. Use this when a question has force, way and speed, but no time.",
          cue: "works",
          formula: "T_1 + U_{1\\to2} = T_2",
        },
      ],
    },
    {
      id: "spring",
      title: "A spring and friction",
      lines: [
        {
          say: "Now the usual exam question. A spring is stretched by ten centimetres, and you let the block go. The floor is rough.",
          text: "Now the usual exam question. A spring is stretched by 0.1 m, and you let the block go. The floor is rough, with $\\mu_k = 0.25$.",
          cue: "spring:start,marks",
          formula: "\\mu_kN = 0.25 \\times 4g = 9.81\\ \\text{N}",
        },
        {
          say: "How fast is it when the spring is relaxed? The spring gives four joules, and friction takes almost one of them.",
          cue: "spring:middle,v,friction,marks",
          formula: "4 - 0.98 = \\tfrac12(4)v^2, \\ v = 1.23",
        },
        {
          say: "But it was a little faster just before. The highest speed is where the pull of the spring equals the friction. After that, friction wins.",
          cue: "spring:v,friction,start",
          formula: "800x = 9.81, \\quad x = 12\\ \\text{mm}",
        },
        {
          say: "How far does it go on? It starts from rest and ends at rest. So the works add up to zero.",
          cue: "spring:end,marks",
          formula: "\\tfrac12k(x_1^2 - x_2^2) = \\mu_kN(x_1 + x_2)",
        },
        {
          say: "Divide by the sum of both. It stops seven and a half centimetres behind the middle.",
          text: "Divide by $x_1 + x_2$. It stops 75.5 mm behind the middle.",
          cue: "spring:end,marks",
          formula: "x_2 = x_1 - \\dfrac{2\\mu_kN}{k} = 0.0755\\ \\text{m}",
        },
        {
          say: "Does it come back? Compare the push of the spring there with the highest static friction. The spring wins, so it does.",
          text: "Does it come back? Compare the push of the spring there with the highest static friction. For $\\mu_s = 0.3$ this is 11.8 N. The spring wins, so it does.",
          cue: "spring:end,friction",
          formula: "kx_2 = 60\\ \\text{N} > \\mu_sN",
        },
      ],
    },
    {
      id: "power",
      title: "Power",
      lines: [
        {
          say: "Power tells how fast work is done. It is the force times the velocity.",
          cue: "crane:t,v",
          formula: "P = \\dfrac{dU}{dt} = Fv",
        },
        {
          say: "At a steady speed, the cable only holds the weight. So this crane needs almost four kilowatts.",
          cue: "crane:t,w,v",
          formula: "P = 500g \\times 0.8 = 3924\\ \\text{W}",
        },
        {
          say: "When the load speeds up, the pull is bigger, and so is the power.",
          cue: "crane:t,w",
          formula: "F = m(g + a)",
        },
      ],
      stop: {
        question:
          "A winch pulls with 200 N at 3 m/s. Its efficiency is 0.75. How much power does it take in?",
        say: "A winch pulls with two hundred newtons at three metres per second. Its efficiency is nought point seven five. How much power does it take in?",
        choices: ["450 W", "600 W", "800 W", "150 W"],
        answer: 2,
        because:
          "It gives $200 \\times 3 = 600$ W. It has to take in more than that: $600/0.75 = 800$ W.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the body in both positions, with all forces between them.",
          cue: "write:1",
        },
        {
          say: "Write the kinetic energies. At rest they are zero.",
          cue: "write:2",
        },
        {
          say: "Then the work of each force, with a minus when it acts against the motion.",
          cue: "write:3",
        },
        { say: "Put them into this one equation.", cue: "write:4" },
        {
          say: "For the highest speed, first find where the forces are in balance.",
          cue: "write:5",
        },
        {
          say: "For power, find the force first. Then multiply by the velocity.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const f = rand.of([80, 120, 200]);
    const alpha = rand.of([20, 30, 40]);
    const s = rand.of([5, 8, 12]);
    const v = rand.of([12, 15, 20]);
    const mu = rand.of([0.4, 0.5, 0.6]);
    const k = rand.of([500, 800, 1800]);
    const x = rand.of([0.05, 0.1, 0.12]);
    const m = rand.of([0.5, 2]);
    const slope = rand.of([30, 35, 40]);
    const rough = rand.of([0.1, 0.2, 0.3]);
    const way = rand.of([3, 4, 6]);
    const down = Math.sqrt(2 * 9.81 * way * (sin(slope) - rough * cos(slope)));
    const load = rand.of([200, 400, 600]);
    const up = rand.of([0.5, 1.2, 1.5]);
    const eta = rand.of([0.7, 0.8, 0.85]);
    return [
      number(
        `You pull a crate ${s} m over the floor with ${f} N, at ${alpha}° above the horizontal. How much work does your pull do?`,
        f * cos(alpha) * s,
        "J",
        `$U = ${f}\\cos ${alpha}^\\circ \\times ${s} = ${tidy(f * cos(alpha) * s, 0)}$ J.`,
      ),
      number(
        `A car drives with ${v} m/s and locks its wheels on a level road with $\\mu_k = ${mu}$. How far does it slide? Use $g = 9.81$ m/s².`,
        (v * v) / (2 * mu * 9.81),
        "m",
        `$\\tfrac12mv^2 - \\mu_kmg\\,s = 0$, and the mass cancels: $s = ${v}^2/(2 \\times ${mu} \\times 9.81) = ${tidy((v * v) / (2 * mu * 9.81))}$ m.`,
      ),
      number(
        `A spring of ${k} N/m is pressed in by ${x} m and shoots a ball of ${m} kg over a smooth level table. How fast does the ball leave?`,
        x * Math.sqrt(k / m),
        "m/s",
        `$\\tfrac12 \\times ${k} \\times ${x}^2 = ${tidy(0.5 * k * x * x, 2)}$ J, and that is $\\tfrac12 \\times ${m}v^2$. So $v = ${tidy(x * Math.sqrt(k / m), 2)}$ m/s.`,
      ),
      number(
        `A box starts from rest and slides ${way} m down a slope of ${slope}° with $\\mu_k = ${rough}$. How fast is it then? Use $g = 9.81$ m/s².`,
        down,
        "m/s",
        `$mg\\sin ${slope}^\\circ s - \\mu_kmg\\cos ${slope}^\\circ s = \\tfrac12mv^2$. The mass cancels, and $v = ${tidy(down, 2)}$ m/s.`,
      ),
      number(
        `A motor lifts ${load} kg at a steady ${up} m/s. The efficiency is ${eta}. How much power does the motor take in? Use $g = 9.81$ m/s², and answer in kilowatts.`,
        (load * 9.81 * up) / eta / 1000,
        "kW",
        `Out: $${load} \\times 9.81 \\times ${up} = ${tidy((load * 9.81 * up) / 1000, 2)}$ kW. In: divide by ${eta}, so ${tidy((load * 9.81 * up) / eta / 1000, 2)} kW.`,
      ),
      sort(
        rand,
        "A box slides down a rough slope and presses a spring at the end. Which work is positive for the box?",
        {
          Positive: ["The work of the weight"],
          Negative: ["The work of the friction", "The work of the spring"],
          Zero: ["The work of the normal force"],
        },
        "The weight points partly along the motion. Friction and the pressed spring point against it. The normal force stands across it.",
      ),
      choice(
        rand,
        "A stretched spring pulls a block over a rough floor. Where is the block fastest?",
        [
          "Shortly before the spring is relaxed",
          "Exactly where the spring is relaxed",
          "Right after it is let go",
          "Shortly after the spring is relaxed",
        ],
        "It speeds up only while $kx$ is bigger than the friction. That ends before $x = 0$. Without friction it would end exactly there.",
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([2, 3, 6]);
      const k = rand.of([1000, 1500, 2500]);
      const pull = rand.of([75, 90, 120]);
      const [muS, muK] = rand.of([
        [0.5, 0.35],
        [0.4, 0.3],
      ]);
      const x1 = pull / k;
      const f = muK * m * 9.81;
      const most = muS * m * 9.81;
      const v = Math.sqrt((k * x1 * x1 - 2 * f * x1) / m);
      const x2 = x1 - (2 * f) / k;
      const back = k * x2 > most;
      return {
        ask: `The block has a mass of m = ${m} kg, and the spring has k = ${k / 1000} kN/m. $\\mu_s = ${muS}$ and $\\mu_k = ${muK}$. The force F is applied slowly until the pull of the spring is ${pull} N, and is then suddenly taken away. Find (i) the velocity of the block when it passes its first position, (ii) how far to the left of it the block gets, (iii) whether it moves back to the right.`,
        guide: [
          [
            1,
            `$x_1 = ${pull}/${k} = ${tidy(x1, 4)}$ m, and the friction is $${muK} \\times ${m} \\times 9.81 = ${tidy(f, 2)}$ N`,
          ],
          [
            1,
            `$U_{1\\to2} = \\tfrac12kx_1^2 - \\mu_kNx_1 = ${tidy(0.5 * k * x1 * x1, 3)} - ${tidy(f * x1, 3)} = ${tidy(0.5 * k * x1 * x1 - f * x1, 3)}$ J`,
          ],
          [1, `(i) That is $\\tfrac12mv^2$, so $v = ${tidy(v, 2)}$ m/s`],
          [
            2,
            `(ii) From rest to rest: $\\tfrac12k(x_1^2 - x_2^2) = \\mu_kN(x_1 + x_2)$, so $x_2 = x_1 - 2\\mu_kN/k = ${tidy(x2 * 1000, 1)}$ mm`,
          ],
          [
            1,
            `(iii) There the spring pushes with $kx_2 = ${tidy(k * x2)}$ N. $\\mu_sN = ${tidy(most)}$ N, so ${back ? "it moves back to the right" : "it stays there"}`,
          ],
        ],
        figure: {
          label:
            "A block on a rough floor is tied to a wall on the left by a spring. A force F pulls it to the right.",
          draw: springy(false),
        },
      };
    },
    (rand) => {
      const mE = rand.of([400, 600, 800]);
      const mW = rand.of([250, 300]);
      const v = rand.of([1.5, 2, 3]);
      const a = rand.of([0.5, 0.8]);
      const still = (mE - mW) * 9.81;
      const more = still + (mE + mW) * a;
      return {
        ask: `The lift E has a mass of ${mE} kg and its counterweight W has ${mW} kg. Find the power that motor M gives when the lift (i) goes up at a constant ${v} m/s, (ii) has a velocity of ${v} m/s and an acceleration of ${a} m/s², both upwards.`,
        guide: [
          [
            1,
            "Free body diagrams: 2T of the motor cable and S of the other cable pull E up. S pulls W up",
          ],
          [
            1,
            `(i) No acceleration: $S = ${mW}g$, and $2T = ${mE}g - S = ${tidy(still, 0)}$ N`,
          ],
          [
            1.5,
            `The cable C moves twice as fast as E, so $P = T(2v) = ${tidy(still, 0)} \\times ${v} = ${tidy((still * v) / 1000, 2)}$ kW`,
          ],
          [
            1.5,
            `(ii) W goes down: $${mW}g - S = ${mW} \\times ${a}$. E goes up: $2T + S - ${mE}g = ${mE} \\times ${a}$. So $2T = ${tidy(more, 0)}$ N`,
          ],
          [
            1,
            `$P = 2T\\,v = ${tidy(more, 0)} \\times ${v} = ${tidy((more * v) / 1000, 2)}$ kW`,
          ],
        ],
        figure: {
          label:
            "A motor M on the ground winds a cable that runs over a pulley at the top, down around a pulley on the lift E, and up to the ceiling. A second cable runs from E over another pulley to the counterweight W.",
          draw: lift,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "5bd64379-8b0f-4d09-9ca8-190c1baca6fa",
      "8c33c2ec-abcc-4189-a4c2-600be6e00945",
      "a31a3229-be8e-4c5d-88a1-d8aeaa1180b6",
    ],
  },
};
export default lesson;
