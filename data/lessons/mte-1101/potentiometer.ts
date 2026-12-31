import {
  arrow,
  box,
  circle,
  dot,
  graph,
  line,
  path,
  source,
  text,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";

/** A linear potentiometer: a supply across a track, and a wiper that taps it. */
const pot = [
  box(120, 100, 440, 36, [], { part: "track" }),
  path("M120 118H70V350M560 118H610V350", { part: "supply" }),
  source(70, 350, 540, "e_i", { part: "supply" }),
  arrow(120, 60, 338, 60, { part: "x", tone: "action" }),
  text(230, 32, "x", { part: "x", tone: "action" }),
  arrow(340, 230, 340, 140, { part: "slider", tone: "action" }),
  dot(340, 230, { part: "slider", tone: "action" }),
  text(362, 195, "wiper", {
    part: "slider",
    tone: "action",
    at: "start",
  }),
  line(340, 230, 270, 230, { part: "meter" }),
  circle(230, 230, 40, "e_o", { part: "meter", tone: "action" }),
  line(190, 230, 70, 230, { part: "meter" }),
  dot(70, 230, { part: "meter" }),
];

/** A rotary potentiometer: an arc track with a wiper that turns. */
const rotary = [
  path("M255 305A120 120 0 1 1 425 305", { part: "track" }),
  dot(340, 220, { part: "wiper" }),
  line(340, 220, 400, 116, { part: "wiper", tone: "action" }),
  dot(400, 116, { part: "wiper", tone: "action" }),
  path("M340 220L280 280", { part: "wiper", dashed: true }),
  path("M308 252A45 45 0 0 1 360 180M345 176L361 181L355 197", {
    part: "wiper",
    tone: "action",
  }),
  text(272, 195, "θ", { part: "wiper", tone: "action" }),
  path("M255 305V385M425 305V385", { part: "supply" }),
  source(255, 385, 170, "e_i", { part: "supply" }),
  line(340, 220, 340, 282, { part: "wiper meter" }),
  circle(340, 310, 28, "e_o", { part: "meter", tone: "action" }),
  line(312, 310, 255, 310, { part: "meter" }),
  dot(255, 310, { part: "meter" }),
  text(340, 45, "track", { part: "track", small: true }),
];

const lesson: Lesson = {
  id: "potentiometer",
  course: "MTE 1101",
  title: "The potentiometer",
  topics: ["Basic principles of potentiometer"],
  asked:
    "No final paper in the bank asks this topic by itself, so learn it to 3 or 5 marks. It is the base for position sensors and bridge questions.",
  recap: "write",
  stages: {
    pot: {
      label:
        "A linear potentiometer. A supply is connected across a resistive track. A wiper at distance x taps off part of the voltage at the output meter.",
      draw: pot,
    },
    curve: {
      label:
        "Output as a share of the supply against the wiper position. It is a straight line from zero to the full supply.",
      draw: [
        graph({
          at: [90, 50, 500, 290],
          x: [0, 1.25],
          y: [0, 1.15],
          xName: "x / x_t",
          yName: "e_o / e_i",
          curves: [{ f: (x) => x, to: 1, tone: "action" }],
          xMarks: [1],
          yMarks: [1],
        }),
      ],
    },
    rotary: {
      label:
        "A rotary potentiometer. The resistive track is an arc, and a wiper turns from one end to the other through an angle theta.",
      draw: rotary,
    },
    limits: {
      head: ["Good", "Weak"],
      rows: [
        ["simple and cheap", "the contact wears"],
        ["large output signal", "the meter loads it"],
        ["works on AC or DC", "wire steps limit resolution"],
      ],
    },
    write: {
      steps: [
        "Linear: $e_o = e_i\\,\\dfrac{x}{x_t}$",
        "Rotary: $e_o = e_i\\,\\dfrac{\\theta}{\\theta_t}$",
        "Passive transducer: it needs an external supply",
        "Keep the meter high: $R_m \\gg R$, or the output is loaded",
        "Limits: wear, noise and the steps of a wire track",
      ],
    },
  },
  scenes: [
    {
      id: "track",
      title: "A sliding contact",
      lines: [
        {
          say: "A potentiometer is a resistor with two fixed ends and a sliding contact called the wiper.",
          cue: "pot:track,slider",
        },
        {
          say: "It is a passive transducer, so it needs an outside supply. The supply drives a current through the whole track.",
          cue: "pot:supply",
        },
        {
          say: "If the wiper sits a distance x along a track of length x t, the resistance up to it is the same share of the whole.",
          cue: "pot:x,slider",
          formula: "R_x = R\\,\\dfrac{x}{x_t}",
        },
      ],
    },
    {
      id: "divide",
      title: "A voltage divider",
      lines: [
        {
          say: "So the track divides the supply voltage. The output from the wiper is the same fraction of the input.",
          cue: "curve",
          formula: "e_o = e_i\\,\\dfrac{x}{x_t}",
        },
        {
          say: "The graph is a straight line. Zero at the left end, and the full supply at the right end.",
          cue: "curve",
        },
        {
          say: "So the output voltage tells the displacement directly. That is the whole working principle.",
          cue: "pot",
        },
      ],
      stop: {
        question:
          "A linear potentiometer has a 10 V supply and a 400 mm track. Its wiper is at 150 mm. What is the output voltage?",
        say: "A linear potentiometer has a ten volt supply and a track four hundred millimetres long. Its wiper is at one hundred fifty millimetres. What is the output voltage?",
        choices: ["3.75 V", "2.67 V", "5 V", "1.5 V"],
        answer: 0,
        because:
          "$e_o = 10 \\times \\dfrac{150}{400} = 3.75$ V. The share is the distance share, not the resistance by itself.",
      },
    },
    {
      id: "angle",
      title: "Measuring an angle",
      lines: [
        {
          say: "For an angle, bend the track into an arc. A rotary potentiometer turns its wiper over a fixed angle, often near three hundred degrees.",
          cue: "rotary:track,wiper",
        },
        {
          say: "The same rule holds with angles. The output share is the angle turned over the whole angle of the track.",
          cue: "rotary:wiper,supply",
          formula: "e_o = e_i\\,\\dfrac{\\theta}{\\theta_t}",
        },
        {
          say: "You find it in a volume knob, a joystick, and a robot joint that turns within its range.",
          cue: "rotary",
        },
      ],
      stop: {
        question:
          "A rotary potentiometer has a 300° track and a 12 V supply. Its wiper has turned 120°. What is the output?",
        say: "A rotary potentiometer has a track of three hundred degrees and a twelve volt supply. Its wiper has turned one hundred twenty degrees. What is the output?",
        choices: ["4.8 V", "7.2 V", "2.4 V", "12 V"],
        answer: 0,
        because:
          "$e_o = 12 \\times \\dfrac{120}{300} = 4.8$ V. The remaining 180° of track carries the rest of the supply.",
      },
    },
    {
      id: "limits",
      title: "What to watch",
      lines: [
        {
          say: "The output is large and needs little amplification, and the same part works on AC or DC. So it is simple and cheap.",
          cue: "limits:1",
        },
        {
          say: "But the wiper rubs the track, so it wears and makes noise. A wire wound track also moves in small steps, which limits the resolution.",
          cue: "limits:2",
        },
        {
          say: "And the meter draws current from the wiper. If its resistance is not much larger than the track, the output falls below the ideal value.",
          cue: "limits:3",
          formula: "R_m \\gg R",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the track, the supply and the wiper. Mark the input and output voltages and the distance x.",
          cue: "write:1",
        },
        {
          say: "Write the divider equation for a linear track, and the same with angles for a rotary one.",
          cue: "write:2",
        },
        {
          say: "Say that it is a passive transducer and needs an external supply.",
          cue: "write:3",
        },
        {
          say: "For a limitation, mention wear, noise, loading by the meter, or the steps of the wire.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const tidy = (one: number, digits = 2) => Number(one.toFixed(digits));
    const length = rand.of([200, 400, 500]);
    const supply = rand.of([6, 10, 12]);
    const share = rand.of([0.2, 0.25, 0.4, 0.6, 0.75]);
    const x = length * share;
    const out = tidy(supply * share);
    const angleAll = rand.of([270, 300, 330]);
    const turned = rand.of([0.1, 0.3, 0.5, 0.7, 0.8]);
    const angle = tidy(angleAll * turned);
    const outR = tidy(supply * turned);
    const rm = rand.of([10, 20, 40]);
    const loaded = Number(((5 * rm) / (5 + rm)).toFixed(4));
    const loadedOut = tidy((10 * loaded) / (loaded + 5));
    return [
      number(
        `A linear potentiometer of length ${length} mm is supplied with ${supply} V. Its wiper is at ${x} mm. What is the output voltage in V?`,
        out,
        "V",
        `$e_o = ${supply} \\times \\dfrac{${x}}{${length}} = ${out}$ V.`,
      ),
      number(
        `A rotary potentiometer has a ${angleAll}° track and a ${supply} V supply. Its wiper sits at ${angle}°. What is the output voltage in V?`,
        outR,
        "V",
        `The share is ${angle}/${angleAll}. Then $e_o = ${supply} \\times \\dfrac{${angle}}{${angleAll}} = ${outR}$ V.`,
      ),
      number(
        `A 10 kΩ potentiometer is supplied with 10 V. Its wiper is at half the track, but a ${rm} kΩ meter is connected across the output. What does the meter read in V?`,
        loadedOut,
        "V",
        `The left half $5$ kΩ is in parallel with ${rm} kΩ, giving ${loaded} kΩ. The right half is $5$ kΩ, so the share is $${loaded}/(${loaded} + 5) = ${tidy(loadedOut / 10, 3)}$. Thus $V_o = 10 \\times ${tidy(loadedOut / 10, 3)} = ${loadedOut}$ V, below the ideal 5 V.`,
      ),
      choice(
        rand,
        "Why does a low resistance voltmeter give a low reading across a potentiometer?",
        [
          "It draws current from the wiper and changes the divider",
          "It adds resistance to the whole track",
          "It reverses the supply voltage",
          "It heats the track and makes it longer",
        ],
        "The meter sits in parallel with one part of the track. A low resistance meter takes a large share of the current and pulls the output down.",
      ),
      sort(
        rand,
        "Linear or rotary potentiometer?",
        {
          Linear: [
            "Measures the slide of a machine table",
            "A straight track with a sliding wiper",
          ],
          Rotary: [
            "A volume knob on an amplifier",
            "Measures the angle of a robot joint",
          ],
        },
        "A linear pot turns distance into a voltage share. A rotary pot does the same for angle.",
      ),
      choice(
        rand,
        "Which statement about a potentiometer is true?",
        [
          "It needs an external supply because it is a passive transducer",
          "It generates its own voltage from the motion",
          "Its output is always zero at the centre of the track",
          "It works only with an alternating supply",
        ],
        "A potentiometer only divides the supply you give it. Without a supply there is no output, which is why it is called passive.",
      ),
    ];
  },
  written: [
    (rand) => {
      const length = rand.of([300, 400, 500]);
      const supply = rand.of([8, 10, 12]);
      const x = rand.of([100, 150, 200]);
      const out = (supply * x) / length;
      const sens = supply / length;
      const tidy = (one: number) => Number(one.toFixed(3));
      return {
        ask: `A linear potentiometer has a track of ${length} mm, a total resistance of 5 kΩ and a supply of ${supply} V. (i) Find the output voltage when the wiper is at ${x} mm. (ii) Find its sensitivity in V/mm. (iii) Explain why a high resistance meter is preferred.`,
        guide: [
          [
            1,
            "It is a voltage divider: the resistance share equals the distance share",
          ],
          [
            1,
            `$e_o = ${supply} \\times \\dfrac{${x}}{${length}} = ${tidy(out)}$ V`,
          ],
          [1, `Sensitivity $= ${supply}/${length} = ${tidy(sens)}$ V/mm`],
          [
            1,
            "A high resistance meter draws little current, so it does not load the track and the reading stays near the ideal value",
          ],
        ],
        figure: {
          label:
            "A linear potentiometer with a supply across the track and an output meter at the wiper.",
          draw: pot,
        },
      };
    },
    () => ({
      ask: "Explain the basic principle of a linear potentiometer and a rotary potentiometer with diagrams. Derive their output equations and state two advantages and two limitations.",
      guide: [
        [1, "A resistive track with two fixed ends and a movable wiper"],
        [
          1,
          "An external supply is connected across the track: it is a passive transducer",
        ],
        [
          1,
          "The wiper taps a share of the track, so the output is a voltage divider",
        ],
        [
          1,
          "Linear: $e_o = e_i\\,x/x_t$. Rotary: $e_o = e_i\\,\\theta/\\theta_t$",
        ],
        [1, "Advantages: simple, cheap, large output, works on AC or DC"],
        [
          1,
          "Limitations: contact wears and makes noise, meter loading, wire steps limit resolution",
        ],
      ],
      figure: {
        label:
          "A linear potentiometer, with its supply, track and wiper meter.",
        draw: pot,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
