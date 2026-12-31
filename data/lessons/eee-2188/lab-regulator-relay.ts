import {
  box,
  capacitor,
  coil,
  dot,
  graph,
  ground,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { diode, post, sign, through } from "../eee-2187/parts-diodes";
import { bjt } from "../eee-2187/parts-transistors";
import { flat, tidy, volt } from "./parts-lab-eee";

/** The coil with the arm of its contacts, at rest or pulled. */
const contacts = (x: number, on: boolean, part: string): Draw => [
  box(x, 150, 74, 90, "coil", {
    part,
    tone: on ? ("action" as const) : ("ink" as const),
  }),
  path(`M${x + 74} 195H${x + 150}`, { part, dashed: true }),
  post(x + 160, 270, { part }),
  text(x + 160, 306, "COM", { part }),
  post(x + 120, 120, { part }),
  text(x + 120, 86, "NO", { part }),
  post(x + 200, 120, { part }),
  text(x + 200, 86, "NC", { part }),
  path(
    on ? `M${x + 159} 264L${x + 122} 126` : `M${x + 161} 264L${x + 198} 126`,
    {
      part,
      tone: "action",
    },
  ),
  text(x + 110, 366, on ? "coil on" : "coil off", { part }),
];

/** Volts at the collector when the coil is switched off after 1 ms. */
const kick = (top: number): Graph => ({
  at: [120, top, 490, 120],
  x: [0, 4],
  y: [0, 130],
});
const spike: [number, number][] = [
  [0, 0],
  [1, 0],
  ...Array.from({ length: 31 }, (_, i): [number, number] => [
    1 + i * 0.03,
    12 + 108 * Math.exp(-i / 5) * Math.min(1, i / 1.2),
  ]),
  [4, 12],
];
const calm: [number, number][] = [
  [0, 0],
  [1, 0],
  [1, 12.7],
  [2, 12.7],
  [2.1, 12],
  [4, 12],
];
const [bare, safe] = [
  { ...kick(50), yName: "without the diode", yMarks: [volt(100)] },
  { ...kick(250), yName: "with the diode", yMarks: [volt(12.7)] },
];

const lesson: Lesson = {
  id: "lab-regulator-relay",
  course: "EEE 2188",
  title: "Regulator ICs, and a transistor that switches a relay",
  topics: [
    "Positive and negative DC regulator with ICs",
    "Transistor as a switch for an LED and a relay",
  ],
  asked:
    "The last experiments of the present list, and there they are done in the simulation program Proteus. The 23 series built a regulator with an LM317 on the breadboard. No questions from a board exist for them, so this lesson follows what the experiments need.",
  recap: "board",
  stages: {
    both: {
      label:
        "Above, plus 12 volts go into a 7805, and plus 5 volts come out. Below, minus 12 volts go into a 7905, and minus 5 volts come out. The wire in the middle is ground. A capacitor lies at each input and each output.",
      draw: [
        post(90, 60, { part: "high" }),
        text(74, 60, "+12 V", { part: "high", at: "end" }),
        line(96, 60, 260, 60, { part: "high" }),
        box(260, 26, 140, 68, "7805", { part: "high" }),
        line(400, 60, 594, 60, { part: "high" }),
        post(600, 60, { part: "high" }),
        text(616, 60, "+5 V", { part: "high", at: "start", tone: "action" }),
        line(330, 94, 330, 210, { part: "high" }),
        capacitor(170, 60, 150, "0.33 µF", { down: true, part: "caps" }),
        capacitor(470, 60, 150, "0.1 µF", { down: true, part: "caps" }),
        line(130, 210, 560, 210),
        ground(560, 210),
        dot(330, 210),
        post(90, 360, { part: "low" }),
        text(74, 360, "−12 V", { part: "low", at: "end" }),
        line(96, 360, 260, 360, { part: "low" }),
        box(260, 326, 140, 68, "7905", { part: "low" }),
        line(400, 360, 594, 360, { part: "low" }),
        post(600, 360, { part: "low" }),
        text(616, 360, "−5 V", { part: "low", at: "start", tone: "action" }),
        line(330, 210, 330, 326, { part: "low" }),
        capacitor(170, 210, 150, "2.2 µF", { down: true, part: "caps tan" }),
        capacitor(470, 210, 150, "1 µF", { down: true, part: "caps tan" }),
        sign(140, 262, true, { part: "caps tan" }),
        sign(440, 262, true, { part: "caps tan" }),
      ],
    },
    legs: {
      label:
        "Three regulators with their writing towards you. 7805: input, ground, output. 7905: ground, input, output. LM317: adjust, output, input.",
      draw: [
        flat(120, 24, "7805", ["IN", "GND", "OUT"], "pos"),
        flat(340, 24, "7905", ["GND", "IN", "OUT"], "neg"),
        flat(560, 24, "LM317", ["ADJ", "OUT", "IN"], "adj"),
        text(120, 380, "tab = GND", { part: "pos", small: true }),
        text(340, 380, "tab = IN", { part: "neg", small: true }),
        text(560, 380, "tab = OUT", { part: "adj", small: true }),
      ],
    },
    adjust: {
      label:
        "The LM317. The input is on the left, the output on the right. R1 with 240 ohms goes from the output to the adjust leg, and R2 from there to ground.",
      draw: [
        post(70, 90, { part: "in" }),
        text(70, 56, "V_i", { part: "in" }),
        line(76, 90, 220, 90, { part: "in" }),
        box(220, 50, 150, 80, "LM317", { part: "chip" }),
        line(370, 90, 604, 90, { part: "out" }),
        post(610, 90, { part: "out" }),
        text(610, 56, "V_o", { part: "out", tone: "action" }),
        capacitor(130, 90, 270, "0.1 µF", { down: true, part: "caps" }),
        path("M295 130V220H450", { part: "adj" }),
        dot(450, 90, { part: "r1" }),
        resistor(450, 90, 130, "240 Ω", { down: true, part: "r1" }),
        dot(450, 220, { part: "adj" }),
        resistor(450, 220, 140, "R_2", { down: true, part: "r2" }),
        text(410, 156, "1.25 V", {
          part: "r1 ref",
          at: "end",
          tone: "action",
        }),
        capacitor(570, 90, 270, "1 µF", {
          down: true,
          other: true,
          part: "caps",
        }),
        line(76, 360, 604, 360),
        ground(295, 360),
        path("M370 90H450V360", { part: "flow", only: true, moves: true }),
      ],
    },
    relay: {
      label:
        "A BC547 with 2.2 kilo ohms at its base. Two branches go from plus 12 volts to its collector: a relay coil with a diode beside it that points up, and 1 kilo ohm with an LED.",
      draw: [
        post(300, 20, { part: "supply" }),
        text(318, 20, "+12 V", { part: "supply", at: "start" }),
        line(300, 26, 300, 50, { part: "supply" }),
        path("M170 50H540", { part: "supply" }),
        resistor(170, 50, 80, "1 kΩ", { down: true, other: true, part: "led" }),
        diode(170, 130, 64, "", { down: true, part: "led", tone: "action" }),
        text(134, 162, "LED", { part: "led", at: "end", tone: "action" }),
        path("M170 194H400", { part: "led" }),
        coil(400, 50, 104, "relay", { down: true, other: true, part: "coil" }),
        line(400, 154, 400, 214, { part: "coil q" }),
        path("M540 154V178H400", { part: "fly", tone: "action" }),
        diode(540, 50, 104, "", {
          down: true,
          back: true,
          part: "fly",
          tone: "action",
        }),
        text(576, 100, "1N4007", { part: "fly", at: "start", small: true }),
        bjt(364, 270, { part: "q" }),
        text(438, 270, "BC547", { part: "q", at: "start" }),
        line(400, 326, 400, 366, { part: "q" }),
        ground(400, 366, { part: "q" }),
        post(120, 270, { part: "base" }),
        text(104, 270, "5 V", { part: "base", at: "end", tone: "action" }),
        resistor(126, 270, 198, "2.2 kΩ", { part: "base" }),
        path("M300 26V50H400V366", { part: "on", only: true, moves: true }),
        path("M400 154V178H540V50H400", {
          part: "round",
          only: true,
          moves: true,
        }),
      ],
    },
    kick: {
      label:
        "The voltage at the collector when the coil is switched off. Without the diode it jumps above 100 volts. With the diode it stops at 12.7 volts.",
      draw: [
        graph(bare),
        through(bare, spike, { part: "bare" }),
        graph(safe),
        through(safe, calm, { part: "safe", tone: "action" }),
      ],
    },
    contacts: {
      label:
        "The contacts of the relay. With the coil off, the common contact touches NC. With the coil on, the arm is pulled over to NO.",
      draw: [contacts(50, false, "rest"), contacts(390, true, "pulled")],
    },
    board: {
      points: [
        "78 positive, 79 negative, then the volts",
        "Input 2 to 3 V above the output",
        "LM317: $V_o = 1.25(1 + R_2/R_1)$",
        "Heat $P = (V_i - V_o)I$",
        "Relay: transistor saturated, diode across the coil",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "A Zener diode holds a voltage for a few milliamperes. A regulator IC does it for an ampere, with three legs.",
          cue: "both:high",
        },
        {
          say: "The last two digits are the volts. A seventy eight gives a positive voltage, a seventy nine a negative one.",
          cue: "both:high,low",
        },
        {
          say: "In Proteus nothing burns. On a board, the legs and the heat decide, so learn both.",
          cue: "both:high,low",
        },
      ],
    },
    {
      id: "legs",
      title: "Legs and capacitors",
      lines: [
        {
          say: "Hold them with the writing towards you. The positive one has input, ground, output, from left to right.",
          cue: "legs:pos",
        },
        {
          say: "The negative one is different: ground, input, output. Build it like the positive one, and you destroy it.",
          cue: "legs:neg",
        },
        {
          say: "The metal tab is joined to the middle leg. So never screw both onto one heat sink without insulation.",
          cue: "legs:pos,neg",
        },
        {
          say: "Put the capacitors close to the legs. The negative type needs its output capacitor, or the output swings by itself.",
          cue: "both:caps",
        },
        {
          say: "Below ground, the plus of a capacitor belongs to the ground wire.",
          cue: "both:tan,low",
        },
      ],
      stop: {
        question:
          "A 7905 lies before you with its writing towards you. Where do you connect the −12 V?",
        say: "A seventy nine oh five lies before you with its writing towards you. Where do you connect the minus twelve volts?",
        choices: [
          "To the left leg",
          "To the middle leg",
          "To the right leg",
          "To any leg but the right one",
        ],
        answer: 1,
        because:
          "From left to right it has ground, input, output. In a 7805 the middle leg is ground, and that is the usual mistake.",
      },
    },
    {
      id: "heat",
      title: "Room and heat",
      lines: [
        {
          say: "The input must be two or three volts above the output. Below that, the output falls with the input.",
          cue: "both:high",
          formula: "V_i \\ge V_o + 2\\text{ V}",
        },
        {
          say: "But everything above the output turns into heat. With twelve volts in, five out, and a current of half an ampere, that is three and a half watts.",
          cue: "legs:pos",
          formula: "P = (12 - 5) \\times 0.5 = 3.5\\text{ W}",
        },
        {
          say: "Without a heat sink the housing manages about one watt. Then the chip gets too hot, and switches itself off.",
          cue: "legs:pos",
        },
      ],
    },
    {
      id: "adjust",
      title: "One you can set",
      lines: [
        {
          say: "The LM three one seven holds one and a quarter volts between its output and the adjust leg.",
          cue: "adjust:r1,ref,chip",
          formula: "",
        },
        {
          say: "So the first resistor carries a fixed current. It goes on through the second one, which sets the output.",
          cue: "adjust:r1,r2,flow",
          formula: "V_o = 1.25\\left(1 + \\dfrac{R_2}{R_1}\\right)",
        },
        {
          say: "Take a potentiometer for the second, and turn it to seven hundred twenty ohms. The output shows five volts.",
          cue: "adjust:r2,out",
          formula: "1.25\\left(1 + \\dfrac{720}{240}\\right) = 5\\text{ V}",
        },
        {
          say: "Is the output wrong? Measure across the first resistor. If you don't find one and a quarter volts, the two are swapped, or the input is too low.",
          cue: "adjust:ref,r1",
          formula: "",
        },
      ],
      stop: {
        question:
          "$R_1$ is 240 Ω, and $R_2$ stands at 1200 Ω. What is the output, with 12 V at the input?",
        say: "The first resistor has two hundred forty ohms, and the second stands at twelve hundred. What is the output, with twelve volts at the input?",
        choices: ["6.25 V", "7.5 V", "1.5 V", "12 V"],
        answer: 1,
        because:
          "$1.25(1 + 1200/240) = 1.25 \\times 6 = 7.5$ V. And 12 V leave enough room above it.",
      },
    },
    {
      id: "relay",
      title: "A transistor for an LED and a relay",
      lines: [
        {
          say: "A relay coil wants thirty milliamperes at twelve volts. A small signal can't give that, but it can feed a base.",
          cue: "relay:coil,q,base",
        },
        {
          say: "Coil and LED together take forty milliamperes. Two milliamperes at the base are plenty, so the transistor is fully on.",
          cue: "relay:base,on,led",
          formula: "I_B = \\dfrac{5 - 0.7}{2.2\\text{ kΩ}} = 2\\text{ mA}",
        },
        {
          say: "Then the danger: switch off, and the coil wants to keep its current. The voltage jumps far above what the transistor stands.",
          cue: "kick:bare",
          formula: "v = L\\dfrac{di}{dt}",
        },
        {
          say: "A diode across the coil gives the current a way round, until it dies. Its band goes to plus.",
          cue: "relay:fly,round",
          formula: "",
        },
        {
          say: "The contacts are a circuit of their own. At rest, common touches NC. When the coil pulls, it touches NO.",
          cue: "contacts:rest,pulled",
        },
        {
          say: "In the lab they switch a twelve volt lamp. With mains on the contacts, nobody touches the board.",
          cue: "contacts:pulled",
        },
      ],
      stop: {
        question:
          "Somebody puts the diode across the coil with its band to the collector. What happens when the transistor switches on?",
        choices: [
          "Nothing, it only matters when it switches off",
          "The relay pulls more slowly",
          "The LED lights up without a signal",
          "The diode is a short circuit across the coil",
        ],
        answer: 3,
        because:
          "Now it conducts from +12 V to the collector. Diode and transistor carry far too much current, and one of them burns.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what the name of a regulator tells you, and draw the circuit for plus and minus five volts.",
          cue: "board:2",
        },
        {
          say: "Calculate the output of the LM three one seven, and the heat.",
          cue: "board:4",
        },
        {
          say: "Draw the relay switch, with the diode the right way round, and explain what it is for.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r2 = rand.of([480, 1000, 1200, 1500, 1800]);
    const out = rand.of([3, 6, 9, 10]);
    const amps = rand.of([0.2, 0.3, 0.4]);
    const input = rand.of([9, 12, 15]);
    const coilOhms = rand.of([200, 320, 400]);
    const milli = (12 / coilOhms) * 1000;
    const rb = rand.of([1, 2.2, 3.3]);
    const least = rand.of([6, 8, 12]);
    const led = rand.of([680, 1000, 1500]);
    return [
      number(
        `An LM317 has $R_1$ = 240 Ω and $R_2$ = ${r2} Ω. The input is high enough. What is the output?`,
        1.25 * (1 + r2 / 240),
        "V",
        `$1.25(1 + ${r2}/240) = ${tidy(1.25 * (1 + r2 / 240))}$ V.`,
      ),
      number(
        `Which $R_2$ gives ${out} V with an LM317 and $R_1$ = 240 Ω?`,
        240 * (out / 1.25 - 1),
        "Ω",
        `$R_2 = R_1(V_o/1.25 - 1) = 240(${out}/1.25 - 1) = ${tidy(240 * (out / 1.25 - 1), 0)}$ Ω.`,
      ),
      number(
        `A 7805 gets ${input} V, and the load takes ${amps} A. How much heat is made in the regulator?`,
        (input - 5) * amps,
        "W",
        `$(${input} - 5) \\times ${amps} = ${tidy((input - 5) * amps)}$ W.`,
      ),
      number(
        `The coil of a relay has ${coilOhms} Ω, and hangs on 12 V. Take the transistor as a closed switch. Which current flows in the coil?`,
        milli,
        "mA",
        `$12/${coilOhms} = ${tidy(milli, 1)}$ mA.`,
      ),
      number(
        `A signal of 5 V drives the base through ${rb} kΩ. Take 0.7 V between base and emitter. What is the base current?`,
        4.3 / rb,
        "mA",
        `$(5 - 0.7)/${rb} = ${tidy(4.3 / rb)}$ mA.`,
      ),
      number(
        `An LED with 2 V lies behind ${led} Ω on 12 V, and the transistor below it is on. Take 0.2 V for the transistor. How much current does the LED get?`,
        (9.8 / led) * 1000,
        "mA",
        `$(12 - 2 - 0.2)/${led} = ${tidy((9.8 / led) * 1000, 1)}$ mA.`,
      ),
      choice(
        rand,
        `A 78${String(least).padStart(2, "0")} gets ${least + 1} V at its input. What do you expect?`,
        [
          `Less than ${least} V, because it needs about 2 V of room`,
          `Exactly ${least} V, because the input is higher`,
          `${least + 1} V, because it passes the input on`,
          `Nothing, because it switches off below ${2 * least} V`,
        ],
        `It should have at least ${least + 2} V. With less, the output falls with the input and shows its ripple.`,
      ),
      sort(
        rand,
        "Where does it belong in the relay circuit?",
        {
          "On +12 V": ["Band of the diode", "Upper end of the coil"],
          "At the collector": ["Anode of the diode", "Lower end of the coil"],
          "On ground": ["Emitter of the BC547"],
        },
        "The diode lies across the coil and blocks while the coil is on. Its band is at plus.",
      ),
      order(
        rand,
        "The coil is switched off. What happens, with the diode in place?",
        [
          "The base current stops",
          "The transistor opens",
          "The coil lifts the voltage at the collector",
          "At about 12.7 V the diode conducts",
          "The current runs round, and dies out",
          "The arm falls back to NC",
        ],
        "The coil keeps its current for a moment. The diode gives it a way round, so the voltage can’t climb.",
      ),
    ];
  },
  viva: [
    {
      ask: "What do the names 7805 and 7912 mean?",
      say: "78 stands for a positive regulator, 79 for a negative one. The last two digits are the output, so plus 5 volts and minus 12 volts.",
    },
    {
      ask: "What is the drop-out voltage?",
      say: "The least difference between input and output with which the regulator still works. For the 7805 it is about 2 volts.",
    },
    {
      ask: "Why are there capacitors at input and output?",
      say: "The one at the input keeps the chip steady when the wires are long. The one at the output helps against fast changes of the load. A 7905 even needs it, or it swings.",
    },
    {
      ask: "Where does the heat in a linear regulator come from?",
      say: "It carries the whole load current, and has the difference between input and output across it. Their product is heat.",
    },
    {
      ask: "How does the LM317 set its output?",
      say: "It holds 1.25 volts across $R_1$. The same current goes through $R_2$, so the voltages of both add up to the output.",
    },
    {
      ask: "What protects these chips?",
      say: "They limit their current, and switch off when they get too hot. A wrong polarity at the input still destroys them.",
    },
    {
      ask: "Why is there a diode across the relay coil?",
      say: "The coil keeps its current when the transistor opens. The diode gives it a way round, so that no high voltage hits the transistor.",
    },
    {
      ask: "Why must the transistor be saturated here?",
      say: "Then it has only about 0.2 volts, so the coil gets nearly the full supply, and the transistor stays cool.",
    },
    {
      ask: "Why don’t we drive the relay straight from a logic output?",
      say: "It gives only a few milliamperes at 5 volts or less. The coil wants about 30 milliamperes at 12 volts.",
    },
    {
      ask: "What do NO, NC and COM mean?",
      say: "Normally open, normally closed and common. Normal means that the coil has no current.",
    },
    {
      ask: "Why use a relay at all, and not only the transistor?",
      say: "Its contacts are separated from the coil. So they can switch AC, bigger currents and the mains, away from the small circuit.",
    },
  ],
};
export default lesson;
