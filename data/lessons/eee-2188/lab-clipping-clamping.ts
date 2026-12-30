import {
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
  battery,
  diode,
  post,
  sign,
  sine,
  through,
} from "../eee-2187/parts-diodes";
import { pair, tidy, volt } from "./parts-lab-eee";

const shunt = (first: Draw, last: Draw): Draw => [
  post(60, 100),
  post(60, 330),
  line(66, 330, 614, 330),
  text(60, 215, "v_i", { part: "in" }),
  first,
  dot(330, 100),
  dot(330, 330),
  last,
  post(620, 100),
  post(620, 330),
  text(620, 215, "v_o", { part: "out" }),
];

/** Three small frames above each other, all with the same scale. */
const third = (top: number, yName: string, marks: Graph["yMarks"]): Graph => ({
  at: [120, top, 490, 112],
  x: [0, 2],
  y: [-10, 6],
  yName,
  yMarks: marks,
});

const [sineIn, sineOut] = pair([-6.5, 6.5]);
const square = (high: number, low: number): [number, number][] =>
  [0, 1].flatMap((n): [number, number][] => [
    [n, n ? low : high],
    [n, high],
    [n + 0.5, high],
    [n + 0.5, low],
    [n + 1, low],
  ]);
const bent: Graph = {
  at: [130, 40, 420, 320],
  x: [-6, 6],
  y: [-6, 4],
  xName: "v_i",
  yName: "v_o",
  xMarks: [[1.7, "1.7"]],
  yMarks: [[1.7, "1.7 V"]],
};
const at = placeIn(bent);

const before: Graph = {
  ...third(40, "v_i", [volt(5), volt(-5)]),
  at: [120, 40, 490, 145],
};
const after: Graph = {
  ...third(230, "v_o", [volt(0.7), volt(-9.3)]),
  at: [120, 230, 490, 145],
};
const good: Graph = { ...after, at: before.at, yName: "R = 10 kΩ" };
const poor: Graph = { ...after, yName: "R far too small" };
/** The capacitor runs down in the half in which the diode is off. */
const falling = [0, 1].flatMap((n): [number, number][] => [
  [n, n ? -9.3 * Math.exp(-1.2) : 0.7],
  [n, 0.7],
  [n + 0.5, 0.7],
  ...Array.from({ length: 21 }, (_, i): [number, number] => [
    n + 0.5 + i / 40,
    -9.3 * Math.exp((-1.2 * i) / 20),
  ]),
]);

const lesson: Lesson = {
  id: "lab-clipping-clamping",
  course: "EEE 2188",
  title: "Clipping and clamping circuits",
  topics: ["Clipping circuits", "Clamping circuits"],
  asked:
    "Two experiments of the present list, and the 23 and 24 series wrote reports on both. The reports show the output for each way round of diode and battery, and that is what you should be able to sketch at the board.",
  recap: "board",
  stages: {
    three: {
      label:
        "Three waves with the same scale. The input goes from plus 5 to minus 5 volts. The clipped one is cut flat at plus 0.7. The clamped one keeps its full height, but hangs below plus 0.7.",
      draw: [
        graph({
          ...third(24, "input", [volt(5), volt(-5)]),
          curves: [{ f: sine(5), part: "in" }],
        }),
        graph({
          ...third(154, "clipped", [volt(0.7), volt(-5)]),
          curves: [
            {
              f: (t) => Math.min(0.7, sine(5)(t)),
              part: "clip",
              tone: "action",
            },
          ],
        }),
        graph({
          ...third(284, "clamped", [volt(0.7), volt(-9.3)]),
          curves: [
            { f: (t) => sine(5)(t) - 4.3, part: "clamp", tone: "action" },
          ],
        }),
      ],
    },
    clipper: {
      label:
        "The clipper. A resistor of one kilo ohm lies in line. Across the output lies a diode with its arrow down, and below it a battery of one volt with its plus at the diode.",
      draw: [
        shunt(resistor(66, 100, 264, "1 kΩ", { part: "r" }), [
          line(330, 100, 614, 100),
          diode(330, 100, 115, "D", {
            down: true,
            part: "diode",
            tone: "action",
          }),
          battery(330, 215, 115, "1 V", { down: true, part: "bias" }),
        ]),
        path("M66 100H330V330H66", { part: "flow", only: true, moves: true }),
      ],
    },
    cut: {
      label:
        "The input with a peak of 5 volts, and the output of the clipper with a battery of 1 volt. The top is flat at 1.7 volts. The lower half is untouched.",
      draw: [
        graph({
          ...sineIn,
          yMarks: [volt(5)],
          curves: [{ f: sine(5), part: "in" }],
        }),
        graph({
          ...sineOut,
          yMarks: [volt(1.7), volt(-5)],
          curves: [
            { f: sine(5), dashed: true, tone: "soft", part: "in" },
            {
              f: (t) => Math.min(1.7, sine(5)(t)),
              part: "out",
              tone: "action",
            },
          ],
        }),
      ],
    },
    limits: {
      head: ["Arrow", "Battery", "Output"],
      rows: [
        ["down", "none", "$v_o \\le 0.7$ V"],
        ["down", "+1 V", "$v_o \\le 1.7$ V"],
        ["down", "−1 V", "$v_o \\le -0.3$ V"],
        ["up", "none", "$v_o \\ge -0.7$ V"],
        ["up", "−1 V", "$v_o \\ge -1.7$ V"],
        ["up", "+1 V", "$v_o \\ge 0.3$ V"],
      ],
    },
    xy: {
      label:
        "Output against input. A slanted line through zero, which bends at 1.7 volts and goes on flat.",
      draw: [
        graph({
          ...bent,
          curves: [
            { f: (v) => v, to: 1.7, part: "slant" },
            { f: () => 1.7, from: 1.7, part: "flat", tone: "action" },
          ],
        }),
        dot(...at(1.7, 1.7), { part: "flat", tone: "action" }),
        text(238, 224, "D blocks", { part: "slant", at: "end" }),
        text(at(4, 0)[0], 84, "D conducts", { part: "flat", tone: "action" }),
      ],
    },
    clamper: {
      label:
        "The clamper. A capacitor of ten microfarads lies in line, with its plus at the source. Across the output lie a diode with its arrow down and a resistor of ten kilo ohms.",
      draw: [
        shunt(
          [
            capacitor(66, 100, 264, "", { part: "cap", tone: "action" }),
            text(198, 46, "10 µF", { part: "cap", tone: "action" }),
            sign(166, 72, true, { part: "cap", tone: "action" }),
            sign(230, 72, false, { part: "cap", tone: "action" }),
          ],
          [
            line(330, 100, 614, 100),
            diode(330, 100, 230, "D", { down: true, part: "diode" }),
            dot(480, 100),
            dot(480, 330),
            resistor(480, 100, 230, "10 kΩ", { down: true, part: "load" }),
          ],
        ),
        path("M66 100H330V330H66", { part: "flow", only: true, moves: true }),
      ],
    },
    moved: {
      label:
        "A square wave from plus 5 to minus 5 volts, and below it the output of the clamper, from plus 0.7 to minus 9.3 volts.",
      draw: [
        graph(before),
        through(before, square(5, -5), { part: "in" }),
        graph(after),
        through(after, square(0.7, -9.3), { part: "out", tone: "action" }),
      ],
    },
    tilt: {
      label:
        "Two outputs of the clamper. With 10 kilo ohms the square wave has flat steps. With a resistor that is far too small, the lower steps climb back towards zero.",
      draw: [
        graph(good),
        through(good, square(0.7, -9.3), { part: "good" }),
        graph(poor),
        through(poor, falling, { part: "poor", tone: "action" }),
      ],
    },
    board: {
      points: [
        "Clipper: diode and resistor, cuts",
        "Clamper: also a capacitor, moves",
        "Arrow down: limit = battery + 0.7 V",
        "Arrow up: limit = battery − 0.7 V",
        "Clamper: height stays, $RC$ long",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "What we do and why",
      lines: [
        {
          say: "Here is a sine wave with a peak of five volts. A clipper cuts a piece off, and protects whatever comes next.",
          cue: "three:in,clip",
        },
        {
          say: "A clamper keeps the whole wave, but moves it up or down. In an old television it set the level for black.",
          cue: "three:in,clamp",
        },
      ],
    },
    {
      id: "clipper",
      title: "The clipper",
      lines: [
        {
          say: "Set the generator to five volts peak and one kilo hertz, and its offset to zero. Look at it alone first.",
          cue: "cut:in",
        },
        {
          say: "Then build this: one kilo ohm in line, the diode across the output, and a DC supply of one volt below the diode.",
          cue: "clipper:r,diode,bias",
        },
        {
          say: "While the output is below the limit, the diode blocks. No current flows, and the output is the input.",
          cue: "clipper:in,out,r",
        },
        {
          say: "Above it, the diode conducts and holds the output. The resistor takes the rest.",
          cue: "clipper:diode,bias,flow",
          formula: "V_{limit} = V_B + 0.7 = 1.7\\text{ V}",
        },
        {
          say: "On the screen the top is flat at one point seven volts, or a little lower, because only a few milliamperes flow.",
          cue: "cut:out",
        },
      ],
      stop: {
        question:
          "You turn only the diode round. The battery keeps +1 V at the diode. The input goes from -5 V to +5 V. What does the output do?",
        say: "You turn only the diode round. The battery keeps plus one volt at the diode. The input goes from minus five to plus five volts. What does the output do?",
        choices: [
          "It never goes above 1.7 V",
          "It never goes below -1.7 V",
          "It never goes below 0.3 V",
          "It never goes above -0.3 V",
        ],
        answer: 2,
        because:
          "Now the diode conducts when the output is 0.7 V below the battery: $1 - 0.7 = 0.3$ V. So nearly the whole lower half is gone.",
      },
    },
    {
      id: "limits",
      title: "Six circuits, one rule",
      lines: [
        {
          say: "Without a battery the limit is the voltage of the diode itself, on one side or on the other.",
          cue: "limits",
          formula: "",
        },
        {
          say: "With a battery, start from its voltage. Add the diode for an arrow down, and subtract it for an arrow up.",
          cue: "limits",
          formula: "V_{limit} = V_B \\pm 0.7",
        },
        {
          say: "Switch the scope to X Y, and it draws output against input. The bend sits exactly at the limit.",
          cue: "xy:slant,flat",
        },
      ],
    },
    {
      id: "clamper",
      title: "The clamper",
      lines: [
        {
          say: "Put a capacitor in the place of the resistor, and a big resistor across the output.",
          cue: "clamper:cap,load,diode",
          formula: "",
        },
        {
          say: "At the first positive peak the diode conducts, and the capacitor charges to the peak, less the voltage of the diode.",
          cue: "clamper:flow,cap,diode",
          formula: "V_C = 5 - 0.7 = 4.3\\text{ V}",
        },
        {
          say: "From then on it acts like a battery in series. It pulls the whole wave down by this voltage.",
          cue: "moved:out",
          formula: "v_o = v_i - 4.3",
        },
        {
          say: "Check the height. Ten volts at the input, ten volts at the output. If not, something is wrong.",
          cue: "moved:in,out",
        },
        {
          say: "Turn the diode, and the wave stands above zero. Turn an electrolytic capacitor with it, because its plus changes sides.",
          cue: "clamper:diode,cap",
          formula: "",
        },
      ],
      stop: {
        question:
          "A clamper has the arrow of its diode up, and no battery. The input goes from -5 V to +5 V. Where is the output?",
        say: "A clamper has the arrow of its diode up, and no battery. The input goes from minus five to plus five volts. Where is the output?",
        choices: [
          "From -9.3 V to 0.7 V",
          "From -0.7 V to 9.3 V",
          "From -0.7 V to 5 V",
          "From 0 V to 5 V",
        ],
        answer: 1,
        because:
          "The diode holds the lowest point at $-0.7$ V, and the height stays 10 V. The third answer is the one of a clipper.",
      },
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "The clamper seems to do nothing? Then the channel is on AC coupling, which hides exactly this shift. Set it to DC.",
          cue: "moved:in,out",
        },
        {
          say: "The flat steps are slanted? The capacitor runs down. Take a bigger resistor or a bigger capacitor, so that the time constant is long.",
          cue: "tilt:poor",
          formula: "RC \\gg T",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the difference in one sentence: a clipper changes the shape, a clamper changes the level.",
          cue: "board:2",
          formula: "",
        },
        {
          say: "Then they turn the diode or the battery, and you sketch the output. Find the limit first, with the rule.",
          cue: "board:4",
        },
        {
          say: "For the clamper, start at the half where the diode conducts, and keep the height.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const bias = rand.of([1.5, 2, 3, 4]);
    const under = rand.of([1.5, 2, 2.5, 3]);
    const peak = rand.of([4, 6, 8, 10]);
    const high = rand.of([6, 8, 9]);
    const current = rand.of([1, 2.2]);
    return [
      number(
        `A shunt clipper has its arrow down, onto a battery with +${bias} V at the diode. The diode takes 0.7 V. The input has a peak of 9 V. At which voltage is the top cut?`,
        bias + 0.7,
        "V",
        `Arrow down: battery plus diode, $${bias} + 0.7 = ${tidy(bias + 0.7)}$ V.`,
      ),
      number(
        `A shunt clipper has its arrow up, and its battery puts −${under} V at the diode. The diode takes 0.7 V. The input has a peak of 9 V. At which voltage is the bottom cut? Mind the sign.`,
        -under - 0.7,
        "V",
        `Arrow up: battery minus diode, $-${under} - 0.7 = ${tidy(-under - 0.7)}$ V.`,
      ),
      number(
        `A clamper has its arrow down and no battery. The input is a square wave from −${peak} V to +${peak} V. What is the lowest voltage of the output? The diode takes 0.7 V.`,
        0.7 - 2 * peak,
        "V",
        `The top is held at 0.7 V, and the height stays ${2 * peak} V: $0.7 - ${2 * peak} = ${tidy(0.7 - 2 * peak)}$ V.`,
      ),
      number(
        `A clipper has ${current} kΩ in line, and its limit is at 1.7 V. How much current goes through the diode at an input of ${high} V?`,
        (high - 1.7) / current,
        "mA",
        `The resistor has the rest: $(${high} - 1.7)/${current} = ${tidy((high - 1.7) / current)}$ mA.`,
      ),
      sort(
        rand,
        "Clipper or clamper?",
        {
          Clipper: ["Changes the shape", "Works without a capacitor"],
          Clamper: ["Changes the level", "Keeps the height of the wave"],
        },
        "A clipper cuts a piece off. A clamper stores a voltage in a capacitor, and adds it to the whole wave.",
      ),
      order(
        rand,
        "Sketch the output of a clamper. In which order?",
        [
          "Find the half in which the diode conducts",
          "Find the voltage of the capacitor in this half",
          "Take it as a battery in series",
          "Draw the other half with it",
          "Check that the height is that of the input",
        ],
        "Everything starts in the half where the diode conducts, because there the capacitor gets its voltage.",
      ),
      choice(
        rand,
        "Input and output of your clamper look the same on the screen. The circuit is right. What do you change?",
        [
          "The coupling of the channel, from AC to DC",
          "The trigger, from channel 1 to channel 2",
          "The time per square, to a smaller value",
          "The probe, from times one to times ten",
        ],
        "A clamper only adds a DC voltage. AC coupling takes just this away, and shows the wave around zero again.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between a clipper and a clamper?",
      say: "A clipper cuts off a part of the wave, so its shape changes. A clamper adds a DC voltage, so only its level changes.",
    },
    {
      ask: "Why does a clamper need a capacitor?",
      say: "It stores the voltage that moves the wave. After the first peaks it acts like a battery in series with the source.",
    },
    {
      ask: "Why is the resistor in line with the clipper needed?",
      say: "It takes the voltage that is cut off, and limits the current. Without it the diode would hang straight across the generator.",
    },
    {
      ask: "Why is there a resistor across the output of the clamper?",
      say: "It lets the capacitor lose charge slowly, so that the circuit can follow when the input gets smaller.",
    },
    {
      ask: "How long must the time constant of a clamper be?",
      say: "Much longer than the period, often ten times or more. Then the capacitor hardly loses voltage while the diode is off.",
    },
    {
      ask: "What happens when the battery voltage of the clipper is above the peak of the input?",
      say: "With the arrow down, onto the plus of the battery, the diode never conducts. The output is the same as the input.",
    },
    {
      ask: "Your flat top was at 1.6 V and not at 1.7 V. Why?",
      say: "At a few milliamperes a 1N4007 only takes about 0.6 volts. The 0.7 volts is a round value for bigger currents.",
    },
    {
      ask: "How do you cut both sides of a wave?",
      say: "With two diodes across the output, one in each direction, each with its own battery. Two Zener diodes back to back do it too.",
    },
    {
      ask: "Where are these circuits used?",
      say: "Clippers protect inputs against too high voltages, and shape waves. Clampers bring back a lost DC level, and are part of voltage doublers.",
    },
    {
      ask: "Why does the offset of the generator have to be zero?",
      say: "It is a DC voltage in the input. It moves the wave against the limit of a clipper, so a different piece is cut off.",
    },
  ],
};
export default lesson;
