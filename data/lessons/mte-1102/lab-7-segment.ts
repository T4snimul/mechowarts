import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  board,
  code,
  DIGITS,
  display,
  earth,
  listing,
  lying,
  tidy,
  wire,
} from "./parts-mte1101-c";

const names = [..."abcdefg"];
const rowY = (i: number) => 50 + i * 46;

/** Pins 2 to 8, seven resistors and the display. */
const wiring: Draw = [
  board(10, 20, 150, 372, "UNO", {
    right: names.map((name, i) => [String(i + 2), rowY(i), `pins ${name}`]),
    part: "uno",
  }),
  names.map((name, i) => [
    line(166, rowY(i), 216, rowY(i), { part: `wires ${name}` }),
    lying(216, rowY(i), { part: `r wires ${name}` }),
    line(276, rowY(i), 400, rowY(i), { part: `wires ${name}` }),
  ]),
  board(400, 20, 230, 340, [], {
    left: names.map((name, i) => [name, rowY(i), `pins ${name}`]),
    part: "case",
  }),
  display(488, 92, 90, DIGITS[7], false, { part: "digit" }),
  wire(
    [
      [515, 360],
      [515, 376],
    ],
    { part: "common" },
  ),
  earth(515, 374, { part: "common" }),
  text(536, 380, "GND", { part: "common", at: "start", small: true }),
  text(338, 372, "300 Ω", { part: "r", small: true }),
];

const bits = (digit: number) =>
  names.map((name) => (DIGITS[digit].includes(name) ? 1 : 0)).join(" ");

const lesson: Lesson = {
  id: "lab-7-segment",
  course: "MTE 1102",
  title: "Digits on a 7-segment display",
  topics: ["7-segment display digit simulation with Arduino in Proteus"],
  asked:
    "You draw the circuit in Proteus, write the code and show the digits 0 to 9. Our questions follow the lab sheet: which segments make a digit, common cathode, and the resistors.",
  recap: "board",
  stages: {
    names: {
      label:
        "The seven segments of a display with their letters. a is on top, then clockwise b, c, d, e and f, and g is the bar in the middle.",
      draw: [display(270, 60, 140, "", true)],
    },
    seven: {
      label: "The digit 7: the segments a, b and c are lit.",
      draw: [display(270, 60, 140, DIGITS[7], true)],
    },
    two: {
      label: "The digit 2: the segments a, b, d, e and g are lit.",
      draw: [display(270, 60, 140, DIGITS[2], true)],
    },
    inside: {
      label:
        "One segment inside: an LED between a pin of the Arduino, with a resistor, and the common cathode, which goes to ground.",
      draw: [
        text(70, 126, "pin", { part: "pin" }),
        arrow(20, 170, 130, 170, { part: "pin" }),
        path("M130 158h90v24h-90z", { part: "r" }),
        text(175, 126, "300 Ω", { part: "r" }),
        line(220, 170, 300, 170, { part: "led" }),
        path("M300 140v60l56 -30zM356 140v60", {
          part: "led",
          tone: "action",
        }),
        arrow(326, 128, 348, 96, { part: "led", tone: "action" }),
        arrow(348, 128, 370, 96, { part: "led", tone: "action" }),
        text(420, 104, "2 V", { part: "led", tone: "action" }),
        line(356, 170, 520, 170, { part: "common" }),
        path("M520 60V280", { part: "common" }),
        [90, 130, 210, 250].map((y) =>
          line(480, y, 520, y, { part: "common" }),
        ),
        earth(520, 280, { part: "common" }),
        text(350, 330, "common cathode", { part: "common" }),
      ],
    },
    wiring: {
      label:
        "The wiring. Pins 2 to 8 of the Arduino go through seven resistors of 300 ohms to the segments a to g. The common cathode of the display goes to ground. The display shows a 7.",
      draw: wiring,
    },
    table: {
      head: ["Digit", "a b c d e f g", "Lit"],
      rows: [0, 1, 2, 5, 7, 9].map((d) => [
        String(d),
        `\`${bits(d)}\``,
        DIGITS[d].length + " LEDs",
      ]),
    },
    outputs: {
      steps: code(
        "void setup() {",
        "  for (int p = 2; p <= 8; p++)",
        "    pinMode(p, OUTPUT);",
        "}",
      ),
    },
    digits: {
      steps: code(
        "void seven() {",
        "  digitalWrite(2, HIGH); // a",
        "  digitalWrite(3, HIGH); // b",
        "  digitalWrite(4, HIGH); // c",
        "  for (int p = 5; p <= 8; p++)",
        "    digitalWrite(p, LOW);",
        "}",
      ),
    },
    short: {
      steps: code(
        "byte d[10][7] = {",
        "  {1,1,1,1,1,1,0},",
        "  {0,1,1,0,0,0,0}, /* ... */ };",
        "void show(int n) {",
        "  for (int s = 0; s < 7; s++)",
        "   digitalWrite(s + 2, d[n][s]);",
        "}",
      ),
    },
    steps: {
      steps: [
        "Proteus: place the UNO, 7 resistors and the display",
        "Wire 2 to 8 with a to g, and the common pin to GND",
        "Arduino IDE: write the code, and press Verify",
        "Copy the path of the `.hex` file from the output window",
        "Double-click the UNO, paste it as Program File, press Play",
      ],
    },
    wrong: {
      head: ["You see", "Look here"],
      rows: [
        ["Nothing at all", "GND wire, or no `.hex` file"],
        ["Off and on are swapped", "common anode display"],
        ["Two bars swapped", "two wires crossed"],
        ["One bar weak or dark", "its `pinMode` is missing"],
        ["It won't compile", "`pinMode`, spelled exactly"],
      ],
    },
    board: {
      points: [
        "Seven LEDs, a on top, then clockwise, g in the middle",
        "Common cathode to GND: HIGH means on",
        "Common anode to 5 V: LOW means on",
        "One resistor for each segment: about 10 mA",
        "Be able to say the segments of every digit",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Seven LEDs make a digit",
      lines: [
        {
          say: "A seven segment display is only seven LEDs in the shape of an eight. Each one is a bar with a letter.",
          cue: "names:seg",
        },
        {
          say: "Start with a on top, and go round like a clock: b, c, d, e, f. The bar in the middle is g.",
          cue: "names:a,b,c,d,e,f,g",
        },
        {
          say: "Light up a, b and c, and you read a seven.",
          cue: "seven:a,b,c",
        },
        {
          say: "A two needs a, b, g, e and d. Draw it with your finger, and you know the bars.",
          cue: "two:a,b,g,e,d",
        },
      ],
    },
    {
      id: "circuit",
      title: "The circuit",
      lines: [
        {
          say: "Each bar is an LED. In our display all seven cathodes meet in one pin. This is a common cathode display.",
          text: "Each bar is an LED. In our display all seven cathodes meet in one pin. This is a **common cathode** display.",
          cue: "inside:led,common",
        },
        {
          say: "That pin goes to ground. So a bar is on when its Arduino pin is high.",
          cue: "inside:pin,common",
        },
        {
          say: "Every bar has a resistor of its own. It holds the current at about ten milliamperes, which the pin can give.",
          cue: "inside:r,led",
          formula: "I = \\dfrac{5 - 2}{300} = 10\\text{ mA}",
        },
        {
          say: "Pin two goes to a, pin three to b, and so on up to pin eight and g.",
          cue: "wiring:pins,wires,digit,case",
          formula: "",
        },
      ],
      stop: {
        question: "Why don't we put one single resistor into the common wire?",
        choices: [
          "The LEDs would then need 12 V",
          "The digits would get different brightness",
          "The common pin must be at 5 V",
          "The Arduino could not switch the bars",
        ],
        answer: 1,
        because:
          "One resistor fixes the whole current. A 1 shares it between two bars, and an 8 between seven, so the 8 would be much darker.",
      },
    },
    {
      id: "code",
      title: "The code",
      lines: [
        {
          say: "First make all seven pins outputs. A loop does it in two lines.",
          cue: "outputs",
        },
        {
          say: "Then one function for each digit. For seven, the first three pins go high.",
          cue: "digits:4",
        },
        {
          say: "The other four go low. If you leave them out, bars of the last digit stay on.",
          cue: "digits",
        },
        {
          say: "Every digit is a row of ones and zeros. Write these rows down once, as a table.",
          cue: "table",
        },
        {
          say: "Then one short function can show them all, and a loop counts from zero to nine.",
          cue: "short",
        },
      ],
    },
    {
      id: "bench",
      title: "In Proteus",
      lines: [
        {
          say: "Draw the circuit first. Take a common cathode display, because the common anode one looks the same.",
          cue: "steps:2",
        },
        {
          say: "Press verify in the Arduino software. It makes a hex file, and that is what the simulated board runs.",
          cue: "steps:4",
        },
        {
          say: "Give this file to the board in Proteus, press play, and the digits change every second.",
          cue: "steps:5",
        },
      ],
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "A dark display most often has no ground, or the board has no hex file.",
          cue: "wrong:1",
        },
        {
          say: "If the wrong bars are lit, exactly the opposite of what you want, you have a common anode display.",
          cue: "wrong:2",
        },
        {
          say: "If only some digits look strange, two wires are crossed. Test the bars one by one.",
          cue: "wrong:3",
        },
      ],
      stop: {
        question:
          "You send a 1 to a common anode display with code for common cathode. What do you see?",
        say: "You send a one to a common anode display, with code for common cathode. What do you see?",
        choices: [
          "A 1, but darker",
          "Nothing",
          "An 8",
          "All bars except b and c",
        ],
        answer: 3,
        because:
          "There a bar is on when its pin is LOW. For a 1 only b and c are HIGH, so these two are off and the other five are on.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the eight with its letters. You need this for every other question.",
          cue: "board:1",
        },
        {
          say: "Say the difference between common cathode and common anode, and which level turns a bar on.",
          cue: "board:3",
        },
        {
          say: "Then the resistors, with the current, and the bars of the digit they give you.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const digit = rand.of([2, 3, 4, 5, 6, 9]);
    const others = rand
      .mix([0, 1, 2, 3, 4, 5, 6, 7, 9])
      .filter((d) => d !== digit)
      .slice(0, 3);
    const letters = (d: number) => [...DIGITS[d]].join(", ");
    const ohms = rand.of([220, 330, 470]);
    const drop = rand.of([1.8, 2, 2.1]);
    const count = rand.of([1, 4, 6, 8]);
    const pin = rand.of([3, 5, 6, 8]);
    const bar = "abcdefg"[pin - 2];
    return [
      choice(
        rand,
        `Which bars are on for the digit ${digit}?`,
        [digit, ...others].map(letters),
        `Draw a ${digit}: its bars are ${letters(digit)}.`,
      ),
      number(
        `A bar needs ${drop} V, the pin gives 5 V, and the resistor has ${ohms} Ω. How big is the current?`,
        ((5 - drop) / ohms) * 1000,
        "mA",
        `The resistor gets $5 - ${drop} = ${tidy(5 - drop)}$ V. So $I = ${tidy(5 - drop)}/${ohms} = ${tidy(((5 - drop) / ohms) * 1000, 1)}$ mA.`,
      ),
      number(
        `Each bar takes 10 mA. How much current does the whole display take for the digit ${count}?`,
        DIGITS[count].length * 10,
        "mA",
        `The digit ${count} has ${DIGITS[count].length} bars: ${letters(count)}. Each takes 10 mA, so together ${DIGITS[count].length * 10} mA go through the common pin.`,
      ),
      choice(
        rand,
        `The segments a to g are on the pins 2 to 8, in this order. The display has a common cathode. What does ${"`digitalWrite(" + pin + ", HIGH);`"} do?`,
        [
          `It turns on the bar ${bar}`,
          `It turns off the bar ${bar}`,
          `It turns on the bar ${"abcdefg"[pin - 3]}`,
          "It turns on the whole display",
        ],
        `Pin 2 is a, so pin ${pin} is ${bar}. With a common cathode, HIGH means on.`,
      ),
      order(
        rand,
        "Put the way to a running simulation in order.",
        [
          "Write the code in the Arduino IDE",
          "Press Verify, so that it makes a hex file",
          "Copy the path of the hex file",
          "Paste it as Program File of the board in Proteus",
          "Press Play",
        ],
        "Proteus can't read your code. It only runs the hex file that the compiler makes.",
      ),
      sort(
        rand,
        "Common cathode or common anode?",
        {
          "Common cathode": [
            "The common pin goes to GND",
            "HIGH turns a bar on",
          ],
          "Common anode": ["The common pin goes to 5 V", "LOW turns a bar on"],
        },
        "Current has to flow from plus to minus through the LED. The common pin decides which end you still have to switch.",
      ),
      choice(
        rand,
        `What does this code show on a common cathode display, when all seven bars were off before?${listing(`
for (int p = 3; p <= 4; p++)
  digitalWrite(p, HIGH);
`)}`,
        ["1", "7", "4", "An upside down 7"],
        "The pins 3 and 4 are the bars b and c. Together they are the two bars on the right, a 1.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is a 7-segment display?",
      say: "Seven LEDs in the shape of an 8. Every digit is a pattern of bars that are on or off.",
    },
    {
      ask: "Name the bars.",
      say: "a is on top. Then clockwise b, c, d, e and f, and g is in the middle.",
    },
    {
      ask: "What does common cathode mean?",
      say: "The cathodes of all seven LEDs are joined in one pin. I connect it to ground, and a HIGH pin turns its bar on.",
    },
    {
      ask: "What changes with a common anode display?",
      say: "The common pin goes to 5 V, and LOW turns a bar on. So I have to turn every one and zero around.",
    },
    {
      ask: "Why does every bar have its own resistor?",
      say: "It limits the current of the LED. With one resistor for all, a 1 would be bright and an 8 would be dark.",
    },
    {
      ask: "How big is the current in one bar?",
      say: "About 10 mA. The LED takes 2 V, the other 3 V are across 300 Ω.",
    },
    {
      ask: "Which bars are on for a 5?",
      say: "a, f, g, c and d.",
    },
    {
      ask: "What does pinMode do?",
      say: "It makes a pin an input or an output. Without OUTPUT the pin can't drive the LED.",
    },
    {
      ask: "What does delay(1000) do?",
      say: "It waits for 1000 milliseconds, so every digit stays for one second.",
    },
    {
      ask: "Why does Proteus need a hex file?",
      say: "The simulated chip runs machine code. The Arduino IDE compiles my program into this file.",
    },
    {
      ask: "How would you show two digits?",
      say: "With 14 pins, or better with multiplexing: both digits share the seven wires, and I switch between them so fast that the eye sees both.",
    },
  ],
};
export default lesson;
