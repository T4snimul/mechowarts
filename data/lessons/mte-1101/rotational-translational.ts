import { arrow, box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { wall } from "../mte-2210/parts";
import { gear, gearPair, rack, tidy, turning } from "./parts-mte1101-b";

/** A shaft that twists, a disc in oil and a flywheel. */
const blocks = [
  wall(36, 90, 160, { part: "spring" }),
  path("M36 150H160V190H36M36 182Q90 182 110 168T160 158", { part: "spring" }),
  turning(160, 170, 52, 65, -65, { part: "spring", tone: "action" }),
  text(104, 300, "T = k θ", { part: "spring" }),
  text(104, 350, "shaft", { part: "spring" }),
  path("M262 160V90H352V160M352 180V250H262V180", { part: "damper" }),
  path("M262 160V180", { part: "damper" }),
  box(300, 112, 14, 116, "", { part: "damper" }),
  path("M314 160H392V180H314", { part: "damper" }),
  path("M272 120h16M272 216h16M326 112h16M326 226h16", {
    part: "damper",
    tone: "soft",
  }),
  turning(392, 170, 52, 65, -65, { part: "damper", tone: "action" }),
  text(336, 300, "T = c ω", { part: "damper" }),
  text(336, 350, "disc in oil", { part: "damper" }),
  path(
    "M520 90a22 80 0 1 0 1 0M520 90H556a22 80 0 0 1 0 160H520M577 160H606V180H577",
    { part: "inertia" },
  ),
  text(521, 170, "I", { part: "inertia" }),
  turning(606, 170, 52, 65, -65, { part: "inertia", tone: "action" }),
  text(570, 300, "T = I α", { part: "inertia" }),
  text(570, 350, "flywheel", { part: "inertia" }),
];

/** A disc on a shaft that twists, with a bearing that brakes. */
const shaft = [
  wall(50, 110, 160, { part: "spring" }),
  path("M50 182H250M50 198H250", { part: "spring" }),
  text(150, 140, "k", { part: "spring" }),
  box(250, 80, 60, 220, "I", { part: "disc" }),
  path("M310 182H400M310 198H400M480 182H540M480 198H540V182", {
    part: "disc",
  }),
  box(400, 140, 80, 34, "", { part: "bearing" }),
  box(400, 206, 80, 34, "", { part: "bearing" }),
  path("M400 182H480M400 198H480", { part: "bearing" }),
  text(440, 280, "c", { part: "bearing" }),
  turning(540, 190, 64, 65, -65, { part: "torque", tone: "action" }),
  text(620, 190, "T, θ", { part: "torque", tone: "action", at: "start" }),
];

/** The disc from the front, with its three torques. */
const front = [
  circle(330, 210, 90, "I", { part: "disc" }),
  turning(330, 210, 122, 50, 130, { part: "torque", tone: "action" }),
  text(330, 48, "T", { part: "torque", tone: "action" }),
  turning(330, 210, 122, 215, 155, { part: "back" }),
  text(180, 210, "k θ", { part: "back", at: "end" }),
  turning(330, 210, 122, 25, -35, { part: "back" }),
  text(480, 210, "c ω", { part: "back", at: "start" }),
];

const gears = [
  gearPair(14, 28),
  turning(200, 190, 98, 120, 230, { part: "one", tone: "action" }),
  text(110, 320, "N_1, I_1", { part: "one" }),
  text(112, 76, "T_1", { part: "one", tone: "action", at: "end" }),
  turning(410, 190, 168, 40, -30, { part: "two", tone: "action" }),
  text(410, 250, "N_2, I_2", { part: "two" }),
  text(562, 62, "T_2", { part: "two", tone: "action", at: "start" }),
];

const pitch = (2 * Math.PI * 88) / 16;
/** A pinion that pushes a rack to the right. */
const pinion = [
  gear(260, 150, 88, 16, 0, { part: "pinion" }),
  line(260, 150, 198, 212, { part: "radius", dashed: true }),
  text(212, 172, "r", { part: "radius" }),
  text(300, 120, "I", { part: "pinion" }),
  turning(260, 150, 118, 50, 130, { part: "pinion torque", tone: "action" }),
  text(372, 40, "T, ω", { part: "pinion torque", tone: "action" }),
  rack(260, 238, 60, 520, pitch, { part: "rack" }),
  text(460, 263, "m", { part: "rack" }),
  arrow(532, 266, 616, 266, { part: "rack v", tone: "action" }),
  text(646, 266, "v", { part: "rack v", tone: "action" }),
  path(
    "M60 310H520M90 310l-16 16M170 310l-16 16M250 310l-16 16M330 310l-16 16M410 310l-16 16M490 310l-16 16",
    {
      part: "friction",
    },
  ),
  path(
    "M90 297a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M284 297a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M478 297a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
    {
      part: "friction",
    },
  ),
  text(290, 360, "friction c", { part: "friction" }),
];

/** Pinion and rack apart, with the force between their teeth. */
const apart = [
  circle(220, 120, 80, "", { part: "pinion" }),
  dot(220, 120, { part: "pinion" }),
  text(190, 100, "I", { part: "pinion" }),
  turning(220, 120, 104, 55, 125, { part: "pinion", tone: "action" }),
  text(320, 30, "T", { part: "pinion", tone: "action" }),
  arrow(220, 204, 90, 204, { part: "pinion force" }),
  text(70, 204, "F", { part: "pinion force", at: "end" }),
  box(180, 290, 300, 60, "m", { part: "rack" }),
  arrow(220, 276, 350, 276, { part: "rack force" }),
  text(366, 262, "F", { part: "rack force", at: "start" }),
  arrow(180, 330, 90, 330, { part: "rack" }),
  text(74, 330, "c v", { part: "rack", at: "end" }),
  arrow(500, 320, 590, 320, { part: "rack", tone: "action" }),
  text(610, 320, "v", { part: "rack", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "rotational-translational",
  course: "MTE 1101",
  title: "Turning parts, gears, rack and pinion",
  topics: ["Rotational-translational systems"],
  asked:
    "The final of 2024 asked for the three rotational blocks with figures and equations, for 3 marks. Gears and the rack have not come yet, but they belong to the topic.",
  recap: "write",
  stages: {
    blocks: {
      label:
        "Three blocks that turn: a shaft fixed in a wall that twists, a disc in a box of oil, and a flywheel. Their equations are T equals k theta, T equals c omega and T equals I alpha.",
      draw: blocks,
    },
    shaft: {
      label:
        "A disc I on a thin shaft k that is fixed in a wall. A bearing c brakes it. A torque T turns it by theta.",
      draw: shaft,
    },
    front: {
      label:
        "The disc from the front. T turns it to the left. The torque k theta of the shaft and c omega of the bearing turn against it.",
      draw: front,
    },
    twins: {
      head: ["Straight", "Turning"],
      rows: [
        ["force $F$", "torque $T$"],
        ["displacement $x$", "angle $\\theta$"],
        ["speed $v$", "angular speed $\\omega$"],
        ["mass $m$", "moment of inertia $I$"],
        ["$F = ma$", "$T = I\\alpha$"],
      ],
    },
    gears: {
      label:
        "A small gear with N1 teeth drives a gear with twice as many teeth N2. They turn in opposite directions.",
      draw: gears,
    },
    pinion: {
      label:
        "A pinion of radius r and inertia I turns on a rack of mass m. The rack moves to the right with the speed v, against friction c.",
      draw: pinion,
    },
    apart: {
      label:
        "The two parts alone. On the pinion act the torque T and the tooth force F to the left. On the rack act F to the right and the friction c v to the left.",
      draw: apart,
    },
    write: {
      steps: [
        "Three blocks: $T = k\\theta$, $T = c\\omega$, $T = I\\alpha$, with figures",
        "Together: $I\\ddot{\\theta} + c\\dot{\\theta} + k\\theta = T$",
        "Gears: $\\dfrac{T_2}{T_1} = \\dfrac{N_2}{N_1} = \\dfrac{\\omega_1}{\\omega_2}$",
        "Rack: $v = r\\omega$, and one force $F$ between both parts",
        "$(I + mr^2)\\dot{\\omega} + cr^2\\omega = T$",
      ],
    },
  },
  scenes: [
    {
      id: "blocks",
      title: "The same three blocks, turning",
      lines: [
        {
          say: "When a machine turns, nothing new happens. Force becomes torque, displacement becomes an angle, and mass becomes the moment of inertia.",
          cue: "twins",
        },
        {
          say: "Twist a shaft that is fixed at one end. It twists back, more with a bigger angle. This is a torsional spring.",
          cue: "blocks:spring",
          formula: "T = k\\,\\theta",
        },
        {
          say: "Turn a disc in oil. It holds you back, more with a higher speed. This is a rotary damper, and it only makes heat.",
          cue: "blocks:damper",
          formula: "T = c\\,\\omega = c\\,\\dfrac{d\\theta}{dt}",
        },
        {
          say: "A flywheel resists each change of its speed. That is its moment of inertia.",
          cue: "blocks:inertia",
          formula: "T = I\\,\\alpha = I\\,\\dfrac{d^2\\theta}{dt^2}",
        },
      ],
    },
    {
      id: "join",
      title: "A disc on a shaft",
      lines: [
        {
          say: "Now join them: a disc on a thin shaft, in a bearing with friction. A torque turns it.",
          cue: "shaft",
        },
        {
          say: "Look at the disc alone, from the front. The shaft and the bearing turn against the torque.",
          cue: "front",
          formula:
            "T - k\\theta - c\\,\\dfrac{d\\theta}{dt} = I\\,\\dfrac{d^2\\theta}{dt^2}",
        },
        {
          say: "Sort it, and you have the equation of the machine on its spring again, with new letters.",
          cue: "shaft:disc,spring,bearing",
          formula:
            "I\\,\\dfrac{d^2\\theta}{dt^2} + c\\,\\dfrac{d\\theta}{dt} + k\\theta = T",
        },
      ],
      stop: {
        question:
          "A flywheel turns at a constant speed in a bearing with friction. Which torque does the motor have to give?",
        choices: [
          "None, because the speed doesn't change",
          "Only $c\\omega$, for the friction",
          "Only $I\\alpha$, for the flywheel",
          "$I\\alpha + c\\omega$, and both are big",
        ],
        answer: 1,
        because:
          "At constant speed, $\\alpha = 0$, so the inertia needs nothing. Only the friction still takes torque.",
      },
    },
    {
      id: "gears",
      title: "Gears trade speed for torque",
      lines: [
        {
          say: "A small gear drives a large one. The teeth pass one by one, so the large gear turns slower.",
          cue: "gears",
          formula: "\\dfrac{\\omega_2}{\\omega_1} = \\dfrac{N_1}{N_2}",
        },
        {
          say: "The power stays the same, when we leave out losses. So less speed means more torque.",
          cue: "gears:two",
          formula: "\\dfrac{T_2}{T_1} = \\dfrac{N_2}{N_1}",
        },
        {
          say: "How heavy does the load feel for the motor? Its inertia counts only with the square of the ratio.",
          cue: "gears:one,two",
          formula: "I = I_1 + \\left(\\dfrac{N_1}{N_2}\\right)^2 I_2",
        },
      ],
      stop: {
        question:
          "A motor gear has 20 teeth, and the gear of the load has 60. The motor gives 2 N m. Which torque gets the load, without losses?",
        say: "A motor gear has twenty teeth, and the gear of the load has sixty. The motor gives two newton metres. Which torque gets the load, without losses?",
        choices: ["0.67 N m", "2 N m", "6 N m", "18 N m"],
        answer: 2,
        because:
          "The load turns three times slower, so it gets three times the torque: $2 \\times 60/20 = 6$ N m.",
      },
    },
    {
      id: "rack",
      title: "From turning to sliding",
      lines: [
        {
          say: "A rack and pinion turns rotation into a straight movement. One turn of the pinion moves the rack by its circumference.",
          cue: "pinion",
          formula: "v = r\\,\\omega",
        },
        {
          say: "Take both parts apart. Between their teeth acts one force: it brakes the pinion, and pushes the rack.",
          cue: "apart:force,pinion,rack",
        },
        {
          say: "On the pinion, the motor torque works against this force.",
          cue: "apart:pinion,force",
          formula: "T - F\\,r = I\\,\\dfrac{d\\omega}{dt}",
        },
        {
          say: "On the rack, the force works against the friction.",
          cue: "apart:rack,force",
          formula: "F - c\\,v = m\\,\\dfrac{dv}{dt}",
        },
        {
          say: "Put them together, and the force drops out. For the motor, the mass of the rack looks like an inertia of m r squared.",
          cue: "pinion:pinion,rack,torque,radius",
          formula:
            "(I + m r^2)\\,\\dfrac{d\\omega}{dt} + c\\,r^2\\,\\omega = T",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the three blocks, and give each one its equation. That was a whole question.",
          cue: "write:1",
        },
        {
          say: "Then join them for a disc on a shaft.",
          cue: "write:2",
        },
        {
          say: "For gears, say that torque goes up when speed goes down.",
          cue: "write:3",
        },
        {
          say: "For a rack, draw two free bodies, join them with v equals r omega, and take out the force.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const stiff = rand.of([40, 60, 90]);
    const twist = rand.of([5, 10, 15]);
    const inertia = rand.of([0.2, 0.4, 0.5]);
    const torque = rand.of([6, 8, 10]);
    const friction = rand.of([1, 2, 3]);
    const n1 = rand.of([15, 20, 25]);
    const ratio = rand.of([2, 3, 4]);
    const motor = rand.of([1.5, 2, 5]);
    const load = rand.of([0.32, 0.64, 1.44]);
    const own = rand.of([0.01, 0.02]);
    const r = rand.of([20, 30, 40]);
    const speed = rand.of([60, 120, 300]);
    const mass = rand.of([5, 10, 20]);
    return [
      number(
        `A shaft with a torsional stiffness of ${stiff} N m/rad is twisted by ${twist}°. How big is its torque in N m?`,
        (stiff * twist * Math.PI) / 180,
        "N m",
        `First radians: $${twist}° = ${tidy((twist * Math.PI) / 180)}$ rad. Then $T = k\\theta = ${stiff} \\times ${tidy((twist * Math.PI) / 180)} = ${tidy((stiff * twist * Math.PI) / 180, 3)}$ N m.`,
      ),
      number(
        `A flywheel with $I = ${inertia}$ kg m² gets a torque of ${torque} N m. Friction takes ${friction} N m of it. How big is its angular acceleration in rad/s²?`,
        (torque - friction) / inertia,
        "rad/s²",
        `$\\alpha = \\dfrac{${torque} - ${friction}}{${inertia}} = ${tidy((torque - friction) / inertia)}$ rad/s². Only the rest of the torque speeds it up.`,
      ),
      number(
        `A motor gear with ${n1} teeth drives a gear with ${n1 * ratio} teeth. The motor gives ${motor} N m. Which torque gets the second gear in N m, without losses?`,
        motor * ratio,
        "N m",
        `$T_2 = T_1\\,\\dfrac{N_2}{N_1} = ${motor} \\times \\dfrac{${n1 * ratio}}{${n1}} = ${motor * ratio}$ N m.`,
      ),
      number(
        `A motor with an inertia of ${own} kg m² drives a load of ${load} kg m² through gears. The load turns ${ratio} times slower. Which inertia does the motor feel in all, in kg m²?`,
        own + load / ratio ** 2,
        "kg m²",
        `$I = I_1 + \\left(\\dfrac{1}{${ratio}}\\right)^2 I_2 = ${own} + \\dfrac{${load}}{${ratio ** 2}} = ${tidy(own + load / ratio ** 2)}$ kg m².`,
      ),
      number(
        `A pinion with a radius of ${r} mm turns at ${speed} turns per minute on a rack. How fast does the rack move, in m/s?`,
        ((r / 1000) * speed * 2 * Math.PI) / 60,
        "m/s",
        `$\\omega = \\dfrac{2\\pi \\times ${speed}}{60} = ${tidy((speed * 2 * Math.PI) / 60)}$ rad/s, so $v = r\\omega = ${r / 1000} \\times ${tidy((speed * 2 * Math.PI) / 60)} = ${tidy(((r / 1000) * speed * 2 * Math.PI) / 60, 3)}$ m/s.`,
      ),
      number(
        `A rack of ${mass} kg is moved by a pinion with a radius of ${r} mm. Which moment of inertia does the rack look like for the motor, in kg m²?`,
        mass * (r / 1000) ** 2,
        "kg m²",
        `$mr^2 = ${mass} \\times ${r / 1000}^2 = ${tidy(mass * (r / 1000) ** 2)}$ kg m². A smaller pinion makes the rack feel lighter.`,
      ),
      sort(
        rand,
        "Which block is it?",
        {
          "Torsional spring": ["A thin shaft that twists", "$T = k\\theta$"],
          "Rotary damper": ["A bearing with thick oil", "$T = c\\omega$"],
          Inertia: ["A heavy flywheel", "$T = I\\alpha$"],
        },
        "The spring asks for the angle, the damper for the speed, and the inertia for the change of speed.",
      ),
      order(
        rand,
        "Find the model of a rack and pinion. Put the steps in order.",
        [
          "Draw the pinion and the rack apart, with the force between them",
          "Write one equation for each part",
          "Join speed and rotation with $v = r\\omega$",
          "Take the force $F$ out of the two equations",
          "Bring everything with $\\omega$ to one side",
        ],
        "The force is unknown, so you need both equations before you can take it out.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "With which three blocks do we model a system that turns? Draw each one, write its equation, and say what it does with energy. Then join them for a disc on a flexible shaft.",
      guide: [
        [
          1,
          "Torsional spring: $T = k\\theta$, stores energy. Figure of a shaft that twists",
        ],
        [
          1,
          "Rotary damper: $T = c\\,\\dfrac{d\\theta}{dt}$, turns energy into heat. Figure of a disc in oil",
        ],
        [
          1,
          "Moment of inertia: $T = I\\,\\dfrac{d^2\\theta}{dt^2}$, stores energy of motion. Figure of a flywheel",
        ],
        [
          1,
          "$I\\,\\dfrac{d^2\\theta}{dt^2} + c\\,\\dfrac{d\\theta}{dt} + k\\theta = T$",
        ],
      ],
      figure: {
        label: "A shaft that twists, a disc in oil and a flywheel.",
        draw: blocks,
      },
    }),
    (rand) => {
      const r = rand.of([0.02, 0.04, 0.05]);
      const c = rand.of([50, 100]);
      const t = rand.of([0.5, 1, 2]);
      return {
        ask: `A motor turns a pinion of the radius $r = ${r}$ m and the inertia I with the torque T. The pinion moves a rack of the mass m, and the friction on the rack is $c\\,v$ with $c = ${c}$ N s/m. Derive the equation of the angular speed ω. How fast does the rack move in the end for $T = ${t}$ N m?`,
        guide: [
          [
            1,
            "Two free bodies with the force $F$ between the teeth, and $v = r\\omega$",
          ],
          [
            1,
            "Pinion: $T - Fr = I\\,\\dfrac{d\\omega}{dt}$. Rack: $F - cv = m\\,\\dfrac{dv}{dt}$",
          ],
          [
            1.5,
            "$F = mr\\,\\dfrac{d\\omega}{dt} + cr\\omega$, so $(I + mr^2)\\,\\dfrac{d\\omega}{dt} + cr^2\\omega = T$",
          ],
          [
            1.5,
            `At the end $d\\omega/dt = 0$: $\\omega = \\dfrac{T}{cr^2}$, so $v = \\dfrac{T}{cr} = \\dfrac{${t}}{${c} \\times ${r}} = ${tidy(t / (c * r))}$ m/s`,
          ],
        ],
        figure: {
          label: "A pinion that moves a rack, with friction under the rack.",
          draw: pinion,
        },
      };
    },
  ],
  past: {
    test: [],
    final: ["c33b382f-f9ad-4037-87af-461a7547498d"],
  },
};
export default lesson;
