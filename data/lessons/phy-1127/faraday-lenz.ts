import {
  arrow,
  graph,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  cross,
  galvanometer,
  headAt,
  magnet,
  tidy,
  traced,
} from "./parts-phy1127-b";

/**
 * A ring that faces a magnet on its left. We look at it a little from the
 * left, so the right half of the ellipse is the near one.
 */
const RING: [number, number, number, number] = [430, 170, 42, 120];
const ring = (look = {}): Draw => {
  const [x, y, a, b] = RING;
  return [
    traced(
      (t) => [x + a * Math.sin(t), y - b * Math.cos(t)],
      -Math.PI + 0.16,
      Math.PI - 0.16,
      look,
    ),
    path(`M${x - 8} ${y + b}V370H500M${x + 8} ${y + b}V330H534V336`, look),
  ];
};
/**
 * The current in the near half, up or down. Seen from the magnet, up in the
 * near half is anticlockwise. Its field then points at the magnet.
 */
const ringCurrent = (up: boolean, part: string): Draw => {
  const [x, y, a] = RING;
  return [
    arrow(x + a + 22, up ? y + 50 : y - 50, x + a + 22, up ? y - 50 : y + 50, {
      part,
      only: true,
      tone: "action",
    }),
    text(x + a + 40, y, "I", { part, only: true, tone: "action", at: "start" }),
  ];
};
/** Field lines that leave the north pole and open out through the ring. */
const poleLines: Draw = [-2, -1, 0, 1, 2].map((k) => {
  const f = (t: number): [number, number] => [
    250 + 330 * t,
    170 + k * (13 + 40 * t ** 1.4),
  ];
  const [x, y] = f(0.36);
  const [x2, y2] = f(0.37);
  return [
    traced(f, 0.02, 0.7, { part: "field", tone: "soft" }),
    headAt(x, y, (Math.atan2(y - y2, x2 - x) * 180) / Math.PI, {
      part: "field",
      tone: "soft",
    }),
  ];
});
const moving: Draw = [
  magnet(60, 135, 180, 70, "right", { part: "magnet" }),
  poleLines,
  ring({ part: "ring" }),
  ringCurrent(true, "in"),
  ringCurrent(false, "back"),
  arrow(90, 92, 210, 92, { part: "in", only: true }),
  text(150, 56, "comes", { part: "in", only: true }),
  arrow(210, 92, 90, 92, { part: "back", only: true }),
  text(150, 56, "leaves", { part: "back", only: true }),
  text(318, 40, "N", { part: "in", only: true, tone: "action" }),
  text(318, 40, "S", { part: "back", only: true, tone: "action" }),
  path("M336 48L386 76", { part: "in back", only: true, tone: "action" }),
  galvanometer(534, 370, 0, { part: "still", only: true }),
  galvanometer(534, 370, 0.8, { part: "in", only: true, tone: "action" }),
  galvanometer(534, 370, -0.8, { part: "back", only: true, tone: "action" }),
];

/** Up in two seconds, still for three, and back in four. */
const fluxNow = (t: number) => (t < 2 ? t / 2 : t < 5 ? 1 : (9 - t) / 4);
const fluxGraph: Draw = [
  graph({
    at: [90, 30, 500, 130],
    x: [0, 9.5],
    y: [0, 1.15],
    xName: "t",
    yName: "Φ",
    curves: [{ f: fluxNow, to: 9, part: "flux" }],
  }),
  graph({
    at: [90, 230, 500, 170],
    x: [0, 9.5],
    y: [-0.6, 0.5],
    yName: "e",
    curves: [
      { f: () => -0.5, to: 2, part: "fast", tone: "action" },
      { f: () => 0, from: 2, to: 5, part: "none", tone: "action" },
      { f: () => 0.25, from: 5, to: 9, part: "slow", tone: "action" },
    ],
  }),
  // The jumps, so that the parts stay together.
  path("M195.3 307.3V384.5", { part: "fast", tone: "action", dashed: true }),
  path("M353.2 307.3V268.6", { part: "slow", tone: "action", dashed: true }),
  text(280, 362, "fast: big", { part: "fast", tone: "action" }),
  text(458, 240, "slow: small", { part: "slow", tone: "action" }),
  text(274, 282, "still: 0", { part: "none", tone: "action" }),
];

const rails: Draw = [
  [180, 240, 300, 360, 490, 550].map((x) =>
    [145, 210, 280]
      .filter((y) => y !== 210 || x < 250)
      .map((y) => cross(x, y, { part: "field", tone: "soft" })),
  ),
  path("M110 100H600M110 320H600", { part: "loop" }),
  resistor(110, 100, 220, "R", { down: true, other: true, part: "loop" }),
  line(425, 80, 425, 340, { part: "rod", tone: "action" }),
  arrow(440, 212, 520, 212, { part: "rod", tone: "action" }),
  text(536, 212, "v", { part: "rod", tone: "action", at: "start" }),
  arrow(402, 190, 402, 120, { part: "current", tone: "action" }),
  arrow(300, 80, 220, 80, { part: "current", tone: "action" }),
  arrow(220, 340, 300, 340, { part: "current", tone: "action" }),
  text(260, 48, "I", { part: "current", tone: "action" }),
  arrow(412, 220, 330, 220, { part: "force" }),
  text(314, 220, "F", { part: "force", at: "end" }),
  arrow(640, 210, 640, 102, { part: "sizes" }),
  arrow(640, 210, 640, 318, { part: "sizes" }),
  text(624, 238, "l", { part: "sizes", at: "end" }),
  arrow(268, 380, 112, 380, { part: "sizes" }),
  arrow(268, 380, 423, 380, { part: "sizes" }),
  text(268, 404, "x", { part: "sizes" }),
];

const lesson: Lesson = {
  id: "faraday-lenz",
  course: "Phy 1127",
  title: "Faraday's law and Lenz's law",
  topics: ["Faraday’s law.", "Lenz’s law"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect both laws as statements, a reason for Lenz's law from energy, or an induced voltage to calculate, for 3 to 5 marks.",
  recap: "write",
  stages: {
    moving: {
      label:
        "A bar magnet points with its north pole at a ring, and field lines go through the ring. A meter is joined to the ring. When the magnet comes, the current runs anticlockwise as seen from the magnet, and the near face of the ring is a north pole. When it leaves, both are reversed.",
      draw: moving,
    },
    fluxGraph: {
      label:
        "Two graphs above each other. The flux rises quickly, stays, and falls slowly. The voltage below it is large and negative at first, then zero, then small and positive.",
      draw: fluxGraph,
    },
    rails: {
      label:
        "A rod slides to the right on two rails that a resistor joins at the left. The field points into the sheet. The current runs anticlockwise, so upwards in the rod, and the force on the rod points to the left.",
      draw: rails,
    },
    lenz: {
      steps: [
        "Which way does the field through the loop point?",
        "Does the flux grow or shrink?",
        "Grows: the induced field is against it. Shrinks: along it",
        "Right hand: thumb along the induced field, fingers show $I$",
      ],
    },
    write: {
      steps: [
        "Flux: $\\Phi = BA\\cos\\theta$, in weber",
        "Faraday: $e = -N\\dfrac{d\\Phi}{dt}$. Only a change counts",
        "Lenz: the induced current opposes the change that makes it",
        "The minus sign is Lenz's law: energy is conserved",
        "Moving rod: $e = Blv$ and $F = BIl$ against the motion",
      ],
    },
  },
  scenes: [
    {
      id: "magnet",
      title: "A voltage without a battery",
      lines: [
        {
          say: "Here is a ring of wire with a meter, and no battery. A magnet lies still in front of it. The meter shows nothing.",
          cue: "moving:magnet,ring,field,still",
        },
        {
          say: "Push the magnet towards the ring, and the needle moves. A current flows, but only while the magnet moves.",
          cue: "moving:magnet,ring,in",
        },
        {
          say: "Pull it back, and the needle goes to the other side.",
          cue: "moving:magnet,ring,back",
        },
        {
          say: "What changes is the flux: the amount of field that passes through the ring. Theta is the angle between the field and the axis of the ring.",
          cue: "moving:field,ring,still",
          formula: "\\Phi = BA\\cos\\theta",
        },
      ],
    },
    {
      id: "faraday",
      title: "Faraday's law",
      lines: [
        {
          say: "Faraday's law: the induced voltage is how fast the flux changes. A fast change gives a big voltage.",
          cue: "fluxGraph:flux,fast",
          formula: "e = -\\dfrac{d\\Phi}{dt}",
        },
        {
          say: "While the flux stays the same, there is no voltage, however big the flux is.",
          cue: "fluxGraph:flux,none",
        },
        {
          say: "When the flux falls slowly, the voltage is small, and it has the other sign.",
          cue: "fluxGraph:flux,slow",
        },
        {
          say: "In a coil, every turn gets the same voltage, and they are in series. So N turns give N times as much.",
          text: "In a coil, every turn gets the same voltage, and they are in series. So $N$ turns give $N$ times as much.",
          cue: "fluxGraph:flux,fast,slow",
          formula: "e = -N\\dfrac{d\\Phi}{dt}",
        },
      ],
      stop: {
        question:
          "A coil has 200 turns. Its flux falls evenly from 6 mWb to 2 mWb in 0.1 s. How big is the voltage?",
        say: "A coil has two hundred turns. Its flux falls evenly from six to two milliwebers in a tenth of a second. How big is the voltage?",
        choices: ["12 V", "0.04 V", "8 V", "4 V"],
        answer: 2,
        because:
          "Only the change counts: 4 mWb in 0.1 s is 0.04 V for one turn. Times 200 turns: 8 V.",
      },
    },
    {
      id: "lenz",
      title: "Lenz's law gives the direction",
      lines: [
        {
          say: "Which way does the current run? Lenz's law: always so that it works against the change that causes it.",
          cue: "lenz",
          formula: "",
        },
        {
          say: "The north pole comes nearer, and the flux grows. So the ring turns its own north pole to the magnet, and pushes it away.",
          cue: "moving:in,magnet,ring",
        },
        {
          say: "The magnet leaves, and the flux shrinks. Now the near face becomes a south pole, and pulls the magnet back.",
          cue: "moving:back,magnet,ring",
        },
        {
          say: "Both times you have to work against a force. That work becomes the electric energy, so nothing comes for free.",
          cue: "moving:in,magnet,ring",
        },
        {
          say: "Suppose the ring pulled the magnet in. It would go faster and faster, and make energy from nothing. That can't be.",
          cue: "moving:in,magnet",
        },
      ],
      stop: {
        question:
          "A south pole is pushed towards a closed ring. What does the ring do?",
        choices: [
          "It pulls the magnet in",
          "It pushes the magnet away",
          "Nothing, only a north pole works",
          "It pulls first and pushes later",
        ],
        answer: 1,
        because:
          "The flux grows, so the current works against it. The near face becomes a south pole too, and equal poles push each other away.",
      },
    },
    {
      id: "rod",
      title: "A rod on rails",
      lines: [
        {
          say: "Now a rod slides on two rails, in a field that points into the sheet. As it moves, the area of the loop grows.",
          cue: "rails:rod,field,loop,sizes",
          formula: "\\Phi = Blx",
        },
        {
          say: "How fast does the flux grow? The distance x grows with the speed v. That gives the voltage.",
          text: "How fast does the flux grow? The distance $x$ grows with the speed $v$. That gives the voltage.",
          cue: "rails:rod,sizes",
          formula: "|e| = \\dfrac{d\\Phi}{dt} = Bl\\dfrac{dx}{dt} = Blv",
        },
        {
          say: "The flux into the sheet grows, so the induced field must come out. That needs a current that runs anticlockwise.",
          cue: "rails:current,loop,field",
          formula: "I = \\dfrac{Blv}{R}",
        },
        {
          say: "This current feels a force in the field, and it points back, against the motion. Lenz's law again.",
          cue: "rails:force,rod,current",
          formula: "F = BIl = \\dfrac{B^2l^2v}{R}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Say first what flux is.", cue: "write:1" },
        {
          say: "Then Faraday's law, with the number of turns.",
          cue: "write:2",
        },
        {
          say: "Lenz's law says which way, and it explains the minus sign.",
          cue: "write:4",
        },
        {
          say: "For a moving rod, draw the loop, the field, and the current that opposes the growth.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const turns = rand.of([50, 100, 200, 400]);
    const area = rand.of([20, 40, 50]);
    const field = rand.of([0.3, 0.6, 0.9]);
    const time = rand.of([0.05, 0.1, 0.2]);
    const coil = (turns * field * area * 1e-4) / time;
    const b = rand.of([0.2, 0.4, 0.5]);
    const long = rand.of([25, 40, 50]);
    const speed = rand.of([2, 4, 6]);
    const ohms = rand.of([0.1, 0.2]);
    const volts = (b * long * speed) / 100;
    const force = (b * long * volts) / 100 / ohms;
    const loops = rand.of([80, 100, 150]);
    const flux = rand.of([2, 3, 5]);
    const whole = rand.of([10, 20, 25]);
    return [
      number(
        `A flat coil of ${turns} turns has an area of ${area} cm². A field along its axis falls evenly from ${field} T to zero in ${time} s. How big is the induced voltage, in V?`,
        coil,
        "V",
        `$N\\dfrac{\\Delta\\Phi}{\\Delta t} = \\dfrac{${turns} \\times ${field} \\times ${area} \\times 10^{-4}}{${time}} = ${tidy(coil, 3)}$ V. One cm² is $10^{-4}$ m².`,
      ),
      number(
        `A rod of ${long} cm slides on rails with ${speed} m/s, straight across a field of ${b} T. How big is the voltage between its ends, in V?`,
        volts,
        "V",
        `$e = Blv = ${b} \\times ${long / 100} \\times ${speed} = ${tidy(volts, 2)}$ V.`,
      ),
      number(
        `A rod of ${long} cm slides on rails with ${speed} m/s across a field of ${b} T. The loop has ${ohms} Ω. Which force keeps the rod at this speed, in N? Leave out friction.`,
        force,
        "N",
        `$e = ${tidy(volts, 2)}$ V, so $I = ${tidy(volts, 2)}/${ohms} = ${tidy(volts / ohms, 2)}$ A. The field holds the rod back with $F = BIl = ${tidy(force, 3)}$ N, and you have to pull as hard.`,
      ),
      number(
        `The flux of a coil with ${loops} turns changes by ${flux} mWb. Its circuit has ${whole} Ω. How much charge flows, in mC?`,
        (loops * flux) / whole,
        "mC",
        `$q = \\int I\\,dt = \\dfrac{N\\Delta\\Phi}{R} = \\dfrac{${loops} \\times ${flux}}{${whole}} = ${tidy((loops * flux) / whole)}$ mC. How long it takes does not matter.`,
      ),
      choice(
        rand,
        "A south pole moves towards a ring. You stand behind the magnet and look at the ring. Which way does the induced current run?",
        [
          "Clockwise, so the near face is a south pole",
          "Anticlockwise, so the near face is a north pole",
          "Clockwise, so the near face is a north pole",
          "There is no current, because the ring is not cut",
        ],
        "Equal poles face each other, so that the ring pushes back. A face with a clockwise current is a south pole: its field points away from you.",
      ),
      sort(
        rand,
        "Is a voltage induced in the ring?",
        {
          Yes: [
            "A magnet falls through the ring",
            "The ring turns over and over across a steady field",
            "The current in a coil next to it is switched off",
          ],
          No: [
            "The ring slides without turning through a field that is the same everywhere",
            "The ring lies still in a strong steady field",
          ],
        },
        "Ask each time if the flux through the ring changes. A strong field or a motion alone is not enough.",
      ),
      order(
        rand,
        "Find the direction of an induced current. Put the steps in order.",
        [
          "See which way the field passes through the loop",
          "Decide if the flux grows or shrinks",
          "Choose the direction of the induced field",
          "Use the right hand to get the current from that field",
        ],
        "Lenz's law speaks about the change, so you need the flux and its change before the current.",
      ),
    ];
  },
  written: [
    (rand) => {
      const b = rand.of([0.4, 0.5, 0.8]);
      const long = 50;
      const speed = rand.of([3, 4, 5]);
      const ohms = rand.of([0.5, 2]);
      const e = b * 0.5 * speed;
      const amps = e / ohms;
      const force = b * amps * 0.5;
      return {
        ask: `A rod lies across two rails that are ${long} cm apart and joined at the left end by ${ohms} Ω. A field of ${b} T points into the sheet. The rod is pulled to the right with ${speed} m/s. Derive the induced voltage. Then find the current with its direction, the force that is needed, and show that the energy fits. Rod and rails have no resistance and no friction.`,
        guide: [
          [1, "$\\Phi = Blx$, where $x$ is the length of the loop"],
          [
            1,
            `$|e| = \\dfrac{d\\Phi}{dt} = Blv = ${b} \\times 0.5 \\times ${speed} = ${tidy(e, 2)}$ V`,
          ],
          [
            1,
            `$I = ${tidy(e, 3)}/${ohms} = ${tidy(amps, 4)}$ A, anticlockwise, because the flux into the sheet grows`,
          ],
          [
            1,
            `$F = BIl = ${b} \\times ${tidy(amps, 4)} \\times 0.5 = ${tidy(force, 3)}$ N to the left, so the pull is as big, to the right`,
          ],
          [
            1,
            `Work per second $Fv = ${tidy(force * speed, 2)}$ W, and heat $I^2R = ${tidy(amps ** 2 * ohms, 2)}$ W: the same`,
          ],
        ],
        figure: {
          label:
            "The rod on its rails, with the current anticlockwise and the force to the left.",
          draw: rails,
        },
      };
    },
    () => ({
      ask: "State Faraday's law and Lenz's law. Explain with a magnet and a ring why Lenz's law follows from the conservation of energy.",
      guide: [
        [
          1,
          "Faraday: the induced voltage equals the rate of change of the flux, $e = -N\\dfrac{d\\Phi}{dt}$",
        ],
        [1, "Lenz: the induced current opposes the change that causes it"],
        [
          1,
          "A north pole comes, and the near face of the ring becomes a north pole. Work is done against the push",
        ],
        [
          1,
          "This work turns into electric energy, and then into heat in the ring",
        ],
        [
          1,
          "If the ring pulled instead, the magnet would speed up and energy would come from nothing",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
