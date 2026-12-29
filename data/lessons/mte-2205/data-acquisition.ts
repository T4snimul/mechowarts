import {
  arrow,
  box,
  circle,
  dot,
  ground,
  line,
  path,
  resistor,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bead, flow, trace } from "./parts";

const rough = (x: number) =>
  0.13 * Math.sin(x / 1.9) + 0.1 * Math.sin(x / 1.3 + 1);
const wave = (x: number) => Math.sin(((x - 6) / 128) * 2 * Math.PI);

/** The same signal after each step, on one scale from below 0 V to 5 V. */
const fit: Draw = [
  path("M66 110H674M66 250H674", { tone: "soft", dashed: true }),
  text(54, 110, "5 V", { small: true, at: "end" }),
  text(54, 250, "0", { small: true, at: "end" }),
  [
    ["raw", (x: number) => 0.03 * wave(x) + 0.03 * rough(x) * 8],
    ["amplify", (x: number) => 2.25 * wave(x) + 2 * rough(x)],
    ["shift", (x: number) => 2.5 + 2.25 * wave(x) + 2 * rough(x)],
    ["filter", (x: number) => 2.5 + 2.25 * wave(x)],
  ].map(([name, f], i) => [
    trace(
      (x) => [78 + i * 152 + x, 250 - 28 * (f as (x: number) => number)(x)],
      0,
      132,
      { part: String(name), tone: "action" },
      200,
    ),
    text(146 + i * 152, 380, String(name), { part: String(name) }),
    i ? line(68 + i * 152, 40, 68 + i * 152, 345, { tone: "soft" }) : [],
  ]),
];

/** A diode on a wire that runs down. Its tip points up. */
const diode = (x: number, y: number, look?: Look) =>
  path(
    `M${x} ${y - 50}V${y + 50}M${x - 16} ${y - 14}h32M${x - 16} ${y + 14}h32l-16 -28z`,
    look,
  );

const chain: Draw = [
  [
    ["T", 60],
    ["p", 150],
    ["x", 240],
  ].map(([name, y]) => [
    circle(32, Number(y), 26, String(name), { part: "sensors" }),
    arrow(60, Number(y), 82, Number(y), { part: "fit" }),
    box(86, Number(y) - 28, 76, 56, "fit", { part: "fit" }),
    arrow(164, Number(y), 194, Number(y), { part: "mux" }),
  ]),
  path("M198 26L282 70V230L198 274Z", { part: "mux", tone: "action" }),
  text(241, 150, "MUX", { part: "mux", tone: "action" }),
  arrow(285, 150, 316, 150, { part: "hold" }),
  box(320, 112, 102, 76, "S/H", { part: "hold" }),
  arrow(423, 150, 456, 150, { part: "adc" }),
  box(460, 112, 110, 76, "ADC", { part: "adc" }),
  path("M573 150H610V270", { part: "cpu" }),
  arrow(610, 262, 610, 281, { part: "cpu" }),
  box(506, 285, 166, 66, "processor", { part: "cpu", tone: "action" }),
  path("M530 285V250H233V262", { part: "select", dashed: true }),
  arrow(233, 268, 233, 255, { part: "select" }),
  arrow(503, 318, 459, 318, { part: "memory" }),
  box(315, 285, 140, 66, "memory", { part: "memory" }),
  path("M590 351V392H150V360", { part: "display" }),
  arrow(150, 372, 150, 355, { part: "display" }),
  box(80, 285, 140, 66, "display", { part: "display" }),
];

const slots = 12;

const lesson: Lesson = {
  id: "data-acquisition",
  course: "MTE 2205",
  title: "Data acquisition: from sensors to a processor",
  topics: [
    "Data acquisition system and microprocessor applications in instrumentation",
    "Analog signal Preprocessing",
  ],
  asked:
    "The finals of 2015, 2016 and 2018 asked what signal conditioning does, in parts of 3 or 4 marks. No paper in our bank asked for the whole data acquisition system so far, so know its blocks and what the processor adds.",
  recap: "write",
  stages: {
    fit: {
      label:
        "One signal in four steps. Raw, it is tiny and noisy. After the amplifier it swings above and below zero. After the shift it lies between 0 and 5 volts. After the filter it is smooth.",
      draw: fit,
    },
    guard: {
      label:
        "The input of an instrument. A resistor and two diodes, to 5 volts and to ground, protect it. Then an LED sends light over a gap to a receiver, which belongs to the computer.",
      draw: [
        dot(24, 200, { part: "clamp" }),
        text(30, 164, "in", { part: "clamp" }),
        resistor(24, 200, 150, "R", { part: "clamp" }),
        diode(200, 150, { part: "clamp", tone: "action" }),
        diode(200, 250, { part: "clamp", tone: "action" }),
        line(174, 200, 200, 200, { part: "clamp" }),
        dot(200, 200, { part: "clamp" }),
        text(200, 74, "5 V", { part: "clamp" }),
        ground(200, 300, { part: "clamp" }),
        path("M200 200H310V230M310 262V300M294 230h32l-16 28zM294 260h32", {
          part: "light",
        }),
        ground(310, 300, { part: "light" }),
        flow(338, 238, 460, 238, { part: "light", tone: "action" }),
        flow(338, 262, 460, 262, { part: "light", tone: "action" }),
        text(310, 170, "LED", { part: "light" }),
        path("M400 40V340", { part: "light gap", dashed: true }),
        text(400, 376, "no current", { part: "light gap" }),
        path("M490 262V300M490 230V200H524M474 262h32l-16 -28zM474 232h32", {
          part: "light",
        }),
        ground(490, 300, { part: "light" }),
        box(528, 165, 146, 70, "computer", { part: "computer" }),
      ],
    },
    jobs: {
      head: ["Step", "Why"],
      rows: [
        ["Convert", "make a voltage"],
        ["Amplify", "fill the range"],
        ["Shift", "nothing below zero"],
        ["Filter", "no noise, no aliasing"],
        ["Protect", "no damage, no shock"],
        ["Linearise", "a straight scale"],
      ],
    },
    chain: {
      label:
        "A data acquisition system. Three sensors each have their own conditioning. A multiplexer passes them one by one to a sample and hold, and to an ADC. The processor stores and shows the numbers, and switches the multiplexer.",
      draw: chain,
    },
    share: {
      label:
        "Twelve time slots of an ADC, shared by four channels. Channel one gets every fourth slot, so its wave has only three samples in this time.",
      draw: [
        text(40, 26, "ADC", { part: "slots", at: "start" }),
        Array.from({ length: slots }, (_, i) => [
          box(40 + i * 50, 56, 50, 60, String((i % 4) + 1), {
            part: i % 4 ? "slots" : "slots one",
            tone: i % 4 ? "ink" : "action",
          }),
        ]),
        text(40, 164, "channel 1", {
          part: "one wave",
          tone: "action",
          at: "start",
        }),
        trace((x) => [x, 280 - 70 * Math.sin((x + 10) / 58)], 40, 640, {
          part: "wave",
        }),
        [0, 4, 8].map((i) => {
          const x = 65 + i * 50;
          const y = 280 - 70 * Math.sin((x + 10) / 58);
          return [
            line(x, 190, x, 370, { part: "one", tone: "soft", dashed: true }),
            bead(x, y, { part: "one wave", tone: "action" }),
          ];
        }),
        arrow(40, 385, 640, 385),
      ],
    },
    skew: {
      label:
        "Samples of three channels. On the left they are taken in turn, so they are a little apart in time. On the right all three are taken at the same moment.",
      draw: [
        text(200, 40, "in turn", { part: "turn" }),
        text(520, 40, "together", { part: "together", tone: "action" }),
        [1, 2, 3].map((channel, i) => [
          text(30, 120 + i * 85, String(channel)),
          line(70, 120 + i * 85, 330, 120 + i * 85, {
            part: "turn",
            tone: "soft",
          }),
          line(400, 120 + i * 85, 660, 120 + i * 85, {
            part: "together",
            tone: "soft",
          }),
          [0, 1, 2].map((again) => [
            bead(100 + again * 84 + i * 24, 120 + i * 85, { part: "turn" }),
            bead(436 + again * 90, 120 + i * 85, {
              part: "together",
              tone: "action",
            }),
          ]),
        ]),
        [0, 1, 2].map((again) => [
          line(100 + again * 84 - 10, 85, 100 + again * 84 + 64, 325, {
            part: "turn",
            dashed: true,
          }),
          line(436 + again * 90, 85, 436 + again * 90, 325, {
            part: "together",
            tone: "action",
            dashed: true,
          }),
        ]),
        arrow(70, 360, 330, 360, { part: "turn" }),
        arrow(400, 360, 660, 360, { part: "together" }),
        text(200, 392, "time", { part: "turn" }),
        text(530, 392, "time", { part: "together" }),
      ],
    },
    adds: {
      head: ["Job", "How"],
      rows: [
        ["Linearise", "table in memory"],
        ["Average", "mean of samples"],
        ["Calibrate", "zero, reference"],
        ["Alarm", "compare with limits"],
        ["Communicate", "a bus or a network"],
      ],
    },
    self: {
      label:
        "An instrument that calibrates itself. The processor turns a switch between the signal, a known reference and zero. All three go through the same amplifier and ADC.",
      draw: [
        text(12, 90, "signal", { part: "signal", at: "start" }),
        text(12, 210, "reference", { part: "known", at: "start" }),
        text(12, 330, "zero", { part: "known", at: "start" }),
        path("M112 90H176M86 330H176", { part: "signal known" }),
        line(156, 210, 176, 210, { part: "known" }),
        dot(176, 90, { part: "signal" }),
        dot(176, 210, { part: "known" }),
        dot(176, 330, { part: "known" }),
        line(176, 210, 246, 210, { part: "switch", tone: "action" }),
        dot(246, 210, { part: "switch", tone: "action" }),
        line(246, 210, 286, 210),
        path("M286 160V260L372 210Z", { part: "same" }),
        arrow(374, 210, 400, 210, { part: "same" }),
        box(404, 174, 84, 72, "ADC", { part: "same" }),
        arrow(490, 210, 508, 210, { part: "cpu" }),
        box(512, 174, 160, 72, "processor", { part: "cpu" }),
        path("M592 248V360H246V240", { part: "switch", dashed: true }),
        arrow(246, 250, 246, 222, { part: "switch" }),
      ],
    },
    write: {
      steps: [
        "Protect, amplify, shift, filter: a reason for each",
        "MUX, sample and hold, ADC, processor, memory, display",
        "$f_{ADC} > N \\cdot 2f_{max}$",
        "In turn: cheap. Together: no time shift",
        "Processor: linearise, average, calibrate, alarm",
      ],
    },
  },
  scenes: [
    {
      id: "fit",
      title: "Make the signal fit",
      lines: [
        {
          say: "A sensor gives a small and noisy signal. The ADC wants a clean voltage, here from zero to five volts. Signal conditioning closes this gap.",
          cue: "fit:raw",
        },
        {
          say: "First amplify. Forty millivolts would use only eight of the thousand steps of a ten bit ADC. This gain fills the whole range.",
          text: "First amplify. 40 mV would use only 8 of the 1024 steps of a 10 bit ADC. This gain fills the whole range.",
          cue: "fit:amplify",
          formula: "125 \\times 40\\text{ mV} = 5\\text{ V}",
        },
        {
          say: "But it still swings below zero, and the ADC would cut that off. So shift it up by half of the range.",
          cue: "fit:shift",
          formula: "+\\,2.5\\text{ V}",
        },
        {
          say: "Then a low pass filter takes away noise, and all that is faster than half the sampling rate. Behind the ADC it would be too late.",
          cue: "fit:filter",
          formula: "f_c < f_s/2",
        },
        {
          say: "At the very front stands the protection. The resistor limits the current, and two diodes lead away any voltage that is too high or too low.",
          cue: "guard:clamp",
          formula: "",
        },
        {
          say: "Is the machine dangerous? Then light carries the signal over a gap that no current can cross. This is isolation.",
          cue: "guard:light,gap,computer",
        },
      ],
      stop: {
        question:
          "A signal goes from -1 V to 1 V. The ADC takes 0 to 5 V. What makes it fit best?",
        say: "A signal goes from minus one volt to one volt. The ADC takes zero to five volts. What makes it fit best?",
        choices: [
          "A gain of 5, without a shift",
          "A gain of 5, and a shift of 2.5 V",
          "A gain of 2.5, and a shift of 2.5 V",
          "A gain of 2.5, without a shift",
        ],
        answer: 2,
        because:
          "The signal is 2 V high, and 2.5 times 2 V is 5 V. It then goes from -2.5 to 2.5 V, so 2.5 V more puts it between 0 and 5 V.",
      },
    },
    {
      id: "chain",
      title: "One ADC for many sensors",
      lines: [
        {
          say: "A machine has many sensors, but one ADC can serve them all. The multiplexer is a switch that lets them through one after the other.",
          cue: "chain:sensors,fit,mux",
        },
        {
          say: "The sample and hold keeps each value still, while the ADC turns it into a number.",
          cue: "chain:hold,adc",
        },
        {
          say: "The processor stores and shows the numbers, and tells the multiplexer who is next. All this is a data acquisition system, or DAQ.",
          cue: "chain:cpu,memory,display,select",
        },
      ],
    },
    {
      id: "share",
      title: "Sharing the speed",
      lines: [
        {
          say: "The channels share the speed of the ADC. Here four take turns, so each one gets only a quarter of the samples.",
          cue: "share:slots,one",
          formula: "f_{channel} = \\dfrac{f_{ADC}}{N}",
        },
        {
          say: "And this quarter still has to be more than twice the highest frequency in the signal.",
          cue: "share:wave,one",
          formula: "f_{ADC} > N \\cdot 2f_{max}",
        },
        {
          say: "There is another catch. The values are taken in turn, so they don't belong to the same moment.",
          cue: "skew:turn",
          formula: "",
        },
        {
          say: "For the power of a motor you need voltage and current together. Then each channel gets its own sample and hold, and all of them freeze at once.",
          cue: "skew:together",
        },
      ],
      stop: {
        question:
          "Eight channels share an ADC with 80 000 samples per second. Which frequency can each channel still show, in theory?",
        say: "Eight channels share an ADC with eighty thousand samples per second. Which frequency can each channel still show, in theory?",
        choices: [
          "Below 40 000 Hz",
          "Below 10 000 Hz",
          "Below 5 000 Hz",
          "Below 80 000 Hz",
        ],
        answer: 2,
        because:
          "Each channel gets $80\\,000/8 = 10\\,000$ samples per second. More than two are needed for each wave, so it ends at 5 000 Hz.",
      },
    },
    {
      id: "micro",
      title: "What the processor adds",
      lines: [
        {
          say: "A processor makes an instrument better. A table in its memory straightens the bent curve of a sensor. This is linearising.",
          cue: "adds:1",
        },
        {
          say: "It takes the mean of many samples. With sixteen of them, random noise gets four times smaller.",
          text: "It takes the mean of many samples. With 16 of them, random noise gets 4 times smaller.",
          cue: "adds:2",
          formula: "\\dfrac{\\text{noise}}{\\sqrt{n}}",
        },
        {
          say: "It calibrates itself. Now and then it measures a true zero and a known reference, and corrects every value with them.",
          cue: "self:known,switch,cpu",
          formula: "V = V_{ref}\\,\\dfrac{N - N_0}{N_{ref} - N_0}",
        },
        {
          say: "It also compares each value with its limits, gives an alarm, and sends everything to other computers.",
          cue: "adds:5",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For signal conditioning, name each step with its reason, and draw what it does to the signal.",
          cue: "jobs",
        },
        {
          say: "For the system, draw the blocks from the sensors to the display.",
          cue: "write:2",
        },
        {
          say: "Share the rate between the channels, and say when they must be taken together.",
          cue: "write:4",
        },
        {
          say: "Then give four jobs of the processor.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const span = rand.of([20, 25, 40, 50, 100]);
    const channels = rand.of([4, 8, 16]);
    const total = rand.of([32000, 64000, 96000]);
    const samples = rand.of([4, 16, 25, 100]);
    const noise = rand.of([10, 20]);
    const count = rand.of([124, 224, 324, 424]);
    return [
      number(
        `A sensor gives 0 to ${span} mV. The ADC takes 0 to 5 V. Which gain uses its whole range?`,
        5000 / span,
        "",
        `$5000/${span} = ${5000 / span}$. A smaller gain wastes steps, and a bigger one cuts off the top.`,
      ),
      order(
        rand,
        "Put the parts of a data acquisition system in the order of the signal.",
        [
          "Amplifier",
          "Low pass filter",
          "Multiplexer",
          "Sample and hold",
          "ADC",
          "Processor",
        ],
        "Every sensor has its own amplifier and filter. After the multiplexer all of them share the same parts.",
      ),
      sort(
        rand,
        "Is this done before the ADC, or by the processor after it?",
        {
          "Before the ADC": [
            "Protection against 230 V",
            "Removing all above half the sampling rate",
            "Moving the zero to the middle of the range",
          ],
          "By the processor": [
            "The mean of 100 values",
            "Straightening a bent curve with a table",
            "An alarm at 90 °C",
          ],
        },
        "The ADC needs a safe signal that fits its range and has no fast parts. All that is only calculation can come later.",
      ),
      number(
        `${channels} channels share an ADC with ${total} samples per second. Below which frequency must each signal stay, in Hz?`,
        total / channels / 2,
        "Hz",
        `Each channel gets $${total}/${channels} = ${total / channels}$ samples per second. Half of it is ${total / channels / 2} Hz.`,
      ),
      number(
        `The noise on a reading is ${noise} mV. The processor takes the mean of ${samples} samples. How big is the random noise now, in mV?`,
        noise / Math.sqrt(samples),
        "mV",
        `$${noise}/\\sqrt{${samples}} = ${noise}/${Math.sqrt(samples)} = ${noise / Math.sqrt(samples)}$ mV. The price is time: each result needs ${samples} samples.`,
      ),
      number(
        `An instrument reads its zero as 24, and its reference of 2.5 V as 524. The signal gives ${count}. How big is it, in V?`,
        (2.5 * (count - 24)) / 500,
        "V",
        `$2.5 \\times \\dfrac{${count} - 24}{524 - 24} = ${(2.5 * (count - 24)) / 500}$ V. An error of the amplifier cancels, because all three went through it.`,
      ),
      choice(
        rand,
        "Three sensors measure the vibration of one shaft, and their time shift matters. What does the system need?",
        [
          "A sample and hold for each channel, all switched at once",
          "One sample and hold behind the multiplexer",
          "A better filter in front of each channel",
          "A display with three lines",
        ],
        "Behind the multiplexer the values come one after the other, so the system adds a time shift of its own.",
      ),
    ];
  },
  written: [
    (rand) => {
      const half = rand.of([10, 20, 25]);
      const rate = rand.of([500, 1000, 2000]);
      return {
        ask: `A load cell gives -${half} to ${half} mV on a cable beside a big motor. The ADC takes 0 to 5 V, and makes ${rate} samples per second. Which steps does the signal need before the ADC? Give a value where you can, and a reason for each.`,
        guide: [
          [
            1,
            "Protection at the input: a resistor and two diodes, or isolation, so that a fault of the motor does no damage",
          ],
          [
            1,
            `Amplifier: $5\\text{ V}/${2 * half}\\text{ mV} = ${5000 / (2 * half)}$, so that all steps of the ADC are used`,
          ],
          [1, "Shift by 2.5 V, so that no value lies below zero"],
          [
            1,
            `Low pass filter below ${rate / 2} Hz: it takes away noise of the motor, and prevents aliasing`,
          ],
        ],
        figure: { label: "The signal after each step.", draw: fit },
      };
    },
    (rand) => {
      const sensors = rand.of([6, 8, 12]);
      const hz = rand.of([50, 100, 200]);
      return {
        ask: `A test bench has ${sensors} sensors, with signals up to ${hz} Hz, and only one ADC. Draw the whole system, find the lowest sampling rate of the ADC, and give two jobs that a microprocessor does here.`,
        guide: [
          [
            2,
            "The blocks: sensors, conditioning, multiplexer, sample and hold, ADC, processor, memory, display",
          ],
          [
            1,
            `More than $2 \\times ${hz} = ${2 * hz}$ samples per second for one channel`,
          ],
          [
            1,
            `For all: more than $${sensors} \\times ${2 * hz} = ${sensors * 2 * hz}$. In practice five times as much`,
          ],
          [
            1,
            "Two jobs, such as linearising, averaging, calibration, alarm, sending the data",
          ],
        ],
        figure: { label: "A data acquisition system.", draw: chain },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "8edaf1a7-4594-4ced-9f76-8df34370af7b",
      "a0cde99c-0ddf-433f-9b31-f2d1e6944b91",
    ],
  },
};
export default lesson;
