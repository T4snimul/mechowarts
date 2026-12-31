import { arrow, line, path, text } from "@/lib/lessons/draw";
import { choice, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { block } from "./parts-mte-a";
import { closedLoop } from "./parts-mte1101-c";

/** A closed loop: controller, actuator and process, with a sensor on the way back. */
const loop = [
  arrow(4, 105, 42, 105, { part: "input" }),
  text(70, 35, "input", { part: "input" }),
  block(46, 60, 172, 90, "Controller", { part: "controller" }),
  arrow(221, 105, 250, 105, { part: "controller actuator" }),
  block(254, 60, 148, 90, "Actuator", { part: "actuator" }),
  arrow(405, 105, 434, 105, { part: "actuator process" }),
  block(438, 60, 142, 90, "Process", { part: "process" }),
  arrow(583, 105, 640, 105, { part: "process" }),
  text(625, 70, "output", { part: "process", small: true }),
  block(250, 270, 140, 80, "Sensor", { part: "sensor" }),
  path("M510 150V310H400", { part: "sensor" }),
  arrow(400, 310, 394, 310, { part: "sensor" }),
  line(250, 310, 125, 310, { part: "sensor feedback" }),
  arrow(125, 310, 125, 154, { part: "feedback", tone: "action" }),
  text(320, 385, "feedback", { part: "feedback", tone: "action" }),
];

/** A room kept at a set temperature. */
const room = closedLoop({
  set: "set value",
  controller: "controller",
  actuator: "heater",
  process: "room",
  sensor: "thermostat",
  out: "temperature",
});

const lesson: Lesson = {
  id: "mechatronics-intro",
  course: "MTE 1101",
  title: "What mechatronics is",
  topics: [
    "Definitions of Mechatronics",
    "Overview of different Mechatronic systems",
    "Scope and applications of Mechatronics.",
  ],
  asked:
    "All three finals of the bank ask it, for 3 to 5 marks a part: define mechatronics, compare it with an electromechanical system, evolution and revolution, the control of a room, or its use in Bangladesh.",
  recap: "write",
  stages: {
    loop: {
      label:
        "A closed loop mechatronic system: input to controller, actuator and process, with a sensor returning the output as feedback.",
      draw: loop,
    },
    parts: {
      head: ["", "Electromech.", "Mechatronic"],
      rows: [
        ["Made of", "electric + mechanical", "adds sensors and control"],
        ["Decides", "wiring or a timer", "a program and feedback"],
        ["Washer", "timer turns motor", "weighs load, sets cycle"],
      ],
    },
    change: {
      head: ["", "Evolutionary", "Revolutionary"],
      rows: [
        ["Pace", "slow and gradual", "sudden and complete"],
        ["Cost and risk", "lower", "higher"],
        ["Car", "a better carburettor", "hybrid engine and ABS"],
      ],
    },
    room: {
      label:
        "A closed loop for a room. The set value minus the measured temperature goes to the controller. It drives the heater, and the heater warms the room. A thermostat measures the temperature of the room and sends it back to the comparison.",
      draw: room,
    },
    uses: {
      head: ["Where", "Examples"],
      rows: [
        ["Home", "air conditioner, camera"],
        ["Office", "copier, printer"],
        ["Factory", "robot, conveyor"],
        ["Transport", "ABS, autopilot"],
        ["Health", "insulin pump, scanner"],
        ["Farm", "pump with a soil sensor"],
      ],
    },
    write: {
      steps: [
        "Define: mechanics, electronics and computer, one synergistic design",
        "Elements: sensors, actuators, signal conditioning, controller, software",
        "Electromechanical: fixed. Mechatronic: program and feedback",
        "Evolution: gradual. Revolution: sudden",
        "Design: set value, sensor, error, controller, actuator, process, feedback",
        "Bangladesh: one sector, what a machine does there, what we gain",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "One integrated product",
      lines: [
        {
          say: "A mechatronic system joins mechanical parts, electronics and a computer into one product that works as a whole.",
          cue: "loop:controller,actuator,process",
          formula:
            "\\text{Mechatronics} = \\text{mechanical} + \\text{electrical} + \\text{control}",
        },
        {
          say: "Its synergy means the whole is better than the separate parts. A sensor measures the result, and the controller decides the next move.",
          cue: "loop:sensor,feedback",
        },
        {
          say: "So a washing machine that weighs the clothes and chooses its own cycle is mechatronic. One with a fixed timer is only electromechanical.",
          cue: "loop:input,process",
        },
      ],
    },
    {
      id: "compare",
      title: "Electromechanical or mechatronic",
      lines: [
        {
          say: "An electromechanical system has electric and mechanical parts, but no control program and no feedback. Its action is fixed when it is built.",
          cue: "parts:1",
        },
        {
          say: "A mechatronic system adds sensors, a controller and software. It can measure, compare and correct itself.",
          cue: "parts:3",
        },
        {
          say: "That makes it more flexible and more accurate, at a higher starting cost and with more skill needed to design it.",
          cue: "parts",
        },
      ],
      stop: {
        question:
          "What makes a washing machine mechatronic rather than electromechanical?",
        choices: [
          "It senses the load and changes its cycle by a program",
          "It uses an electric motor to turn the drum",
          "It has a strong steel body and a water valve",
          "It runs from the mains supply through a switch",
        ],
        answer: 0,
        because:
          "A motor and a valve alone are still electromechanical. Sensors, a controller and feedback make the difference.",
      },
    },
    {
      id: "change",
      title: "Evolution and revolution",
      lines: [
        {
          say: "An evolutionary change is slow and gradual. People get used to it, and the cost and risk are lower.",
          cue: "change:2",
        },
        {
          say: "A revolutionary change is sudden and complete. Old cars had only a fuel engine. Many new ones are hybrid, and their brakes keep the wheels from locking.",
          cue: "change:3",
        },
        {
          say: "Mechatronics is often revolutionary, because it changes how a product works, not only how it is made.",
          cue: "change",
        },
      ],
      stop: {
        question: "Which of these is a revolutionary change in an automobile?",
        choices: [
          "Automatic braking that stops a skid by itself",
          "A slightly larger fuel tank in the new model",
          "A stronger paint on the doors",
          "A cheaper seat cover",
        ],
        answer: 0,
        because:
          "A new tank, paint or cover is a small gradual improvement. Automatic braking adds sensing and control, a complete change in how the car behaves.",
      },
    },
    {
      id: "use",
      title: "Where it is used",
      lines: [
        {
          say: "You meet it at home in cameras and air conditioners, in offices in copiers, and in factories in robots and conveyors.",
          cue: "uses:3",
        },
        {
          say: "It also runs cars, aircraft, medical devices and farm machines. In Bangladesh it helps garment factories with automatic cutting and checking.",
          cue: "uses",
        },
        {
          say: "This is the step to industry four point zero: machines that sense, share their data and decide. They make more, with less waste.",
          cue: "uses",
        },
        {
          say: "Design one loop for a room. The thermostat measures the temperature, the controller compares it with the set value, and the heater or cooler acts.",
          cue: "room",
          formula: "e = T_{set} - T_{room}",
        },
        {
          say: "The thermostat then sends the new reading back. This feedback keeps the room near the set value even when the weather changes.",
          cue: "room:sensor,back,compare",
          formula: "",
        },
      ],
      stop: {
        question: "In the room temperature loop, which part is the actuator?",
        choices: [
          "The heater or cooler",
          "The thermostat",
          "The controller",
          "The room",
        ],
        answer: 0,
        because:
          "The heater or cooler turns the controller signal into a physical action. The thermostat senses, the controller decides, and the room is the process.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the definition: synergistic integration of mechanical, electrical and computer engineering in one product.",
          cue: "write:1",
        },
        {
          say: "Then list the elements: sensors, actuators, signal conditioning, a controller and software.",
          cue: "write:2",
        },
        {
          say: "For a comparison, put both systems side by side on feedback and program.",
          cue: "write:3",
        },
        {
          say: "For a design question, draw the loop and name every block. Say what is measured, compared and moved.",
          cue: "write:5",
        },
        {
          say: "If they ask about Bangladesh, take one sector. Say what the machine senses and does there, and what the country gains.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => [
    choice(
      rand,
      "Which statement best defines a mechatronic system?",
      [
        "A product that integrates sensors, actuators and a controller in one design",
        "A machine that works only with electric motors and gears",
        "A computer program that draws mechanical parts",
        "A system controlled only by hand through switches",
      ],
      "Mechatronics integrates mechanics, electronics and computer control so the product can sense and respond.",
    ),
    sort(
      rand,
      "Electromechanical or mechatronic?",
      {
        Electromechanical: [
          "A washer that runs a fixed timer",
          "A doorbell that rings while you press its button",
        ],
        Mechatronic: [
          "A washer that weighs the load and sets its cycle",
          "A car that brakes a wheel when it starts to lock",
        ],
      },
      "Feedback and a program decide the action in a mechatronic system. The other two follow a fixed circuit.",
    ),
    sort(
      rand,
      "Evolutionary or revolutionary?",
      {
        Evolutionary: [
          "A small change to an old design",
          "A cheaper part that works a little better",
        ],
        Revolutionary: [
          "A hybrid engine replaces a fuel engine",
          "A new machine does the job in a new way",
        ],
      },
      "Evolution is gradual and builds on what exists. Revolution is sudden and changes the whole approach.",
    ),
    order(
      rand,
      "Put the steps of a room temperature control loop in order, starting from the sensor.",
      [
        "The thermostat measures the room temperature",
        "The controller compares it with the set value",
        "The controller switches the heater or cooler",
        "The room becomes warmer or cooler",
        "The thermostat sends the new reading back",
      ],
      "The reading goes round the loop: sense, compare, act, change the plant, sense again.",
    ),
    choice(
      rand,
      "Which list gives the basic elements of a mechatronic system?",
      [
        "Sensors, actuators, signal conditioning and a digital controller",
        "Gears, belts, shafts and bearings",
        "Pumps, valves and pipes",
        "Batteries, fuses and switches",
      ],
      "The elements are sensors and actuators, signal conditioning, digital logic, software and a display.",
    ),
    choice(
      rand,
      "Why is a mechatronic design often preferred over an electromechanical one?",
      [
        "It can correct its own errors using feedback",
        "It always costs less to build at the start",
        "It does not need a controller or a program",
        "It has no moving mechanical parts at all",
      ],
      "Feedback and a controller give accuracy and flexibility. The cost at the start is usually higher, and mechanical parts remain.",
    ),
    choice(
      rand,
      "A factory in Bangladesh wants to reach Industry 4.0. Why does it need mechatronics?",
      [
        "Its machines must sense, share data and decide by themselves",
        "Its machines must become heavier and stronger",
        "Steam has to be replaced by electric motors",
        "All its products must be electronic",
      ],
      "Industry 4.0 means connected machines that decide. Each of them needs sensors, a controller and actuators in one design, and that is mechatronics.",
    ),
  ],
  written: [
    () => ({
      ask: "Define a mechatronic system. Differentiate between an electromechanical system and a mechatronic system using a washing machine as an example.",
      guide: [
        [
          1,
          "Definition: synergistic integration of mechanical, electrical and computer engineering in one product",
        ],
        [
          1,
          "Elements: sensors, actuators, signal conditioning, controller, software and display",
        ],
        [
          1,
          "Electromechanical washer: fixed timer, motor and valve, no sensing, no feedback, no program",
        ],
        [
          1,
          "Mechatronic washer: senses load and water level, controller chooses the cycle, feedback corrects it",
        ],
        [
          1,
          "Preferable because it is more accurate, flexible and can correct its own errors",
        ],
      ],
    }),
    () => ({
      ask: "Design a closed loop mechatronic system to control the temperature of a room. Draw the block diagram and explain each part.",
      guide: [
        [1, "Set value: the desired room temperature"],
        [1, "Sensor: a thermostat measures the actual temperature"],
        [
          1,
          "Controller: compares the reading with the set value and forms the error",
        ],
        [1, "Actuator and process: heater or cooler warms or cools the room"],
        [
          1,
          "Feedback: the measured temperature goes back to the comparison, and the loop repeats",
        ],
      ],
      figure: {
        label:
          "A closed loop for a room: comparison, controller, heater, room, and a thermostat on the way back.",
        draw: room,
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "7204e3e5-c36a-4270-90ba-38e9d7fca36a",
      "76b3320b-56ae-4343-af51-60de834a9136",
      "e2cfe6b5-d119-448f-9c7b-16dc1767c7c6",
      "462e27db-ebaf-46f0-9d55-93519fba4587",
      "792a330f-9e65-4c3e-b9ea-33d61c17bd46",
      "14c2165b-9218-4f02-982e-a3b7c983d6fd",
    ],
  },
};
export default lesson;
