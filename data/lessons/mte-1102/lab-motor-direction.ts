import { line, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  bench,
  board,
  bridge,
  code,
  earth,
  listing,
  pot,
  pulses,
  size,
  spin,
  tidy,
  wire,
} from "./parts-mte1101-c";

/** The input A1 with its pull-up and the button to ground. */
const pullUp: Draw = [
  board(400, 60, 240, 310, "UNO", { part: "uno" }),
  text(500, 130, "5 V", { part: "up", at: "start" }),
  wire(
    [
      [480, 130],
      [440, 130],
      [440, 150],
    ],
    { part: "up" },
  ),
  wire(
    [
      [430, 150],
      [450, 150],
      [450, 210],
      [430, 210],
      [430, 150],
    ],
    { part: "up", tone: "action" },
  ),
  text(470, 180, "pull-up", { part: "up", tone: "action", at: "start" }),
  line(440, 210, 440, 250, { part: "up" }),
  line(150, 250, 520, 250, { part: "pin" }),
  text(536, 250, "A1", { part: "pin", at: "start" }),
  wire(
    [
      [150, 250],
      [150, 280],
    ],
    { part: "button" },
  ),
  wire(
    [
      [150, 330],
      [120, 288],
    ],
    { part: "button", tone: "action" },
  ),
  line(150, 330, 150, 350, { part: "button" }),
  earth(150, 350, { part: "button" }),
  text(100, 312, "button", { part: "button", tone: "action", at: "end" }),
];

/** Three pulses and where the arm of the servo stands. */
const servo: Draw = [
  [1, 1.5, 2].map((ms, i) => {
    const y = 80 + i * 118;
    const angle = (ms - 1) * 180;
    const a = (angle * Math.PI) / 180;
    const part = `a${angle}`;
    return [
      pulses(20, y, 380, 60, 1, ms / 20, { part }),
      text(80, y - 34, `${ms} ms`, { part, at: "start", tone: "action" }),
      board(450, y - 35, 80, 44, [], { part }),
      line(490, y - 13, 490 + 64 * Math.cos(a), y - 13 - 64 * Math.sin(a), {
        part,
        tone: "action",
      }),
      text(590, y - 13, `${angle}°`, { part, at: "start" }),
    ];
  }),
  size(20, 344, 400, 344, { part: "period" }),
  text(210, 376, "20 ms", { part: "period" }),
];

const lesson: Lesson = {
  id: "lab-motor-direction",
  course: "MTE 1102",
  title: "Direction of a DC motor, and a servo",
  topics: [
    "Direction control of a DC motor with Arduino and L298",
    "Control of the direction of rotation of a servo motor",
  ],
  asked:
    "The second half of the motor experiment: two buttons turn the motor forward and back. Then a servo follows a knob. Our questions follow the two circuits and codes.",
  recap: "board",
  stages: {
    forward: {
      label:
        "An H-bridge that runs forward. Switches S1 at the upper left and S4 at the lower right are closed. The current goes through the motor from left to right.",
      draw: bridge([true, false, false, true], 1),
    },
    back: {
      label:
        "The same bridge backward. S3 at the upper right and S2 at the lower left are closed. The current goes through the motor from right to left.",
      draw: bridge([false, true, true, false], -1),
    },
    short: {
      label:
        "The forbidden state. S1 and S2 on the same side are closed, so 12 volts are joined straight to ground.",
      draw: [
        bridge([true, true, false, false], 0),
        wire(
          [
            [214, 42],
            [214, 378],
          ],
          { part: "danger", tone: "action", moves: true },
        ),
        text(340, 310, "short circuit!", { part: "danger", tone: "action" }),
      ],
    },
    truth: {
      head: ["IN1", "IN2", "ENA", "Motor"],
      rows: [
        ["HIGH", "LOW", "HIGH", "forward"],
        ["LOW", "HIGH", "HIGH", "back"],
        ["LOW", "LOW", "HIGH", "brakes"],
        ["HIGH", "HIGH", "HIGH", "brakes"],
        ["any", "any", "LOW", "rolls out"],
      ],
    },
    bench: {
      label:
        "The circuit. Two buttons go from A1 and A2 to ground, a potentiometer to A0. Pin 9 goes to ENA of the L298, pin 7 to IN1 and pin 8 to IN2. The outputs of the driver go to the motor.",
      draw: bench(true),
    },
    pull: {
      label:
        "Inside the Arduino, a pull-up resistor joins the pin A1 to 5 volts. Outside, the button joins it to ground. The button is open.",
      draw: pullUp,
    },
    loop: {
      steps: code(
        "if (digitalRead(A1) == LOW)",
        "  drive(HIGH, LOW);",
        "else if (digitalRead(A2) == LOW)",
        "  drive(LOW, HIGH);",
        "else",
        "  drive(LOW, LOW);",
      ),
    },
    drive: {
      steps: code(
        "void drive(int a, int b) {",
        "  digitalWrite(7, a); // IN1",
        "  digitalWrite(8, b); // IN2",
        "  int n = analogRead(A0);",
        "  analogWrite(9, n / 4);",
        "}",
      ),
    },
    servo: {
      label:
        "Three servos. A pulse of 1 millisecond puts the arm to 0 degrees, 1.5 milliseconds to 90 degrees, and 2 milliseconds to 180 degrees. The pulses come every 20 milliseconds.",
      draw: servo,
    },
    wires: {
      label:
        "The servo circuit. A potentiometer goes to A0. Pin 9 gives the signal to the servo, and the servo also gets 5 volts and ground.",
      draw: [
        board(180, 60, 150, 320, "UNO", {
          left: [["A0", 180, "pot"]],
          right: [
            ["9", 140, "signal"],
            ["5V", 210, "supply"],
            ["GND", 280, "supply"],
          ],
          part: "uno",
        }),
        pot(60, 180, { part: "pot" }),
        line(174, 180, 78, 180, { part: "pot" }),
        line(336, 140, 464, 140, { part: "signal", tone: "action" }),
        line(336, 210, 464, 210, { part: "supply" }),
        line(336, 280, 464, 280, { part: "supply" }),
        board(470, 90, 170, 240, [], {
          left: [
            ["signal", 140, "signal"],
            ["+", 210, "supply"],
            ["−", 280, "supply"],
          ],
          part: "servo",
        }),
        text(556, 308, "servo", { part: "servo", small: true }),
        spin(588, 210, 34, 1, { part: "servo", tone: "action" }),
      ],
    },
    sweep: {
      steps: code(
        "#include <Servo.h>",
        "Servo arm;",
        "void setup() { arm.attach(9); }",
        "void loop() {",
        "  int n = analogRead(A0);",
        "  int a = map(n, 0,1023, 0,180);",
        "  arm.write(a);",
        "  delay(15);",
        "}",
      ),
    },
    board: {
      points: [
        "Draw the bridge: S1 and S4 forward, S3 and S2 back",
        "Never S1 with S2: that is a short circuit",
        "IN1 and IN2 different: it turns. Equal: it brakes",
        "Pull-up: a pressed button reads LOW",
        "Servo: 1 to 2 ms every 20 ms, for 0° to 180°",
      ],
    },
  },
  scenes: [
    {
      id: "bridge",
      title: "Four switches",
      lines: [
        {
          say: "A DC motor turns the other way when you swap its two wires. But nobody wants to do that by hand.",
          cue: "forward:motor,wires",
        },
        {
          say: "Four switches do it. Close S one and S four, and the current goes through the motor from left to right.",
          text: "Four switches do it. Close S1 and S4, and the current goes through the motor from left to right.",
          cue: "forward:s1,s4,flow,motor",
        },
        {
          say: "Close S three and S two instead, and it goes from right to left. The motor turns back.",
          text: "Close S3 and S2 instead, and it goes from right to left. The motor turns back.",
          cue: "back:s3,s2,flow,motor",
        },
        {
          say: "But never close two on the same side. Then plus meets ground, and the transistors burn.",
          cue: "short:s1,s2,danger,supply",
        },
      ],
    },
    {
      id: "driver",
      title: "The driver chooses the switches",
      lines: [
        {
          say: "The driver has these four switches inside, and a logic that never makes a short circuit. You only give it two signals.",
          cue: "bench:driver,in,motor",
        },
        {
          say: "Different signals turn the motor, and which one is high decides the direction.",
          cue: "truth:2",
        },
        {
          say: "Equal signals join both ends of the motor. It works as a generator on a short wire, and stops fast.",
          cue: "truth:4",
        },
        {
          say: "With enable low, all switches are open. The motor just rolls out.",
          cue: "truth:5",
        },
      ],
      stop: {
        question:
          "The motor runs forward. Now IN1 and IN2 are both HIGH, and ENA stays HIGH. What happens?",
        say: "The motor runs forward. Now both inputs are high, and enable stays high. What happens?",
        choices: [
          "It turns faster",
          "It turns back",
          "It brakes",
          "The driver has a short circuit",
        ],
        answer: 2,
        because:
          "Both ends of the motor lie on plus, so it feels no voltage. Its own current brakes it. S1 and S3 are on different sides, so nothing is shorted.",
      },
    },
    {
      id: "buttons",
      title: "Two buttons",
      lines: [
        {
          say: "Each button joins its pin to ground. While it is open, a resistor inside the Arduino holds the pin at five volts.",
          cue: "pull:up,pin,button",
        },
        {
          say: "So a pressed button reads low, not high. The word for this is input pull up.",
          text: "So a pressed button reads LOW, not HIGH. The word for this is `INPUT_PULLUP`.",
          cue: "pull:button,pin",
          formula: "\\texttt{pinMode(A1, INPUT\\_PULLUP)}",
        },
        {
          say: "Now the loop is short. First button: forward. Second button: back. No button: stop.",
          cue: "loop",
          formula: "",
        },
        {
          say: "The function drive sets the two direction pins, and takes the speed from the knob.",
          text: "The function `drive` sets the two direction pins, and takes the speed from the knob.",
          cue: "drive",
        },
      ],
    },
    {
      id: "servo",
      title: "A servo goes to an angle",
      lines: [
        {
          say: "A servo is a motor with gears, a sensor and a small controller in one case. You tell it an angle, not a speed.",
          cue: "wires:servo,signal,supply",
        },
        {
          say: "It reads the length of a pulse, fifty times in a second. One and a half milliseconds is the middle.",
          cue: "servo:period,a0,a90,a180",
          formula:
            "t = 1\\text{ ms} + \\dfrac{\\text{angle}}{180°} \\times 1\\text{ ms}",
        },
        {
          say: "The library makes the pulses. Map turns the number of the knob into an angle.",
          text: "The library makes the pulses. `map` turns the number of the knob into an angle.",
          cue: "sweep",
          formula: "",
        },
      ],
      stop: {
        question: "The knob gives 341 of 1023. To which angle does the arm go?",
        say: "The knob stands at one third of its way. To which angle does the arm go?",
        choices: ["30°", "60°", "120°", "341°"],
        answer: 1,
        because: "341 is a third of 1023, and a third of 180° is 60°.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the four switches, and show both ways of the current. Say which pair is forbidden.",
          cue: "board:2",
        },
        {
          say: "Then the table of the two inputs, and why a pressed button is low.",
          cue: "board:4",
        },
        {
          say: "And the servo: the length of the pulse sets the angle.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([128, 256, 512, 768, 900]);
    const angle = rand.of([45, 60, 120, 135]);
    const [a, b, does] = rand.of([
      ["HIGH", "LOW", "It turns forward"],
      ["LOW", "HIGH", "It turns back"],
      ["LOW", "LOW", "It brakes"],
      ["HIGH", "HIGH", "It brakes"],
    ] as const);
    const amps = rand.of([0.5, 0.8, 1.2]);
    return [
      choice(
        rand,
        `ENA is HIGH, IN1 is ${a} and IN2 is ${b}. In our table HIGH and LOW is forward. What does the motor do?`,
        [
          does,
          ...[
            "It turns forward",
            "It turns back",
            "It brakes",
            "It rolls out",
          ].filter((one) => one !== does),
        ],
        a === b
          ? "Both ends of the motor have the same voltage, so it brakes. It only rolls out when ENA is LOW."
          : "The two inputs are different, so current flows. Which one is HIGH decides the direction.",
      ),
      sort(
        rand,
        "In the bridge, S1 and S3 are the upper switches, S2 and S4 the lower ones, with S1 and S2 on the left. What does each pair do?",
        {
          "The motor turns": ["S1 and S4", "S3 and S2"],
          "The motor brakes": ["S1 and S3", "S2 and S4"],
          "Short circuit": ["S1 and S2", "S3 and S4"],
        },
        "Across the bridge the current passes the motor. Two on the same height join its ends. Two on the same side join plus with ground.",
      ),
      number(
        `The servo code uses \`map(n, 0, 1023, 0, 180)\`, and the knob gives ${n}. Which angle comes out?`,
        Math.floor((n * 180) / 1023),
        "°",
        `$${n} \\times 180/1023 = ${tidy((n * 180) / 1023, 1)}$. \`map\` works with whole numbers and gives ${Math.floor((n * 180) / 1023)}°.`,
      ),
      number(
        `A servo stands at 0° for a pulse of 1 ms, and at 180° for 2 ms. How long is the pulse for ${angle}°?`,
        1 + angle / 180,
        "ms",
        `$1 + ${angle}/180 = ${tidy(1 + angle / 180, 3)}$ ms.`,
      ),
      choice(
        rand,
        `The motor turns while nobody touches the button, and stops when you press it. The button goes from A1 to GND. What is wrong?${listing(`
pinMode(A1, INPUT_PULLUP);
if (digitalRead(A1) == HIGH)
  drive(HIGH, LOW);
else
  drive(LOW, LOW);
`)}`,
        [
          "With a pull-up, pressed is LOW, so the test has to be `== LOW`",
          "A1 can't be used as a digital input",
          "`INPUT_PULLUP` needs a resistor outside",
          "The button must go to 5 V",
        ],
        "The pull-up holds the pin HIGH as long as the button is open. Pressing it joins the pin to ground.",
      ),
      order(
        rand,
        "You want to change from full speed forward to full speed back, without harm. Put the steps in order.",
        [
          "Read that the other button is pressed",
          "Set the speed to 0",
          "Wait until the motor stands still",
          "Swap IN1 and IN2",
          "Raise the speed slowly",
        ],
        "At full speed the motor also makes a voltage of its own. If you swap at once, both add up, and the current is almost twice as large as at the start.",
      ),
      number(
        `The motor takes ${amps} A, and the L298 loses 2 V. How much heat does the driver make at full speed?`,
        2 * amps,
        "W",
        `$P = V I = 2 \\times ${amps} = ${tidy(2 * amps)}$ W. That is why it has a heat sink.`,
      ),
    ];
  },
  viva: [
    {
      ask: "How do you change the direction of a DC motor?",
      say: "You swap the polarity of its voltage. Then the current in the armature goes the other way, and so does the force.",
    },
    {
      ask: "What is an H-bridge?",
      say: "Four switches with the motor in the middle, like the letter H. Two of them across the bridge give one direction, the other two give the other.",
    },
    {
      ask: "What happens if both switches on one side are closed?",
      say: "The supply is shorted to ground. A very large current flows and destroys the transistors.",
    },
    {
      ask: "What are IN1, IN2 and ENA for?",
      say: "IN1 and IN2 choose the direction, and ENA turns the bridge on. With PWM on ENA you set the speed.",
    },
    {
      ask: "What is the difference between braking and rolling out?",
      say: "With equal inputs the motor is shorted and stops fast. With ENA low it is open, and only friction stops it.",
    },
    {
      ask: "What does INPUT_PULLUP do?",
      say: "It joins the pin to 5 V through a resistor inside the chip. So an open button reads HIGH, and a pressed one LOW.",
    },
    {
      ask: "Why does an input need a pull-up at all?",
      say: "An open pin floats. It picks up noise, and reads HIGH or LOW by chance.",
    },
    {
      ask: "What is inside a servo?",
      say: "A small DC motor, gears, a potentiometer that measures the angle, and a controller that compares it with the wanted angle.",
    },
    {
      ask: "How does a servo know the angle that you want?",
      say: "From the length of a pulse that comes every 20 ms: about 1 ms for 0°, 1.5 ms for 90° and 2 ms for 180°.",
    },
    {
      ask: "What does map do?",
      say: "It converts a number from one range into another, here from 0 to 1023 into 0 to 180, with whole numbers.",
    },
    {
      ask: "Can you drive our motor and a servo from the same Uno?",
      say: "Yes, but the Servo library turns off PWM on the pins 9 and 10. So move ENA to pin 5 or 6.",
    },
    {
      ask: "What is bouncing?",
      say: "The contacts of a button jump for some milliseconds and give several signals. A short wait in the code removes them.",
    },
  ],
};
export default lesson;
