import { circle, dot, line, path, resistor, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { closes, fuse, lamp, opens, relay } from "./parts-lab-me";

const lesson: Lesson = {
  id: "cad-electrical-circuit",
  course: "ME 2130",
  title: "Draw an electrical circuit in AutoCAD",
  topics: ["Electrical Circuit drawing"],
  asked:
    "A topic of the syllabus. No sheet or report of the earlier series that we have shows one, so this lesson takes the circuit that every machine needs: start, stop and a motor.",
  recap: "board",
  stages: {
    symbols: {
      label:
        "Six symbols: a resistor as a zigzag line, a lamp as a circle with a cross, a fuse as a box with a line through it, an open contact, a closed contact, and a relay coil as a box named K.",
      draw: [
        resistor(70, 70, 120, "", { part: "resistor" }),
        text(130, 130, "resistor", { part: "resistor" }),
        lamp(300, 70, { part: "lamp" }),
        text(340, 130, "lamp", { part: "lamp" }),
        fuse(510, 70, { part: "fuse" }),
        text(550, 130, "fuse", { part: "fuse" }),
        opens(90, 290, { part: "opens" }),
        text(130, 346, "open", { part: "opens" }),
        closes(300, 290, { part: "closes" }),
        text(340, 346, "closed", { part: "closes" }),
        relay(510, 290, "K", { part: "relay" }),
        text(550, 346, "relay coil", { part: "relay" }),
      ],
    },
    joint: {
      label:
        "Left, two wires cross without a dot: they are not joined. Right, a wire ends on another one, with a dot: they are joined.",
      draw: [
        line(60, 180, 280, 180, { part: "over" }),
        line(170, 70, 170, 290, { part: "over" }),
        text(170, 340, "not joined", { part: "over" }),
        line(400, 180, 620, 180, { part: "joined" }),
        line(510, 180, 510, 290, { part: "joined" }),
        dot(510, 180, { part: "joined", tone: "action" }),
        text(510, 340, "joined", { part: "joined" }),
      ],
    },
    circuit: {
      label:
        "Two rails. On the first rung stand the closed stop button, the open start button and the coil K. A contact of K lies in parallel to the start button. On the second rung, another contact of K switches the motor M.",
      draw: [
        line(40, 40, 40, 390, { part: "rails" }),
        line(640, 40, 640, 390, { part: "rails" }),
        text(64, 44, "L", { part: "rails", at: "start" }),
        text(616, 44, "N", { part: "rails", at: "end" }),
        line(40, 150, 90, 150, { part: "wires" }),
        closes(90, 150, { button: true, part: "stop" }),
        text(130, 66, "stop", { part: "stop" }),
        line(170, 150, 290, 150, { part: "wires" }),
        opens(290, 150, { button: true, part: "start" }),
        text(330, 66, "start", { part: "start" }),
        line(370, 150, 500, 150, { part: "wires" }),
        relay(500, 150, "K", { part: "coil" }),
        line(580, 150, 640, 150, { part: "wires" }),
        path("M240 150V240H290M370 240H420V150", { part: "hold" }),
        opens(290, 240, { part: "hold" }),
        text(270, 208, "K", { part: "hold" }),
        dot(240, 150, { part: "hold dots" }),
        dot(420, 150, { part: "hold dots" }),
        dot(40, 150, { part: "rails dots" }),
        dot(640, 150, { part: "rails dots" }),
        dot(40, 340, { part: "rails dots" }),
        dot(640, 340, { part: "rails dots" }),
        line(40, 340, 290, 340, { part: "wires" }),
        opens(290, 340, { part: "power" }),
        text(270, 308, "K", { part: "power" }),
        line(370, 340, 510, 340, { part: "wires" }),
        circle(540, 340, 30, "M", { part: "motor" }),
        line(570, 340, 640, 340, { part: "wires" }),
        path("M40 150H514M566 150H640", {
          part: "first",
          tone: "action",
          moves: true,
          only: true,
        }),
        path("M40 150H240V240H420V150H514M566 150H640", {
          part: "second",
          tone: "action",
          moves: true,
          only: true,
        }),
        path("M40 340H510M570 340H640", {
          part: "runs",
          tone: "action",
          moves: true,
          only: true,
        }),
      ],
    },
    steps: {
      steps: [
        "Switch on grid `F7`, snap `F9`, ortho `F8`",
        "Draw each symbol once, on the grid",
        "Make it a block with `B`",
        "Put the blocks in place with `I`",
        "Connect them with straight lines",
        "Add the dots and the names",
      ],
    },
    board: {
      points: [
        "Every symbol once, as a block",
        "A dot joins wires, a crossing doesn't",
        "Draw all contacts at rest",
        "Start is open, stop is closed",
        "The contact beside start holds the coil",
      ],
    },
  },
  scenes: [
    {
      id: "symbols",
      title: "A circuit is made of symbols",
      lines: [
        {
          say: "A circuit drawing doesn't show how a part looks. It shows what it does, with a symbol that everybody knows.",
          cue: "symbols:resistor,lamp,fuse",
        },
        {
          say: "Contacts are drawn at rest, as if nobody touched them. This one is open, and it closes when you press it.",
          cue: "symbols:opens",
        },
        {
          say: "This one is closed at rest. Its arm lies on the small stop, and it opens when you press it.",
          cue: "symbols:closes",
        },
        {
          say: "The box is the coil of a relay. When current flows in it, it moves all contacts that carry its name.",
          cue: "symbols:relay",
        },
      ],
    },
    {
      id: "joint",
      title: "One dot changes everything",
      lines: [
        {
          say: "When two wires only cross, they are not connected.",
          cue: "joint:over",
        },
        {
          say: "A dot says that they are joined. Forget it, and somebody builds another circuit than yours.",
          cue: "joint:joined",
        },
      ],
      stop: {
        question:
          "Two lines cross in your circuit, without a dot. What does it mean?",
        choices: [
          "They are joined",
          "They pass each other without contact",
          "One of them is dead",
          "The drawing isn't finished",
        ],
        answer: 1,
        because:
          "Only the dot joins them. That is why you put it at every branch.",
      },
    },
    {
      id: "circuit",
      title: "Start and stop a motor",
      lines: [
        {
          say: "Here is a circuit from almost every machine. A small current through the coil K switches the big one for the motor.",
          cue: "circuit:coil,motor,power",
        },
        {
          say: "Stop is closed at rest. Press start, and the coil gets its current.",
          cue: "circuit:stop,start,coil,first",
        },
        {
          say: "Now K closes both of its contacts. One of them switches on the motor.",
          cue: "circuit:coil,power,motor,runs",
        },
        {
          say: "The other lies beside the start button. Let the button go, and the coil still holds itself.",
          cue: "circuit:hold,coil,second",
        },
        {
          say: "Press stop, and the current is cut. K falls back, and the motor stays off, even when you release stop.",
          cue: "circuit:stop,hold,power",
        },
      ],
      stop: {
        question:
          "The motor runs only as long as you keep your finger on start. What is wrong?",
        choices: [
          "The stop button is closed at rest",
          "The contact beside the start button is missing",
          "The motor has no fuse",
          "The coil has too much current",
        ],
        answer: 1,
        because:
          "Without that contact, the coil loses its current as soon as the button opens.",
      },
    },
    {
      id: "steps",
      title: "Draw it in AutoCAD",
      lines: [
        {
          say: "Switch on grid, snap and ortho. Then every wire is straight, and every end meets the next.",
          cue: "steps:1",
        },
        {
          say: "Draw a symbol only once, and make it a block. Its base point should be the end where the wire comes in.",
          cue: "steps:3",
        },
        {
          say: "Then you insert it as often as you need. Change the block, and all its copies change with it.",
          cue: "steps:4",
        },
        {
          say: "At the end come the dots and the names. Two contacts with one name belong to one coil.",
          cue: "steps:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name your symbols, and say what a block is good for.",
          cue: "board:1",
        },
        {
          say: "Explain the dots, and that all contacts are drawn at rest.",
          cue: "board:3",
        },
        {
          say: "Then follow the current with your finger: start, coil, holding contact, stop.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [parts, size, gap] = rand.of([
      [4, 10, 15],
      [5, 12, 10],
      [3, 20, 15],
    ] as const);
    const whole = parts * size + (parts + 1) * gap;
    const [step, count] = rand.of([
      [2.5, 6],
      [5, 7],
      [2.5, 9],
    ] as const);
    const [volts, ohms] = rand.of([
      [24, 480],
      [24, 300],
      [12, 160],
    ] as const);
    return [
      number(
        `${parts} symbols of ${size} mm stand in a row between two rails. Every gap is ${gap} mm, also at the rails. How far apart are the rails?`,
        whole,
        "mm",
        `${parts} symbols and ${parts + 1} gaps: $${parts} \\times ${size} + ${parts + 1} \\times ${gap} = ${whole}$ mm.`,
        0.5,
      ),
      number(
        `The snap is set to ${step} mm. How long is a wire of ${count} steps?`,
        step * count,
        "mm",
        `$${count} \\times ${step} = ${step * count}$ mm. With snap on, every wire is a whole number of steps.`,
        0.5,
      ),
      number(
        `The coil of a relay has ${ohms} Ω, and it lies at ${volts} V DC. How big is its current in mA?`,
        (volts / ohms) * 1000,
        "mA",
        `$I = V/R = ${volts}/${ohms}$ A $= ${(volts / ohms) * 1000}$ mA. The motor may take many amperes, but the buttons only carry this.`,
      ),
      sort(
        rand,
        "How are these contacts drawn, when the machine is at rest?",
        {
          Open: [
            "The start button",
            "The contact that holds the coil",
            "The contact of the motor",
          ],
          Closed: ["The stop button", "The contact of the overload relay"],
        },
        "Whatever has to cut the current is closed at rest. Then a broken wire also stops the machine.",
      ),
      choice(
        rand,
        "You used the same lamp symbol 30 times, and now it should look different. How do you change all of them at once?",
        [
          "Change the block, and every copy follows",
          "Explode all of them, and draw them again",
          "Offset the first lamp",
          "Change the colour of the layer",
        ],
        "All copies point to one block. An exploded copy is only loose lines, and doesn't follow any more.",
      ),
      order(
        rand,
        "What happens after you press start? Put it in order.",
        [
          "Current flows through stop and start into the coil",
          "The coil pulls all contacts named K",
          "The holding contact bridges the start button",
          "You let the button go, and the motor keeps running",
          "You press stop, and the coil loses its current",
        ],
        "The coil has to pull first. Only then does its contact take over from the button.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between a circuit diagram and a wiring diagram?",
      say: "A circuit diagram shows how it works, with symbols in a clear order. A wiring diagram shows where the parts are and which wire goes where.",
    },
    {
      ask: "What is a block in AutoCAD?",
      say: "A group of objects with a name and a base point. You insert it as one piece, as often as you like.",
    },
    {
      ask: "Why do you use blocks for symbols?",
      say: "It saves time, all copies look the same, and when I change the block, all copies change.",
    },
    {
      ask: "How do you show that two wires are joined?",
      say: "With a dot at the branch. Lines that only cross have no contact.",
    },
    {
      ask: "In which state do you draw a contact?",
      say: "At rest, without current and with nobody pressing. So start is open and stop is closed.",
    },
    {
      ask: "Why is the stop button closed at rest?",
      say: "It cuts the current when it is pressed. And if its wire breaks, the machine stops too, which is safe.",
    },
    {
      ask: "What does the contact beside the start button do?",
      say: "It holds the coil after I let the button go. It is called a holding or seal-in contact.",
    },
    {
      ask: "What happens after a power cut?",
      say: "The coil falls off, and its contact opens. When the power is back, the motor stays off until somebody presses start.",
    },
    {
      ask: "Which settings help you with straight wires?",
      say: "Ortho for lines along x and y, and grid with snap, so that all ends meet exactly.",
    },
    {
      ask: "Is there a special version for electrical drawings?",
      say: "Yes, AutoCAD Electrical. It has libraries of symbols, numbers the wires, and makes lists of the parts.",
    },
  ],
};
export default lesson;
