import {
  arrow,
  box,
  capacitor,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  filtered,
  mains,
  sign,
  stacked,
  stretches,
  through,
  tidy,
} from "./parts-diodes";

const circuit: Draw = [
  mains(50, 100, 220, { part: "rectifier" }),
  path("M50 100H120M50 320H120", { part: "rectifier" }),
  box(120, 75, 170, 270, "rectifier", { part: "rectifier" }),
  path("M290 100H590M290 320H590"),
  capacitor(430, 100, 220, "", { down: true, part: "cap", tone: "action" }),
  text(388, 210, "C", { part: "cap", tone: "action" }),
  sign(464, 176, true, { part: "cap", tone: "action" }),
  resistor(590, 100, 220, "R_L", { down: true, part: "load" }),
  dot(430, 100),
  dot(430, 320),
  path("M290 100H430V320H290", { part: "fill", only: true, moves: true }),
  path("M430 210V100H590V320H430V210", {
    part: "feed",
    only: true,
    moves: true,
  }),
];

/** The load takes 70% of the peak in one period, so that the ripple is seen. */
const smooth = filtered(0.7, 2);
const wave: Graph = {
  at: [90, 40, 530, 290],
  x: [0, 2],
  y: [0, 1.15],
  xName: "t",
  yName: "v_o",
};
const at = placeIn(wave);
const [, high] = at(0, smooth.high);
const [, low] = at(0, smooth.low);
const cap = (frame: Graph): Draw =>
  stretches(smooth.all).map(({ on, places }) =>
    through(frame, places, { part: on ? "charge" : "fall", tone: "action" }),
  );
/** How steep the humps are. */
const slope = (t: number) =>
  Math.cos(2 * Math.PI * t) * Math.sign(Math.sin(2 * Math.PI * t));
/** The next two peaks, for the time between them. */
const [firstPeak] = at(0.75, 0);
const [nextPeak] = at(1.25, 0);

const [above, below] = stacked(1.15, 0);
const most = 6;
const pulses: Graph = { ...below, y: [0, most], yName: "i_D" };

const lesson: Lesson = {
  id: "rectifier-filter",
  course: "EEE 2187",
  title: "The filter capacitor and its ripple",
  topics: ["Rectifiers with filter capacitor"],
  asked:
    "In the final of 2025 for 3 marks and in a class test of the same year for 6, both as a design: a DC voltage from the mains, with a rectifier, a filter and your calculation.",
  recap: "write",
  stages: {
    circuit: {
      label: "A source, a rectifier, and then a capacitor C beside the load.",
      draw: circuit,
    },
    wave: {
      label:
        "The humps of a full wave rectifier, dashed, and the voltage of the capacitor. It rises with a hump up to the peak, and then falls slowly until the next hump gets higher.",
      draw: [
        graph({
          ...wave,
          curves: [
            {
              f: (t) => smooth.hump(t),
              dashed: true,
              tone: "soft",
              part: "humps",
            },
          ],
        }),
        cap(wave),
        line(90, high, 640, high, { part: "ripple", dashed: true, only: true }),
        line(90, low, 640, low, { part: "ripple", dashed: true, only: true }),
        text(646, (high + low) / 2, "V_r", {
          part: "ripple",
          at: "start",
          only: true,
        }),
        path(
          `M${firstPeak} ${high + 6}V352M${nextPeak} ${high + 6}V352M${firstPeak} 345H${nextPeak}`,
          { part: "time", dashed: true, only: true },
        ),
        text((firstPeak + nextPeak) / 2, 378, "1/f_r", {
          part: "time",
          only: true,
        }),
      ],
    },
    pulses: {
      label:
        "Above, the voltage of the capacitor. Below, the current of the diodes: short, high pulses, each just before a peak.",
      draw: [
        graph({
          ...above,
          yName: "v_o",
          curves: [{ f: (t) => smooth.hump(t), dashed: true, tone: "soft" }],
        }),
        cap(above),
        graph(pulses),
        stretches(smooth.all)
          .filter(({ on }) => on)
          .map(({ places }) => {
            // C dv/dt and the current of the load, with C as one.
            const now = (t: number) => 2 * Math.PI * slope(t) + 0.7;
            const start = places[0][0];
            const end = places.at(-1)![0];
            return through(
              pulses,
              [
                [start, 0],
                [start, Math.min(most, now(start))],
                ...places.map(([t]): [number, number] => [
                  t,
                  Math.max(0, Math.min(most, now(t))),
                ]),
                [end, 0],
              ],
              { part: "pulse", tone: "action" },
            );
          }),
      ],
    },
    design: {
      steps: [
        "Bridge and capacitor: $f_r = 100\\text{ Hz}$",
        "$V_r = 0.05 \\times 9 = 0.45$ V",
        "$C = \\dfrac{0.2}{100 \\times 0.45} = 4444$ µF. Take 4700 µF",
        "Peak: $9 + 0.2 + 1.4 = 10.6$ V. That is 7.5 V RMS",
        "Capacitor for 16 V, diodes with a PIV above 10.6 V",
      ],
    },
    filters: {
      head: ["Filter", "Good for"],
      rows: [
        ["Capacitor", "small currents, simple and cheap"],
        ["Coil and capacitor (LC)", "big currents"],
        ["Two capacitors and a coil (π)", "very little ripple"],
      ],
    },
    write: {
      steps: [
        "Transformer, bridge, $C$, load",
        "$V_r$ from the ripple that is allowed",
        "$C = \\dfrac{I_{dc}}{f_rV_r}$, then the next bigger one",
        "Back to the transformer, with $+1.4$ V",
        "Voltage of $C$, and PIV of the diodes",
      ],
    },
  },
  scenes: [
    {
      id: "fill",
      title: "Filling the gaps",
      lines: [
        {
          say: "After a full wave rectifier the voltage is DC, but it falls to zero a hundred times a second. Most electronics can't work with that.",
          cue: "wave:humps",
        },
        {
          say: "So put a capacitor beside the load. When a hump comes, it fills up to the peak.",
          cue: "circuit:cap,fill",
        },
        {
          say: "Then the hump falls below the capacitor, and the diodes switch off. Now the capacitor feeds the load alone, and empties slowly.",
          cue: "circuit:cap,load,feed",
        },
        {
          say: "Just before the next peak, the hump is higher again and fills it up. The small wave that is left is called the ripple.",
          cue: "wave:charge,fall,ripple",
        },
      ],
      stop: {
        question: "When do the diodes conduct, once the capacitor is filled?",
        choices: [
          "All the time, but with less current",
          "Only while the capacitor feeds the load",
          "Only for a short time before each peak",
          "Never again, because it is full",
        ],
        answer: 2,
        because:
          "A diode is on only while the hump is higher than the capacitor. That is just before the peak.",
      },
    },
    {
      id: "ripple",
      title: "How big is the ripple?",
      lines: [
        {
          say: "From one peak to the next, the load takes away a charge: its current times this time.",
          cue: "wave:time,fall",
          formula: "\\Delta Q = I_{dc} \\times \\dfrac{1}{f_r}",
        },
        {
          say: "The capacitor gives this charge. So its voltage falls by the charge over the capacitance, and that is the ripple.",
          cue: "wave:ripple,fall",
          formula: "V_r = \\dfrac{\\Delta Q}{C} = \\dfrac{I_{dc}}{f_rC}",
        },
        {
          say: "The ripple frequency is a hundred hertz after a full wave rectifier, and fifty after a half wave one.",
          cue: "wave:time",
          formula: "f_r = 2f \\text{ or } f",
        },
        {
          say: "The DC voltage lies in the middle, half a ripple below the peak.",
          cue: "wave:ripple,charge,fall",
          formula: "V_{dc} = V_m - \\dfrac{V_r}{2}",
        },
        {
          say: "The ripple in percent compares it with the DC voltage. Some books take the RMS value, which is three and a half times smaller. So say which one you use.",
          cue: "wave:ripple,charge,fall",
          formula:
            "\\dfrac{V_r}{V_{dc}} \\quad\\text{or}\\quad \\dfrac{V_r}{2\\sqrt3\\,V_{dc}}",
        },
      ],
      stop: {
        question:
          "A load takes 0.2 A after a bridge on 50 Hz mains. $C$ is 1000 µF. How big is the ripple, from peak to peak?",
        say: "A load takes zero point two amperes, after a bridge on fifty hertz mains. The capacitor has one thousand microfarads. How big is the ripple, from peak to peak?",
        choices: ["4 V", "2 V", "0.2 V", "1 V"],
        answer: 1,
        because:
          "$V_r = \\dfrac{0.2}{100 \\times 0.001} = 2$ V. With 50 Hz you would get 4 V, but a bridge gives 100 humps a second.",
      },
    },
    {
      id: "price",
      title: "The price",
      lines: [
        {
          say: "Why not take a huge capacitor? The diodes then conduct for a very short time, and have to bring the whole charge. So their current comes in high pulses.",
          cue: "pulses:pulse",
          formula: "",
        },
        {
          say: "And after a single diode, the PIV doubles. The capacitor holds plus V m, while the source swings to minus V m.",
          text: "And after a single diode, the PIV doubles. The capacitor holds $+V_m$, while the source swings to $-V_m$.",
          cue: "circuit:cap,rectifier",
          formula: "\\text{half wave: PIV} \\ge 2V_m",
        },
      ],
    },
    {
      id: "design",
      title: "A design",
      lines: [
        {
          say: "Now design a supply: nine volts and two hundred milliamperes from the mains, with five percent ripple. The current is small, so a capacitor is enough.",
          cue: "design:1",
          formula: "",
        },
        {
          say: "Five percent of nine volts is the ripple from peak to peak.",
          cue: "design:2",
        },
        {
          say: "Put it into the formula, and take the next bigger size that you can buy.",
          cue: "design:3",
        },
        {
          say: "The transformer has to give the DC voltage, half the ripple, and two diode drops. Divide by the root of two.",
          cue: "design:4",
        },
        {
          say: "Last, choose parts that can hold the voltage, with some room.",
          cue: "design:5",
        },
        {
          say: "For big currents a coil in the line helps, because it doesn't let the current change fast.",
          cue: "filters",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the whole chain, from the transformer to the load.",
          cue: "write:1",
        },
        {
          say: "Turn the percent into volts. If no current is given, choose one, and say so.",
          cue: "write:2",
        },
        { say: "Then the capacitor.", cue: "write:3" },
        {
          say: "Then go back to the transformer, and add the diode drops.",
          cue: "write:4",
        },
        { say: "Last, write what each part has to hold.", cue: "write:5" },
      ],
    },
  ],
  practice: (rand) => {
    const milli = rand.of([50, 100, 150, 250]);
    const micro = rand.of([470, 1000, 2200]);
    const ripple = (milli * 1000) / (100 * micro);
    const volts = rand.of([6, 12, 24]);
    const percent = rand.of([2, 4, 5]);
    const amps = rand.of([0.12, 0.3, 0.6]);
    const swing = (volts * percent) / 100;
    const farads = (amps / (100 * swing)) * 1e6;
    const rms = rand.of([9, 12, 15]);
    const wiggle = rand.of([0.6, 1, 1.4]);
    const peak = rms * Math.SQRT2 - 1.4;
    return [
      number(
        `A bridge on 50 Hz mains feeds a load of ${milli} mA. The filter capacitor has ${micro} µF. How big is the ripple from peak to peak, in V?`,
        ripple,
        "V",
        `$V_r = \\dfrac{I_{dc}}{f_rC} = \\dfrac{${milli / 1000}}{100 \\times ${micro} \\times 10^{-6}} = ${tidy(ripple)}$ V.`,
      ),
      number(
        `A supply after a bridge on 50 Hz mains gives ${volts} V and ${amps} A. Its ripple from peak to peak may be ${percent}%. Which capacitance is needed at least, in µF?`,
        farads,
        "µF",
        `$V_r = ${percent}\\%$ of ${volts} V $= ${tidy(swing)}$ V. Then $C = \\dfrac{${amps}}{100 \\times ${tidy(swing)}} = ${tidy(farads, 0)}$ µF.`,
      ),
      number(
        `A transformer gives ${rms} V RMS to a bridge of silicon diodes with a capacitor. The ripple is ${wiggle} V from peak to peak. How big is $V_{dc}$?`,
        peak - wiggle / 2,
        "V",
        `Peak: $\\sqrt2 \\times ${rms} - 1.4 = ${tidy(peak)}$ V. Half of the ripple below it: ${tidy(peak - wiggle / 2)} V.`,
      ),
      sort(
        rand,
        "Does this make the ripple bigger or smaller?",
        {
          Smaller: [
            "A bigger capacitor",
            "A bridge in place of a single diode",
          ],
          Bigger: [
            "A load that takes more current",
            "Mains with 50 Hz in place of 60 Hz",
          ],
        },
        "$V_r = I_{dc}/(f_rC)$. More current makes it bigger, more frequency and more capacitance make it smaller.",
      ),
      order(
        rand,
        "The filter capacitor is filled, and a peak has just passed. What happens next?",
        [
          "The hump falls below the voltage of the capacitor",
          "The diodes switch off",
          "The capacitor feeds the load, and its voltage falls slowly",
          "The next hump gets higher, and fills it again",
        ],
        "The diodes compare all the time: they conduct only while the source is higher.",
      ),
      choice(
        rand,
        "Why does a very big filter capacitor stress the diodes?",
        [
          "They conduct for a shorter time, so the pulses are higher",
          "They conduct all the time, so they never cool down",
          "Its voltage is higher than the peak of the source",
          "It makes the load take more current",
        ],
        "The charge that the load takes stays the same. In a shorter time it needs a higher current.",
      ),
      choice(
        rand,
        "A half wave rectifier gets a filter capacitor. The peak of the source is 17 V. Which reverse voltage does its diode see?",
        ["About 34 V", "About 17 V", "About 12 V", "About 8.5 V"],
        "The capacitor stays near +17 V, and the source goes down to −17 V. Together that is 34 V.",
      ),
    ];
  },
  written: [
    (rand) => {
      const amps = rand.of([0.15, 0.25, 0.4]);
      const percent = rand.of([4, 5]);
      const volts = 18;
      const swing = (volts * percent) / 100;
      const farads = (amps / (100 * swing)) * 1e6;
      const size = [2200, 3300, 4700, 6800, 10000].find((c) => c >= farads)!;
      const peak = volts + swing / 2 + 1.4;
      return {
        ask: `A controller needs ${volts} V DC and ${amps} A from the 230 V, 50 Hz mains. The ripple from peak to peak may be ${percent}%. Choose a rectifier and a filter, draw the circuit, and calculate the parts.`,
        guide: [
          [
            1,
            "Transformer, bridge rectifier and capacitor filter, with a reason: small current, no centre tap needed",
          ],
          [1, "The complete circuit with the load"],
          [
            1,
            `$V_r = ${percent / 100} \\times ${volts} = ${tidy(swing)}$ V, and $f_r = 2 \\times 50 = 100$ Hz`,
          ],
          [
            1,
            `$C = \\dfrac{${amps}}{100 \\times ${tidy(swing)}} = ${tidy(farads, 0)}$ µF, so ${size} µF`,
          ],
          [
            1,
            `Peak of the second coil: $${volts} + ${tidy(swing / 2)} + 1.4 = ${tidy(peak)}$ V, so ${tidy(peak / Math.SQRT2, 1)} V RMS`,
          ],
          [
            1,
            `Ratings: the capacitor for 25 V or more, the diodes with a PIV above ${tidy(peak, 1)} V`,
          ],
        ],
      };
    },
    () => ({
      ask: "Explain with a drawing how a capacitor makes the output of a full wave rectifier smooth. Derive the ripple voltage.",
      guide: [
        [
          1,
          "Drawing: the humps dashed, and the capacitor voltage that falls slowly between the peaks",
        ],
        [
          1,
          "It charges up to the peak while a diode conducts. Then the diodes are off, and it feeds the load",
        ],
        [
          1,
          "Between two peaks the load takes $\\Delta Q = I_{dc}/f_r$. Here the short charging time is left out",
        ],
        [1, "So $V_r = \\Delta Q/C = \\dfrac{I_{dc}}{f_rC}$, with $f_r = 2f$"],
      ],
    }),
  ],
  past: {
    test: ["4ffcfeeb-d73e-40b7-bab0-fe360a601a9f"],
    final: ["8122a030-3847-41df-b074-192e9e409d72"],
  },
};
export default lesson;
