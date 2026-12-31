import { chain, graph, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  board,
  code,
  earth,
  led,
  listing,
  lying,
  tidy,
} from "./parts-mte1101-c";

const legs = [
  [268, "+Vs", "plus"],
  [340, "Vout", "out"],
  [412, "GND", "ground"],
] as const;

/** Sensor, Uno and two LEDs. */
const circuit: Draw = [
  board(20, 110, 120, 200, "LM35", {
    right: [
      ["+Vs", 180, "sensor plus"],
      ["Vout", 225, "sensor out"],
      ["GND", 270, "sensor ground"],
    ],
    part: "sensor",
  }),
  board(250, 60, 150, 320, "UNO", {
    left: [
      ["5V", 180, "plus"],
      ["A0", 225, "out"],
      ["GND", 270, "ground"],
    ],
    right: [
      ["8", 140, "leds green"],
      ["9", 250, "leds red"],
    ],
    part: "uno",
  }),
  line(146, 180, 244, 180, { part: "plus" }),
  line(146, 225, 244, 225, { part: "out", tone: "action" }),
  line(146, 270, 244, 270, { part: "ground" }),
  [140, 250].map((y, i) => {
    const part = `leds ${i ? "red" : "green"}`;
    return [
      line(406, y, 430, y, { part }),
      lying(430, y, { part }),
      line(490, y, 530, y, { part }),
      led(530, y, i === 1, { part }),
      line(564, y, 620, y, { part }),
      text(546, y - 42, i ? "red" : "green", { part }),
    ];
  }),
  line(620, 140, 620, 330, { part: "leds red green" }),
  earth(620, 330, { part: "leds red green" }),
];

const lesson: Lesson = {
  id: "lab-lm35",
  course: "MTE 1102",
  title: "Measure a temperature with the LM35",
  topics: ["Temperature sensing with the LM35 and Arduino"],
  asked:
    "You read an LM35 with an Arduino, print the temperature, and switch an LED at a limit. Our questions follow the circuit, the conversion and the code.",
  recap: "board",
  stages: {
    way: {
      label:
        "The way of a temperature: 25 degrees become 250 millivolts, then the number 51, and in the program 24.9 degrees.",
      draw: [
        chain(["25 °C", "250 mV", "51", "24.9 °C"], { y: 200, h: 90 }),
        text(277, 280, "LM35", { part: "2" }),
        text(442, 280, "ADC", { part: "3" }),
        text(596, 280, "code", { part: "4" }),
      ],
    },
    sensor: {
      label:
        "The LM35 from its flat side, with the legs down. From left to right: plus supply, output, ground.",
      draw: [
        path("M230 70H450V220H230z", { part: "body" }),
        text(340, 128, "LM35", { part: "body" }),
        text(340, 168, "flat side", { part: "body", small: true }),
        legs.map(([x, name, part]) => [
          line(x, 220, x, 320, {
            part,
            tone: part === "out" ? "action" : "ink",
          }),
          text(x, 350, name, {
            part,
            small: true,
            tone: part === "out" ? "action" : "ink",
          }),
        ]),
      ],
    },
    circuit: {
      label:
        "The LM35 gets 5 volts and ground from the Arduino, and its output goes to A0. Pin 8 drives a green LED and pin 9 a red one, each through a resistor.",
      draw: circuit,
    },
    stairs: {
      label:
        "The number of the Arduino against the temperature, from 20 to almost 23 degrees. It is a stair: each step is 0.49 degrees wide and one number high.",
      draw: graph({
        at: [80, 40, 550, 300],
        x: [20, 22.95],
        y: [39, 48],
        xName: "°C",
        yName: "number",
        xMarks: [20.5, 21, 21.5, 22],
        yMarks: [41, 43, 45],
        curves: [
          {
            f: (t) => Math.floor((t / 500) * 1023 + 1e-9),
            tone: "action",
          },
        ],
      }),
    },
    read: {
      steps: code(
        "void loop() {",
        "  int n = analogRead(A0);",
        "  float v = n * 5.0 / 1023.0;",
        "  float t = v * 100.0;",
        "  Serial.println(t);",
        "  delay(1000);",
        "}",
      ),
    },
    setup: {
      steps: code(
        "void setup() {",
        "  Serial.begin(9600);",
        "  pinMode(8, OUTPUT);",
        "  pinMode(9, OUTPUT);",
        "}",
      ),
    },
    limit: {
      steps: code(
        "bool hot = t > 30;",
        "digitalWrite(9, hot);",
        "digitalWrite(8, !hot);",
      ),
    },
    wrong: {
      head: ["In the code", "What happens"],
      rows: [
        ["`5 / 1023`", "always 0"],
        ["`5.0 / 1023.0`", "0.00489, right"],
        ["`v * 10`", "far too small"],
        ["≤ 25, then ≥ 26", "25.5 is forgotten"],
        ["Serial at 4800", "strange signs"],
      ],
    },
    board: {
      points: [
        "LM35: 10 mV for each °C, no calibration",
        "$V = n \\times 5/1023$ and $T = 100\\,V$",
        "One step is 4.9 mV, about half a degree",
        "Write `5.0`, not `5`: whole numbers cut the rest",
        "Flat side to you: +Vs, Vout, GND",
      ],
    },
  },
  scenes: [
    {
      id: "sensor",
      title: "Ten millivolts for a degree",
      lines: [
        {
          say: "The LM thirty five turns temperature into a voltage. Each degree gives ten millivolts.",
          text: "The LM35 turns temperature into a voltage. Each degree gives 10 millivolts.",
          cue: "way:1,2",
          formula: "V_{out} = 10\\text{ mV/°C} \\times T",
        },
        {
          say: "Hold it with the flat side to you. Left is the supply, the middle leg is the output, and right is ground.",
          cue: "sensor:plus,out,ground,body",
        },
        {
          say: "Turn it round, and supply and ground are swapped. Then it gets so hot that it burns your finger.",
          cue: "sensor:plus,ground",
        },
      ],
      stop: {
        question: "The output of an LM35 is 0.32 V. How warm is it?",
        say: "The output of the sensor is nought point three two volts. How warm is it?",
        choices: ["3.2 °C", "16 °C", "32 °C", "320 °C"],
        answer: 2,
        because: "0.32 V are 320 mV, and each degree gives 10 mV: 320/10 = 32.",
      },
    },
    {
      id: "circuit",
      title: "The circuit",
      lines: [
        {
          say: "The Arduino feeds the sensor with five volts. The output goes to an analog input, A zero.",
          text: "The Arduino feeds the sensor with 5 volts. The output goes to an analog input, A0.",
          cue: "circuit:sensor,plus,out,ground",
          formula: "",
        },
        {
          say: "Two LEDs show the result: green on pin eight for normal, red on pin nine for hot.",
          cue: "circuit:leds",
        },
      ],
    },
    {
      id: "convert",
      title: "From a number back to degrees",
      lines: [
        {
          say: "Analog read gives no volts. It gives a number from zero to one thousand twenty three.",
          text: "`analogRead` gives no volts. It gives a number from 0 to 1023.",
          cue: "way:2,3",
          formula: "n = \\dfrac{V}{5} \\times 1023",
        },
        {
          say: "So the code goes the way back. First the number becomes volts, and then volts times a hundred are degrees.",
          cue: "read:4",
          formula: "T = n \\times \\dfrac{5}{1023} \\times 100",
        },
        {
          say: "Try it with fifty one. That is a quarter of a volt, so almost twenty five degrees.",
          cue: "way:3,4",
          formula: "51 \\times \\dfrac{5}{1023} \\times 100 = 24.9",
        },
        {
          say: "Between one number and the next there is nothing. So the smallest change that you see is half a degree.",
          cue: "stairs",
          formula:
            "\\dfrac{5\\text{ V}}{1023} = 4.9\\text{ mV} \\to 0.49\\text{ °C}",
        },
      ],
      stop: {
        question: "`analogRead(A0)` gives 82. What is the temperature, about?",
        say: "Analog read gives eighty two. What is the temperature, about?",
        choices: ["8 °C", "40 °C", "82 °C", "17 °C"],
        answer: 1,
        because:
          "82 × 5/1023 = 0.40 V, and that times 100 is 40 °C. A quick check: half of the number is about right.",
      },
    },
    {
      id: "code",
      title: "The rest of the code",
      lines: [
        {
          say: "Setup opens the serial line, and makes both LED pins outputs.",
          text: "`setup` opens the serial line, and makes both LED pins outputs.",
          cue: "setup",
          formula: "",
        },
        {
          say: "Loop reads, converts, prints and waits for a second.",
          text: "`loop` reads, converts, prints and waits for a second.",
          cue: "read",
        },
        {
          say: "Before the wait we compare. Above thirty degrees red goes on, and otherwise green. Never both.",
          cue: "limit",
        },
      ],
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "Here is the famous mistake. Five divided by one thousand twenty three, with whole numbers, is zero.",
          cue: "wrong:1",
        },
        {
          say: "With a point and a zero it becomes a decimal division, and the temperature appears.",
          cue: "wrong:2",
        },
        {
          say: "Watch your limits too. If one range ends at twenty five, and the next begins at twenty six, the values between do nothing.",
          cue: "wrong:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the ten millivolts first. Everything else follows from it.",
          cue: "board:1",
        },
        {
          say: "Then convert a number that they give you, and explain the half degree.",
          cue: "board:3",
        },
        {
          say: "And know the legs, because they may put the sensor in your hand.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([45, 56, 64, 73, 90]);
    const warm = rand.of([18, 27, 36, 44]);
    const bits = rand.of([
      [10, 1.1, 1023],
      [12, 3.3, 4095],
      [10, 3.3, 1023],
    ] as const);
    const step = bits[1] / bits[2];
    const limit = rand.of([24, 28, 35]);
    const reading = Math.ceil((limit / 500) * 1023);
    return [
      number(
        `\`analogRead(A0)\` gives ${n} from an LM35, with a reference of 5 V. What is the temperature?`,
        (n * 500) / 1023,
        "°C",
        `$${n} \\times 5/1023 = ${tidy((n * 5) / 1023, 3)}$ V, and times 100 that is ${tidy((n * 500) / 1023, 1)} °C.`,
      ),
      number(
        `The room has ${warm} °C. What voltage does the LM35 give?`,
        warm * 10,
        "mV",
        `$${warm} \\times 10$ mV $= ${warm * 10}$ mV.`,
      ),
      number(
        `Another board has a ${bits[0]}-bit converter, so numbers up to ${bits[2]}, and a reference of ${bits[1]} V. What is the smallest change of temperature that it sees with an LM35?`,
        step * 100,
        "°C",
        `One step is $${bits[1]}/${bits[2]} = ${tidy(step * 1000, 2)}$ mV. With 10 mV for each degree that is ${tidy(step * 100, 3)} °C.`,
        3,
      ),
      number(
        `The red LED should come on at ${limit} °C. Which number of \`analogRead\` is the first one at or above it? (Reference 5 V, 1023 steps)`,
        reading,
        "",
        `$${limit} \\times 0.01/5 \\times 1023 = ${tidy((limit / 500) * 1023, 1)}$. The next whole number is ${reading}.`,
        1,
      ),
      choice(
        rand,
        `The sensor works, but the terminal shows 0.00 again and again. Why?${listing(`
int n = analogRead(A0);
float v = n * (5 / 1023);
`)}`,
        [
          "`5 / 1023` is a division of whole numbers, and gives 0",
          "`n` has to be a `float`",
          "A0 needs `pinMode(A0, OUTPUT)`",
          "The brackets are not allowed",
        ],
        "Between two whole numbers, C++ throws the rest away. Write `5.0 / 1023.0`.",
      ),
      order(
        rand,
        "Put the steps of one round in order.",
        [
          "The LM35 turns temperature into a voltage",
          "`analogRead` turns the voltage into a number",
          "The code turns the number into volts",
          "The code multiplies by 100",
          "`if` compares the degrees with the limit",
          "The LED goes on or off",
        ],
        "The signal is first a voltage, then a number, and only at the end degrees again.",
      ),
      choice(
        rand,
        "You want to see smaller steps than half a degree, with the same Uno and sensor. What helps?",
        [
          "`analogReference(INTERNAL)`, a reference of 1.1 V",
          "A supply of 9 V for the LM35",
          "A longer `delay`",
          "A larger resistor for the LED",
        ],
        "Then 1023 steps share only 1.1 V. One step is 1.1 mV, about 0.11 °C, and you can still measure up to 110 °C.",
      ),
    ];
  },
  viva: [
    {
      ask: "What does an LM35 give?",
      say: "A voltage that is proportional to the temperature in degrees Celsius: 10 mV for each degree.",
    },
    {
      ask: "What are its three pins?",
      say: "With the flat side towards you, from left to right: supply, output, ground.",
    },
    {
      ask: "Why do you use A0 and not pin 8 for the sensor?",
      say: "The output is an analog voltage. Only an analog input can turn it into a number. A digital pin knows only HIGH and LOW.",
    },
    {
      ask: "What does analogRead give?",
      say: "A number from 0 to 1023. 0 is 0 V, and 1023 is the reference, 5 V.",
    },
    {
      ask: "How do you get the temperature from this number?",
      say: "Multiply by 5.0/1023.0, and you have volts. Multiply by 100, and you have degrees.",
    },
    {
      ask: "Why 5.0 and not 5?",
      say: "5/1023 is a division of whole numbers, and gives 0. With 5.0 it is a decimal division.",
    },
    {
      ask: "What is the resolution of your thermometer?",
      say: "One step is about 4.9 mV, so about 0.5 °C.",
    },
    {
      ask: "How accurate is the LM35?",
      say: "About half a degree at 25 °C. It doesn't need any calibration.",
    },
    {
      ask: "What does Serial.begin(9600) do?",
      say: "It opens the serial line with 9600 bits per second. The monitor must have the same speed.",
    },
    {
      ask: "What happens if you swap supply and ground?",
      say: "A large current flows, the sensor becomes very hot and can be destroyed.",
    },
    {
      ask: "Can this circuit measure below 0 °C?",
      say: "Not like this. The output would have to be negative, and that needs an extra resistor to a negative supply.",
    },
  ],
};
export default lesson;
