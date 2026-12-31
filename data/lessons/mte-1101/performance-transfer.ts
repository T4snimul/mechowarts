import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { fraction, size, stepAnswer, tidy } from "./parts-mte1101-c";

/** A damping ratio of 0.25. All marks are worked out from the curve. */
const zeta = 0.25;
const wd = Math.sqrt(1 - zeta ** 2);
const answer = stepAnswer(zeta);
const marks = {
  rise: (Math.PI - Math.acos(zeta)) / wd,
  peak: Math.PI / wd,
  settle: 4 / zeta,
};
const axes = {
  at: [70, 50, 550, 270] as [number, number, number, number],
  x: [0, 19] as [number, number],
  y: [0, 1.5] as [number, number],
};
const place = placeIn(axes);

const plane = {
  at: [60, 40, 380, 330] as [number, number, number, number],
  x: [-5, 2.5] as [number, number],
  y: [-4, 4] as [number, number],
};
const pole = (x: number, y: number, look: Look): Draw => {
  const [px, py] = placeIn(plane)(x, y);
  return path(`M${px - 10} ${py - 10}l20 20m0 -20l-20 20`, look);
};

const lesson: Lesson = {
  id: "performance-transfer",
  course: "MTE 1101",
  title: "Overshoot, settling time, transfer function",
  topics: ["Measurement of system performance", "Transfer function"],
  asked:
    "In every final, 7 to 13 marks together: overshoot and settling time from an equation, a transfer function, its poles and stability, and the output for a step or an impulse.",
  recap: "write",
  stages: {
    marks: {
      label:
        "The step response of an underdamped system. The rise time is where it first reaches the end value. The peak time is where it is highest. The overshoot is how far the peak lies above the end value. The settling time is where it stays within 2 percent.",
      draw: [
        graph({
          ...axes,
          xName: "t",
          yName: "x",
          yMarks: [[1, "x_{ss}"]],
          curves: [
            { f: () => 1, dashed: true, tone: "soft" },
            { f: answer, part: "curve", tone: "action" },
          ],
        }),
        line(...place(marks.rise, 1), place(marks.rise, 0)[0], 320, {
          part: "rise",
          dashed: true,
        }),
        dot(...place(marks.rise, 1), { part: "rise" }),
        text(place(marks.rise, 0)[0] - 4, 350, "t_r", { part: "rise" }),
        line(
          ...place(marks.peak, answer(marks.peak)),
          place(marks.peak, 0)[0],
          320,
          { part: "peak", dashed: true },
        ),
        dot(...place(marks.peak, answer(marks.peak)), { part: "peak over" }),
        text(place(marks.peak, 0)[0] + 10, 350, "t_p", { part: "peak" }),
        size(
          place(marks.peak + 1.8, 0)[0],
          place(0, answer(marks.peak))[1],
          place(marks.peak + 1.8, 0)[0],
          place(0, 1)[1],
          { part: "over" },
        ),
        line(
          ...place(marks.peak, answer(marks.peak)),
          ...place(marks.peak + 2.2, answer(marks.peak)),
          { part: "over", dashed: true },
        ),
        text(236, 92, "overshoot", { part: "over", at: "start" }),
        line(...place(marks.settle, 1.12), place(marks.settle, 0)[0], 320, {
          part: "settle",
          dashed: true,
        }),
        text(place(marks.settle, 0)[0], 350, "t_s", { part: "settle" }),
        text(530, 90, "within 2%", { part: "settle" }),
      ],
    },
    rules: {
      head: ["Measure", "Rule", "Here"],
      rows: [
        ["Peak time", "$\\pi/\\omega_d$", "0.69 s"],
        ["Overshoot", "$e^{-\\zeta\\pi/\\sqrt{1-\\zeta^2}}$", "25.4%"],
        ["Settling, 2%", "$4/(\\zeta\\omega_n)$", "2 s"],
        ["Settling, 5%", "$3/(\\zeta\\omega_n)$", "1.5 s"],
        ["Rise time", "$\\approx \\pi/(2\\omega_d)$", "0.34 s"],
      ],
    },
    mass: {
      label:
        "A mass m on wheels is tied to a wall by a spring k and a damper c side by side. The force f pulls it to the right by the distance x.",
      draw: [
        path("M40 90V330", { part: "wall" }),
        [110, 150, 190, 230, 270, 310].map((y) =>
          line(40, y, 18, y + 18, { part: "wall" }),
        ),
        resistor(40, 140, 260, "k", { part: "spring" }),
        path(
          "M40 270H140M140 244V296H210M140 244H210M184 250V290M184 270H300",
          {
            part: "damper",
          },
        ),
        text(170, 330, "c", { part: "damper" }),
        box(300, 100, 180, 210, "m", { part: "mass" }),
        arrow(484, 205, 600, 205, { part: "force", tone: "action" }),
        text(550, 170, "f", { part: "force", tone: "action" }),
        line(390, 96, 390, 40, { part: "way", dashed: true }),
        arrow(390, 52, 480, 52, { part: "way", tone: "action" }),
        text(504, 52, "x", { part: "way", tone: "action" }),
      ],
    },
    ratio: {
      label:
        "One block. The input F of s goes in, the block holds 1 over m s squared plus c s plus k, and the output X of s comes out.",
      draw: [
        text(70, 150, "F(s)", { part: "in" }),
        arrow(20, 200, 156, 200, { part: "in" }),
        fraction(160, 200, 330, "1", "ms^2 + cs + k", {
          part: "g",
          tone: "action",
        }),
        arrow(494, 200, 660, 200, { part: "out" }),
        text(590, 150, "X(s)", { part: "out" }),
      ],
    },
    plane: {
      label:
        "The s plane. Poles left of the vertical axis are stable. A single pole on the real axis dies without swinging, a pair of complex poles swings while it dies. A pole on the right grows without end.",
      draw: [
        graph({ ...plane }),
        text(470, 205, "real", { small: true, at: "start" }),
        text(330, 26, "imag.", { small: true, at: "start" }),
        pole(-3.6, 0, { part: "real", tone: "action" }),
        text(130, 240, "dies", { part: "real", tone: "action" }),
        pole(-1.5, 2.6, { part: "pair", tone: "action" }),
        pole(-1.5, -2.6, { part: "pair", tone: "action" }),
        text(160, 68, "swings, dies", { part: "pair", tone: "action" }),
        pole(1.4, 0, { part: "right" }),
        text(396, 165, "grows", { part: "right" }),
        text(500, 90, "left: stable", {
          part: "real pair",
          tone: "action",
          at: "start",
          small: true,
        }),
        text(500, 300, "right:", { part: "right", at: "start", small: true }),
        text(500, 332, "unstable", { part: "right", at: "start", small: true }),
      ],
    },
    output: {
      steps: [
        "Step: $Y = \\dfrac1s$. Impulse: $Y = 1$",
        "$X = G\\,Y = \\dfrac{6}{s(s+1)(s+3)}$",
        "$X = \\dfrac2s - \\dfrac3{s+1} + \\dfrac1{s+3}$",
        "$x = 2 - 3e^{-t} + e^{-3t}$",
      ],
    },
    write: {
      steps: [
        "Read $\\omega_n$ and $\\zeta$, then $\\omega_d = \\omega_n\\sqrt{1-\\zeta^2}$",
        "Overshoot and $t_p = \\pi/\\omega_d$. $t_s = 4/(\\zeta\\omega_n)$ for 2%",
        "$G(s) = X(s)/Y(s)$ with all start values zero",
        "Poles: the denominator is zero. All on the left: stable",
        "$X = GY$, partial fractions, back to $t$",
      ],
    },
  },
  scenes: [
    {
      id: "marks",
      title: "How good is the answer?",
      lines: [
        {
          say: "A lift that shoots past your floor and swings back is a bad lift. So we measure how a system answers a step.",
          cue: "marks:curve",
        },
        {
          say: "The rise time says how fast it first reaches the end value. The peak time says when it is highest.",
          text: "The **rise time** says how fast it first reaches the end value. The **peak time** says when it is highest.",
          cue: "marks:rise,peak",
        },
        {
          say: "The overshoot is how far the peak goes too high, as a part of the end value.",
          text: "The **overshoot** is how far the peak goes too high, as a part of the end value.",
          cue: "marks:over",
        },
        {
          say: "The settling time says when it is calm: from then on it stays within two percent of the end value.",
          text: "The **settling time** says when it is calm: from then on it stays within 2% of the end value.",
          cue: "marks:settle",
        },
      ],
    },
    {
      id: "numbers",
      title: "From the equation",
      lines: [
        {
          say: "Take this system. Compare it with the standard form, and you get omega n and zeta.",
          text: "Take this system. Compare it with the standard form, and you get $\\omega_n$ and $\\zeta$.",
          cue: "marks:curve",
          formula: "\\ddot x + 4\\dot x + 25x = 25y",
        },
        {
          say: "Omega n is the root of twenty five. Two zeta omega n is four, so zeta is zero point four.",
          text: "$\\omega_n$ is the root of 25. $2\\zeta\\omega_n$ is 4, so $\\zeta$ is 0.4.",
          cue: "marks:curve",
          formula: "\\omega_n = 5\\text{ rad/s},\\quad \\zeta = 0.4",
        },
        {
          say: "Damping makes it swing a little slower. This is the damped frequency, and the peak comes after half a swing.",
          cue: "marks:peak",
          formula: "\\omega_d = 5\\sqrt{1 - 0.4^2} = 4.58\\text{ rad/s}",
        },
        {
          say: "The overshoot depends on zeta alone. With zero point four it is about twenty five percent.",
          text: "The overshoot depends on $\\zeta$ alone. With 0.4 it is about 25%.",
          cue: "rules:2",
          formula: "",
        },
        {
          say: "The settling time needs both. For the rise time, the course uses a quarter of a swing, which is only a short rule.",
          cue: "rules",
          formula:
            "\\text{exact: } t_r = \\dfrac{\\pi - \\cos^{-1}\\zeta}{\\omega_d} = 0.43\\text{ s}",
        },
      ],
      stop: {
        question:
          "Two peaks of a swinging answer lie 0.5 s apart. What is its damped angular frequency?",
        say: "Two peaks of a swinging answer lie half a second apart. What is its damped angular frequency?",
        choices: ["2 rad/s", "3.14 rad/s", "12.57 rad/s", "6.28 rad/s"],
        answer: 2,
        because:
          "From peak to peak is one whole swing: $\\omega_d = 2\\pi/T = 6.28/0.5 = 12.57$ rad/s. From the start to the first peak it would be half a swing.",
      },
    },
    {
      id: "transfer",
      title: "The transfer function",
      lines: [
        {
          say: "Now a mass with a spring and a damper. A force goes in, and the way of the mass comes out.",
          cue: "mass:force,way,mass",
          formula: "m\\ddot x + c\\dot x + kx = f",
        },
        {
          say: "Go to Laplace, with everything at rest at the start. Each derivative becomes a factor s.",
          text: "Go to Laplace, with everything at rest at the start. Each derivative becomes a factor $s$.",
          cue: "mass:mass,spring,damper",
          formula: "(ms^2 + cs + k)X(s) = F(s)",
        },
        {
          say: "Output over input is the transfer function. It belongs to the system, whatever force you apply.",
          text: "Output over input is the **transfer function**. It belongs to the system, whatever force you apply.",
          cue: "ratio",
          formula: "G(s) = \\dfrac{X(s)}{F(s)}",
        },
      ],
    },
    {
      id: "poles",
      title: "Poles tell the future",
      lines: [
        {
          say: "Values of s that make the bottom zero are poles. Values that make the top zero are zeros.",
          text: "Values of $s$ that make the bottom zero are **poles**. Values that make the top zero are **zeros**.",
          cue: "plane",
          formula: "",
        },
        {
          say: "Every pole gives a part of the answer with an e function. On the left side it dies away, so the system is stable.",
          cue: "plane:real",
          formula: "\\text{pole at } p \\;\\Rightarrow\\; e^{pt}",
        },
        {
          say: "A complex pair also swings: the system is underdamped. Two equal real poles mean critical damping.",
          cue: "plane:pair",
        },
        {
          say: "One pole on the right is enough. Its part grows for ever, and the system is unstable.",
          cue: "plane:right",
        },
      ],
      stop: {
        question: "Is $G(s) = \\dfrac{5}{(s - 2)(s + 7)}$ stable?",
        say: "Look at this transfer function. Is it stable?",
        choices: [
          "Yes, because seven is bigger than two",
          "No, because it has a pole at 2",
          "Yes, because both poles are real",
          "No, because it has a pole at −7",
        ],
        answer: 1,
        because:
          "The poles are 2 and $-7$. The part $e^{2t}$ grows without end, and no other pole can stop it.",
      },
    },
    {
      id: "output",
      title: "Find the output",
      lines: [
        {
          say: "To find an output, multiply. A unit step is one over s, and a unit impulse is just one.",
          text: "To find an output, multiply. A unit step is $1/s$, and a unit impulse is just 1.",
          cue: "output:1",
          formula: "G(s) = \\dfrac{6}{(s+1)(s+3)}",
        },
        {
          say: "Split the product into partial fractions, and turn every part back into a function of time.",
          cue: "output:4",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Always write down omega n, zeta and omega d first. All the measures come from these three.",
          text: "Always write down $\\omega_n$, $\\zeta$ and $\\omega_d$ first. All the measures come from these three.",
          cue: "write:2",
        },
        {
          say: "Define a transfer function with the words: Laplace, output over input, start values zero.",
          cue: "write:3",
        },
        {
          say: "For stability, list the poles, and say where each one lies.",
          cue: "write:4",
        },
        {
          say: "Check your output at time zero, and at the end: s goes to zero gives the final value of a step.",
          text: "Check your output at $t = 0$ and at the end: for a unit step, the final value is $G(0)$.",
          cue: "write:5",
          formula: "x(\\infty) = G(0) = \\dfrac{6}{1 \\times 3} = 2",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [b, w2, z] = rand.of([
      [6, 25, 0.6],
      [4, 16, 0.5],
      [6, 100, 0.3],
      [8, 100, 0.4],
    ]);
    const wn = Math.sqrt(w2);
    const over = Math.exp((-z * Math.PI) / Math.sqrt(1 - z * z)) * 100;
    const [w2b, limit, zb] = rand.of([
      [9, 16.3, 0.5],
      [16, 4.6, 0.7],
      [25, 9.5, 0.6],
      [36, 25.4, 0.4],
    ]);
    const [k, p1, p2, stepSize] = rand.of([
      [12, 2, 3, 2],
      [20, 1, 5, 3],
      [16, 2, 4, 3],
      [30, 3, 5, 2],
    ]);
    const gap = rand.of([0.2, 0.4, 0.8]);
    const twice = rand.of([4, 5, 6]);
    const same = rand.of([2, 7, 8]);
    return [
      number(
        `Find the percentage overshoot of $\\ddot x + ${b}\\,\\dot x + ${w2}x = ${w2}y$ after a step.`,
        over,
        "%",
        `$\\omega_n = ${wn}$ and $\\zeta = ${b}/(2 \\times ${wn}) = ${z}$. So the overshoot is $e^{-${z}\\pi/${tidy(Math.sqrt(1 - z * z), 3)}} = ${tidy(over / 100, 3)}$, or ${tidy(over, 1)}%.`,
        4,
      ),
      number(
        `How long does $\\ddot x + ${b}\\,\\dot x + ${w2}x = ${w2}y$ need to settle within 2%? The time is in seconds.`,
        4 / (z * wn),
        "s",
        `$t_s = 4/(\\zeta\\omega_n) = 4/(${z} \\times ${wn}) = ${tidy(4 / (z * wn))}$ s.`,
      ),
      number(
        `An overshoot of ${limit}% belongs to $\\zeta = ${zb}$. How big has $C$ to be at least in $\\ddot x + C\\dot x + ${w2b}x = f$, so that the overshoot is not more than ${limit}%?`,
        2 * zb * Math.sqrt(w2b),
        "",
        `$C = 2\\zeta\\omega_n = 2 \\times ${zb} \\times ${Math.sqrt(w2b)} = ${tidy(2 * zb * Math.sqrt(w2b))}$. More damping means less overshoot, so this is the smallest one.`,
      ),
      number(
        `The first and the second overshoot of a system are ${gap} s apart. What is its damped frequency in hertz?`,
        1 / gap,
        "Hz",
        `From peak to peak is one whole period. So $f = 1/T = 1/${gap} = ${tidy(1 / gap)}$ Hz, and $\\omega_d = 2\\pi f = ${tidy((2 * Math.PI) / gap, 1)}$ rad/s.`,
      ),
      sort(
        rand,
        "Is the system stable?",
        {
          Stable: [
            "$\\dfrac{4}{(s+1)(s+6)}$",
            "$\\dfrac{1}{s^2 + 2s + 10}$",
            "$\\dfrac{s-3}{(s+2)^2}$",
          ],
          Unstable: ["$\\dfrac{4}{(s-1)(s+6)}$", "$\\dfrac{1}{s^2 - 2s + 10}$"],
        },
        "Only the poles count. In a quadratic, a minus in front of $s$ puts both poles on the right. A zero at 3 does no harm to stability.",
      ),
      number(
        `The system $G(s) = \\dfrac{${k}}{(s+${p1})(s+${p2})}$ gets a step of size ${stepSize}. Where does its output end?`,
        (k * stepSize) / (p1 * p2),
        "",
        `Put $s = 0$ into $G$, and multiply by the step: $${stepSize} \\times \\dfrac{${k}}{${p1} \\times ${p2}} = ${tidy((k * stepSize) / (p1 * p2))}$.`,
      ),
      choice(
        rand,
        "A transfer function has the poles $-2 + j5$ and $-2 - j5$. What does its step response look like?",
        [
          "It overshoots, swings and settles",
          "It creeps up without overshoot",
          "It swings with the same size for ever",
          "It swings more and more",
        ],
        "The poles are complex, so it swings. Their real part is negative, so the swinging dies out. That is an underdamped, stable system.",
      ),
      choice(
        rand,
        `The system $G(s) = \\dfrac{${twice}s}{(s+${same})^2}$ gets a unit step. What is its output?`,
        [
          `$${twice}t\\,e^{-${same}t}$`,
          `$${twice}e^{-${same}t}$`,
          `$${twice}(1 - e^{-${same}t})$`,
          `$${twice}t\\,e^{${same}t}$`,
        ],
        `The step $1/s$ cancels the $s$ above: $X(s) = \\dfrac{${twice}}{(s+${same})^2}$. A double pole gives $t$ times the exponential. So the output rises, falls again and ends at zero.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const [b, w2, z] = rand.of([
        [6, 36, 0.5],
        [8, 100, 0.4],
        [12, 100, 0.6],
      ]);
      const wn = Math.sqrt(w2);
      const root = tidy(Math.sqrt(1 - z * z), 3);
      const wd = tidy(wn * root);
      return {
        ask: `A system is described by $\\ddot x + ${b}\\,\\dot x + ${w2}x = ${w2}y$, with the time in seconds, and $y$ is a unit step. Calculate (i) its damping ratio and damped angular frequency, (ii) the time of the first peak, (iii) the percentage overshoot, (iv) the 2% settling time. (v) Sketch the response and mark these values.`,
        guide: [
          [
            1,
            `$\\omega_n = \\sqrt{${w2}} = ${wn}$ rad/s, $\\zeta = ${b}/(2 \\times ${wn}) = ${z}$, $\\omega_d = ${wn} \\times ${root} = ${wd}$ rad/s.`,
          ],
          [
            1,
            `$t_p = \\pi/\\omega_d = 3.14/${wd} = ${tidy(Math.PI / wd, 3)}$ s.`,
          ],
          [
            1,
            `Overshoot $= e^{-\\zeta\\pi/\\sqrt{1-\\zeta^2}} = e^{-${tidy((z * Math.PI) / root, 3)}} = ${tidy(100 * Math.exp((-z * Math.PI) / root), 1)}\\%$.`,
          ],
          [
            1,
            `$t_s = 4/(\\zeta\\omega_n) = 4/${tidy(z * wn)} = ${tidy(4 / (z * wn))}$ s.`,
          ],
          [
            1,
            "The sketch starts flat at zero, overshoots 1, swings around it and settles at 1, with all four values marked.",
          ],
        ],
      };
    },
    (rand) => {
      // K = gain times step. The three numbers are the partial fractions.
      const [a, b, gain, stepSize, one, two, three] = rand.of([
        [1, 3, 2, 3, 2, 3, 1],
        [2, 4, 4, 4, 2, 4, 2],
        [1, 2, 4, 2, 4, 8, 4],
        [2, 5, 15, 2, 3, 5, 2],
        [1, 4, 6, 2, 3, 4, 1],
      ]);
      return {
        ask: `(a) Define the transfer function and its poles. (b) The arm of a robot has $G(s) = \\dfrac{${gain}}{(s+${a})(s+${b})}$. Is it stable? (c) Find its output $x(t)$ for a step of size ${stepSize}, and the final value.`,
        guide: [
          [
            1,
            "The transfer function is the Laplace transform of the output over that of the input, with zero start values. Its poles are the $s$ for which its denominator is zero.",
          ],
          [
            1,
            `The poles are $-${a}$ and $-${b}$. Both are on the left side, so it is stable.`,
          ],
          [
            1,
            `$X(s) = \\dfrac{${gain}}{(s+${a})(s+${b})} \\cdot \\dfrac{${stepSize}}{s}$.`,
          ],
          [
            2,
            `Partial fractions: $X(s) = \\dfrac{${one}}{s} - \\dfrac{${two}}{s+${a}} + \\dfrac{${three === 1 ? 1 : three}}{s+${b}}$.`,
          ],
          [
            1,
            `$x(t) = ${one} - ${two}e^{-${a === 1 ? "" : a}t} + ${three === 1 ? "" : three}e^{-${b}t}$. For long times it ends at ${one}.`,
          ],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: [
      "4abdec99-c4ad-4296-8d0a-c834f025432b",
      "e1d30b53-addc-4b9f-929c-0da4d30b096b",
      "10e5af85-2fbd-41f7-b9a8-edf2897abe2d",
      "767926da-faf0-4dc1-b7ff-85a694e826ce",
      "c6c706b0-228c-4d56-975c-efd83e3009f1",
      "54f7c1fe-d094-4025-8c20-63a54d561e5c",
    ],
  },
};
export default lesson;
