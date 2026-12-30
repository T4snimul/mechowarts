import { arrow, box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  bar,
  force,
  name,
  sin,
  surface,
  tidy,
  turn,
} from "./parts-statics";

/** A robot arm that holds a load. The motor in its shoulder carries it. */
const arm = [
  surface(40, 380, 220, 380),
  path("M80 380L104 324H146L170 380", { part: "arm" }),
  bar(125, 300, 262, 140, 20, { part: "arm" }),
  bar(262, 140, 470, 112, 20, { part: "arm" }),
  circle(125, 300, 17, [], { part: "arm" }),
  circle(262, 140, 13, [], { part: "arm" }),
  line(470, 124, 470, 150, { part: "arm load" }),
  box(440, 150, 60, 54, [], { part: "load" }),
  force(470, 204, 270, 100, { part: "load", tone: "action" }),
  text(494, 270, "W", { part: "load", tone: "action", at: "start" }),
  turn(125, 300, 46, -40, 62, { part: "torque", tone: "action" }),
  text(190, 300, "motor torque", { part: "torque", at: "start" }),
  bar(262, 140, 458, 214, 20, { part: "sag", only: true, dashed: true }),
];

/** Three forces in balance. The angles between them are 130, 110 and 120. */
const three = [
  dot(300, 200),
  force(300, 200, 160, 153, { part: "p" }),
  name(300, 200, 160, 172, "P", { part: "p" }),
  force(300, 200, 40, 188, { part: "q" }),
  name(300, 200, 40, 206, "Q", { part: "q" }),
  force(300, 200, 270, 173, { part: "r" }),
  text(326, 350, "R", { part: "r", at: "start" }),
  arc(300, 200, 50, -90, 40, { part: "alpha", tone: "action" }),
  name(300, 200, -25, 66, "α", { part: "alpha", tone: "action" }),
  arc(300, 200, 40, 160, 270, { part: "beta", tone: "action" }),
  name(300, 200, 215, 56, "β", { part: "beta", tone: "action" }),
  arc(300, 200, 34, 40, 160, { part: "gamma", tone: "action" }),
  text(300, 134, "γ", { part: "gamma", tone: "action" }),
];

/** The same three forces, tip to tail. */
const closed = [
  arrow(420, 90, 420, 298, { part: "r" }),
  text(440, 194, "R", { part: "r", at: "start" }),
  arrow(420, 298, 247, 235, { part: "p" }),
  text(326, 300, "P", { part: "p" }),
  arrow(247, 235, 418, 91, { part: "q" }),
  text(312, 142, "Q", { part: "q", at: "end" }),
  text(440, 70, "180° − α", { part: "alpha", at: "start", tone: "action" }),
  text(440, 322, "180° − β", { part: "beta", at: "start", tone: "action" }),
  text(224, 235, "180° − γ", { part: "gamma", at: "end", tone: "action" }),
];

const lamp = [
  surface(560, 40, 20, 40),
  line(330, 210, 36, 40, { part: "strings", dashed: true }),
  line(330, 210, 428, 40, { part: "strings", dashed: true }),
  dot(330, 210),
  force(330, 210, 150, 150, { part: "one", tone: "action" }),
  text(190, 170, "T_1", { part: "one", tone: "action", at: "end" }),
  force(330, 210, 60, 130, { part: "two", tone: "action" }),
  text(412, 130, "T_2", { part: "two", tone: "action", at: "start" }),
  force(330, 210, 270, 140, { part: "weight" }),
  text(352, 340, "60 N", { part: "weight", at: "start" }),
  arc(330, 210, 34, 60, 150, { part: "angles" }),
  text(306, 146, "90°", { part: "angles" }),
  arc(330, 210, 44, -90, 60, { part: "angles" }),
  name(330, 210, -15, 60, "150°", { part: "angles" }),
  arc(330, 210, 44, 150, 270, { part: "angles" }),
  name(330, 210, 210, 60, "120°", { part: "angles" }),
];

const lesson: Lesson = {
  id: "mechanics-basics",
  course: "ME 2155",
  title: "Units, laws and Lami's theorem",
  topics: [
    "Introduction – Units and Dimensions– Basic concepts of Mechanics",
    "Laws of Mechanics– Lami’s theorem",
  ],
  asked:
    "Asked twice so far: 3 marks in the final of 2024 and 6 in a class test of the same year. Both want the definition of engineering mechanics, and the test wants Lami's theorem too.",
  recap: "write",
  stages: {
    arm: {
      label:
        "A robot arm stands on the floor and holds a load W at its far end. The motor in its shoulder turns against the load.",
      draw: arm,
    },
    units: {
      head: ["Quantity", "Dimension", "SI unit"],
      rows: [
        ["Length", "$L$", "m"],
        ["Mass", "$M$", "kg"],
        ["Time", "$T$", "s"],
        ["Force", "$MLT^{-2}$", "N"],
        ["Moment", "$ML^2T^{-2}$", "N·m"],
        ["Pressure", "$ML^{-1}T^{-2}$", "Pa"],
      ],
    },
    laws: {
      points: [
        "Parallelogram law: two forces at a point add to one",
        "Transmissibility: a force may slide along its line",
        "Newton 1: no resultant force, no change of motion",
        "Newton 2: $F = ma$",
        "Newton 3: action and reaction are equal and opposite",
        "Gravitation: $F = GMm/r^2$",
      ],
    },
    slide: {
      label:
        "A box on a line. A force F pushes it from the left, or the same force pulls it on the right, along the same line.",
      draw: [
        line(20, 200, 90, 200, { dashed: true, part: "way" }),
        line(590, 200, 660, 200, { dashed: true, part: "way" }),
        line(230, 200, 450, 200, { dashed: true, part: "way" }),
        box(230, 140, 220, 120),
        arrow(95, 200, 226, 200, { part: "push", tone: "action" }),
        text(145, 165, "push F", { part: "push", tone: "action" }),
        arrow(454, 200, 585, 200, { part: "pull", tone: "action" }),
        text(545, 165, "or pull F", { part: "pull", tone: "action" }),
        text(340, 320, "same line, same effect"),
      ],
    },
    three: {
      label:
        "Three forces P, Q and R pull at one point. Alpha is the angle between Q and R, beta the one between R and P, and gamma the one between P and Q.",
      draw: three,
    },
    closed: {
      label:
        "The three forces drawn tip to tail close a triangle. Each angle inside it is 180 degrees minus the angle between two forces.",
      draw: closed,
    },
    lamp: {
      label:
        "A lamp of 60 newtons hangs at a point from two strings. The angle between the strings is 90 degrees. The angles to the weight are 150 and 120 degrees.",
      draw: lamp,
    },
    write: {
      steps: [
        "Mechanics: how bodies rest or move under forces",
        "Its parts: statics, kinematics, kinetics",
        "Lami: three forces at one point, in balance",
        "$\\dfrac{P}{\\sin\\alpha} = \\dfrac{Q}{\\sin\\beta} = \\dfrac{R}{\\sin\\gamma}$, with the drawing",
        "Proof: close the triangle, use the law of sines",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "What mechanics is",
      lines: [
        {
          say: "A robot arm lifts a heavy part. How strong must its motor be, so that the arm does not sag? Mechanics answers that before anyone builds it.",
          cue: "arm:sag,load,arm",
        },
        {
          say: "Engineering mechanics tells us how a body rests or moves when forces act on it.",
          cue: "arm",
        },
        {
          say: "Statics is about bodies at rest. Here it gives the torque that holds the load still.",
          cue: "arm:torque,load",
        },
        {
          say: "Dynamics is about bodies that move. Kinematics describes the motion alone. Kinetics adds the forces that cause it.",
          cue: "arm:arm",
        },
        {
          say: "So the controller knows the right torque for every position and every start and stop. That keeps the arm steady and exact.",
          cue: "arm:torque,arm,load",
        },
      ],
    },
    {
      id: "units",
      title: "Units and dimensions",
      lines: [
        {
          say: "We choose units for length, mass and time. All the others are built from these three.",
          cue: "units:3",
        },
        {
          say: "A force is a mass times an acceleration. One newton speeds up one kilogram by one metre per second, every second.",
          cue: "units:4",
          formula: "1\\ \\text{N} = 1\\ \\text{kg}\\cdot\\text{m/s}^2",
        },
        {
          say: "Mass is how much matter there is. Weight is the force that pulls it down. So multiply the mass by g before you draw it as a force.",
          cue: "units:4",
          formula: "W = mg",
        },
        {
          say: "Both sides of an equation must have the same dimension. If they don't, there is a mistake.",
          cue: "units",
          formula: "",
        },
      ],
      stop: {
        question:
          "A crate has a mass of 50 kg. Which force does it put on the floor?",
        say: "A crate has a mass of fifty kilograms. Which force does it put on the floor?",
        choices: ["50 N", "490.5 N", "5.1 N", "50 kg"],
        answer: 1,
        because:
          "$W = mg = 50 \\times 9.81 = 490.5$ N. A force is never in kilograms.",
      },
    },
    {
      id: "laws",
      title: "The laws",
      lines: [
        {
          say: "Mechanics grows from six laws. The first one says how two forces at one point add up to one force.",
          cue: "laws:1",
        },
        {
          say: "The second says that a force may slide along its own line. Push from behind or pull in front: a rigid body feels the same.",
          cue: "slide:push,pull,way",
        },
        {
          say: "Then come Newton's three laws, and his law of gravitation, which gives every weight.",
          cue: "laws",
        },
      ],
    },
    {
      id: "lami",
      title: "Lami's theorem",
      lines: [
        {
          say: "Three forces pull at one point, and nothing moves. Then each force belongs to one angle: the angle between the other two.",
          cue: "three:p,alpha",
        },
        {
          say: "Lami's theorem says that each force, divided by the sine of its own angle, gives the same number.",
          cue: "three",
          formula:
            "\\dfrac{P}{\\sin\\alpha} = \\dfrac{Q}{\\sin\\beta} = \\dfrac{R}{\\sin\\gamma}",
        },
        {
          say: "Why? Draw the forces tip to tail. They are in balance, so the last one ends where the first one began. They close a triangle.",
          cue: "closed:p,q,r",
        },
        {
          say: "Each angle inside is one hundred and eighty degrees, minus the angle between the two forces. Both have the same sine.",
          cue: "closed:alpha,beta,gamma",
          formula: "\\sin(180^\\circ - \\alpha) = \\sin\\alpha",
        },
        {
          say: "The law of sines for this triangle is then exactly Lami's theorem.",
          cue: "closed",
          formula:
            "\\dfrac{P}{\\sin\\alpha} = \\dfrac{Q}{\\sin\\beta} = \\dfrac{R}{\\sin\\gamma}",
        },
        {
          say: "Try it on a lamp of sixty newtons. The angle that belongs to its weight is ninety degrees, between the strings.",
          cue: "lamp:weight,angles",
          formula:
            "\\dfrac{T_1}{\\sin 150^\\circ} = \\dfrac{T_2}{\\sin 120^\\circ} = \\dfrac{60}{\\sin 90^\\circ}",
        },
        {
          say: "So the left string carries thirty newtons, and the steeper one fifty-two. Two lines, and no components at all.",
          text: "So the left string carries 30 N, and the steeper one 52 N. Two lines, and no components at all.",
          cue: "lamp:one,two",
          formula: "T_1 = 30\\ \\text{N}, \\quad T_2 = 52\\ \\text{N}",
        },
      ],
      stop: {
        question: "When may you use Lami's theorem?",
        choices: [
          "For any three forces on a body",
          "For any number of forces at one point",
          "For three forces at one point that are in balance",
          "Only when two of the angles are equal",
        ],
        answer: 2,
        because:
          "The proof needs a closed triangle. Four forces do not give a triangle, and forces that are not in balance do not close it.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the definition, write that mechanics describes and predicts how bodies rest or move under the action of forces.",
          cue: "write:1",
        },
        {
          say: "Name its parts, and connect them to the example in the question, such as a robot arm.",
          cue: "write:2",
        },
        {
          say: "For Lami, first say when it holds: three forces in one plane, at one point, in balance.",
          cue: "write:3",
        },
        {
          say: "Then the drawing with its three angles, and the formula.",
          cue: "write:4",
        },
        {
          say: "For the proof, close the triangle and use the law of sines. It matters because it finds two unknown forces without components.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const mass = rand.of([20, 35, 60, 80]);
    const load = rand.of([80, 120, 200, 240]);
    const alpha = rand.of([150, 135, 120]);
    const pull = load * sin(alpha);
    const wide = rand.of([60, 90, 100]);
    const lamp = rand.of([50, 90, 140]);
    const each = (lamp * sin(180 - wide / 2)) / sin(wide);
    return [
      number(
        `A machine has a mass of ${mass} kg. How big is its weight? Use $g = 9.81$ m/s².`,
        mass * 9.81,
        "N",
        `$W = mg = ${mass} \\times 9.81 = ${tidy(mass * 9.81, 2)}$ N.`,
        1,
      ),
      sort(
        rand,
        "Which part of mechanics answers it?",
        {
          Statics: [
            "The pull in a rope that holds a still crate",
            "The force in each bar of a bridge",
          ],
          Kinematics: ["How far a car gets in 5 s at 20 m/s"],
          Kinetics: ["The force that gives a car 2 m/s²"],
        },
        "Statics: forces, but no change of motion. Kinematics: motion without its cause. Kinetics: forces and the motion they give.",
      ),
      choice(
        rand,
        "Which quantity has the same dimension as a moment?",
        ["Work", "Power", "Pressure", "Momentum"],
        "A moment is a force times a distance, and so is work: $ML^2T^{-2}$ for both. Power has one more $T^{-1}$.",
      ),
      number(
        `Three forces P, Q and R hold a point in balance. R = ${load} N. The angle between P and Q is 90°, and the angle between Q and R is ${alpha}°. How big is P?`,
        pull,
        "N",
        `$P$ belongs to the angle between $Q$ and $R$: $P = \\dfrac{${load} \\times \\sin ${alpha}^\\circ}{\\sin 90^\\circ} = ${tidy(pull)}$ N.`,
      ),
      choice(
        rand,
        "P, Q and R are in balance at one point. Which angle belongs to P in Lami's theorem?",
        [
          "The angle between Q and R",
          "The angle between P and Q",
          "The angle between P and the horizontal",
          "The angle between P and R",
        ],
        "In the triangle of forces, this angle lies opposite to the side P.",
      ),
      number(
        `A lamp of ${lamp} N hangs from two equal strings, with an angle of ${wide}° between them. How big is the pull in each string?`,
        each,
        "N",
        `Each string makes $180^\\circ - ${wide / 2}^\\circ = ${180 - wide / 2}^\\circ$ with the weight. So $T = \\dfrac{${lamp} \\sin ${180 - wide / 2}^\\circ}{\\sin ${wide}^\\circ} = ${tidy(each)}$ N.`,
      ),
      choice(
        rand,
        "A rope pulls a rigid box at its front. You hold the rope one metre further along, with the same force. What changes for the box?",
        [
          "Nothing, because the line of the force is the same",
          "It moves less, because the force is further away",
          "It turns, because the force has a longer arm",
          "It moves more, because the rope is longer",
        ],
        "This is the principle of transmissibility. A force on a rigid body may act anywhere on its own line.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define engineering mechanics. How does it help to build a robot arm that moves steadily and stops at the right place?",
      guide: [
        [
          1,
          "It is the science that describes and predicts how bodies rest or move under the action of forces",
        ],
        [
          1,
          "Statics gives the joint torques that hold the arm and its load at rest, so that it does not sag. It also gives the forces in the links, so that they are strong and stiff enough",
        ],
        [
          1,
          "Kinematics gives the position and speed of the hand from the joint angles, and kinetics the torque for each acceleration. The controller uses both, so the arm does not shake or overshoot",
        ],
      ],
    }),
    () => ({
      ask: "State and prove Lami's theorem. Why is it useful in engineering mechanics?",
      guide: [
        [
          2,
          "If three forces in one plane act at one point and are in balance, each is proportional to the sine of the angle between the other two: $\\dfrac{P}{\\sin\\alpha} = \\dfrac{Q}{\\sin\\beta} = \\dfrac{R}{\\sin\\gamma}$",
        ],
        [
          1,
          "The drawing: three forces at a point, with α opposite P, β opposite Q and γ opposite R",
        ],
        [
          2,
          "Proof: in balance they close a triangle, whose angles are $180^\\circ - \\alpha$, $180^\\circ - \\beta$ and $180^\\circ - \\gamma$. Use the law of sines, and $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$",
        ],
        [
          1,
          "Use: with one known force and the angles it gives the other two at once, such as in cables, hooks and cranes",
        ],
      ],
      figure: {
        label: "Three forces P, Q and R in balance at one point.",
        draw: three,
      },
    }),
  ],
  past: {
    test: ["eeded783-df9e-4df8-86bb-bb1191bf4632"],
    final: ["ee7c5e1c-1f2a-45fa-bb62-2aaf6eb4fc80"],
  },
};
export default lesson;
