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
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { spring } from "./parts-dynamics";
import {
  arc,
  cos,
  degrees,
  force,
  push,
  sin,
  span,
  surface,
  tan,
  tidy,
  toward,
} from "./parts-statics";

/** A and B on one line, before and after: 24 pixels for a metre per second. */
const direct = [
  line(24, 110, 656, 110, { part: "line", tone: "soft", dashed: true }),
  text(560, 60, "line of impact", { part: "line", small: true }),
  circle(200, 110, 42, [], { part: "before" }),
  text(200, 40, "A", { part: "before" }),
  arrow(200, 110, 320, 110, { part: "before", tone: "action" }),
  text(286, 80, "5", { part: "before", tone: "action" }),
  circle(440, 110, 34, [], { part: "before" }),
  text(440, 48, "B", { part: "before" }),
  arrow(440, 110, 392, 110, { part: "before", tone: "action" }),
  text(382, 80, "2", { part: "before", tone: "action", at: "end" }),
  text(320, 178, "before", { part: "before" }),
  line(24, 290, 656, 290, { part: "line", tone: "soft", dashed: true }),
  circle(300, 290, 42, [], { part: "after" }),
  text(300, 222, "A", { part: "after" }),
  arrow(300, 290, 319, 290, { part: "after", tone: "action" }),
  text(250, 254, "0.8", { part: "after", tone: "action", at: "end" }),
  circle(410, 290, 34, [], { part: "after" }),
  text(410, 230, "B", { part: "after" }),
  arrow(410, 290, 514, 290, { part: "after", tone: "action" }),
  text(496, 260, "4.3", { part: "after", tone: "action" }),
  text(350, 362, "after", { part: "after" }),
];

const floor = 340;
/** A ball that jumps: every height is 0.64 of the one before. */
const bounces = [240, 153.6, 98.3].reduce<{ d: string; x: number }>(
  ({ d, x }, h, i) => {
    const w = 8 * Math.sqrt(h);
    return i
      ? {
          d: `${d}Q${x + w} ${floor - 2 * h} ${x + 2 * w} ${floor}`,
          x: x + 2 * w,
        }
      : {
          d: `M${x} ${floor - h}Q${x + w / 2} ${floor - h} ${x + w} ${floor}`,
          x: x + w,
        };
  },
  { d: "", x: 100 },
).d;
const bounce = [
  surface(40, floor, 650, floor, { tone: "soft" }),
  path(bounces, { tone: "action" }),
  dot(100, floor - 240),
  span(70, floor - 240, 70, floor, "", { part: "h0" }),
  text(54, 220, "h_0", { part: "h0", at: "end" }),
  span(323, floor - 153.6, 323, floor, "h_1", { part: "h1" }),
  span(501.5, floor - 98.3, 501.5, floor, "h_2", { part: "h2" }),
];

/** Where the velocity of A touches the rim. */
const [ax, ay] = toward(270, 200, 210, 60);
/** Two smooth discs that touch, with the axes n and t. 45 pixels for 1 m/s. */
const oblique = (numbers = true): Draw => [
  line(40, 200, 640, 200, { part: "axes", tone: "soft", dashed: true }),
  text(652, 200, "n", { part: "axes", at: "start" }),
  line(330, 40, 330, 350, { part: "axes", tone: "soft", dashed: true }),
  text(330, 16, "t", { part: "axes" }),
  circle(270, 200, 60, []),
  text(270, 112, "A"),
  circle(390, 200, 60, []),
  text(390, 112, "B"),
  push(ax, ay, 30, 180, { part: "v" }),
  numbers
    ? [
        text(112, 252, "4 m/s", { part: "v", at: "end" }),
        arc(270, 200, 104, 180, 210, { part: "v" }),
        text(142, 224, "30°", { part: "v", small: true, at: "end" }),
        arrow(ax - 180 * cos(30), ay + 90, ax, ay + 90, {
          part: "n",
          tone: "action",
        }),
        text(140, 350, "3.46", { part: "n", tone: "action" }),
        arrow(ax, ay + 90, ax, ay + 5, { part: "t", tone: "action" }),
        text(ax + 16, ay + 58, "2", { part: "t", tone: "action", at: "start" }),
      ]
    : [
        text(104, 256, "v_A", { at: "end" }),
        arc(270, 200, 104, 180, 210),
        text(142, 224, "α", { small: true, at: "end" }),
        arrow(560, 200, 456, 200),
        text(520, 168, "v_B"),
      ],
];

const after = [
  line(40, 220, 640, 220, { tone: "soft", dashed: true }),
  text(652, 220, "n", { at: "start" }),
  line(280, 40, 280, 350, { tone: "soft", dashed: true }),
  text(280, 16, "t"),
  circle(220, 220, 60, []),
  text(140, 180, "A", { at: "end" }),
  circle(340, 220, 60, []),
  text(340, 308, "B"),
  force(220, 220, degrees(Math.atan2(2, 0.346)), 91.4, {
    part: "a",
    tone: "action",
  }),
  text(222, 104, "v'_A", { part: "a", tone: "action", at: "end" }),
  arrow(340, 220, 480, 220, { part: "b", tone: "action" }),
  text(470, 188, "v'_B", { part: "b", tone: "action" }),
];

/** A block that falls on the pan of a spring, in up to three pictures. */
const pan = (x: number, top: number, look = {}) => [
  path(`M${x - 56} ${top}h112v14h-112z`, look),
  spring(x, 370, x, top + 14, look, { turns: 5, wide: 16, lead: 10 }),
];
const fall = (all = true) => [
  surface(20, 370, all ? 660 : 420, 370, { tone: "soft" }),
  all
    ? [
        box(80, 30, 70, 54, "A", { part: "one" }),
        pan(115, 250, { part: "one" }),
        text(58, 280, "B", { part: "one", at: "end" }),
        arrow(115, 88, 115, 168, { part: "one", tone: "action" }),
        text(130, 146, "v", { part: "one", tone: "action", at: "start" }),
        line(152, 84, 212, 84, { part: "one", tone: "soft" }),
        line(173, 250, 212, 250, { part: "one", tone: "soft" }),
        span(200, 84, 200, 250, "h", { part: "one" }),
        text(115, 4, "1 fall", { part: "one" }),
        box(305, 196, 70, 54, "A", { part: "two" }),
        pan(340, 250, { part: "two" }),
        arrow(340, 160, 340, 190, { part: "two", tone: "action" }),
        text(356, 164, "v'", { part: "two", tone: "action", at: "start" }),
        text(340, 4, "2 hit", { part: "two" }),
        line(400, 250, 640, 250, { part: "three", tone: "soft", dashed: true }),
        box(485, 252, 70, 54, "A", { part: "three" }),
        pan(520, 306, { part: "three" }),
        line(578, 306, 640, 306, { part: "three", tone: "soft" }),
        span(620, 250, 620, 306, "x", { part: "three" }),
        text(520, 4, "3 go down", { part: "three" }),
      ]
    : [
        box(175, 30, 70, 54, "A"),
        pan(210, 250),
        text(142, 256, "B", { at: "end" }),
        line(247, 84, 322, 84, { tone: "soft" }),
        line(268, 250, 322, 250, { tone: "soft" }),
        span(308, 84, 308, 250, "h"),
        text(240, 318, "k", { at: "start" }),
      ],
];

const lesson: Lesson = {
  id: "impact",
  course: "ME 2155",
  title: "Direct and oblique impact",
  topics: ["Direct and oblique impact"],
  asked:
    "In the finals of 2015, 2016, 2018 to 2022 and 2025, for 5 or 6 marks each. Two balls that hit each other at an angle came in five of these years.",
  recap: "write",
  stages: {
    direct: {
      label:
        "Before: A moves right with 5 metres per second and B moves left with 2. After: both move right, A with 0.8 and B with 4.3.",
      draw: direct,
    },
    kinds: {
      head: ["$e$", "Impact", "Energy"],
      rows: [
        ["1", "perfectly elastic", "all of it stays"],
        ["0 to 1", "as in real life", "some is lost"],
        ["0", "perfectly plastic", "the biggest loss"],
      ],
    },
    bounce: {
      label:
        "A ball falls from the height h0 and jumps on a floor. Every jump is lower than the last: h1, then h2.",
      draw: bounce,
    },
    oblique: {
      label:
        "Two smooth discs touch. The axis n goes through both centres, and t across it. A comes with 4 metres per second at 30 degrees to n: 3.46 along n and 2 along t.",
      draw: oblique(),
    },
    after: {
      label: "After the impact: A moves almost along t, and B moves along n.",
      draw: after,
    },
    fall: {
      label:
        "Three pictures. One: a block A falls the height h onto a pan B on a spring. Two: they hit and move together. Three: they press the spring down by x.",
      draw: fall(),
    },
    write: {
      steps: [
        "Draw $n$ along the line of impact, $t$ across it",
        "Along $t$: each one keeps its $v_t$",
        "Along $n$: $m_Av_A + m_Bv_B = m_Av'_A + m_Bv'_B$",
        "Along $n$: $v'_B - v'_A = e(v_A - v_B)$",
        "Fall, hit, go on: energy, momentum, energy",
      ],
    },
  },
  scenes: [
    {
      id: "direct",
      title: "Two equations for a hit",
      lines: [
        {
          say: "Two bodies hit each other. The line at right angles to their surfaces, where they touch, is the line of impact. Here both move along it.",
          cue: "direct:line,before",
        },
        {
          say: "The hit is so short that no other force matters. So the momentum of both together stays the same.",
          cue: "direct:before,after",
          formula: "m_Av_A + m_Bv_B\\,{=}\\,m_Av'_A + m_Bv'_B",
        },
        {
          say: "For two unknown speeds you need a second equation. It compares how fast they part with how fast they came together.",
          cue: "direct:before,after",
          formula: "e = \\dfrac{v'_B - v'_A}{v_A - v_B}",
        },
        {
          say: "This e is the coefficient of restitution. For one, no energy is lost. For zero, they move on together.",
          cue: "kinds",
          formula: "",
        },
      ],
    },
    {
      id: "numbers",
      title: "An example with signs",
      lines: [
        {
          say: "Take plus to the right. B comes from the other side, so its velocity is minus two.",
          cue: "direct:before",
          formula: "3(5) + 2(-2) = 3v'_A + 2v'_B",
        },
        {
          say: "They come together at seven metres per second. With one half for e, they part at half of that.",
          text: "They come together at 7 m/s. With $e = 0.5$, they part at half of that.",
          cue: "direct:before,after",
          formula: "v'_B - v'_A = 0.5(5 + 2) = 3.5",
        },
        {
          say: "Solve the two equations. Both come out with a plus, so both now move to the right.",
          cue: "direct:after",
          formula: "v'_A = 0.8, \\quad v'_B = 4.3\\ \\text{m/s}",
        },
      ],
    },
    {
      id: "bounce",
      title: "A ball on the floor",
      lines: [
        {
          say: "The floor stays at rest. So e is the speed after the hit over the speed before it. And the speed goes with the root of the height.",
          cue: "bounce:h0,h1",
          formula: "e = \\dfrac{v'}{v} = \\sqrt{\\dfrac{h_1}{h_0}}",
        },
        {
          say: "Every hit multiplies the height by the square of e.",
          cue: "bounce",
          formula: "h_2 = e^2h_1 = e^4h_0",
        },
      ],
      stop: {
        question:
          "A ball falls from 1 m onto a floor and comes back up to 0.64 m. How big is $e$?",
        say: "A ball falls from one metre onto a floor. It comes back up to sixty-four centimetres. How big is e?",
        choices: ["0.64", "0.36", "0.8", "0.41"],
        answer: 2,
        because:
          "$e$ compares speeds, and the speed goes with the root of the height: $\\sqrt{0.64} = 0.8$. The 0.64 is the part of the energy that is left.",
      },
    },
    {
      id: "oblique",
      title: "Hit at an angle",
      lines: [
        {
          say: "Now A comes at an angle, and both are smooth. Draw n along the line of impact, and t across it.",
          cue: "oblique:axes,v",
        },
        {
          say: "Split the velocity of A into these two directions.",
          cue: "oblique:axes,v,n,t",
          formula: "v_n = 4\\cos30^\\circ = 3.46, \\ v_t = 2",
        },
        {
          say: "Smooth bodies can't push each other along t. So in this direction, each one keeps what it had.",
          cue: "oblique:t,axes",
          formula: "(v'_A)_t = 2, \\quad (v'_B)_t = 0",
        },
        {
          say: "Along n, it is a direct impact. Use the same two equations as before.",
          text: "Along n, it is a direct impact. Use the same two equations as before. The masses are equal, and $e = 0.8$.",
          cue: "oblique:n,axes",
          formula: "(v'_A)_n = 0.35, \\quad (v'_B)_n = 3.12",
        },
        {
          say: "Put the two parts of A together again. B had nothing along t, so it goes off along the line of impact.",
          cue: "after",
          formula: "v'_A = \\sqrt{0.35^2 + 2^2} = 2.03",
        },
      ],
      stop: {
        question:
          "Two smooth balls hit each other at an angle. Which part of the velocity of each ball stays the same?",
        say: "Two smooth balls hit each other at an angle. Which part of the velocity of each ball stays the same?",
        choices: [
          "The part across the line of impact",
          "The part along the line of impact",
          "Both parts, if no energy is lost",
          "None of them",
        ],
        answer: 0,
        because:
          "Smooth surfaces push only along the line of impact. Across it no force acts on a ball, so this part stays, for any $e$.",
      },
    },
    {
      id: "phases",
      title: "Fall, hit, go on",
      lines: [
        {
          say: "Many questions have three phases. A block falls, it hits a pan, and then both go down on the spring.",
          cue: "fall",
        },
        {
          say: "For the fall and for the way down, use energy. For the hit, use only momentum: much of the energy is lost there.",
          cue: "fall:two",
          formula: "v = \\sqrt{2gh}, \\quad v' = \\dfrac{m_Av}{m_A + m_B}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the two axes first.",
          cue: "write:1",
        },
        {
          say: "Along t, write that each one keeps its part.",
          cue: "write:2",
        },
        {
          say: "Along n, write the momentum, with signs.",
          cue: "write:3",
        },
        {
          say: "Then the restitution. Watch the order: after, B minus A. Before, A minus B.",
          cue: "write:4",
        },
        {
          say: "When something falls or swings, name the phase and its law.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const mA = rand.of([2, 4]);
    const mB = rand.of([1, 3, 5]);
    const vA = rand.of([4, 6, 8]);
    const vB = rand.of([1, 2]);
    const e = rand.of([0.5, 0.6, 0.9]);
    const total = mA * vA - mB * vB;
    const apart = e * (vA + vB);
    const h0 = rand.of([1, 2, 2.5]);
    const eB = rand.of([0.7, 0.8, 0.9]);
    const w1 = rand.of([20, 30]);
    const w2 = rand.of([10, 25, 40]);
    const vW = rand.of([1.5, 2, 3]);
    const clay = rand.of([0.1, 0.2, 0.3]);
    const wood = rand.of([1.4, 2.8]);
    const fast = rand.of([12, 15, 20]);
    const slow = (clay * fast) / (clay + wood);
    const alpha = rand.of([30, 40, 50]);
    const eF = rand.of([0.6, 0.75]);
    return [
      number(
        `A has a mass of ${mA} kg and moves to the right with ${vA} m/s. B has ${mB} kg and moves to the left with ${vB} m/s. They hit in a direct impact with $e = ${e}$. What is the velocity of B after it? Take the right as plus.`,
        (total + mA * apart) / (mA + mB),
        "m/s",
        `Momentum: $${mA}v'_A + ${mB === 1 ? "" : mB}v'_B = ${mA * vA} - ${mB * vB} = ${total}$. Restitution: $v'_B - v'_A = ${e}(${vA} + ${vB}) = ${tidy(apart, 2)}$. So $v'_B = (${total} + ${mA} \\times ${tidy(apart, 2)})/${mA + mB} = ${tidy((total + mA * apart) / (mA + mB), 2)}$ m/s.`,
      ),
      number(
        `A ball falls from a height of ${h0} m onto a hard floor, with $e = ${eB}$. How high does it come after the second hit?`,
        h0 * eB ** 4,
        "m",
        `Every hit multiplies the speed by $e$ and the height by $e^2$. So $h_2 = e^4h_0 = ${eB}^4 \\times ${h0} = ${tidy(h0 * eB ** 4, 3)}$ m.`,
      ),
      number(
        `A wagon of ${w1} t rolls with ${vW} m/s against a wagon of ${w2} t at rest, and they stay together. How much of the energy is lost in the hit?`,
        (100 * w2) / (w1 + w2),
        "%",
        `$v' = ${w1} \\times ${vW}/${w1 + w2} = ${tidy((w1 * vW) / (w1 + w2), 3)}$ m/s. The energy goes from ${tidy(0.5 * w1 * vW * vW, 2)} kJ to ${tidy((0.5 * (w1 * vW) ** 2) / (w1 + w2), 2)} kJ, so $m_B/(m_A + m_B) = ${tidy((100 * w2) / (w1 + w2))}$ % is lost.`,
      ),
      number(
        `A piece of clay of ${clay} kg flies level with ${fast} m/s and sticks to a block of ${wood} kg, which hangs on a cord. How high does the block swing? Use $g = 9.81$ m/s², and answer in centimetres.`,
        (100 * slow ** 2) / 19.62,
        "cm",
        `The hit, momentum: $v' = ${clay} \\times ${fast}/${tidy(clay + wood, 2)} = ${tidy(slow, 3)}$ m/s. The swing, energy: $h = v'^2/2g = ${tidy(slow ** 2 / 19.62, 4)}$ m, which is ${tidy((100 * slow ** 2) / 19.62, 2)} cm.`,
      ),
      number(
        `A ball hits a smooth floor at an angle of ${alpha}° with the floor, with $e = ${eF}$. At which angle with the floor does it leave?`,
        degrees(Math.atan(eF * tan(alpha))),
        "°",
        `The part along the floor stays, and the part across it is multiplied by $e$. So $\\tan\\beta = ${eF}\\tan ${alpha}^\\circ = ${tidy(eF * tan(alpha), 3)}$, and $\\beta = ${tidy(degrees(Math.atan(eF * tan(alpha))))}^\\circ$.`,
      ),
      sort(
        rand,
        "Which law do you use for which phase?",
        {
          Energy: [
            "A hammer swings down on its rod, without friction",
            "A pan with a block on it presses its spring",
          ],
          Momentum: [
            "Two wagons hit each other and stay together",
            "A ball of clay sticks to a hanging block",
          ],
        },
        "In a hit, energy is lost, and you don't know how much. Momentum stays, because the hit is so short.",
      ),
      choice(
        rand,
        "A ball hits a second ball of the same mass, which is at rest. The impact is direct and perfectly elastic. What happens?",
        [
          "The first stops, and the second goes on with its speed",
          "Both go on with half of the speed",
          "The first comes back with the same speed",
          "Both go on with the full speed",
        ],
        "$v'_A + v'_B = v$ and $v'_B - v'_A = v$. So $v'_A = 0$ and $v'_B = v$: equal masses exchange their velocities.",
      ),
    ];
  },
  written: [
    (rand) => {
      const vA = rand.of([5, 6]);
      const alpha = rand.of([30, 40]);
      const mA = 2;
      const mB = rand.of([3, 4]);
      const vB = rand.of([1, 2]);
      const e = rand.of([0.7, 0.8]);
      const [n, t] = [vA * cos(alpha), vA * sin(alpha)];
      const total = mA * n - mB * vB;
      const apart = e * (n + vB);
      const a = (total - mB * apart) / (mA + mB);
      const b = (total + mA * apart) / (mA + mB);
      return {
        ask: `Two smooth discs hit each other as shown. A has a mass of ${mA} kg and $v_A$ = ${vA} m/s at α = ${alpha}°. B has a mass of ${mB} kg and $v_B$ = ${vB} m/s. The coefficient of restitution is ${e}. Find the magnitude and the direction of the velocity of each disc after the impact.`,
        guide: [
          [
            1,
            `$n$ along the line of impact, plus to the right: $(v_A)_n = ${tidy(n, 3)}$, $(v_A)_t = ${tidy(t, 3)}$, $(v_B)_n = -${vB}$, $(v_B)_t = 0$`,
          ],
          [
            1,
            `No friction, so along $t$ nothing changes: $(v'_A)_t = ${tidy(t, 3)}$ m/s, $(v'_B)_t = 0$`,
          ],
          [
            1,
            `Momentum along $n$: $${mA}(v'_A)_n + ${mB}(v'_B)_n = ${tidy(total, 3)}$`,
          ],
          [
            1,
            `Restitution along $n$: $(v'_B)_n - (v'_A)_n = ${e}(${tidy(n, 3)} + ${vB}) = ${tidy(apart, 3)}$`,
          ],
          [
            1,
            `So $(v'_A)_n = ${tidy(a, 2)}$ m/s and $(v'_B)_n = ${tidy(b, 2)}$ m/s`,
          ],
          [
            1,
            `$v'_A = ${tidy(Math.hypot(a, t), 2)}$ m/s, to the upper left at ${tidy(degrees(Math.atan2(t, -a)))}° to the line of impact. $v'_B = ${tidy(b, 2)}$ m/s, to the right`,
          ],
        ],
        figure: {
          label:
            "Two discs touch, with the axis n through both centres. A comes from the lower left at the angle α to n. B comes from the right along n.",
          draw: oblique(false),
        },
      };
    },
    (rand) => {
      const mA = rand.of([12, 20, 25]);
      const mB = rand.of([4, 5, 8]);
      const h = rand.of([1.2, 1.5, 1.8]);
      const k = rand.of([10, 15, 25]);
      const v = Math.sqrt(2 * 9.81 * h);
      const both = (mA * v) / (mA + mB);
      const x0 = (mB * 9.81) / (k * 1000);
      const energy = 0.5 * (mA + mB) * both * both;
      const x =
        (mA * 9.81 + Math.sqrt((mA * 9.81) ** 2 + 2 * k * 1000 * energy)) /
        (k * 1000);
      return {
        ask: `A block A of ${mA} kg falls from h = ${h} m onto the pan B of ${mB} kg, which rests on a spring with k = ${k} kN/m. The impact is perfectly plastic. How far does the pan go down at most?`,
        guide: [
          [
            1,
            `Fall, energy: $v = \\sqrt{2 \\times 9.81 \\times ${h}} = ${tidy(v, 3)}$ m/s`,
          ],
          [
            1.5,
            `Impact, momentum: $${mA} \\times ${tidy(v, 3)} = ${mA + mB}v'$, so $v' = ${tidy(both, 3)}$ m/s`,
          ],
          [
            1,
            `The spring already carries the pan: $x_0 = m_Bg/k = ${tidy(x0 * 1000, 2)}$ mm`,
          ],
          [
            1.5,
            `Way down, energy: $\\tfrac12(m_A + m_B)v'^2 + \\tfrac12kx_0^2 + (m_A + m_B)gx = \\tfrac12k(x_0 + x)^2$`,
          ],
          [
            1,
            `This is $${tidy(k * 500)}x^2 - ${tidy(mA * 9.81, 2)}x - ${tidy(energy)} = 0$, so $x = ${tidy(x * 1000)}$ mm`,
          ],
        ],
        figure: {
          label:
            "A block A at the height h above a pan B, which rests on a spring k.",
          draw: fall(false),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "11d2765f-994f-4b7d-a785-eecc8e31eec3",
      "a2846da7-4933-437f-8015-4909312f6af8",
      "37b667a2-2915-4dc0-a020-d8ed0fc8e4ee",
      "2fa90a40-4db1-4a6b-a2bb-d80d53a24c20",
      "0af5e804-198f-4df6-a10b-2d0342da24c3",
      "c6ea60bd-421d-421a-8512-59830979d317",
    ],
  },
};
export default lesson;
