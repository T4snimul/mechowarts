import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  source,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, stepAnswer, tidy } from "./parts-mte1101-c";

const settling = {
  at: [80, 50, 540, 290] as [number, number, number, number],
  x: [0, 16] as [number, number],
  y: [0, 1.7] as [number, number],
};
const settle = placeIn(settling);

const first = {
  at: [90, 40, 530, 310] as [number, number, number, number],
  x: [0, 5] as [number, number],
  y: [0, 1.15] as [number, number],
};
const onFirst = placeIn(first);
const rise = (t: number) => 1 - Math.exp(-t);

const lagging = {
  at: [90, 40, 520, 310] as [number, number, number, number],
  x: [0, 8] as [number, number],
  y: [0, 24] as [number, number],
};
const lag = placeIn(lagging);
const after = (t: number) => 3 * (t - 2 + 2 * Math.exp(-t / 2));

const lesson: Lesson = {
  id: "system-responses",
  course: "MTE 1101",
  title: "Step response, time constant and damping",
  topics: ["System responses", "Time constant"],
  asked:
    "In every final, 9 to 16 marks together: transient and steady state, a first order solution with its time constant, and the curves of overdamped, critical and underdamped systems.",
  recap: "write",
  stages: {
    settle: {
      label:
        "The answer to a step. The output shoots over its end value, swings less and less, and stays there. The swinging part is the transient. The constant part is the steady state.",
      draw: [
        graph({
          ...settling,
          xName: "t",
          yName: "x",
          curves: [
            { f: () => 1, part: "input", dashed: true, tone: "soft" },
            {
              f: stepAnswer(0.25, 1.6),
              to: 9.5,
              part: "transient",
              tone: "action",
            },
            { f: stepAnswer(0.25, 1.6), from: 9.5, part: "steady" },
          ],
        }),
        line(...settle(9.5, 0), ...settle(9.5, 1.55), {
          part: "transient steady",
          dashed: true,
        }),
        text(300, 100, "transient", { part: "transient", tone: "action" }),
        text(530, 110, "steady state", { part: "steady" }),
        text(240, 290, "wanted value", { part: "input", tone: "soft" }),
        arrow(240, 270, 240, 178, { part: "input", tone: "soft" }),
      ],
    },
    first: {
      label:
        "The step response of a first order system. After one time constant it has 63.2 percent of its end value, after two 86.5, after three 95 and after four 98.2 percent.",
      draw: [
        graph({
          ...first,
          xName: "t",
          yName: "x",
          xMarks: [
            [1, "τ"],
            [2, "2τ"],
            [3, "3τ"],
            [4, "4τ"],
          ],
          yMarks: [[1, "x_{ss}"]],
          curves: [
            { f: () => 1, dashed: true, tone: "soft", part: "end" },
            { f: rise, tone: "action", part: "curve" },
          ],
        }),
        line(...onFirst(0, 0), ...onFirst(1, 1), {
          part: "slope",
          dashed: true,
        }),
        (
          [
            [1, "63.2%"],
            [2, "86.5%"],
            [3, "95%"],
            [4, "98.2%"],
          ] as const
        ).map(([t, name]) => {
          const [x, y] = onFirst(t, rise(t));
          return [
            dot(x, y, { part: `t${t} marks` }),
            line(x, y, x, 350, { part: `t${t} marks`, dashed: true }),
            text(x + 14, y + 34, name, {
              part: `t${t} marks`,
              at: "start",
              small: true,
            }),
          ];
        }),
      ],
    },
    taus: {
      head: ["System", "Equation", "$\\tau$"],
      rows: [
        ["RC", "$RC\\,\\dot v + v = V$", "$RC$"],
        ["RL", "$L\\,\\dot i + Ri = V$", "$L/R$"],
        ["Damper and spring", "$c\\,\\dot x + kx = F$", "$c/k$"],
      ],
    },
    rl: {
      label:
        "A source of 12 volts, a switch, a resistor of 4 ohms and a coil of 2 henry in one loop.",
      draw: [
        source(90, 100, 230, "12 V", { down: true, part: "source" }),
        line(90, 100, 170, 100),
        path("M170 100L232 66", { part: "open", only: true }),
        path("M170 100H240", { part: "closed", only: true }),
        path("M240 100H280"),
        text(66, 156, "+", { part: "source" }),
        resistor(280, 100, 290, "4 Ω", { part: "r" }),
        path("M570 100V130", {}),
        path(
          "M570 130q30 0 30 20t-30 20q30 0 30 20t-30 20q30 0 30 20t-30 20q30 0 30 20t-30 20",
          { part: "l" },
        ),
        path("M570 290V330H90"),
        text(618, 212, "2 H", { part: "l", at: "start" }),
        arrow(400, 285, 270, 285, { part: "i", tone: "action" }),
        text(335, 250, "i", { part: "i", tone: "action" }),
      ],
    },
    ramp: {
      label:
        "A ramp of 3 volts per second goes in. After a short start, the output rises just as fast, but it is always two seconds late, which is one time constant.",
      draw: [
        graph({
          ...lagging,
          xName: "t",
          yName: "V",
          xMarks: [4, 6],
          yMarks: [12],
          curves: [
            { f: (t) => 3 * t, part: "in", dashed: true },
            { f: after, part: "out", tone: "action" },
          ],
        }),
        text(400, 90, "input", { part: "in", at: "end" }),
        text(560, 235, "output", { part: "out", tone: "action" }),
        size(...lag(3, 9), ...lag(4.83, 9), {
          part: "late",
          tone: "action",
        }),
        text(266, 212, "one τ", { part: "late", tone: "action", at: "end" }),
      ],
    },
    damping: {
      label:
        "Four answers to the same step. Without damping it swings for ever. With a damping ratio of 0.3 it overshoots and settles. With 1 it rises fastest without overshoot. With 2 it creeps up slowly.",
      draw: [
        graph({
          at: [70, 40, 420, 320],
          x: [0, 12],
          y: [0, 2.1],
          xName: "ω_nt",
          yMarks: [1],
          curves: [
            { f: () => 1, dashed: true, tone: "soft" },
            { f: stepAnswer(0), part: "none", tone: "soft" },
            { f: stepAnswer(0.3), part: "under", tone: "action" },
            { f: stepAnswer(1), part: "critical" },
            { f: stepAnswer(2), part: "over", dashed: true },
          ],
        }),
        text(506, 68, "ζ = 0", { part: "none", at: "start", tone: "soft" }),
        text(506, 130, "ζ = 0.3", {
          part: "under",
          at: "start",
          tone: "action",
        }),
        text(506, 205, "ζ = 1", { part: "critical", at: "start" }),
        text(506, 255, "ζ = 2", { part: "over", at: "start" }),
      ],
    },
    cases: {
      head: ["Name", "$\\zeta$ and roots", "Answer"],
      rows: [
        ["Undamped", "$0$, imaginary", "swings for ever"],
        ["Underdamped", "$< 1$, complex", "overshoots, dies out"],
        ["Critically damped", "$1$, equal, real", "fastest, no overshoot"],
        ["Overdamped", "$> 1$, two real", "slow, no overshoot"],
      ],
    },
    write: {
      steps: [
        "Transient dies away, steady state stays",
        "First order: $\\tau = a_1/a_0$, and $x = x_{ss}(1 - e^{-t/\\tau})$",
        "$\\tau$: 63.2%, $2\\tau$: 86.5%, $3\\tau$: 95%, $4\\tau$: 98.2%",
        "Second order: $\\omega_n = \\sqrt{a_0/a_2}$, $\\zeta = a_1/(2\\sqrt{a_2a_0})$",
        "$\\zeta < 1$ under, $= 1$ critical, $> 1$ over",
      ],
    },
  },
  scenes: [
    {
      id: "parts",
      title: "Two parts of every answer",
      lines: [
        {
          say: "Put a bag of rice on a kitchen scale. The needle jumps up, swings a little, and then stands still.",
          cue: "settle:transient,steady",
        },
        {
          say: "The bag is a step: an input that comes suddenly and stays. The movement after it is the step response.",
          text: "The bag is a step: an input that comes suddenly and stays. The movement after it is the **step response**.",
          cue: "settle:input,transient",
        },
        {
          say: "The first part changes and dies away. This is the transient response.",
          text: "The first part changes and dies away. This is the **transient response**.",
          cue: "settle:transient",
        },
        {
          say: "What is left when the transient is over is the steady state response. The whole answer is the sum of both.",
          text: "What is left when the transient is over is the **steady state response**. The whole answer is the sum of both.",
          cue: "settle:steady",
          formula: "x = x_{\\text{transient}} + x_{ss}",
        },
      ],
    },
    {
      id: "first",
      title: "First order: one time constant",
      lines: [
        {
          say: "The simplest systems have only a first derivative. They rise fast at first, and then slower and slower.",
          cue: "first:curve,end",
          formula: "a_1\\dfrac{dx}{dt} + a_0x = b_0y",
        },
        {
          say: "Divide a one by a zero, and you have a time. This is the time constant, tau.",
          text: "Divide $a_1$ by $a_0$, and you have a time. This is the **time constant** $\\tau$.",
          cue: "first:curve",
          formula: "\\tau = \\dfrac{a_1}{a_0}",
        },
        {
          say: "After one tau the output has done sixty three percent of its way.",
          text: "After one $\\tau$ the output has done 63.2% of its way.",
          cue: "first:t1,curve",
          formula: "x = x_{ss}\\left(1 - e^{-t/\\tau}\\right)",
        },
        {
          say: "After two it has eighty six and a half, after three ninety five, and after four it is nearly there.",
          text: "After two it has 86.5%, after three 95%, and after four it is nearly there.",
          cue: "first:marks,curve",
        },
        {
          say: "Circuits and machines follow the same equation. Only the letters in tau change.",
          text: "Circuits and machines follow the same equation. Only the letters in $\\tau$ change.",
          cue: "taus",
          formula: "",
        },
      ],
      stop: {
        question:
          "A system follows $6\\,\\dot x + 2x = y$. What is its time constant?",
        say: "Look at this equation. What is its time constant?",
        choices: ["6 s", "12 s", "0.33 s", "3 s"],
        answer: 3,
        because:
          "$\\tau = a_1/a_0 = 6/2 = 3$ s. The number in front of the derivative is only $\\tau$ when $x$ stands alone.",
      },
    },
    {
      id: "numbers",
      title: "With numbers",
      lines: [
        {
          say: "Close the switch. The coil holds the current back, so it starts at zero.",
          cue: "rl:source,l,open",
          formula: "2\\dfrac{di}{dt} + 4i = 12",
        },
        {
          say: "At the end the current doesn't change, so the coil is only a wire. Ohm's law gives three amperes.",
          cue: "rl:r,i,closed",
          formula: "i_{ss} = \\dfrac{12}{4} = 3\\text{ A}",
        },
        {
          say: "Tau is L over R, half a second. So after half a second we have sixty three percent of three amperes.",
          text: "$\\tau = L/R$ is half a second. So after 0.5 s we have 63.2% of 3 A.",
          cue: "rl:r,l,i,closed",
          formula: "i = 3(1 - e^{-1}) = 1.9\\text{ A}",
        },
        {
          say: "A ramp grows without end. The output learns to follow it, but it stays one time constant late.",
          text: "A ramp $kt$ grows without end. The output learns to follow it, but it stays one time constant late.",
          cue: "ramp:in,out,late",
          formula: "x = k\\left(t - \\tau + \\tau e^{-t/\\tau}\\right)",
        },
      ],
    },
    {
      id: "second",
      title: "Second order: damping",
      lines: [
        {
          say: "A mass on a spring has a second derivative too. Such a system can swing.",
          cue: "damping:none,under",
          formula: "a_2\\ddot x + a_1\\dot x + a_0x = b_0y",
        },
        {
          say: "Two numbers describe it. Omega n says how fast it would swing without damping. Zeta says how strongly it is damped.",
          text: "Two numbers describe it. $\\omega_n$ says how fast it would swing without damping. $\\zeta$ says how strongly it is damped.",
          cue: "damping",
          formula:
            "\\omega_n = \\sqrt{\\dfrac{a_0}{a_2}},\\quad \\zeta = \\dfrac{a_1}{2\\sqrt{a_2a_0}}",
        },
        {
          say: "Zeta below one is underdamped. It shoots over the end value, and swings until it rests.",
          text: "$\\zeta$ below 1 is **underdamped**. It shoots over the end value, and swings until it rests.",
          cue: "damping:under",
        },
        {
          say: "Zeta of exactly one is critical damping: as fast as possible, with no overshoot at all.",
          text: "$\\zeta$ of exactly 1 is **critical damping**: as fast as possible, with no overshoot at all.",
          cue: "damping:critical",
        },
        {
          say: "Above one it is overdamped. It creeps to its value, like a door with a closer that is too strong.",
          text: "Above 1 it is **overdamped**. It creeps to its value, like a door with a closer that is too strong.",
          cue: "damping:over",
        },
        {
          say: "The roots of the equation tell the same: complex, equal, or two different real ones.",
          cue: "cases",
          formula: "a_2s^2 + a_1s + a_0 = 0",
        },
      ],
      stop: {
        question: "What is the system $\\ddot x + 10\\,\\dot x + 16x = y$?",
        say: "Look at this equation. What kind of damping does it have?",
        choices: ["Overdamped", "Underdamped", "Critically damped", "Undamped"],
        answer: 0,
        because:
          "$\\zeta = 10/(2\\sqrt{16}) = 1.25$, which is above 1. Its roots are $-2$ and $-8$: real and different.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a definition, draw one curve, and mark the transient and the steady state on it.",
          cue: "write:1",
        },
        {
          say: "First order: bring it into the standard form, read tau and the end value, and write the solution.",
          text: "First order: bring it into the standard form, read $\\tau$ and the end value, and write the solution.",
          cue: "write:2",
        },
        {
          say: "Learn the four percentages by heart. They are asked directly.",
          cue: "write:3",
        },
        {
          say: "Second order: find zeta, name the damping, and sketch the curve with its end value as a dashed line.",
          text: "Second order: find $\\zeta$, name the damping, and sketch the curve with its end value as a dashed line.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [a1, a0] = rand.of([
      [12, 4],
      [15, 3],
      [8, 5],
      [9, 6],
    ]);
    const [volts, ohms, henry] = rand.of([
      [24, 6, 3],
      [20, 5, 2],
      [18, 3, 1.5],
    ]);
    const turns = rand.of([1, 2, 3]);
    const part = 1 - Math.exp(-turns);
    const [force, k, c] = rand.of([
      [60, 20, 80],
      [90, 30, 60],
      [100, 25, 50],
    ]);
    const [b, w2, zeta] = rand.of([
      [4, 25, 0.4],
      [12, 36, 1],
      [20, 25, 2],
      [6, 9, 1],
      [5, 100, 0.25],
    ]);
    const names = ["Underdamped", "Critically damped", "Overdamped"];
    const mine = zeta < 1 ? 0 : zeta === 1 ? 1 : 2;
    return [
      number(
        `A system follows $${a1}\\,\\dot x + ${a0}x = y$, with the time in seconds. What is its time constant?`,
        a1 / a0,
        "s",
        `$\\tau = a_1/a_0 = ${a1}/${a0} = ${tidy(a1 / a0)}$ s.`,
      ),
      number(
        `A battery of ${volts} V is connected to ${ohms} Ω in series with ${henry} H. How big is the current after ${tidy((turns * henry) / ohms)} s?`,
        (volts / ohms) * part,
        "A",
        `The end value is $${volts}/${ohms} = ${tidy(volts / ohms)}$ A, and $\\tau = ${henry}/${ohms} = ${tidy(henry / ohms)}$ s. So this is ${turns === 1 ? "one time constant" : `${turns} time constants`}, where the current has ${tidy(part * 100, 1)}% of its end value: ${tidy((volts / ohms) * part)} A.`,
      ),
      number(
        `A spring of ${k} N/m and a damper of ${c} N s/m act side by side on a bar without mass. A force of ${force} N is applied suddenly. Where does the bar come to rest?`,
        force / k,
        "m",
        `At rest the damper carries nothing, so $x = F/k = ${force}/${k} = ${tidy(force / k)}$ m. The damper only decides how long it takes: $\\tau = c/k = ${tidy(c / k)}$ s.`,
      ),
      number(
        `What is the damping ratio $\\zeta$ of $\\ddot x + ${b}\\,\\dot x + ${w2}x = ${w2}y$?`,
        zeta,
        "",
        `$\\zeta = \\dfrac{a_1}{2\\sqrt{a_2a_0}} = \\dfrac{${b}}{2 \\times ${Math.sqrt(w2)}} = ${zeta}$.`,
      ),
      choice(
        rand,
        `How does the system $\\ddot x + ${b}\\,\\dot x + ${w2}x = ${w2}y$ behave after a step?`,
        [names[mine], ...names.filter((_, i) => i !== mine), "Undamped"],
        `$\\zeta = ${zeta}$, and that is ${["below 1, so it overshoots", "exactly 1, so it is as fast as possible without overshoot", "above 1, so it creeps to its value"][mine]}.`,
      ),
      sort(
        rand,
        "Does the sentence belong to the transient or to the steady state?",
        {
          Transient: [
            "It dies away",
            "It holds the overshoot",
            "It depends on the time constant",
          ],
          "Steady state": [
            "It is left after a long time",
            "For a step it is constant",
          ],
        },
        "The transient is the way to the new value, and the steady state is what remains there.",
      ),
      order(
        rand,
        "Put the steps in order to solve a first order equation by hand.",
        [
          "Set the input to zero, and find the natural part $Ae^{st}$",
          "Bring the step back, and find the forced part with a constant",
          "Add both parts",
          "Put in the value at $t = 0$, and find $A$",
        ],
        "$A$ comes last, because the start value belongs to the whole answer, and not to the natural part alone.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [kilo, micro, tau] = rand.of([
        [100, 10, 1],
        [200, 10, 2],
        [250, 20, 5],
      ]);
      const slope = rand.of([2, 5, 6]);
      const fade = tau === 1 ? "-t" : `-t/${tau}`;
      return {
        ask: `A resistor of ${kilo} kΩ and a capacitor of ${micro} µF are in series. A ramp voltage of $${slope}t$ V is applied to both together from $t = 0$, and the output $V_o$ is the voltage of the capacitor. (a) Derive the differential equation. (b) Find $V_o(t)$ if $V_o = 0$ at $t = 0$. (c) Calculate $V_o$ after ${tau} s, and name its transient and its steady state part.`,
        guide: [
          [
            1,
            "KVL: $V = iR + V_o$ and $i = C\\,\\dot V_o$, so $RC\\,\\dot V_o + V_o = V$.",
          ],
          [
            1,
            `$\\tau = RC = ${kilo} \\times 10^3 \\times ${micro} \\times 10^{-6} = ${tau}$ s, so $${tau === 1 ? "" : tau}\\dot V_o + V_o = ${slope}t$.`,
          ],
          [1, `Natural part: $Ae^{${fade}}$.`],
          [
            1,
            `Forced part: try $Bt + D$. This gives $B = ${slope}$ and $D = -B\\tau = ${-slope * tau}$.`,
          ],
          [
            1,
            `$V_o(0) = 0$ gives $A = ${slope * tau}$. So $V_o = ${slope * tau}e^{${fade}} + ${slope}t - ${slope * tau}$.`,
          ],
          [
            1,
            `After ${tau} s: $V_o = ${slope * tau}e^{-1} = ${tidy(slope * tau * Math.exp(-1))}$ V. The part with $e$ is the transient, and $${slope}t - ${slope * tau}$ is the steady state.`,
          ],
        ],
      };
    },
    (rand) => {
      const [b, w2, zeta, roots] = rand.of([
        [6, 25, 0.6, "-3 \\pm j4"],
        [8, 16, 1, "-4 \\text{ twice}"],
        [10, 9, 1.67, "-1 \\text{ and } -9"],
      ] as const);
      const kind =
        zeta < 1
          ? "underdamped"
          : zeta === 1
            ? "critically damped"
            : "overdamped";
      return {
        ask: `(a) Define transient and steady state response. (b) A system is given by $\\ddot x + ${b}\\,\\dot x + ${w2}x = ${w2}y$. Find its undamped angular frequency, its damping ratio and the roots of its characteristic equation, and name its damping. (c) Sketch its answer to a unit step together with those of the two other kinds.`,
        guide: [
          [
            1,
            "Transient: the part that dies away after a change of the input. Steady state: the part that remains.",
          ],
          [
            1,
            `$\\omega_n = \\sqrt{${w2}} = ${Math.sqrt(w2)}$ rad/s and $\\zeta = ${b}/(2 \\times ${Math.sqrt(w2)}) = ${zeta}$.`,
          ],
          [
            1,
            `Roots of $s^2 + ${b}s + ${w2} = 0$: $${roots}$. The system is ${kind}.`,
          ],
          [
            2,
            "Sketch: the underdamped curve overshoots and swings around 1, the critical one reaches 1 fastest without overshoot, and the overdamped one creeps. All three end at 1.",
          ],
        ],
        figure: {
          label:
            "The unit step response of an underdamped, a critically damped and an overdamped system.",
          draw: [
            graph({
              at: [70, 40, 420, 320],
              x: [0, 12],
              y: [0, 1.6],
              xName: "ω_nt",
              yMarks: [1],
              curves: [
                { f: () => 1, dashed: true, tone: "soft" },
                { f: stepAnswer(0.4), tone: "action" },
                { f: stepAnswer(1) },
                { f: stepAnswer(1.8), dashed: true },
              ],
            }),
            text(506, 110, "under", { at: "start", tone: "action" }),
            text(506, 170, "critical", { at: "start" }),
            text(506, 215, "over", { at: "start" }),
          ],
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "43e07e16-7758-47a6-8b6c-94e89d5372db",
      "72bc80bd-1405-4e04-83f3-4072b7f9d809",
      "cda0579e-fb04-49e8-b5af-6e95d5e36b2f",
      "f1b96125-ca71-4d05-9a3f-d8ea2476391c",
      "8341f462-39c0-4ad8-8e14-5f6795d2f809",
      "b402735a-6c9c-4fb2-8f33-34982127f328",
    ],
  },
};
export default lesson;
