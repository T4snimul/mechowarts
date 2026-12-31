import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { headAt, size, spring, tidy, traced, wall } from "./parts-phy1127-b";

/** A block on a spring. `at` is where its middle is, 340 is the middle. */
const block = (y: number, at: number, part: string): Draw => [
  wall(70, y - 45, y + 38, { part }),
  spring(70, y, at - 35, { part }),
  path(`M${at - 35} ${y - 35}h70v70h-70z`, { part }),
  path(`M70 ${y + 38}H620`, { part, tone: "soft" }),
];
const pull: Draw = [
  line(340, 10, 340, 390, { part: "middle", dashed: true, tone: "soft" }),
  text(340, 408, "middle", { part: "middle", small: true }),
  block(80, 340, "rest"),
  block(205, 460, "right"),
  arrow(424, 150, 334, 150, { part: "right", tone: "action" }),
  text(316, 150, "F", { part: "right", tone: "action", at: "end" }),
  size(340, 268, 460, 268, "x", { part: "right" }, -1),
  block(345, 240, "left"),
  arrow(276, 325, 352, 325, { part: "left", tone: "action" }),
  text(370, 325, "F", { part: "left", tone: "action", at: "start" }),
];

const [CX, CY, R] = [160, 200, 120];
const angle = (50 * Math.PI) / 180;
const [PX, PY] = [CX + R * Math.cos(angle), CY - R * Math.sin(angle)];
const waveX = (t: number) => 350 + (290 * t) / (2 * Math.PI);
const shadow: Draw = [
  circle(CX, CY, R, [], { part: "circle" }),
  line(20, CY, 300, CY, { part: "circle", tone: "soft" }),
  line(CX, CY, PX, PY, { part: "circle point" }),
  text(172, 142, "A", { part: "circle point", at: "end" }),
  dot(PX, PY, { part: "point", tone: "action" }),
  headAt(CX + R * Math.cos(1.45), CY - R * Math.sin(1.45), 173, {
    part: "circle",
  }),
  traced((t) => [CX + 44 * Math.cos(t), CY - 44 * Math.sin(t)], 0, angle, {
    part: "circle point",
  }),
  text(212, 176, "ωt", { part: "circle point", at: "start" }),
  line(PX, PY, waveX(angle), PY, { part: "across", dashed: true }),
  arrow(350, CY, 668, CY, { part: "wave" }),
  arrow(350, 350, 350, 40, { part: "wave" }),
  text(366, 44, "x", { part: "wave", at: "start" }),
  text(658, 232, "t", { part: "wave" }),
  traced((t) => [waveX(t), CY - R * Math.sin(t)], 0, 2 * Math.PI, {
    part: "wave",
    tone: "action",
  }),
  dot(waveX(angle), PY, { part: "point across", tone: "action" }),
  path(`M350 370H640M350 362v16M640 362v16`, { part: "period" }),
  text(495, 396, "period T", { part: "period" }),
];

/** Place, speed and acceleration below each other, over one and a quarter turns. */
const row = (
  y: number,
  name: string,
  part: string,
  f: (t: number) => number,
  tone?: "action",
): Draw => [
  arrow(90, y, 640, y, { tone: "soft" }),
  line(90, y - 52, 90, y + 52, { tone: "soft" }),
  text(66, y, name, { part, at: "end", tone }),
  traced((t) => [90 + (520 * t) / 5, y - 46 * f((t * Math.PI) / 2)], 0, 5, {
    part,
    tone,
  }),
];
const three: Draw = [
  [1, 2, 3, 4].map((i) =>
    line(90 + 104 * i, 14, 90 + 104 * i, 386, {
      part: i % 2 ? "edge" : "centre",
      tone: "soft",
      dashed: true,
    }),
  ),
  row(70, "x", "x", Math.sin, "action"),
  row(200, "v", "v", Math.cos),
  row(330, "a", "a", (t) => -Math.sin(t)),
  text(194, 404, "end", { part: "edge", small: true }),
  text(298, 404, "middle", { part: "centre", small: true }),
  text(402, 404, "end", { part: "edge", small: true }),
  text(506, 404, "middle", { part: "centre", small: true }),
];

const energyFrame: Graph = {
  at: [80, 60, 520, 280],
  x: [-1.15, 1.15],
  y: [0, 1.12],
};
const energyAt = placeIn(energyFrame);
const energy: Draw = [
  graph({
    ...energyFrame,
    xName: "x",
    yName: "energy",
    xMarks: [
      [-1, "−A"],
      [1, "A"],
    ],
    curves: [
      { f: (x) => x * x, from: -1, to: 1, part: "potential", tone: "action" },
      { f: (x) => 1 - x * x, from: -1, to: 1, part: "kinetic" },
      { f: () => 1, from: -1, to: 1, part: "total", dashed: true },
    ],
  }),
  text(...energyAt(-0.98, 1.09), "total", { part: "total", at: "start" }),
  text(...energyAt(0.62, 0.8), "K", { part: "kinetic" }),
  text(...energyAt(0.62, 0.17), "U", { part: "potential", tone: "action" }),
];

const lesson: Lesson = {
  id: "shm-basics",
  course: "Phy 1127",
  title: "Simple harmonic motion",
  topics: ["Simple harmonic motion"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the definition, the velocity and acceleration at a given place, or a proof that the energy stays the same, for 3 to 5 marks.",
  recap: "write",
  stages: {
    pull: {
      label:
        "A block on a spring in three places. At rest in the middle there is no force. Moved to the right by x, the force F points to the left. Moved to the left, the force points to the right.",
      draw: pull,
    },
    shadow: {
      label:
        "A point runs round a circle of radius A, anticlockwise, and has turned by the angle omega t. Its height, carried over to a graph against time, draws a sine curve with the period T.",
      draw: shadow,
    },
    three: {
      label:
        "Displacement, velocity and acceleration against time. The velocity is greatest where the displacement is zero. The acceleration is the displacement turned upside down.",
      draw: three,
    },
    energy: {
      label:
        "Energy against displacement from minus A to A. The potential energy U is a bowl, and the kinetic energy K is the same bowl upside down. Their sum is a flat line.",
      draw: energy,
    },
    write: {
      steps: [
        "Definition: $a = -\\omega^2x$, always towards the middle",
        "$x = A\\sin(\\omega t + \\varphi)$, $\\omega = 2\\pi/T$",
        "$v = \\omega\\sqrt{A^2 - x^2}$, at most $\\omega A$ in the middle",
        "$a$ is at most $\\omega^2A$, at the ends",
        "$E = \\tfrac12m\\omega^2A^2$, the same all the time",
      ],
    },
  },
  scenes: [
    {
      id: "force",
      title: "A force that brings it back",
      lines: [
        {
          say: "A block lies on a smooth table and is tied to a spring. In the middle, the spring neither pulls nor pushes.",
          cue: "pull:rest,middle",
        },
        {
          say: "Move it to the right, and the spring pulls it back to the left. Move it to the left, and it is pushed to the right.",
          cue: "pull:right,left,middle",
        },
        {
          say: "Twice as far means twice the force. The minus sign says that the force is always against the displacement.",
          cue: "pull:right,left",
          formula: "F = -kx",
        },
        {
          say: "That is the definition of simple harmonic motion: the acceleration grows with the distance from the middle and points to the middle.",
          cue: "pull:right,middle",
          formula: "a = -\\omega^2x",
        },
      ],
      stop: {
        question:
          "A ball jumps up and down on a hard floor again and again. Why is this not simple harmonic?",
        choices: [
          "Because it moves up and down, not left and right",
          "Because its acceleration does not grow with the distance",
          "Because the ball is too heavy",
          "Because its speed changes",
        ],
        answer: 1,
        because:
          "In the air its acceleration is always $g$, at every height. A simple harmonic motion needs $a = -\\omega^2x$.",
      },
    },
    {
      id: "circle",
      title: "The shadow of a circle",
      lines: [
        {
          say: "Here is a trick to describe it. Let a point run round a circle at a steady speed, and look only at its height.",
          cue: "shadow:circle,point",
          formula: "",
        },
        {
          say: "The height goes up and down just like the block. Drawn against time, it is a sine curve.",
          cue: "shadow:point,across,wave",
          formula: "x = A\\sin(\\omega t + \\varphi)",
        },
        {
          say: "A is the amplitude, the farthest distance from the middle. The angle in the brackets is the phase, and phi is the phase at the start.",
          text: "$A$ is the amplitude, the farthest distance from the middle. The angle in the brackets is the phase, and $\\varphi$ is the phase at the start.",
          cue: "shadow:circle,point,wave",
        },
        {
          say: "One full turn takes the period T. So omega is two pi divided by T.",
          text: "One full turn takes the period $T$. So $\\omega$ is two pi divided by $T$.",
          cue: "shadow:period,circle,wave",
          formula: "\\omega = \\dfrac{2\\pi}{T} = 2\\pi f",
        },
      ],
    },
    {
      id: "speed",
      title: "Velocity and acceleration",
      lines: [
        {
          say: "The velocity is the slope of the displacement. At the ends the block turns round, so there it stands still for a moment.",
          cue: "three:x,v,edge",
          formula: "v = \\omega A\\cos(\\omega t + \\varphi)",
        },
        {
          say: "In the middle it is fastest. That is a quarter of a period away from the end.",
          cue: "three:x,v,centre",
          formula: "v_{max} = \\omega A",
        },
        {
          say: "The acceleration is the displacement upside down. It is greatest at the ends, and zero in the middle.",
          cue: "three:x,a,edge",
          formula: "a = -\\omega^2A\\sin(\\omega t + \\varphi) = -\\omega^2x",
        },
        {
          say: "Often you know the place and not the time. Sine squared plus cosine squared is one, and that removes the time.",
          cue: "three:x,v",
          formula: "v = \\pm\\omega\\sqrt{A^2 - x^2}",
        },
        {
          say: "Take an amplitude of five centimetres and a period of two seconds, so omega is pi. Three centimetres from the middle, this is the speed.",
          cue: "three:x,v",
          formula: "v = \\pi\\sqrt{5^2 - 3^2} = 12.6\\text{ cm/s}",
        },
      ],
    },
    {
      id: "energy",
      title: "Energy goes back and forth",
      lines: [
        {
          say: "Stretching the spring stores potential energy. It is greatest at the ends and zero in the middle.",
          cue: "energy:potential",
          formula: "U = \\tfrac12kx^2 = \\tfrac12m\\omega^2x^2",
        },
        {
          say: "The kinetic energy is just the opposite: all of it in the middle, and nothing at the ends.",
          cue: "energy:kinetic",
          formula: "K = \\tfrac12mv^2 = \\tfrac12m\\omega^2(A^2 - x^2)",
        },
        {
          say: "Add them, and x drops out. So the total stays the same at every place, and it goes with the square of the amplitude.",
          text: "Add them, and $x$ drops out. So the total stays the same at every place, and it goes with the square of the amplitude.",
          cue: "energy:total,kinetic,potential",
          formula: "E = \\tfrac12m\\omega^2A^2 = \\tfrac12kA^2",
        },
      ],
      stop: {
        question:
          "At half the amplitude, $x = A/2$: which part of the energy is kinetic?",
        say: "At half the amplitude, which part of the energy is kinetic?",
        choices: ["One half", "One quarter", "Three quarters", "All of it"],
        answer: 2,
        because:
          "$U$ goes with $x^2$, so it is one quarter of the total. The other three quarters are kinetic.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the definition, and name the minus sign.",
          cue: "write:1",
        },
        {
          say: "Then the displacement, with the meaning of each letter.",
          cue: "write:2",
        },
        { say: "The speed at a place comes next.", cue: "write:3" },
        {
          say: "Fastest in the middle, hardest pull at the ends.",
          cue: "write:4",
        },
        {
          say: "Last the energy, with both parts and their sum.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const amp = rand.of([4, 5, 8]);
    const period = rand.of([0.5, 1.5, 2, 4]);
    const w = (2 * Math.PI) / period;
    const [big, place, root] = rand.of([
      [5, 3, 4],
      [5, 4, 3],
      [10, 6, 8],
      [13, 5, 12],
    ]);
    const omega = rand.of([2, 3, 5]);
    const mass = rand.of([0.2, 0.5, 2]);
    const cm = rand.of([10, 20, 30]);
    const spin = rand.of([4, 5, 10]);
    const joule = 0.5 * mass * spin ** 2 * (cm / 100) ** 2;
    const front = rand.of([3, 6, 8]);
    const turn = rand.of([2, 5, 10]);
    return [
      number(
        `A body in simple harmonic motion has an amplitude of ${amp} cm and a period of ${period} s. How big is its greatest speed, in cm/s?`,
        w * amp,
        "cm/s",
        `$\\omega = 2\\pi/${period} = ${tidy(w, 3)}$ rad/s, and $v_{max} = \\omega A = ${tidy(w * amp, 1)}$ cm/s, in the middle.`,
      ),
      number(
        `A body in simple harmonic motion has $\\omega$ = ${omega} rad/s and an amplitude of ${big} cm. How fast is it at $x$ = ${place} cm, in cm/s?`,
        omega * root,
        "cm/s",
        `$v = \\omega\\sqrt{A^2 - x^2} = ${omega} \\times \\sqrt{${big}^2 - ${place}^2} = ${omega} \\times ${root} = ${omega * root}$ cm/s.`,
      ),
      number(
        `A body moves as $x = ${front}\\sin(${turn}t)$, with $x$ in cm and $t$ in seconds. How big is its greatest acceleration, in m/s²?`,
        (turn ** 2 * front) / 100,
        "m/s²",
        `$a_{max} = \\omega^2A = ${turn}^2 \\times ${front} = ${turn ** 2 * front}$ cm/s² $= ${tidy((turn ** 2 * front) / 100, 2)}$ m/s². It happens at both ends.`,
      ),
      number(
        `A body of ${mass} kg oscillates with $\\omega$ = ${spin} rad/s and an amplitude of ${cm} cm. How big is its total energy, in J?`,
        joule,
        "J",
        `$E = \\tfrac12m\\omega^2A^2 = \\tfrac12 \\times ${mass} \\times ${spin}^2 \\times ${cm / 100}^2 = ${tidy(joule, 4)}$ J.`,
      ),
      sort(
        rand,
        "Where does it happen in a simple harmonic motion?",
        {
          "In the middle": [
            "The speed is greatest",
            "The force is zero",
            "All of the energy is kinetic",
          ],
          "At the ends": [
            "The acceleration is greatest",
            "The body stands still for a moment",
          ],
        },
        "Force and acceleration follow the displacement. The speed is greatest where the displacement is zero.",
      ),
      choice(
        rand,
        "The amplitude of a simple harmonic motion is doubled, and the period stays the same. What happens to the energy?",
        [
          "It becomes four times as big",
          "It doubles",
          "It stays the same",
          "It becomes half as big",
        ],
        "$E = \\tfrac12m\\omega^2A^2$. The greatest speed doubles, and kinetic energy goes with the square of the speed.",
      ),
      order(
        rand,
        "A block on a spring is let go at the right end. What happens, in this order?",
        [
          "It stands still, and the spring pulls hardest to the left",
          "It passes the middle at full speed, to the left",
          "It stands still at the left end",
          "It passes the middle at full speed, to the right",
        ],
        "Between two of these moments lies always a quarter of the period.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mass = rand.of([0.2, 0.4, 0.5]);
      const amp = rand.of([10, 20]);
      const w = rand.of([5, 10]);
      const place = amp * 0.6;
      const e = 0.5 * mass * w ** 2 * (amp / 100) ** 2;
      return {
        ask: `Define simple harmonic motion. Show that its total energy is the same at every place. A body of ${mass} kg moves with an amplitude of ${amp} cm and $\\omega$ = ${w} rad/s. Find its total energy, and its speed and kinetic energy at ${place} cm from the middle.`,
        guide: [
          [
            1,
            "The acceleration is proportional to the displacement and points to the middle: $a = -\\omega^2x$",
          ],
          [
            1,
            "$U = \\tfrac12m\\omega^2x^2$, the work against the force $m\\omega^2x$",
          ],
          [
            1,
            "$K = \\tfrac12mv^2 = \\tfrac12m\\omega^2(A^2 - x^2)$, from $v = \\omega\\sqrt{A^2 - x^2}$",
          ],
          [1, "$E = K + U = \\tfrac12m\\omega^2A^2$, without $x$"],
          [
            1,
            `$E = \\tfrac12 \\times ${mass} \\times ${w}^2 \\times ${amp / 100}^2 = ${tidy(e, 4)}$ J`,
          ],
          [
            1,
            `$v = ${w} \\times \\sqrt{${amp / 100}^2 - ${tidy(place / 100, 2)}^2} = ${tidy((w * amp * 0.8) / 100, 2)}$ m/s and $K = ${tidy(e * 0.64, 4)}$ J`,
          ],
        ],
        figure: {
          label:
            "Kinetic and potential energy against the displacement, and their sum as a flat line.",
          draw: energy,
        },
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
