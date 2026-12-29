import { arrow, box, circle, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { trace } from "./parts";

/** A place on the scale of the dial, by its angle above the cold mark. */
const onScale = (angle: number, r = 391): [number, number] => [
  195 + r * Math.cos((angle * Math.PI) / 180),
  275 - r * Math.sin((angle * Math.PI) / 180),
];

const dial = [
  path("M56 225V335M56 240l-22 18M56 265l-22 18M56 290l-22 18M56 315l-22 18", {
    part: "strip",
  }),
  line(56, 280, 586, 275, { part: "cold", tone: "soft", dashed: true }),
  path("M56 262Q210 262 330 197L336 213Q212 280 56 280Z", { part: "strip" }),
  path("M56 280Q212 280 336 213L342 229Q214 298 56 298Z", {
    part: "strip more",
    tone: "action",
  }),
  text(185, 210, "grows less", { part: "strip" }),
  text(210, 335, "grows more", { part: "strip more", tone: "action" }),
  arrow(336, 213, 532, 96, { part: "pointer", tone: "action" }),
  trace((angle) => onScale(angle), -4, 38, { part: "scale" }),
  [0, 7, 14, 21, 28, 35].map((angle) =>
    line(...onScale(angle), ...onScale(angle, 407), { part: "scale" }),
  ),
  text(616, 275, "cold", { part: "scale", at: "start" }),
  text(572, 74, "hot", { part: "scale pointer", at: "start" }),
];

/** The blocks inside the package, and how far each stage goes. */
const grow = [
  box(10, 40, 165, 74, "element", { part: "element", tone: "action" }),
  arrow(178, 77, 201, 77, { part: "amp" }),
  box(205, 40, 155, 74, "amplifier", { part: "amp" }),
  arrow(363, 77, 386, 77, { part: "adc" }),
  box(390, 40, 90, 74, "ADC", { part: "adc" }),
  arrow(483, 77, 506, 77, { part: "cpu" }),
  box(510, 40, 160, 74, "processor", { part: "cpu" }),
  box(10, 160, 165, 48, "electrical", { part: "electrical" }),
  box(10, 220, 350, 48, "electronic", { part: "electronic" }),
  box(10, 280, 470, 48, "digital", { part: "digital" }),
  box(10, 340, 660, 48, "smart", { part: "smart", tone: "action" }),
];

const rough = (x: number) =>
  9 * Math.sin(x / 2.3) + 7 * Math.sin(x / 3.7 + 1) + 4 * Math.sin(x / 1.4);
const bits = [1, 0, 1, 1, 0, 1];

const lesson: Lesson = {
  id: "sensor-evolution",
  course: "MTE 2205",
  title: "How sensors evolved: from a dial to a chip",
  topics: ["Sensor Evolution"],
  asked:
    "No paper in our bank asked for the evolution itself so far. Its last steps are asked: conventional against smart sensors, and the Internet of Things. So know the stages, and what each one added, for 3 or 4 marks.",
  recap: "write",
  stages: {
    dial: {
      label:
        "A bimetal thermometer. A strip of two metals is held at the left. The lower metal grows more with heat, so the strip bends up, and the pointer at its end moves from cold to hot on a scale.",
      draw: dial,
    },
    wire: {
      label:
        "A sensor in a tank. Two long wires bring its signal to a meter in the control room. The water has 20 degrees, but the meter shows 25.",
      draw: [
        path("M30 170V380H230V170", { part: "tank" }),
        path("M30 215Q55 203 80 215T130 215T180 215T230 215", {
          part: "tank",
          tone: "soft",
        }),
        text(194, 270, "20°", { part: "tank wires" }),
        path("M106 120H154V340H106Z", { part: "sensor", tone: "action" }),
        path("M120 120V250l-8 8 16 12 -16 12 16 12 -16 12 14 10H140V120", {
          part: "sensor",
          tone: "action",
        }),
        text(250, 310, "sensor", {
          part: "sensor",
          tone: "action",
          at: "start",
        }),
        path("M120 120V50H560V80M140 120V90H500V130H510", { part: "wires" }),
        text(335, 130, "2 Ω of wire", { part: "wires" }),
        circle(560, 130, 50, "25°", { part: "meter" }),
        path("M450 14H670V215H450Z", { part: "room", dashed: true }),
        text(560, 248, "control room", { part: "room" }),
      ],
    },
    grow: {
      label:
        "Four blocks in a row: element, amplifier, ADC and processor. An electrical sensor has only the element. An electronic one goes up to the amplifier, a digital one up to the ADC, and a smart one has all four.",
      draw: grow,
    },
    noise: {
      label:
        "Above, a voltage with noise on it. Below, pulses with the same noise. They can still be read as one, zero, one, one, zero, one.",
      draw: [
        text(30, 24, "voltage", { part: "voltage", at: "start" }),
        trace(
          (x) => [x, 110 - 30 * Math.sin((x - 30) / 95) - rough(x)],
          30,
          650,
          { part: "voltage" },
          400,
        ),
        text(30, 200, "digital", {
          part: "digital",
          tone: "action",
          at: "start",
        }),
        path("M30 290H650", { part: "digital", tone: "soft", dashed: true }),
        trace(
          (x) => [
            x,
            (bits[Math.min(5, Math.floor((x - 30) / 104))] ? 250 : 330) -
              rough(x),
          ],
          30,
          650,
          { part: "digital", tone: "action" },
          500,
        ),
        bits.map((bit, i) =>
          text(82 + i * 104, 388, String(bit), { part: "digital" }),
        ),
      ],
    },
    net: {
      label:
        "Three small sensors send by radio to a gateway. It passes the values to the internet. A phone shows them, and turns the heater down.",
      draw: [
        [70, 200, 330].map((y) => [
          box(20, y - 32, 64, 64, y === 70 ? "T" : y === 200 ? "p" : "T", {
            part: "sensors",
            tone: "action",
          }),
          path(
            `M98 ${y - 14}q14 14 0 28M112 ${y - 24}q24 24 0 48M126 ${y - 34}q34 34 0 68`,
            { part: "sensors radio", tone: "action" },
          ),
        ]),
        box(210, 165, 140, 70, "gateway", { part: "radio" }),
        arrow(353, 185, 470, 130, { part: "cloud" }),
        path(
          "M500 145a37 37 0 0 1 2 -74a52 52 0 0 1 98 -14a45 45 0 0 1 32 88Z",
          { part: "cloud" },
        ),
        text(566, 108, "internet", { part: "cloud" }),
        arrow(566, 150, 566, 206, { part: "phone" }),
        path("M516 210H616V390H516ZM516 236H616M516 364H616", {
          part: "phone",
        }),
        text(566, 300, "68°", { part: "phone", tone: "action" }),
        arrow(512, 330, 354, 330, { part: "phone heater" }),
        box(210, 298, 140, 64, "heater", { part: "heater" }),
      ],
    },
    table: {
      head: ["Stage", "New", "Problem"],
      rows: [
        ["Mechanical", "pointer", "read there"],
        ["Electrical", "wire", "weak"],
        ["Electronic", "amplifier", "noise"],
        ["Digital", "ADC, bus", "false values"],
        ["Smart", "processor", "wires, price"],
        ["Network", "radio", "battery"],
      ],
    },
    write: {
      steps: [
        "Mechanical, electrical, electronic, digital, smart, network",
        "Each one: what is new, what is still a problem",
        "Drawing: element, amplifier, ADC, processor",
        "One example, from the dial to the phone",
      ],
    },
  },
  scenes: [
    {
      id: "dial",
      title: "A dial on the tank",
      lines: [
        {
          say: "How hot is the water in a tank? The first sensors answered with a movement that you can see.",
          cue: "dial:pointer,scale",
        },
        {
          say: "This is a bimetal strip, two metals joined flat. One grows more with heat, so the strip bends and moves the pointer.",
          cue: "dial:strip,more",
        },
        {
          say: "It needs no supply. But somebody has to stand beside it to read it.",
          cue: "dial:pointer,scale",
        },
      ],
    },
    {
      id: "wire",
      title: "A signal in a wire",
      lines: [
        {
          say: "Electrical sensors brought the value to another room. Heat changes the resistance of a thin wire, and a meter far away shows it.",
          cue: "wire:sensor,meter,room",
        },
        {
          say: "Now one person can watch a whole factory, and a controller can use the signal too.",
          cue: "wire:meter,room",
        },
        {
          say: "But the signal is weak. One degree changes a common sensor by only about zero point four ohms.",
          text: "But the signal is weak. 1 °C changes a common sensor by only about 0.4 Ω.",
          cue: "wire:sensor",
          formula: "0.4\\ \\Omega \\text{ for each °C}",
        },
        {
          say: "The long wires add their resistance. Two ohms look like five degrees more.",
          text: "The long wires add their resistance. 2 Ω look like 5 °C more.",
          cue: "wire:wires,meter",
          formula:
            "\\dfrac{2\\ \\Omega}{0.4\\ \\Omega/\\text{°C}} = 5\\ \\text{°C}",
        },
      ],
      stop: {
        question:
          "A good electrical sensor in a far tank always reads some degrees too much. What is the reason?",
        choices: [
          "The current cools the water",
          "The wires add their own resistance",
          "The signal needs time on its way",
          "The meter needs no supply",
        ],
        answer: 1,
        because:
          "The meter can't tell the resistance of the wires from that of the sensor. The next stage solves this with an amplifier beside the sensor.",
      },
    },
    {
      id: "inside",
      title: "Electronics move in",
      lines: [
        {
          say: "The cure is an amplifier right beside the element, in the same package. This is an electronic sensor.",
          cue: "grow:element,amp,electronic",
        },
        {
          say: "It sends a strong signal, for example ten millivolts for each degree. The wires hardly matter any more.",
          text: "It sends a strong signal, for example 10 mV for each °C. The wires hardly matter any more.",
          cue: "grow:amp,electronic",
        },
        {
          say: "But it is still a voltage, so noise on the way changes the value a little.",
          cue: "noise:voltage",
        },
        {
          say: "A digital sensor has an ADC inside too, and sends ones and zeros. Noise makes them rough, but a one is still a one.",
          cue: "noise:digital",
        },
        {
          say: "It also has an address. So many sensors can share the same few wires, called a bus.",
          cue: "grow:adc,digital",
        },
      ],
      stop: {
        question:
          "A wire picks up 5 mV of noise. One sensor on it sends 10 mV for each °C, another one sends bits of 0 V and 5 V. What do you read?",
        say: "A wire picks up five millivolts of noise. One sensor on it sends ten millivolts for each degree. Another one sends bits of zero and five volts. What do you read?",
        choices: [
          "Both are wrong by 0.5 °C",
          "Both are right",
          "The first is 0.5 °C off, the second is right",
          "The second is wrong, because it has more parts",
        ],
        answer: 2,
        because:
          "5 mV is half of 10 mV, so half a degree. A bit would need more than 2 V of noise to turn from 0 into 1.",
      },
    },
    {
      id: "net",
      title: "Smart, small and connected",
      lines: [
        {
          say: "A digital sensor also sends wrong numbers. A smart one has a processor, which corrects the value, tests itself, and gives an alarm.",
          cue: "grow:cpu,smart",
        },
        {
          say: "Sensors also became tiny. MEMS are small moving parts on a chip, made in thousands, so they are cheap.",
          cue: "net:sensors",
        },
        {
          say: "Give each one a radio, and hundreds work without a wire. This is a sensor network.",
          cue: "net:sensors,radio",
        },
        {
          say: "When things report over the internet and act on it, we call it the Internet of Things, or IoT. The tank calls your phone, and its heater goes down.",
          text: "When things report over the internet and act on it, we call it the Internet of Things (IoT). The tank calls your phone, and its heater goes down.",
          cue: "net:cloud,phone,heater",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name the six stages in their order.",
          cue: "write:1",
        },
        {
          say: "For each one, write what is new, and which problem the next stage solves.",
          cue: "table",
        },
        {
          say: "Draw the four blocks, and mark how far each stage goes.",
          cue: "grow:electrical,electronic,digital,smart",
        },
        {
          say: "Then follow one example from the dial to the phone.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wire = rand.of([0.5, 0.8, 1, 1.5, 2]);
    const noise = rand.of([2, 3, 4, 6, 8]);
    const bitCount = rand.of([8, 9, 10]);
    const tidy = (value: number) => Number(value.toFixed(3));
    return [
      order(
        rand,
        "Put these thermometers in the order in which sensors developed.",
        [
          "A strip of two metals bends and moves a pointer",
          "A platinum wire changes its resistance",
          "An amplifier sits in the package of the sensor",
          "The sensor sends bits, and has an address",
          "The sensor tests itself and corrects its value",
        ],
        "Mechanical, electrical, electronic, digital, smart. Each stage keeps what was there and adds one block.",
      ),
      number(
        `A sensor changes by 0.4 Ω for each °C. Two wires lead to it, and each has ${wire} Ω. By how many °C does the reading get too high?`,
        (2 * wire) / 0.4,
        "°C",
        `Both wires count: $2 \\times ${wire} = ${2 * wire}$ Ω. Then $${2 * wire} / 0.4 = ${tidy((2 * wire) / 0.4)}$ °C.`,
      ),
      number(
        `An electronic temperature sensor gives 10 mV for each °C. Its wire picks up ${noise} mV of noise. By how many °C can the reading be wrong?`,
        noise / 10,
        "°C",
        `$${noise} / 10 = ${noise / 10}$ °C. A sensor without an amplifier gives much less for each degree, so the same noise would do more harm.`,
      ),
      sort(
        rand,
        "Which stage added this?",
        {
          Electronic: ["The amplifier in the package"],
          Digital: ["The ADC in the package", "An address on a shared bus"],
          Smart: ["A test of itself", "An alarm when a value is wrong"],
        },
        "Electronic sensors make the signal strong, digital ones make it safe against noise, and smart ones judge it.",
      ),
      choice(
        rand,
        "Why do many boilers still have a bimetal thermometer beside the electronic one?",
        [
          "It needs no supply, so it works in a power cut",
          "It sends its value to the control room",
          "It corrects its own errors",
          "It can share a bus with other sensors",
        ],
        "The heat itself moves the pointer. All the later stages need electricity.",
      ),
      number(
        `A digital sensor covers a range of 128 °C with ${bitCount} bits. How big is one step, in °C?`,
        128 / 2 ** bitCount,
        "°C",
        `${bitCount} bits make $2^{${bitCount}} = ${2 ** bitCount}$ steps, so one step is $128/${2 ** bitCount} = ${128 / 2 ** bitCount}$ °C.`,
      ),
      choice(
        rand,
        "Many small sensors watch a rice field by radio, and a pump starts by itself. What makes this an example of the Internet of Things?",
        [
          "Things report over a network, and something acts on it",
          "The sensors have no moving parts",
          "The values are shown in digits",
          "Every sensor has its own wire to the pump",
        ],
        "The sensors, the network and the action belong together. A digital display alone is only a digital sensor.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "A cold store had a dial thermometer at its door. Today a chip reports the temperature to a phone. Describe four stages between the two, and say what each one solved.",
      guide: [
        [
          1,
          "Electrical: heat changes a resistance, so the value travels over a wire. Nobody has to stand at the door",
        ],
        [
          1,
          "Electronic: an amplifier in the package makes the weak signal strong",
        ],
        [
          1,
          "Digital: an ADC in the package. Noise does no harm, and many sensors share one bus",
        ],
        [
          1,
          "Smart, with a radio: a processor corrects and tests, and the value goes over a network to the phone",
        ],
      ],
      figure: {
        label: "The blocks of a sensor, and how far each stage goes.",
        draw: grow,
      },
    }),
    () => ({
      ask: "A pump far outside the town is visited once a week. What does the Internet of Things mean, and how could it help here? Give one problem that it brings.",
      guide: [
        [
          1,
          "Things with sensors are connected over the internet. They report, and act without a person in between",
        ],
        [
          1,
          "The pump reports its pressure and its heat all the time. It stops itself, and calls for repair before it breaks",
        ],
        [
          1,
          "One problem: the battery or supply, a lost connection, or strangers who get into the system",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "03194353-6e29-469a-b7cb-dcc64e7a0ffc",
      "a7e746de-30f3-46d7-b2fd-3a95bbc4d9f7",
    ],
  },
};
export default lesson;
