import {
  arrow,
  graph,
  line,
  placeIn,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  deg,
  hatch,
  impedance,
  mains,
  rad,
  tidy,
} from "./parts-eee1287-b";

/**
 * The power of a load in one cycle of the voltage, as a share of V times I.
 * The current is `lag` degrees behind.
 */
function power(lag: number, mean: string, up: string, down: string): Draw {
  const p = (a: number) => Math.cos(rad(lag)) + Math.cos(rad(2 * a - lag));
  const frame = {
    at: [70, 30, 540, 340] as [number, number, number, number],
    x: [0, 400] as [number, number],
    y: [-1.2, 2.2] as [number, number],
  };
  const place = placeIn(frame);
  const average = Math.cos(rad(lag));
  const [left, high] = place(0, average);
  const right = place(375, average)[0];
  const [, zero] = place(0, 0);
  return [
    graph({
      ...frame,
      yName: "p",
      xName: "ωt",
      curves: [{ f: p, to: 375, part: "p", tone: "action" }],
    }),
    hatch(place, (a) => Math.max(0, p(a)), 0, 375, 60, { part: "plus" }),
    hatch(place, (a) => Math.min(0, p(a)), 0, 375, 60, { part: "minus" }),
    average > 0.05
      ? line(left, high, right, high, { part: "mean", dashed: true })
      : [],
    mean ? text(right + 14, high, mean, { part: "mean", at: "start" }) : [],
    up ? text(150, 118, up, { part: "plus" }) : [],
    down ? text(270, zero + 128, down, { part: "minus" }) : [],
  ];
}

/** P to the right, Q up or down, S across. Drawn to scale. */
function triangle(p: number, q: number, names: string[]): Draw {
  const scale = Math.min(330 / p, 270 / Math.abs(q));
  const [w, h] = [p * scale, q * scale];
  const [x, y] = [130, q > 0 ? 340 : 70];
  const angle = deg(Math.atan2(q, p));
  return [
    arrow(x, y, x + w, y, { part: "p" }),
    arrow(x + w, y, x + w, y - h, { part: "q" }),
    arrow(x, y, x + w, y - h, { part: "s", tone: "action" }),
    text(x + w / 2, y + (q > 0 ? 36 : -36), names[0], { part: "p" }),
    text(x + w + 20, y - h / 2, names[1], { part: "q", at: "start" }),
    text(x + w / 2 - 30, y - h / 2 + (q > 0 ? -34 : 34), names[2], {
      part: "s",
      tone: "action",
      at: "end",
    }),
    arc(x, y, 60, 0, angle, { part: "angle" }),
    text(
      x + 88 * Math.cos(rad(angle / 2)),
      y - 88 * Math.sin(rad(angle / 2)),
      "θ",
      { part: "angle" },
    ),
  ];
}

const lesson: Lesson = {
  id: "complex-power",
  course: "EEE 1287",
  title: "Power factor and complex power",
  topics: ["Power factor", "Power in complex notation"],
  asked:
    "In seven of nine finals, for 2 to 5 marks: explain real, reactive, apparent and complex power, or find them for a load. Two class tests gave 4 and 6 marks.",
  recap: "write",
  stages: {
    resistor: {
      label:
        "Power of a resistor against time. It swings between zero and twice its mean, and never goes below zero.",
      draw: power(0, "P", "", ""),
    },
    coil: {
      label:
        "Power of a pure coil against time. It is as long above zero as below. The hatched areas are equal, so the mean is zero.",
      draw: power(90, "", "takes", "gives back"),
    },
    mixed: {
      label:
        "Power of a load whose current lags by 60 degrees. It is mostly positive. For a short time it is negative. The mean P is above zero.",
      draw: power(60, "P", "", ""),
    },
    triangle: {
      label:
        "The power triangle, to scale. P of 800 watts to the right, Q of 600 var up, and S of 1000 volt amperes across. The angle theta lies between P and S.",
      draw: triangle(800, 600, ["P = 800 W", "Q = 600 var", "S = 1000 VA"]),
    },
    names: {
      head: ["Power", "Formula", "Unit"],
      rows: [
        ["Real P", "$VI\\cos\\theta$", "watt, W"],
        ["Reactive Q", "$VI\\sin\\theta$", "var"],
        ["Apparent S", "$VI$", "VA"],
        ["Complex", "$P + jQ$", "VA"],
      ],
    },
    loads: {
      head: ["Load", "Power factor", "Q"],
      rows: [
        ["R", "1", "0"],
        ["L", "0, lagging", "positive"],
        ["C", "0, leading", "negative"],
        ["R + L", "lagging", "positive"],
        ["R + C", "leading", "negative"],
      ],
    },
    circuit: {
      label:
        "A source of 200 volts RMS at 30 degrees on a load Z. The current is 5 amperes RMS at minus 6.9 degrees.",
      draw: [
        mains(190, 90, 230, "200∠30° V", { part: "source" }),
        line(190, 90, 540, 90),
        line(190, 320, 540, 320),
        impedance(540, 90, 230, "Z", { down: true, wide: 90, part: "load" }),
        arrow(300, 90, 390, 90, { part: "current", tone: "action" }),
        text(365, 54, "5∠−6.9° A", { part: "current", tone: "action" }),
      ],
    },
    write: {
      steps: [
        "RMS first: $V_{rms} = V_m/\\sqrt2$, the same for I",
        "$\\mathbf S = \\mathbf V\\mathbf I^* = P + jQ$",
        "$P = VI\\cos\\theta$, $Q = VI\\sin\\theta$, $|S| = VI$",
        "$\\cos\\theta = P/|S|$, lagging or leading",
        "From Z: $P = I^2R$, $Q = I^2X$",
      ],
    },
  },
  scenes: [
    {
      id: "moment",
      title: "Power at every moment",
      lines: [
        {
          say: "Voltage times current at one moment is the instantaneous power. It changes all the time.",
          cue: "resistor:p",
          formula: "p = v \\times i",
        },
        {
          say: "In a resistor, both change their sign together. So the power is never negative. A resistor always takes power.",
          cue: "resistor:p,plus,mean",
          formula: "p = \\dfrac{v^2}{R} \\ge 0",
        },
        {
          say: "In a coil or a capacitor, the current is a quarter cycle off. It takes energy, and then gives all of it back.",
          cue: "coil:plus,minus",
          formula: "P = 0",
        },
        {
          say: "A real load does some of both. The mean is what we pay for: the average power, or real power.",
          cue: "mixed:p,mean",
          formula: "P = V_{rms}I_{rms}\\cos\\theta",
        },
        {
          say: "Written out, the instantaneous power has two parts: this constant mean, and a wave with twice the frequency.",
          cue: "mixed:p,mean",
          formula: "p = VI\\cos\\theta + VI\\cos(2\\omega t - \\theta)",
        },
      ],
    },
    {
      id: "names",
      title: "Three kinds of power",
      lines: [
        {
          say: "Draw the real power P to the right. It does work or makes heat, and is measured in watts.",
          cue: "triangle:p",
          formula: "P = VI\\cos\\theta",
        },
        {
          say: "Upwards goes the reactive power Q. It only swings between the source and the load. Its unit is the var.",
          cue: "triangle:q",
          formula: "Q = VI\\sin\\theta",
        },
        {
          say: "The long side is the apparent power, volts times amperes. Wires and transformers have to be big enough for it.",
          cue: "triangle:s",
          formula: "|S| = VI = \\sqrt{P^2 + Q^2}",
        },
        {
          say: "Real over apparent is the power factor. It is the cosine of the angle between voltage and current.",
          cue: "triangle:p,s,angle",
          formula: "\\cos\\theta = \\dfrac{P}{|S|} = \\dfrac{800}{1000} = 0.8",
        },
      ],
      stop: {
        question: "A motor takes 3 kW and 4 kvar. What is its power factor?",
        say: "A motor takes three kilowatts of real power, and four kilovars of reactive power. What is its power factor?",
        choices: ["0.75", "0.8", "0.6", "0.43"],
        answer: 2,
        because:
          "$|S| = \\sqrt{3^2 + 4^2} = 5$ kVA, and $3/5 = 0.6$. The number 0.75 would be P over Q.",
      },
    },
    {
      id: "complex",
      title: "One number for all of it",
      lines: [
        {
          say: "Complex power puts P and Q into one number. It is the voltage phasor times the conjugate of the current phasor.",
          cue: "names:4",
          formula: "\\mathbf S = \\mathbf V\\mathbf I^* = P + jQ",
        },
        {
          say: "Conjugate means: turn the sign of the angle around. Then the two angles are subtracted, and that is just what we need.",
          cue: "triangle:s,angle",
          formula: "\\mathbf S = VI\\angle(\\theta_v - \\theta_i)",
        },
        {
          say: "Now the sign of Q tells about the load. Plus is a coil, with a lagging current. Minus is a capacitor.",
          cue: "loads",
          formula: "",
        },
      ],
      stop: {
        question:
          "A load has $\\mathbf S = 500 - j200$ VA. What does it contain?",
        say: "Look at the complex power of this load. What does it contain?",
        choices: [
          "Resistance and capacitance, so its current leads",
          "Resistance and inductance, so its current lags",
          "Only a capacitor, because of the minus",
          "A source, because Q is negative",
        ],
        answer: 0,
        because:
          "P is positive, so there is resistance. A negative Q belongs to a capacitor, whose current leads.",
      },
    },
    {
      id: "example",
      title: "With numbers",
      lines: [
        {
          say: "Here are a voltage and a current, both RMS. Multiply the sizes, and subtract the angles.",
          cue: "circuit",
          formula: "\\mathbf S = 200 \\times 5\\angle(30^\\circ + 6.9^\\circ)",
        },
        {
          say: "That is a thousand volt amperes at thirty seven degrees: eight hundred watts and six hundred var, lagging.",
          cue: "triangle",
          formula: "1000\\angle36.9^\\circ = 800 + j600\\text{ VA}",
        },
        {
          say: "Check it with the impedance: voltage over current. It has the same angle as the power.",
          cue: "circuit:source,current,load",
          formula: "Z = 40\\angle36.9^\\circ = 32 + j24\\ \\Omega",
        },
        {
          say: "The current squared times the real part gives the same eight hundred watts.",
          cue: "circuit:current,load",
          formula: "P = I^2R = 5^2 \\times 32 = 800\\text{ W}",
        },
        {
          say: "Careful: a function of time shows the peaks. Divide both by root two first, or your power is twice too big.",
          cue: "circuit:source",
          formula: "P = \\tfrac12V_mI_m\\cos\\theta",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Go to RMS values first.",
          cue: "write:1",
        },
        {
          say: "Then voltage times the conjugate of the current. The real part is P, the j part is Q.",
          cue: "write:3",
        },
        {
          say: "Give the power factor, and always add lagging or leading.",
          cue: "write:4",
        },
        {
          say: "When you know the impedance, R gives the real power, and X the reactive power.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volts = rand.of([100, 120, 230]);
    const amps = rand.of([2, 5, 10]);
    const [av, ai] = rand.of([
      [40, 10],
      [15, -45],
      [70, 25],
    ]);
    const [r, x, z] = rand.of([
      [30, 40, 50],
      [80, 60, 100],
      [24, 10, 26],
    ]);
    const many = rand.of([2, 3, 4]);
    const [p, s, q] = rand.of([
      [4, 5, 3],
      [6, 10, 8],
      [12, 13, 5],
    ]);
    const vm = rand.of([100, 170, 310]);
    const im = rand.of([4, 6, 10]);
    const lag = rand.of([30, 45, 60]);
    return [
      number(
        `A load has $V = ${volts}\\angle${av}^\\circ$ V and $I = ${amps}\\angle{${ai}^\\circ}$ A, both RMS. How big is the real power, in W?`,
        volts * amps * Math.cos(rad(av - ai)),
        "W",
        `$\\theta = ${av}^\\circ - (${ai}^\\circ) = ${av - ai}^\\circ$, and $P = ${volts} \\times ${amps} \\times \\cos${av - ai}^\\circ = ${tidy(volts * amps * Math.cos(rad(av - ai)), 1)}$ W.`,
      ),
      number(
        `A current of ${many} A (RMS) flows through $Z = ${r} + j${x}\\ \\Omega$. How big is the reactive power, in var?`,
        many ** 2 * x,
        "var",
        `$Q = I^2X = ${many}^2 \\times ${x} = ${many ** 2 * x}$ var. The real power would be $${many}^2 \\times ${r} = ${many ** 2 * r}$ W.`,
      ),
      number(
        `A load has $Z = ${r} - j${x}\\ \\Omega$. How big is its power factor?`,
        r / z,
        "",
        `$\\cos\\theta = R/|Z| = ${r}/${z} = ${tidy(r / z, 3)}$, leading, because the reactance is negative.`,
      ),
      number(
        `$v = ${vm}\\cos\\omega t$ V and $i = ${im}\\cos(\\omega t - ${lag}^\\circ)$ A. How big is the average power, in W?`,
        (vm * im * Math.cos(rad(lag))) / 2,
        "W",
        `These are peaks: $P = \\tfrac12 \\times ${vm} \\times ${im} \\times \\cos${lag}^\\circ = ${tidy((vm * im * Math.cos(rad(lag))) / 2, 1)}$ W.`,
      ),
      number(
        `A machine takes ${p} kW and ${s} kVA. How big is its reactive power, in kvar?`,
        q,
        "kvar",
        `$Q = \\sqrt{${s}^2 - ${p}^2} = ${q}$ kvar. P and Q stand at a right angle, so they can't be subtracted.`,
      ),
      sort(
        rand,
        "Real, reactive or apparent power?",
        {
          Real: ["Turns into heat or work", "Measured in W"],
          Reactive: ["Swings between source and load", "Measured in var"],
          Apparent: [
            "RMS voltage times RMS current",
            "Decides the size of a transformer",
          ],
        },
        "Real power is the mean of $p(t)$. Reactive power has a mean of zero, but its current still heats the wires.",
      ),
      choice(
        rand,
        "Why is the current conjugated in $\\mathbf S = \\mathbf V\\mathbf I^*$?",
        [
          "So that the angle of S is the angle between V and I",
          "So that the reactive power becomes zero",
          "So that the peak values turn into RMS values",
          "So that the power is always a positive number",
        ],
        "Multiplying phasors adds their angles. With the conjugate, $\\theta_v - \\theta_i$ comes out, the angle of the load.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [r, x, z] = rand.of([
        [30, 40, 50],
        [16, 12, 20],
        [60, 80, 100],
      ]);
      const amps = rand.of([2, 4, 5]);
      const phase = rand.of([10, 20, 35]);
      const theta = tidy(deg(Math.atan2(x, r)), 1);
      return {
        ask: `A load $Z = ${r} + j${x}\\ \\Omega$ is on a source of $${amps * z}\\angle${phase}^\\circ$ V (RMS). Find the current, the complex, real, reactive and apparent power, and the power factor. Draw the power triangle.`,
        guide: [
          [
            1,
            `$Z = ${z}\\angle${theta}^\\circ$ Ω, so $I = ${amps}\\angle{${tidy(phase - theta, 1)}^\\circ}$ A`,
          ],
          [
            1,
            `$\\mathbf S = \\mathbf V\\mathbf I^* = ${amps * z} \\times ${amps}\\angle${theta}^\\circ = ${amps * amps * z}\\angle${theta}^\\circ$ VA`,
          ],
          [
            1,
            `$P = ${amps * amps * r}$ W, $Q = ${amps * amps * x}$ var, $|S| = ${amps * amps * z}$ VA`,
          ],
          [
            1,
            `Power factor $${r}/${z} = ${tidy(r / z)}$, lagging, because Q is positive`,
          ],
          [
            1,
            "The triangle: P to the right, Q up, S across, and $\\theta$ between P and S",
          ],
        ],
        figure: {
          label: "The power triangle of the load, to scale.",
          draw: triangle(r, x, [
            `${amps * amps * r} W`,
            `${amps * amps * x} var`,
            `${amps * amps * z} VA`,
          ]),
        },
      };
    },
    () => ({
      ask: "Derive the instantaneous power of a load with $v = V_m\\cos\\omega t$ and $i = I_m\\cos(\\omega t - \\theta)$. Name its two parts. Then show that a resistor takes power at every moment, and that a pure coil takes none on average.",
      guide: [
        [
          2,
          "$p = vi = \\tfrac12V_mI_m\\cos\\theta + \\tfrac12V_mI_m\\cos(2\\omega t - \\theta)$, from the product of two cosines",
        ],
        [
          1,
          "A constant part, the average power, and a wave of twice the frequency whose mean is zero",
        ],
        [
          1,
          "Resistor, $\\theta = 0$: $p = \\tfrac12V_mI_m(1 + \\cos2\\omega t) \\ge 0$",
        ],
        [
          1,
          "Coil, $\\theta = 90^\\circ$: $p = \\tfrac12V_mI_m\\sin2\\omega t$. The mean is zero: what it takes, it gives back",
        ],
      ],
      figure: {
        label:
          "The power of a load whose current lags by 60 degrees, with its mean P.",
        draw: power(60, "P", "", ""),
      },
    }),
  ],
  past: {
    test: [
      "8cc2d2e6-ff5a-4380-a4f1-4a4399a718dc",
      "f9e36626-dbaa-4dc1-9dc0-ad3b760c88a6",
    ],
    final: [
      "52db0465-e80f-48ac-a861-b9d8e17fee21",
      "305e4c7e-5a7f-4c4f-a0ac-b59964387092",
      "18fe47e7-a291-4839-9b36-2cc9ba803eaf",
      "7f9ee236-b176-4673-8e3b-bb262e33b760",
      "7e84fe1c-3f52-4254-857d-21a19f917e41",
      "939f33ba-bd70-495e-a149-b0a9400d0033",
    ],
  },
};
export default lesson;
