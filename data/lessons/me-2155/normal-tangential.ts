import { arrow, circle, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { thrown } from "./parts-dynamics";
import {
  arc,
  cos,
  force,
  sin,
  span,
  surface,
  tidy,
  toward,
} from "./parts-statics";

/** A bend from above, with one car at three moments. */
const onBend = (angle: number, r = 270) => toward(340, 380, angle, r);
const bend = [
  arc(340, 380, 286, 160, 20, { part: "road", tone: "soft" }),
  arc(340, 380, 254, 160, 20, { part: "road", tone: "soft" }),
  [130, 90, 50].map((angle) => [
    dot(...onBend(angle), { part: "car" }),
    force(...onBend(angle), angle - 90, 110, { part: "v", tone: "action" }),
  ]),
  text(424, 80, "v", { part: "v", tone: "action" }),
  force(340, 110, 0, 190, { part: "axes", only: true }),
  text(552, 110, "t", { part: "axes", only: true }),
  force(340, 110, 270, 130, { part: "axes", only: true }),
  text(362, 240, "n", { part: "axes", only: true, at: "start" }),
  dot(340, 380, { part: "rho" }),
  text(318, 372, "C", { part: "rho", at: "end" }),
  line(340, 380, ...onBend(50, 262), { part: "rho", dashed: true }),
  text(456, 290, "ρ", { part: "rho" }),
];

/** The two parts of the acceleration, 90 pixels for one m/s². */
const [px, py] = [230, 110];
const parts = [
  arc(px, py + 420, 420, 114, 48, { part: "road", tone: "soft" }),
  line(px, py, px + 300, py, { tone: "soft", dashed: true }),
  text(px + 322, py, "t", { tone: "soft" }),
  line(px, py, px, py + 250, { tone: "soft", dashed: true }),
  text(px, py + 274, "n", { tone: "soft" }),
  arrow(px, py, px + 135, py, { part: "t" }),
  text(px + 96, py - 34, "a_t", { part: "t" }),
  arrow(px, py, px, py + 152, { part: "n" }),
  text(px - 20, py + 96, "a_n", { part: "n", at: "end" }),
  arrow(px, py, px + 135, py + 152, { part: "a", tone: "action" }),
  text(px + 154, py + 172, "a", { part: "a", tone: "action", at: "start" }),
  line(px + 135, py + 6, px + 135, py + 146, { part: "a", dashed: true }),
  line(px + 6, py + 152, px + 128, py + 152, { part: "a", dashed: true }),
  arc(px, py, 52, 0, -48.4, { part: "phi" }),
  text(px + 72, py + 32, "φ", { part: "phi" }),
  dot(px, py),
];

/** A short piece of the path, and how the velocity turns on it. */
const turning = [
  dot(130, 370, { part: "path" }),
  text(106, 370, "C", { part: "path", at: "end" }),
  line(130, 370, ...toward(130, 370, 78, 280), { part: "path" }),
  line(130, 370, ...toward(130, 370, 48, 280), { part: "path" }),
  arc(130, 370, 280, 78, 48, { part: "path", tone: "action" }),
  arc(130, 370, 84, 48, 78, { part: "path" }),
  text(188, 264, "dθ", { part: "path", small: true }),
  text(146, 200, "ρ", { part: "path", at: "end" }),
  text(276, 86, "ds", { part: "path", tone: "action", at: "start" }),
  arrow(370, 200, 610, 200, { part: "v" }),
  text(530, 168, "v", { part: "v" }),
  force(370, 200, -30, 240, { part: "v" }),
  text(454, 292, "v", { part: "v" }),
  arc(370, 200, 84, -30, 0, { part: "v" }),
  text(464, 224, "dθ", { part: "v", small: true, at: "start" }),
  arrow(610, 204, ...toward(370, 200, -29, 243), {
    part: "dv",
    tone: "action",
  }),
  text(612, 268, "v dθ", { part: "dv", tone: "action", at: "start" }),
];

/** A throw with 8 m/s at 60 degrees, 80 pixels for a metre. */
const high = (8 * sin(60)) ** 2 / 19.62;
const flightTime = (16 * sin(60)) / 9.81;
const start = 340 - 4 * (flightTime / 2) * 80;
const topY = 352 - high * 80;
const rho = (16 / 9.81) * 80;
const ball = (v: string, alpha: string, full = true) => [
  surface(40, 352, 640, 352, { tone: "soft" }),
  thrown(start, 352, 80, [4, 8 * sin(60)], flightTime, { part: "path" }),
  dot(start, 352, { part: "a" }),
  text(start - 18, 326, "A", { part: "a", at: "end" }),
  force(start, 352, 60, 110, { part: "a", tone: "action" }),
  text(start + 26, 240, v, { part: "a", tone: "action", at: "end" }),
  arc(start, 352, 46, 0, 60, { part: "a" }),
  text(start + 58, 326, alpha, { part: "a", small: true, at: "start" }),
  dot(340, topY, { part: "top" }),
  arrow(340, topY, 440, topY, { part: "top", tone: "action" }),
  text(400, topY - 30, "v_x", { part: "top", tone: "action" }),
  full
    ? [
        arc(340, topY + rho, rho, 0, 180, { part: "circle", dashed: true }),
        arrow(340, topY + 6, 340, topY + 76, { part: "g" }),
        text(322, topY + 58, "g", { part: "g", at: "end" }),
        line(340, topY + rho, 340 + rho * cos(35), topY + rho - rho * sin(35), {
          part: "circle",
        }),
        dot(340, topY + rho, { part: "circle" }),
        text(388, topY + rho - 62, "ρ", { part: "circle" }),
      ]
    : [],
];

const track = [
  circle(300, 215, 160, []),
  span(140, 215, 460, 215, "", { tone: "soft" }),
  text(300, 247, "D"),
  dot(...toward(300, 215, 60, 160)),
  force(...toward(300, 215, 60, 160), 150, 120, { tone: "action" }),
  text(258, 14, "v", { tone: "action", at: "end" }),
];

const lesson: Lesson = {
  id: "normal-tangential",
  course: "ME 2155",
  title: "Tangential and normal components",
  topics: ["Tangential", "Normal"],
  asked:
    "On its own in the finals of 2015 and 2016, for 6 marks each: a runner on a round track, and a bouncing ball. The finals of 2022 and 2023 needed it for a pendulum and for a collar on a circular rod.",
  recap: "write",
  stages: {
    bend: {
      label:
        "A bend of the road from above, with a car at three moments. Its velocity has the same length each time, but another direction. The axis t points forwards, and n to the centre C.",
      draw: bend,
    },
    parts: {
      label:
        "At one point of the path, the acceleration a has a part along the path and a part across it, to the centre. Phi is the angle between a and the path.",
      draw: parts,
    },
    turning: {
      label:
        "Left, a short piece ds of the path with the radius rho and the angle d theta. Right, the velocity before and after. It has turned by d theta, and its tip has moved by v times d theta.",
      draw: turning,
    },
    ball: {
      label:
        "A ball flies from A along a curve. At its highest point a circle with the radius rho fits the path. Gravity points to the centre of this circle.",
      draw: ball("8 m/s", "60°"),
    },
    write: {
      steps: [
        "Draw $t$ along the path, $n$ to the centre",
        "$a_t = \\dfrac{dv}{dt}$, or $v^2 = v_0^2 + 2a_ts$",
        "Find $v$ at that moment, then $a_n = \\dfrac{v^2}{\\rho}$",
        "$a = \\sqrt{a_t^2 + a_n^2}, \\ \\tan\\varphi = \\dfrac{a_n}{a_t}$",
        "Ball that climbs at $\\theta$: $\\rho = \\dfrac{v^2}{g\\cos\\theta}$",
      ],
    },
  },
  scenes: [
    {
      id: "bend",
      title: "Same speed, still an acceleration",
      lines: [
        {
          say: "Drive through a bend at a constant speed. The speed on the dial stays the same. But you feel how the seat pushes you inwards.",
          cue: "bend:road,car",
        },
        {
          say: "Look at the velocity. Its size stays the same, but its direction turns. So the velocity changes, and that is an acceleration.",
          cue: "bend:v,car,road",
        },
        {
          say: "So we take two axes that travel with the car. One points forwards along the path. The other points to the centre of the curve.",
          cue: "bend:axes,rho,road",
        },
      ],
    },
    {
      id: "parts",
      title: "The two parts",
      lines: [
        {
          say: "The tangential part tells how fast the speed changes. It points forwards when you speed up, and backwards when you brake.",
          cue: "parts:t,road",
          formula: "a_t = \\dfrac{dv}{dt}",
        },
        {
          say: "The normal part tells how fast the direction changes. It always points to the centre.",
          cue: "parts:n,road",
          formula: "a_n = \\dfrac{v^2}{\\rho}",
        },
        {
          say: "Rho is the radius of curvature: the radius of the circle that fits the path best at this point.",
          cue: "bend:rho,road",
        },
        {
          say: "Here is the proof. In a short time the velocity turns by d theta. So its tip moves by v times d theta.",
          cue: "turning:v,dv",
          formula: "a_n = v\\,\\dfrac{d\\theta}{dt}",
        },
        {
          say: "On the road, the car moves rho times d theta in that time. Divide by the time, and put it in.",
          cue: "turning:path",
          formula:
            "v = \\rho\\,\\dfrac{d\\theta}{dt} \\;\\Rightarrow\\; a_n = \\dfrac{v^2}{\\rho}",
        },
        {
          say: "The two parts stand at a right angle. So the whole acceleration comes from Pythagoras.",
          cue: "parts:a,t,n,phi",
          formula: "a = \\sqrt{a_t^2 + a_n^2}",
        },
      ],
      stop: {
        question:
          "You take the same bend at twice the speed. What happens to the normal acceleration?",
        choices: [
          "It is twice as big",
          "It stays the same",
          "It is four times as big",
          "It is half as big",
        ],
        answer: 2,
        because:
          "$a_n = v^2/\\rho$ grows with the square of the speed. The road has to push four times as hard.",
      },
    },
    {
      id: "numbers",
      title: "A bend with numbers",
      lines: [
        {
          say: "A car enters a bend with a radius of one hundred metres, at ten metres per second. Over fifty-two metres it speeds up evenly to sixteen.",
          text: "A car enters a bend with a radius of 100 m, at 10 m/s. Over 52 m it speeds up evenly to 16 m/s.",
          cue: "bend:road,car,v",
        },
        {
          say: "What is its acceleration two seconds after the start? You know two speeds and a distance. This gives the tangential part.",
          text: "What is its acceleration 2 s after the start? You know two speeds and a distance. This gives the tangential part.",
          cue: "parts:t",
          formula: "a_t = \\dfrac{16^2 - 10^2}{2(52)} = 1.5\\ \\text{m/s}^2",
        },
        {
          say: "After two seconds it has thirteen metres per second. Take this speed for the normal part, and not the first one.",
          text: "After 2 s it has 13 m/s. Take this speed for the normal part, and not the first one.",
          cue: "parts:n",
          formula: "a_n = \\dfrac{13^2}{100} = 1.69\\ \\text{m/s}^2",
        },
        {
          say: "Then put both together. The angle tells how far it points away from the path.",
          cue: "parts:a,phi,t,n",
          formula: "a = 2.26\\ \\text{m/s}^2, \\quad \\varphi = 48.4^\\circ",
        },
      ],
      stop: {
        question:
          "A track is 120 m in diameter. A runner has a steady 6 m/s. How big is her acceleration?",
        say: "A round track is one hundred and twenty metres in diameter. A runner has a steady six metres per second. How big is her acceleration?",
        choices: ["0", "0.3 m/s²", "0.1 m/s²", "0.6 m/s²"],
        answer: 3,
        because:
          "The radius is half of the diameter: 60 m. So $a_n = 6^2/60 = 0.6$ m/s², and $a_t = 0$.",
      },
    },
    {
      id: "ball",
      title: "How sharp is a path?",
      lines: [
        {
          say: "A thrown ball has only one acceleration, gravity. The part of it that points across the path bends the path.",
          cue: "ball:path,g",
        },
        {
          say: "At the top the ball flies level, so all of g is normal. Turn the formula around, and you get the radius.",
          cue: "ball:top,g,circle,path",
          formula:
            "\\rho = \\dfrac{v_x^2}{g} = \\dfrac{4^2}{9.81} = 1.63\\ \\text{m}",
        },
        {
          say: "At the start it climbs at sixty degrees. Only g times the cosine points across the path. So the path is almost straight there.",
          text: "At the start it climbs at 60°. Only $g\\cos 60^\\circ$ points across the path. So the path is almost straight there.",
          cue: "ball:a,path",
          formula:
            "\\rho = \\dfrac{8^2}{9.81\\cos 60^\\circ} = 13.0\\ \\text{m}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Sketch the path, with both axes at the point that is asked.",
          cue: "write:1",
        },
        {
          say: "Find the tangential part from the change of the speed.",
          cue: "write:2",
        },
        {
          say: "Then the speed at that moment, and with it the normal part. Check whether you got a radius or a diameter.",
          cue: "write:3",
        },
        {
          say: "Add both with Pythagoras, and give the angle.",
          cue: "write:4",
        },
        {
          say: "For a thrown ball, take the part of g across the path, and solve for rho.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const kmh = rand.of([54, 72, 90]);
    const r = rand.of([50, 100, 125]);
    const v = rand.of([6, 8, 10]);
    const across = rand.of([80, 100, 160]);
    const at = rand.of([0.5, 0.8, 1.2]);
    const an = (2 * v * v) / across;
    const throwV = rand.of([10, 12, 15]);
    const alpha = rand.of([40, 50, 65]);
    const most = rand.of([3, 4, 5]);
    const bendR = rand.of([48, 75, 108]);
    const [v1, v2, s] = rand.of([
      [5, 9, 28],
      [8, 12, 40],
      [10, 14, 60],
    ]);
    return [
      number(
        `A car drives a steady ${kmh} km/h through a bend with a radius of ${r} m. How big is its acceleration?`,
        (kmh / 3.6) ** 2 / r,
        "m/s²",
        `${kmh} km/h is ${kmh / 3.6} m/s. So $a_n = ${kmh / 3.6}^2/${r} = ${tidy((kmh / 3.6) ** 2 / r, 2)}$ m/s², to the centre.`,
      ),
      number(
        `A cyclist rides on a round track, ${across} m in diameter. At one moment she has ${v} m/s and speeds up with ${at} m/s². How big is her whole acceleration?`,
        Math.hypot(at, an),
        "m/s²",
        `$\\rho = ${across / 2}$ m, so $a_n = ${v}^2/${across / 2} = ${tidy(an, 2)}$. Then $\\sqrt{${at}^2 + ${tidy(an, 2)}^2} = ${tidy(Math.hypot(at, an), 2)}$ m/s².`,
      ),
      number(
        `A car speeds up evenly from ${v1} to ${v2} m/s over ${s} m of a curved road. How big is its tangential acceleration?`,
        (v2 * v2 - v1 * v1) / (2 * s),
        "m/s²",
        `$a_t = (${v2}^2 - ${v1}^2)/(2 \\times ${s}) = ${tidy((v2 * v2 - v1 * v1) / (2 * s), 2)}$ m/s². The bend does not matter for this part.`,
      ),
      number(
        `A ball is thrown with ${throwV} m/s at ${alpha}° above the horizontal. Find the radius of curvature at the highest point of its path. Use $g = 9.81$ m/s².`,
        (throwV * cos(alpha)) ** 2 / 9.81,
        "m",
        `At the top $v = ${throwV}\\cos ${alpha}^\\circ = ${tidy(throwV * cos(alpha), 2)}$ m/s, and $a_n = g$. So $\\rho = v^2/g = ${tidy((throwV * cos(alpha)) ** 2 / 9.81, 2)}$ m.`,
      ),
      sort(
        rand,
        "Which part of the acceleration is there?",
        {
          "Only $a_n$": [
            "A steady speed through a bend",
            "A thrown ball at its highest point",
          ],
          "Only $a_t$": [
            "Braking on a straight road",
            "A pendulum at the end of its swing",
          ],
          Both: ["Speeding up in a bend"],
        },
        "$a_n$ needs a curved path and a speed. $a_t$ needs a speed that changes. At the end of its swing a pendulum stands still, so $v^2/\\rho = 0$.",
      ),
      choice(
        rand,
        "A driver brakes in a bend. Where does the acceleration of the car point?",
        [
          "Backwards, and to the inside of the bend",
          "Forwards, and to the inside of the bend",
          "Backwards, and to the outside of the bend",
          "Straight backwards",
        ],
        "Braking gives $a_t$ against the motion, and the bend gives $a_n$ to the centre. The acceleration never points to the outside.",
      ),
      number(
        `The tyres of a car can give a normal acceleration of ${most} m/s² at most. How fast can it go through a bend with a radius of ${bendR} m?`,
        Math.sqrt(most * bendR),
        "m/s",
        `$v = \\sqrt{a_n\\rho} = \\sqrt{${most} \\times ${bendR}} = ${tidy(Math.sqrt(most * bendR))}$ m/s.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const [v1, v2, s, later] = rand.of([
        [5, 8, 26, 2],
        [6, 10, 32, 3],
        [4, 7, 22, 2],
      ]);
      const across = rand.of([80, 100, 140]);
      const at = (v2 * v2 - v1 * v1) / (2 * s);
      const v = v1 + at * later;
      const an = (2 * v * v) / across;
      return {
        ask: `A cyclist rides on a round track with the diameter D = ${across} m. She speeds up at a constant rate from ${v1} to ${v2} m/s over ${s} m. Find the size and the direction of her acceleration ${later} s after she begins to speed up.`,
        guide: [
          [1, "Sketch with $a_t$ along the path and $a_n$ to the centre"],
          [
            1.5,
            `$${v2}^2 = ${v1}^2 + 2a_t(${s})$, so $a_t = ${tidy(at, 3)}$ m/s²`,
          ],
          [
            1,
            `$v = ${v1} + ${tidy(at, 3)} \\times ${later} = ${tidy(v, 2)}$ m/s`,
          ],
          [
            1,
            `$\\rho = D/2 = ${across / 2}$ m, so $a_n = v^2/\\rho = ${tidy(an, 3)}$ m/s²`,
          ],
          [
            1.5,
            `$a = \\sqrt{a_t^2 + a_n^2} = ${tidy(Math.hypot(at, an), 2)}$ m/s², at $\\tan^{-1}(a_n/a_t) = ${tidy((Math.atan(an / at) * 180) / Math.PI)}^\\circ$ from the path, to the inside`,
          ],
        ],
        figure: {
          label: "A round track with the diameter D, seen from above.",
          draw: track,
        },
      };
    },
    (rand) => {
      const v = rand.of([5, 7, 9]);
      const alpha = rand.of([55, 60, 65]);
      return {
        ask: `A ball bounces off the ground at A with $v_A$ = ${v} m/s, at α = ${alpha}° above the horizontal. Find the radius of curvature of its path (i) at A, (ii) at the highest point.`,
        guide: [
          [1, "The acceleration is g, straight down, at both points"],
          [
            1.5,
            `(i) Across the path: $a_n = g\\cos ${alpha}^\\circ = ${tidy(9.81 * cos(alpha), 2)}$ m/s²`,
          ],
          [
            1,
            `$\\rho_A = v_A^2/a_n = ${tidy((v * v) / (9.81 * cos(alpha)), 2)}$ m`,
          ],
          [
            1.5,
            `(ii) At the top $v = v_A\\cos ${alpha}^\\circ = ${tidy(v * cos(alpha), 2)}$ m/s, and $a_n = g$`,
          ],
          [1, `$\\rho = v^2/g = ${tidy((v * cos(alpha)) ** 2 / 9.81, 3)}$ m`],
        ],
        figure: {
          label:
            "A ball leaves the ground at A with the velocity vA, at the angle alpha above the horizontal, and flies along a curve.",
          draw: ball("v_A", "α", false),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "2051afc9-810e-4545-bff6-7bf70e3fc51d",
      "f1fb8576-d178-47b1-9a24-e0b802890124",
      "4c9f2b78-1202-48b2-92a8-3bf4b00b6310",
      "79d9c5c5-a5a7-4fb8-9b43-3d058d2efb49",
    ],
  },
};
export default lesson;
