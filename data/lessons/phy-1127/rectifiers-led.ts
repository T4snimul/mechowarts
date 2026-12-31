import {
  dot,
  graph,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  battery,
  diode,
  electron,
  filtered,
  hole,
  mains,
  sign,
  sine,
  slanted,
  through,
} from "../eee-2187/parts-diodes";
import { led, photon, tidy } from "./parts-phy1127-c";

/** Two periods of a wave, with one curve for each half of it. */
const waves = (
  at: [number, number, number, number],
  f: (t: number) => number,
  name: string,
  own = "",
): Draw =>
  graph({
    at,
    x: [0, 2],
    y: [-1.2, 1.2],
    yName: name,
    curves: [0, 0.5, 1, 1.5].map((from) => ({
      f,
      from,
      to: from + 0.5,
      part: `${from % 1 ? "minus" : "plus"} ${own}`.trim(),
      tone: from % 1 ? ("ink" as const) : ("action" as const),
    })),
  });

const halfWave: Draw = [
  mains(60, 110, 200, { part: "source" }),
  diode(60, 110, 200, "D", { part: "diode" }),
  resistor(260, 110, 200, "R_L", { down: true, part: "load" }),
  line(60, 310, 260, 310),
  path("M60 110H260V310H60", { part: "flow", only: true, moves: true }),
];

const [top, side] = [
  [330, 40],
  [470, 200],
] as const;
const bridge: Draw = [
  mains(70, 40, 320, { part: "source" }),
  path("M70 40H330M70 360H330", { part: "source" }),
  sign(38, 150, true, { part: "one" }, 9),
  sign(38, 250, false, { part: "one" }, 9),
  slanted([330, 40], [470, 200], { part: "one" }),
  slanted([190, 200], [330, 360], { part: "one" }),
  slanted([330, 360], [470, 200], { part: "two" }),
  slanted([190, 200], [330, 40], { part: "two" }),
  text(424, 92, "D_1", { part: "one", at: "start" }),
  text(424, 308, "D_2", { part: "two", at: "start" }),
  text(236, 308, "D_3", { part: "one", at: "end" }),
  text(236, 92, "D_4", { part: "two", at: "end" }),
  dot(top[0], top[1]),
  dot(330, 360),
  dot(side[0], side[1]),
  dot(190, 200),
  // The load hangs outside, so that the diamond stays easy to read.
  path("M470 200H610", { part: "load" }),
  path("M190 200V396H610V350", { part: "load" }),
  resistor(610, 200, 150, "", { down: true, part: "load" }),
  text(582, 275, "R_L", { part: "load", at: "end" }),
  sign(640, 226, true, { part: "load" }, 9),
  sign(640, 326, false, { part: "load" }, 9),
  path("M70 40H330L470 200H610V396H190V200L330 360H70", {
    part: "flow1",
    only: true,
    moves: true,
  }),
  path("M70 360H330L470 200H610V396H190V200L330 40H70", {
    part: "flow2",
    only: true,
    moves: true,
  }),
];

const smooth: Graph = { at: [70, 60, 540, 260], x: [0, 2], y: [0, 1.15] };
const voltage = filtered(0.35, 2);

const lesson: Lesson = {
  id: "rectifiers-led",
  course: "Phy 1127",
  title: "Rectifiers and light emitting diodes",
  topics: ["Rectifiers", "LED"],
  asked:
    "The bank has no question of this course. From the syllabus, expect the circuit and the waves of a half or full wave rectifier, and how an LED gives light, for 3 to 5 marks.",
  recap: "write",
  stages: {
    half: {
      label:
        "Left, an AC source, a diode and a load in one loop. Right, the input is a sine wave, and the output has only its positive halves.",
      draw: [
        halfWave,
        waves([400, 50, 240, 120], sine(1), "v_i"),
        waves([400, 250, 240, 120], (t) => Math.max(0, sine(1)(t)), "v_o"),
      ],
    },
    bridge: {
      label:
        "A bridge of four diodes in a diamond. The source is at the upper and the lower corner. The right corner is plus and the left one is minus, and the load lies between them.",
      draw: bridge,
    },
    full: {
      label:
        "Above, a sine wave. Below, the output of a full wave rectifier: the negative halves are turned up, so two humps come in each period.",
      draw: [
        waves([100, 40, 500, 140], sine(1), "v_i"),
        waves([100, 230, 500, 140], (t) => Math.abs(sine(1)(t)), "v_o"),
        path("M100 262.8H600", {
          part: "mean",
          only: true,
          dashed: true,
          tone: "action",
        }),
        text(616, 263, "V_{dc}", {
          part: "mean",
          only: true,
          tone: "action",
          at: "start",
          small: true,
        }),
      ],
    },
    smooth: {
      label:
        "The humps of a full wave rectifier, dashed, and above them the voltage of a capacitor. It follows each hump up to the peak, and then falls slowly until the next one. The small up and down is the ripple.",
      draw: [
        graph({
          ...smooth,
          curves: [
            { f: voltage.hump, dashed: true, tone: "soft", part: "humps" },
          ],
          yName: "v_o",
        }),
        through(
          smooth,
          voltage.all.map(({ t, v }) => [t, v]),
          { part: "cap", tone: "action" },
        ),
        text(340, 362, "capacitor beside the load", { part: "cap" }),
      ],
    },
    compare: {
      head: ["", "Half", "Bridge"],
      rows: [
        ["Diodes", "1", "4"],
        ["$V_{dc}$", "$V_m/\\pi$", "$2V_m/\\pi$"],
        ["Best efficiency", "40.6%", "81.2%"],
        ["Ripple factor", "1.21", "0.48"],
        ["Ripple at", "50 Hz", "100 Hz"],
        ["PIV", "$V_m$", "$V_m$"],
      ],
    },
    light: {
      label:
        "The bands at the junction of an LED. An electron above falls into a hole below, over the gap E g, and a photon leaves.",
      draw: [
        path("M60 100H480M60 290H480"),
        text(80, 62, "conduction band", { at: "start", small: true }),
        text(80, 330, "valence band", { at: "start", small: true }),
        [300, 350, 400, 450].map((x) =>
          electron(x, 84, { part: "electrons", tone: "action" }),
        ),
        [300, 350, 400, 450].map((x) => hole(x, 306, { part: "holes" })),
        path("M375 104V286m-7 -12l7 12l7 -12", { part: "fall" }),
        photon(400, 195, 550, 195, { part: "photon", tone: "action" }, 4, 11),
        text(610, 195, "light", { part: "photon", tone: "action" }),
        path("M150 106V284m-7 -12l7 12l7 -12M143 118l7 -12l7 12", {
          part: "gap",
        }),
        text(172, 195, "E_g", { part: "gap", at: "start" }),
      ],
    },
    colours: {
      head: ["Colour", "$\\lambda$", "$E_g$", "$V_F$ about"],
      rows: [
        ["infrared", "940 nm", "1.32 eV", "1.2 V"],
        ["red", "630 nm", "1.97 eV", "2 V"],
        ["green", "530 nm", "2.34 eV", "2.2 to 3 V"],
        ["blue", "465 nm", "2.67 eV", "3 V"],
      ],
    },
    drive: {
      label:
        "Five volts, a resistor R and an LED in one loop. Two small arrows show the light of the LED.",
      draw: [
        battery(130, 80, 250, "5 V", {
          down: true,
          other: true,
          part: "supply",
        }),
        resistor(130, 80, 360, "R", { part: "r" }),
        led(490, 80, 250, { down: true, part: "led", tone: "action" }),
        line(130, 330, 490, 330),
        text(464, 205, "2 V", { part: "led", at: "end" }),
        path("M130 80H490V330H130", {
          part: "flow",
          only: true,
          moves: true,
        }),
      ],
    },
    write: {
      steps: [
        "Circuit, input wave, output wave",
        "Half: $V_{dc} = V_m/\\pi$. Full: $2V_m/\\pi$",
        "$V_m = \\sqrt{2}\\,V_{rms}$",
        "A capacitor fills the gaps",
        "LED: electron meets hole, $\\lambda \\approx 1240/E_g$ nm",
        "$R = \\dfrac{V_S - V_F}{I}$",
      ],
    },
  },
  scenes: [
    {
      id: "half",
      title: "One diode",
      lines: [
        {
          say: "The mains push the current to and fro, fifty times a second. A phone needs current in one direction only.",
          cue: "half:source",
        },
        {
          say: "A diode is a one way street, so put it in the line. In the positive half it conducts, and the load gets the wave.",
          cue: "half:diode,flow,plus",
        },
        {
          say: "In the negative half it blocks, and the load gets nothing. This is a half wave rectifier.",
          cue: "half:diode,minus",
        },
        {
          say: "Its average is only about a third of the peak. We leave out the small voltage of the diode here.",
          cue: "half:load,plus",
          formula: "V_{dc} = \\dfrac{V_m}{\\pi} = 0.318\\,V_m",
        },
      ],
    },
    {
      id: "full",
      title: "Four diodes",
      lines: [
        {
          say: "Half of the wave is thrown away. A bridge of four diodes uses both halves.",
          cue: "bridge:one,two",
          formula: "",
        },
        {
          say: "When the upper end is plus, D one and D three conduct. The current goes down through the load.",
          text: "When the upper end is plus, $D_1$ and $D_3$ conduct. The current goes down through the load.",
          cue: "bridge:one,load,flow1",
        },
        {
          say: "Then the source turns round, and the other two take over. In the load the current still goes down.",
          cue: "bridge:two,load,flow2",
        },
        {
          say: "So the negative halves are turned up, and the average doubles.",
          cue: "full:plus,minus,mean",
          formula: "V_{dc} = \\dfrac{2V_m}{\\pi} = 0.637\\,V_m",
        },
        {
          say: "Both waves still go up and down. A capacitor beside the load stores charge at the peak, and gives it back in the gaps.",
          cue: "smooth:humps,cap",
          formula: "",
        },
      ],
      stop: {
        question:
          "A bridge works on a wave with a peak of 20 V. Without a capacitor, what is the average output, with ideal diodes?",
        say: "A bridge works on a wave with a peak of twenty volts. Without a capacitor, what is the average output, with ideal diodes?",
        choices: ["6.4 V", "10 V", "14.1 V", "12.7 V"],
        answer: 3,
        because:
          "$2 \\times 20/\\pi = 12.7$ V. 6.4 V is that of a half wave rectifier, and 14.1 V is the effective value of the sine.",
      },
    },
    {
      id: "compare",
      title: "Side by side",
      lines: [
        {
          say: "The efficiency says how much of the power reaches the load as pure DC. The ripple factor says how much AC is left.",
          cue: "compare:4",
        },
        {
          say: "Watch the peak: a transformer of twelve volts gives the effective value. The peak is square root two times higher.",
          cue: "compare:2",
          formula: "V_m = \\sqrt{2} \\times 12 \\approx 17\\text{ V}",
        },
        {
          say: "And a blocking diode has to stand the full peak. This is its peak inverse voltage, or P I V.",
          cue: "compare",
          text: "And a blocking diode has to stand the full peak. This is its peak inverse voltage, or PIV.",
          formula: "",
        },
      ],
    },
    {
      id: "led",
      title: "A diode that shines",
      lines: [
        {
          say: "In forward bias electrons meet holes at the junction. Each electron falls into a hole and loses energy.",
          cue: "light:electrons,holes,fall",
        },
        {
          say: "In silicon this energy becomes heat. In gallium arsenide and similar crystals it leaves as light. That is an LED.",
          cue: "light:fall,photon",
        },
        {
          say: "The gap decides the colour. A wide gap gives a photon with much energy, so a short wave: blue.",
          cue: "light:gap,photon",
          formula:
            "\\lambda = \\dfrac{hc}{E_g} \\approx \\dfrac{1240}{E_g}\\text{ nm}",
        },
        {
          say: "The voltage follows the gap too. A red LED takes about two volts, a blue one about three.",
          cue: "colours",
          formula: "",
        },
        {
          say: "Like every diode it can't limit its own current, so it needs a resistor. Fifteen milliamperes from five volts take two hundred ohms.",
          cue: "drive:r,led,flow",
          formula: "R = \\dfrac{5 - 2}{15\\text{ mA}} = 200\\ \\Omega",
        },
      ],
      stop: {
        question: "Why does an ordinary silicon diode not shine?",
        choices: [
          "Its gap is so wide that the light is ultraviolet",
          "Its electrons never meet any holes",
          "It gives the energy to the crystal as heat",
          "It only works in reverse bias",
        ],
        answer: 2,
        because:
          "Silicon has an indirect gap. An electron can hardly make a photon there, so the crystal takes the energy as heat.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit and, below each other, the input and the output wave. All the rest follows from them.",
          cue: "write:1",
        },
        {
          say: "Give the average voltage, and take care that you use the peak.",
          cue: "write:3",
        },
        {
          say: "Say what the capacitor does.",
          cue: "write:4",
        },
        {
          say: "For the LED: recombination, a direct gap, the wavelength, and the resistor in front.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const peak = rand.of([10, 15, 25, 30]);
    const rms = rand.of([6, 9, 12, 24]);
    const gap = rand.of([1.43, 1.9, 2.3, 2.7]);
    const [name, drop] = rand.of([
      ["red", 2],
      ["blue", 3],
    ] as const);
    const supply = rand.of([5, 9, 12]);
    const milli = rand.of([10, 15, 20]);
    const ohms = ((supply - drop) / milli) * 1000;
    return [
      number(
        `A half wave rectifier gets a sine with a peak of ${peak} V. What is the average output voltage, with an ideal diode?`,
        peak / Math.PI,
        "V",
        `$V_m/\\pi = ${peak}/\\pi = ${tidy(peak / Math.PI)}$ V.`,
      ),
      number(
        `The transformer of a bridge rectifier gives ${rms} V effective. What is the average output without a capacitor, with ideal diodes?`,
        (2 * Math.SQRT2 * rms) / Math.PI,
        "V",
        `$V_m = \\sqrt{2} \\times ${rms} = ${tidy(Math.SQRT2 * rms)}$ V, and $2V_m/\\pi = ${tidy((2 * Math.SQRT2 * rms) / Math.PI)}$ V.`,
      ),
      number(
        `The crystal of an LED has a gap of ${gap} eV. What wavelength does it send out, in nm?`,
        1240 / gap,
        "nm",
        `$1240/${gap} = ${tidy(1240 / gap, 0)}$ nm.`,
      ),
      number(
        `A ${name} LED needs ${drop} V and ${milli} mA. Which resistor do you put in front of it on ${supply} V, in Ω?`,
        ohms,
        "Ω",
        `$R = \\dfrac{${supply} - ${drop}}{${milli}\\text{ mA}} = ${tidy(ohms, 0)}$ Ω.`,
      ),
      sort(
        rand,
        "Half wave rectifier or bridge?",
        {
          "Half wave": [
            "Needs only one diode",
            "At most 40.6% efficient",
            "Ripple with the frequency of the mains",
          ],
          Bridge: [
            "Two diodes conduct at a time",
            "Ripple with twice the frequency of the mains",
          ],
        },
        "The bridge uses both halves, so its humps come twice as often, and they are easier to smooth.",
      ),
      choice(
        rand,
        "One diode of a bridge burns and stays open. What happens to the output?",
        [
          "Every second hump is missing",
          "The output is zero all the time",
          "The output becomes the full sine",
          "Nothing changes, three diodes are enough",
        ],
        "Its pair can no longer conduct, so one half of the wave is lost. The other pair still works, like a half wave rectifier.",
      ),
      choice(
        rand,
        "You put a bigger capacitor beside the load of a rectifier. What changes?",
        [
          "The ripple gets smaller",
          "The ripple gets faster",
          "The average voltage falls",
          "The peak voltage of the output rises above $V_m$",
        ],
        "It holds more charge, so its voltage falls less until the next hump. The average moves up towards the peak, but never above it.",
      ),
    ];
  },
  written: [
    (rand) => {
      const rms = rand.of([10, 15, 18]);
      const load = rand.of([100, 220, 470]);
      const peak = tidy(Math.SQRT2 * rms);
      const mean = tidy((2 * peak) / Math.PI);
      return {
        ask: `Explain a bridge rectifier with its circuit and its waves. The transformer gives ${rms} V effective, and the load is ${load} Ω. Find the average voltage and current of the load and the peak inverse voltage. Take ideal diodes.`,
        guide: [
          [1, "The circuit with four diodes, the source and the load"],
          [
            2,
            "In each half two diodes conduct, and the current goes the same way through the load. Input and output wave",
          ],
          [1, `$V_m = \\sqrt{2} \\times ${rms} = ${peak}$ V`],
          [
            1,
            `$V_{dc} = \\dfrac{2 \\times ${peak}}{\\pi} = ${mean}$ V, and $I_{dc} = ${mean}/${load} = ${tidy((mean / load) * 1000, 1)}$ mA`,
          ],
          [1, `A blocking diode has the full peak: PIV $= ${peak}$ V`],
        ],
        figure: {
          label: "A bridge rectifier with its source and its load.",
          draw: bridge,
        },
      };
    },
    () => ({
      ask: "How does an LED turn a current into light? What decides its colour, and why does it need a resistor in series?",
      guide: [
        [
          1,
          "In forward bias electrons and holes are pushed to the junction, and recombine there",
        ],
        [
          1,
          "In a crystal with a direct gap the energy leaves as a photon of $hf \\approx E_g$",
        ],
        [
          1,
          "$\\lambda = hc/E_g$: a wide gap gives blue, a narrow one red or infrared",
        ],
        [
          1,
          "Its curve is steep, so a little more voltage means a lot more current. The resistor sets $I = (V_S - V_F)/R$",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
