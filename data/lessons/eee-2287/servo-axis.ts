import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { arc, around, tidy } from "./parts";

/** A piece of a screw from the side, with its threads. */
const screw = (from: number, to: number, y: number) => {
  let d = `M${from} ${y - 13}H${to}M${from} ${y + 13}H${to}`;
  for (let x = from + 6; x + 12 <= to; x += 18) d += `M${x} ${y + 13}l10 -26`;
  return path(d, { part: "screw" });
};

const axis: Draw = [
  box(40, 175, 50, 90, [], { part: "encoder" }),
  text(66, 140, "encoder", { part: "encoder" }),
  box(90, 165, 130, 110, "motor", { part: "motor", tone: "action" }),
  path("M220 208H250V232H220", { part: "motor" }),
  path("M250 175H272V265H250zM610 175H632V265H610z", { part: "screw" }),
  screw(272, 400, 220),
  screw(510, 610, 220),
  text(336, 300, "screw", { part: "screw" }),
  box(400, 175, 110, 90, "nut", { part: "nut screw" }),
  box(360, 105, 190, 70, "table", { part: "table" }),
  arrow(370, 66, 540, 66, { part: "table", tone: "action" }),
  box(90, 330, 130, 64, "drive", { part: "drive" }),
  arrow(155, 330, 155, 280, { part: "drive" }),
  path("M65 265V362H86M74 354L86 362L74 370", { part: "encoder drive" }),
];

/** Each signal goes up a step later than the one above it. */
const signals: [name: string, part: string][] = [
  ["control", "control"],
  ["no fault", "check"],
  ["main", "main"],
  ["servo on", "servo"],
  ["brake free", "brake"],
];
const sequence: Draw = [
  signals.map(([name, part], i) => {
    const base = 56 + i * 62;
    const rise = 226 + i * 64;
    return [
      text(10, base - 17, name, { part, at: "start" }),
      path(`M186 ${base}H${rise}V${base - 36}H664`, {
        part,
        tone: "action",
      }),
    ];
  }),
  text(10, 349, "move", { part: "move", at: "start" }),
  path("M186 366H548L572 330H620L644 366H664", {
    part: "move",
    tone: "action",
  }),
  arrow(186, 402, 664, 402),
  text(10, 398, "time", { at: "start" }),
];

const guards: Draw = [
  line(20, 290, 660, 290),
  box(60, 200, 150, 90, "table", { part: "table" }),
  arrow(222, 245, 320, 245, { part: "table", tone: "action" }),
  line(350, 100, 350, 290, { part: "soft", dashed: true }),
  text(350, 70, "soft limit", { part: "soft" }),
  path("M440 330h70v40h-70zM456 330L490 262", {
    part: "switch",
    tone: "action",
  }),
  circle(494, 254, 9, [], { part: "switch", tone: "action" }),
  text(426, 352, "limit switch", { part: "switch", tone: "action", at: "end" }),
  path("M600 210H644V290H600zM600 226h-16v48h16", { part: "stop" }),
  text(596, 172, "hard stop", { part: "stop" }),
  arrow(470, 150, 296, 150, { part: "back", tone: "action", only: true }),
  text(198, 150, "slowly back", { part: "back", tone: "action", only: true }),
];

const lesson: Lesson = {
  id: "servo-axis",
  course: "EEE 2287",
  title: "Servo axis: actuators, power up and over travel",
  topics: ["Axis of motion", "System power up", "Over travel", "Actuators"],
  asked:
    "No paper in our bank asked for these four topics so far. They are in the syllabus, so know the power up steps, the three guards at the end, and a comparison of actuators, for 3 or 4 marks.",
  recap: "write",
  stages: {
    axis: {
      label:
        "A linear axis. A motor with an encoder turns a screw. The screw moves a nut, and the nut carries the table. A drive feeds the motor and reads the encoder.",
      draw: axis,
    },
    kinds: {
      label:
        "A linear axis: a table that slides along a rail. A rotary axis: an arm that turns about a joint.",
      draw: [
        line(20, 270, 310, 270, { part: "linear" }),
        box(90, 190, 150, 80, "table", { part: "linear" }),
        arrow(170, 150, 60, 150, { part: "linear", tone: "action" }),
        arrow(160, 150, 270, 150, { part: "linear", tone: "action" }),
        text(165, 330, "linear", { part: "linear" }),
        circle(430, 270, 34, [], { part: "rotary" }),
        dot(430, 270, { part: "rotary" }),
        path(
          `M${around(430, 270, 34, 65).join(" ")}L${around(430, 270, 190, 42).join(" ")}` +
            `M${around(430, 270, 34, 5).join(" ")}L${around(430, 270, 190, 30).join(" ")}`,
          { part: "rotary" },
        ),
        circle(...around(430, 270, 206, 36), 24, [], { part: "rotary" }),
        arc(430, 270, 130, 60, 125, {
          part: "rotary",
          tone: "action",
          tip: true,
        }),
        text(500, 330, "rotary", { part: "rotary" }),
      ],
    },
    sequence: {
      label:
        "Six signals over time. First the control power, then no fault, main power, servo on, brake free, and last the motion. Each one starts after the one above it.",
      draw: sequence,
    },
    guards: {
      label:
        "A table moves to the right end of its rail. First comes the soft limit, then the limit switch, and last the hard stop.",
      draw: guards,
    },
    cylinder: {
      label:
        "A cylinder from the side. Oil or air flows in on the left and pushes on the piston. The rod comes out on the right with the force F.",
      draw: [
        path("M60 110H420V182M420 218V290H60V110", { part: "body" }),
        box(230, 112, 30, 176, [], { part: "piston" }),
        text(246, 74, "piston", { part: "piston" }),
        box(260, 182, 290, 36, [], { part: "piston" }),
        arrow(556, 200, 650, 200, { part: "force", tone: "action" }),
        text(600, 164, "F", { part: "force", tone: "action" }),
        [146, 200, 254].map((y) =>
          arrow(150, y, 222, y, { part: "fluid", tone: "action" }),
        ),
        text(106, 200, "p", { part: "fluid", tone: "action" }),
        path("M88 290V330M118 290V330", { part: "body" }),
        arrow(103, 380, 103, 320, { part: "fluid", tone: "action" }),
        text(130, 368, "oil or air", {
          part: "fluid",
          tone: "action",
          at: "start",
        }),
      ],
    },
    actuators: {
      head: ["Actuator", "Good", "Bad"],
      rows: [
        ["Electric", "Exact and clean", "Less force for its size"],
        ["Hydraulic", "Huge force", "Pump, oil can leak"],
        ["Pneumatic", "Cheap and fast", "Hard to stop midway"],
      ],
    },
    write: {
      steps: [
        "Axis: drive, motor, encoder, screw, table",
        "Travel = turns $\\times$ lead",
        "Control, check, main, servo on, brake",
        "Soft limit, limit switch, hard stop",
        "Back: reason, reset, slowly away",
        "Electric, hydraulic, pneumatic",
      ],
    },
  },
  scenes: [
    {
      id: "axis",
      title: "What an axis is",
      lines: [
        {
          say: "An axis is one direction in which a machine moves under control. A linear axis slides along a line. A rotary axis turns, like the joint of a robot.",
          cue: "kinds:linear,rotary",
        },
        {
          say: "Each axis has its own drive, motor, encoder and mechanism. A milling machine with three axes has three such sets.",
          cue: "axis",
        },
        {
          say: "The motor turns, but the table has to slide. So a screw moves the nut and the table, by one lead in each turn.",
          cue: "axis:screw,nut,table",
          formula: "x = \\text{turns} \\times \\text{lead}",
        },
        {
          say: "A plain lead screw rubs. In a ball screw, steel balls roll between screw and nut. It is exact, and loses little power.",
          cue: "axis:nut,screw",
        },
      ],
      stop: {
        question:
          "A ball screw has a lead of 5 mm. How many turns move the table by 120 mm?",
        say: "A ball screw has a lead of five millimetres. How many turns move the table by a hundred and twenty millimetres?",
        choices: ["600 turns", "24 turns", "125 turns", "12 turns"],
        answer: 1,
        because:
          "$120/5 = 24$ turns, because each turn moves the table by 5 mm.",
      },
    },
    {
      id: "start",
      title: "Power up in order",
      lines: [
        {
          say: "Never switch on everything at once. First comes the control power. The electronics wake up, but the motor has no power.",
          cue: "sequence:control",
        },
        {
          say: "The drive checks itself: the encoder, the temperature, the emergency stop. It only goes on without a fault.",
          cue: "sequence:check",
        },
        {
          say: "Then the main power comes on. With servo on, the motor gets current, and holds the axis in its place.",
          cue: "sequence:main,servo",
        },
        {
          say: "Only now the brake opens. If it opened first, a vertical axis would fall.",
          cue: "sequence:brake,servo",
        },
        {
          say: "Last, the axis may move: first home, then to its work.",
          cue: "sequence:move",
        },
      ],
      stop: {
        question:
          "You switch a vertical axis off. It stands still. What has to come next?",
        choices: [
          "The main power goes off",
          "The servo goes off",
          "The brake closes",
          "The control power goes off",
        ],
        answer: 2,
        because:
          "The motor still holds the weight. So the brake has to take over first. Then servo off, main power off, and the control power last.",
      },
    },
    {
      id: "ends",
      title: "Over travel",
      lines: [
        {
          say: "Over travel means that an axis runs past the end of its allowed way. Three guards wait there, one behind the other.",
          cue: "guards",
        },
        {
          say: "First the soft limit, a number in the controller. It refuses a command that goes too far. It needs homing first.",
          cue: "guards:soft,table",
        },
        {
          say: "Then the limit switch. The table touches it, and the drive stops the axis and blocks this direction.",
          cue: "guards:switch,table",
        },
        {
          say: "Last the hard stop, a block of steel or rubber. It saves the machine when all else fails.",
          cue: "guards:stop",
        },
        {
          say: "To come back, find the reason and reset the fault. Then move slowly the other way. That direction is still free.",
          cue: "guards:back,switch",
        },
      ],
    },
    {
      id: "actuators",
      title: "What makes the motion",
      lines: [
        {
          say: "An actuator turns energy into motion. In a servo axis it is an electric motor: exact, clean and easy to control.",
          cue: "actuators:1",
        },
        {
          say: "A hydraulic one pushes a piston with oil. High pressure gives a huge force, as in a press. But the oil can leak.",
          cue: "cylinder",
          formula: "F = pA",
        },
        {
          say: "A pneumatic one uses air. It is cheap and fast, as in a gripper. But air gives way like a spring, so it is hard to stop midway.",
          cue: "cylinder:fluid,piston",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the axis from the drive to the table, and give the travel in each turn.",
          cue: "write:2",
        },
        {
          say: "For the power up, draw the signals below each other, each a step later.",
          cue: "write:3",
        },
        {
          say: "For over travel, name the three guards in order, and the way back.",
          cue: "write:5",
        },
        {
          say: "Compare the actuators in a small table.",
          cue: "actuators",
        },
      ],
    },
  ],
  practice: (rand) => {
    const lead = rand.of([5, 10, 20]);
    const speed = rand.of([100, 150, 200, 250]);
    const angle = rand.of([45, 90, 180, 270]);
    const ratio = rand.of([20, 40, 100]);
    const bar = rand.of([80, 100, 160]);
    const area = rand.of([20, 30, 50]);
    return [
      number(
        `A table has to move at ${speed} mm/s. Its ball screw has a lead of ${lead} mm. How fast must the motor turn, in rpm?`,
        (speed / lead) * 60,
        "rpm",
        `$${speed}/${lead} = ${tidy(speed / lead)}$ turns in a second, and times 60 it is ${tidy((speed / lead) * 60)} rpm.`,
      ),
      number(
        `The joint of a robot turns by ${angle}°. A gear between motor and joint has the ratio ${ratio} to 1. How many turns does the motor make?`,
        (angle / 360) * ratio,
        "turns",
        `The joint makes $${angle}/360 = ${tidy(angle / 360, 3)}$ of a turn, and the motor ${ratio} times as much: ${tidy((angle / 360) * ratio, 2)} turns.`,
      ),
      order(
        rand,
        "Switch on a vertical servo axis. Put the steps in order.",
        [
          "Control power on",
          "The drive checks itself and finds no fault",
          "Main power on",
          "Servo on, the motor holds the axis",
          "The brake opens",
          "The axis moves home",
        ],
        "First the brain, then the muscle, and the brake only when the motor carries the weight.",
      ),
      sort(
        rand,
        "Which guard against over travel is it?",
        {
          "Soft limit": ["A number in the controller", "It needs homing first"],
          "Limit switch": ["The table presses it, and the drive stops"],
          "Hard stop": ["A rubber block at the very end"],
        },
        "The soft limit acts before the motion, the switch during it, and the hard stop when nothing else has worked.",
      ),
      choice(
        rand,
        "The contact of a limit switch is closed as long as all is well, and it opens at the end of the way. Why not the other way round?",
        [
          "If a wire breaks, the axis stops too",
          "A closed contact needs no current, so it saves power",
          "The drive can then move faster to the end",
          "An open contact would block both directions",
        ],
        "With a contact that closes at the end, a broken wire would look like a free way. The axis would hit the hard stop, and nobody would know why.",
      ),
      number(
        `A hydraulic piston has an area of ${area} cm². The oil has a pressure of ${bar} bar, and 1 bar is $10^5$ Pa. How big is the force, in kN?`,
        (bar * area) / 100,
        "kN",
        `$F = pA = ${bar} \\times 10^5 \\times ${area} \\times 10^{-4} = ${bar * area * 10}$ N $= ${tidy((bar * area) / 100, 2)}$ kN. Air at 6 bar would give only ${tidy((6 * area) / 100, 2)} kN.`,
      ),
      sort(
        rand,
        "Which actuator do you take?",
        {
          Electric: ["The table of an exact milling machine"],
          Hydraulic: ["The arm of an excavator", "A press for car bodies"],
          Pneumatic: ["A light gripper that only opens and closes"],
        },
        "Exact places: electric. Huge force: hydraulic. A cheap, fast motion from end to end: pneumatic.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Describe in order how a servo axis with a holding brake is switched on. Say why each step comes at its place.",
      guide: [
        [
          1,
          "Control power first: the electronics and the encoder work, and the motor has no power",
        ],
        [
          1,
          "The drive checks itself. Main power only comes on when there is no fault",
        ],
        [1, "Servo on: the motor gets current and holds the axis"],
        [
          1,
          "Then the brake opens, or a vertical axis would fall. After that the axis goes home, and then to its positions",
        ],
      ],
      figure: {
        label: "The signals of the power up, each a step later.",
        draw: sequence,
      },
    }),
    (rand) => {
      const lead = rand.of([5, 10, 20]);
      const way = rand.of([300, 400, 600]);
      const time = rand.of([2, 3, 4]);
      const turns = way / lead;
      return {
        ask: `A servo motor moves a table over a ball screw with a lead of ${lead} mm. The table has to go ${way} mm in ${time} s at a steady speed. How many turns does the motor make, and at which speed? Then explain over travel and the three guards against it.`,
        guide: [
          [1, `Turns: $${way}/${lead} = ${turns}$`],
          [
            1,
            `Speed: $${turns}/${time} \\times 60 = ${tidy((turns / time) * 60)}$ rpm`,
          ],
          [1, "Over travel: the axis runs past the end of its allowed way"],
          [
            1,
            "Soft limit in the controller, limit switch that makes the drive stop, and hard stop as the last block",
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
