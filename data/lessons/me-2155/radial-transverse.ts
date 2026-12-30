import { arrow, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { curve, square } from "./parts-dynamics";
import { arc, cos, force, name, sin, tidy, toward } from "./parts-statics";

/** A plane that a radar at O follows. */
const [px, py] = toward(110, 340, 35, 300);
const polar = [
  arrow(110, 340, 480, 340, { tone: "soft" }),
  text(92, 356, "O", { at: "end" }),
  dot(110, 340),
  path(`M374 336Q350 250 ${px.toFixed(1)} ${py.toFixed(1)}Q362 86 404 -4`, {
    tone: "soft",
    dashed: true,
  }),
  line(110, 340, px, py, { part: "r" }),
  text(214, 236, "r", { part: "r", at: "end" }),
  arc(110, 340, 96, 0, 35, { part: "theta" }),
  text(224, 306, "θ", { part: "theta" }),
  dot(px, py),
  force(px, py, 35, 130, { part: "units", tone: "action", only: true }),
  name(...toward(px, py, 35, 130), 35, 22, "e_r", {
    part: "units",
    tone: "action",
    only: true,
  }),
  force(px, py, 125, 130, { part: "units", tone: "action", only: true }),
  name(...toward(px, py, 125, 130), 125, 26, "e_θ", {
    part: "units",
    tone: "action",
    only: true,
  }),
  square(px, py, 35, { part: "units", only: true }),
  force(px, py, 35, 90, { part: "v", only: true }),
  name(...toward(px, py, 35, 90), 35, 20, "v_r", { part: "v", only: true }),
  force(px, py, 125, 120, { part: "v", only: true }),
  name(...toward(px, py, 125, 120), 160, 18, "v_θ", { part: "v", only: true }),
  arrow(
    px,
    py,
    px + 90 * cos(35) + 120 * cos(125),
    py - 90 * sin(35) - 120 * sin(125),
    {
      part: "v",
      tone: "action",
      only: true,
    },
  ),
  text(374, -2, "v", { part: "v", tone: "action", only: true, at: "start" }),
];

/** An ellipse with the centre of the force in one focus. */
const oval = (
  focus: number,
  y: number,
  near: number,
  far: number,
  from: number,
  to: number,
  look = {},
) => {
  const p = (2 * near * far) / (near + far);
  const e = (far - near) / (far + near);
  const points = Array.from({ length: 73 }, (_, i) => {
    const angle = from + ((to - from) * i) / 72;
    return toward(focus, y, angle, p / (1 + e * cos(angle)));
  });
  return curve(points, look);
};
const [mx, my] = toward(
  250,
  300,
  52,
  (2 * 150 * 420) / 570 / (1 + (270 / 570) * cos(52)),
);
const central = [
  oval(250, 300, 150, 420, -12, 128, { part: "path", tone: "soft" }),
  arrow(250, 300, 560, 300, { tone: "soft" }),
  dot(250, 300),
  text(232, 318, "O", { at: "end" }),
  line(250, 300, mx, my, { part: "r", dashed: true }),
  text(272, 226, "r", { part: "r", at: "end" }),
  arc(250, 300, 66, 0, 52, { part: "theta" }),
  text(336, 270, "θ", { part: "theta" }),
  arrow(mx, my, ...toward(mx, my, 232, 84), { part: "f", tone: "action" }),
  text(354, 226, "F", { part: "f", tone: "action", at: "start" }),
  dot(mx, my, { part: "path f" }),
  text(mx + 18, my - 18, "m", { part: "path f", at: "start" }),
];

/** From 600 km above the ground with 9 km/s: one pixel is 62 km. */
const orbit = [
  oval(448, 205, 112.4, 274.2, 0, 360, { part: "path" }),
  circle(448, 205, 102.7, [], { part: "earth", tone: "soft" }),
  text(448, 262, "Earth", { part: "earth", tone: "soft" }),
  dot(448, 205),
  line(448, 205, 560, 205, { part: "a", dashed: true }),
  text(506, 178, "r_A", { part: "a" }),
  dot(560.4, 205, { part: "a" }),
  text(580, 218, "A", { part: "a", at: "start" }),
  arrow(560.4, 200, 560.4, 90, { part: "a", tone: "action" }),
  text(580, 110, "v_A", { part: "a", tone: "action", at: "start" }),
  line(448, 205, 174, 205, { part: "b", dashed: true }),
  text(262, 178, "r_B", { part: "b" }),
  dot(173.8, 205, { part: "b" }),
  text(156, 192, "B", { part: "b", at: "end" }),
  arrow(173.8, 210, 173.8, 255, { part: "b", tone: "action" }),
  text(156, 246, "v_B", { part: "b", tone: "action", at: "end" }),
];

const earth = 9.81 * 6.37e6 ** 2;

const lesson: Lesson = {
  id: "radial-transverse",
  course: "ME 2155",
  title: "Radial and transverse components, and orbits",
  topics: [
    "Radial and transverse components",
    "Radial and transverse component of motion",
  ],
  asked:
    "In the finals of 2018, 2019, 2020, 2022 and 2025, for 5 or 6 marks each. Twice it was the proof of the path under a central force, and three times a satellite or a space vehicle.",
  recap: "write",
  stages: {
    polar: {
      label:
        "A point at the distance r from O. The line to it makes the angle theta with a fixed line. The direction e r points away from O, and e theta stands at a right angle to it.",
      draw: polar,
    },
    terms: {
      head: ["", "along $r$", "across $r$"],
      rows: [
        ["$v$", "$\\dot r$", "$r\\dot\\theta$"],
        [
          "$a$",
          "$\\ddot r - r\\dot\\theta^2$",
          "$r\\ddot\\theta + 2\\dot r\\dot\\theta$",
        ],
      ],
    },
    central: {
      label:
        "A body m moves on a curve around O. The force F on it points to O at every moment.",
      draw: central,
    },
    proof: {
      steps: [
        "$F_\\theta = 0$, so $r^2\\dot\\theta = h$",
        "$u = \\dfrac1r$, so $\\dot\\theta = hu^2$",
        "$\\dot r = \\dfrac{dr}{d\\theta}\\,\\dot\\theta = -h\\,\\dfrac{du}{d\\theta}$",
        "$\\ddot r = -h^2u^2\\,\\dfrac{d^2u}{d\\theta^2}$",
        "$-F = m(\\ddot r - r\\dot\\theta^2)$",
        "$\\dfrac{d^2u}{d\\theta^2} + u = \\dfrac{F}{mh^2u^2}$",
      ],
    },
    orbit: {
      label:
        "An ellipse around the Earth, which lies in one focus. A is the nearest point, where the satellite is fast. B is the farthest point, where it is slow.",
      draw: orbit,
    },
    write: {
      steps: [
        "$a_r = \\ddot r - r\\dot\\theta^2, \\ a_\\theta = r\\ddot\\theta + 2\\dot r\\dot\\theta$",
        "Central force: $r^2\\dot\\theta = h$",
        "Path: $u = 1/r$, and time has to go",
        "Orbit: $h = r_Av_A$, with $r$ from the centre",
        "$\\dfrac{1}{r_A} + \\dfrac{1}{r_B} = \\dfrac{2GM}{h^2}, \\ GM = gR^2$",
        "$T = \\dfrac{\\pi(r_A + r_B)\\sqrt{r_Ar_B}}{h}$",
      ],
    },
  },
  scenes: [
    {
      id: "polar",
      title: "Distance and direction",
      lines: [
        {
          say: "A radar does not measure x and y. It measures how far away a plane is, and in which direction. So here we use r and theta.",
          cue: "polar:r,theta",
        },
        {
          say: "Two directions belong to them. Radial means away from O. Transverse is at a right angle to it, the way theta grows.",
          cue: "polar:units,r,theta",
        },
        {
          say: "The velocity has a part in each. One because the distance grows, and one because the line turns.",
          cue: "polar:v,r,theta",
          formula: "v_r = \\dot r \\qquad v_\\theta = r\\dot\\theta",
        },
        {
          say: "The acceleration has two terms in each direction, because the directions themselves turn too. Learn this row by heart.",
          cue: "terms",
          formula: "",
        },
      ],
      stop: {
        question:
          "An arm turns at a steady 2 rad/s. A collar slides outwards on it at a steady 3 m/s. How big is $a_\\theta$?",
        say: "An arm turns at a steady two radians per second. A collar slides outwards on it at a steady three metres per second. How big is its transverse acceleration?",
        choices: ["0", "6 m/s²", "12 m/s²", "18 m/s²"],
        answer: 2,
        because:
          "$\\ddot\\theta = 0$, but $2\\dot r\\dot\\theta = 2 \\times 3 \\times 2 = 12$ m/s² is left. The farther out the collar gets, the faster it has to move sideways.",
      },
    },
    {
      id: "central",
      title: "A force to one centre",
      lines: [
        {
          say: "Now take a force that always points to one centre O, such as gravity on a satellite. It has no part across r.",
          cue: "central:f,r,theta,path",
          formula: "F_\\theta = 0",
        },
        {
          say: "So the transverse acceleration is zero. Multiply it by r, and you see the derivative of one product.",
          cue: "central:r,theta,path",
          formula:
            "r\\,a_\\theta = \\dfrac{d}{dt}\\left(r^2\\dot\\theta\\right) = 0",
        },
        {
          say: "This product never changes. We call it h. It is the angular momentum of each kilogram.",
          cue: "central:r,theta,path",
          formula: "r^2\\dot\\theta = h",
        },
      ],
      stop: {
        question: "Why does h stay the same under a central force?",
        choices: [
          "The speed of the body stays the same",
          "The force has no moment about O",
          "The force stays the same",
          "The distance to O stays the same",
        ],
        answer: 1,
        because:
          "The line of the force goes through O. Without a moment about O, the angular momentum about O can't change. Speed, force and distance all change on an ellipse.",
      },
    },
    {
      id: "proof",
      title: "The equation of the path",
      lines: [
        {
          say: "Which path does the body follow? That is the usual proof. We want r from theta, so the time has to go.",
          cue: "proof:1",
        },
        {
          say: "The trick is u, one over r. Then theta dot is h times u squared.",
          cue: "proof:2",
        },
        {
          say: "The chain rule turns a derivative by time into one by theta. All the u squared cancel.",
          cue: "proof:3",
        },
        {
          say: "Do the same once more for the second derivative. This time u squared stays.",
          cue: "proof:4",
        },
        {
          say: "Then write Newton's law along r. The force points to O, so it gets a minus.",
          cue: "proof:5",
        },
        {
          say: "Put everything in, and divide by minus m, h squared, u squared. This is the equation of the path.",
          cue: "proof:6",
        },
      ],
    },
    {
      id: "orbit",
      title: "Satellites",
      lines: [
        {
          say: "For gravity the right side is a constant. So the path is an ellipse, with the Earth in one focus. Only a very fast body never comes back.",
          cue: "orbit:path,earth",
          formula: "u = \\dfrac{GM}{h^2} + C\\cos\\theta",
        },
        {
          say: "At the nearest point A and at the farthest point B, the velocity is at a right angle to r. So h is simply r times v.",
          cue: "orbit:a,b,path",
          formula: "h = r_Av_A = r_Bv_B",
        },
        {
          say: "Write the path for A and for B, and add. The cosine is plus one and minus one, so C is gone.",
          cue: "orbit:a,b,path",
          formula: "\\dfrac{1}{r_A} + \\dfrac{1}{r_B} = \\dfrac{2GM}{h^2}",
        },
        {
          say: "The time for one turn is the area of the ellipse, divided by half of h. You know both half axes from A and B.",
          text: "The time for one turn is the area of the ellipse, divided by half of h: $a = \\tfrac12(r_A + r_B)$ and $b = \\sqrt{r_Ar_B}$.",
          cue: "orbit:path",
          formula: "T = \\dfrac{2\\pi ab}{h}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Know the four terms of the acceleration. Everything starts from them.",
          cue: "write:1",
        },
        {
          say: "Central force? Then say why h is constant.",
          cue: "write:2",
        },
        {
          say: "For the path, use u, and turn the derivatives by time into derivatives by theta.",
          cue: "write:3",
        },
        {
          say: "For an orbit, count r from the centre of the Earth. So add its radius to the altitude.",
          cue: "write:4",
        },
        {
          say: "Then one equation gives the other end of the ellipse, and the last one gives the time.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const w = rand.of([2, 3, 5]);
    const slide = rand.of([0.4, 0.6, 1.5]);
    const out = rand.of([0.2, 0.3, 0.5]);
    const t = rand.of([1, 2, 3]);
    const turn = rand.of([0.4, 0.5, 0.8]);
    const r = 1 + 0.5 * t * t;
    const near = rand.of([7000, 7500, 8000]);
    const far = rand.of([14000, 21000, 25000]);
    // The speed that this orbit really has at its nearest point, in km/s.
    const vA = tidy(
      Math.sqrt((2 * earth * far) / (near * (near + far) * 1000)) / 1000,
      2,
    );
    const up = rand.of([300, 800, 2000]);
    const circleV = Math.sqrt(earth / ((6370 + up) * 1000)) / 1000;
    return [
      number(
        `An arm turns at a steady ${w} rad/s. A collar slides outwards on it at a steady ${slide} m/s. How big is its transverse acceleration $a_\\theta$?`,
        2 * slide * w,
        "m/s²",
        `$a_\\theta = r\\ddot\\theta + 2\\dot r\\dot\\theta = 0 + 2 \\times ${slide} \\times ${w} = ${tidy(2 * slide * w)}$ m/s².`,
      ),
      number(
        `An arm turns at a steady ${w} rad/s. A collar slides on it at a steady speed and is now ${out} m from the axis. How big is its acceleration towards the axis?`,
        out * w * w,
        "m/s²",
        `$a_r = \\ddot r - r\\dot\\theta^2 = 0 - ${out} \\times ${w}^2 = -${tidy(out * w * w, 2)}$ m/s². The minus means: towards the axis.`,
      ),
      number(
        `A point moves with $r = 1 + 0.5t^2$ m and $\\theta = ${turn}t$ rad. How fast is it at t = ${t} s?`,
        Math.hypot(t, r * turn),
        "m/s",
        `$\\dot r = t = ${t}$ m/s, and $r\\dot\\theta = ${r} \\times ${turn} = ${tidy(r * turn, 2)}$ m/s. So $v = \\sqrt{${t}^2 + ${tidy(r * turn, 2)}^2} = ${tidy(Math.hypot(t, r * turn), 2)}$ m/s.`,
      ),
      number(
        `The nearest point of an orbit is ${near} km from the centre of the Earth, and the farthest ${far} km. The satellite passes the nearest point with ${vA} km/s. How fast is it at the farthest?`,
        (near * vA) / far,
        "km/s",
        `$r_Av_A = r_Bv_B$, because $r^2\\dot\\theta$ is constant. So $v_B = ${near} \\times ${vA}/${far} = ${tidy((near * vA) / far, 2)}$ km/s.`,
      ),
      number(
        `How fast is a satellite on a circle ${up} km above the ground? Take $R = 6370$ km and $g = 9.81$ m/s² on the ground.`,
        circleV,
        "km/s",
        `Gravity is the normal force: $GM/r^2 = v^2/r$ with $GM = gR^2$. So $v = \\sqrt{gR^2/r}$ with $r = ${6370 + up}$ km, which is ${tidy(circleV, 2)} km/s.`,
      ),
      order(
        rand,
        "You prove the equation of the path under a central force. Put the steps in order.",
        [
          "No force across r, so $r^2\\dot\\theta = h$",
          "Set $u = 1/r$, so $\\dot\\theta = hu^2$",
          "Write $\\dot r$ and $\\ddot r$ with derivatives by $\\theta$",
          "Put them into $-F = m(\\ddot r - r\\dot\\theta^2)$",
          "Divide by $-mh^2u^2$",
        ],
        "First h, because it turns time into theta. Newton's law along r comes only when everything is written with u.",
      ),
      choice(
        rand,
        "Where on its ellipse is a satellite fastest?",
        [
          "At the point nearest to the Earth",
          "At the point farthest from the Earth",
          "Where it crosses the short axis",
          "It has the same speed everywhere",
        ],
        "$r^2\\dot\\theta$ is constant, and at both ends that is $rv$. So the smallest r has the biggest v. Gravity also speeds it up all the way down.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "A particle of mass m moves under a force F that always points to a fixed centre O. Prove that its path satisfies $\\dfrac{d^2u}{d\\theta^2} + u = \\dfrac{F}{mh^2u^2}$, where $u = 1/r$. Say what h is.",
      guide: [
        [
          1,
          "Figure with r, θ and F, and Newton’s law: $-F = m(\\ddot r - r\\dot\\theta^2)$ and $0 = m(r\\ddot\\theta + 2\\dot r\\dot\\theta)$",
        ],
        [
          1,
          "The second one is $\\dfrac1r\\dfrac{d}{dt}(r^2\\dot\\theta) = 0$, so $r^2\\dot\\theta = h$ is constant: the angular momentum per unit mass",
        ],
        [1, "$u = 1/r$, so $\\dot\\theta = h/r^2 = hu^2$"],
        [
          1,
          "$\\dot r = \\dfrac{dr}{du}\\dfrac{du}{d\\theta}\\dot\\theta = -\\dfrac{1}{u^2}\\dfrac{du}{d\\theta}\\,hu^2 = -h\\dfrac{du}{d\\theta}$",
        ],
        [
          1,
          "$\\ddot r = \\dfrac{d\\dot r}{d\\theta}\\dot\\theta = -h^2u^2\\dfrac{d^2u}{d\\theta^2}$",
        ],
        [
          1,
          "$-F = m\\left(-h^2u^2\\dfrac{d^2u}{d\\theta^2} - \\dfrac1u h^2u^4\\right)$. Divide by $-mh^2u^2$",
        ],
      ],
    }),
    (rand) => {
      const up = rand.of([400, 600, 900]);
      const v = rand.of([8600, 9000, 9400]);
      const rA = (6370 + up) * 1000;
      const h = rA * v;
      const rB = 1 / ((2 * earth) / (h * h) - 1 / rA);
      const [a, b] = [(rA + rB) / 2, Math.sqrt(rA * rB)];
      const time = (2 * Math.PI * a * b) / h;
      return {
        ask: `A satellite is launched parallel to the surface of the Earth with ${v} m/s, ${up} km above the ground. Find (i) the greatest altitude that it reaches, (ii) the time for one turn. $R = 6370$ km and $g = 9.81$ m/s².`,
        guide: [
          [
            1,
            `$GM = gR^2 = ${tidy(earth / 1e12)} \\times 10^{12}$ m³/s² and $r_A = 6370 + ${up} = ${6370 + up}$ km`,
          ],
          [1, `$h = r_Av_A = ${tidy(h / 1e9, 2)} \\times 10^9$ m²/s`],
          [
            1.5,
            `$\\dfrac{1}{r_A} + \\dfrac{1}{r_B} = \\dfrac{2GM}{h^2}$, so $r_B = ${Math.round(rB / 1e4) * 10}$ km`,
          ],
          [
            0.5,
            `(i) The altitude is $r_B - R = ${Math.round((rB - 6.37e6) / 1e4) * 10}$ km`,
          ],
          [
            1,
            `$a = \\tfrac12(r_A + r_B) = ${Math.round(a / 1e4) * 10}$ km and $b = \\sqrt{r_Ar_B} = ${Math.round(b / 1e4) * 10}$ km`,
          ],
          [
            1,
            `(ii) $T = 2\\pi ab/h = ${Math.round(time / 10) * 10}$ s, which is ${tidy(time / 3600, 2)} h`,
          ],
        ],
        figure: {
          label:
            "An ellipse around the Earth. The satellite starts at A, the nearest point, and is farthest away at B.",
          draw: orbit,
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "4ec1217b-d8a5-48c2-a40b-ad1dc3ac2c1d",
      "a7a62038-a956-445f-b8ec-9ee1007ab75e",
      "68d4f88f-3fe5-4a90-a212-3b48d4027af8",
    ],
  },
};
export default lesson;
