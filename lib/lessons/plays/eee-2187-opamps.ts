import {
  climbs,
  falls,
  flips,
  row,
  slewed,
  swell,
  tidy,
} from "@/data/lessons/eee-2187/parts-opamps";
import { trace } from "@/data/lessons/mte-2205/parts";
import { arrow, dot, graph, path, placeIn, text, type Graph } from "../draw";
import type { Play } from "../types";

/** A wave through these values, from the left to the right of its row. */
const wave =
  (values: number[]) =>
  (t: number): number =>
    values[Math.round(t * (values.length - 1))];

/** What an op-amp makes of two turns of a sine, after it has settled. */
const behind = (peak: number, khz: number, slew: number) => {
  const each = 120;
  const wanted = Array.from(
    { length: 8 * each + 1 },
    (_, i) => peak * Math.sin((2 * Math.PI * i) / each),
  );
  // One step is 1000 / khz / each microseconds.
  const most = (slew * 1000) / khz / each;
  return {
    wanted: wanted.slice(6 * each),
    got: slewed(wanted, most).slice(6 * each),
  };
};
/** The steepest slope of a sine, in volts per microsecond. */
const slope = (peak: number, khz: number) => (2 * Math.PI * khz * peak) / 1000;

/** The output of an integrator for ±2 V, held between ±14 V. */
const integrated = (perHalf: number) => {
  const each = 60;
  let now = 0;
  const all: number[] = [];
  for (let i = 0; i <= 20 * each; i++) {
    all.push(now);
    now += ((Math.floor(i / each) % 2 ? 1 : -1) * perHalf) / each;
    now = Math.max(-14, Math.min(14, now));
  }
  const last = all.slice(16 * each);
  // Without saturation it stays where it began. Its middle belongs at zero.
  const middle = (Math.max(...last) + Math.min(...last)) / 2;
  return last.map((one) => one - middle);
};
/** Volts that the integrator climbs in half a turn. */
const climb = ({ r, c, f }: Record<string, number>) => 1e6 / (r * c * f);

/** A slow wave of 5 V. The noise on it goes up and down much faster. */
const signal = (t: number, loud: number) =>
  -5 * Math.cos(2 * Math.PI * t) +
  loud *
    (0.6 * Math.sin(2 * Math.PI * 83 * t) +
      0.4 * Math.sin(2 * Math.PI * 61 * t + 1));
const schmitt = ({ r1, loud }: Record<string, number>) => {
  const high = (14 * r1) / (r1 + 100);
  const values = Array.from({ length: 1201 }, (_, i) => signal(i / 1200, loud));
  const out = flips(values, -high, high);
  const count = out.filter((one, i) => i && one !== out[i - 1]).length;
  return { high, values, out, count };
};

const band: Graph = {
  at: [60, 40, 560, 270],
  x: [1.3, 4.4],
  y: [0, 1.1],
  yName: "gain",
};
const pass = (hertz: number, { low, high }: Record<string, number>) =>
  climbs(Math.log10(hertz), Math.log10(low)) *
  falls(Math.log10(hertz), Math.log10(high));
const percent = (share: number) => `${Math.round(100 * share)}%`;

/** The frequency of the phase shift oscillator, from kΩ and nF. */
const ladder = ({ r, c }: Record<string, number>) =>
  1e6 / (2 * Math.PI * Math.sqrt(6) * r * c);

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "op-amp-limits": {
    knobs: [
      {
        id: "f",
        name: "Frequency",
        unit: "kHz",
        from: 1,
        to: 60,
        step: 1,
        start: 25,
      },
      {
        id: "v",
        name: "Peak of the output",
        unit: "V",
        from: 1,
        to: 14,
        step: 1,
        start: 10,
      },
      {
        id: "sr",
        name: "Slew rate",
        unit: "V/µs",
        from: 0.5,
        to: 5,
        step: 0.5,
        start: 0.5,
      },
    ],
    goals: [
      {
        ask: "The 741 has 0.5 V/µs. With a peak of 10 V, what is the highest frequency that comes out as a clean sine?",
        hint: "The steepest slope $2\\pi fV_p$ must stay under the slew rate. Lower the frequency until the slope is just under 0.5 V/µs.",
        done: ({ f, v, sr }) => sr === 0.5 && v === 10 && f === 7,
      },
      {
        ask: "The 741 now gets 20 kHz. What is the biggest peak without a triangle?",
        hint: "A lower wave is less steep. Turn the peak down, and leave the slew rate at 0.5 V/µs.",
        done: ({ f, v, sr }) => sr === 0.5 && f === 20 && v === 3,
      },
      {
        ask: "You need 10 V at 50 kHz. Find the smallest slew rate that does it.",
        hint: "The slope is $2\\pi \\times 50 \\times 10^3 \\times 10$ V/s, or 3.14 V/µs. The op-amp has to be faster than that.",
        done: ({ f, v, sr }) => f === 50 && v === 10 && sr === 3.5,
      },
    ],
    show: ({ f, v, sr }) => {
      const { wanted, got } = behind(v, f, sr);
      const steep = slope(v, f);
      const clean = steep <= sr;
      const highest = Math.max(...got);
      return {
        label: `Two turns of a sine of ${v} volts and ${f} kilohertz, and what the op-amp makes of it. ${clean ? "Both are the same." : `It can't follow. A triangle of ${highest.toFixed(1)} volts comes out.`}`,
        draw: [
          row(200, 10.5, "", wave(wanted), { dashed: true }),
          row(200, 10.5, "V_o", wave(got), { tone: "action" }),
          text(365, 386, clean ? "follows the sine" : "too slow for the sine", {
            tone: "action",
          }),
        ],
        read: [
          ["Steepest slope", `${steep.toFixed(2)} V/µs`],
          ["Slew rate", `${sr} V/µs`],
          ["Peak", `${highest.toFixed(1)} V`],
        ],
      };
    },
  },
  "op-amp-arithmetic": {
    knobs: [
      {
        id: "r",
        name: "R",
        unit: "kΩ",
        from: 10,
        to: 100,
        step: 5,
        start: 10,
      },
      {
        id: "c",
        name: "C",
        unit: "nF",
        from: 10,
        to: 100,
        step: 10,
        start: 10,
      },
      {
        id: "f",
        name: "Frequency",
        unit: "Hz",
        from: 100,
        to: 1000,
        step: 50,
        start: 200,
      },
    ],
    goals: [
      {
        ask: "The input jumps between +2 V and −2 V, at 200 Hz. Make the output a triangle without flat tops.",
        hint: "The output runs into its limit of 14 V. It climbs with $V_{in}/RC$ volts in a second, so make $RC$ bigger.",
        done: (all) => all.f === 200 && climb(all) / 2 < 14,
      },
      {
        ask: "At 500 Hz, make a triangle with a peak of 5 V.",
        hint: "In half a turn, 1 ms, it has to climb 10 V. So $2/RC$ must be 10000 V in a second.",
        done: (all) => all.f === 500 && Math.abs(climb(all) / 2 - 5) < 0.3,
      },
      {
        ask: "Now double the frequency to 1000 Hz, and keep the peak at 5 V.",
        hint: "The half turn is only half as long. So it has to climb twice as fast.",
        done: (all) => all.f === 1000 && Math.abs(climb(all) / 2 - 5) < 0.3,
      },
    ],
    show: (all) => {
      const half = climb(all);
      const flat = half / 2 > 14;
      const peak = Math.min(14, half / 2);
      const out = integrated(half);
      return {
        label: `A square wave of 2 volts at ${all.f} hertz, and the output of the integrator below it. ${flat ? "The output runs into its limits of 14 volts and has flat tops." : `It is a triangle with a peak of ${peak.toFixed(1)} volts.`}`,
        draw: [
          row(76, 40, "V_{in}", (t) =>
            (Math.min(t, 0.9999) * 4) % 2 < 1 ? 1 : -1,
          ),
          path("M90 148H640M90 372H640", { dashed: true }),
          text(6, 148, "+14 V", { at: "start", small: true }),
          text(6, 372, "−14 V", { at: "start", small: true }),
          row(260, 8, "V_o", wave(out), { tone: "action" }),
        ],
        read: [
          ["RC", `${tidy((all.r * all.c) / 1000, 3)} ms`],
          ["Climbs with", `${tidy(2000 / (all.r * all.c), 3)} V/ms`],
          ["Peak", `${peak.toFixed(1)} V`],
        ],
      };
    },
  },
  "op-amp-comparator": {
    knobs: [
      {
        id: "r1",
        name: "R1, with R2 = 100 kΩ",
        unit: "kΩ",
        from: 0,
        to: 100,
        step: 1,
        start: 0,
      },
      {
        id: "loud",
        name: "Noise",
        unit: "V",
        from: 0,
        to: 3,
        step: 0.5,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The noise has 1 V. Find an $R_1$ with which the output flips only twice.",
        hint: "Without $R_1$ both thresholds are at 0 V. Noise of 1 V goes up and down by 2 V in all, so give them a distance of about 2 V.",
        done: (all) => all.loud === 1 && schmitt(all).count === 2,
      },
      {
        ask: "Now the noise has 2 V. Again, let the output flip only twice.",
        hint: "Twice the noise needs about twice the hysteresis, so a bigger $R_1$.",
        done: (all) => all.loud === 2 && schmitt(all).count === 2,
      },
      {
        ask: "Can the hysteresis be too big? Make the output stop flipping, with 1 V of noise.",
        hint: "With its noise, the signal only gets to about 6 V. A threshold above that is never reached.",
        done: (all) => all.loud === 1 && schmitt(all).count === 0,
      },
    ],
    show: (all) => {
      const { high, values, out, count } = schmitt(all);
      const up = 130 - 17 * high;
      const down = 130 + 17 * high;
      return {
        label: `A slow sine of 5 volts with noise, the two thresholds at plus and minus ${high.toFixed(1)} volts, and the output of the Schmitt trigger. The output flips ${count} times.`,
        draw: [
          text(6, 130, "V_{in}", { at: "start" }),
          trace(
            (t) => [80 + t * 510, 130 - 17 * wave(values)(t)],
            0,
            1,
            {},
            1200,
          ),
          path(`M80 ${up}H590M80 ${down}H590`, {
            dashed: true,
            tone: "action",
          }),
          text(604, Math.min(up, 110), "V_{UT}", {
            at: "start",
            tone: "action",
          }),
          text(604, Math.max(down, 150), "V_{LT}", {
            at: "start",
            tone: "action",
          }),
          text(6, 350, "V_o", { at: "start" }),
          trace(
            (t) => [80 + t * 510, 350 - 40 * wave(out)(t)],
            0,
            1,
            { tone: "action" },
            1200,
          ),
        ],
        read: [
          ["Thresholds", `±${high.toFixed(1)} V`],
          ["Hysteresis", `${(2 * high).toFixed(1)} V`],
          ["Output flips", String(count)],
        ],
      };
    },
  },
  "filter-band": {
    knobs: [
      {
        id: "low",
        name: "Lower cut-off",
        unit: "Hz",
        from: 50,
        to: 950,
        step: 50,
        start: 50,
      },
      {
        id: "high",
        name: "Upper cut-off",
        unit: "Hz",
        from: 1100,
        to: 20000,
        step: 100,
        start: 20000,
      },
    ],
    goals: [
      {
        ask: "Keep at least 80% of the tone. Leave at most 12% of the 50 Hz hum, and 25% of the 10 kHz hiss.",
        hint: "Move both cut-offs towards the tone, but not too far: at a cut-off, only 71% is left. Try a lower one of about 500 Hz, and an upper one a little above 2 kHz.",
        done: (all) =>
          pass(1000, all) >= 0.8 &&
          pass(50, all) <= 0.12 &&
          pass(10000, all) <= 0.25,
      },
      {
        ask: "Set the upper cut-off to 4 kHz, and bring the centre to 1 kHz.",
        hint: "The centre is $\\sqrt{f_Lf_H}$. So $f_L = 1000^2/4000$.",
        done: ({ low, high }) => high === 4000 && low === 250,
      },
      {
        ask: "How narrow can it get? Bring both cut-offs as close to the tone as you can, and watch the tone.",
        hint: "Take 950 Hz and 1100 Hz. Two simple stages can't make a narrow band pass: about half of the tone is lost too.",
        done: ({ low, high }) => low === 950 && high === 1100,
      },
    ],
    show: (all) => {
      const place = placeIn(band);
      const centre = Math.sqrt(all.low * all.high);
      const three = [50, 1000, 10000].map((hertz) => pass(hertz, all));
      return {
        label: `The gain of a band pass filter from ${all.low} to ${all.high} hertz. It leaves ${percent(three[0])} of a hum of 50 hertz, ${percent(three[1])} of a tone of 1 kilohertz and ${percent(three[2])} of a hiss of 10 kilohertz.`,
        draw: [
          graph({
            ...band,
            curves: [
              {
                f: (d) =>
                  climbs(d, Math.log10(all.low)) *
                  falls(d, Math.log10(all.high)),
              },
            ],
          }),
          [50, 1000, 10000].map((hertz, i) => {
            const [x, y] = place(Math.log10(hertz), three[i]);
            return [
              path(`M${x} 310V${y}`, { tone: "action" }),
              dot(x, y, { tone: "action" }),
              text(x, 346, ["50 Hz", "1 kHz", "10 kHz"][i], { small: true }),
              text(x, 384, ["hum", "tone", "hiss"][i], { tone: "action" }),
            ];
          }),
        ],
        read: [
          ["Hum", percent(three[0])],
          ["Tone", percent(three[1])],
          ["Hiss", percent(three[2])],
          ["Centre", `${Math.round(centre)} Hz`],
        ],
      };
    },
  },
  "phase-shift-oscillator": {
    knobs: [
      {
        id: "gain",
        name: "Gain, RF over R1",
        from: 20,
        to: 40,
        step: 1,
        start: 25,
      },
      {
        id: "r",
        name: "R",
        unit: "kΩ",
        from: 1,
        to: 5,
        step: 0.1,
        start: 1,
      },
      {
        id: "c",
        name: "C",
        unit: "nF",
        from: 40,
        to: 100,
        step: 10,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "The wave dies. Make it live, and grow.",
        hint: "The network leaves only $\\frac{1}{29}$ of the wave. The gain has to give back more than that.",
        done: ({ gain }) => gain > 29,
      },
      {
        ask: "Make a wave of 500 Hz that does not die.",
        hint: "$RC = \\frac{1}{2\\pi\\sqrt{6} \\times 500}$, about 0.13 ms. With 100 nF, that is 1.3 kΩ.",
        done: (all) => all.gain >= 29 && Math.abs(ladder(all) - 500) < 12,
      },
      {
        ask: "Find the gain with which the wave neither grows nor dies.",
        hint: "Then each round gives back exactly what was lost, so the loop gain is 1.",
        done: ({ gain }) => gain === 29,
      },
    ],
    show: (all) => {
      const f = ladder(all);
      const loop = all.gain / 29;
      const what = loop > 1 ? "grows" : loop < 1 ? "dies" : "stays";
      return {
        label: `The output of the phase shift oscillator during 10 milliseconds. Its frequency is ${Math.round(f)} hertz and its loop gain is ${loop.toFixed(2)}, so the wave ${what}.`,
        draw: [
          path("M90 70H640M90 330H640", { dashed: true }),
          text(6, 70, "+14 V", { at: "start", small: true }),
          text(6, 330, "−14 V", { at: "start", small: true }),
          // One round in the loop makes it a little more than `loop` as high.
          row(200, 130, "V_o", swell(loop ** 1.2, f / 100, 0.3), {
            tone: "action",
            count: 800,
          }),
          arrow(300, 374, 90, 374),
          arrow(430, 374, 640, 374),
          text(365, 374, "10 ms"),
        ],
        read: [
          ["Frequency", `${Math.round(f)} Hz`],
          ["Loop gain", loop.toFixed(2)],
          ["The wave", what],
        ],
      };
    },
  },
};
