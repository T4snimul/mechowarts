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
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, spring, tidy, traced, wall } from "./parts-phy1127-b";

const spot: Draw = [
  wall(60, 130, 285, { part: "spring" }),
  spring(60, 220, 400, { part: "spring" }),
  text(210, 166, "k", { part: "spring" }),
  path("M400 170h100v100h-100z", { part: "block" }),
  text(450, 220, "m", { part: "block" }),
  path("M60 274H650", { tone: "soft" }),
  line(330, 300, 330, 110, { part: "x", dashed: true, tone: "soft" }),
  size(330, 330, 450, 330, "x", { part: "x" }, -1),
  path("M450 278V340", { part: "x", dashed: true, tone: "soft" }),
  arrow(450, 140, 350, 140, { part: "force", tone: "action" }),
  text(400, 104, "F = −kx", { part: "force", tone: "action" }),
];

// 5 sin(10t + 36.87°), so 3 cm and 40 cm/s at the start.
const PHI = Math.atan2(3, 4);
const swing = (t: number) => 5 * Math.sin(10 * t + PHI);
const swingFrame: Graph = {
  at: [100, 40, 500, 320],
  x: [0, 1.12],
  y: [-6.4, 6.4],
};
const swingAt = placeIn(swingFrame);
const TOP = (Math.PI / 2 - PHI) / 10;
const TURN = (2 * Math.PI) / 10;
const motion: Draw = [
  graph({
    ...swingFrame,
    xName: "t",
    yName: "x",
    yMarks: [[3, "x_0"]],
    curves: [{ f: swing, part: "wave", tone: "action" }],
  }),
  dot(...swingAt(0, 3), { part: "start" }),
  traced((t) => swingAt(t, 3 + 40 * t), 0, 0.075, { part: "start" }, 2),
  text(...swingAt(0.075, 6.2), "v_0", { part: "start", at: "start" }),
  size(...swingAt(TOP + TURN, 0), ...swingAt(TOP + TURN, 5), "A", {
    part: "amplitude",
  }),
  // From one lowest point to the next.
  [0.5, 1.5].map((n) =>
    line(...swingAt(TOP + n * TURN, -5), ...swingAt(TOP + n * TURN, -6.3), {
      part: "period",
    }),
  ),
  size(
    ...swingAt(TOP + 0.5 * TURN, -6),
    ...swingAt(TOP + 1.5 * TURN, -6),
    "T",
    { part: "period" },
  ),
];

const [HX, HY, LONG] = [330, 40, 250];
const tilt = (32 * Math.PI) / 180;
const [BX, BY] = [HX + LONG * Math.sin(tilt), HY + LONG * Math.cos(tilt)];
const pendulum: Draw = [
  path(`M270 ${HY}H390`, { part: "string" }),
  path(
    [0, 1, 2, 3, 4, 5].map((i) => `M${276 + i * 20} ${HY}l12 -14`).join(""),
    {
      part: "string",
    },
  ),
  line(HX, HY, BX, BY, { part: "string" }),
  text(420, 140, "l", { part: "string", at: "start" }),
  line(HX, HY, HX, 350, { part: "angle", dashed: true, tone: "soft" }),
  traced((a) => [HX + 90 * Math.sin(a), HY + 90 * Math.cos(a)], 0, tilt, {
    part: "angle",
  }),
  text(352, 158, "θ", { part: "angle" }),
  traced(
    (a) => [HX + LONG * Math.sin(a), HY + LONG * Math.cos(a)],
    -tilt,
    tilt,
    { part: "arc", dashed: true, tone: "soft" },
  ),
  text(
    HX + (LONG - 24) * Math.sin(0.5 * tilt),
    HY + (LONG - 24) * Math.cos(0.5 * tilt),
    "s",
    { part: "arc" },
  ),
  circle(BX, BY, 20, [], { part: "string" }),
  arrow(BX, BY + 24, BX, BY + 134, { part: "weight" }),
  text(BX + 16, BY + 112, "mg", { part: "weight", at: "start" }),
  // Along the arc, back to the middle: at right angles to the string.
  arrow(
    BX - 24 * Math.cos(tilt),
    BY + 24 * Math.sin(tilt),
    BX - 94 * Math.cos(tilt),
    BY + 94 * Math.sin(tilt),
    { part: "back", tone: "action" },
  ),
  text(300, 384, "mg sin θ", { part: "back", tone: "action" }),
];

const lesson: Lesson = {
  id: "shm-equation",
  course: "Phy 1127",
  title: "The differential equation of a simple harmonic oscillator",
  topics: ["Differential equation of simple harmonic oscillator"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect to set up the equation and solve it, or to read ω and the period from a given equation, for 4 to 6 marks.",
  recap: "write",
  stages: {
    spot: {
      label:
        "A block of mass m on a spring of stiffness k. It is moved to the right by x, and the force minus k x points to the left.",
      draw: spot,
    },
    solve: {
      steps: [
        "Multiply by $2\\dfrac{dx}{dt}$ and integrate: $v^2 + \\omega^2x^2 = c$",
        "At the end $v = 0$ and $x = A$, so $c = \\omega^2A^2$",
        "$\\dfrac{dx}{dt} = \\omega\\sqrt{A^2 - x^2}$",
        "Separate: $\\dfrac{dx}{\\sqrt{A^2 - x^2}} = \\omega\\,dt$",
        "Integrate: $\\sin^{-1}\\dfrac{x}{A} = \\omega t + \\varphi$",
      ],
    },
    motion: {
      label:
        "Displacement against time. The curve starts at x nought and already rises with the slope v nought. It swings between A and minus A, and from one lowest point to the next it takes the period T.",
      draw: motion,
    },
    pendulum: {
      label:
        "A ball on a string of length l, pulled out by the angle theta to the right. Its weight m g points down. The part m g sine theta points along the arc, back to the middle.",
      draw: pendulum,
    },
    table: {
      head: ["Oscillator", "What moves", "$\\omega^2$"],
      rows: [
        ["Block on a spring", "$x$", "$k/m$"],
        ["Simple pendulum", "$\\theta$, small", "$g/l$"],
        ["Compound pendulum", "$\\theta$, small", "$mgl/I$"],
        ["Coil and capacitor", "charge $q$", "$1/(LC)$"],
      ],
    },
    write: {
      steps: [
        "Displaced body: $F = -kx$",
        "$m\\dfrac{d^2x}{dt^2} = -kx \\;\\Rightarrow\\; \\dfrac{d^2x}{dt^2} + \\omega^2x = 0$",
        "Solution: $x = A\\sin(\\omega t + \\varphi)$",
        "$T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{m}{k}}$",
        "The start, $x_0$ and $v_0$, gives $A$ and $\\varphi$",
      ],
    },
  },
  scenes: [
    {
      id: "set-up",
      title: "From a force to an equation",
      lines: [
        {
          say: "Pull a block to the right by x. The spring pulls back with k times x.",
          text: "Pull a block to the right by $x$. The spring pulls back with $k$ times $x$.",
          cue: "spot:spring,force,x",
          formula: "F = -kx",
        },
        {
          say: "Newton's second law: mass times acceleration is the force. The acceleration is the second derivative of the displacement.",
          cue: "spot:block,force",
          formula: "m\\dfrac{d^2x}{dt^2} = -kx",
        },
        {
          say: "Divide by the mass, and give k over m a short name: omega squared. This is the equation of every simple harmonic oscillator.",
          text: "Divide by the mass, and give $k/m$ a short name: $\\omega^2$. This is the equation of every simple harmonic oscillator.",
          cue: "spot:block,spring",
          formula:
            "\\dfrac{d^2x}{dt^2} + \\omega^2x = 0, \\quad \\omega^2 = \\dfrac{k}{m}",
        },
        {
          say: "It asks for a function that turns into itself, with a minus sign, when you take its derivative twice. Sine and cosine do that.",
          cue: "motion:wave",
        },
      ],
    },
    {
      id: "solve",
      title: "Solving it",
      lines: [
        {
          say: "To derive it, multiply the equation by twice the velocity. Then both terms are derivatives, and you can integrate.",
          cue: "solve:1",
          formula: "",
        },
        {
          say: "The constant follows from the end of the swing, where the body stands still.",
          cue: "solve:2",
        },
        {
          say: "Take the root, and put everything with x on one side.",
          text: "Take the root, and put everything with $x$ on one side.",
          cue: "solve:4",
        },
        {
          say: "The integral on the left is an inverse sine. The new constant is the phase phi.",
          text: "The integral on the left is an inverse sine. The new constant is the phase $\\varphi$.",
          cue: "solve:5",
          formula: "x = A\\sin(\\omega t + \\varphi)",
        },
        {
          say: "To check a solution, take the derivative twice, and put it into the equation. It has to give zero.",
          cue: "motion:wave,amplitude",
          formula: "-\\omega^2x + \\omega^2x = 0",
        },
      ],
      stop: {
        question:
          "A motion follows $4\\dfrac{d^2x}{dt^2} + 100x = 0$, in SI units. How big is $\\omega$?",
        say: "Look at the equation of this motion. How big is omega?",
        choices: ["100 rad/s", "25 rad/s", "10 rad/s", "5 rad/s"],
        answer: 3,
        because:
          "Divide by 4 first, so that the second derivative stands alone: $\\omega^2 = 25$. Then take the root: 5 rad/s.",
      },
    },
    {
      id: "period",
      title: "Period and starting values",
      lines: [
        {
          say: "The sine repeats after two pi. That gives the period. Heavy means slow, and stiff means fast.",
          cue: "motion:wave,period",
          formula: "T = \\dfrac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\dfrac{m}{k}}",
        },
        {
          say: "The amplitude is not in it. A big swing takes just as long as a small one.",
          cue: "motion:amplitude,period",
        },
        {
          say: "Amplitude and phase are not in the equation. They come from the start: where the body is, and how fast.",
          cue: "motion:start,amplitude",
          formula: "A = \\sqrt{x_0^2 + \\dfrac{v_0^2}{\\omega^2}}",
        },
        {
          say: "With omega ten, a start at three centimetres with forty centimetres per second gives an amplitude of five.",
          cue: "motion:start,amplitude",
          formula:
            "\\sqrt{3^2 + \\left(\\tfrac{40}{10}\\right)^2} = 5\\text{ cm}",
        },
      ],
    },
    {
      id: "others",
      title: "The same equation elsewhere",
      lines: [
        {
          say: "Now a pendulum. Only the part of the weight along the arc moves it, and that part is m g sine theta.",
          cue: "pendulum:weight,back,string,angle",
          formula: "F = -mg\\sin\\theta",
        },
        {
          say: "For a small angle, the sine is nearly the angle itself, and the angle is the arc over the length.",
          cue: "pendulum:arc,angle,string",
          formula: "\\sin\\theta \\approx \\theta = \\dfrac{s}{l}",
        },
        {
          say: "Then it is the same equation again, with g over l in place of k over m. The mass drops out.",
          text: "Then it is the same equation again, with $g/l$ in place of $k/m$. The mass drops out.",
          cue: "pendulum:arc,string",
          formula:
            "\\dfrac{d^2s}{dt^2} + \\dfrac{g}{l}s = 0, \\;\\; T \\approx 2\\pi\\sqrt{\\dfrac{l}{g}}",
        },
        {
          say: "Bring any problem into this form, and read off omega squared. You don't have to solve it again.",
          cue: "table",
          formula: "\\dfrac{d^2x}{dt^2} + \\omega^2x = 0",
        },
      ],
      stop: {
        question:
          "The block of a spring oscillator is replaced by one with four times the mass. What happens to the period?",
        choices: [
          "It doubles",
          "It becomes four times as long",
          "It halves",
          "It stays the same, as in a pendulum",
        ],
        answer: 0,
        because:
          "$T = 2\\pi\\sqrt{m/k}$, so four times the mass gives twice the period. In a pendulum the mass drops out, because its force grows with the mass.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the displaced body and write its force, with the minus sign.",
          cue: "write:1",
        },
        {
          say: "Newton's law gives the equation. Say what omega squared stands for.",
          cue: "write:2",
        },
        { say: "Give the solution, with its two constants.", cue: "write:3" },
        { say: "The period follows from omega.", cue: "write:4" },
        { say: "And the start fixes amplitude and phase.", cue: "write:5" },
      ],
    },
  ],
  practice: (rand) => {
    const [mass, stiff] = rand.of([
      [0.5, 50],
      [0.2, 80],
      [2, 50],
      [0.25, 100],
    ]);
    const w = Math.sqrt(stiff / mass);
    const front = rand.of([2, 3, 5]);
    const omega = rand.of([3, 4, 6]);
    const [x0, ratio, amp] = rand.of([
      [3, 4, 5],
      [4, 3, 5],
      [6, 8, 10],
      [5, 12, 13],
    ]);
    const spin = rand.of([2, 5, 10]);
    const period = rand.of([1, 1.5, 2]);
    const long = (9.8 * period ** 2) / (4 * Math.PI ** 2);
    const grams = rand.of([200, 400, 500]);
    const stretch = rand.of([4, 5, 8]);
    const hung = 2 * Math.PI * Math.sqrt(stretch / 100 / 9.8);
    return [
      number(
        `A block of ${mass} kg oscillates on a spring of ${stiff} N/m. How long is the period, in s?`,
        (2 * Math.PI) / w,
        "s",
        `$\\omega = \\sqrt{${stiff}/${mass}} = ${tidy(w, 2)}$ rad/s, and $T = 2\\pi/\\omega = ${tidy((2 * Math.PI) / w, 3)}$ s.`,
      ),
      number(
        `A motion follows $${front}\\dfrac{d^2x}{dt^2} + ${front * omega ** 2}x = 0$, in SI units. How big is its frequency, in Hz?`,
        omega / (2 * Math.PI),
        "Hz",
        `Divided by ${front}: $\\omega^2 = ${omega ** 2}$, so $\\omega = ${omega}$ rad/s and $f = \\dfrac{\\omega}{2\\pi} = ${tidy(omega / (2 * Math.PI), 3)}$ Hz.`,
      ),
      number(
        `An oscillator with $\\omega$ = ${spin} rad/s starts at $x_0$ = ${x0} cm with $v_0$ = ${ratio * spin} cm/s. How big is its amplitude, in cm?`,
        amp,
        "cm",
        `$A = \\sqrt{x_0^2 + (v_0/\\omega)^2} = \\sqrt{${x0}^2 + ${ratio}^2} = ${amp}$ cm.`,
      ),
      number(
        `How long must a simple pendulum be to swing with a period of ${period} s, in m? Use $g$ = 9.8 m/s² and small angles.`,
        long,
        "m",
        `$l = \\dfrac{gT^2}{4\\pi^2} = \\dfrac{9.8 \\times ${period}^2}{4\\pi^2} = ${tidy(long, 3)}$ m.`,
      ),
      number(
        `A body of ${grams} g is hung on a spring and stretches it by ${stretch} cm until it rests. Then it is made to oscillate. How long is the period, in s? Use $g$ = 9.8 m/s².`,
        hung,
        "s",
        `At rest $mg = k \\times ${stretch / 100}$ m, so $\\dfrac{m}{k} = \\dfrac{${stretch / 100}}{9.8}$ and $T = 2\\pi\\sqrt{\\dfrac{${stretch / 100}}{9.8}} = ${tidy(hung, 3)}$ s. You don't need the mass.`,
      ),
      sort(
        rand,
        "Is it the equation of a simple harmonic motion?",
        {
          Yes: [
            "$\\dfrac{d^2x}{dt^2} = -9x$",
            "$3\\dfrac{d^2q}{dt^2} + 12q = 0$",
          ],
          No: [
            "$\\dfrac{d^2x}{dt^2} = 9x$",
            "$\\dfrac{d^2x}{dt^2} = -9$",
            "$\\dfrac{d^2x}{dt^2} + 9x^2 = 0$",
          ],
        },
        "The second derivative has to be a negative number times the displacement itself. With a plus, the body runs away from the middle.",
      ),
      order(
        rand,
        "Solve the equation of the oscillator. Put the steps in order.",
        [
          "Multiply by $2\\,dx/dt$ and integrate once",
          "Find the constant from $v = 0$ at $x = A$",
          "Take the root and separate $x$ from $t$",
          "Integrate again and solve for $x$",
        ],
        "Two integrations bring two constants: first the amplitude, then the phase.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mass = rand.of([0.5, 2]);
      const w = rand.of([4, 5, 10]);
      const k = mass * w ** 2;
      const [x0, r, amp] = rand.of([
        [3, 4, 5],
        [6, 8, 10],
      ]);
      const phi = (Math.atan2(x0, r) * 180) / Math.PI;
      return {
        ask: `A block of mass $m$ is tied to a spring of stiffness $k$ on a smooth table. Set up its differential equation and solve it. Then find the period, the amplitude and the phase $\\varphi$ for $m$ = ${mass} kg and $k$ = ${k} N/m, if it starts at ${x0} cm with ${r * w} cm/s away from the middle. Use $x = A\\sin(\\omega t + \\varphi)$.`,
        guide: [
          [
            1,
            "$m\\dfrac{d^2x}{dt^2} = -kx$, so $\\dfrac{d^2x}{dt^2} + \\omega^2x = 0$ with $\\omega^2 = k/m$",
          ],
          [
            1,
            "Multiplied by $2\\,dx/dt$ and integrated: $v^2 = \\omega^2(A^2 - x^2)$, with $v = 0$ at $x = A$",
          ],
          [
            1,
            "$\\dfrac{dx}{\\sqrt{A^2 - x^2}} = \\omega\\,dt$, so $x = A\\sin(\\omega t + \\varphi)$",
          ],
          [
            1,
            `$\\omega = \\sqrt{${k}/${mass}} = ${w}$ rad/s and $T = 2\\pi/${w} = ${tidy((2 * Math.PI) / w, 3)}$ s`,
          ],
          [1, `$A = \\sqrt{${x0}^2 + (${r * w}/${w})^2} = ${amp}$ cm`],
          [
            1,
            `$\\sin\\varphi = x_0/A = ${tidy(x0 / amp, 2)}$, so $\\varphi = ${tidy(phi, 1)}^\\circ$, because the block still moves outwards`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
