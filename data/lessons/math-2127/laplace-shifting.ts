import { dot, graph, placeIn, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { axes, pieces, tidy, type Frame } from "./parts-fourier";
import { times } from "./parts-laplace";

const inTime: Frame = { at: [30, 90, 250, 230], x: [0, 5], y: [0, 2.4] };
const inS: Frame = { at: [360, 90, 270, 230], x: [-1.4, 3.6], y: [0, 5] };

const wide: Frame = { at: [60, 60, 560, 270], x: [0, 7], y: [0, 2.6] };
const hump = (t: number) => 2.3 * t * Math.exp(-0.75 * t);
const steps: Frame = { at: [60, 90, 560, 230], x: [0, 7], y: [0, 1.6] };
const ramps: Frame = { at: [60, 50, 560, 280], x: [0, 6], y: [0, 6] };
const bend: Frame = { at: [60, 70, 560, 260], x: [0, 6], y: [-4, 6.4] };

const lesson: Lesson = {
  id: "laplace-shifting",
  course: "Math 2127",
  title: "Two shifts and the unit step",
  topics: ["First & Second Shifting properties", "Unit step functions"],
  asked:
    "Two finals and one class test ask for transforms with a power of e in front, as a part of a question. Most inverses and differential equations need this first shift too. The unit step came once, in a differential equation.",
  recap: "write",
  stages: {
    first: {
      label:
        "Left, the function t, and t times e to the minus t, which rises and dies out. Right, their transforms. The second one is the first one, moved to the left by one.",
      draw: [
        graph({
          ...inTime,
          xName: "t",
          curves: [
            { f: (t) => t, part: "f", to: 2.3 },
            {
              f: (t) => t * Math.exp(-t),
              part: "tamed",
              tone: "action",
            },
          ],
        }),
        graph({
          ...inS,
          xName: "s",
          curves: [
            { f: (s) => 1 / (s * s), from: 0.44, part: "f" },
            {
              f: (s) => 1 / (s + 1) ** 2,
              from: -0.56,
              part: "tamed",
              tone: "action",
            },
          ],
        }),
        text(98, 105, "t", { part: "f" }),
        text(200, 240, "t e^{−t}", { part: "tamed", tone: "action" }),
        text(520, 150, "f(s)", { part: "f", at: "start" }),
        text(440, 372, "f(s + 1)", { part: "tamed", tone: "action" }),
      ],
    },
    firstProof: {
      steps: [
        "${L\\{e^{at}F(t)\\} = \\displaystyle\\int_0^\\infty e^{-st}e^{at}F(t)\\,dt}$",
        "${= \\displaystyle\\int_0^\\infty e^{-(s-a)t}F(t)\\,dt}$",
        "This is the definition, with ${s - a}$ in place of $s$",
        "${= f(s-a)}$",
      ],
    },
    shifted: {
      head: ["$F(t)$", "Known", "Shifted"],
      rows: [
        ["$e^{4t}\\,t^3$", "$\\dfrac{6}{s^4}$", "$\\dfrac{6}{(s-4)^4}$"],
        [
          "$e^{-2t}\\cos 5t$",
          "$\\dfrac{s}{s^2+25}$",
          "$\\dfrac{s+2}{(s+2)^2+25}$",
        ],
        ["$e^{3t}\\sinh 2t$", "$\\dfrac{2}{s^2-4}$", "$\\dfrac{2}{(s-3)^2-4}$"],
      ],
    },
    square: {
      steps: [
        "Below: ${s^2 + 4s + 13 = (s+2)^2 + 3^2}$",
        "On top: ${3s + 12 = 3(s+2) + 2\\cdot 3}$",
        "${\\dfrac{3(s+2)}{(s+2)^2+3^2} + \\dfrac{2\\cdot 3}{(s+2)^2+3^2}}$",
        "$F(t) = e^{-2t}(3\\cos 3t + 2\\sin 3t)$",
      ],
    },
    step: {
      label: "The unit step. It is zero until the time a, and one after that.",
      draw: [
        axes({ ...steps, xName: "t", xMarks: [[2, "a"]], yMarks: [1] }),
        pieces(
          steps,
          [
            [0, 0],
            [2, 0],
          ],
          { part: "off", tone: "action" },
        ),
        pieces(
          steps,
          [
            [2, 1],
            [6.8, 1],
          ],
          { part: "on", tone: "action" },
        ),
        pieces(
          steps,
          [
            [2, 0.06],
            [2, 1],
          ],
          { part: "on", tone: "soft", dashed: true },
        ),
        text(140, 280, "off", { part: "off", tone: "action" }),
        text(420, 135, "on: u(t − a) = 1", { part: "on", tone: "action" }),
      ],
    },
    second: {
      label:
        "A function that starts at zero, dashed, and the same shape that starts later, at the time a. Before a it is zero.",
      draw: [
        axes({ ...wide, xName: "t", xMarks: [[2.5, "a"]] }),
        graph({
          ...wide,
          curves: [
            { f: hump, part: "old", dashed: true },
            {
              f: (t) => (t < 2.5 ? 0 : hump(t - 2.5)),
              part: "new",
              tone: "action",
            },
          ],
        }).slice(-1),
        text(170, 120, "F(t)", { part: "old" }),
        text(410, 100, "F(t − a) u(t − a)", {
          part: "new",
          tone: "action",
          at: "start",
        }),
      ],
    },
    secondProof: {
      steps: [
        "Before $a$ it is zero: ${\\displaystyle\\int_a^\\infty e^{-st}F(t-a)\\,dt}$",
        "Put $v = t - a$. Then ${dt = dv}$, and $t = a$ gives $v = 0$",
        "${= \\displaystyle\\int_0^\\infty e^{-s(v+a)}F(v)\\,dv}$",
        "${= e^{-as}\\displaystyle\\int_0^\\infty e^{-sv}F(v)\\,dv}$, so ${e^{-as}f(s)}$",
      ],
    },
    trap: {
      label:
        "Two lines that are switched on at t = 2. The line t jumps up to two at once. The line t minus two starts from zero.",
      draw: [
        axes({ ...ramps, xName: "t", xMarks: [2], yMarks: [2] }),
        pieces(
          ramps,
          [
            [0, 0],
            [2, 2],
          ],
          { part: "jump", tone: "soft", dashed: true },
        ),
        pieces(
          ramps,
          [
            [2, 0.1],
            [2, 2],
            [5.6, 5.6],
          ],
          { part: "jump" },
        ),
        pieces(
          ramps,
          [
            [0, 0],
            [2, 0],
            [5.8, 3.8],
          ],
          { part: "clean", tone: "action" },
        ),
        dot(...placeIn(ramps)(2, 2), { part: "jump" }),
        text(400, 80, "t u(t − 2)", { part: "jump", at: "end" }),
        text(500, 298, "(t − 2) u(t − 2)", { part: "clean", tone: "action" }),
      ],
    },
    bend: {
      label:
        "A line that rises until t = 2, and then stays level. It is the line t, plus a second line that starts at two and falls.",
      draw: [
        axes({ ...bend, xName: "t", yMarks: [2] }),
        pieces(
          bend,
          [
            [2, 2],
            [5.9, 5.9],
          ],
          { part: "old", dashed: true },
        ),
        pieces(
          bend,
          [
            [2, 0],
            [5.9, -3.9],
          ],
          { part: "change", dashed: true },
        ),
        pieces(
          bend,
          [
            [0, 0],
            [2, 2],
            [5.9, 2],
          ],
          { part: "all", tone: "action" },
        ),
        text(400, 80, "t", { part: "old" }),
        text(330, 305, "−(t − 2) u(t − 2)", { part: "change", at: "end" }),
        text(570, 150, "F(t)", { part: "all", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "$e^{at}F(t) \\to f(s-a)$: put $s-a$ for **every** $s$",
        "Back: complete the square, then build $s-a$ on top",
        "$F(t-a)\\,u(t-a) \\to e^{-as}f(s)$",
        "Pieces: $F_1 + (F_2 - F_1)\\,u(t-a)$",
        "Write what stands at $u(t-a)$ with ${t-a}$",
      ],
    },
  },
  scenes: [
    {
      id: "first",
      title: "The first shift",
      lines: [
        {
          say: "You know the transform of t. Now multiply t by a power of e, so that it dies out.",
          text: "You know the transform of $t$. Now multiply $t$ by a power of $e$, so that it dies out.",
          cue: "first:f",
        },
        {
          say: "You don't have to integrate again. The whole transform just moves along the s axis.",
          text: "You don't have to integrate again. The whole transform just moves along the $s$ axis.",
          cue: "first:f,tamed",
          formula: "L\\{e^{at}F(t)\\} = f(s-a)",
        },
        {
          say: "The proof takes one step. Join the two powers of e, and s minus a stands where s was.",
          text: "The proof takes one step. Join the two powers of $e$, and $s - a$ stands where $s$ was.",
          cue: "firstProof",
        },
        {
          say: "So find the plain transform first. Then replace every s, on top as well. Many forget the one on top.",
          text: "So find the plain transform first. Then replace every $s$, on top as well. Many forget the one on top.",
          cue: "shifted",
          formula: "",
        },
      ],
    },
    {
      id: "back",
      title: "The way back",
      lines: [
        {
          say: "On the way back, this bottom has no real roots. That is a hint for a shift.",
          cue: "square:0",
          formula: "\\dfrac{3s + 12}{s^2 + 4s + 13}",
        },
        {
          say: "Complete the square below. Then build the same bracket on top.",
          cue: "square:2",
        },
        {
          say: "The first part is a cosine, and the second one a sine. The shift gives the power of e in front.",
          text: "The first part is a cosine, and the second one a sine. The shift gives the power of $e$ in front.",
          cue: "square:4",
        },
      ],
      stop: {
        question: "What is $L\\{e^{-3t}\\cos 2t\\}$?",
        say: "What is the transform of e to the minus three t, times the cosine of two t?",
        choices: [
          "$\\dfrac{s}{(s+3)^2+4}$",
          "$\\dfrac{s+3}{(s+3)^2+4}$",
          "$\\dfrac{s-3}{(s-3)^2+4}$",
          "$\\dfrac{1}{s+3}\\cdot\\dfrac{s}{s^2+4}$",
        ],
        answer: 1,
        because:
          "Here $a = -3$, so $s - a = s + 3$. It replaces the $s$ on top too. The transform of a product is never the product of the transforms.",
      },
    },
    {
      id: "step",
      title: "A switch",
      lines: [
        {
          say: "Many forces and voltages start later. For that we need a switch: the unit step function.",
          text: "Many forces and voltages start later. For that we need a switch: the **unit step function**.",
          cue: "step",
        },
        {
          say: "It is zero before the time a, and one after it.",
          text: "It is 0 before the time $a$, and 1 after it.",
          cue: "step:off,on",
          formula: "L\\{u(t-a)\\} = \\dfrac{e^{-as}}{s}",
        },
        {
          say: "Now move a whole function to the right, and switch it on where it starts.",
          cue: "second:old,new",
          formula: "",
        },
        {
          say: "Its transform only gets a factor. A delay of a gives e to the minus a s.",
          text: "Its transform only gets a factor. A delay of $a$ gives $e^{-as}$.",
          cue: "second:new",
          formula: "F(t-a)\\,u(t-a) \\;\\to\\; e^{-as}f(s)",
        },
      ],
    },
    {
      id: "second",
      title: "The second shift",
      lines: [
        {
          say: "To prove it, start the integral at a, because before that there is nothing.",
          text: "To prove it, start the integral at $a$, because before that there is nothing.",
          cue: "secondProof:1",
        },
        {
          say: "Give the bracket a new name, v. The factor comes out, and the rest is the old transform.",
          text: "Give the bracket a new name, $v$. The factor comes out, and the rest is the old transform.",
          cue: "secondProof:4",
        },
        {
          say: "Now a trap. This line is switched on at two, but it is not shifted. It jumps.",
          cue: "trap:jump",
          formula: "t\\,u(t-2)",
        },
        {
          say: "The rule only fits a function of t minus two. So write t as t minus two, plus two.",
          text: "The rule only fits a function of $t - 2$. So write $t = (t - 2) + 2$.",
          cue: "trap:jump,clean",
          formula: "e^{-2s}\\left(\\dfrac{1}{s^2} + \\dfrac2s\\right)",
        },
      ],
      stop: {
        question: "What is $L^{-1}\\left\\{\\dfrac{e^{-3s}}{s^2}\\right\\}$?",
        say: "Which function has this transform: e to the minus three s, over s squared?",
        choices: [
          "$t\\,u(t-3)$",
          "$(t-3)\\,u(t-3)$",
          "$t\\,e^{-3t}$",
          "$t - 3$ for all $t$",
        ],
        answer: 1,
        because:
          "$1/s^2$ belongs to $t$. The factor $e^{-3s}$ moves it to $t = 3$, so every $t$ becomes $t - 3$. $t\\,e^{-3t}$ would be $1/(s+3)^2$.",
      },
    },
    {
      id: "pieces",
      title: "Functions in pieces",
      lines: [
        {
          say: "Exams give functions in pieces. This one rises until two, and then stays level.",
          cue: "bend:all",
          formula: "",
        },
        {
          say: "Start with the first piece. Then add the change, and switch it on where it happens.",
          cue: "bend:old,change",
          formula: "F(t) = t - (t-2)\\,u(t-2)",
        },
        {
          say: "Now each term is in the table.",
          cue: "bend:old,change,all",
          formula: "f(s) = \\dfrac{1}{s^2} - \\dfrac{e^{-2s}}{s^2}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "A power of e in time moves s. Replace every s.",
          text: "A power of $e$ in time moves $s$. Replace every $s$.",
          cue: "write:1",
        },
        {
          say: "On the way back, complete the square first.",
          cue: "write:2",
        },
        {
          say: "A delay in time gives a power of e in s.",
          text: "A delay in time gives a power of $e$ in $s$.",
          cue: "write:3",
        },
        {
          say: "For pieces, add the changes with unit steps, and write each one with the shifted time.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [c, a, at] = rand.of([
      [18, 2, 1],
      [48, 3, 1],
      [100, 1, 4],
    ]);
    const k = rand.of([2, 4, 5]);
    const w = rand.of([3, 6]);
    const level = rand.of([1, 2, 3]);
    const late = rand.of([2, 4, 5]);
    const p = rand.of([1, 3, 4]);
    const q = rand.of([2, 5]);
    const flat = 1 - Math.exp(-level);
    return [
      number(
        `$f(s) = L\\{${c}t\\,e^{-${times(a)}t}\\}$. How big is $f(${at})$?`,
        c / (at + a) ** 2,
        "",
        `$L\\{${c}t\\} = ${c}/s^2$. The factor $e^{-${times(a)}t}$ puts $s + ${a}$ for $s$: $\\dfrac{${c}}{(${at} + ${a})^2} = ${c / (at + a) ** 2}$.`,
      ),
      choice(
        rand,
        `What is $L\\{e^{${k}t}\\cos ${w}t\\}$?`,
        [
          `$\\dfrac{s - ${k}}{(s - ${k})^2 + ${w * w}}$`,
          `$\\dfrac{s}{(s - ${k})^2 + ${w * w}}$`,
          `$\\dfrac{s + ${k}}{(s + ${k})^2 + ${w * w}}$`,
          `$\\dfrac{e^{-${k}s}\\,s}{s^2 + ${w * w}}$`,
        ],
        `Put $s - ${k}$ for every $s$ in $\\dfrac{s}{s^2 + ${w * w}}$, on top as well. A factor $e^{-${k}s}$ would mean a delay in time.`,
      ),
      choice(
        rand,
        `What is $L^{-1}\\left\\{\\dfrac{s + ${p + q}}{s^2 + ${2 * p}s + ${p * p + q * q}}\\right\\}$?`,
        [
          `$e^{-${times(p)}t}(\\cos ${q}t + \\sin ${q}t)$`,
          `$e^{-${times(p)}t}(\\cos ${q}t + ${q}\\sin ${q}t)$`,
          `$e^{${times(p)}t}(\\cos ${q}t + \\sin ${q}t)$`,
          `$e^{-${times(p)}t}(\\cos ${q}t + ${p + q}\\sin ${q}t)$`,
        ],
        `Below: $(s + ${p})^2 + ${q}^2$. On top: $(s + ${p}) + ${q}$. So one cosine and one sine, with $e^{-${times(p)}t}$ in front.`,
      ),
      number(
        `$F(t) = t$ until $t = ${level}$. Then it stays at ${level}. How big is its transform at $s = 1$?`,
        flat,
        "",
        `$F = t - (t - ${level})\\,u(t - ${level})$, so $f(s) = \\dfrac{1 - e^{-${times(level)}s}}{s^2}$. At $s = 1$: $1 - e^{-${level}} = ${tidy(flat, 3)}$.`,
      ),
      choice(
        rand,
        `What is $L\\{t\\,u(t - ${late})\\}$?`,
        [
          `$e^{-${late}s}\\left(\\dfrac{1}{s^2} + \\dfrac{${late}}{s}\\right)$`,
          `$\\dfrac{e^{-${late}s}}{s^2}$`,
          `$e^{-${late}s}\\left(\\dfrac{1}{s^2} - \\dfrac{${late}}{s}\\right)$`,
          `$\\dfrac{1}{(s + ${late})^2}$`,
        ],
        `Write $t = (t - ${late}) + ${late}$ first. Then both parts are functions of $t - ${late}$. $e^{-${late}s}/s^2$ alone belongs to $(t - ${late})\\,u(t - ${late})$.`,
      ),
      sort(
        rand,
        "Which shift do you need for the transform?",
        {
          "First: $s$ moves": ["$e^{3t}\\sin t$", "$t^2e^{-t}$"],
          "Second: a factor $e^{-as}$": [
            "$(t-1)^2\\,u(t-1)$",
            "$\\sin(t-4)\\,u(t-4)$",
          ],
          "No shift": ["$4t^2 + \\sin t$"],
        },
        "A power of $e$ in time moves $s$. A start that comes later gives a power of $e$ in $s$.",
      ),
      order(
        rand,
        `Prove $L\\{F(t - ${late})\\,u(t - ${late})\\} = e^{-${late}s}f(s)$. What comes first?`,
        [
          `Write $\\int_0^\\infty e^{-st}F(t - ${late})\\,u(t - ${late})\\,dt$`,
          `Start the integral at $t = ${late}$`,
          `Put $v = t - ${late}$, so $t = v + ${late}$`,
          `Take $e^{-${late}s}$ out of the integral`,
          "The rest is $f(s)$",
        ],
        `$e^{-s(v + ${late})} = e^{-${late}s}e^{-sv}$. The first factor has no $v$, so it may stand in front.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([2, 3, 4]);
      return {
        ask: `$L\\{F(t)\\} = f(s)$, and $G(t) = F(t - a)$ for $t > a$, but $G(t) = 0$ for $t < a$. Prove that $L\\{G(t)\\} = e^{-as}f(s)$. Then find the transform of the function that is 0 until $t = ${a}$ and $(t - ${a})^2$ after that.`,
        guide: [
          [
            1,
            "$L\\{G\\} = \\displaystyle\\int_0^a e^{-st}\\cdot 0\\,dt + \\displaystyle\\int_a^\\infty e^{-st}F(t - a)\\,dt$",
          ],
          [1, "$v = t - a$, $dt = dv$, and the limits become 0 and $\\infty$"],
          [
            1,
            "$= e^{-as}\\displaystyle\\int_0^\\infty e^{-sv}F(v)\\,dv = e^{-as}f(s)$",
          ],
          [
            1,
            `Here $F(t) = t^2$, so $f(s) = 2/s^3$, and the answer is $\\dfrac{2e^{-${a}s}}{s^3}$`,
          ],
        ],
      };
    },
    (rand) => {
      const [p, q] = rand.of([
        [1, 3],
        [2, 5],
        [3, 2],
      ]);
      const n = rand.of([2, 4]);
      return {
        ask: `Find (i) $L\\{e^{-${times(p)}t}(\\sin ${q}t + t^2)\\}$, and (ii) $L^{-1}\\left\\{\\dfrac{${n}s}{s^2 + ${2 * p}s + ${p * p + q * q}}\\right\\}$.`,
        guide: [
          [
            2,
            `(i) First shift with $a = -${p}$: $\\dfrac{${q}}{(s + ${p})^2 + ${q * q}} + \\dfrac{2}{(s + ${p})^3}$`,
          ],
          [1, `(ii) Below: $(s + ${p})^2 + ${q}^2$`],
          [1, `On top: $${n}s = ${n}(s + ${p}) - ${n * p}$`],
          [
            1,
            `$e^{-${times(p)}t}\\left(${n}\\cos ${q}t - \\dfrac{${n * p}}{${q}}\\sin ${q}t\\right)$${n * p === q * Math.round((n * p) / q) ? `, and $\\frac{${n * p}}{${q}} = ${(n * p) / q}$` : ""}`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["fb6b5893-6c34-40b0-bc76-40a29d877056"],
    final: [
      "8cb50611-ff8f-4445-b996-fa27568fe0bb",
      "b9e44a8a-bc2d-475a-be45-a963f612e722",
      "0268947c-7417-4eb7-a1e0-a6650bc2aea0",
      "73c0bd55-4000-435b-be0d-aad4321eccfa",
    ],
  },
};
export default lesson;
