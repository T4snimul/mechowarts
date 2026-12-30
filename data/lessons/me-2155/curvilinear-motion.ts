import { arrow, box, dot, line, path, text } from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { spring, thrown } from "./parts-dynamics";
import { arc, cos, sin, span, surface, tidy, toward } from "./parts-statics";

/** The start of the throw on the sheet, and pixels for a metre. */
const [startX, startY, scale] = [100, 190, 9.6];
const speed: [number, number] = [20 * cos(30), 20 * sin(30)];
const landing = (10 + Math.sqrt(100 + 19.62 * 15)) / 9.81;
const groundY = startY + 15 * scale;
const endX = startX + speed[0] * landing * scale;
const topX = startX + ((speed[0] * 10) / 9.81) * scale;
const topY = startY - (100 / 19.62) * scale;
/** Where the ball is after `t` seconds, and how fast. */
const at = (t: number) => ({
  x: startX + speed[0] * t * scale,
  y: startY - (10 * t - 4.905 * t * t) * scale,
  vx: speed[0] * 5.6,
  vy: (10 - 9.81 * t) * 5.6,
});

const roof = [
  path(`M20 ${groundY}V${startY + 8}H${startX}V${groundY}`, { part: "roof" }),
  surface(12, groundY, 668, groundY, { part: "roof", tone: "soft" }),
];
const flight = (tone: "ink" | "soft" = "ink") =>
  thrown(startX, startY, scale, speed, landing, {
    part: "path",
    dashed: true,
    tone,
  });
const moments = [0.35, 1.02, 2.35].map(at);

/** The path with its velocity and its acceleration at three moments. */
const tangents = [
  ...roof,
  flight("soft"),
  thrown(startX, startY, scale, speed, landing, {
    part: "flow",
    only: true,
    moves: true,
  }),
  moments.map(({ x, y, vx, vy }) => [
    dot(x, y, { part: "path" }),
    arrow(x, y, x + vx, y - vy, { part: "v", tone: "action" }),
    arrow(x, y + 6, x, y + 66, { part: "a" }),
  ]),
  text(222, 92, "v", { part: "v", tone: "action" }),
  text(moments[1].x + 26, moments[1].y + 58, "a", { part: "a" }),
];

/** The same moments with the velocity in its two parts. */
const parts = [
  ...roof,
  flight("soft"),
  moments.map(({ x, y, vx, vy }) => [
    dot(x, y, { part: "path" }),
    arrow(x, y, x + vx, y, { part: "x", tone: "action" }),
    Math.abs(vy) > 8 ? arrow(x, y, x, y - vy, { part: "y" }) : [],
  ]),
  text(moments[1].x + 110, moments[1].y - 6, "v_x", {
    part: "x",
    tone: "action",
    at: "start",
  }),
  text(moments[2].x - 16, moments[2].y + 46, "v_y", { part: "y", at: "end" }),
];

/** The throw of an exam, with letters or with numbers. */
const cliff = (v: string, alpha: string, high: string) => [
  ...roof,
  flight(),
  arrow(startX, startY, ...toward(startX, startY, 30, 108), {
    part: "start",
    tone: "action",
  }),
  text(170, 104, v, { part: "start", tone: "action" }),
  line(startX, startY, startX + 98, startY, { part: "start", tone: "soft" }),
  arc(startX, startY, 66, 0, 30, { part: "start" }),
  text(startX + 106, startY - 6, alpha, {
    part: "start",
    small: true,
    at: "start",
  }),
  dot(startX, startY),
  span(startX + 26, startY, startX + 26, groundY, high, {
    part: "high",
    small: true,
  }),
  span(startX, groundY + 26, endX, groundY + 26, "x", {
    part: "range",
    tone: "action",
  }),
  dot(endX, groundY, { part: "range" }),
  dot(topX, topY, { part: "top" }),
  text(topX, topY - 28, "top", { part: "top" }),
  span(topX, topY + 10, topX, groundY, "", { part: "top" }),
  text(topX + 14, 280, "h", { part: "top", at: "start" }),
];

/** A block on a spring: far out it is pulled, in the middle it is fast. */
const mass = [
  surface(40, 300, 640, 300, { tone: "soft" }),
  surface(40, 180, 40, 300),
  spring(40, 260, 420, 260, { part: "far" }, { turns: 9 }),
  box(420, 220, 90, 80, [], { part: "far" }),
  arrow(420, 196, 330, 196, { part: "a", tone: "action" }),
  text(310, 196, "a", { part: "a", tone: "action", at: "end" }),
  path("M196 220h90v80h-90z", { part: "middle", dashed: true }),
  arrow(196, 166, 76, 166, { part: "v", tone: "action" }),
  text(136, 132, "v", { part: "v", tone: "action" }),
  line(241, 300, 241, 352, { part: "x", tone: "soft" }),
  line(465, 300, 465, 352, { part: "x", tone: "soft" }),
  span(241, 344, 465, 344, "0.4 m", { part: "x" }),
  text(241, 386, "x = 0", { part: "x middle", small: true }),
];

const lesson: Lesson = {
  id: "curvilinear-motion",
  course: "ME 2155",
  title: "Motion along a curve and projectiles",
  topics: ["Curvilinear motion of particles"],
  asked:
    "In the finals of 2017, 2018, 2022, 2023, 2024 and 2025, for 5 or 6 marks, and in a class test of 2023. A projectile from a cliff came three times. The others give x or a as a function, and ask for v.",
  recap: "write",
  stages: {
    tangents: {
      label:
        "A ball flies from a roof along a curve. At three moments its velocity touches the curve, and its acceleration points down.",
      draw: tangents,
    },
    parts: {
      label:
        "The same flight. The horizontal part of the velocity is equally long at each moment. The vertical part gets shorter, turns around and grows.",
      draw: parts,
    },
    given: {
      head: ["You know", "So"],
      rows: [
        ["$x(t)$", "$v = \\dfrac{dx}{dt}, \\ a = \\dfrac{dv}{dt}$"],
        ["$a(t)$", "$v = v_0 + \\displaystyle\\int_0^t a\\,dt$"],
        [
          "$a(x)$",
          "$\\displaystyle\\int_{v_0}^{v} v\\,dv = \\int_{x_0}^{x} a\\,dx$",
        ],
      ],
    },
    mass: {
      label:
        "A block on a smooth floor is tied to a wall by a spring. It is let go 0.4 metres from the middle. Its acceleration points to the middle, and there it is fastest.",
      draw: mass,
    },
    cliff: {
      label:
        "A ball is thrown from a roof 15 metres high, with 20 metres per second at 30 degrees above the horizontal. It lands at a distance x.",
      draw: cliff("20 m/s", "30°", "15 m"),
    },
    write: {
      steps: [
        "Sketch: origin at the start, $y$ up",
        "$v_x = v_0\\cos\\alpha, \\ (v_y)_0 = v_0\\sin\\alpha$",
        "$y = (v_y)_0t - \\tfrac12gt^2$ gives $t$",
        "$x = v_xt$ gives the distance",
        "Top: $v_y = 0$, $(v_y)_0^2/2g$ above the start",
        "If $a$ depends on $x$: $v\\,dv = a\\,dx$",
      ],
    },
  },
  scenes: [
    {
      id: "curve",
      title: "Along the curve",
      lines: [
        {
          say: "Follow a thrown ball with your finger. At every moment its velocity points along the path, so it touches the curve.",
          cue: "tangents:flow,path,v",
        },
        {
          say: "The acceleration tells how the velocity changes, in size and in direction. It points to the inner side of the curve.",
          cue: "tangents:path,a",
          formula: "\\vec a = \\dfrac{d\\vec v}{dt}",
        },
        {
          say: "Now split everything into x and y. Then you have two motions along straight lines, and you can work on one at a time.",
          cue: "parts:path,x,y",
          formula: "v_x = \\dot x \\qquad v_y = \\dot y",
        },
      ],
    },
    {
      id: "line",
      title: "Along one line",
      lines: [
        {
          say: "So first, one line. A question gives you one function, and asks for the others.",
          cue: "given",
        },
        {
          say: "If you know the position at each time, differentiate. Once gives the velocity, twice gives the acceleration.",
          cue: "given:1",
        },
        {
          say: "Sometimes the acceleration depends on the position. Then write it in this way, and time is gone.",
          cue: "given:3",
          formula: "a = \\dfrac{dv}{dt} = v\\,\\dfrac{dv}{dx}",
        },
        {
          say: "Here a spring pulls a block. It starts from rest, nought point four metres from the middle. How fast is it in the middle?",
          text: "Here a spring pulls a block. It starts from rest, 0.4 m from the middle. How fast is it in the middle?",
          cue: "mass:far,a,x",
          formula: "a = -25x",
        },
        {
          say: "Integrate both sides, from the start to the middle. It gets there with two metres per second.",
          text: "Integrate both sides, from the start to the middle. It gets there with 2 m/s.",
          cue: "mass:middle,v,x",
          formula:
            "\\dfrac{v^2}{2} = 25 \\cdot \\dfrac{0.4^2}{2}, \\quad v = 2",
        },
      ],
      stop: {
        question: "At which moment is a velocity at its highest?",
        choices: [
          "When the acceleration is highest",
          "When the acceleration is zero",
          "When the position is highest",
          "When the acceleration changes fastest",
        ],
        answer: 1,
        because:
          "As long as $a$ is positive, $v$ still grows. So set $a = 0$ to find the maximum velocity. In the example this is the middle, $x = 0$.",
      },
    },
    {
      id: "throw",
      title: "A projectile",
      lines: [
        {
          say: "Back to the ball. Without air, only gravity acts on it, and gravity has no part along x.",
          cue: "tangents:path,a",
          formula: "a_x = 0 \\qquad a_y = -g",
        },
        {
          say: "Put the origin where the ball starts, with y upwards. Then split the first velocity.",
          text: "Put the origin where the ball starts, with y upwards. Then split the first velocity: $20\\cos 30^\\circ$ and $20\\sin 30^\\circ$.",
          cue: "cliff:start,path",
          formula: "v_x = 17.3 \\qquad (v_y)_0 = 10",
        },
        {
          say: "Along x the speed never changes.",
          cue: "parts:x,path",
          formula: "x = 17.3\\,t",
        },
        {
          say: "Along y it is a ball thrown straight up. It slows down, stops, and falls faster and faster.",
          cue: "parts:y,path",
          formula: "y = 10t - 4.905t^2",
        },
      ],
      stop: {
        question: "What is true at the top of the path?",
        choices: [
          "Velocity and acceleration are zero",
          "The velocity is zero, the acceleration is g",
          "The velocity is horizontal, the acceleration is g",
          "The velocity is horizontal, the acceleration is zero",
        ],
        answer: 2,
        because:
          "Only $v_y$ is zero there. $v_x$ stays the same all the way, and gravity never stops.",
      },
    },
    {
      id: "land",
      title: "How far and how high",
      lines: [
        {
          say: "The ground is fifteen metres below the start. So y is minus fifteen when the ball lands. Many people lose this sign.",
          text: "The ground is 15 m below the start. So $y = -15$ m when the ball lands. Many people lose this sign.",
          cue: "cliff:high,path,roof",
          formula: "-15 = 10t - 4.905t^2",
        },
        {
          say: "You get two times. The negative one lies before the throw, so take the other.",
          cue: "cliff:path,range",
          formula: "t = \\dfrac{10 + 19.86}{9.81} = 3.04\\ \\text{s}",
        },
        {
          say: "Time is what joins the two directions. Put it into the equation for x.",
          cue: "cliff:range,path",
          formula: "x = 17.32 \\times 3.04 = 52.7\\ \\text{m}",
        },
        {
          say: "At the top, the vertical velocity is zero. That gives the height above the start. Add the roof if the question says: above the ground.",
          cue: "cliff:top,path",
          formula:
            "\\dfrac{10^2}{2g} = 5.1\\ \\text{m}, \\quad h = 20.1\\ \\text{m}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the path, and mark the origin and both axes.",
          cue: "write:1",
        },
        {
          say: "Split the first velocity into its two parts.",
          cue: "write:2",
        },
        {
          say: "The vertical motion gives the time of the flight.",
          cue: "write:3",
        },
        { say: "Then the time gives the distance.", cue: "write:4" },
        {
          say: "For the highest point, set the vertical velocity to zero.",
          cue: "write:5",
        },
        {
          say: "And if the acceleration depends on the position, use v times d v.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const b = rand.of([3, 6]);
    const c = rand.of([15, 18, 20]);
    const k = rand.of([16, 36, 100]);
    const x0 = rand.of([0.2, 0.3, 0.5]);
    const high = rand.of([20, 30, 45]);
    const v = rand.of([12, 15, 18]);
    const fall = Math.sqrt((2 * high) / 9.81);
    const v0 = rand.of([24, 30, 36]);
    const roofed = rand.of([10, 25, 40]);
    const top = (v0 * sin(40)) ** 2 / 19.62;
    const flat = rand.of([20, 25, 30]);
    const alpha = rand.of([25, 35, 50]);
    const far = (flat ** 2 * sin(2 * alpha)) / 9.81;
    return [
      number(
        `A point moves with $x = t^3 - ${b}t^2 + ${c}t$ (metres and seconds). How fast is it at the moment when its acceleration is zero?`,
        c - (b * b) / 3,
        "m/s",
        `$a = 6t - ${2 * b} = 0$ gives $t = ${b / 3}$ s. Then $v = 3t^2 - ${2 * b}t + ${c} = ${c - (b * b) / 3}$ m/s.`,
      ),
      number(
        `A slider has the acceleration $a = -${k}x$ (metres and seconds). It starts from rest at $x = ${x0}$ m. How fast is it at $x = 0$?`,
        Math.sqrt(k) * x0,
        "m/s",
        `$v\\,dv = a\\,dx$ gives $v^2 = ${k} \\times ${x0}^2$. So $v = ${tidy(Math.sqrt(k) * x0)}$ m/s.`,
      ),
      number(
        `A stone leaves a bridge horizontally with ${v} m/s. The water is ${high} m below. How far from the bridge does it hit the water? Use $g = 9.81$ m/s².`,
        v * fall,
        "m",
        `It falls like a stone from rest: $t = \\sqrt{2 \\times ${high}/9.81} = ${tidy(fall, 2)}$ s. So $x = ${v} \\times ${tidy(fall, 2)} = ${tidy(v * fall)}$ m.`,
      ),
      number(
        `A rocket toy starts from a roof ${roofed} m above the ground, with ${v0} m/s at 40° above the horizontal. It has no engine and no air slows it. How high above the ground does it get? Use $g = 9.81$ m/s².`,
        roofed + top,
        "m",
        `$(v_y)_0 = ${v0}\\sin 40^\\circ = ${tidy(v0 * sin(40), 2)}$ m/s. Above the roof: ${tidy(v0 * sin(40), 2)}²/(2 × 9.81) = ${tidy(top)} m. With the roof: ${tidy(roofed + top)} m.`,
      ),
      sort(
        rand,
        "A ball flies through the air. No air slows it. What changes on its way?",
        {
          Changes: ["$v_y$", "the speed", "the direction of $\\vec v$"],
          "Stays the same": ["$v_x$", "the acceleration"],
        },
        "Gravity changes only $v_y$. The speed and the direction are made of both parts, so they change with it.",
      ),
      order(
        rand,
        "A ball is thrown from a cliff. How do you find where it lands? Put the steps in order.",
        [
          "Split the first velocity into two parts",
          "Put the height of the ground into the equation for y",
          "Solve for the time, and keep the positive one",
          "Put the time into the equation for x",
        ],
        "The vertical motion decides how long the ball flies. Only then can you know how far it gets.",
      ),
      number(
        `A ball is kicked on flat ground with ${flat} m/s at ${alpha}°. How far away does it land? Use $g = 9.81$ m/s².`,
        far,
        "m",
        `$y = 0$ gives $t = 2v_0\\sin\\alpha/g = ${tidy((2 * flat * sin(alpha)) / 9.81, 2)}$ s. Then $x = ${flat}\\cos ${alpha}^\\circ \\times t = ${tidy(far)}$ m.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const v0 = rand.of([40, 60, 80]);
      const alpha = rand.of([20, 25, 35]);
      const high = rand.of([30, 50, 90]);
      const vx = v0 * cos(alpha);
      const vy = v0 * sin(alpha);
      const t = (vy + Math.sqrt(vy * vy + 19.62 * high)) / 9.81;
      const top = (vy * vy) / 19.62;
      return {
        ask: `A stone is shot from the edge of a cliff H = ${high} m high, with $v_0$ = ${v0} m/s at α = ${alpha}° above the horizontal. Neglect the air. Find (i) the distance x where it hits the ground, (ii) its greatest height above the ground.`,
        guide: [
          [
            1,
            "Sketch with the origin at the edge, both axes, and $y = -H$ at the ground",
          ],
          [
            1,
            `$v_x = ${v0}\\cos ${alpha}^\\circ = ${tidy(vx, 2)}$ m/s and $(v_y)_0 = ${v0}\\sin ${alpha}^\\circ = ${tidy(vy, 2)}$ m/s`,
          ],
          [
            1.5,
            `$-${high} = ${tidy(vy, 2)}t - 4.905t^2$, so $t = ${tidy(t, 2)}$ s`,
          ],
          [1, `(i) $x = v_xt = ${tidy(vx * t)}$ m`],
          [
            1.5,
            `(ii) $v_y = 0$: ${tidy(vy, 2)}²/(2 × 9.81) = ${tidy(top)} m above the edge, so ${tidy(top + high)} m above the ground`,
          ],
        ],
        figure: {
          label:
            "A stone leaves the edge of a cliff of height H with the velocity v0, at the angle alpha above the horizontal, and lands at a distance x.",
          draw: cliff("v_0", "α", "H"),
        },
      };
    },
    (rand) => {
      const w = rand.of([2, 3, 5]);
      const [a, b] = rand.of([
        [30, 40],
        [60, 80],
        [50, 120],
      ]);
      const most = Math.hypot(a, b);
      const at = (w * 0.5 * 180) / Math.PI;
      const x = a * sin(at) + b * cos(at);
      const v = w * (a * cos(at) - b * sin(at));
      return {
        ask: `A mass on a spring moves up and down with $x = ${a}\\sin ${w}t + ${b}\\cos ${w}t$, in millimetres and seconds. Find (i) its position, velocity and acceleration at t = 0.5 s, (ii) its maximum velocity and acceleration.`,
        guide: [
          [
            1,
            `$v = ${a * w}\\cos ${w}t - ${b * w}\\sin ${w}t$ and $a = -${a * w * w}\\sin ${w}t - ${b * w * w}\\cos ${w}t = -${w * w}x$`,
          ],
          [
            2,
            `The angle is in radians. $x = ${tidy(x)}$ mm, $v = ${tidy(v)}$ mm/s, $a = ${tidy(-w * w * x)}$ mm/s²`,
          ],
          [
            1,
            `The two waves add to one of size $\\sqrt{${a}^2 + ${b}^2} = ${most}$ mm`,
          ],
          [
            1,
            `$v_{max} = ${w} \\times ${most} = ${w * most}$ mm/s and $a_{max} = ${w}^2 \\times ${most} = ${w * w * most}$ mm/s²`,
          ],
        ],
      };
    },
  ],
  past: {
    test: ["2f9e1563-c225-4548-b321-88b0c3c4cbe3"],
    final: [
      "ecc132ef-ac77-4083-b9e8-dbe9be871ed7",
      "e04cae91-16e4-443d-9a7e-9b36e20deed1",
      "d0f37713-e16e-489a-aa49-afece51fa931",
      "307260ef-78ba-4338-83d7-7929cebe2abe",
      "a2b8a767-ffdb-47d8-99ab-81fb814bd7de",
    ],
  },
};
export default lesson;
