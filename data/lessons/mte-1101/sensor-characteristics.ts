import {
  arrow,
  box,
  cell,
  circle,
  dot,
  graph,
  line,
  path,
  resistor,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { changes } from "./parts-mte-a";
import { cut, gear, points, tidy } from "./parts-mte1101-b";

/** An LVDT, an amplifier and a voltmeter in a row. */
const instrument = [
  arrow(20, 190, 66, 190, { part: "lvdt" }),
  box(70, 145, 130, 90, "LVDT", { part: "lvdt" }),
  text(135, 290, "4 mV/mm", { part: "lvdt", tone: "action" }),
  arrow(200, 190, 256, 190, { part: "lvdt" }),
  path("M260 125V255L370 190Z", { part: "amp" }),
  text(302, 190, "×250", { part: "amp", small: true }),
  arrow(370, 190, 426, 190, { part: "amp" }),
  path("M430 80H660V270H430Z", { part: "meter" }),
  path(
    `M465 205A80 80 0 0 1 625 205${Array.from({ length: 11 }, (_, i) => {
      const a = Math.PI * (1 - i / 10);
      return `M${545 + 80 * Math.cos(a)} ${205 - 80 * Math.sin(a)}L${545 + 68 * Math.cos(a)} ${205 - 68 * Math.sin(a)}`;
    }).join("")}`,
    { part: "meter" },
  ),
  arrow(545, 235, 575, 145, { part: "meter", tone: "action" }),
  text(545, 310, "5 V", { part: "meter" }),
  text(545, 350, "100 divisions", { part: "meter" }),
];

/** A sensor that makes its own voltage, beside one that needs a supply. */
const power = [
  path("M70 210L130 120H240V170", { part: "active", tone: "action" }),
  path("M70 210L130 300H240V250", { part: "active" }),
  dot(70, 210, { part: "active" }),
  circle(240, 210, 40, "mV", { part: "active" }),
  text(20, 252, "hot", { part: "active", tone: "action", at: "start" }),
  text(155, 370, "thermocouple", { part: "active" }),
  path("M400 100H470M550 100H620M400 300H620", { part: "passive" }),
  cell(400, 100, 200, "", { down: true, part: "passive" }),
  text(442, 200, "supply", { part: "passive", at: "start" }),
  circle(510, 100, 40, "I", { part: "passive" }),
  resistor(620, 100, 200, "", { down: true, part: "passive", tone: "action" }),
  changes(620, 200, { part: "passive" }),
  text(520, 370, "thermistor", { part: "passive" }),
];

/** A thermometer whose liquid pushes a Bourdon tube open. */
const bourdon = [
  path("M20 250V400H180V250", { part: "bulb" }),
  path("M20 275H78M112 275H180", { part: "bulb" }),
  path(
    "M78 300Q78 260 95 260Q112 260 112 300V350Q112 372 95 372Q78 372 78 350Z",
    {
      part: "bulb",
      tone: "action",
    },
  ),
  text(148, 340, "bulb", { part: "bulb", small: true }),
  path("M95 260V190Q95 170 115 170H215Q235 170 235 190V325H392V298", {
    part: "capillary",
  }),
  text(160, 136, "capillary", { part: "capillary" }),
  path("M392 298A98 98 0 1 1 498 200H482A82 82 0 1 0 392 282Z", {
    part: "tube",
  }),
  text(385, 74, "Bourdon tube", { part: "tube" }),
  path("M490 204L560 230", { part: "gears", tone: "action" }),
  gear(570, 210, 25, 10, 0, { part: "gears", tone: "action" }),
  text(570, 272, "gears", { part: "gears" }),
  arrow(570, 210, 610, 122, { part: "pointer" }),
  path(
    `M554 101A110 110 0 0 1 672 170${[95, 78, 61, 44, 27]
      .map((one) => {
        const a = (one * Math.PI) / 180;
        return `M${570 + 110 * Math.cos(a)} ${210 - 110 * Math.sin(a)}L${570 + 124 * Math.cos(a)} ${210 - 124 * Math.sin(a)}`;
      })
      .join("")}`,
    { part: "pointer" },
  ),
  text(615, 50, "scale", { part: "pointer" }),
];

/** A humidity sensor cut through: a film between two electrodes. */
const humidity = [
  path("M120 170H420", { part: "top", dashed: true, tone: "action" }),
  points(500, 110, 424, 166, "porous top", { part: "top", at: "start" }),
  cut(120, 180, 300, 70, { part: "film" }),
  points(500, 215, 424, 215, "film", { part: "film", at: "start" }),
  line(120, 260, 420, 260, { part: "bottom" }),
  points(500, 300, 424, 262, "electrode", { part: "bottom", at: "start" }),
  [
    [170, 60],
    [250, 40],
    [330, 64],
  ].map(([x, y]) => [
    circle(x, y, 9, "", { part: "vapour", tone: "action" }),
    arrow(x, y + 20, x, y + 86, { part: "vapour", tone: "action" }),
  ]),
  text(60, 60, "H_2O", { part: "vapour", tone: "action" }),
  path("M120 170H70V290M120 260H100V290", { part: "out" }),
  path("M70 290V340H200M100 290V310H200M200 290H290V360H200Z", {
    part: "out",
  }),
  text(245, 325, "C", { part: "out" }),
];

const lesson: Lesson = {
  id: "sensor-characteristics",
  course: "MTE 1101",
  title: "Sensitivity, resolution and the kinds of sensors",
  topics: ["Sensor characteristics", "Classification of sensors"],
  asked:
    "The final of 2021 had four parts of it, for 2 to 4 marks each: a sum with sensitivity and resolution, a thermistor, active against passive, and the humidity sensor. In 2024, 4 marks were for the parts of a measurement system.",
  recap: "write",
  stages: {
    line: {
      label:
        "Output against input of a sensor. The ideal one is a straight line, and its slope is the sensitivity. The real one bends a little.",
      draw: [
        graph({
          at: [80, 40, 520, 310],
          x: [0, 10],
          y: [0, 10],
          xName: "input",
          yName: "output",
          curves: [
            { f: (x) => 0.9 * x, part: "ideal", tone: "action" },
            {
              f: (x) => 0.9 * x + 1.5 * Math.sin((Math.PI * x) / 10),
              part: "real",
              dashed: true,
            },
          ],
        }),
        path("M288 238.4H444V154.7", { part: "slope" }),
        text(366, 266, "Δ input", { part: "slope" }),
        text(460, 205, "Δ output", { part: "slope", at: "start" }),
        text(196, 142, "real", { part: "real" }),
      ],
    },
    instrument: {
      label:
        "An LVDT of 4 millivolts per millimetre, an amplifier with a gain of 250, and a 5 volt meter with 100 divisions, one after the other.",
      draw: instrument,
    },
    thermistor: {
      label:
        "The resistance of a thermistor against temperature. The real curve falls from 200 ohms and gets flatter. A straight line from the same start would reach zero at 45 degrees.",
      draw: [
        graph({
          at: [100, 40, 500, 310],
          x: [20, 60],
          y: [0, 220],
          xName: "°C",
          yName: "R in Ω",
          curves: [
            {
              f: (t) => 200 * Math.exp(-0.04 * (t - 20)),
              part: "real",
              tone: "action",
            },
            {
              f: (t) => 200 * (1 - 0.04 * (t - 20)),
              to: 45,
              part: "line",
              dashed: true,
            },
          ],
          xMarks: [20, 45],
          yMarks: [200],
        }),
        text(420, 180, "real curve", {
          part: "real",
          tone: "action",
          at: "start",
        }),
        text(236, 310, "line", { part: "line" }),
        dot(412.5, 350, { part: "line" }),
      ],
    },
    power: {
      label:
        "Left: a thermocouple, two metals joined at a hot point, gives a voltage by itself. Right: a thermistor changes its resistance and needs a supply to show it.",
      draw: power,
    },
    kinds: {
      head: ["Ask", "One kind", "Other kind"],
      rows: [
        [
          "Own power?",
          "active: thermocouple, piezo",
          "passive: LVDT, strain gauge",
        ],
        ["Output?", "analog: potentiometer", "digital: encoder"],
        ["Touch?", "contact: limit switch", "no contact: ultrasonic"],
      ],
    },
    bourdon: {
      label:
        "A Bourdon thermometer: a bulb in hot water, a thin capillary tube, a C-shaped Bourdon tube, a link with gears, and a pointer on a scale.",
      draw: bourdon,
    },
    system: {
      head: ["Element", "In this thermometer"],
      rows: [
        ["Primary sensing", "bulb with liquid"],
        ["Transmission", "capillary"],
        ["Conversion", "Bourdon tube"],
        ["Manipulation", "link and gears"],
        ["Presentation", "pointer and scale"],
      ],
    },
    humidity: {
      label:
        "A capacitive humidity sensor cut through. Water vapour passes the porous top electrode into a film. A second electrode lies below, and a circuit measures the capacitance.",
      draw: humidity,
    },
    write: {
      steps: [
        "Sensitivity = change of output / change of input",
        "Resolution = smallest readable output / sensitivity",
        "Active makes its own signal, passive needs a supply",
        "GMS: sensing, conversion, manipulation, transmission, processing, presentation",
        "Hygrometer: more water, bigger $\\varepsilon$, bigger $C$",
      ],
    },
  },
  scenes: [
    {
      id: "sensitivity",
      title: "How much for how little",
      lines: [
        {
          say: "A good sensor answers strongly to a small change. This is its sensitivity: the change of the output for one unit of input.",
          cue: "line:ideal,slope",
          formula:
            "S = \\dfrac{\\Delta\\,\\text{output}}{\\Delta\\,\\text{input}}",
        },
        {
          say: "We like a straight line, because then the sensitivity is the same everywhere. A real sensor bends a little. That is its nonlinearity.",
          cue: "line:ideal,real",
        },
        {
          say: "A typical problem joins three parts in a row: an LVDT, an amplifier and a voltmeter.",
          cue: "instrument",
          formula: "",
        },
        {
          say: "Say the LVDT gives two millivolts for half a millimetre. That is four millivolts per millimetre, and the gain makes one volt of it.",
          cue: "instrument:lvdt,amp",
          formula: "S = 250 \\times 4 = 1000\\ \\text{mV/mm}",
        },
      ],
    },
    {
      id: "resolution",
      title: "The smallest step you can see",
      lines: [
        {
          say: "Resolution is the smallest change that you can still read. Start at the meter: five volts on a hundred divisions, read to half a division.",
          cue: "instrument:meter",
          formula: "\\dfrac{5}{100} \\times \\dfrac{1}{2} = 0.025\\ \\text{V}",
        },
        {
          say: "Then go back to millimetres, by dividing by the sensitivity of the whole chain.",
          cue: "instrument",
          formula:
            "\\dfrac{0.025\\ \\text{V}}{1\\ \\text{V/mm}} = 0.025\\ \\text{mm}",
        },
      ],
      stop: {
        question:
          "You double the gain of the amplifier and keep the same voltmeter. What do you win, and what do you lose?",
        choices: [
          "Finer resolution, but only half the range",
          "Finer resolution and twice the range",
          "More range, but a coarser resolution",
          "Nothing changes, because the LVDT is the same",
        ],
        answer: 0,
        because:
          "Each millimetre now gives twice the voltage. So half a division stands for a smaller movement, but the meter is full at half the displacement.",
      },
    },
    {
      id: "thermistor",
      title: "A sensor that bends a lot",
      lines: [
        {
          say: "A thermistor loses a fixed percentage of its resistance with each degree. This one loses four percent.",
          cue: "thermistor:real",
          formula:
            "\\alpha = \\dfrac{1}{R}\\dfrac{dR}{dT} = -0.04\\ \\text{per °C}",
        },
        {
          say: "For a few degrees, a straight line is good enough. But it would reach zero ohms at forty five degrees, and that can't be.",
          cue: "thermistor:line",
          formula: "R \\approx R_0(1 + \\alpha\\,\\Delta T)",
        },
        {
          say: "Each degree takes its share of what is left. So for a big step use the exponential.",
          cue: "thermistor:real",
          formula: "R = R_0\\,e^{\\alpha\\,\\Delta T}",
        },
      ],
    },
    {
      id: "kinds",
      title: "Kinds of sensors",
      lines: [
        {
          say: "Heat the joint of two metals, and you get a voltage by itself. A thermocouple is active: it makes its own signal.",
          cue: "power:active",
        },
        {
          say: "A thermistor only changes its resistance. Without a supply you see nothing, so it is passive.",
          cue: "power:passive",
        },
        {
          say: "You can also sort sensors by their output, analog or digital, and by whether they touch the object.",
          cue: "kinds",
        },
        {
          say: "Humidity is measured by a hygrometer. Water vapour goes through the porous top into a film.",
          cue: "humidity:vapour,top,film",
        },
        {
          say: "Water has a very high permittivity. So the capacitance grows with the humidity, and a circuit turns it into a voltage.",
          cue: "humidity:film,bottom,out",
          formula: "C = \\dfrac{\\varepsilon A}{d}",
        },
      ],
      stop: {
        question: "Which of these sensors is active?",
        choices: [
          "A strain gauge",
          "A piezoelectric crystal",
          "An LVDT",
          "A potentiometer",
        ],
        answer: 1,
        because:
          "A pressed crystal makes its own charge. The other three change a resistance or a coupling, and show nothing without a supply.",
      },
    },
    {
      id: "system",
      title: "A whole measurement system",
      lines: [
        {
          say: "A sensor is only the first part of an instrument. In this thermometer, the liquid in the bulb senses the heat, and its pressure grows.",
          cue: "bourdon:bulb",
        },
        {
          say: "The capillary passes the pressure on. The curved Bourdon tube opens a little: pressure has become movement.",
          cue: "bourdon:capillary,tube",
        },
        {
          say: "Gears make the small movement bigger, and a pointer shows it.",
          cue: "bourdon:gears,pointer",
        },
        {
          say: "Each part has a general name. In electronic systems, a processing element also corrects the data before you see it.",
          cue: "system",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a sum, find the sensitivity of the whole chain first.",
          cue: "write:1",
        },
        {
          say: "Then turn the smallest readable voltage back into the input.",
          cue: "write:2",
        },
        {
          say: "Active or passive: say who gives the power, and name two examples of each.",
          cue: "write:3",
        },
        {
          say: "For a general measurement system, draw the blocks in a row, and explain them with one instrument.",
          cue: "write:4",
        },
        {
          say: "For humidity, draw the film between its electrodes, and follow the water.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const move = rand.of([0.4, 0.5, 0.8]);
    const each = rand.of([2, 5, 6]);
    const gain = rand.of([100, 200, 400]);
    const meter = rand.of([2, 5, 10]);
    const part = rand.of([2, 4, 5]);
    const start = rand.of([100, 200, 500]);
    const loss = rand.of([3, 4, 5]);
    const step = rand.of([10, 15, 20]);
    const chain = (each * gain) / 1000;
    const read = meter / 100 / part;
    return [
      number(
        `The output of an LVDT changes by ${tidy(each * move)} mV when its core moves by ${move} mm. What is its sensitivity in mV/mm?`,
        each,
        "mV/mm",
        `$S = \\dfrac{${tidy(each * move)}}{${move}} = ${each}$ mV/mm.`,
      ),
      number(
        `An LVDT of ${each} mV/mm feeds an amplifier with a gain of ${gain}, and then a voltmeter of ${meter} V with 100 divisions. It can be read to 1/${part} of a division. What is the resolution of the instrument in mm?`,
        read / chain,
        "mm",
        `The chain gives $${gain} \\times ${each} = ${gain * each}$ mV/mm. The smallest reading is $\\dfrac{${meter}}{100} \\times \\dfrac{1}{${part}} = ${tidy(read)}$ V $= ${tidy(read * 1000)}$ mV. So the resolution is $\\dfrac{${tidy(read * 1000)}}{${gain * each}} = ${tidy(read / chain, 3)}$ mm.`,
      ),
      number(
        `A sensor chain gives ${tidy(chain)} V for each millimetre. The voltmeter goes up to ${meter} V. What is the largest displacement that it can show, in mm?`,
        meter / chain,
        "mm",
        `$\\dfrac{${meter}}{${tidy(chain)}} = ${tidy(meter / chain, 3)}$ mm. More gain would shorten this range.`,
      ),
      number(
        `A thermistor has ${start} Ω at 25 °C and a temperature coefficient of −${loss} % per °C. What is its resistance at ${25 + step} °C? Use the exponential formula.`,
        start * Math.exp((-loss * step) / 100),
        "Ω",
        `$R = ${start}\\,e^{-${loss / 100} \\times ${step}} = ${start}\\,e^{-${tidy((loss * step) / 100)}} = ${tidy(start * Math.exp((-loss * step) / 100), 3)}$ Ω. The straight line would give ${tidy(start * (1 - (loss * step) / 100))} Ω, which is too low.`,
      ),
      sort(
        rand,
        "Active or passive?",
        {
          Active: ["Thermocouple", "Piezoelectric crystal", "Solar cell"],
          Passive: ["Thermistor", "Strain gauge", "LVDT"],
        },
        "Active ones make their own voltage. Passive ones change a resistance, an inductance or a capacitance, so they need a supply.",
      ),
      order(
        rand,
        "Follow the signal through a Bourdon thermometer.",
        [
          "The liquid in the bulb gets hot and its pressure rises",
          "The capillary carries the pressure to the gauge",
          "The Bourdon tube opens a little",
          "Gears make the movement bigger",
          "The pointer shows the temperature",
        ],
        "Sensing, transmission, conversion, manipulation, presentation.",
      ),
      choice(
        rand,
        "Why does the capacitance of a humidity sensor grow in moist air?",
        [
          "The film takes in water, and its permittivity rises",
          "The water pushes the electrodes further apart",
          "The film dries out and becomes a better insulator",
          "The water joins the two electrodes and makes a short",
        ],
        "Water has a relative permittivity of about 80, and the dry film only a few. In $C = \\varepsilon A/d$, only $\\varepsilon$ changes much.",
      ),
    ];
  },
  written: [
    (rand) => {
      const move = rand.of([0.5, 0.8]);
      const each = rand.of([4, 5]);
      const gain = rand.of([200, 250]);
      const meter = rand.of([5, 10]);
      const read = meter / 100 / 5;
      const chain = (each * gain) / 1000;
      return {
        ask: `An LVDT gives ${tidy(each * move)} mV when its core moves by ${move} mm. An amplifier with a gain of ${gain} joins it to a ${meter} V voltmeter with 100 divisions, which can be read to 1/5 of a division. Find (i) the sensitivity of the LVDT, (ii) the sensitivity of the whole instrument, and (iii) its resolution in mm.`,
        guide: [
          [
            1,
            `(i) $S = \\dfrac{${tidy(each * move)}}{${move}} = ${each}$ mV/mm`,
          ],
          [1, `(ii) $${gain} \\times ${each} = ${gain * each}$ mV/mm`],
          [
            1,
            `Smallest reading: $\\dfrac{${meter}}{100} \\times \\dfrac{1}{5} = ${tidy(read)}$ V $= ${tidy(read * 1000)}$ mV`,
          ],
          [
            1,
            `(iii) Resolution $= \\dfrac{${tidy(read * 1000)}}{${gain * each}} = ${tidy(read / chain, 3)}$ mm`,
          ],
        ],
      };
    },
    () => ({
      ask: "Name the elements of a general measurement system in a block diagram. Explain each one with a Bourdon thermometer or another instrument.",
      guide: [
        [
          1,
          "Block diagram: primary sensing, variable conversion, variable manipulation, data transmission, data processing, data presentation, observer",
        ],
        [
          1,
          "Sensing: the liquid in the bulb takes up heat, and its pressure rises. Transmission: the capillary carries the pressure",
        ],
        [
          1,
          "Conversion: the Bourdon tube turns pressure into a small movement. Manipulation: link and gears make it bigger",
        ],
        [
          1,
          "Presentation: pointer and scale. Processing means correcting the data, and not every instrument has it",
        ],
      ],
      figure: {
        label:
          "A Bourdon thermometer with bulb, capillary, Bourdon tube, gears and pointer.",
        draw: bourdon,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "dd7ca625-42c5-4edb-a486-94a5bf46b45c",
      "16bf63a3-689e-4d01-a053-680473621897",
      "4caec363-18ae-406a-bf73-270e48a44f3b",
      "bdfd1dd9-606d-456f-8411-e357a767a886",
      "ec6cf7d4-865b-49eb-b808-7a44d2a19baa",
    ],
  },
};
export default lesson;
