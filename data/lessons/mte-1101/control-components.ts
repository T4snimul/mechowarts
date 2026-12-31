import {
  arrow,
  circle,
  graph,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { closedLoop, tidy, tile } from "./parts-mte1101-c";

const egg = (x: number): Draw =>
  path(`M${x - 24} 346a24 22 0 0 0 48 0a24 34 0 0 0 -48 0z`, { part: "eggs" });

/** Hours, and °C. The night turns cold after three hours. */
const time = { open: 0.7, closed: 0.7 / 11 };
const open = (t: number) =>
  t < 3 ? 37.5 : 24.5 + 13 * Math.exp((3 - t) / time.open);
const closed = (t: number) =>
  t < 3 ? 37.5 : 36.32 + 1.18 * Math.exp((3 - t) / time.closed);

const lesson: Lesson = {
  id: "control-components",
  course: "MTE 1101",
  title: "Parts and kinds of control systems",
  topics: ["Basic components of Control system", "Types of control system"],
  asked:
    "Every final asks this once, for 2 to 4 marks: the elements of a closed loop, the design of one for a room, or why a mechatronic system needs one.",
  recap: "write",
  stages: {
    box: {
      label:
        "A box for hatching eggs. A lamp heats the air above the eggs. A controller outside feeds the lamp. A temperature sensor hangs in the box, and its wire goes back to the controller. Heat leaks out through the wall.",
      draw: [
        path("M270 40H590V384H270z", { part: "box" }),
        circle(430, 112, 28, "", { part: "lamp", tone: "action" }),
        path("M418 124l24 -24M418 100l24 24", {
          part: "lamp",
          tone: "action",
        }),
        [-60, -20, 20, 60].map((x) =>
          arrow(430 + x * 0.6, 152, 430 + x * 1.5, 206, {
            part: "lamp",
            tone: "action",
          }),
        ),
        text(326, 86, "lamp", { part: "lamp", tone: "action" }),
        [330, 390, 450, 510].map(egg),
        text(420, 268, "eggs", { part: "eggs" }),
        tile(10, 70, 180, 84, "controller", { part: "controller" }),
        path("M193 112H402", { part: "controller lamp" }),
        text(100, 34, "37.5 °C", { part: "set" }),
        path("M551 150v86a11 11 0 1 0 18 0v-86a9 9 0 0 0 -18 0z", {
          part: "sensor",
        }),
        text(520, 78, "sensor", { part: "sensor" }),
        path("M560 256V300H240V240H100V170", { part: "sensor" }),
        arrow(100, 200, 100, 158, { part: "sensor" }),
        arrow(594, 330, 660, 330, { part: "cold", tone: "action" }),
        text(630, 374, "heat", { part: "cold", tone: "action" }),
      ],
    },
    open: {
      label:
        "An open loop: a setting goes to the controller, then the lamp, then the box, and the temperature comes out. Nothing goes back.",
      draw: [
        text(10, 30, "setting", { part: "set", at: "start" }),
        arrow(10, 110, 66, 110, { part: "set" }),
        tile(70, 64, 150, 92, "controller", { part: "controller" }),
        arrow(223, 110, 266, 110, { part: "controller" }),
        tile(270, 64, 130, 92, "lamp", { part: "lamp" }),
        arrow(403, 110, 446, 110, { part: "lamp" }),
        tile(450, 64, 130, 92, "box", { part: "box" }),
        arrow(583, 110, 670, 110, { part: "out" }),
        text(676, 74, "°C", { part: "out", at: "end" }),
        path("M625 116V280H145V164", {
          part: "gap",
          dashed: true,
          tone: "soft",
        }),
        text(330, 246, "nothing comes back", { part: "gap", tone: "action" }),
        arrow(515, 370, 515, 164, { part: "cold", tone: "action" }),
        text(500, 350, "cold night", {
          part: "cold",
          tone: "action",
          at: "end",
        }),
      ],
    },
    loop: {
      label:
        "A closed loop. The set value and the measured value are compared. The error goes to the controller, which drives the lamp. The lamp heats the box. A sensor measures the temperature and sends it back to the comparison with a minus sign.",
      draw: closedLoop({
        set: "set value",
        out: "output",
        controller: ["controller", "chip"],
        actuator: ["actuator", "lamp"],
        process: ["process", "box"],
        sensor: ["sensor", "thermistor"],
      }),
    },
    elements: {
      head: ["Element", "Its job"],
      rows: [
        ["Comparison", "Set value minus measured value"],
        ["Control", "Decides what to do about the error"],
        ["Correction", "The actuator: it changes the process"],
        ["Process", "What is being controlled"],
        ["Measurement", "The sensor: it reports the output"],
      ],
    },
    night: {
      label:
        "Temperature over time. At three hours the outside turns cold. In open loop the box falls from 37.5 to about 25 degrees. In closed loop it only falls to a little over 36.",
      draw: [
        graph({
          at: [90, 40, 520, 310],
          x: [0, 8],
          y: [20, 42],
          xName: "hours",
          yName: "°C",
          xMarks: [[3, "3"]],
          yMarks: [25, 37.5],
          curves: [
            { f: open, part: "open" },
            { f: closed, part: "closed", tone: "action" },
          ],
        }),
        line(285, 60, 285, 350, { part: "cold", dashed: true, tone: "soft" }),
        text(480, 92, "closed loop", { part: "closed", tone: "action" }),
        text(480, 244, "open loop", { part: "open" }),
      ],
    },
    compare: {
      head: ["", "Open loop", "Closed loop"],
      rows: [
        ["Feedback", "none", "a sensor reports"],
        ["Disturbance", "the error stays", "it is corrected"],
        ["Parts and cost", "few, cheap", "more, dearer"],
        ["Can it swing?", "no", "yes, if tuned badly"],
        ["Example", "toaster with a timer", "air conditioner"],
      ],
    },
    kinds: {
      head: ["Controller", "How it acts"],
      rows: [
        ["On-off", "All or nothing, like an iron"],
        ["Proportional", "A bigger error, a stronger action"],
        ["Sequential", "Step after step, like a washing machine"],
      ],
    },
    write: {
      steps: [
        "Control system: it brings an output to a wanted value",
        "Draw the loop: comparison, controller, actuator, process, sensor",
        "$e$ = set value $-$ measured value",
        "Name the real part in every box",
        "Open loop: no sensor. Closed loop: corrects disturbances",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Keep the eggs warm",
      lines: [
        {
          say: "Eggs hatch at about thirty seven and a half degrees. So a lamp heats the box, and something has to decide how strongly.",
          text: "Eggs hatch at about 37.5 °C. So a lamp heats the box, and something has to decide how strongly.",
          cue: "box:eggs,lamp,set",
        },
        {
          say: "That is a control system. It brings an output, here the temperature, to the value that we want.",
          text: "That is a **control system**. It brings an output, here the temperature, to the value that we want.",
          cue: "box:controller,lamp,set",
        },
        {
          say: "The simple way: find a good setting once, and leave it. This is an open loop. Nobody checks the result.",
          text: "The simple way: find a good setting once, and leave it. This is an **open loop**. Nobody checks the result.",
          cue: "open:set,controller,lamp,box,out",
        },
        {
          say: "Then a cold night comes. The box loses more heat, the lamp knows nothing about it, and the eggs get cold.",
          cue: "open:cold,gap,box",
        },
      ],
    },
    {
      id: "loop",
      title: "Close the loop",
      lines: [
        {
          say: "So hang a sensor in the box, and send its value back. This way back is called feedback.",
          text: "So hang a sensor in the box, and send its value back. This way back is called **feedback**.",
          cue: "loop:sensor,back",
        },
        {
          say: "Here the measured value is taken away from the set value. What is left is the error.",
          cue: "loop:set,compare,back",
          formula: "e = \\text{set value} - \\text{measured value}",
        },
        {
          say: "The controller turns the error into a command. The actuator carries it out: a bigger error, a brighter lamp.",
          cue: "loop:controller,actuator",
        },
        {
          say: "The process answers, the sensor looks again, and the signal keeps going round, all day long.",
          cue: "loop:process,out,sensor,back",
        },
        {
          say: "Now the cold night does little harm. The temperature drops a bit, the error grows, and the lamp gives more.",
          cue: "night:closed,cold",
          formula: "",
        },
      ],
      stop: {
        question:
          "The box is set to 37.5 °C and the sensor says 39 °C. What is the error?",
        say: "The box is set to thirty seven point five degrees, and the sensor says thirty nine. What is the error?",
        choices: ["1.5 °C", "−1.5 °C", "76.5 °C", "0 °C"],
        answer: 1,
        because:
          "$37.5 - 39 = -1.5$ °C. A negative error says that the box is too warm, so the lamp has to give less.",
      },
    },
    {
      id: "elements",
      title: "Five elements",
      lines: [
        {
          say: "Exams ask for the elements of a closed loop. There are five, and every one has a single job.",
          cue: "elements",
        },
        {
          say: "The first two think. One compares, and one decides. In practice, both often sit in the same small computer.",
          cue: "elements:2",
        },
        {
          say: "The correction element is the actuator: a heater, a motor or a valve. It is the muscle.",
          cue: "elements:3",
        },
        {
          say: "Then comes the process itself, and last the measurement element, the eye of the system.",
          cue: "elements:5",
        },
      ],
      stop: {
        question:
          "A pump fills a tank, and a float tells the level. Which element is the pump?",
        choices: [
          "The process element",
          "The measurement element",
          "The control element",
          "The correction element",
        ],
        answer: 3,
        because:
          "The pump is the actuator: it changes the level. The process is the tank with its water, and the float measures.",
      },
    },
    {
      id: "types",
      title: "Which kind do we need?",
      lines: [
        {
          say: "Open loop is cheap and simple. It is fine where nothing disturbs the process, or where a small error doesn't matter.",
          cue: "compare:3",
        },
        {
          say: "Closed loop costs more, and a badly tuned one can swing up and down. But it notices its own mistakes.",
          cue: "compare",
        },
        {
          say: "A mechatronic system must react to a world that changes. That is why it nearly always has at least one closed loop.",
          cue: "night:open,closed",
        },
        {
          say: "Controllers also differ in how they act: all or nothing, in proportion to the error, or step after step.",
          cue: "kinds",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what a control system does. Then draw the loop with its five elements, and write the minus sign.",
          cue: "write:2",
        },
        {
          say: "Give the error as an equation, and explain one turn around the loop in words.",
          cue: "write:3",
        },
        {
          say: "If they give you a room or a tank, put the real part in every box. An empty diagram earns little.",
          cue: "write:4",
        },
        {
          say: "Compare open and closed loop by feedback, disturbance and cost, with one example of each.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const above = rand.of([12, 14, 16, 18]);
    const warm = rand.of([24, 26, 28]);
    const cold = rand.of([11, 13, 15]);
    const set = rand.of([36, 37, 38]);
    const less = rand.of([0.5, 1.5, 2.5]);
    const gain = rand.of([20, 30, 40]);
    return [
      number(
        `An open loop heater always keeps a box ${above} °C warmer than the room. It was set when the room had ${warm} °C. Now the room has ${cold} °C. How warm is the box?`,
        cold + above,
        "°C",
        `Nothing tells the heater about the change. So the box follows the room: $${cold} + ${above} = ${cold + above}$ °C, instead of ${warm + above} °C.`,
      ),
      number(
        `A proportional controller gives ${gain} W for each degree of error. The set value is ${set} °C and the sensor says ${tidy(set - less, 1)} °C. How much power does the heater get?`,
        gain * less,
        "W",
        `The error is $${set} - ${tidy(set - less, 1)} = ${less}$ °C. So the power is $${gain} \\times ${less} = ${tidy(gain * less)}$ W.`,
      ),
      order(
        rand,
        "Somebody opens the lid of the box. Put in order what a closed loop does.",
        [
          "Cold air lowers the temperature",
          "The sensor reports a lower value",
          "The comparison gives a positive error",
          "The controller raises its command",
          "The lamp gives more heat",
        ],
        "The disturbance reaches the output first. Only then can the sensor see it, and the signal goes around the loop.",
      ),
      sort(
        rand,
        "A fish tank is kept at 26 °C. Which element is each part?",
        {
          Sensor: ["Thermistor in the water"],
          Controller: ["Microcontroller"],
          Actuator: ["Electric heating rod"],
          Process: ["Water in the tank"],
        },
        "The thermistor measures, the microcontroller compares and decides, the rod acts, and the water is what we control.",
      ),
      sort(
        rand,
        "Open loop or closed loop?",
        {
          "Open loop": [
            "Toaster that stops after a set time",
            "Traffic light with fixed times",
            "Garden sprinkler on a clock",
          ],
          "Closed loop": [
            "Fridge with a thermostat",
            "Water tank with a float valve",
            "Cruise control of a car",
          ],
        },
        "Ask if the output is measured and used. A clock does not know if the bread is brown, but a float does know the level.",
      ),
      choice(
        rand,
        "What does feedback give that a very good open loop setting can't give?",
        [
          "It corrects changes that nobody expected",
          "It needs fewer parts",
          "It can never swing",
          "It works without an actuator",
        ],
        "A setting is only right for the conditions in which it was found. Feedback looks at the result itself, whatever the reason for the change.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [thing, value, sensor, actuator, process] = rand.of([
        [
          "the water of a fish tank at 26 °C",
          "26 °C",
          "thermistor",
          "heating rod",
          "tank water",
        ],
        [
          "the air of a mushroom house at 85% humidity",
          "85%",
          "humidity sensor",
          "mist sprayer",
          "house air",
        ],
        [
          "the milk in a storage tank at 4 °C",
          "4 °C",
          "Pt100 probe",
          "cooling unit",
          "milk tank",
        ],
      ] as const);
      return {
        ask: `(a) Define a control system, and tell an open loop from a closed loop. (b) Design a closed loop that keeps ${thing}. Draw its block diagram, name the real part in each block, and explain how it reacts to a disturbance.`,
        guide: [
          [
            1,
            "A control system brings the output of a process to a wanted value, and keeps it there.",
          ],
          [
            1,
            "Open loop: the output is not measured, so an error stays. Closed loop: a sensor feeds it back, and it is corrected.",
          ],
          [
            2,
            `The diagram: set value ${value}, comparison with plus and minus, controller, actuator (${actuator}), process (${process}), and the sensor (${sensor}) on the way back.`,
          ],
          [1, "The error: $e$ = set value $-$ measured value."],
          [
            1,
            "One turn: the disturbance changes the output, the sensor reports it, the error is no longer near zero, and the controller changes the actuator until it is.",
          ],
        ],
        figure: {
          label: `The closed loop with ${sensor}, microcontroller, ${actuator} and ${process}.`,
          draw: closedLoop({
            set: value,
            out: "output",
            controller: ["controller", "chip"],
            actuator: ["actuator", actuator],
            process: ["process", process],
            sensor: ["sensor", sensor],
          }),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "5fc7f560-1509-4611-926a-419f144890a2",
      "ef611425-3c62-4f8b-b7f9-85e87c1ff89c",
      "fac35a43-ab49-414a-940f-fec0288650b6",
    ],
  },
};
export default lesson;
