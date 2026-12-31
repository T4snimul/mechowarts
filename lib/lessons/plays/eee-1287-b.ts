import {
  coilBetween,
  deg,
  frameOf,
  phasor,
  rad,
  tidy,
  tip,
  waves,
} from "@/data/lessons/eee-1287/parts-eee1287-b";
import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Graph,
} from "../draw";
import type { Play, Values } from "../types";

/** 16 volts behind some ohms, and a load. */
const matched = ({ rl, rth }: Values) => {
  const amps = 16 / (rl + rth);
  return { amps, watts: amps ** 2 * rl, share: rl / (rl + rth) };
};

/** A coil of 100 turns with a greatest flux of 10 mWb. */
const alternator = ({ angle, n }: Values) => {
  const peak = (2 * Math.PI * n) / 60;
  return {
    peak,
    // Without this, half a turn gives a zero with a minus.
    now: Math.round(peak * Math.sin(rad(angle))) || 0,
    f: n / 60,
  };
};

const pulses = ({ v, on }: Values) => ({
  average: (v * on) / 100,
  rms: v * Math.sqrt(on / 100),
});

/** 40 ohms, a coil and a capacitor on 100 volts and 1000 radians per second. */
const loop = ({ l, c }: Values) => {
  const [xl, xc] = [l, 1000 / c];
  const z = Math.hypot(40, xl - xc);
  return { xl, xc, z, amps: 100 / z, angle: deg(Math.atan2(xl - xc, 40)) };
};

/** 4.8 kW and 6.4 kvar at 230 V and 50 Hz, with a capacitor beside them. */
const workshop = ({ c }: Values) => {
  const taken = (2 * Math.PI * 50 * 230 ** 2 * c) / 1e9;
  const q = 6.4 - taken;
  const s = Math.hypot(4.8, q);
  return { taken, q, s, factor: 4.8 / s, amps: (s * 1000) / 230 };
};

/** 5 volts on R, 100 mH and 10 µF in series. */
const tuned = (f: number, r: number) => {
  const w = 2 * Math.PI * f;
  const x = w * 0.1 - 1 / (w * 1e-5);
  const amps = 5 / Math.hypot(r, x);
  return { amps, angle: deg(Math.atan2(x, r)), volts: amps / (w * 1e-5) };
};
const crest = 1 / (2 * Math.PI * Math.sqrt(1e-6));

/** "30° behind", for a current that lags by a positive angle. */
const phase = (angle: number) =>
  Math.abs(angle) < 0.5
    ? "in step"
    : `${Math.abs(angle).toFixed(0)}° ${angle > 0 ? "behind" : "ahead"}`;
const factorOf = (angle: number) => {
  const value = Math.cos(rad(angle)).toFixed(2);
  return Math.abs(angle) < 0.5
    ? value
    : `${value} ${angle > 0 ? "lagging" : "leading"}`;
};

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "norton-max-power": {
    knobs: [
      {
        id: "rl",
        name: "Load R_L",
        unit: "Ω",
        from: 0,
        to: 24,
        step: 0.5,
        start: 14,
      },
      {
        id: "rth",
        name: "Network R_{Th}",
        unit: "Ω",
        from: 1,
        to: 8,
        step: 1,
        start: 4,
      },
    ],
    goals: [
      {
        ask: "The network has 16 V behind 4 Ω. Which load gets the most power?",
        hint: "Leave $R_{Th}$ at 4 Ω and move only the load, until the dot is on top of the curve.",
        done: ({ rl, rth }) => rth === 4 && rl === 4,
      },
      {
        ask: "Half of the power is lost there. Get an efficiency of at least 80%, and look what the load still gets.",
        hint: "$\\eta = R_L/(R_L + R_{Th})$. The load has to be at least four times $R_{Th}$.",
        done: (values) => values.rl > 0 && matched(values).share >= 0.799,
      },
      {
        ask: "Now the load is fixed at 8 Ω, and you may choose $R_{Th}$. Which one gives the load the most power?",
        hint: "Set the load to 8 Ω. The rule $R_L = R_{Th}$ is for choosing the load. Everything inside the network only takes away.",
        done: ({ rl, rth }) => rl === 8 && rth === 1,
      },
    ],
    show: (values) => {
      const { rl, rth } = values;
      const { amps, watts, share } = matched(values);
      const most = 64 / rth;
      const frame: Graph = {
        at: [110, 50, 520, 290],
        x: [0, 24],
        y: [0, most * 1.15],
        xName: "R_L",
        yName: "P",
        yMarks: [[most, `${tidy(most, 1)} W`]],
        curves: [{ f: (r) => matched({ rl: r, rth }).watts, tone: "action" }],
      };
      const [x, y] = placeIn(frame)(rl, watts);
      const [middle, top] = placeIn(frame)(rth, most);
      return {
        label: `Power of the load against its resistance, for ${rth} ohms inside the network. The peak is at ${rth} ohms. The load of ${rl} ohms gets ${watts.toFixed(1)} watts.`,
        draw: [
          graph(frame),
          line(110, top, middle, top, { dashed: true, tone: "soft" }),
          line(x, y, x, 340, { dashed: true }),
          dot(x, y),
        ],
        read: [
          ["Current", `${amps.toFixed(2)} A`],
          ["Power of the load", `${watts.toFixed(1)} W`],
          ["Efficiency", `${(100 * share).toFixed(0)}%`],
        ],
      };
    },
  },

  "ac-generation": {
    knobs: [
      {
        id: "angle",
        name: "Turned by",
        unit: "°",
        from: 0,
        to: 360,
        step: 10,
        start: 30,
      },
      {
        id: "n",
        name: "Speed",
        unit: "rpm",
        from: 1500,
        to: 3000,
        step: 300,
        start: 1500,
      },
    ],
    goals: [
      {
        ask: "Turn the coil to where its EMF has its positive peak.",
        hint: "The sides have to cut straight across the field lines. Then n stands at a right angle to the field, and points up.",
        done: ({ angle }) => angle === 90,
      },
      {
        ask: "Now find a position with the greatest flux. What is the EMF there?",
        hint: "All of the flux goes through when n points along the field, or straight against it.",
        done: ({ angle }) => angle % 180 === 0,
      },
      {
        ask: "The mains need 50 Hz. Set the speed, and see what happens to the peak.",
        hint: "With two poles, one turn is one cycle. 50 cycles in a second are 50 × 60 turns in a minute.",
        done: ({ n }) => n === 3000,
      },
    ],
    show: (values) => {
      const { angle } = values;
      const { peak, now, f } = alternator(values);
      const frame: Graph = {
        at: [380, 60, 245, 260],
        x: [0, 40],
        y: [-330, 330],
        yName: "e",
        curves: [
          {
            f: (t) => peak * Math.sin((2 * Math.PI * f * t) / 1000),
            tone: "action",
          },
        ],
      };
      const place = placeIn(frame);
      const ms = ((angle / 360) * 1000) / f;
      const [x, y] = place(ms, now);
      return {
        label: `Left, the coil has turned by ${angle} degrees between the poles. Right, its EMF for 40 milliseconds, with a peak of ${peak.toFixed(0)} volts. The dot is at ${now} volts.`,
        draw: [
          coilBetween(angle, {
            x: 165,
            wide: 100,
            r: 62,
            pole: 50,
            name: "",
            moves: false,
          }),
          graph(frame),
          [20, 40].map((t) => {
            const [at] = place(t, 0);
            return [
              line(at, 190, at, 320, { dashed: true, tone: "soft" }),
              text(at, 346, `${t} ms`, { small: true }),
            ];
          }),
          dot(x, y),
        ],
        read: [
          [
            "Flux",
            `${(100 * Math.abs(Math.cos(rad(angle)))).toFixed(0)}% of the greatest`,
          ],
          ["EMF now", `${now} V`],
          ["Peak", `${peak.toFixed(0)} V`],
          ["Frequency", `${f.toFixed(0)} Hz`],
        ],
      };
    },
  },

  "average-rms": {
    knobs: [
      {
        id: "v",
        name: "Height of the pulses",
        unit: "V",
        from: 2,
        to: 12,
        step: 1,
        start: 8,
      },
      {
        id: "on",
        name: "On for",
        unit: "%",
        from: 5,
        to: 100,
        step: 1,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "For how long must the pulses be on, so that the RMS value is half of their height?",
        hint: "It is less than half of the time. The mean of the squares has to be a quarter of the squared height.",
        done: ({ on }) => on === 25,
      },
      {
        ask: "A heater needs the heat of 6 V DC, and you have pulses of 10 V. For how long are they on?",
        hint: "Set the height to 10 V. The same heat means the same RMS value, so $10^2 \\times$ share $= 6^2$.",
        done: ({ v, on }) => v === 10 && on === 36,
      },
      {
        ask: "When is the average as large as the RMS value?",
        hint: "The more a wave changes, the further they are apart. So take away all of the change.",
        done: ({ on }) => on === 100,
      },
    ],
    show: (values) => {
      const { v, on } = values;
      const { average, rms } = pulses(values);
      const frame: Graph = {
        at: [70, 40, 440, 300],
        x: [0, 2],
        y: [0, 13],
        yName: "v",
        xMarks: [
          [1, "T"],
          [2, "2T"],
        ],
      };
      const place = placeIn(frame);
      const at = (x: number, y: number) => place(x, y).join(" ");
      const share = on / 100;
      const [, low] = place(0, average);
      const [, high] = place(0, rms);
      // Two names need 34 between them.
      const apart = Math.max(0, 34 - (low - high)) / 2;
      const under = Math.min(low + apart, 318);
      const above = Math.min(high - apart, under - 34);
      return {
        label: `Pulses of ${v} volts that are on for ${on} percent of each period. The average is ${average.toFixed(2)} volts, and the RMS value ${rms.toFixed(2)} volts.`,
        draw: [
          graph(frame),
          path(
            on === 100
              ? `M${at(0, v)}L${at(2, v)}`
              : `M${at(0, v)}` +
                  [0, 1]
                    .map(
                      (k) =>
                        `L${at(k + share, v)}L${at(k + share, 0)}L${at(k + 1, 0)}` +
                        (k ? "" : `L${at(1, v)}`),
                    )
                    .join(""),
          ),
          line(70, high, 520, high, { tone: "action" }),
          line(70, low, 520, low, { dashed: true }),
          text(534, above, "RMS", { tone: "action", at: "start" }),
          text(534, under, "average", { at: "start" }),
        ],
        read: [
          ["Average", `${average.toFixed(2)} V`],
          ["RMS", `${rms.toFixed(2)} V`],
          ["Form factor", (rms / average).toFixed(2)],
          ["Crest factor", (v / rms).toFixed(2)],
        ],
      };
    },
  },

  "rlc-series": {
    knobs: [
      {
        id: "l",
        name: "Coil L",
        unit: "mH",
        from: 10,
        to: 100,
        step: 5,
        start: 80,
      },
      {
        id: "c",
        name: "Capacitor C",
        unit: "µF",
        from: 10,
        to: 50,
        step: 1,
        start: 25,
      },
    ],
    goals: [
      {
        ask: "Bring the current in step with the voltage. R is 40 Ω, the source has 100 V, and $\\omega$ is 1000.",
        hint: "Both reactances have to be equal. $X_L$ is as many ohms as the coil has mH, and $X_C = 1000/C$ with C in µF.",
        done: (values) => Math.abs(loop(values).angle) < 1.5,
      },
      {
        ask: "Let the current lead by at least 45°.",
        hint: "The capacitor has to win by 40 Ω or more. A smaller capacitor has a larger reactance.",
        done: ({ l, c }) => 1000 / c - l > 39.99,
      },
      {
        ask: "Get more than 200 V across the coil. That is twice the voltage of the source!",
        hint: "You need a large $X_L$ and a large current. Take a big coil, and then the capacitor that cancels it.",
        done: (values) => {
          const { amps, xl } = loop(values);
          return amps * xl > 200;
        },
      },
    ],
    show: (values) => {
      const { xl, xc, z, amps, angle } = loop(values);
      const scale = 1.7;
      const [x, y] = [120, 200];
      const net = xl - xc;
      const frame = frameOf(360, [360, 60, 280, 280]);
      // The lowest point of the current, with its name below the waves.
      const [low, deep] = placeIn(frame)(270 + angle, -amps / 2.5);
      return {
        label: `Left, the reactance of the coil, ${xl} ohms, points up, that of the capacitor, ${xc.toFixed(0)} ohms, points down, and Z joins the origin with their sum. Right, voltage and current in time: the current is ${phase(angle)}.`,
        draw: [
          arrow(x, y, x, y - xl * scale),
          text(x - 18, y - Math.max(24, (xl * scale) / 2), "X_L", {
            at: "end",
          }),
          arrow(x, y, x, y + xc * scale),
          text(x - 18, y + Math.max(24, (xc * scale) / 2), "X_C", {
            at: "end",
          }),
          arrow(x, y, x + 40 * scale, y),
          text(x + 34, y + (net >= 0 ? 26 : -26), "R"),
          arrow(x, y, x + 40 * scale, y - net * scale, { tone: "action" }),
          text(x + 40 * scale + 24, y - net * scale, "Z", { tone: "action" }),
          waves(frame, [
            { f: (a) => Math.sin(rad(a)) },
            {
              f: (a) => (amps / 2.5) * Math.sin(rad(a - angle)),
              tone: "action",
            },
          ]),
          text(430, 40, "v"),
          line(low, deep, low, 340, {
            tone: "action",
            dashed: true,
          }),
          text(low, 364, "i", { tone: "action" }),
        ],
        read: [
          ["X_L", `${xl} Ω`],
          ["X_C", `${xc.toFixed(1)} Ω`],
          ["Z", `${z.toFixed(1)} Ω`],
          ["Current", `${amps.toFixed(2)} A, ${phase(angle)}`],
          ["V_L", `${(amps * xl).toFixed(0)} V`],
        ],
      };
    },
  },

  "phasor-diagrams": {
    knobs: [
      {
        id: "angle",
        name: "Current behind the voltage",
        unit: "°",
        from: -90,
        to: 90,
        step: 10,
        start: 30,
      },
      {
        id: "now",
        name: "Moment ωt",
        unit: "°",
        from: 0,
        to: 360,
        step: 10,
        start: 40,
      },
    ],
    goals: [
      {
        ask: "Make this load a pure coil.",
        hint: "V leads I in L. The current is a quarter turn behind the voltage.",
        done: ({ angle }) => angle === 90,
      },
      {
        ask: "Give the load a power factor of 0.5, leading.",
        hint: "$\\cos60^\\circ = 0.5$. Leading means that the current is ahead, so the angle is negative.",
        done: ({ angle }) => angle === -60,
      },
      {
        ask: "Take a pure capacitor. Turn the arrows to the moment when the voltage has its positive peak. How big is the current then?",
        hint: "For the capacitor, set the angle to −90°. The voltage is at its peak when its arrow points straight up.",
        done: ({ angle, now }) => angle === -90 && now === 90,
      },
    ],
    show: ({ angle, now }) => {
      const frame: Graph = {
        at: [340, 90, 290, 220],
        x: [0, 360],
        y: [-1, 1],
        curves: [
          { f: (a) => Math.sin(rad(a)), tone: "action" },
          { f: (a) => 0.65 * Math.sin(rad(a - angle)) },
        ],
      };
      const place = placeIn(frame);
      const [at, high] = place(now, Math.sin(rad(now)));
      const [, low] = place(now, 0.65 * Math.sin(rad(now - angle)));
      const [x, y] = [150, 200];
      const near = Math.abs(angle) <= 20;
      const side = angle >= 0 ? -30 : 30;
      const value = (all: number) =>
        `${Math.abs(all) < 0.005 ? 0 : (100 * all).toFixed(0)}% of its peak`;
      return {
        label: `Left, the arrows of V and I. V has turned by ${now} degrees, and I is ${phase(angle)}. Right, the two waves with a dot at this moment.`,
        draw: [
          line(30, y, 270, y, { tone: "soft" }),
          phasor(x, y, 110, now, "V", { tone: "action" }),
          phasor(x, y, 71.5, now - angle, near ? "" : "I"),
          near ? text(...tip(x, y, 62, now - angle + side), "I") : [],
          graph(frame),
          line(at, 90, at, 310, { dashed: true, tone: "soft" }),
          dot(at, high, { tone: "action" }),
          dot(at, low),
        ],
        read: [
          ["Current", phase(angle)],
          ["Power factor", factorOf(angle)],
          ["v now", value(Math.sin(rad(now)))],
          ["i now", value(Math.sin(rad(now - angle)))],
        ],
      };
    },
  },

  "power-factor-correction": {
    knobs: [
      {
        id: "c",
        name: "Capacitor beside the motors",
        unit: "µF",
        from: 0,
        to: 600,
        step: 5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "The motors take 4.8 kW at a power factor of 0.6. Raise it to 0.96, still lagging.",
        hint: "The reactive power has to fall from 6.4 to 1.4 kvar. At 230 V and 50 Hz, 60 µF bring about 1 kvar.",
        done: (values) => {
          const { q, factor } = workshop(values);
          return q > 0 && Math.abs(factor - 0.96) < 0.005;
        },
      },
      {
        ask: "Make the line current as small as it can be.",
        hint: "Take away all of the reactive power. The teal line then lies on P.",
        done: (values) => Math.abs(workshop(values).q) < 0.1,
      },
      {
        ask: "Now take too much. At how many µF is the power factor back at 0.96, but leading?",
        hint: "The reactive power has to be −1.4 kvar. So the capacitor has to bring 7.8 kvar.",
        done: (values) => {
          const { q, factor } = workshop(values);
          return q < 0 && Math.abs(factor - 0.96) < 0.005;
        },
      },
    ],
    show: (values) => {
      const { taken, q, s, factor, amps } = workshop(values);
      const scale = 38;
      const [x, y] = [150, 270];
      const right = x + 4.8 * scale;
      const [top, end] = [y - 6.4 * scale, y - q * scale];
      return {
        label: `Power triangles. The motors take 4.8 kilowatts and 6.4 kvar. The capacitor brings ${taken.toFixed(1)} kvar, so ${q.toFixed(1)} kvar are left for the line.`,
        draw: [
          arrow(x, y, right, y),
          text(x + 90, y + (q < 0 ? -26 : 34), "P"),
          line(x, y, right, top, { dashed: true }),
          line(right, y, right, top, { dashed: true }),
          text(x + 70, y - 170, "motors", { at: "end" }),
          taken > 0.35
            ? [
                arrow(right + 30, top, right + 30, end, { tone: "action" }),
                text(right + 50, (top + end) / 2, "capacitor", {
                  tone: "action",
                  at: "start",
                }),
              ]
            : [],
          arrow(x, y, right, end, { tone: "action" }),
        ],
        read: [
          ["Reactive power", `${tidy(q, 1) || 0} kvar`],
          ["Apparent power", `${s.toFixed(1)} kVA`],
          [
            "Power factor",
            `${factor.toFixed(2)}${factor > 0.9995 ? "" : q > 0 ? " lagging" : " leading"}`,
          ],
          ["Line current", `${amps.toFixed(1)} A`],
        ],
      };
    },
  },

  "ac-resonance": {
    knobs: [
      {
        id: "f",
        name: "Frequency",
        unit: "Hz",
        from: 100,
        to: 220,
        step: 1,
        start: 120,
      },
      {
        id: "r",
        name: "Resistance",
        unit: "Ω",
        from: 5,
        to: 50,
        step: 5,
        start: 20,
      },
    ],
    goals: [
      {
        ask: "Find the frequency at which the current is greatest. The circuit has 5 V, 100 mH and 10 µF.",
        hint: "Follow the curve to its top. Or calculate $f_0 = 1/(2\\pi\\sqrt{LC})$ with $LC = 10^{-6}$.",
        done: ({ f }) => f === 159,
      },
      {
        ask: "Get about 100 V across the capacitor, out of a source of 5 V.",
        hint: "That is a quality factor of 20. Stay at resonance, and make the resistance as small as it goes.",
        done: ({ f, r }) => tuned(f, r).volts > 97,
      },
      {
        ask: "With 10 Ω the bandwidth is 16 Hz. Make it four times as wide.",
        hint: "The bandwidth is $R/(2\\pi L)$. It grows just as the resistance does.",
        done: ({ r }) => r === 40,
      },
    ],
    show: ({ f, r }) => {
      const { amps, angle, volts } = tuned(f, r);
      const frame: Graph = {
        at: [90, 50, 530, 290],
        x: [100, 220],
        y: [0, 1.1],
        xName: "f",
        yName: "I",
        xMarks: [[crest, "f_0"]],
        yMarks: [[1, "1 A"]],
        curves: [{ f: (at) => tuned(at, r).amps, tone: "action" }],
      };
      const place = placeIn(frame);
      const wide = r / (2 * Math.PI * 0.1);
      const half = 5 / r / Math.SQRT2;
      const low = -wide / 2 + Math.hypot(wide / 2, crest);
      const [left, y] = place(low, half);
      const [right] = place(low + wide, half);
      const [x, high] = place(f, amps);
      return {
        label: `The current against the frequency, for ${r} ohms. Its peak is at 159 hertz. At ${f} hertz it is ${amps.toFixed(2)} amperes. The bandwidth is ${wide.toFixed(0)} hertz.`,
        draw: [
          graph(frame),
          line(left, y, right, y, { dashed: true }),
          text(Math.min(right + 16, 450), y - 24, "bandwidth", { at: "start" }),
          line(x, high, x, 340, { dashed: true, tone: "soft" }),
          dot(x, high),
        ],
        read: [
          ["Current", `${amps.toFixed(2)} A, ${phase(angle)}`],
          ["V_C", `${volts.toFixed(0)} V`],
          ["Quality factor", (100 / r).toFixed(1)],
          ["Bandwidth", `${wide.toFixed(0)} Hz`],
        ],
      };
    },
  },
};
