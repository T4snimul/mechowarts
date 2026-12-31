import { arrow, box, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { board, size, tidy, wire } from "./parts-mte1101-c";

/** A hole of a breadboard. */
const hole = (x: number, y: number, look?: { part: string; tone?: "action" }) =>
  path(`M${x - 4} ${y - 4}h8v8h-8z`, { ...look, fill: true });
const column = (i: number) => 70 + i * 45;

const lesson: Lesson = {
  id: "lab-mechatronic-parts",
  course: "MTE 1102",
  title: "Parts of a mechatronic system",
  topics: ["Components of a mechatronic system"],
  asked:
    "The first lab: you see the parts, and your report sorts them into input devices, controllers and output devices, with ratings and uses. Our questions follow this list.",
  recap: "board",
  stages: {
    groups: {
      label:
        "Three groups. Input devices such as a sensor or a keypad report to a controller. The controller drives output devices such as a motor or a display.",
      draw: [
        box(10, 120, 170, 90, "input", { part: "input" }),
        arrow(183, 165, 246, 165, { part: "input" }),
        box(250, 120, 180, 90, "controller", {
          part: "controller",
          tone: "action",
        }),
        arrow(433, 165, 496, 165, { part: "output" }),
        box(500, 120, 170, 90, "output", { part: "output" }),
        text(95, 254, "sensor", { part: "input" }),
        text(95, 292, "keypad", { part: "input" }),
        text(340, 254, "Arduino", { part: "controller", tone: "action" }),
        text(340, 292, "PLC", { part: "controller", tone: "action" }),
        text(585, 254, "motor", { part: "output" }),
        text(585, 292, "display", { part: "output" }),
      ],
    },
    inputs: {
      head: ["Input", "What it tells", "Rating"],
      rows: [
        ["HC-SR04", "distance", "up to 4 m"],
        ["LM35", "temperature", "10 mV/°C"],
        ["DHT11", "humidity", "digital"],
        ["IR", "object near", "digital"],
        ["MQ-2", "gas, smoke", "analog"],
        ["Keypad", "which key", "8 wires"],
      ],
    },
    echo: {
      label:
        "The ultrasonic sensor sends a sound to a wall, and the sound comes back. The distance d is half of the way.",
      draw: [
        path("M20 90H150V310H20z", { part: "sensor" }),
        circle(88, 145, 40, "T", { part: "sensor" }),
        circle(88, 255, 40, "R", { part: "sensor" }),
        path("M560 70h30v260h-30z", { part: "wall" }),
        path("M160 145H545", { part: "go", moves: true }),
        path("M545 255H160", { part: "back", moves: true }),
        text(345, 110, "sound goes", { part: "go", tone: "action" }),
        text(345, 292, "echo comes back", { part: "back", tone: "action" }),
        size(150, 360, 560, 360, { part: "way" }),
        text(350, 392, "d", { part: "way" }),
      ],
    },
    uno: {
      label:
        "An Arduino Uno. On one side the digital pins 0 to 13, of which 3, 5, 6, 9, 10 and 11 can give PWM. On the other side the power pins 5 volts and ground, and the analog inputs A0 to A5.",
      draw: [
        board(190, 40, 300, 330, ["UNO", "ATmega328P"], {
          left: [
            ["5V", 170, "power"],
            ["GND", 216, "power"],
            ["A0", 280, "analog"],
            ["A5", 334, "analog"],
          ],
          right: [
            ["13", 146, "digital"],
            ["9~", 210, "digital pwm"],
            ["3~", 274, "digital pwm"],
            ["0", 334, "digital"],
          ],
          part: "chip",
        }),
        path("M260 40V14h70V40", { part: "usb" }),
        text(372, 16, "USB", { part: "usb", small: true, at: "start" }),
        text(100, 192, "power", { part: "power" }),
        text(100, 306, "analog", { part: "analog", tone: "action" }),
        text(580, 178, "digital", { part: "digital" }),
        text(580, 242, "PWM ~", { part: "pwm", tone: "action" }),
      ],
    },
    outputs: {
      head: ["Output", "What it does", "Needs"],
      rows: [
        ["LED", "shows a light", "a resistor"],
        ["Motor", "turns fast", "a driver"],
        ["Servo", "sets an angle", "a pulse"],
        ["Stepper", "turns in steps", "a driver"],
        ["Relay", "switches 230 V", "a driver"],
        ["LCD", "shows text", "6 pins"],
      ],
    },
    bread: {
      label:
        "A breadboard. The long rows at the top are joined from left to right and carry the supply. In the middle, five holes that stand in one column are joined. A gap in the middle separates the upper from the lower columns.",
      draw: [
        path("M30 20H650V400H30z"),
        Array.from({ length: 13 }, (_, i) => [
          hole(column(i), 56, { part: "rails" }),
          hole(column(i), 90, { part: "rails" }),
          [0, 1, 2, 3, 4].map((j) => [
            hole(column(i), 130 + j * 22, { part: "columns" }),
            hole(column(i), 272 + j * 22, { part: "columns" }),
          ]),
        ]),
        path("M54 46H626V66H54z", { part: "rails", tone: "action" }),
        path("M54 80H626V100H54z", { part: "rails", tone: "action" }),
        [2, 6].map((i) =>
          path(`M${column(i) - 13} 118h26v114h-26z`, {
            part: "columns",
            tone: "action",
          }),
        ),
        path(`M${column(6) - 13} 260h26v114h-26z`, {
          part: "columns",
          tone: "action",
        }),
        path("M40 246H640", { part: "gap", dashed: true }),
        wire(
          [
            [column(2), 174],
            [column(2) + 28, 160],
            [column(5) + 17, 160],
            [column(6), 174],
          ],
          { part: "wire" },
        ),
      ],
    },
    wrong: {
      head: ["Mistake", "What happens"],
      rows: [
        ["Motor on a pin", "the pin burns"],
        ["LED, no resistor", "LED or pin dies"],
        ["No common GND", "wrong signals"],
        ["5 V into 3.3 V", "the chip can die"],
        ["Legs in one column", "part is shorted"],
      ],
    },
    board: {
      points: [
        "Input: sensor, keypad. Controller: Arduino, PLC. Output: motor, LED, LCD",
        "Uno: 14 digital pins, 6 of them PWM, 6 analog inputs, 5 V, 16 MHz",
        "A pin gives about 20 mA. More needs a driver or a relay",
        "HC-SR04: $d = 0.0343\\,t/2$ in cm, with $t$ in µs",
        "For each part: name, rating, one use",
      ],
    },
  },
  scenes: [
    {
      id: "groups",
      title: "Three groups of parts",
      lines: [
        {
          say: "On the table lie thirty parts. They are easy to remember, because each one belongs to one of three groups.",
          cue: "groups",
        },
        {
          say: "Input devices bring news in. A sensor measures something, and a keypad tells what a person wants.",
          cue: "groups:input",
        },
        {
          say: "The controller reads this news, runs its program, and decides.",
          cue: "groups:controller",
        },
        {
          say: "Output devices do something: a motor moves, a display shows, a relay switches a lamp.",
          cue: "groups:output",
        },
      ],
      stop: {
        question: "Where does a push button belong?",
        choices: ["Input", "Output", "Controller", "Power supply"],
        answer: 0,
        because:
          "It tells the controller what somebody wants, just like a sensor tells it a temperature.",
      },
    },
    {
      id: "inputs",
      title: "Input devices",
      lines: [
        {
          say: "Here are the sensors that you meet most often, with the number that you should know.",
          cue: "inputs",
        },
        {
          say: "Take the ultrasonic sensor. It sends a short sound that nobody can hear, and waits for the echo.",
          cue: "echo:sensor,go,wall",
          formula: "f = 40\\text{ kHz}",
        },
        {
          say: "The sound travels there and back. So the distance is half of the time, times the speed of sound.",
          cue: "echo:go,back,way",
          formula: "d = \\dfrac{0.0343 \\times t}{2}\\quad (\\text{cm, µs})",
        },
      ],
    },
    {
      id: "uno",
      title: "The controller",
      lines: [
        {
          say: "Our controller is an Arduino Uno. Its digital pins know only high and low, and they can be inputs or outputs.",
          cue: "uno:chip,digital",
          formula: "",
        },
        {
          say: "Six of them have a wavy sign. They can switch very fast, and so set a brightness or a speed.",
          cue: "uno:pwm",
        },
        {
          say: "The analog inputs read any voltage from zero to five volts, as a number from zero to one thousand twenty three.",
          cue: "uno:analog",
          formula: "0 \\ldots 5\\text{ V} \\;\\to\\; 0 \\ldots 1023",
        },
        {
          say: "But a pin gives only about twenty milliamperes. That is enough for an LED, and never for a motor.",
          cue: "uno:digital,power",
          formula: "I \\approx 20\\text{ mA}",
        },
      ],
    },
    {
      id: "outputs",
      title: "Output devices",
      lines: [
        {
          say: "So most outputs need a helper. The last column says which one.",
          cue: "outputs",
          formula: "",
        },
        {
          say: "On the breadboard, the two long rows are for plus and ground. They are joined from left to right.",
          cue: "bread:rails",
        },
        {
          say: "In the middle, five holes in a column are one point. The gap keeps the two sides of a chip apart.",
          cue: "bread:columns,gap",
        },
      ],
      stop: {
        question:
          "You put both legs of an LED into the same column of five holes. What happens?",
        choices: [
          "It lights as usual",
          "It lights the wrong way round",
          "It stays dark, because its legs are joined",
          "It lights only half as bright",
        ],
        answer: 2,
        because:
          "The five holes are one piece of metal. Both legs have the same voltage, so no current flows through the LED.",
      },
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "Five mistakes kill most parts in the first weeks. The worst is a motor straight on a pin.",
          cue: "wrong:1",
        },
        {
          say: "And if a sensor shows nonsense, look for the ground wire first. All parts need the same ground.",
          cue: "wrong:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "The board picks up a part and asks: what is this, and to which group does it belong?",
          cue: "board:1",
        },
        {
          say: "Then come the numbers of the Uno, and why a motor needs a driver.",
          cue: "board:3",
        },
        {
          say: "For every part, have three things ready: its name, one rating and one use.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const cm = rand.of([20, 35, 60, 90]);
    const micros = Math.round((cm * 2) / 0.0343 / 10) * 10;
    const volts = rand.of([1, 2, 3, 4]);
    const reading = Math.round((volts / 5) * 1023);
    const step = rand.of([1.8, 0.9]);
    return [
      sort(
        rand,
        "Which group does the part belong to?",
        {
          Input: ["Fingerprint sensor", "Keypad", "Gas sensor"],
          Controller: ["Arduino Uno", "PLC"],
          Output: ["Servo motor", "LCD display"],
        },
        "Input brings news to the controller, output does what the controller says.",
      ),
      number(
        `The echo of an ultrasonic sensor comes back after ${micros} µs. How far away is the wall? Sound travels 0.0343 cm in 1 µs.`,
        (micros * 0.0343) / 2,
        "cm",
        `$d = 0.0343 \\times ${micros}/2 = ${tidy((micros * 0.0343) / 2, 1)}$ cm. The sound goes there and back, so you take half.`,
      ),
      number(
        `A sensor gives ${volts} V to an analog input of the Uno. Which number does \`analogRead\` give, about?`,
        reading,
        "",
        `5 V is 1023, so ${volts} V is $${volts}/5 \\times 1023 = ${tidy((volts / 5) * 1023, 1)}$, about ${reading}.`,
        1,
      ),
      choice(
        rand,
        "A DC motor needs 800 mA. How do you connect it to an Arduino?",
        [
          "Through a motor driver with its own supply",
          "Straight to a digital pin",
          "To an analog input",
          "To two digital pins side by side",
        ],
        "A pin gives about 20 mA. The driver takes the small signal of the pin, and switches the big current of the battery.",
      ),
      sort(
        rand,
        "Which value belongs to it?",
        {
          "Arduino Uno": ["16 MHz", "6 analog inputs"],
          "HC-SR04": ["2 to 400 cm", "40 kHz"],
          "Relay module": ["Coil 5 V, contact up to 10 A"],
        },
        "The board often gives a rating and asks for the part.",
      ),
      number(
        `A stepper motor has a step of ${step}°. How many steps are three full turns?`,
        (3 * 360) / step,
        "",
        `One turn is $360/${step} = ${tidy(360 / step)}$ steps, so three turns are ${tidy((3 * 360) / step)}.`,
      ),
      choice(
        rand,
        "Which of these pins can set the speed of a motor driver with `analogWrite` on an Uno?",
        ["Pin 9", "Pin 8", "Pin 7", "Pin 4"],
        "Only the pins 3, 5, 6, 9, 10 and 11 can make PWM. They have a ~ beside their number.",
      ),
    ];
  },
  viva: [
    {
      ask: "What are the main groups of parts in a mechatronic system?",
      say: "Input devices such as sensors, a controller such as an Arduino, and output devices such as motors and displays.",
    },
    {
      ask: "What is the difference between a sensor and an actuator?",
      say: "A sensor turns something physical into an electrical signal. An actuator turns energy into motion.",
    },
    {
      ask: "How many pins does an Arduino Uno have?",
      say: "14 digital pins, 6 of them with PWM, and 6 analog inputs.",
    },
    {
      ask: "How much current can one pin give?",
      say: "About 20 mA in normal use. 40 mA is the absolute limit.",
    },
    {
      ask: "Why does a motor need a driver?",
      say: "It takes much more current than a pin can give. The driver switches the battery, and the pin only gives the signal.",
    },
    {
      ask: "How does an ultrasonic sensor measure a distance?",
      say: "It sends a short 40 kHz sound and measures the time until the echo. Distance is half the time multiplied by the speed of sound.",
    },
    {
      ask: "Which holes of a breadboard are joined?",
      say: "The long supply rows from left to right, and in the middle always five holes in one column.",
    },
    {
      ask: "What does a relay do?",
      say: "A small current in its coil moves a contact, and that contact switches a big load, such as a lamp on 230 V.",
    },
    {
      ask: "What is the difference between a servo and a stepper motor?",
      say: "A servo goes to an angle, and checks it with a sensor inside. A stepper moves by fixed steps, without a sensor.",
    },
    {
      ask: "What is a PLC, and where do you use it?",
      say: "A programmable logic controller. It is a strong industrial controller for factories, often programmed in ladder logic.",
    },
    {
      ask: "What is the voltage of a NodeMCU, and why does it matter?",
      say: "3.3 volts. A 5 volt signal on its pins can damage it.",
    },
  ],
};
export default lesson;
