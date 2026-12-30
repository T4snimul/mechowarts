import {
  arrow,
  box,
  circle,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  block,
  cos,
  force,
  shape,
  sin,
  surface,
  tidy,
  toward,
} from "../me-2155/parts-statics";
import { load } from "./parts-lab-me";

/** The track of the drawing. It climbs to the right. */
const slope = 14;
const foot: [number, number] = [30, 350];
/** A point `s` along the track and `h` above it. */
const on = (s: number, h: number) =>
  toward(...toward(...foot, slope, s), slope + 90, h);
/** A light gate over the track: a post with a light at its top. */
const gate = (s: number, words: string, look: Look): Draw => [
  line(...on(s, 0), ...on(s, 68), look),
  block(...on(s, 68), 20, 34, slope, look),
  text(...on(s, 128), words, look),
];

/** Pull against friction: it rests, slips, and then slides. */
const pull = {
  at: [90, 60, 500, 260] as [number, number, number, number],
  x: [0, 10] as [number, number],
  y: [0, 10] as [number, number],
  xName: "pull",
  yName: "friction",
};
const put = placeIn(pull);

const lesson: Lesson = {
  id: "lab-inclined-friction",
  course: "ME 2156",
  title: "Kinetic friction on an inclined track",
  topics: ["Kinetic friction coefficient on an inclined plane"],
  asked:
    "The third experiment of the manual. A block with a plastic and then a wooden base goes over the track at 5°, 10° and 15°, and the report ends with the coefficient of each base.",
  recap: "board",
  stages: {
    rig: {
      label:
        "A track that climbs to the right. A block on it is tied to a rope. The rope runs over a pulley at the top end, and a small load hangs on it. Two light gates, A and B, stand at the track. A card stands on the block.",
      draw: [
        shape([foot, on(525, 0), [on(525, 0)[0], foot[1]]], { part: "track" }),
        arc(...foot, 120, 0, slope, { part: "angle" }),
        text(176, 332, "θ", { part: "angle" }),
        block(...on(120, 0), 84, 40, slope, { part: "block" }),
        block(...on(120, 40), 10, 40, slope, { part: "block card" }),
        line(...on(162, 22), ...on(552, 22), { part: "rope" }),
        circle(...on(552, 0), 22, [], { part: "rope pulley" }),
        load(
          on(552, 0)[0] + 22,
          on(552, 0)[1],
          62,
          {
            part: "rope load",
            tone: "action",
          },
          "m",
        ),
        gate(250, "A", { part: "gates" }),
        gate(440, "B", { part: "gates" }),
        text(...on(120, 112), "card", { part: "card" }),
        text(88, 262, "M", { part: "block" }),
      ],
    },
    forces: {
      label:
        "Left, the block on the slope. The rope pulls it up the slope with T. The friction F and a part of the weight M g pull it back, and the track pushes with N. Right, the load. T pulls it up and m g pulls it down.",
      draw: [
        surface(70, 330, 70 + 380 * cos(slope), 330 - 380 * sin(slope), {
          part: "block",
        }),
        block(...toward(70, 330, slope, 190), 96, 56, slope, {
          part: "block",
        }),
        force(
          ...toward(...toward(70, 330, slope, 238), slope + 90, 28),
          slope,
          96,
          {
            part: "rope",
            tone: "action",
          },
        ),
        text(346, 198, "T", { part: "rope", tone: "action" }),
        force(
          ...toward(...toward(70, 330, slope, 142), slope + 90, 8),
          slope + 180,
          90,
          {
            part: "friction",
            tone: "action",
          },
        ),
        text(100, 268, "F", { part: "friction", tone: "action" }),
        force(
          ...toward(...toward(70, 330, slope, 190), slope + 90, 56),
          slope + 90,
          92,
          {
            part: "normal",
          },
        ),
        text(182, 130, "N", { part: "normal", at: "end" }),
        force(
          ...toward(...toward(70, 330, slope, 190), slope + 90, 28),
          270,
          134,
          {
            part: "weight",
          },
        ),
        text(284, 380, "Mg", { part: "weight", at: "start" }),
        box(520, 190, 80, 64, "m", { part: "load" }),
        arrow(560, 190, 560, 90, { part: "load rope", tone: "action" }),
        text(580, 110, "T", { part: "load rope", tone: "action", at: "start" }),
        arrow(560, 254, 560, 344, { part: "load" }),
        text(580, 330, "mg", { part: "load", at: "start" }),
        arrow(640, 186, 640, 262, { part: "speed", dashed: true }),
        text(640, 160, "a", { part: "speed" }),
        arrow(...on(290, 170), ...on(370, 170), {
          part: "speed",
          dashed: true,
        }),
        text(...on(264, 170), "a", { part: "speed" }),
      ],
    },
    curve: {
      label:
        "Friction against the pull. While the block rests, the friction is as big as the pull. At the top it slips. While it slides, the friction is smaller and stays the same.",
      draw: [
        graph(pull),
        path(`M${put(0, 0).join(" ")}L${put(6, 8).join(" ")}`, {
          part: "rests",
        }),
        path(
          `M${put(6, 8).join(" ")}Q${put(6.3, 6).join(" ")} ${put(7, 6).join(" ")}L${put(9.7, 6).join(" ")}`,
          { part: "slides", tone: "action" },
        ),
        circle(...put(6, 8), 7, [], { part: "peak" }),
        text(...put(2.2, 5.4), "rests", { part: "rests" }),
        text(...put(8.4, 4.9), "slides", { part: "slides", tone: "action" }),
        text(...put(6, 9.4), "slips", { part: "peak" }),
      ],
    },
    steps: {
      steps: [
        "Weigh the block, the base and the load",
        "Set the angle of the track",
        "Put the block with its card below A",
        "Hang the load on, and let the block go",
        "Read $v_A$, $v_B$ and the time",
        "Repeat it, then change base and angle",
      ],
    },
    board: {
      points: [
        "Gates: ${a = (v_B - v_A)/t}$",
        "Friction acts against the motion",
        "$\\mu_k = \\dfrac{mg - Mg\\sin\\theta - (M+m)a}{Mg\\cos\\theta}$",
        "The sheet writes only $Ma$, so it reads a little high",
        "$\\mu_k$ should be the same at every angle",
      ],
    },
  },
  scenes: [
    {
      id: "rig",
      title: "The track and the gates",
      lines: [
        {
          say: "A block stands on a slanted track. A rope runs from it over a pulley, and a small load hangs at the other end.",
          cue: "rig:track,block,rope,load",
        },
        {
          say: "The load goes down, so the block slides up. Friction and a part of its weight work against it.",
          cue: "rig:block,load,angle",
        },
        {
          say: "Two light gates stand at the track. A card on the block cuts the light, and the computer measures for how long.",
          cue: "rig:gates,card",
        },
        {
          say: "The width of the card over this time is the speed at the gate. Two speeds and the time between them give the acceleration.",
          cue: "rig:gates",
          formula: "a = \\dfrac{v_B - v_A}{t}",
        },
      ],
      stop: {
        question:
          "The block passes A with 0.3 m/s and B with 0.7 m/s. Between them lie 0.8 s. How big is its acceleration?",
        say: "The block passes both gates, and you know both speeds and the time between them. How big is its acceleration?",
        choices: ["0.5 m/s²", "0.32 m/s²", "1.25 m/s²", "0.88 m/s²"],
        answer: 0,
        because:
          "$(0.7 - 0.3)/0.8 = 0.5$ m/s². Only the change of the speed counts, not the speed itself.",
      },
    },
    {
      id: "why",
      title: "Resting and sliding",
      lines: [
        {
          say: "Pull a resting block slowly. The friction grows with your pull, and nothing moves.",
          cue: "curve:rests",
        },
        {
          say: "At its biggest value the block slips. That is the static friction.",
          cue: "curve:peak",
          formula: "F_{max} = \\mu_s N",
        },
        {
          say: "While it slides, the friction is smaller, and nearly the same at every speed. This kinetic friction is what we look for.",
          cue: "curve:slides",
          formula: "F = \\mu_k N",
        },
      ],
    },
    {
      id: "forces",
      title: "From the forces to the coefficient",
      lines: [
        {
          say: "Across the slope nothing moves. So the track pushes with the part of the weight that is square to it.",
          cue: "forces:normal,weight",
          formula: "N = Mg\\cos\\theta",
        },
        {
          say: "Along the slope, the rope pulls up. The other part of the weight and the friction pull back.",
          cue: "forces:rope,friction,weight,speed",
          formula: "T - Mg\\sin\\theta - F = Ma",
        },
        {
          say: "The load speeds up too. So the rope pulls a little less than the full weight of the load.",
          cue: "forces:load,rope,speed",
          formula: "T = mg - ma",
        },
        {
          say: "Put both together, and you have the friction. Divide it by N, and that is the coefficient.",
          cue: "forces:friction,normal",
          formula:
            "\\begin{aligned} F &= mg - Mg\\sin\\theta \\\\ &\\quad - (M+m)a \\end{aligned}",
        },
        {
          say: "Our sheet takes the full weight of the load as the pull. Then only big M times a stands there, and the result is a bit too high.",
          cue: "forces:load,rope",
          formula: "\\mu_k = \\dfrac{mg - Mg\\sin\\theta - Ma}{Mg\\cos\\theta}",
        },
      ],
      stop: {
        question:
          "The block slides up the slope. In which direction does the friction act on it?",
        choices: [
          "Up the slope",
          "Down the slope",
          "Straight up",
          "Into the track",
        ],
        answer: 1,
        because:
          "Kinetic friction always acts against the sliding. If the block slid down, it would point up the slope.",
      },
    },
    {
      id: "work",
      title: "At the track",
      lines: [
        {
          say: "Weigh everything first. The hook belongs to the load, and the base belongs to the block.",
          cue: "steps:1",
        },
        {
          say: "Let the block go from the same place each time, and catch it before it hits the pulley.",
          cue: "steps:4",
        },
        {
          say: "Take the average of several runs. Then change the base from plastic to wood, and set the next angle.",
          cue: "steps:6",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the free body of the block, with the friction against the motion.",
          cue: "board:2",
        },
        {
          say: "Then say which formula you used, and why the short one of the sheet reads a little high.",
          cue: "board:4",
        },
        {
          say: "And if the angles gave different values, name the reasons: dust, a pulley with friction, or a crooked track.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [va, vb, t] = rand.of([
      [0.2, 0.62, 0.7],
      [0.35, 0.8, 0.9],
      [0.25, 0.73, 0.6],
    ] as const);
    const a = (vb - va) / t;
    const run = rand.of([
      { M: 200, m: 120, angle: 5, mu: 0.35 },
      { M: 150, m: 100, angle: 10, mu: 0.4 },
      { M: 160, m: 120, angle: 15, mu: 0.3 },
      { M: 180, m: 110, angle: 10, mu: 0.25 },
    ]);
    const g = 9.81;
    // In newtons, with the masses in grams.
    const [weight, drive] = [(run.M * g) / 1000, (run.m * g) / 1000];
    const back = weight * sin(run.angle);
    const normal = weight * cos(run.angle);
    const both = (run.M + run.m) / 1000;
    const speeds = tidy((drive - back - run.mu * normal) / both, 2);
    const mu = (drive - back - both * speeds) / normal;
    const [mass, tilt] = rand.of([
      [150, 15],
      [240, 10],
      [300, 20],
    ] as const);
    const push = ((mass * g) / 1000) * cos(tilt);
    const [hung, fast] = rand.of([
      [90, 0.8],
      [120, 1.2],
      [150, 1.5],
    ] as const);
    const rope = (hung / 1000) * (g - fast);
    return [
      number(
        `The speeds at the gates are ${va} m/s and ${vb} m/s, and the block needs ${t} s from A to B. How big is its acceleration?`,
        a,
        "m/s²",
        `$\\dfrac{${vb} - ${va}}{${t}} = ${tidy(a, 3)}$ m/s².`,
      ),
      number(
        `A block of ${mass} g slides on a track at ${tilt}°. How big is the normal force? Take g = 9.81 m/s².`,
        push,
        "N",
        `$N = Mg\\cos\\theta = ${tidy(mass / 1000, 3)} \\times 9.81 \\times \\cos ${tilt}° = ${tidy(push, 3)}$ N.`,
      ),
      number(
        `A load of ${hung} g pulls the block and goes down with ${fast} m/s². How big is the force in the rope?`,
        rope,
        "N",
        `$T = m(g - a) = ${hung / 1000} \\times (9.81 - ${fast}) = ${tidy(rope, 3)}$ N. That is less than its weight of ${tidy((hung * g) / 1000, 3)} N.`,
        1,
      ),
      number(
        `A load of ${run.m} g pulls a block of ${run.M} g up a track at ${run.angle}°, with a = ${speeds} m/s². How big is the kinetic coefficient? Count the acceleration of the load too.`,
        mu,
        "",
        `$mg = ${tidy(drive, 3)}$, $Mg\\sin\\theta = ${tidy(back, 3)}$ and $(M+m)a = ${tidy(both * speeds, 3)}$ N. The rest is the friction. Divide it by $Mg\\cos\\theta = ${tidy(normal, 3)}$ N: $\\mu_k = ${tidy(mu, 3)}$.`,
        3,
      ),
      choice(
        rand,
        "You put an extra 100 g on the block, on the same base. What should happen to the kinetic coefficient?",
        [
          "It stays the same, but the friction force grows",
          "It grows with the mass of the block",
          "It gets smaller, because the block is pressed harder",
          "Both the coefficient and the friction force stay the same",
        ],
        "The normal force grows, and the friction grows with it. Their ratio belongs to the two surfaces.",
      ),
      order(
        rand,
        "Put the work for one row of the table in order.",
        [
          "Weigh the block, the hook and the load",
          "Set the angle of the track",
          "Put the block with its card below gate A",
          "Let the block go, and catch it at the top",
          "Read both speeds and the time",
          "Work out the acceleration and the coefficient",
        ],
        "The masses and the angle have to be known first. The gates only measure while the card passes.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the difference between static and kinetic friction?",
      say: "Static friction holds a body at rest, and it grows with the pull up to a biggest value. Kinetic friction acts while the body slides, and it is a little smaller.",
    },
    {
      ask: "Which way does the friction act here, and why?",
      say: "Down the slope, because the block slides up. Kinetic friction always acts against the sliding.",
    },
    {
      ask: "How does a light gate measure a speed?",
      say: "The card on the block cuts the light for a short time. The width of the card over this time is the speed.",
    },
    {
      ask: "How do you get the acceleration?",
      say: "From two speeds. The speed at B minus the speed at A, over the time between the gates.",
    },
    {
      ask: "Why is the normal force smaller than the weight?",
      say: "On a slope, only the part of the weight that is square to the track presses on it. That is the weight times the cosine of the angle.",
    },
    {
      ask: "Why is the short formula of the sheet not exact?",
      say: "It takes the full weight of the load as the pull. But the load speeds up downwards, so the rope pulls a little less. The coefficient then comes out too high.",
    },
    {
      ask: "How could you find the static coefficient with the same track?",
      say: "Take the rope off, and lift the track slowly until the block just slips. The tangent of this angle is the static coefficient.",
    },
    {
      ask: "Does the coefficient depend on the area of the base?",
      say: "In this simple law, no. The same normal force on a bigger area just gives less pressure on each part.",
    },
    {
      ask: "Why do plastic and wood give different values?",
      say: "The coefficient belongs to a pair of surfaces. How rough they are, and how strongly they stick together, is different.",
    },
    {
      ask: "Which errors do you expect?",
      say: "Friction in the pulley, dust on the track, a rope that is not parallel to the track, and an angle that is not read exactly.",
    },
    {
      ask: "What would you see if the load were too small?",
      say: "The block would stay at rest, or stop between the gates. Then there is no acceleration to measure.",
    },
  ],
};
export default lesson;
