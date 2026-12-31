import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { drainedTank, outflow, tidy, turning } from "./parts-mte1101-b";

/** Flow against level, with the tangent at 4 m. */
const sheet: Graph = {
  at: [80, 50, 520, 300],
  x: [0, 10],
  y: [0, 72],
  xName: "level h",
  yName: "flow q",
  curves: [
    { f: outflow, part: "curve" },
    { f: (h) => 40 + 5 * (h - 4), part: "tangent", tone: "action" },
  ],
};
const place = placeIn(sheet);
const [x0, y0] = place(4, 40);
const [x1, y1] = place(9, 65);
const [, y2] = place(9, 60);
const [xs, ys] = place(6.6, 53);

const curve = [
  graph(sheet),
  path(`M${x0} ${y0}V350`, { part: "point", dashed: true }),
  dot(x0, y0, { part: "point" }),
  text(x0, 378, "4 m", { part: "point" }),
  text(x0 - 12, y0 - 30, "40 l/s", { part: "point", at: "end" }),
  path(`M${x0} ${y0}H${xs}V${ys}`, { part: "delta" }),
  text((x0 + xs) / 2, y0 + 26, "Δh", { part: "delta" }),
  text(xs + 14, (y0 + ys) / 2 + 6, "Δq", { part: "delta", at: "start" }),
];

const far = [
  graph({ ...sheet, xName: undefined }),
  text(300, 378, "level h"),
  dot(x0, y0, { part: "near" }),
  text(x0, y0 + 40, "good", { part: "near", at: "start" }),
  line(x1, y1, x1, y2, { part: "far", tone: "action" }),
  dot(x1, y1, { part: "far", tone: "action" }),
  dot(x1, y2, { part: "far", tone: "action" }),
  path(`M${x1} ${y2 + 10}V350`, { part: "far", dashed: true }),
  text(x1, 378, "9 m", { part: "far" }),
  text(x1 + 20, 140, "5 l/s", { part: "far", tone: "action", at: "start" }),
  text(x1 + 20, 172, "wrong", { part: "far", tone: "action", at: "start" }),
];

/** A pendulum at 30 degrees, with its weight. */
const pendulum = [
  path(
    "M150 40H330M162 40l16 -16M188 40l16 -16M214 40l16 -16M240 40l16 -16M266 40l16 -16M292 40l16 -16",
    { part: "rod" },
  ),
  line(240, 40, 365, 256, { part: "rod" }),
  dot(240, 40, { part: "rod" }),
  line(240, 40, 240, 330, { part: "angle", dashed: true }),
  turning(240, 40, 120, 270, 300, { part: "angle", tone: "action" }),
  text(276, 190, "θ", { part: "angle", tone: "action" }),
  text(330, 140, "L", { part: "rod", at: "start" }),
  path("M343 256a22 22 0 1 0 44 0a22 22 0 1 0 -44 0z", { part: "rod" }),
  arrow(365, 278, 365, 376, { part: "weight" }),
  text(383, 352, "m g", { part: "weight", at: "start" }),
  path("M240 256H343", { part: "arm", dashed: true, tone: "action" }),
  text(400, 236, "L sin θ", { part: "arm", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "linearization",
  course: "MTE 1101",
  title: "Linearization: a straight line instead of a curve",
  topics: ["Linearization of nonlinear systems"],
  asked:
    "The bank has no question about it yet, so learn it to the depth of 3 to 5 marks: say why we do it, and find the slope at a working point.",
  recap: "write",
  stages: {
    tank: {
      label:
        "A tank with an inflow, the level h, and an outflow at the bottom.",
      draw: drainedTank(180),
    },
    curve: {
      label:
        "Flow against level: a curve that gets flatter. At 4 metres and 40 litres per second, the tangent touches it. A small triangle shows delta h and delta q.",
      draw: curve,
    },
    far: {
      label:
        "The same curve and tangent. Near 4 metres they agree. At 9 metres the tangent is 5 litres per second too high.",
      draw: far,
    },
    pendulum: {
      label:
        "A pendulum of the length L at the angle theta. Its weight m g pulls down, at the distance L sine theta from the pivot.",
      draw: pendulum,
    },
    sine: {
      label:
        "Torque against angle. The sine curve and the straight line lie on each other up to about 20 degrees, and then separate.",
      draw: [
        graph({
          at: [90, 50, 510, 300],
          x: [0, 100],
          y: [0, 1.7],
          xName: "θ in °",
          yName: "torque / mgL",
          curves: [
            { f: (a) => Math.sin((a * Math.PI) / 180), to: 90, part: "sine" },
            {
              f: (a) => (a * Math.PI) / 180,
              to: 90,
              part: "line",
              tone: "action",
            },
          ],
          xMarks: [20, 40, 60],
          yMarks: [1],
        }),
        text(500, 210, "sin θ", { part: "sine", at: "start" }),
        text(430, 96, "θ", { part: "line", tone: "action", at: "end" }),
      ],
    },
    kinds: {
      head: ["Linear", "Not linear"],
      rows: [
        ["$F = kx$", "$q = K\\sqrt{h}$, outflow"],
        ["$F = cv$", "$T = mgL\\sin\\theta$, pendulum"],
        ["$V = Ri$", "$P = i^2R$, heat"],
      ],
    },
    write: {
      steps: [
        "Linear: twice the input gives twice the output",
        "Choose the working point $(x_0, y_0)$",
        "Slope there: $m = \\left.\\dfrac{dy}{dx}\\right|_{x_0}$",
        "Small changes: $\\Delta y \\approx m\\,\\Delta x$",
        "Say that it holds only near the working point",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Real things bend",
      lines: [
        {
          say: "Pull a spring with twice the force, and it stretches twice as far. That is linear, and easy to calculate with.",
          cue: "kinds:1",
        },
        {
          say: "But let water run out of a tank. Four times the level gives only twice the flow, because of a square root.",
          cue: "tank:level,out",
          formula: "q = K\\sqrt{h}",
        },
        {
          say: "Many real parts are like this. But transfer functions and the easy solutions work only for linear equations.",
          cue: "kinds",
          formula: "",
        },
        {
          say: "So we replace the curve by a straight line, at the place where the machine works. This is linearization.",
          cue: "curve:curve,tangent,point",
        },
      ],
    },
    {
      id: "tangent",
      title: "The tangent at the working point",
      lines: [
        {
          say: "Say our tank is always near four metres, and there forty litres leave each second. This is the working point.",
          cue: "curve:point,curve",
          formula: "q = 20\\sqrt{h}\\ \\text{l/s}",
        },
        {
          say: "Look at a tiny piece of the curve there. It is almost straight. So take the line that touches it: the tangent.",
          cue: "curve:tangent,point",
        },
        {
          say: "Now count only the changes from the working point. The slope turns a small change of level into a small change of flow.",
          cue: "curve:delta,tangent",
          formula: "\\Delta q \\approx m\\,\\Delta h",
        },
        {
          say: "The slope is the derivative at this point. Here it is five litres per second for each metre.",
          cue: "curve:delta,point",
          formula:
            "m = \\dfrac{dq}{dh} = \\dfrac{20}{2\\sqrt{h_0}} = \\dfrac{20}{2\\sqrt{4}} = 5",
        },
      ],
      stop: {
        question:
          "At the working point of 4 m, the slope is 5 l/s for each metre. The level rises to 4.2 m. How much water leaves now, by the tangent?",
        say: "At the working point of four metres, the slope is five litres per second for each metre. The level rises to four point two metres. How much water leaves now, by the tangent?",
        choices: ["21 l/s", "40.2 l/s", "41 l/s", "45 l/s"],
        answer: 2,
        because:
          "$\\Delta h = 0.2$ m, so $\\Delta q = 5 \\times 0.2 = 1$ l/s. Add it to the 40 l/s of the working point.",
      },
    },
    {
      id: "limits",
      title: "How far can you trust it?",
      lines: [
        {
          say: "Check it. The true flow at four point two metres is forty point nine nine. The tangent says forty one. That is very good.",
          text: "Check it. The true flow at 4.2 m is 40.99 l/s. The tangent says 41 l/s. That is very good.",
          cue: "far:near",
        },
        {
          say: "But at nine metres the true flow is sixty, and the tangent says sixty five. Far away from its point, the line is wrong.",
          cue: "far:far",
        },
        {
          say: "So a linear model belongs to one working point. When the machine works somewhere else, calculate a new slope.",
          cue: "far",
        },
      ],
    },
    {
      id: "pendulum",
      title: "The pendulum",
      lines: [
        {
          say: "A pendulum is the other classic. Its weight pulls it back, with an arm that grows with the sine of the angle.",
          cue: "pendulum",
          formula: "T = m\\,g\\,L\\,\\sin\\theta",
        },
        {
          say: "It works around zero. There the slope of the sine is one, so the sine is almost the angle itself, in radians.",
          cue: "sine:line,sine",
          formula: "T \\approx m\\,g\\,L\\,\\theta",
        },
        {
          say: "At fifteen degrees, the error is only about one percent. So small swings are easy, and large ones are not.",
          cue: "sine",
        },
        {
          say: "And when an output depends on two inputs, take one slope for each, and add both changes.",
          cue: "kinds",
          formula:
            "\\Delta y \\approx \\dfrac{\\partial y}{\\partial a}\\,\\Delta a + \\dfrac{\\partial y}{\\partial b}\\,\\Delta b",
        },
      ],
      stop: {
        question:
          "For which movement may you write $\\sin\\theta \\approx \\theta$?",
        say: "For which movement may you write theta for the sine of theta?",
        choices: [
          "For a pendulum that turns right over the top",
          "For small swings around the lowest point, in radians",
          "For small swings, with the angle in degrees",
          "For every swing, when the rod is long enough",
        ],
        answer: 1,
        because:
          "The tangent of the sine at zero has the slope 1 only in radians, and it fits only near zero.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what linear means, and why we want it.",
          cue: "write:1",
        },
        {
          say: "Draw the curve, mark the working point, and draw the tangent.",
          cue: "write:2",
        },
        {
          say: "Take the derivative, and put in the values of this point.",
          cue: "write:3",
        },
        {
          say: "Then write the model for small changes, and say where it stops to be right.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const k = rand.of([12, 18, 24, 30]);
    const h0 = rand.of([4, 9]);
    const slope = k / (2 * Math.sqrt(h0));
    const dh = rand.of([0.1, 0.2, 0.3]);
    const hard = rand.of([200, 300, 500]);
    const at = rand.of([0.1, 0.2, 0.4]);
    const mass = rand.of([0.5, 1, 2]);
    const long = rand.of([0.4, 0.6, 1]);
    const angle = rand.of([5, 8, 10]);
    const torque = mass * 9.81 * long * ((angle * Math.PI) / 180);
    const r = rand.of([5, 10, 20]);
    const i0 = rand.of([2, 3, 4]);
    return [
      number(
        `The flow through a valve is $q = ${k}\\sqrt{h}$, with $h$ in m and $q$ in l/s. How big is the slope at the working point $h_0 = ${h0}$ m, in l/s for each metre?`,
        slope,
        "l/s per m",
        `$\\dfrac{dq}{dh} = \\dfrac{${k}}{2\\sqrt{h}}$. At ${h0} m this is $\\dfrac{${k}}{2 \\times ${Math.sqrt(h0)}} = ${tidy(slope)}$.`,
      ),
      number(
        `At its working point of ${h0} m, a tank loses ${k * Math.sqrt(h0)} l/s, and the slope is ${tidy(slope)} l/s for each metre. The level rises by ${dh} m. How much does it lose now, in l/s, by the tangent?`,
        k * Math.sqrt(h0) + slope * dh,
        "l/s",
        `$${k * Math.sqrt(h0)} + ${tidy(slope)} \\times ${dh} = ${tidy(k * Math.sqrt(h0) + slope * dh)}$ l/s. The true value is ${tidy(k * Math.sqrt(h0 + dh))} l/s.`,
        0.5,
      ),
      number(
        `A rubber block follows $F = ${hard}\\,x^2$, with $x$ in cm and $F$ in N. It works around $x_0 = ${at}$ cm. How stiff is it there, in N/cm?`,
        2 * hard * at,
        "N/cm",
        `$\\dfrac{dF}{dx} = 2 \\times ${hard}\\,x$. At ${at} cm this is ${tidy(2 * hard * at)} N/cm. Dividing $F$ by $x$ would give only half of it.`,
      ),
      number(
        `A pendulum of ${mass} kg and ${long} m hangs at ${angle}° from the vertical. Use the linear model to find the torque that pulls it back, in N m. Take $g = 9.81$ m/s².`,
        torque,
        "N m",
        `$${angle}° = ${tidy((angle * Math.PI) / 180)}$ rad. So $T \\approx mgL\\theta = ${mass} \\times 9.81 \\times ${long} \\times ${tidy((angle * Math.PI) / 180)} = ${tidy(torque, 3)}$ N m.`,
      ),
      number(
        `The heat in a resistor of ${r} Ω is $P = i^2R$. By how many watts does it change for each ampere, at the working point of ${i0} A?`,
        2 * i0 * r,
        "W/A",
        `$\\dfrac{dP}{di} = 2iR = 2 \\times ${i0} \\times ${r} = ${2 * i0 * r}$ W/A.`,
      ),
      sort(
        rand,
        "Linear or not linear?",
        {
          Linear: ["$F = kx$", "$V = Ri$"],
          "Not linear": [
            "$q = K\\sqrt{h}$",
            "$T = mgL\\sin\\theta$",
            "$P = i^2R$",
          ],
        },
        "Double the input. If the output doubles too, for every value, it is linear.",
      ),
      order(
        rand,
        "Linearize a curve. Put the steps in order.",
        [
          "Choose the working point",
          "Find the slope of the curve at this point",
          "Write the change of the output as slope times change of the input",
          "Check how far from the point the line is good enough",
        ],
        "The slope is different at every point of the curve, so you need the working point first.",
      ),
      choice(
        rand,
        "A linear model of a valve was made at a level of 4 m. Now the tank works at 9 m. What should you do?",
        [
          "Calculate the slope again at 9 m",
          "Use the old slope, because the valve is the same",
          "Multiply the old slope by nine quarters",
          "Give up, because a valve can't be linearized",
        ],
        "The curve is flatter at 9 m. With $q = K\\sqrt{h}$ the new slope is only two thirds of the old one.",
      ),
    ];
  },
  written: [
    (rand) => {
      const area = rand.of([1.5, 2, 3]);
      const k = rand.of([0.02, 0.04]);
      const h0 = rand.of([1, 4]);
      const slope = k / (2 * Math.sqrt(h0));
      return {
        ask: `A tank of the area ${area} m² gets the inflow $q_1$. Water leaves through a valve with $q_2 = ${k}\\sqrt{h}$, in m³/s and m. The tank works around $h_0 = ${h0}$ m. (i) Why is this system not linear? (ii) Find the slope of $q_2$ at the working point. (iii) Write the linear model for small changes, and give its time constant.`,
        guide: [
          [
            1,
            "Twice the level doesn't give twice the flow, because of the square root",
          ],
          [
            1.5,
            `$\\dfrac{dq_2}{dh} = \\dfrac{${k}}{2\\sqrt{h_0}} = \\dfrac{${k}}{2 \\times ${Math.sqrt(h0)}} = ${tidy(slope)}$ m²/s`,
          ],
          [
            1.5,
            `Balance for the changes: $${area}\\,\\dfrac{d(\\Delta h)}{dt} + ${tidy(slope)}\\,\\Delta h = \\Delta q_1$`,
          ],
          [
            1,
            `$\\tau = \\dfrac{${area}}{${tidy(slope)}} = ${tidy(area / slope)}$ s, only for levels near ${h0} m`,
          ],
        ],
        figure: {
          label: "A tank with an inflow and an outflow at the bottom.",
          draw: drainedTank(180),
        },
      };
    },
    () => ({
      ask: "What is linearization, and why is it done? Derive the linear model of the torque that brings a pendulum of the mass m and the length L back. When may it be used?",
      guide: [
        [
          1,
          "A curve is replaced by its tangent at the working point, because linear equations can be solved easily and allow transfer functions",
        ],
        [1, "Drawing of the pendulum. $T = mg \\times L\\sin\\theta$"],
        [
          1,
          "Working point $\\theta_0 = 0$: $\\dfrac{dT}{d\\theta} = mgL\\cos 0 = mgL$, so $T \\approx mgL\\,\\theta$",
        ],
        [
          1,
          "Only for small angles in radians. At 15° the error is about 1 %, and it grows quickly after that",
        ],
      ],
      figure: {
        label: "A pendulum with its weight and the arm of the weight.",
        draw: pendulum,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
