import { arrow, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  board,
  code,
  earth,
  led,
  listing,
  lying,
  tidy,
  wire,
} from "./parts-mte1101-c";

const ledY = (i: number) => 50 + i * 70;

/** Five LEDs on the pins 2 to 6, of which the first ones are on. */
const row = (on: number): Draw => [
  board(10, 12, 160, 372, "UNO", {
    right: [2, 3, 4, 5, 6].map((pin, i) => [
      String(pin),
      ledY(i),
      `pin p${pin}`,
    ]),
    part: "uno",
  }),
  [0, 1, 2, 3, 4].map((i) => [
    line(176, ledY(i), 250, ledY(i), { part: `row p${i + 2}` }),
    lying(250, ledY(i), { part: `r row p${i + 2}` }),
    line(310, ledY(i), 400, ledY(i), { part: `row p${i + 2}` }),
    led(400, ledY(i), i < on, { part: `led row p${i + 2}` }),
    line(434, ledY(i), 540, ledY(i), { part: `row p${i + 2} common` }),
  ]),
  line(540, ledY(0), 540, 352, { part: "common" }),
  earth(540, 352, { part: "common" }),
  text(566, 356, "GND", { part: "common", at: "start", small: true }),
  text(280, ledY(0) - 32, "330 Ω", { part: "r", small: true }),
];

const signals: [string, string][] = [
  ["12", "RS"],
  ["11", "E"],
  ["5", "D4"],
  ["4", "D5"],
  ["3", "D6"],
  ["2", "D7"],
];

const lesson: Lesson = {
  id: "lab-outputs",
  course: "MTE 1102",
  title: "Arduino outputs: LED chase and LCD",
  topics: [
    "LED blinking with Arduino in Proteus",
    "LCD display output with Arduino in Proteus",
  ],
  asked:
    "Two small projects in one lab: five LEDs that light one after the other, and a text on an LCD. Our questions follow the circuits and the two programs.",
  recap: "board",
  stages: {
    leds: {
      label:
        "The pins 2 to 6 of the Arduino, each with a resistor of 330 ohms and an LED. The cathodes meet and go to ground. The first two LEDs are on.",
      draw: row(2),
    },
    blink: {
      steps: code(
        "void setup() {",
        "  pinMode(2, OUTPUT);",
        "}",
        "void loop() {",
        "  digitalWrite(2, HIGH);",
        "  delay(500);",
        "  digitalWrite(2, LOW);",
        "  delay(500);",
        "}",
      ),
    },
    chase: {
      steps: code(
        "void loop() {",
        "  for (int p = 2; p <= 6; p++) {",
        "    digitalWrite(p, HIGH);",
        "    delay(500);",
        "  }",
        "  for (int p = 2; p <= 6; p++) {",
        "    digitalWrite(p, LOW);",
        "    delay(500);",
        "  }",
        "}",
      ),
    },
    time: {
      label:
        "Which LED is on at which time. Pin 2 is on from 0 to 2.5 seconds, pin 3 from 0.5 to 3 seconds, and so on. Pin 6 is on from 2 to 4.5 seconds. After 5 seconds all begins again.",
      draw: [
        [2, 3, 4, 5, 6].map((pin, i) => {
          const base = 80 + i * 60;
          const x = (t: number) => 90 + t * 100;
          return [
            text(50, base - 16, String(pin), { part: `p${pin} all` }),
            path(
              `M90 ${base}${i ? `H${x(i * 0.5)}` : ""}V${base - 34}H${x(2.5 + i * 0.5)}V${base}H${x(5)}`,
              { part: `p${pin} all`, tone: "action" },
            ),
          ];
        }),
        arrow(90, 346, 640, 346),
        [1, 2, 3, 4, 5].map((t) =>
          text(90 + t * 100, 376, String(t), { small: true }),
        ),
        text(646, 376, "s", { small: true }),
        text(50, 18, "pin", { small: true }),
      ],
    },
    lcd: {
      label:
        "The six signal wires of the LCD. Pin 12 goes to RS, 11 to E, 5 to D4, 4 to D5, 3 to D6 and 2 to D7.",
      draw: [
        board(10, 30, 160, 340, "UNO", {
          right: signals.map(([pin], i) => [
            pin,
            110 + i * 46,
            i < 2 ? "control" : "data",
          ]),
          part: "uno",
        }),
        signals.map((_, i) =>
          line(176, 110 + i * 46, 334, 110 + i * 46, {
            part: i < 2 ? "control" : "data",
          }),
        ),
        board(340, 30, 320, 340, "LCD 16×2", {
          left: signals.map(([, pin], i) => [
            pin,
            110 + i * 46,
            i < 2 ? "control" : "data",
          ]),
          part: "lcd",
        }),
        path("M420 130H640V230H420z", { part: "screen", tone: "action" }),
        text(530, 162, "Hello,", { part: "screen", tone: "action" }),
        text(530, 200, "RUET", { part: "screen", tone: "action" }),
      ],
    },
    power: {
      label:
        "The other wires of the LCD. VDD goes to 5 volts, VSS and RW to ground. A potentiometer lies between 5 volts and ground, and its slider goes to VEE, the contrast.",
      draw: [
        text(40, 40, "5 V", { part: "plus", at: "start" }),
        line(40, 66, 520, 66, { part: "plus" }),
        line(40, 340, 520, 340, { part: "ground" }),
        earth(80, 340, { part: "ground" }),
        text(114, 366, "GND", { part: "ground", at: "start" }),
        line(230, 66, 230, 140, { part: "pot" }),
        path("M218 140h24v110h-24z", { part: "pot", tone: "action" }),
        line(230, 250, 230, 340, { part: "pot" }),
        text(196, 195, "pot", { part: "pot", tone: "action", at: "end" }),
        arrow(330, 195, 248, 195, { part: "pot", tone: "action" }),
        line(330, 195, 520, 195, { part: "pot", tone: "action" }),
        path("M520 40H660V366H520z", { part: "lcd" }),
        text(534, 66, "VDD", { part: "plus", at: "start", small: true }),
        text(534, 195, "VEE", { part: "pot", at: "start", small: true }),
        text(534, 270, "RW", { part: "ground", at: "start", small: true }),
        text(534, 340, "VSS", { part: "ground", at: "start", small: true }),
        wire(
          [
            [520, 270],
            [440, 270],
            [440, 340],
          ],
          { part: "ground" },
        ),
      ],
    },
    object: {
      steps: code(
        "#include <LiquidCrystal.h>",
        "// RS, E, D4, D5, D6, D7",
        "LiquidCrystal lcd(",
        "  12, 11, 5, 4, 3, 2);",
      ),
    },
    hello: {
      steps: code(
        "void setup() {",
        "  lcd.begin(16, 2);",
        '  lcd.print("Hello,");',
        "  lcd.setCursor(0, 1);",
        '  lcd.print("RUET");',
        "}",
      ),
    },
    wrong: {
      head: ["You see", "Look here"],
      rows: [
        ["LED dark", "turn it round"],
        ["All at once", "a `delay` is missing"],
        ["LCD empty", "contrast"],
        ["Odd signs", "D4 to D7 crossed"],
        ["Line 2 empty", "`setCursor(0, 1)`"],
      ],
    },
    board: {
      points: [
        "`setup` runs once, `loop` runs for ever",
        "HIGH is 5 V, LOW is 0 V. `delay` counts in ms",
        "330 Ω: about 9 mA for an LED",
        "RS: command or letter. E: take it now. D4 to D7: data",
        "The potentiometer sets the contrast",
      ],
    },
  },
  scenes: [
    {
      id: "blink",
      title: "Turn a pin on and off",
      lines: [
        {
          say: "An output pin is a switch that your program can press. High gives five volts, and low gives zero.",
          cue: "leds:p2",
        },
        {
          say: "The resistor protects the LED. With three hundred and thirty ohms, about nine milliamperes flow.",
          cue: "leds:r,led",
          formula: "I = \\dfrac{5 - 2}{330} \\approx 9\\text{ mA}",
        },
        {
          say: "Setup runs once, and makes the pin an output.",
          text: "`setup` runs once, and makes the pin an output.",
          cue: "blink:3",
          formula: "",
        },
        {
          say: "Loop runs again and again: on, wait, off, wait. So the LED blinks once in a second.",
          text: "`loop` runs again and again: on, wait, off, wait. So the LED blinks once in a second.",
          cue: "blink:9",
        },
      ],
      stop: {
        question: "You delete the second `delay(500)`. What do you see?",
        say: "You delete the second delay, the one after low. What do you see?",
        choices: [
          "It blinks twice as fast",
          "It stays dark",
          "The code won't compile",
          "It seems to stay on",
        ],
        answer: 3,
        because:
          "After LOW the loop starts again at once, and sets HIGH. The LED is off only for some microseconds, too short for the eye.",
      },
    },
    {
      id: "chase",
      title: "Five LEDs in a row",
      lines: [
        {
          say: "Now five LEDs on the pins two to six. All cathodes go to ground.",
          cue: "leds:row,common,pin",
        },
        {
          say: "A loop counts the pin. It switches one LED on, waits half a second, and takes the next.",
          cue: "chase:5",
        },
        {
          say: "The second loop turns them off in the same order. Ten steps of half a second make five seconds.",
          cue: "chase",
          formula: "T = 10 \\times 0.5 = 5\\text{ s}",
        },
        {
          say: "Look at the times. Each LED is on for two and a half seconds, and each starts a little later.",
          cue: "time:all",
        },
      ],
    },
    {
      id: "lcd",
      title: "The LCD",
      lines: [
        {
          say: "An LCD shows two lines of sixteen letters. Pin R S says if we send a command or a letter.",
          text: "An LCD shows two lines of 16 letters. Pin RS says if we send a command or a letter.",
          cue: "lcd:screen,control",
          formula: "",
        },
        {
          say: "The data comes on four wires, half a letter at a time. A pulse on E says: take it now.",
          text: "The data comes on four wires, half a letter at a time. A pulse on `E` says: take it now.",
          cue: "lcd:data,control",
        },
        {
          say: "R W goes to ground, because we only write. The potentiometer sets the contrast.",
          text: "RW goes to ground, because we only write. The potentiometer sets the contrast.",
          cue: "power:ground,pot",
        },
        {
          say: "In the code, the numbers stand in the order R S, E, and then the four data pins.",
          text: "In the code, the numbers stand in the order RS, E, and then the four data pins.",
          cue: "object",
        },
        {
          say: "Begin tells the size, and print writes. Set cursor takes the column first and then the line, both counted from zero.",
          text: "`begin` tells the size, and `print` writes. `setCursor` takes the column first and then the line, both counted from zero.",
          cue: "hello",
        },
      ],
      stop: {
        question: "Where does `lcd.setCursor(3, 1)` put the next letter?",
        say: "Where does set cursor three, one put the next letter?",
        choices: [
          "Fourth column of the second line",
          "Third column of the first line",
          "First column of the third line",
          "Third column of the second line",
        ],
        answer: 0,
        because:
          "Column first, then line, and both start at 0. So 3 is the fourth column, and 1 is the second line.",
      },
    },
    {
      id: "wrong",
      title: "What goes wrong",
      lines: [
        {
          say: "If one LED stays dark, look at its direction first. The bar of the symbol has to face ground.",
          cue: "wrong:1",
        },
        {
          say: "If the LCD is empty, don't touch the code yet. Turn the potentiometer.",
          cue: "wrong:3",
        },
        {
          say: "Strange letters mean that data wires are crossed, or stand in the wrong order in the code.",
          cue: "wrong:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say what setup and loop do, and how long one round of your lights takes.",
          text: "Say what `setup` and `loop` do, and how long one round of your lights takes.",
          cue: "board:2",
        },
        {
          say: "Then the LCD: what R S, E and the data pins are for.",
          text: "Then the LCD: what RS, E and the data pins are for.",
          cue: "board:4",
        },
        {
          say: "And always the potentiometer. It changes the contrast, not the brightness of the lamp behind.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wait = rand.of([100, 200, 250, 400]);
    const leds = rand.of([4, 5, 6, 8]);
    const ohms = rand.of([220, 330, 470]);
    const [on, off] = rand.of([
      [300, 700],
      [200, 600],
      [900, 300],
    ]);
    const first = rand.of([2, 3, 4]);
    return [
      number(
        `The chase program runs with ${leds} LEDs and \`delay(${wait})\` after each change. How many seconds does one whole round take?`,
        (2 * leds * wait) / 1000,
        "s",
        `${leds} LEDs go on and ${leds} go off: ${2 * leds} steps of ${wait} ms are ${tidy((2 * leds * wait) / 1000)} s.`,
      ),
      number(
        `An LED needs 2 V. It gets 5 V from a pin through ${ohms} Ω. How big is its current?`,
        3000 / ohms,
        "mA",
        `The resistor has $5 - 2 = 3$ V, so $I = 3/${ohms} = ${tidy(3000 / ohms, 1)}$ mA.`,
      ),
      number(
        `An LED is on for ${on} ms and off for ${off} ms, again and again. How many times does it blink in one minute?`,
        60000 / (on + off),
        "",
        `One blink takes $${on} + ${off} = ${on + off}$ ms. A minute has 60000 ms, so it blinks ${tidy(60000 / (on + off))} times.`,
      ),
      choice(
        rand,
        `Which LEDs are on after this code? All were off before.${listing(`
for (int p = ${first}; p < ${first + 3}; p++)
  digitalWrite(p, HIGH);
digitalWrite(${first + 1}, LOW);
`)}`,
        [
          `${first} and ${first + 2}`,
          `${first}, ${first + 1} and ${first + 2}`,
          `${first} and ${first + 3}`,
          `${first}, ${first + 2} and ${first + 3}`,
        ],
        `The loop stops before ${first + 3}, so it switches on ${first}, ${first + 1} and ${first + 2}. Then ${first + 1} goes off again.`,
      ),
      sort(
        rand,
        "Where does this pin of the LCD go?",
        {
          Ground: ["VSS", "RW"],
          "5 V": ["VDD"],
          "Slider of the potentiometer": ["VEE"],
          "Digital pin": ["RS", "E"],
        },
        "We only write to the LCD, so RW stays low. VEE sets the contrast. RS and E are switched by the program.",
      ),
      order(
        rand,
        "Put the lines of an LCD program in order.",
        [
          "`#include <LiquidCrystal.h>`",
          "`LiquidCrystal lcd(12, 11, 5, 4, 3, 2);`",
          "`lcd.begin(16, 2);`",
          '`lcd.print("Hot");`',
          "`lcd.setCursor(0, 1);`",
          '`lcd.print("today");`',
        ],
        "First the library, then the object with its pins, then the size. Only after that can it write.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between setup and loop?",
      say: "setup runs once after the start. loop runs again and again, as long as there is power.",
    },
    {
      ask: "What does digitalWrite(2, HIGH) do?",
      say: "It puts pin 2 at 5 V. With LOW the pin goes to 0 V.",
    },
    {
      ask: "Why is there a 330 Ω resistor?",
      say: "It limits the current of the LED to about 9 mA. Without it, the LED or the pin could burn.",
    },
    {
      ask: "Which leg of an LED goes to ground?",
      say: "The cathode, the shorter leg. In the symbol it is the side with the bar.",
    },
    {
      ask: "In which unit does delay count?",
      say: "In milliseconds. delay(500) is half a second, and the program does nothing else during that time.",
    },
    {
      ask: "What does 16×2 mean?",
      say: "The display has 2 lines with 16 characters each.",
    },
    {
      ask: "What are RS and E for?",
      say: "RS says if the data is a command or a character. A pulse on E tells the LCD to read the data now.",
    },
    {
      ask: "Why are only D4 to D7 connected?",
      say: "This is the 4-bit mode. Each byte is sent in two halves, and that saves four pins.",
    },
    {
      ask: "What does the potentiometer do?",
      say: "It sets the voltage at VEE, and that is the contrast of the characters.",
    },
    {
      ask: "Why does RW go to ground?",
      say: "LOW means write. We never read from the display, so the pin can stay at ground.",
    },
    {
      ask: "How do you write in the second line?",
      say: "With lcd.setCursor(0, 1) and then lcd.print. Column and line are counted from zero.",
    },
  ],
};
export default lesson;
