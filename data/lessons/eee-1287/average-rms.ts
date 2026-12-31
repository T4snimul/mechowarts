import { graph, line, path, placeIn, resistor, text } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  battery,
  frameOf,
  hatch,
  mains,
  rad,
  tidy,
  waves,
} from "./parts-eee1287-b";

const sine = (degrees: number) => Math.sin(rad(degrees));
const wave = frameOf(400);
const square = {
  at: [130, 40, 490, 280] as [number, number, number, number],
  x: [0, 400] as [number, number],
  y: [0, 1.1] as [number, number],
};
const pulse = (top: number) => ({
  at: [100, 50, 520, 270] as [number, number, number, number],
  x: [0, 4.4] as [number, number],
  y: [0, top] as [number, number],
});

/** Flat for the first part of a period, then a slope down, then nothing. */
function shape(peak: string, marks: [string, string, string], part = "wave") {
  const frame = pulse(7);
  const place = placeIn(frame);
  const at = (x: number, y: number) => place(x, y).join(" ");
  return [
    graph({
      ...frame,
      yName: "v",
      xName: "t",
      xMarks: marks.map((name, i): [number, string] => [i + 1, name]),
      yMarks: [[6, peak]],
    }),
    path(`M${at(0, 6)}L${at(1, 6)}`, { part: `${part} flat`, tone: "action" }),
    path(`M${at(1, 6)}L${at(2, 0)}`, { part: `${part} slope`, tone: "action" }),
    path(`M${at(2, 0)}L${at(3, 0)}`, { part: `${part} zero`, tone: "action" }),
    path(`M${at(3, 0)}L${at(3, 6)}L${at(4, 6)}L${at(4.3, 4.2)}`, {
      part: "next",
      tone: "action",
      dashed: true,
    }),
  ];
}

const lesson: Lesson = {
  id: "average-rms",
  course: "EEE 1287",
  title: "Average, RMS and form factor of a wave",
  topics: ["Average and effective values of sinusoids"],
  asked:
    "In four of nine finals for 4 or 5 marks, and in two class tests for 5 and 10: find the average or the RMS value of a drawn wave, or derive both for a sine.",
  recap: "write",
  stages: {
    sine: {
      label:
        "One cycle of a sine with the peak V m. The hatched area above the axis is as large as the one below it. A dashed line shows the average of the positive half, at 0.637 of the peak.",
      draw: [
        waves(
          wave,
          [{ f: sine, tone: "action", to: 360 }],
          [
            [180, "T/2"],
            [360, "T"],
          ],
        ),
        hatch(placeIn(wave), sine, 0, 180, 18, { part: "plus" }),
        hatch(placeIn(wave), sine, 180, 360, 18, { part: "minus" }),
        path(
          `M${placeIn(wave)(0, 0.637).join(" ")}L${placeIn(wave)(180, 0.637).join(" ")}`,
          { part: "average", dashed: true },
        ),
        text(326, 104, "0.637 V_m", { part: "average", at: "start" }),
        text(192, 38, "V_m", { part: "peak" }),
      ],
    },
    heat: {
      label:
        "Two equal resistors of 8 ohms. The left one is on a battery of 10 volts. The right one is on an AC source with a peak of 14.1 volts. Both get equally hot.",
      draw: [
        battery(110, 90, 210, "", { down: true, other: true, part: "dc" }),
        path("M110 90H240M110 300H240", { part: "dc" }),
        resistor(240, 90, 210, "8 Ω", { down: true, part: "dc hot" }),
        mains(460, 90, 210, "", { part: "ac", tone: "action" }),
        path("M460 90H590M460 300H590", { part: "ac", tone: "action" }),
        resistor(590, 90, 210, "8 Ω", { down: true, part: "ac hot" }),
        text(175, 360, "10 V DC", { part: "dc" }),
        text(525, 360, "AC, peak 14.1 V", { part: "ac", tone: "action" }),
      ],
    },
    squared: {
      label:
        "The square of the sine. It never goes below zero, and swings between zero and V m squared. Its mean is exactly half of that: the hills above the line fill the valleys below it.",
      draw: [
        graph({
          ...square,
          yName: "v^2",
          yMarks: [
            [1, "V_m^2"],
            [0.5, "V_m^2/2"],
          ],
          xMarks: [
            [180, "T/2"],
            [360, "T"],
          ],
          curves: [
            { f: (a) => sine(a) ** 2, to: 360, tone: "action", part: "square" },
          ],
        }),
        line(...placeIn(square)(0, 0.5), ...placeIn(square)(360, 0.5), {
          part: "mean",
          dashed: true,
        }),
        [90, 270].map((middle) =>
          path(
            Array.from({ length: 9 }, (_, i) => {
              const a = middle - 40 + i * 10;
              const [x, y] = placeIn(square)(a, sine(a) ** 2);
              const [, half] = placeIn(square)(a, 0.5);
              return half - y < 6 ? "" : `M${x} ${half - 3}V${y}`;
            }).join(""),
            { part: "mean", tone: "soft" },
          ),
        ),
      ],
    },
    pulse: {
      label:
        "A voltage that repeats every 3 milliseconds. It is 6 volts in the first millisecond, falls in a straight line to zero in the second, and stays zero in the third.",
      draw: shape("6 V", ["1", "2", "3 ms"]),
    },
    pieces: {
      head: ["Piece", "$\\int v\\,dt$", "$\\int v^2\\,dt$"],
      rows: [
        ["Flat, 6 V", "$6 \\times 1 = 6$", "$6^2 \\times 1 = 36$"],
        [
          "Slope, 6 V to 0",
          "$\\tfrac12 \\times 6 = 3$",
          "$\\tfrac13 \\times 36 = 12$",
        ],
        ["Zero", "0", "0"],
        ["Mean over 3 ms", "$9/3 = 3$", "$48/3 = 16$"],
      ],
    },
    table: {
      head: ["Wave", "Average of a half cycle", "RMS"],
      rows: [
        ["Sine", "$0.637V_m$", "$V_m/\\sqrt2 = 0.707V_m$"],
        ["Square", "$V_m$", "$V_m$"],
        ["Triangle", "$0.5V_m$", "$V_m/\\sqrt3 = 0.577V_m$"],
      ],
    },
    write: {
      steps: [
        "Average: area of one period over $T$",
        "$V_{rms} = \\sqrt{\\dfrac1T\\int_0^T v^2\\,dt}$",
        "Flat piece: $V^2t$. Slope to zero: $\\tfrac13V^2t$",
        "Sine: $V_{av} = \\dfrac{2V_m}{\\pi}$, $V_{rms} = \\dfrac{V_m}{\\sqrt2}$",
        "Form factor: RMS / average. Crest factor: peak / RMS",
      ],
    },
  },
  scenes: [
    {
      id: "average",
      title: "The average",
      lines: [
        {
          say: "How big is a voltage that changes all the time? First try the average: the area under the wave, divided by the time.",
          cue: "sine",
          formula: "V_{av} = \\dfrac1T\\int_0^T v\\,dt",
        },
        {
          say: "For a whole cycle of a sine, this is useless. The area below the axis takes away the area above it, and zero is left.",
          cue: "sine:plus,minus",
          formula: "V_{av} = 0",
        },
        {
          say: "So we take the average of one half cycle.",
          cue: "sine:plus",
          formula:
            "V_{av} = \\dfrac1\\pi\\int_0^\\pi V_m\\sin\\theta\\,d\\theta",
        },
        {
          say: "The integral of the sine from zero to pi is two. So the average is two over pi times the peak.",
          cue: "sine:average,peak",
          formula: "V_{av} = \\dfrac{2V_m}{\\pi} = 0.637V_m",
        },
      ],
    },
    {
      id: "rms",
      title: "The effective value",
      lines: [
        {
          say: "But what we really care about is what the voltage can do. So let AC and DC heat the same resistor.",
          cue: "heat",
          formula: "",
        },
        {
          say: "The DC voltage that makes the same heat is the effective value of the AC. This is its physical meaning.",
          cue: "heat:dc,hot",
          formula: "P = \\dfrac{V_{rms}^2}{R}",
        },
        {
          say: "Heat goes with the square of the voltage. So square the wave. Now nothing is negative any more.",
          cue: "squared:square",
          formula: "p = \\dfrac{v^2}{R}",
        },
        {
          say: "Take the mean of the squares. For a sine it is exactly half, because the hills would fill the valleys.",
          cue: "squared:mean",
          formula: "\\dfrac1T\\int_0^T v^2\\,dt = \\dfrac{V_m^2}{2}",
        },
        {
          say: "Then take the root. Root, mean, square: that is what RMS stands for, read from the end.",
          cue: "squared:mean",
          formula: "V_{rms} = \\dfrac{V_m}{\\sqrt2} = 0.707V_m",
        },
      ],
      stop: {
        question: "The mains have 230 V RMS. How high is the peak?",
        say: "The mains have two hundred and thirty volts RMS. How high is the peak?",
        choices: ["163 V", "230 V", "325 V", "361 V"],
        answer: 2,
        because:
          "$V_m = \\sqrt2 \\times 230 = 325$ V. Voltmeters and name plates always give the RMS value.",
      },
    },
    {
      id: "pieces",
      title: "A wave made of pieces",
      lines: [
        {
          say: "Exams draw a wave like this one. Find its period first: it repeats after three milliseconds.",
          cue: "pulse:wave,next",
          formula: "T = 3\\text{ ms}",
        },
        {
          say: "Then go piece by piece. For the average, add the areas. Here the average is three volts.",
          cue: "pieces:4",
          formula: "V_{av} = \\dfrac{6 + 3}{3} = 3\\text{ V}",
        },
        {
          say: "For the RMS value, a flat piece gives its square times its time.",
          cue: "pulse:flat",
          formula: "6^2 \\times 1 = 36",
        },
        {
          say: "A straight slope that starts or ends at zero gives one third of that.",
          cue: "pulse:slope",
          formula: "\\tfrac13 \\times 6^2 \\times 1 = 12",
        },
        {
          say: "Add them, divide by the period, and take the root. The RMS value is four volts.",
          cue: "pieces:4",
          formula: "V_{rms} = \\sqrt{\\dfrac{36 + 12}{3}} = 4\\text{ V}",
        },
      ],
      stop: {
        question:
          "A current is 5 A for half of the time and −5 A for the other half. How big is its RMS value?",
        say: "A current is plus five amperes for half of the time, and minus five for the other half. How big is its RMS value?",
        choices: ["0 A", "2.5 A", "3.54 A", "5 A"],
        answer: 3,
        because:
          "Its square is always 25, so the mean is 25 and the root is 5 A. A resistor gets as hot as with 5 A of DC. The average is zero.",
      },
    },
    {
      id: "factors",
      title: "Two numbers for the shape",
      lines: [
        {
          say: "The form factor says how peaky a wave is: the RMS value divided by the average.",
          cue: "table:1",
          formula: "\\text{form factor} = \\dfrac{0.707V_m}{0.637V_m} = 1.11",
        },
        {
          say: "The crest factor, or peak factor, is the peak divided by the RMS value. Insulation has to stand the peak.",
          cue: "table:1",
          formula: "\\text{crest factor} = \\dfrac{V_m}{0.707V_m} = 1.414",
        },
        {
          say: "Other waves have other values. For a square wave, both factors are one.",
          cue: "table:3",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Average: the area of one period, divided by the period.",
          cue: "write:1",
        },
        {
          say: "RMS: square it, take the mean, then the root.",
          cue: "write:2",
        },
        {
          say: "A flat piece gives its square times its time. A slope gives a third.",
          cue: "write:3",
        },
        {
          say: "Know the results for a sine, and the two factors.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const peak = rand.of([50, 120, 170, 311]);
    const half = rand.of([20, 40, 90]);
    const high = rand.of([8, 12, 20]);
    const [on, period] = rand.of([
      [1, 4],
      [2, 5],
      [3, 10],
    ]);
    const saw = rand.of([6, 9, 15]);
    const ohms = rand.of([2, 5, 10]);
    const [rms, average] = rand.of([
      [6, 4],
      [10, 8],
      [9, 6],
    ]);
    return [
      number(
        `A sine voltage has a peak of ${peak} V. How big is its RMS value, in V?`,
        peak / Math.SQRT2,
        "V",
        `$V_{rms} = ${peak}/\\sqrt2 = ${tidy(peak / Math.SQRT2, 1)}$ V.`,
      ),
      number(
        `A sine current has a peak of ${half} A. How big is its average over a positive half cycle, in A?`,
        (2 * half) / Math.PI,
        "A",
        `$I_{av} = \\dfrac{2 \\times ${half}}{\\pi} = ${tidy((2 * half) / Math.PI, 1)}$ A. Over the whole cycle it is zero.`,
      ),
      number(
        `A voltage is ${high} V for ${on} ms and then zero, and it repeats every ${period} ms. How big is its RMS value, in V?`,
        high * Math.sqrt(on / period),
        "V",
        `$V_{rms} = \\sqrt{\\dfrac{${high}^2 \\times ${on}}{${period}}} = ${tidy(high * Math.sqrt(on / period))}$ V.`,
      ),
      number(
        `A current climbs in a straight line from 0 to ${saw} A, drops to 0 at once, and starts again. It flows through ${ohms} Ω. How big is the average power, in W?`,
        (saw ** 2 / 3) * ohms,
        "W",
        `The slope lasts the whole period, so $I_{rms}^2 = \\tfrac13 \\times ${saw}^2 = ${tidy(saw ** 2 / 3)}$. Then $P = I_{rms}^2R = ${tidy((saw ** 2 / 3) * ohms)}$ W.`,
      ),
      number(
        `A wave has an RMS value of ${rms} V and an average of ${average} V. How big is its form factor?`,
        rms / average,
        "",
        `RMS over average: $${rms}/${average} = ${tidy(rms / average)}$. The peak is only needed for the crest factor.`,
      ),
      order(
        rand,
        "Find the RMS value of a wave that is drawn in straight pieces. Put the steps in order.",
        [
          "Find the period, where the wave repeats",
          "Write each piece in this period as a function of time",
          "Square them and integrate over one period",
          "Divide by the period",
          "Take the square root",
        ],
        "Square, mean, root. When you take the root earlier, a wrong number comes out.",
      ),
      sort(
        rand,
        "Average over a full cycle, or RMS value?",
        {
          Average: [
            "Zero for every pure sine",
            "Area under the wave over the period",
          ],
          "RMS value": [
            "Tells how much heat a resistor gets",
            "Never negative, because of the square",
            "What the name plate of a lamp gives",
          ],
        },
        "Only the squares count for heat. So the RMS value is what we use for power.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define the average and the RMS value of an AC wave. Derive both for $v = V_m\\sin\\theta$, and find the form factor.",
      guide: [
        [
          1,
          "Average: the mean of all values over the time taken. For a sine it is taken over a half cycle, because a whole cycle gives zero",
        ],
        [1, "RMS: the DC value that makes the same heat in the same resistor"],
        [
          1,
          "$V_{av} = \\dfrac1\\pi\\int_0^\\pi V_m\\sin\\theta\\,d\\theta = \\dfrac{V_m}{\\pi}[-\\cos\\theta]_0^\\pi = \\dfrac{2V_m}{\\pi}$",
        ],
        [
          2,
          "$V_{rms}^2 = \\dfrac{1}{2\\pi}\\int_0^{2\\pi}V_m^2\\,\\dfrac{1 - \\cos2\\theta}{2}\\,d\\theta = \\dfrac{V_m^2}{2}$, so $V_{rms} = \\dfrac{V_m}{\\sqrt2}$",
        ],
        [1, "Form factor $= 0.707/0.637 = 1.11$"],
      ],
    }),
    (rand) => {
      const peak = rand.of([9, 12, 15]);
      const each = rand.of([2, 4]);
      const ohms = rand.of([4, 5]);
      const flat = peak ** 2 * each;
      const rms = (2 * peak) / 3;
      return {
        ask: `A voltage repeats every ${3 * each} s. From 0 to ${each} s it is ${peak} V. From ${each} s to ${2 * each} s it falls in a straight line to zero, and then it stays zero until ${3 * each} s. Draw it, and find its average and RMS value. How much power does it give to a ${ohms} Ω resistor?`,
        guide: [
          [1, `The wave drawn, with the period $T = ${3 * each}$ s`],
          [
            1,
            `$V_{av} = \\dfrac{${peak} \\times ${each} + \\tfrac12 \\times ${peak} \\times ${each}}{${3 * each}} = ${tidy(peak / 2)}$ V`,
          ],
          [
            2,
            `Squares: the flat piece gives $${peak}^2 \\times ${each} = ${flat}$, the slope a third of it, ${tidy(flat / 3)}`,
          ],
          [
            1,
            `$V_{rms} = \\sqrt{\\dfrac{${flat} + ${tidy(flat / 3)}}{${3 * each}}} = ${tidy(rms)}$ V`,
          ],
          [
            1,
            `$P = \\dfrac{V_{rms}^2}{R} = \\dfrac{${tidy(rms)}^2}{${ohms}} = ${tidy(rms ** 2 / ohms)}$ W`,
          ],
        ],
        figure: {
          label: `${peak} volts for ${each} seconds, a slope to zero, and zero up to ${3 * each} seconds.`,
          draw: shape(`${peak} V`, [`${each}`, `${2 * each}`, `${3 * each} s`]),
        },
      };
    },
  ],
  past: {
    test: [
      "f55dd4e8-f75c-4262-b389-2e6724b67986",
      "8ee48e49-934b-4992-b085-8743041bd1de",
    ],
    final: [
      "b40f2198-d293-436f-bfc5-289792ee018e",
      "0a447395-2e4a-41fd-a6f2-b50fcb08f47c",
      "71caa225-1f43-47d3-97bd-80fc5f8ebaa1",
      "7ac4abb0-feed-4952-8418-22406a68773e",
      "aa10516e-da1a-462f-8390-bf0486cb74d4",
    ],
  },
};
export default lesson;
