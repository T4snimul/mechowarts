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
import { around, size, stepper, tidy, turn, wireEnd } from "./parts-mte1101-c";

/** A solenoid cut open. The coil is above and below the iron plunger. */
const solenoid: Draw = [
  path("M150 90H450V170H420V120H180V300H420V250H450V330H150z", {
    part: "frame",
  }),
  path("M180 186H236V234H180", { part: "frame" }),
  [0, 1, 2, 3, 4].map((i) => [
    wireEnd(212 + i * 44, 148, true, { part: "coil", tone: "action" }, 15),
    wireEnd(212 + i * 44, 272, false, { part: "coil", tone: "action" }, 15),
  ]),
  path("M300 186H560V234H300z", { part: "plunger" }),
  text(430, 210, "plunger", { part: "plunger", small: true }),
  path("M560 178h16v64h-16", { part: "plunger" }),
  // The spring pushes the plunger out, away from the frame.
  path("M454 246L468 262L482 246L496 262L510 246L524 262L538 246L556 246", {
    part: "spring",
  }),
  text(520, 296, "spring", { part: "spring" }),
  size(238, 210, 298, 210, { part: "gap" }),
  text(92, 210, "gap g", { part: "gap" }),
  line(134, 210, 232, 210, { part: "gap", dashed: true }),
  arrow(676, 210, 590, 210, { part: "force", tone: "action" }),
  text(634, 170, "F", { part: "force", tone: "action" }),
  text(300, 52, "coil", { part: "coil", tone: "action" }),
  text(520, 110, "iron", { part: "frame" }),
];

/** Eight poles outside and six teeth inside: a variable reluctance stepper. */
const reluctance = (degrees: number): Draw => {
  const [cx, cy] = [340, 200];
  const tooth = (r1: number, r2: number, half: number, at: number) =>
    [
      around(cx, cy, r1, at - half * (40 / r1) * 2.2),
      around(cx, cy, r2, at - half * (40 / r2) * 2.2),
      around(cx, cy, r2, at + half * (40 / r2) * 2.2),
      around(cx, cy, r1, at + half * (40 / r1) * 2.2),
    ]
      .map((p) => p.map((v) => v.toFixed(1)).join(" "))
      .join("L");
  const ring = (
    count: number,
    r1: number,
    r2: number,
    half: number,
    start: number,
  ) =>
    "M" +
    Array.from({ length: count }, (_, i) =>
      tooth(r1, r2, half, start + (i * 360) / count),
    ).join("L") +
    "z";
  return [
    circle(cx, cy, 205, "", { part: "stator" }),
    path(ring(8, 176, 118, 11, 0), { part: "stator" }),
    path(ring(6, 62, 110, 11, degrees), { part: "rotor" }),
    dot(cx, cy, { part: "rotor" }),
    ["A", "B", "C", "D", "A", "B", "C", "D"].map((name, i) =>
      text(...around(cx, cy, 148, i * 45), name, {
        part: `stator ${name}`,
        tone: name === "B" ? "action" : "ink",
      }),
    ),
  ];
};

const lesson: Lesson = {
  id: "solenoids-steppers",
  course: "MTE 1101",
  title: "Solenoids and stepper motors",
  topics: ["Solenoids", "Stepper motor"],
  asked:
    "The final of 2021 gave 4 marks for the motor of a printer and its working principle. No paper in the bank asks about solenoids, so they are short here.",
  recap: "write",
  stages: {
    solenoid: {
      label:
        "A solenoid cut open. An iron frame, a coil whose wires go into the paper above and come out below, and an iron plunger in the middle. Between plunger and frame is a gap g. The current pulls the plunger in, and a spring pushes it back out.",
      draw: solenoid,
    },
    one: {
      label:
        "A stepper motor cut open. Coil A is on: its upper pole is a south pole, and the north pole of the rotor points up.",
      draw: stepper(340, 200, 0, [1, 0]),
    },
    two: {
      label:
        "Now coil B is on. The right pole is a south pole, and the rotor has turned by 90 degrees to the right.",
      draw: stepper(340, 200, 90, [0, 1]),
    },
    half: {
      label:
        "Both coils are on. The upper and the right pole are south poles, and the rotor points between them, at 45 degrees.",
      draw: stepper(340, 200, 45, [1, 1]),
    },
    teeth: {
      label:
        "A stepper with eight poles and six teeth. Two teeth stand at the poles A. The next teeth are 15 degrees away from the poles B, so when B is on, the rotor turns by 15 degrees.",
      draw: reluctance(0),
    },
    after: {
      label:
        "The same motor with coil B on. The rotor has turned by 15 degrees to the left, and two teeth stand at the poles B.",
      draw: [
        reluctance(-15),
        turn(340, 200, 82, 26, -40, { part: "move", tone: "action" }),
      ],
    },
    signals: {
      label:
        "Pulses go into a driver, which switches the coils, and the motor turns by one step for each pulse.",
      draw: [
        path("M10 190H36V130H62V190H88V130H114V190H140", {
          part: "pulses",
          tone: "action",
        }),
        text(76, 90, "pulses", { part: "pulses", tone: "action" }),
        arrow(146, 160, 186, 160, { part: "pulses" }),
        box(190, 110, 140, 100, "driver", { part: "driver" }),
        path("M333 130H416M333 152H416M333 174H416M333 196H416", {
          part: "driver",
        }),
        box(420, 100, 130, 120, "M", { part: "motor" }),
        path("M550 152H612V168H550", { part: "motor" }),
        turn(585, 160, 62, 40, 140, { part: "motor", tone: "action" }),
        text(260, 290, "one pulse, one step", { part: "pulses motor" }),
      ],
    },
    printer: {
      label:
        "A printer from above. A stepper motor moves the print head from side to side with a belt. A second one turns the roller that feeds the paper.",
      draw: [
        circle(80, 90, 40, "M", { part: "head" }),
        circle(600, 90, 40, "", { part: "head" }),
        path("M80 50H600M80 130H600", { part: "head" }),
        box(270, 132, 90, 56, "head", { part: "head", tone: "action" }),
        size(210, 212, 420, 212, { part: "head", tone: "action" }),
        path("M160 250H520V400H160z", { part: "paper" }),
        text(400, 350, "paper", { part: "paper" }),
        path("M130 280H550V304H130z", { part: "paper" }),
        box(572, 258, 76, 68, "M", { part: "paper" }),
        line(550, 292, 572, 292, { part: "paper" }),
        arrow(240, 330, 240, 388, { part: "paper", tone: "action" }),
      ],
    },
    compare: {
      head: ["", "Stepper", "Servo"],
      rows: [
        ["Sensor", "needs none", "needs one"],
        ["Command", "number of pulses", "a position"],
        ["Best at", "low speed", "high speed, heavy load"],
        ["Overload", "loses steps, unseen", "corrects itself"],
      ],
    },
    write: {
      steps: [
        "Solenoid: a coil pulls an iron plunger, a spring brings it back",
        "Stepper: one pulse, one fixed step",
        "Principle: coils switch in turn, the rotor follows",
        "Steps in a turn $= 360°/\\beta$. Angle $= n\\beta$",
        "$N = 60f\\beta/360$ in rev/min",
      ],
    },
  },
  scenes: [
    {
      id: "solenoid",
      title: "A magnet that pulls",
      lines: [
        {
          say: "Press the button of a door lock and you hear a click. That is a solenoid: a coil with an iron plunger in it.",
          text: "Press the button of a door lock and you hear a click. That is a **solenoid**: a coil with an iron plunger in it.",
          cue: "solenoid:coil,plunger",
        },
        {
          say: "Current makes the coil a magnet. It pulls the plunger in, to close the gap in the iron.",
          cue: "solenoid:coil,force,gap,frame",
        },
        {
          say: "Without current a spring pushes it out again. So a solenoid has only two positions, in and out.",
          cue: "solenoid:spring,plunger",
        },
        {
          say: "The force grows with the square of the current, and very fast when the gap gets small. So the stroke is short.",
          cue: "solenoid:gap,force",
          formula: "F \\approx \\dfrac{\\mu_0N^2I^2A}{2g^2}",
        },
      ],
      stop: {
        question:
          "The gap of a solenoid gets half as big, with the same current. What happens to its force?",
        choices: [
          "It gets half as big",
          "It doubles",
          "It becomes four times as big",
          "It stays the same",
        ],
        answer: 2,
        because:
          "The gap stands squared below the line: $1/(1/2)^2 = 4$. That is why a plunger snaps in at the end.",
      },
    },
    {
      id: "step",
      title: "A motor that counts",
      lines: [
        {
          say: "A printer must move its head by an exact distance. An ordinary motor just runs. A stepper motor moves in fixed steps.",
          text: "A printer must move its head by an exact distance. An ordinary motor just runs. A **stepper motor** moves in fixed steps.",
          cue: "printer:head",
        },
        {
          say: "Look inside. The rotor is a magnet. Coil A is on, and its south pole holds the north pole of the rotor.",
          cue: "one:A,rotor",
        },
        {
          say: "Switch A off and B on. Now the pull comes from the right, and the rotor turns by one step.",
          cue: "two:B,rotor",
        },
        {
          say: "Switch the coils in turn and it goes round. Reverse the order, and it turns back.",
          cue: "two",
        },
        {
          say: "With both coils on, it stops halfway between two poles. This is half stepping: smaller steps, a smoother run.",
          text: "With both coils on, it stops halfway between two poles. This is **half stepping**: smaller steps, a smoother run.",
          cue: "half",
        },
      ],
      stop: {
        question:
          "Coil A holds the rotor. You want it to stay there, exactly in place. What do you do?",
        choices: [
          "Keep coil A on",
          "Switch all coils off",
          "Switch B on as well",
          "Send pulses very fast",
        ],
        answer: 0,
        because:
          "A coil with current holds the rotor. This is the holding torque. The price is that a stepper gets warm even when it stands still.",
      },
    },
    {
      id: "small",
      title: "Small steps, exact numbers",
      lines: [
        {
          say: "Ninety degrees is far too much for a printer. So real motors have teeth. Here two teeth stand at the poles A.",
          cue: "teeth:A,rotor",
        },
        {
          say: "Now B gets the current. The nearest teeth are only fifteen degrees away, so that is the step: four phases, six teeth.",
          cue: "after:B,rotor,move",
          formula:
            "\\beta = \\dfrac{360°}{\\text{phases} \\times \\text{teeth}} = 15°",
        },
        {
          say: "Most motors in printers have a step of one point eight degrees. That is two hundred steps in a turn.",
          text: "Most motors in printers have a step of 1.8°. That is 200 steps in a turn.",
          cue: "signals:motor,pulses",
          formula: "\\dfrac{360°}{1.8°} = 200",
        },
        {
          say: "Count the pulses, and you know the angle, without any sensor. Send them faster, and the motor turns faster.",
          cue: "signals",
          formula: "\\theta = n\\beta,\\qquad N = \\dfrac{60f\\beta}{360°}",
        },
        {
          say: "But if the load is too heavy, it loses steps and nobody notices. For that, a servo motor with a sensor is better.",
          cue: "compare",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a solenoid, draw the coil, the plunger, the spring and the gap. Say what pulls, and what brings it back.",
          cue: "write:1",
        },
        {
          say: "For a printer, name the stepper motor, and say why: each pulse is one exact step, without a sensor.",
          cue: "write:2",
        },
        {
          say: "Then draw it twice, with coil A on and with coil B on. These two pictures are the working principle.",
          cue: "one",
        },
        {
          say: "Close with the numbers: steps in a turn, the angle, and the speed.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const beta = rand.of([1.8, 0.9, 7.5, 15]);
    const pulses = rand.of([20, 40, 60]);
    const f = rand.of([200, 400, 500, 800]);
    const [phases, teeth] = rand.of([
      [4, 6],
      [3, 4],
      [4, 18],
      [3, 8],
    ]);
    const belt = rand.of([40, 60]);
    const way = rand.of([12, 18, 30]);
    const rise = rand.of([2, 3]);
    return [
      number(
        `A stepper motor with a step of ${beta}° gets ${pulses} pulses. By how many degrees does it turn?`,
        beta * pulses,
        "°",
        `One pulse is one step: $${pulses} \\times ${beta}° = ${tidy(beta * pulses)}°$.`,
      ),
      number(
        `A stepper motor with 200 steps in a turn gets ${f} pulses in a second. What is its speed?`,
        (60 * f) / 200,
        "rev/min",
        `$${f}/200 = ${tidy(f / 200)}$ rev/s, and times 60 is ${tidy((60 * f) / 200)} rev/min.`,
      ),
      number(
        `A stepper motor has ${phases} phases and ${teeth} teeth on its rotor. How big is one full step?`,
        360 / (phases * teeth),
        "°",
        `$\\beta = \\dfrac{360°}{${phases} \\times ${teeth}} = ${tidy(360 / (phases * teeth))}°$.`,
      ),
      number(
        `The motor of a print head has 200 steps in a turn. One turn moves the belt by ${belt} mm. How many pulses move the head by ${way} mm?`,
        (way / belt) * 200,
        "",
        `One step is $${belt}/200 = ${belt / 200}$ mm. So it needs $${way}/${belt / 200} = ${tidy((way / belt) * 200)}$ pulses.`,
      ),
      choice(
        rand,
        `The current in a solenoid becomes ${rise} times as big, and the gap stays the same. What does the force do, as long as the iron is not saturated?`,
        [
          `It becomes ${rise * rise} times as big`,
          `It becomes ${rise} times as big`,
          `It becomes ${rise * rise * rise} times as big`,
          "It stays the same",
        ],
        `The force goes with $I^2$: $${rise}^2 = ${rise * rise}$.`,
      ),
      sort(
        rand,
        "Which actuator fits: a solenoid or a stepper motor?",
        {
          Solenoid: [
            "Bolt of a door lock: in or out",
            "Valve that opens or closes water",
          ],
          "Stepper motor": [
            "Head of a 3D printer",
            "Needle of a car clock",
            "Paper feed, line by line",
          ],
        },
        "A solenoid has two positions. A stepper can stop at hundreds of places in a turn.",
      ),
      order(
        rand,
        "Coil A of the motor with a magnet as rotor is on. Put in order what makes one full step.",
        [
          "The driver gets one pulse",
          "It switches coil A off and coil B on",
          "A new pole pulls on the rotor",
          "The rotor turns and stops at coil B",
        ],
        "The rotor moves only when the field has moved. Then it waits there for the next pulse.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [f, belt] = rand.of([
        [300, 40],
        [500, 32],
        [400, 60],
      ]);
      return {
        ask: `(a) Which motor moves the head of an inkjet printer, and why? (b) Explain its working principle with two sketches. (c) The motor has a step of 1.8° and gets ${f} pulses per second. One turn moves the belt by ${belt} mm. Find its speed in rev/min, and the speed of the head.`,
        guide: [
          [
            1,
            "A stepper motor. Every pulse turns it by a fixed step, so the place of the head is known without a sensor.",
          ],
          [
            2,
            "Two sketches of stator and rotor: with coil A on, the rotor stands at A. With coil B on, it has turned by one step and stands at B.",
          ],
          [
            1,
            "When the coils are switched in turn, the rotor follows the field. The order gives the direction, and the pulse rate gives the speed.",
          ],
          [
            1,
            `200 steps in a turn, so $${f}/200 = ${f / 200}$ rev/s $= ${tidy((f / 200) * 60)}$ rev/min.`,
          ],
          [
            1,
            `$v = ${f / 200} \\times ${belt} = ${tidy((f / 200) * belt)}$ mm/s.`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: ["41397e65-7d29-4956-afd6-a105f49f3c0c"] },
};
export default lesson;
