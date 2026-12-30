import {
  arrow,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { blob, disc, equals, square } from "./parts-dynamics";
import {
  arc,
  bar,
  force,
  name,
  push,
  sin,
  span,
  surface,
  tan,
  tidy,
  toward,
  turn,
} from "./parts-statics";

const outside = (x: number, y: number, look: Look) => [
  push(x - 84, y - 48, -35, 70, look),
  text(x - 134, y - 122, "F_1", look),
  force(x + 96, y - 34, 32, 62, look),
  text(x + 146, y - 94, "F_2", look),
  push(x - 10, y + 92, 90, 74, look),
  text(x + 6, y + 148, "F_3", { ...look, at: "start" }),
];

/** The line of m a, and a point A at the distance d from it. */
const foot = toward(490, 190, 22, 60);
const about = toward(...foot, 112, 90);

const pair = [
  blob(152, 190, { part: "free" }),
  text(166, 206, "G", { part: "free", at: "start" }),
  outside(152, 190, { part: "free" }),
  text(152, 384, "outside forces", { part: "free" }),
  equals(338, 190),
  blob(490, 190, { part: "body" }),
  text(498, 218, "G", { part: "body", at: "start" }),
  force(490, 190, 22, 134, { part: "ma", tone: "action" }),
  text(618, 118, "mā", { part: "ma", tone: "action" }),
  turn(490, 190, 42, 100, 260, { part: "couple", tone: "action" }),
  text(436, 190, "Īα", { part: "couple", tone: "action", at: "end" }),
  text(490, 384, "what they do", { part: "body" }),
  dot(...about, { part: "arm", only: true }),
  text(about[0] - 24, about[1] - 6, "A", { part: "arm", only: true }),
  line(...about, ...foot, { part: "arm", only: true, dashed: true }),
  square(...foot, 112, { part: "arm", only: true }),
  text(514, 134, "d", { part: "arm", only: true, at: "end" }),
];

const inertia = [
  blob(330, 190),
  text(330, 164, "G"),
  outside(330, 190, {}),
  force(330, 190, 202, 150, { part: "ma", tone: "action", dashed: true }),
  text(176, 250, "−mā", { part: "ma", tone: "action", at: "end" }),
  turn(330, 190, 34, 60, -110, {
    part: "couple",
    tone: "action",
    dashed: true,
  }),
  text(372, 206, "−Īα", { part: "couple", tone: "action", at: "start" }),
];

/** The hanging rod: 8 pixels for a newton along x. */
const rod = [
  bar(190, 66, 190, 334, 26),
  dot(190, 80, { part: "a" }),
  text(166, 80, "A", { part: "a", at: "end" }),
  arrow(203, 80, 243, 80, { part: "ax" }),
  text(256, 80, "A_x", { part: "ax", at: "start" }),
  arrow(190, 62, 190, 4, { part: "ay" }),
  text(206, 18, "A_y", { part: "ay", at: "start" }),
  dot(190, 200, { part: "w" }),
  arrow(190, 200, 190, 292, { part: "w" }),
  text(166, 262, "W", { part: "w", at: "end" }),
  arrow(203, 320, 283, 320, { part: "p" }),
  text(296, 320, "P", { part: "p", at: "start" }),
  span(106, 80, 106, 320, "L", { part: "a", other: true }),
  equals(350, 200),
  bar(470, 66, 470, 334, 26),
  dot(470, 80),
  text(446, 80, "A", { at: "end" }),
  dot(470, 200),
  text(488, 226, "G", { at: "start" }),
  arrow(470, 200, 590, 200, { part: "ma", tone: "action" }),
  text(602, 200, "mā", { part: "ma", tone: "action", at: "start" }),
  turn(470, 200, 44, 110, 250, { part: "couple", tone: "action" }),
  text(416, 200, "Īα", { part: "couple", tone: "action", at: "end" }),
  line(486, 80, 560, 80, { part: "ma", tone: "soft" }),
  span(546, 80, 546, 197, "L/2", { part: "ma" }),
];

const slope = 25;
const wheel = (x: number, y: number) => toward(x, y, 90 - slope, 74);
const [lx, ly] = [180, 246];
const [rx, ry] = [484, 246];
const [ox, oy] = wheel(lx, ly);
const [qx, qy] = wheel(rx, ry);
const [ex, ey] = toward(lx, ly, -slope, 190);
/** A disc that rolls down a slope, and what the forces do. */
const rolling = [
  line(...toward(lx, ly, 180 - slope, 150), ex, ey, { tone: "soft" }),
  line(ex, ey, ex - 124, ey, { tone: "soft" }),
  arc(ex, ey, 74, 180 - slope, 180),
  text(ex - 94, ey - 21, "θ", { small: true }),
  disc(ox, oy, 74, { part: "disc" }),
  force(ox, oy, -90, 138, { part: "w" }),
  text(ox - 14, oy + 122, "W", { part: "w", at: "end" }),
  dot(lx, ly, { part: "c" }),
  text(lx - 32, ly + 26, "C", { part: "c", at: "end" }),
  push(lx, ly, 90 - slope, 96, { part: "n" }),
  name(...toward(lx, ly, 270 - slope, 96), 200, 16, "N", { part: "n" }),
  force(lx, ly, 180 - slope, 84, { part: "f", tone: "action" }),
  name(...toward(lx, ly, 180 - slope, 84), 100, 26, "F", {
    part: "f",
    tone: "action",
  }),
  equals(384, 180),
  line(...toward(rx, ry, 180 - slope, 80), ...toward(rx, ry, -slope, 150), {
    tone: "soft",
  }),
  disc(qx, qy, 74, { part: "body" }),
  force(qx, qy, -slope, 96, { part: "ma", tone: "action" }),
  text(...toward(qx, qy, -12, 106), "mā", {
    part: "ma",
    tone: "action",
    at: "start",
  }),
  turn(qx, qy, 40, 200, 60, { part: "couple", tone: "action" }),
  text(qx, qy - 100, "Īα", { part: "couple", tone: "action" }),
];

/** The two questions. */
const hinge: Draw = [
  surface(260, 50, 140, 50, { tone: "soft" }),
  path("M200 80l-18 -30h36z"),
  bar(200, 80, 200, 340, 18),
  dot(200, 80),
  text(166, 90, "A", { at: "end" }),
  text(200, 370, "B"),
  arrow(300, 280, 212, 280),
  text(314, 280, "P", { at: "start" }),
  line(220, 80, 420, 80, { tone: "soft" }),
  span(400, 80, 400, 280, "h"),
  span(100, 80, 100, 340, "L", { other: true }),
];
const cord: Draw = [
  surface(60, 350, 580, 350, { tone: "soft" }),
  disc(260, 240, 110),
  line(260, 240, ...toward(260, 240, 215, 110)),
  text(222, 246, "r", { at: "end" }),
  arrow(260, 130, 460, 130),
  text(474, 130, "P", { at: "start" }),
  text(276, 226, "G", { at: "start" }),
  text(260, 322, "C"),
];

const lesson: Lesson = {
  id: "rigid-body-kinetics",
  course: "ME 2155",
  title: "Forces on a rigid body in motion",
  topics: [
    "Plane motion of rigid bodies",
    "Angular momentum and Alembert’s principle",
    "Inertial force and inertia torque",
  ],
  asked:
    "Two questions in the final of 2016 and one in 2017, for 6 marks each: a rod on a hinge that is pushed, and a body that rolls.",
  recap: "write",
  stages: {
    pair: {
      label:
        "Left: a body with the outside forces F1, F2 and F3. Right, after an equals sign: the same body with m times a at its mass centre G and a couple I times alpha. The line of m times a passes a point A at the distance d.",
      draw: pair,
    },
    inertia: {
      label:
        "The body with its outside forces. At G, two dashed arrows are added: minus m a, and a couple minus I alpha.",
      draw: inertia,
    },
    rod: {
      label:
        "Left: a hanging rod with the hinge forces Ax and Ay, its weight W and the push P at the lower end. Right: the same rod with m a at G to the right, and I alpha counterclockwise.",
      draw: rod,
    },
    rolling: {
      label:
        "Left: a disc on a slope with its weight W, the push N of the slope and the friction F up the slope, both at C. Right: the disc with m a down the slope and I alpha clockwise.",
      draw: rolling,
    },
    write: {
      steps: [
        "Two pictures: the forces $=$ $m\\bar a$ at G and $\\bar I\\alpha$",
        "The link: $\\bar a = r\\alpha$ or $\\bar a = \\tfrac L2\\alpha$",
        "Moments about the hinge, or about C",
        "$\\Sigma F_x = m\\bar a_x$ and $\\Sigma F_y = m\\bar a_y$",
        "It rolls only if $F \\le \\mu_sN$",
      ],
    },
  },
  scenes: [
    {
      id: "laws",
      title: "Two laws for one body",
      lines: [
        {
          say: "A rigid body can move along and turn at the same time. The sum of the forces moves its mass centre, G.",
          cue: "pair:free,body,ma",
          formula: "\\Sigma\\vec F = m\\vec{\\bar a}",
        },
        {
          say: "The moments of the forces about G turn it. The bar means: measured at the mass centre.",
          cue: "pair:free,body,couple",
          formula: "\\Sigma M_G = \\bar I\\alpha",
        },
        {
          say: "This comes from the angular momentum, which is I times omega. Its rate of change is the sum of the moments.",
          cue: "pair:body,couple",
          formula: "H_G = \\bar I\\omega, \\quad \\Sigma M_G = \\dot H_G",
        },
      ],
    },
    {
      id: "alembert",
      title: "The principle of D'Alembert",
      lines: [
        {
          say: "Put both in one picture. All outside forces together do the same as m times a at G, and a couple I times alpha.",
          cue: "pair",
          formula: "",
        },
        {
          say: "So you may take moments about any point, not only G. But then m times a has a moment too, with its arm d.",
          cue: "pair:free,body,ma,couple,arm",
          formula: "\\Sigma M_A = \\bar I\\alpha + m\\bar ad",
        },
        {
          say: "Or turn both around, and add them to the forces. They are called the inertial force and the inertia torque. Now everything is in equilibrium, as in statics.",
          cue: "inertia",
          formula:
            "\\Sigma\\vec F - m\\vec{\\bar a} = 0, \\ \\Sigma M_G - \\bar I\\alpha = 0",
        },
      ],
      stop: {
        question: "Where does the inertial force act, and which way?",
        choices: [
          "At G, along the acceleration of G",
          "At the hinge, against the acceleration",
          "At G, against the acceleration of G",
          "At G, against the velocity of G",
        ],
        answer: 2,
        because:
          "It is $-m\\bar a$ at the mass centre. It looks at the acceleration, not at the velocity: a body that slows down has an inertial force in the direction of motion.",
      },
    },
    {
      id: "rod",
      title: "A rod on a hinge",
      lines: [
        {
          say: "A rod hangs at rest from a hinge. A push of ten newtons at its lower end starts to turn it.",
          cue: "rod:p,a,w,ax,ay",
          formula: "m = 3\\ \\text{kg}, \\quad L = 1.2\\ \\text{m}",
        },
        {
          say: "G goes on a circle around the hinge. There is no speed yet, so its acceleration is only along this circle.",
          cue: "rod:ma,couple",
          formula:
            "\\bar a = \\tfrac L2\\alpha, \\quad \\bar I = \\tfrac1{12}mL^2",
        },
        {
          say: "Take moments about A. The two hinge forces and the weight pass through it, so they drop out.",
          cue: "rod:a,p,ma,couple",
          formula:
            "PL = \\bar I\\alpha + m\\bar a\\tfrac L2 = \\tfrac13mL^2\\alpha",
        },
        {
          say: "Put in the numbers. The angular acceleration is counterclockwise, and it gives the acceleration of G.",
          cue: "rod:p,ma,couple",
          formula:
            "\\alpha = 8.33\\ \\text{rad/s}^2, \\ \\bar a = 5\\ \\text{m/s}^2",
        },
        {
          say: "Now the forces along x. The push is not enough for this, so the hinge has to help in the same direction.",
          cue: "rod:ax,p,ma",
          formula: "A_x + 10 = 3(5) \\;\\Rightarrow\\; A_x = 5\\ \\text{N}",
        },
      ],
    },
    {
      id: "rolling",
      title: "Rolling down a slope",
      lines: [
        {
          say: "A disc rolls down a slope and does not slip. So a bar is r times alpha. And the friction points up the slope, because only it can turn the disc.",
          cue: "rolling:f,disc,body,ma,couple",
          formula: "\\bar a = r\\alpha, \\quad \\bar I = \\tfrac12mr^2",
        },
        {
          say: "Take moments about the contact point C. The friction and N drop out.",
          cue: "rolling:c,w,disc,body,ma,couple",
          formula: "mgr\\sin\\theta = \\bar I\\alpha + m\\bar ar",
        },
        {
          say: "Its acceleration is one third less than that of a block without friction.",
          cue: "rolling:ma,body",
          formula: "\\bar a = \\tfrac23g\\sin\\theta",
        },
        {
          say: "The forces along the slope give the friction. It can't be more than mu times N. So on a steep slope, the disc slips.",
          cue: "rolling:f,n,c",
          formula:
            "F = \\tfrac13mg\\sin\\theta \\;\\Rightarrow\\; \\mu_s \\ge \\tfrac13\\tan\\theta",
        },
      ],
      stop: {
        question:
          "A disc and a thin ring roll down the same slope without slipping. Which one is faster?",
        say: "A disc and a thin ring roll down the same slope without slipping. Which one is faster?",
        choices: [
          "The heavier one",
          "The disc",
          "The ring",
          "Neither: they arrive together",
        ],
        answer: 1,
        because:
          "The ring has all its mass at the rim, so $\\bar I = mr^2$ and it is harder to turn: $\\bar a = \\tfrac12g\\sin\\theta$. The disc has $\\tfrac23g\\sin\\theta$. The mass doesn't matter.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw both pictures, with an equals sign between them.",
          cue: "write:1",
        },
        {
          say: "Write how the acceleration of G and alpha belong together.",
          cue: "write:2",
        },
        {
          say: "Choose a moment centre where unknown forces drop out.",
          cue: "write:3",
        },
        {
          say: "The forces come last.",
          cue: "write:4",
        },
        {
          say: "And check at the end that the body really rolls.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([2, 4, 6]);
    const long = rand.of([0.8, 1, 1.5]);
    const far = rand.of([0.25, 0.75]);
    const p = rand.of([12, 18, 30]);
    const [body, a, part] = rand.of([
      ["solid ball", 5 / 7, "\\tfrac25"],
      ["solid disc", 2 / 3, "\\tfrac12"],
      ["thin ring", 1 / 2, "1"],
    ] as [string, number, string][]);
    const theta = rand.of([15, 20, 30]);
    const steep = rand.of([25, 35, 40]);
    const rotor = rand.of([12, 20, 35]);
    const k = rand.of([0.12, 0.18, 0.25]);
    const n = rand.of([900, 1500, 3000]);
    const t = rand.of([4, 6, 10]);
    const alpha = (n * 2 * Math.PI) / 60 / t;
    const drum = rand.of([6, 10, 16]);
    const load = rand.of([2, 5, 9]);
    return [
      number(
        `A slender rod of ${m} kg and ${long} m hangs at rest from a hinge at its upper end. A level force of ${p} N now acts ${tidy(far * long, 3)} m below the hinge. How big is the angular acceleration of the rod?`,
        (p * far * long) / ((m * long * long) / 3),
        "rad/s²",
        `Moments about the hinge: $${p} \\times ${tidy(far * long, 3)} = \\tfrac13mL^2\\alpha = ${tidy((m * long * long) / 3, 3)}\\alpha$, so $\\alpha = ${tidy((p * far * long) / ((m * long * long) / 3), 2)}$ rad/s².`,
      ),
      number(
        `A ${body} rolls without slipping down a slope of ${theta}°. What is the acceleration of its centre? Use $g = 9.81$ m/s².`,
        a * 9.81 * sin(theta),
        "m/s²",
        `$\\bar I = ${part === "1" ? "" : part}mr^2$. Moments about the contact point: $mgr\\sin\\theta = (${part} + 1)mr\\bar a$. So $\\bar a = ${tidy(a, 3)}g\\sin ${theta}^\\circ = ${tidy(a * 9.81 * sin(theta), 2)}$ m/s².`,
      ),
      number(
        `What is the smallest $\\mu_s$ with which a solid disc rolls down a slope of ${steep}° without slipping?`,
        tan(steep) / 3,
        "",
        `$F = \\tfrac13mg\\sin\\theta$ and $N = mg\\cos\\theta$. So $\\mu_s \\ge \\tfrac13\\tan ${steep}^\\circ = ${tidy(tan(steep) / 3, 3)}$.`,
      ),
      number(
        `A rotor of ${rotor} kg has a radius of gyration of ${tidy(k * 1000)} mm. It speeds up evenly from rest to ${n} r/min in ${t} s. How big is its inertia torque?`,
        rotor * k * k * alpha,
        "N·m",
        `$\\bar I = mk^2 = ${tidy(rotor * k * k, 3)}$ kg·m² and $\\alpha = ${tidy(alpha, 2)}$ rad/s². So $\\bar I\\alpha = ${tidy(rotor * k * k * alpha, 2)}$ N·m, against $\\alpha$.`,
      ),
      number(
        `A cord is wound around a solid drum of ${drum} kg, which turns freely on its axle. A block of ${load} kg hangs from the cord and is let go. How big is its acceleration? Use $g = 9.81$ m/s².`,
        (load * 9.81) / (load + drum / 2),
        "m/s²",
        `Drum: $Tr = \\tfrac12Mr^2\\alpha$, so $T = \\tfrac12Ma = ${drum / 2}a$. Block: $${load}g - T = ${load}a$. So $a = ${load}g/${load + drum / 2} = ${tidy((load * 9.81) / (load + drum / 2), 2)}$ m/s².`,
      ),
      order(
        rand,
        "These bodies roll down the same slope and never slip. Who arrives first? Start with the fastest.",
        ["A solid ball", "A solid disc", "A hollow, thin ball", "A thin ring"],
        "The nearer the mass is to the centre, the less has to go into turning. $\\bar I/mr^2$ is $\\tfrac25$, $\\tfrac12$, $\\tfrac23$ and 1.",
      ),
      choice(
        rand,
        "A slender rod of the length L hangs from a hinge. Where must you push it, so that the hinge feels no force along the push?",
        [
          "At $\\tfrac23L$ below the hinge",
          "At $\\tfrac12L$, at the mass centre",
          "At L, at the lower end",
          "At $\\tfrac13L$ below the hinge",
        ],
        "Without a hinge force, $P = m\\tfrac L2\\alpha$. Moments about the hinge: $Ph = \\tfrac13mL^2\\alpha$. Divide them: $h = \\tfrac23L$.",
      ),
    ];
  },
  written: [
    (rand) => {
      const m = rand.of([3, 4, 5]);
      const long = rand.of([0.8, 1, 1.2]);
      const far = rand.of([0.5, 0.75]);
      const h = tidy(far * long, 2);
      const p = rand.of([8, 12, 20]);
      const whole = (m * long * long) / 3;
      const alpha = (p * h) / whole;
      const a = (alpha * long) / 2;
      const ax = m * a - p;
      return {
        ask: `The uniform slender rod AB has a mass of ${m} kg and the length L = ${long} m. It hangs at rest from a hinge at A. A level force P = ${p} N is applied at h = ${h} m. Find the angular acceleration of the rod and the components of the reaction at A.`,
        guide: [
          [
            1.5,
            "Two diagrams: P, W, $A_x$ and $A_y$ on the rod $=$ $m\\bar a$ to the left at G and $\\bar I\\alpha$ clockwise",
          ],
          [
            1,
            `At rest $\\omega = 0$, so $\\bar a = \\tfrac L2\\alpha$, only level. $\\bar I = \\tfrac1{12}mL^2 = ${tidy((m * long * long) / 12, 4)}$ kg·m²`,
          ],
          [
            1.5,
            `Moments about A: $Ph = \\bar I\\alpha + m\\bar a\\tfrac L2 = \\tfrac13mL^2\\alpha$, so $\\alpha = ${tidy(p * h, 2)}/${tidy(whole, 3)} = ${tidy(alpha, 2)}$ rad/s², clockwise`,
          ],
          [
            1,
            `Plus to the left: $A_x + P = m\\bar a = ${tidy(m * a, 2)}$ N, so $A_x = ${tidy(ax, 2)}$ N. ${ax > 0 ? "It acts to the left, like P" : "The minus says that it acts to the right, against P"}`,
          ],
          [1, `Upright: $A_y - mg = 0$, so $A_y = ${tidy(m * 9.81)}$ N, up`],
        ],
        figure: {
          label:
            "A rod AB of length L hangs from a hinge at A. A level force P pushes it to the left, at the depth h below A.",
          draw: hinge,
        },
      };
    },
    (rand) => {
      const m = rand.of([8, 10, 20]);
      const r = rand.of([0.15, 0.2, 0.3]);
      const p = rand.of([20, 30, 45]);
      const alpha = (4 * p) / (3 * m * r);
      return {
        ask: `A cord is wound around a uniform disc of mass m = ${m} kg and radius r = ${r} m, and pulled by a level force P = ${p} N. The disc starts from rest and rolls without sliding. Find its angular acceleration, the friction force, and the smallest $\\mu_s$ for this motion.`,
        guide: [
          [
            1.5,
            "Two diagrams: P, W, N and F at C $=$ $m\\bar a$ to the right at G and $\\bar I\\alpha$ clockwise",
          ],
          [
            1,
            "It rolls, so $\\bar a = r\\alpha$, and $\\bar I = \\tfrac12mr^2$",
          ],
          [
            1.5,
            `Moments about C: $P(2r) = \\tfrac12mr^2\\alpha + m(r\\alpha)r = \\tfrac32mr^2\\alpha$, so $\\alpha = \\dfrac{4P}{3mr} = ${tidy(alpha, 2)}$ rad/s²`,
          ],
          [
            1,
            `Level: $P + F = mr\\alpha = \\tfrac43P$, so $F = \\tfrac13P = ${tidy(p / 3, 2)}$ N, to the right, like P`,
          ],
          [
            1,
            `$N = mg = ${tidy(m * 9.81)}$ N, so $\\mu_s \\ge F/N = ${tidy(p / 3 / (m * 9.81), 3)}$`,
          ],
        ],
        figure: {
          label:
            "A disc of radius r stands on a floor at C. A cord leaves it at the top and is pulled to the right by P.",
          draw: cord,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "8aba6a36-f772-4bb1-bd54-54e948e7b963",
      "358678ca-1cfa-494e-a276-f3e5deea15b1",
    ],
  },
};
export default lesson;
