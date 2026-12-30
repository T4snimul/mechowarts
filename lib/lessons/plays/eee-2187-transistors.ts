import {
  collector,
  drain,
  inverted,
  jfetCut,
  settled,
} from "@/data/lessons/eee-2187/parts-transistors";
import {
  arrow,
  box,
  dot,
  graph,
  ground,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

/** With a real minus sign, as on paper. */
const signed = (value: number, digits = 1) =>
  (Math.abs(value) < 0.5 / 10 ** digits ? 0 : value)
    .toFixed(digits)
    .replace("-", "−");
/** The smallest sheet that holds a value, with some room. */
const sheetFor = (value: number, sizes: number[]) =>
  sizes.find((size) => value <= 0.9 * size) ?? sizes.at(-1)!;

/** Fixed bias on 10 V with a silicon transistor. RB and RC in kΩ. */
const biased = (rb: number, rc: number, beta: number) => {
  const wanted = (beta * (10 - 0.7)) / rb;
  // Where the curve of the transistor meets the load line.
  let [low, high] = [0, 10];
  for (let i = 0; i < 50; i++) {
    const volts = (low + high) / 2;
    if (collector(wanted)(volts) < (10 - volts) / rc) low = volts;
    else high = volts;
  }
  return { wanted, volts: low, current: (10 - low) / rc };
};

/** A lamp of 600 Ω on 12 V, with a transistor as its switch. RB in kΩ. */
const switched = (input: number, rb: number, beta: number) => {
  const base = Math.max(0, input - 0.7) / rb;
  const current = Math.min(beta * base, (12 - 0.2) / 0.6);
  const volts = 12 - current * 0.6;
  return { base, current, volts, heat: volts * current };
};

/** Common emitter on 12 V, with the emitter on ground for the signal. */
const amplified = (current: number, rc: number, milli: number) => {
  // Below 0.2 V only on paper: then the bias alone saturates the transistor.
  const quiet = 12 - current * rc;
  const gain = (current * rc * 1000) / 26;
  const peak = (gain * milli) / 1000;
  return {
    quiet,
    gain,
    peak,
    stuck: quiet < 0.2,
    above: quiet + peak > 12,
    below: quiet - peak < 0.2,
  };
};

/** The JFET of the lessons: 9 mA and −6 V. */
const conducting = (gate: number, volts: number) => {
  const current = drain(gate, 9, -6)(volts);
  const flat = volts >= gate + 6;
  return { current, flat, closed: gate <= -6 };
};

/** Holes are slower, so the p channel is 2.5 times weaker at the same width. */
const gate = (input: number, width: number) =>
  inverted(input, 0.5, 0.2 * width);
/** The largest current from the supply to ground, for one width. */
const pulse = (width: number) =>
  Math.max(
    ...Array.from({ length: 101 }, (_, i) => gate(i / 20, width).current),
  );

/** Two JFETs in the same circuit. The gate can't get above the source. */
const samples = [
  { most: 9, pinch: -6 },
  { most: 5, pinch: -4 },
];
const settling = (volts: number, rs: number) =>
  samples.map(({ most, pinch }) =>
    volts - rs * most >= 0
      ? most
      : rs === 0
        ? most * (1 - volts / pinch) ** 2
        : settled(volts, rs, most, pinch).low,
  );

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "bjt-biasing": {
    knobs: [
      {
        id: "rb",
        name: "Base resistor",
        unit: "kΩ",
        from: 100,
        to: 2000,
        step: 5,
        start: 465,
      },
      {
        id: "rc",
        name: "Collector resistor",
        unit: "kΩ",
        from: 0.5,
        to: 6,
        step: 0.1,
        start: 2.5,
      },
      {
        id: "beta",
        name: "Beta of the transistor",
        from: 50,
        to: 300,
        step: 10,
        start: 200,
      },
    ],
    goals: [
      {
        ask: "Fixed bias on 10 V. This transistor has a $\\beta$ of 200, and is saturated. Bring $V_{CE}$ to 5 V.",
        hint: "The current is too big. A larger $R_B$ gives a smaller $I_B$.",
        done: ({ rb, rc, beta }) =>
          Math.abs(beta - 200) < 5 &&
          Math.abs(biased(rb, rc, beta).volts - 5) <= 0.25,
      },
      {
        ask: "Q shall stay in the middle, but with only 1 mA.",
        hint: "Half of the supply is over $R_C$. So which $R_C$ has 5 V at 1 mA? Then $I_B = I_C/\\beta$ gives $R_B$.",
        done: ({ rb, rc, beta }) => {
          const { volts, current } = biased(rb, rc, beta);
          return Math.abs(volts - 5) <= 0.25 && Math.abs(current - 1) <= 0.05;
        },
      },
      {
        ask: "Put Q where the output can only rise by 2 V, before the wave is cut.",
        hint: "Above, the wave is cut at $V_{CC}$ = 10 V.",
        done: ({ rb, rc, beta }) =>
          Math.abs(biased(rb, rc, beta).volts - 8) <= 0.2,
      },
    ],
    show: ({ rb, rc, beta }) => {
      const { wanted, volts, current } = biased(rb, rc, beta);
      const frame: Graph = {
        at: [120, 45, 500, 300],
        x: [0, 11],
        y: [0, sheetFor(10 / rc, [2.8, 5.6, 11.5, 23])],
      };
      const at = placeIn(frame);
      const region = volts < 0.35 ? "saturated" : "active";
      return {
        label: `The curve of the transistor and the load line from ${(10 / rc).toFixed(1)} milliamperes to 10 volts. They meet at ${volts.toFixed(1)} volts and ${current.toFixed(1)} milliamperes. The transistor is ${region}.`,
        draw: [
          graph({
            ...frame,
            xMarks: [[10, "10 V"]],
            yMarks: [[10 / rc, `${(10 / rc).toFixed(1)} mA`]],
            curves: [
              { f: collector(wanted), to: 10.6 },
              { f: (v) => (10 - v) / rc, to: 10, tone: "action" },
            ],
          }),
          text(104, 28, "I_C", { at: "end" }),
          text(646, 312, "V_{CE}", { at: "end" }),
          dot(...at(volts, current), { tone: "action" }),
          text(at(volts, 0)[0] + 18, at(0, current)[1] - 20, "Q", {
            at: "start",
            tone: "action",
          }),
        ],
        read: [
          ["Collector current", `${current.toFixed(2)} mA`],
          ["Between C and E", `${volts.toFixed(1)} V`],
          ["Transistor", region],
        ],
      };
    },
  },
  "bjt-switch": {
    knobs: [
      {
        id: "input",
        name: "Input",
        unit: "V",
        from: 0,
        to: 5,
        step: 0.1,
        start: 5,
      },
      {
        id: "rb",
        name: "Base resistor",
        unit: "kΩ",
        from: 2,
        to: 100,
        step: 1,
        start: 80,
      },
      {
        id: "beta",
        name: "Beta of the transistor",
        from: 50,
        to: 300,
        step: 10,
        start: 100,
      },
    ],
    goals: [
      {
        ask: "The load has 600 Ω on 12 V. The transistor is only partly on. Switch it fully on.",
        hint: "Give the base more current: a smaller $R_B$.",
        done: ({ input, rb, beta }) => switched(input, rb, beta).volts <= 0.21,
      },
      {
        ask: "Find the worst place for a switch, where the transistor gets hottest.",
        hint: "$P = V_{CE}I_C$. It is small when one of them is small. So look in the middle.",
        done: ({ input, rb, beta }) => switched(input, rb, beta).heat >= 58,
      },
      {
        ask: "A small computer gives only 3.3 V, and the $\\beta$ can be as low as 50. Switch it fully on.",
        hint: "$I_B$ has to be more than $I_{Csat}/50$, which is about 0.4 mA.",
        done: ({ input, rb, beta }) =>
          input < 3.35 && beta < 55 && switched(input, rb, beta).volts <= 0.21,
      },
    ],
    show: ({ input, rb, beta }) => {
      const { base, current, volts, heat } = switched(input, rb, beta);
      const frame: Graph = {
        at: [100, 45, 380, 300],
        x: [0, 5.3],
        y: [0, 13],
      };
      const high = (power: number) => 345 - power * 4;
      const state = volts <= 0.21 ? "fully on" : current ? "partly on" : "off";
      return {
        label: `The output against the input. At ${input.toFixed(1)} volts the output is ${volts.toFixed(1)} volts, and the transistor is ${state}. It gets ${heat.toFixed(0)} milliwatts of heat.`,
        draw: [
          graph({
            ...frame,
            xName: "V_i",
            yName: "V_o",
            xMarks: [[0.7, "0.7"]],
            yMarks: [[12, "12 V"]],
            curves: [
              { f: (v) => switched(v, rb, beta).volts, to: 5, tone: "action" },
            ],
          }),
          dot(...placeIn(frame)(input, volts)),
          line(535, 345, 625, 345),
          heat > 0
            ? path(`M550 345V${high(heat)}H610V345z`, {
                tone: "action",
                fill: true,
              })
            : [],
          line(530, high(60), 625, high(60), { dashed: true }),
          text(580, high(60) - 24, "60 mW", { small: true }),
          text(580, 377, "heat"),
        ],
        read: [
          ["Base current", `${base.toFixed(2)} mA`],
          ["Collector current", `${current.toFixed(1)} mA`],
          ["Transistor", state],
        ],
      };
    },
  },
  "bjt-amplifier": {
    knobs: [
      {
        id: "current",
        name: "Collector current",
        unit: "mA",
        from: 0.5,
        to: 5,
        step: 0.1,
        start: 1,
      },
      {
        id: "rc",
        name: "Collector resistor",
        unit: "kΩ",
        from: 0.5,
        to: 6,
        step: 0.1,
        start: 1,
      },
      {
        id: "milli",
        name: "Peak of the input",
        unit: "mV",
        from: 1,
        to: 40,
        step: 1,
        start: 10,
      },
    ],
    goals: [
      {
        ask: "The supply is 12 V. Make an input of 10 mV at least 200 times bigger, without cutting it.",
        hint: "$A_v = -R_C/r_e$, and $r_e = 26\\text{ mV}/I_C$. So $I_CR_C$ decides.",
        done: ({ current, rc, milli }) => {
          const { gain, above, below } = amplified(current, rc, milli);
          return milli >= 10 && gain >= 200 && !above && !below;
        },
      },
      {
        ask: "Get the largest clean wave: a peak of 5.5 V or more.",
        hint: "It needs the same room on both sides. Where does $V_C$ have to be? (In a real transistor, such an input already bends the wave a little.)",
        done: ({ current, rc, milli }) => {
          const { peak, above, below } = amplified(current, rc, milli);
          return peak >= 5.5 && !above && !below;
        },
      },
      {
        ask: "The battery is small, so take 1 mA or less. Get a gain of 220 with a clean wave.",
        hint: "With less current, $r_e$ is bigger. Only a bigger $R_C$ helps.",
        done: ({ current, rc, milli }) => {
          const { gain, above, below } = amplified(current, rc, milli);
          return current < 1.05 && gain >= 220 && !above && !below;
        },
      },
    ],
    show: ({ current, rc, milli }) => {
      const all = amplified(current, rc, milli);
      const { gain, peak, stuck, above, below } = all;
      const quiet = Math.max(0.2, all.quiet);
      const frame: Graph = {
        at: [90, 45, 530, 300],
        x: [0, 2],
        y: [0, 13.5],
      };
      const swing = (t: number) => all.quiet - peak * Math.sin(2 * Math.PI * t);
      const [, top] = placeIn(frame)(0, 12);
      const [, middle] = placeIn(frame)(0, quiet);
      const state = stuck
        ? "bad, saturated at rest"
        : above && below
          ? "cut on both sides"
          : above
            ? "cut above"
            : below
              ? "cut below"
              : `clean, ${peak.toFixed(1)} V peak`;
      return {
        label: `The collector is at ${quiet.toFixed(1)} volts without a signal. By the formula the gain is minus ${gain.toFixed(0)}, and the wave is ${state}.`,
        draw: [
          graph({
            ...frame,
            xName: "t",
            yName: "V_C",
            yMarks: [[12, "12 V"]],
            curves: [
              { f: swing, dashed: true, tone: "soft" },
              {
                f: (t) => Math.min(12, Math.max(0.2, swing(t))),
                tone: "action",
              },
            ],
          }),
          line(90, top, 622, top, { dashed: true }),
          line(90, middle, 622, middle, { dashed: true, tone: "soft" }),
          text(632, Math.min(middle, 322), "Q", { at: "start" }),
        ],
        read: [
          ["Gain", stuck ? "none" : `−${gain.toFixed(0)}`],
          ["Collector at rest", `${quiet.toFixed(1)} V`],
          ["Output", state],
        ],
      };
    },
  },
  jfet: {
    knobs: [
      {
        id: "gate",
        name: "Gate voltage",
        unit: "V",
        from: -8,
        to: 0,
        step: 0.1,
        start: 0,
      },
      {
        id: "volts",
        name: "Drain voltage",
        unit: "V",
        from: 0,
        to: 16,
        step: 0.1,
        start: 10,
      },
    ],
    goals: [
      {
        ask: "This JFET has $I_{DSS}$ = 9 mA and $V_P$ = −6 V. Close its channel with the gate, so that nothing flows.",
        hint: "The gate has to reach the pinch-off voltage.",
        done: ({ gate, volts }) => conducting(gate, volts).closed && volts >= 1,
      },
      {
        ask: "Make it a source of 4 mA: a current that doesn't change with the drain voltage.",
        hint: "$4 = 9(1 - V_{GS}/V_P)^2$. So the bracket is 2/3. And stay in the flat part.",
        done: ({ gate, volts }) => {
          const { current, flat } = conducting(gate, volts);
          return flat && Math.abs(current - 4) <= 0.15;
        },
      },
      {
        ask: "Now use it as a resistor of about 1 kΩ. Keep the drain at 1 V or less.",
        hint: "Near 0 V the channel is a resistor, and the gate sets its size. Make it narrow, but not closed.",
        done: ({ gate, volts }) => {
          const { current } = conducting(gate, volts);
          return (
            volts > 0 &&
            volts < 1.05 &&
            current > 0 &&
            Math.abs(volts / current - 1) <= 0.07
          );
        },
      },
    ],
    show: ({ gate, volts }) => {
      const { current, flat, closed } = conducting(gate, volts);
      const frame: Graph = {
        at: [385, 50, 250, 290],
        x: [0, 17],
        y: [0, 10],
      };
      // How far the depletion regions reach, at a reverse voltage.
      const reach = (reverse: number) =>
        0.18 + 0.76 * Math.sqrt(Math.min(1, reverse / 6));
      const region = closed ? "cutoff" : flat ? "saturation" : "ohmic";
      return {
        label: `A cut through the JFET, and its curve for a gate voltage of ${signed(gate)} volts. At ${volts.toFixed(1)} volts the drain current is ${current.toFixed(1)} milliamperes, in the region called ${region}.`,
        draw: [
          closed
            ? jfetCut(1, 1, 185)
            : jfetCut(reach(volts - gate), reach(-gate), 185),
          current > 0
            ? path("M185 356V54", { tone: "action", moves: true })
            : [],
          graph({
            ...frame,
            xName: "V_{DS}",
            yName: "I_D (mA)",
            yMarks: [9],
            curves: [
              { f: drain(0, 9, -6), to: 16, tone: "soft" },
              {
                f: (v) => 9 * (v / 6) ** 2,
                to: 6,
                dashed: true,
                tone: "soft",
              },
              { f: drain(gate, 9, -6), to: 16, tone: "action" },
            ],
          }),
          dot(...placeIn(frame)(volts, current)),
        ],
        read: [
          ["Drain current", `${current.toFixed(2)} mA`],
          ["Region", region],
          [
            "Voltage / current",
            current > 0 ? `${(volts / current).toFixed(2)} kΩ` : "open",
          ],
        ],
      };
    },
  },
  "cmos-inverter": {
    knobs: [
      {
        id: "input",
        name: "Input",
        unit: "V",
        from: 0,
        to: 5,
        step: 0.05,
        start: 0,
      },
      {
        id: "width",
        name: "Width of the p channel, times the n channel",
        from: 1,
        to: 4,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "A bad input: not 0 V, but 1.5 V. Does the output stay above 4.5 V? Try it.",
        hint: "Just raise the input to 1.5 V.",
        done: ({ input, width }) =>
          input >= 1.49 && gate(input, width).output > 4.5,
      },
      {
        ask: "Find the input where the most current is lost from the supply to ground.",
        hint: "Both transistors have to conduct. The dashed curve shows the current.",
        done: ({ input, width }) =>
          gate(input, width).current >= 0.97 * pulse(width),
      },
      {
        ask: "The output falls too early, before 2.5 V. Holes are slower than electrons, so a p channel of the same width is weaker. Make it wider, until the output falls at 2.5 V.",
        hint: "Put the input at 2.5 V. Here holes are 2.5 times slower than electrons. Which width makes up for that?",
        done: ({ input, width }) => {
          const { output } = gate(input, width);
          return Math.abs(input - 2.5) < 0.03 && output > 1 && output < 4;
        },
      },
    ],
    show: ({ input, width }) => {
      const { output, current } = gate(input, width);
      const frame: Graph = {
        at: [80, 45, 370, 300],
        x: [0, 5.3],
        y: [0, 5.6],
      };
      const at = placeIn(frame);
      const [n, p] = [input > 1, input < 4];
      const half = (y: number, name: string, on: boolean): Draw =>
        box(525, y, 110, 90, [name, on ? "on" : "off"], {
          tone: on ? "action" : "soft",
        });
      return {
        label: `The output of the inverter against its input. At ${input.toFixed(2)} volts the output is ${output.toFixed(1)} volts. The p channel is ${p ? "on" : "off"}, the n channel is ${n ? "on" : "off"}.`,
        draw: [
          graph({
            ...frame,
            xName: "V_i",
            yName: "V_o",
            xMarks: [[2.5, "2.5 V"]],
            yMarks: [[5, "5 V"]],
            curves: [
              { f: (v) => 1.5 * gate(v, width).current, to: 5, dashed: true },
              { f: (v) => gate(v, width).output, to: 5, tone: "action" },
            ],
          }),
          dot(...at(input, output)),
          text(580, 8, "+5 V", { small: true }),
          line(580, 26, 580, 60),
          half(60, "p", p),
          line(580, 150, 580, 240),
          arrow(580, 195, 640, 195),
          half(240, "n", n),
          line(580, 330, 580, 350),
          ground(580, 350),
        ],
        read: [
          ["Output", `${output.toFixed(2)} V`],
          ["From the supply", `${current.toFixed(2)} mA`],
        ],
      };
    },
  },
  "fet-biasing": {
    knobs: [
      {
        id: "volts",
        name: "Gate voltage, from the divider",
        unit: "V",
        from: 0,
        to: 6,
        step: 0.1,
        start: 0,
      },
      {
        id: "rs",
        name: "Source resistor",
        unit: "kΩ",
        from: 0,
        to: 3,
        step: 0.05,
        start: 0.2,
      },
    ],
    goals: [
      {
        ask: "Leave the gate at 0 V: self bias. Bring the first JFET, with 9 mA and −6 V, to 4 mA.",
        hint: "4 mA belong to −2 V. So $R_S$ has to have 2 V at 4 mA.",
        done: ({ volts, rs }) =>
          volts < 0.05 && Math.abs(settling(volts, rs)[0] - 4) <= 0.3,
      },
      {
        ask: "The second JFET comes from the same box, but has 5 mA and −4 V. Let it carry at least 2.8 mA, and keep the first one at 4 mA.",
        hint: "Make the line flatter: a bigger $R_S$, and more voltage at the gate to keep the first point.",
        done: ({ volts, rs }) => {
          const [first, second] = settling(volts, rs);
          return Math.abs(first - 4) <= 0.15 && second >= 2.8;
        },
      },
      {
        ask: "Bring them closer than 0.75 mA, with the first one at 4 mA.",
        hint: "Go on in the same direction. The price is the voltage that the source resistor takes.",
        done: ({ volts, rs }) => {
          const [first, second] = settling(volts, rs);
          return Math.abs(first - 4) <= 0.15 && first - second < 0.75;
        },
      },
    ],
    show: ({ volts, rs }) => {
      const currents = settling(volts, rs);
      const frame: Graph = {
        at: [30, 45, 610, 300],
        x: [-7, 7],
        y: [0, 10],
      };
      const at = placeIn(frame);
      // The bias line ends at the left or at the top of the sheet.
      const high = rs ? Math.min(10, (volts + 7) / rs) : 10;
      const wrong = samples.some(({ most }) => volts > rs * most + 1e-9);
      return {
        label: `The transfer curves of two JFETs, and the bias line from ${volts.toFixed(1)} volts. It meets the first curve at ${currents[0].toFixed(1)} and the second one at ${currents[1].toFixed(1)} milliamperes.`,
        draw: [
          graph({
            ...frame,
            xName: "V_{GS}",
            xMarks: [
              [-6, "−6 V"],
              [-4, "−4 V"],
            ],
            curves: samples.map(({ most, pinch }, i) => ({
              f: (v: number) => most * (1 - v / pinch) ** 2,
              from: pinch,
              to: 0,
              tone: i ? undefined : ("action" as const),
            })),
          }),
          text(at(0, 0)[0] + 14, 24, "I_D", { at: "start" }),
          line(...at(volts, 0), ...at(volts - rs * high, high), {
            dashed: true,
          }),
          currents.map((current, i) =>
            dot(
              ...at(
                samples[i].pinch * (1 - Math.sqrt(current / samples[i].most)),
                current,
              ),
              {
                tone: i ? "ink" : "action",
              },
            ),
          ),
        ],
        read: [
          ["First JFET", `${currents[0].toFixed(2)} mA`],
          ["Second JFET", `${currents[1].toFixed(2)} mA`],
          wrong
            ? ["Gate", "too high, it conducts"]
            : ["First source at", `${(currents[0] * rs).toFixed(1)} V`],
        ],
      };
    },
  },
};
