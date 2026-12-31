import { graph, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { bench, code, listing, pulses, size, tidy } from "./parts-mte1101-c";

/** Volts on the sheet of the three waves: 12 V are 78 high. */
const rows = [
  [0.25, 116, "low"],
  [0.5, 246, "half"],
  [0.75, 376, "high"],
] as const;

const lesson: Lesson = {
  id: "lab-motor-speed",
  course: "MTE 1102",
  title: "Speed of a DC motor with PWM",
  topics: ["Speed control of a DC motor with Arduino and L298"],
  asked:
    "One experiment with two halves, speed and direction. This lesson is the speed: a potentiometer, PWM and the driver L298. Our questions follow the circuit and the code.",
  recap: "board",
  stages: {
    bench: {
      label:
        "The circuit. A potentiometer goes to A0 of the Arduino. Pin 9 goes to ENA of the L298, pin 7 to IN1, pin 8 to IN2, and ground to ground. A 12 volt battery feeds the L298, and its two outputs go to the motor.",
      draw: bench(false),
    },
    waves: {
      label:
        "Three square waves between 0 and 12 volts with the same period. The first is high for 25 percent of the time, with an average of 3 volts. The second for 50 percent, average 6 volts. The third for 75 percent, average 9 volts.",
      draw: rows.map(([duty, y, part]) => [
        line(30, y, 530, y, { part }),
        pulses(30, y, 500, 78, 4, duty, { part }),
        line(30, y - 78 * duty, 530, y - 78 * duty, {
          part,
          tone: "action",
          dashed: true,
        }),
        text(545, y - 60, `${duty * 100}%`, { part, at: "start" }),
        text(545, y - 22, `${12 * duty} V`, {
          part,
          at: "start",
          tone: "action",
        }),
      ]),
    },
    period: {
      label:
        "One wave in detail: the time on is a part of the period T. T is about 2 milliseconds.",
      draw: [
        line(60, 270, 620, 270),
        pulses(60, 270, 560, 150, 2, 0.6, { part: "wave" }),
        text(144, 195, "on", { part: "on", tone: "action" }),
        text(284, 235, "off", { part: "off" }),
        size(60, 84, 228, 84, { part: "on", tone: "action" }),
        text(144, 50, "time on", { part: "on", tone: "action" }),
        size(60, 312, 340, 312, { part: "period" }),
        text(200, 348, "T ≈ 2 ms", { part: "period" }),
      ],
    },
    setup: {
      steps: code(
        "void setup() {",
        "  pinMode(9, OUTPUT); // ENA",
        "  pinMode(7, OUTPUT); // IN1",
        "  pinMode(8, OUTPUT); // IN2",
        "  digitalWrite(7, HIGH);",
        "  digitalWrite(8, LOW);",
        "}",
      ),
    },
    loop: {
      steps: code(
        "void loop() {",
        "  int n = analogRead(A0);",
        "  int duty = n / 4;",
        "  analogWrite(9, duty);",
        "}",
      ),
    },
    speed: {
      label:
        "Speed against duty cycle. Below about 15 percent the motor stands still. Then the speed rises almost in a straight line up to full speed at 100 percent.",
      draw: graph({
        at: [80, 50, 520, 290],
        x: [0, 100],
        y: [0, 110],
        xName: "duty",
        yName: "speed",
        xMarks: [
          [15, "15%"],
          [50, "50%"],
        ],
        yMarks: [[100, "full"]],
        curves: [
          {
            f: () => 0,
            to: 15,
            part: "still",
            tone: "action",
          },
          {
            f: (d) => ((d - 15) / 85) * 100,
            from: 15,
            part: "runs",
            tone: "action",
          },
        ],
      }),
    },
    wrong: {
      head: ["You see", "Look here"],
      rows: [
        ["It only hums", "duty too low"],
        ["Nothing at all", "ENA, battery, GND"],
        ["Only full speed", "jumper still on ENA"],
        ["Only on and off", "a pin without ~"],
        ["Arduino restarts", "motor on its 5 V"],
      ],
    },
    board: {
      points: [
        "PWM: the voltage is always 0 or full, only the time changes",
        "$V_{avg} = D \\times V_s$",
        "`analogWrite` takes 0 to 255, `analogRead` gives 0 to 1023",
        "The L298 carries the current, up to 2 A for each motor",
        "Own battery for the motor, but one common ground",
      ],
    },
  },
  scenes: [
    {
      id: "circuit",
      title: "The circuit",
      lines: [
        {
          say: "You turn a small knob, and a motor turns slower or faster. Between them are an Arduino and a driver.",
          cue: "bench:pot,motor,uno,driver",
        },
        {
          say: "The knob is a potentiometer. It gives A zero a voltage between zero and five volts.",
          text: "The knob is a potentiometer. It gives A0 a voltage between 0 and 5 volts.",
          cue: "bench:pot",
        },
        {
          say: "The motor may take one ampere, and a pin gives only twenty milliamperes. So the driver switches the current of the battery.",
          cue: "bench:driver,battery,motor",
        },
        {
          say: "Two wires choose the direction, and one wire, enable A, sets the speed. The grounds must be joined.",
          text: "Two wires choose the direction, and one wire, **ENA**, sets the speed. The grounds must be joined.",
          cue: "bench:in,ena,gnd",
        },
      ],
    },
    {
      id: "pwm",
      title: "Speed by switching",
      lines: [
        {
          say: "A pin can only be on or off. So we switch it very fast, about five hundred times in a second.",
          cue: "period:wave,period",
          formula: "f = 490\\text{ Hz},\\quad T \\approx 2\\text{ ms}",
        },
        {
          say: "The part of the time that it is on is called the duty cycle.",
          text: "The part of the time that it is on is called the **duty cycle** $D$.",
          cue: "period:on,period",
          formula: "D = \\dfrac{t_{on}}{T}",
        },
        {
          say: "The motor is heavy, and cannot follow such fast changes. It feels only the average.",
          cue: "waves",
          formula: "V_{avg} = D \\times V_s",
        },
        {
          say: "On for a quarter of the time, twelve volts work like three. On for three quarters, they work like nine.",
          cue: "waves:low,high",
          formula: "0.25 \\times 12 = 3\\text{ V}",
        },
      ],
      stop: {
        question:
          "A 12 V motor should feel 9 V. How long is the pulse on, if one period takes 2 ms?",
        say: "A twelve volt motor should feel nine volts. One period takes two milliseconds. How long is the pulse on?",
        choices: ["0.5 ms", "0.75 ms", "1.5 ms", "2 ms"],
        answer: 2,
        because: "$D = 9/12 = 0.75$, and 75% of 2 ms are 1.5 ms.",
      },
    },
    {
      id: "code",
      title: "The code",
      lines: [
        {
          say: "Setup makes three outputs, and fixes one direction: IN one high, IN two low.",
          text: "`setup` makes three outputs, and fixes one direction: IN1 high, IN2 low.",
          cue: "setup",
          formula: "",
        },
        {
          say: "In the loop we read the knob, and get a number up to one thousand twenty three.",
          cue: "loop:2",
        },
        {
          say: "But analog write takes only numbers up to two hundred and fifty five. So we divide by four.",
          text: "But `analogWrite` takes only numbers up to 255. So we divide by 4.",
          cue: "loop:3",
          formula: "1023/4 = 255.75 \\to 255",
        },
        {
          say: "Pin nine has the wavy sign. From now on it makes the pulses by itself, until you give it a new number.",
          cue: "loop",
          formula: "D = \\dfrac{duty}{255}",
        },
      ],
      stop: {
        question:
          "The knob stands in the middle, so `n` is 511. The battery has 12 V. What does the motor feel, about?",
        say: "The knob stands in the middle. The battery has twelve volts. What does the motor feel, about?",
        choices: ["6 V", "12 V", "2.5 V", "3 V"],
        answer: 0,
        because:
          "511/4 is 127, and 127 of 255 is half of the time. Half of 12 V is 6 V. The 2.5 V are only the signal of the knob.",
      },
    },
    {
      id: "speed",
      title: "What you will see",
      lines: [
        {
          say: "Turn the knob slowly from zero. At first the motor only hums, because the friction is stronger.",
          cue: "speed:still",
          formula: "",
        },
        {
          say: "Then it starts, and its speed follows the duty almost in a straight line.",
          cue: "speed:runs",
        },
        {
          say: "Does your motor only know full speed? Then the small jumper on enable A still joins it to five volts.",
          text: "Does your motor only know full speed? Then the small jumper on ENA still joins it to 5 volts.",
          cue: "wrong:3",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the wave, mark the time on and the period, and write the average.",
          cue: "board:2",
        },
        {
          say: "Then the two ranges, and why there is a division by four.",
          cue: "board:3",
        },
        {
          say: "And the driver: why we need it, and why the grounds are joined.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const supply = rand.of([6, 9, 12, 24]);
    const duty = rand.of([51, 102, 153, 204]);
    const n = rand.of([200, 400, 600, 800]);
    const on = rand.of([0.4, 0.8, 1.2, 1.6]);
    const want = rand.of([3, 4.5, 6, 7.5]);
    return [
      number(
        `The motor has a supply of ${supply} V, and the code says \`analogWrite(9, ${duty})\`. What is the average voltage? Leave out the loss in the driver.`,
        (duty / 255) * supply,
        "V",
        `$D = ${duty}/255 = ${tidy(duty / 255)}$, so $V_{avg} = ${tidy(duty / 255)} \\times ${supply} = ${tidy((duty / 255) * supply)}$ V.`,
      ),
      number(
        `The knob gives \`analogRead(A0)\` = ${n}. The code divides it by 4 for \`analogWrite\`. What is the duty cycle?`,
        (n / 4 / 255) * 100,
        "%",
        `$${n}/4 = ${n / 4}$, and $${n / 4}/255 = ${tidy((n / 4 / 255) * 100, 1)}$%.`,
      ),
      number(
        `The oscilloscope shows pulses that are ${on} ms long, one every 2 ms. The supply is 12 V. What is the average voltage?`,
        (on / 2) * 12,
        "V",
        `$D = ${on}/2 = ${tidy(on / 2)}$, and $${tidy(on / 2)} \\times 12 = ${tidy((on / 2) * 12)}$ V.`,
      ),
      number(
        `Which number do you give to \`analogWrite\`, so that a motor on 12 V feels ${want} V?`,
        (want / 12) * 255,
        "",
        `$D = ${want}/12 = ${tidy(want / 12, 3)}$, and $${tidy(want / 12, 3)} \\times 255 = ${tidy((want / 12) * 255, 1)}$. You write ${Math.round((want / 12) * 255)}.`,
      ),
      choice(
        rand,
        `The motor runs at one speed only, and stands still for small values. What is wrong?${listing(`
int n = analogRead(A0);
analogWrite(8, n / 4);
`)}`,
        [
          "Pin 8 can't make PWM",
          "`n` must be a `float`",
          "A0 has to be an output",
          "`n / 4` is too large for `analogWrite`",
        ],
        "On a pin without ~, `analogWrite` gives LOW below 128 and HIGH from 128 on. On the Uno use 3, 5, 6, 9, 10 or 11.",
      ),
      sort(
        rand,
        "Where does this wire go?",
        {
          "Pin with ~": ["ENA, the speed"],
          "Any digital pin": ["IN1", "IN2"],
          "Analog input": ["Slider of the potentiometer"],
          "The motor": ["OUT1", "OUT2"],
        },
        "ENA needs PWM. IN1 and IN2 only need HIGH or LOW. The motor hangs on the outputs of the driver.",
      ),
      order(
        rand,
        "How does your hand reach the motor? Put the way in order.",
        [
          "The slider gives a voltage from 0 to 5 V",
          "`analogRead` makes a number up to 1023",
          "The code divides it by 4",
          "Pin 9 makes pulses of this width",
          "The L298 switches the battery with these pulses",
          "The motor feels the average",
        ],
        "The small signal stays in the Arduino. Only the driver and the motor carry the large current.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is PWM?",
      say: "Pulse width modulation. The voltage is switched on and off very fast, and the part of the time that it is on sets the average.",
    },
    {
      ask: "What is the duty cycle?",
      say: "The time on divided by the whole period, usually in percent.",
    },
    {
      ask: "Which pins of the Uno can make PWM?",
      say: "3, 5, 6, 9, 10 and 11, the ones with a ~.",
    },
    {
      ask: "What is the frequency of the PWM on pin 9?",
      say: "About 490 Hz. On pins 5 and 6 it is about 980 Hz.",
    },
    {
      ask: "Why do we divide the reading by four?",
      say: "analogRead gives 0 to 1023, and analogWrite takes 0 to 255. That is a quarter.",
    },
    {
      ask: "Why do we need an L298?",
      say: "The motor takes far more current than a pin can give. The driver switches it from a battery, and it also protects the Arduino from the voltage of the coil.",
    },
    {
      ask: "Why not use a resistor in series to slow the motor?",
      say: "The resistor gets hot and wastes the energy, and the motor loses its torque. A switch loses only little.",
    },
    {
      ask: "Why must the grounds be joined?",
      say: "A signal is a voltage against ground. Without a common ground, the driver can't tell HIGH from LOW.",
    },
    {
      ask: "Why does the motor not turn at a small duty cycle?",
      say: "The torque is then smaller than the friction at standstill. It only hums.",
    },
    {
      ask: "The battery has 12 V, but the motor gets only about 10 V. Why?",
      say: "The transistors in the L298 take about 2 V for themselves. That is also why it gets warm.",
    },
    {
      ask: "What are the diodes at a motor driver for?",
      say: "When a transistor opens, the coil of the motor pushes the current on. The diodes give it a way, so no high voltage destroys the transistor.",
    },
  ],
};
export default lesson;
