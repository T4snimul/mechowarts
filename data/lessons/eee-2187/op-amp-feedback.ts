import { text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { inverter, plusSide, ring, tidy } from "./parts-opamps";

const inverting: Draw = [
  inverter({ fronts: [["R", "R_1"]], back: ["R", "R_F"] }),
  text(268, 176, "0 V", { part: "zero", tone: "action", only: true }),
];

const lesson: Lesson = {
  id: "op-amp-feedback",
  course: "EEE 2187",
  title: "Op-amp feedback, gain and impedance",
  topics: ["Feedback amplifier and their gain", "Input and output impedances"],
  asked:
    "Six finals from 2015 to 2021 ask it, for 2 to 4 marks: the two types of feedback, the virtual ground, or the output of a small circuit. The class test of 2025 asks the derivation of the inverting gain. No paper asked for the impedances yet.",
  recap: "write",
  stages: {
    ring: {
      label:
        "An amplifier A with a feedback network beta. The output goes through beta back to a sum in front of the amplifier.",
      draw: ring(),
    },
    inverting: {
      label:
        "The inverting amplifier. The input goes through R 1 to the minus input, R F leads from the output back to it, and the plus input is on ground.",
      draw: inverting,
    },
    plus: {
      label:
        "The non-inverting amplifier. The input goes to the plus input. R 1 leads from the minus input to ground, and R F to the output.",
      draw: plusSide(),
    },
    follower: {
      label:
        "The voltage follower. The output is joined to the minus input by a wire, and the input goes to the plus input.",
      draw: plusSide({ gain: false }),
    },
    impedances: {
      head: ["", "Inverting", "Non-inverting"],
      rows: [
        ["Gain", "$-\\frac{R_F}{R_1}$", "$1 + \\frac{R_F}{R_1}$"],
        ["Input", "$R_1$", "$R_i(1 + A\\beta)$"],
        ["Output", "$\\frac{R_o}{1 + A\\beta}$", "$\\frac{R_o}{1 + A\\beta}$"],
      ],
    },
    write: {
      steps: [
        "Negative: $\\frac{A}{1 + A\\beta}$, positive: $\\frac{A}{1 - A\\beta}$",
        "No current into the inputs, $V_- = V_+$",
        "Same current in $R_1$ and $R_F$",
        "$-\\frac{R_F}{R_1}$ or $1 + \\frac{R_F}{R_1}$",
        "Compare $V_o$ with $\\pm V_{sat}$",
      ],
    },
  },
  scenes: [
    {
      id: "feedback",
      title: "A part of the output goes back",
      lines: [
        {
          say: "Alone, an op-amp has so much gain that a few microvolts push it to its limit. Feedback tames it.",
          cue: "ring:in,sum,a,out",
        },
        {
          say: "Feedback means that a part of the output goes back to the input. Beta tells how big this part is.",
          cue: "ring:beta,flow",
        },
        {
          say: "Negative feedback works against the input. The gain gets smaller, but steady. All linear circuits use it.",
          cue: "ring:sum,beta,minus",
          formula: "A_F = \\dfrac{A}{1 + A\\beta}",
        },
        {
          say: "Positive feedback helps the input. The output runs to its limit, or swings by itself. Schmitt triggers and oscillators use it.",
          cue: "ring:sum,beta,plus",
          formula: "A_F = \\dfrac{A}{1 - A\\beta}",
        },
        {
          say: "With negative feedback and a huge A, the A cancels. Only beta is left, and that is made of two resistors. So the gain no longer depends on the chip.",
          text: "With negative feedback and a huge $A$, the $A$ cancels. Only $\\beta$ is left, and that is made of two resistors. So the gain no longer depends on the chip.",
          cue: "ring:beta",
          formula: "A_F \\approx \\dfrac{1}{\\beta}",
        },
      ],
      stop: {
        question:
          "An op-amp has $A = 10^5$ and negative feedback with $\\beta = 0.02$. What is the gain, about?",
        say: "An op-amp has a gain of a hundred thousand, and negative feedback with a beta of zero point zero two. What is the gain, about?",
        choices: ["50", "2000", "100 000", "0.02"],
        answer: 0,
        because:
          "$A\\beta = 2000$, and that is much more than 1. So $A_F \\approx \\frac{1}{0.02} = 50$. The exact value is $\\frac{10^5}{2001} = 49.98$.",
      },
    },
    {
      id: "inverting",
      title: "The inverting amplifier",
      lines: [
        {
          say: "Two facts solve every circuit with negative feedback. The inputs take no current. And the feedback keeps both inputs at the same voltage.",
          cue: "inverting:amp,back",
          formula: "I_- = I_+ = 0 \\qquad V_- = V_+",
        },
        {
          say: "Here the plus input is on ground. So the minus input is at zero volts too, without any wire to ground. This is the virtual ground.",
          cue: "inverting:ground,node,zero",
        },
        {
          say: "So all of V in lies across R one. That sets the current. It can't enter the op-amp, so it flows on through R F.",
          text: "So all of $V_{in}$ lies across $R_1$. That sets the current. It can't enter the op-amp, so it flows on through $R_F$.",
          cue: "inverting:in,back,i",
          formula: "\\dfrac{V_{in} - 0}{R_1} = \\dfrac{0 - V_o}{R_F}",
        },
        {
          say: "Solve it for the output. The minus sign says that the output is turned around.",
          cue: "inverting:out,back,in",
          formula: "\\dfrac{V_o}{V_{in}} = -\\dfrac{R_F}{R_1}",
        },
        {
          say: "Then look at the supply. If the answer is bigger than the supply can give, the output stays at its limit.",
          cue: "inverting:out,amp",
        },
      ],
      stop: {
        question:
          "$R_1$ = 10 kΩ, $R_F$ = 300 kΩ, and the output can reach ±14 V. What is $V_o$ for $V_{in}$ = 2 V?",
        say: "R one is ten kilo ohms, R F is three hundred kilo ohms, and the output can reach fourteen volts. What is the output for an input of two volts?",
        choices: ["−14 V", "−60 V", "+14 V", "−30 V"],
        answer: 0,
        because:
          "The gain is $-30$, so the formula gives $-60$ V. The supply does not allow that, and the output stands at $-14$ V.",
      },
    },
    {
      id: "plus",
      title: "The non-inverting amplifier",
      lines: [
        {
          say: "Now the signal goes to the plus input. The minus input follows it. So V in lies across R one.",
          text: "Now the signal goes to the plus input. The minus input follows it. So $V_{in}$ lies across $R_1$.",
          cue: "plus:in,r1,amp",
        },
        {
          say: "The same current flows in both resistors, so the output is across both of them together. The gain is one plus their ratio, and nothing is turned around.",
          cue: "plus:gain,out",
          formula: "\\dfrac{V_o}{V_{in}} = 1 + \\dfrac{R_F}{R_1}",
        },
        {
          say: "Make R F a wire and leave R one out. The gain is exactly one. This is the voltage follower, or buffer.",
          text: "Make $R_F$ a wire and leave $R_1$ out. The gain is exactly one. This is the voltage follower, or buffer.",
          cue: "follower",
          formula: "V_o = V_{in}",
        },
        {
          say: "It stands between two circuits, because it takes no current from the first one, and gives the second one all it needs.",
          cue: "follower:in,out",
        },
      ],
    },
    {
      id: "impedances",
      title: "Input and output impedance",
      lines: [
        {
          say: "What does the source feel? In the inverting amplifier it feels only R one, because the virtual ground lies behind it.",
          text: "What does the source feel? In the inverting amplifier it feels only $R_1$, because the virtual ground lies behind it.",
          cue: "impedances:2",
          formula: "",
        },
        {
          say: "In the non-inverting one, both inputs move together, so almost no current flows. Feedback makes the input resistance bigger by one plus A beta.",
          cue: "impedances:2",
          formula: "\\beta = \\dfrac{R_1}{R_1 + R_F}",
        },
        {
          say: "In both circuits the output resistance gets smaller by the same factor. So a load hardly changes the output.",
          cue: "impedances:3",
        },
      ],
      stop: {
        question:
          "An inverting amplifier has $R_1$ = 5 kΩ and $R_F$ = 100 kΩ. Which input resistance does the source see?",
        say: "An inverting amplifier has an R one of five kilo ohms, and an R F of a hundred kilo ohms. Which input resistance does the source see?",
        choices: ["5 kΩ", "105 kΩ", "2 MΩ", "Almost infinite"],
        answer: 0,
        because:
          "Behind $R_1$ lies the virtual ground, so the source only sees $R_1$. For a high input resistance you need the non-inverting amplifier.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For feedback, draw the ring with A and beta, and write both gains.",
          text: "For feedback, draw the ring with $A$ and $\\beta$, and write both gains.",
          cue: "write:1",
        },
        {
          say: "For a derivation, start with the two facts, and name the virtual ground.",
          cue: "write:2",
        },
        {
          say: "Then write that both currents are equal, and solve for the output.",
          cue: "write:4",
        },
        {
          say: "With numbers, go from left to right, one op-amp after the other. Compare each output with the supply.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r1 = rand.of([5, 10, 20]);
    const [g1, g2] = rand.of([
      [4, 6],
      [5, 11],
      [10, 3],
      [8, 5],
    ]);
    const v = rand.of([0.1, 0.05, 0.2]);
    const gain = rand.of([6, 11, 21, 26]);
    const [a, beta] = rand.of([
      [200, 0.02],
      [400, 0.01],
      [900, 0.01],
      [500, 0.018],
    ]);
    const big = rand.of([2, 3, 4]);
    const n = rand.of([10, 20, 40]);
    const ratio = 1 + n;
    return [
      number(
        `Two op-amp circuits follow each other. The first is inverting with $R_1$ = ${r1} kΩ and $R_F$ = ${r1 * g1} kΩ. The second is non-inverting with a gain of ${g2}. The input is ${v} V. What is the last output, in V? Write its sign.`,
        -v * g1 * g2,
        "V",
        `The first gives $-\\frac{${r1 * g1}}{${r1}} \\times ${v} = ${tidy(-g1 * v)}$ V. Times ${g2} this is $${tidy(-v * g1 * g2)}$ V.`,
      ),
      number(
        `A non-inverting amplifier needs a gain of ${gain}, and $R_1$ is ${r1} kΩ. Which $R_F$ do you take, in kΩ?`,
        (gain - 1) * r1,
        "kΩ",
        `$1 + \\frac{R_F}{${r1}} = ${gain}$, so $R_F = ${gain - 1} \\times ${r1} = ${(gain - 1) * r1}$ kΩ.`,
        1,
      ),
      number(
        `An amplifier has only $A$ = ${a}. Negative feedback with $\\beta$ = ${beta} is added. What is its gain now?`,
        a / (1 + a * beta),
        "",
        `$\\frac{${a}}{1 + ${a} \\times ${beta}} = \\frac{${a}}{${tidy(1 + a * beta)}} = ${tidy(a / (1 + a * beta))}$. Here $A\\beta$ is too small to use $\\frac{1}{\\beta} = ${tidy(1 / beta)}$.`,
        1,
      ),
      choice(
        rand,
        `An inverting amplifier has $R_1$ = 10 kΩ and $R_F$ = 200 kΩ. Its output can reach ±13 V. The input is −${big} V. What is the output?`,
        ["+13 V", `+${20 * big} V`, "−13 V", `−${20 * big} V`],
        `The gain is $-20$, so the formula gives $+${20 * big}$ V. The output stops at $+13$ V. It is positive, because a negative input is turned around.`,
      ),
      number(
        `A non-inverting amplifier has $R_1$ = 10 kΩ and $R_F$ = ${n * 10} kΩ. Its op-amp has $A = 2 \\times 10^5$ and $R_o$ = 75 Ω. How big is its output resistance, in milliohms?`,
        (75 / (1 + 2e5 / ratio)) * 1000,
        "mΩ",
        `$\\beta = \\frac{10}{${10 + n * 10}} = \\frac{1}{${ratio}}$, so $1 + A\\beta = ${tidy(1 + 2e5 / ratio, 5)}$. Then $\\frac{75}{${tidy(1 + 2e5 / ratio, 5)}}$ Ω is ${tidy((75 / (1 + 2e5 / ratio)) * 1000, 3)} mΩ.`,
      ),
      sort(
        rand,
        "Negative or positive feedback?",
        {
          Negative: [
            "Inverting amplifier",
            "Voltage follower",
            "Makes the gain steady",
          ],
          Positive: ["Schmitt trigger", "Oscillator"],
        },
        "All circuits that amplify use negative feedback. Positive feedback is for circuits that flip or swing.",
      ),
      order(
        rand,
        "Put the derivation of the inverting gain in order.",
        [
          "The plus input is on ground, so $V_- = 0$",
          "The current in $R_1$ is $V_{in}/R_1$",
          "No current enters the op-amp",
          "The same current flows in $R_F$, so $V_o = -IR_F$",
          "Divide $V_o$ by $V_{in}$",
        ],
        "Without the virtual ground you don't know the current in $R_1$. So it always comes first.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is meant by a virtual ground? Draw the inverting amplifier with an op-amp, and derive its closed loop gain.",
      guide: [
        [1, "The circuit with $R_1$, $R_F$, and the plus input on ground"],
        [
          1,
          "Virtual ground: $A$ is so big that the feedback keeps $V_- = V_+ = 0$. The minus input is at 0 V, but no current flows from it to ground",
        ],
        [
          1,
          "No current enters the op-amp: $\\frac{V_{in} - 0}{R_1} = \\frac{0 - V_o}{R_F}$",
        ],
        [
          1,
          "$A_F = \\frac{V_o}{V_{in}} = -\\frac{R_F}{R_1}$. The minus sign is a phase shift of 180°",
        ],
      ],
      figure: { label: "The inverting amplifier.", draw: inverting },
    }),
    () => ({
      ask: "Define negative and positive feedback. Draw the block diagram of each, and derive the gain with feedback. Where is each type used?",
      guide: [
        [
          1,
          "Feedback: a part $\\beta V_o$ of the output goes back to the input. Negative feedback is taken away from $V_{in}$, positive feedback is added to it",
        ],
        [
          1,
          "Both block diagrams: a sum, $A$, and $\\beta$ from the output back to the sum. The sign at the sum is minus or plus",
        ],
        [
          1,
          "Negative: $V_o = A(V_{in} - \\beta V_o)$, so $A_F = \\frac{A}{1 + A\\beta}$. Positive: $A_F = \\frac{A}{1 - A\\beta}$",
        ],
        [
          1,
          "Negative: amplifiers, filters and all linear circuits. Positive: Schmitt triggers and oscillators",
        ],
      ],
      figure: { label: "An amplifier with feedback.", draw: ring() },
    }),
  ],
  past: {
    test: [
      "974c93d6-a003-4bd4-b55d-2d97c0a17f3c",
      "2faf9be2-39aa-4b6e-bc91-8e3da7136b34",
    ],
    final: [
      "6a37d527-340b-4522-a7c1-a3bbfe3213af",
      "501c2697-c89a-4310-8d16-2c0f9aaecd72",
      "20aed578-8f29-4507-9c4e-4fa13872ae0b",
      "ff5c8252-01d8-4d8b-ab72-38eebb463d13",
      "038c7683-d7b0-42d7-b0b0-98beeb0249cf",
      "ad3d0197-fd36-4a8f-9b9e-dec73c5eac34",
    ],
  },
};
export default lesson;
