import { arrow, box, circle, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { equals, onCable } from "./parts-dynamics";
import {
  arc,
  block,
  cos,
  force,
  push,
  shape,
  sin,
  surface,
  tidy,
  toward,
} from "./parts-statics";

/** All forces on a crate, and what they do to it. */
const crate = [
  box(100, 170, 120, 80),
  force(160, 205, 270, 125, { part: "w" }),
  text(178, 326, "W", { part: "w", at: "start" }),
  push(124, 253, 90, 82, { part: "n" }),
  text(106, 322, "N", { part: "n", at: "end" }),
  arrow(98, 238, 22, 238, { part: "f" }),
  text(54, 210, "F", { part: "f" }),
  force(222, 194, 20, 104, { part: "p", tone: "action" }),
  text(334, 148, "P", { part: "p", tone: "action" }),
  line(222, 194, 316, 194, { part: "p", tone: "soft", dashed: true }),
  text(276, 218, "20°", { part: "p", small: true }),
  equals(382, 210),
  box(438, 170, 120, 80, "", { part: "ma" }),
  arrow(560, 210, 650, 210, { part: "ma", tone: "action" }),
  text(606, 180, "ma", { part: "ma", tone: "action" }),
];

/** The two pairs of pictures for two blocks on one cable. */
const pairs = [
  box(80, 62, 110, 56, "A", { part: "a" }),
  arrow(192, 90, 272, 90, { part: "a", tone: "action" }),
  text(292, 90, "T", { part: "a", tone: "action" }),
  push(102, 121, 90, 52, { part: "a" }),
  text(86, 156, "N_A", { part: "a", at: "end" }),
  force(168, 120, 270, 52, { part: "a" }),
  text(184, 160, "W_A", { part: "a", at: "start" }),
  equals(362, 90, { part: "a" }),
  box(430, 62, 110, 56, "A", { part: "a" }),
  arrow(542, 90, 632, 90, { part: "a", tone: "action" }),
  text(592, 56, "m_A a_A", { part: "a", tone: "action" }),
  box(80, 272, 110, 56, "B", { part: "b" }),
  force(108, 270, 90, 56, { part: "b", tone: "action" }),
  text(90, 230, "T", { part: "b", tone: "action", at: "end" }),
  force(162, 270, 90, 56, { part: "b", tone: "action" }),
  text(180, 230, "T", { part: "b", tone: "action", at: "start" }),
  force(135, 330, 270, 66, { part: "b" }),
  text(153, 378, "W_B", { part: "b", at: "start" }),
  equals(362, 300, { part: "b" }),
  box(430, 272, 110, 56, "B", { part: "b" }),
  force(485, 330, 270, 66, { part: "b", tone: "action" }),
  text(503, 378, "m_B a_B", { part: "b", tone: "action", at: "start" }),
];

const slopeAngle = 35;
/** A block on a wedge that can slide on the floor. */
const wedge = (angle: string, more = true) => [
  surface(60, 350, 650, 350, { tone: "soft" }),
  shape(
    [
      [170, 348],
      [510, 348],
      [510, 110],
    ],
    { part: "a" },
  ),
  text(440, 306, "A", { part: "a" }),
  block(330, 236, 110, 68, slopeAngle, { part: "b" }),
  text(...toward(330, 236, 90 + slopeAngle, 34), "B", { part: "b" }),
  arc(170, 348, 76, 0, slopeAngle, { part: "angle" }),
  text(258, 324, angle, { part: "angle", at: "start" }),
  more
    ? [
        arrow(526, 290, 630, 290, { part: "aa", tone: "action" }),
        text(576, 258, "a_A", { part: "aa", tone: "action" }),
        force(259, 243, 180 + slopeAngle, 90, { part: "rel", tone: "action" }),
        text(200, 226, "a_{B/A}", { part: "rel", tone: "action", at: "end" }),
      ]
    : [],
];

const small = (x: number) =>
  shape([
    [x, 290],
    [x + 180, 290],
    [x + 180, 164],
  ]);
const wedgeFree = [
  small(60),
  push(150, 226, 305, 96, { part: "n", tone: "action" }),
  text(82, 130, "N", { part: "n", tone: "action", at: "end" }),
  line(150, 226, 150, 116, { part: "n", tone: "soft", dashed: true }),
  text(116, 110, "35°", { part: "n", small: true }),
  force(200, 250, 270, 112, { part: "other" }),
  text(218, 350, "W_A", { part: "other", at: "start" }),
  push(110, 293, 90, 74, { part: "other" }),
  text(92, 350, "R", { part: "other", at: "end" }),
  equals(330, 240),
  small(390),
  arrow(572, 240, 660, 240, { part: "ma", tone: "action" }),
  text(618, 206, "m_A a_A", { part: "ma", tone: "action" }),
];

const blockFree = [
  block(160, 236, 120, 76, slopeAngle),
  force(138, 206, 270, 150, { part: "w" }),
  text(120, 344, "W_B", { part: "w", at: "end" }),
  push(162, 238, 90 + slopeAngle, 120, { part: "n" }),
  text(246, 334, "N", { part: "n", at: "start" }),
  equals(330, 220),
  block(500, 236, 120, 76, slopeAngle),
  arrow(478, 206, 612, 206, { part: "aa", tone: "action" }),
  text(626, 172, "m_B a_A", { part: "aa", tone: "action" }),
  force(478, 206, 180 + slopeAngle, 124, { part: "rel", tone: "action" }),
  text(392, 314, "m_B a_{B/A}", { part: "rel", tone: "action" }),
  dot(478, 206),
];

/** The bob of a pendulum: its forces, and what they do. */
const bobAt = (x: number): [number, number] => [x + 115, 239];
const bob = [
  line(130, 40, ...bobAt(130), { tone: "soft", dashed: true }),
  line(130, 40, 130, 300, { tone: "soft", dashed: true }),
  dot(130, 40),
  text(108, 40, "O", { at: "end" }),
  arc(130, 40, 90, 270, 300),
  text(166, 156, "θ"),
  circle(...bobAt(130), 14),
  force(...toward(...bobAt(130), 120, 14), 120, 104, {
    part: "forces",
    tone: "action",
  }),
  text(218, 118, "T", { part: "forces", tone: "action", at: "start" }),
  force(245, 253, 270, 96, { part: "forces" }),
  text(263, 336, "W", { part: "forces", at: "start" }),
  equals(370, 210),
  circle(...bobAt(430), 14),
  force(...toward(...bobAt(430), 120, 14), 120, 110, {
    part: "n",
    tone: "action",
  }),
  text(508, 134, "mv^2/l", { part: "n", tone: "action", at: "start" }),
  force(...toward(...bobAt(430), 210, 14), 210, 90, {
    part: "t",
    tone: "action",
  }),
  text(456, 322, "ma_t", { part: "t", tone: "action" }),
];

const lesson: Lesson = {
  id: "newton-second-law",
  course: "ME 2155",
  title: "Newton's second law at work",
  topics: ["Newton’s second law of motion"],
  asked:
    "In every final since 2016 except 2021, for 5 or 6 marks. A block on a wedge that can move came in five finals. The others were blocks on a cable, a push on a rough floor, and motion on a circle.",
  recap: "write",
  stages: {
    crate: {
      label:
        "Left, a crate with its weight W, the normal force N, the friction F to the left and the pull P at 20 degrees above the horizontal. An equals sign. Right, the crate with one arrow, m times a, to the right.",
      draw: crate,
    },
    cable: {
      label:
        "Block A lies on a smooth table. Its cable runs over a pulley at the edge, down around a pulley on block B, and up to the ceiling.",
      draw: onCable(false),
    },
    pairs: {
      label:
        "Block A with its weight, the normal force and the tension T equals A with m A a A to the right. Block B with two tensions T up and its weight down equals B with m B a B down.",
      draw: pairs,
    },
    wedge: {
      label:
        "Block B lies on the slope of wedge A, which can slide on a smooth floor. The wedge accelerates to the right, and the block slides down the slope to the left.",
      draw: wedge("35°"),
    },
    wedgeFree: {
      label:
        "Wedge A with the push N of the block at a right angle to the slope, its weight and the push R of the floor. This equals m A a A to the right.",
      draw: wedgeFree,
    },
    blockFree: {
      label:
        "Block B with its weight and the push N of the wedge. This equals two arrows: m B a A to the right, and m B a B relative to A down the slope.",
      draw: blockFree,
    },
    bob: {
      label:
        "The bob of a pendulum with the pull T of the cord and the weight W. This equals m v squared over l towards O, and m a t across the cord.",
      draw: bob,
    },
    write: {
      steps: [
        "How do the accelerations belong together?",
        "One pair for each body: forces $= m\\vec a$",
        "Axes along the motion",
        "$\\Sigma F_x = ma_x, \\ \\Sigma F_y = ma_y$",
        "Circle: $\\Sigma F_n = \\dfrac{mv^2}{\\rho}, \\ \\Sigma F_t = ma_t$",
        "Solve. Check: is $N$ positive?",
      ],
    },
  },
  scenes: [
    {
      id: "pair",
      title: "Two pictures and an equals sign",
      lines: [
        {
          say: "At rest, all forces add up to zero. When a body speeds up, they add up to its mass times its acceleration.",
          cue: "crate",
          formula: "\\Sigma\\vec F = m\\vec a",
        },
        {
          say: "Draw it just like that. On the left the free body diagram, with every force. On the right the kinetic diagram, with only m times a.",
          cue: "crate:p,w,n,f,ma",
        },
        {
          say: "Here a rope pulls a crate over a rough floor. Read both pictures along x.",
          cue: "crate:p,f,ma",
          formula: "P\\cos 20^\\circ - F = ma",
        },
        {
          say: "Now along y. Nothing speeds up there. The rope lifts a little, so N is smaller than the weight.",
          cue: "crate:n,w,p",
          formula: "N = W - P\\sin 20^\\circ",
        },
        {
          say: "The crate slides, so friction is mu k times N. Put this in, and solve. With our numbers the pull is one hundred and seventy-two newtons.",
          text: "The crate slides, so $F = \\mu_kN$. With $\\mu_k = 0.2$, 50 kg and 1.5 m/s², the pull is 172 N.",
          cue: "crate:f,p,ma",
          formula:
            "P = \\dfrac{50(1.5 + 0.2g)}{\\cos 20^\\circ + 0.2\\sin 20^\\circ}",
        },
      ],
      stop: {
        question:
          "Now you push the crate from behind, and your push points a little downwards. What is N?",
        choices: [
          "Smaller than the weight",
          "Equal to the weight",
          "Bigger than the weight",
          "Zero",
        ],
        answer: 2,
        because:
          "The push presses the crate on the floor: $N = W + P\\sin\\theta$. So the friction grows too. Never write $N = W$ without a look at the picture.",
      },
    },
    {
      id: "blocks",
      title: "Two blocks on one cable",
      lines: [
        {
          say: "A has forty kilograms and lies on a smooth table. B has sixty and hangs in the loop. What happens when you let go?",
          text: "A has 40 kg and lies on a smooth table. B has 60 kg and hangs in the loop. What happens when you let go?",
          cue: "cable:a,b,left,right,top",
        },
        {
          say: "First the cable. A moves twice as far as B, so its acceleration is twice as big.",
          cue: "cable:left,right,top",
          formula: "a_A = 2a_B",
        },
        {
          say: "Then a pair of pictures for each block. Only the cable pulls A sideways.",
          cue: "pairs:a",
          formula: "T = 40\\,a_A",
        },
        {
          say: "B hangs from two pieces, and its weight wins. Take down as plus, because B goes down.",
          cue: "pairs:b",
          formula: "60g - 2T = 60\\,a_B",
        },
        {
          say: "Three equations for three unknowns. The tension is much less than half the weight of B, because B speeds up downwards.",
          cue: "pairs:a,b",
          formula: "a_A = 5.35, \\ a_B = 2.68, \\ T = 214",
        },
      ],
      stop: {
        question:
          "A bucket of 10 kg hangs on a rope. It speeds up downwards with 2 m/s². How big is the tension?",
        say: "A bucket of ten kilograms hangs on a rope. It speeds up downwards with two metres per second squared. How big is the tension?",
        choices: ["98.1 N", "118.1 N", "20 N", "78.1 N"],
        answer: 3,
        because:
          "$W - T = ma$, so $T = 10(9.81 - 2) = 78.1$ N. It would be 98.1 N at rest, and 118.1 N on the way to a higher speed upwards.",
      },
    },
    {
      id: "wedge",
      title: "A block on a wedge",
      lines: [
        {
          say: "Now the wedge can move too, and nothing has friction. B slides down to the left. So it pushes the wedge to the right.",
          cue: "wedge",
        },
        {
          say: "B rides on the wedge. So its acceleration is that of the wedge, plus its own along the slope.",
          cue: "wedge:aa,rel,b",
          formula: "\\vec a_B = \\vec a_A + \\vec a_{B/A}",
        },
        {
          say: "Take the wedge. Only the level part of N speeds it up.",
          cue: "wedgeFree",
          formula: "N\\sin\\theta = m_Aa_A",
        },
        {
          say: "Take the block, across the slope. The wedge runs away under it, so N is smaller than for a fixed slope.",
          cue: "blockFree:n,w,aa",
          formula: "W_B\\cos\\theta - N = m_Ba_A\\sin\\theta",
        },
        {
          say: "And along the slope. These three equations give both accelerations.",
          cue: "blockFree:w,aa,rel",
          formula: "W_B\\sin\\theta = m_B(a_{B/A} - a_A\\cos\\theta)",
        },
      ],
    },
    {
      id: "circle",
      title: "On a circle",
      lines: [
        {
          say: "For a pendulum, use the directions n and t. Along the cord, the forces have to give v squared over l.",
          cue: "bob:forces,n",
          formula: "T - W\\cos\\theta = \\dfrac{mv^2}{l}",
        },
        {
          say: "Across the cord, only the weight is left. It changes the speed.",
          cue: "bob:forces,t",
          formula: "W\\sin\\theta = ma_t",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First find how the accelerations belong together, from the cable or from the wedge.",
          cue: "write:1",
        },
        {
          say: "Then draw a free body diagram and a kinetic diagram for each body.",
          cue: "write:2",
        },
        {
          say: "Lay the axes along the motion, and read both pictures.",
          cue: "write:4",
        },
        {
          say: "On a circle, the normal direction gets m v squared over rho.",
          cue: "write:5",
        },
        {
          say: "Solve, and look at the signs. A cable can't push, and a floor can't pull.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const m = rand.of([20, 40, 60]);
    const a = rand.of([1, 1.5, 2]);
    const mu = rand.of([0.2, 0.25, 0.3]);
    const p = (m * (a + mu * 9.81)) / (cos(30) + mu * sin(30));
    const lift = rand.of([200, 350, 500]);
    const up = rand.of([0.8, 1.2, 2]);
    const [mA, mB] = rand.of([
      [6, 4],
      [10, 5],
      [15, 10],
    ]);
    const [big, little] = rand.of([
      [10, 2],
      [20, 6],
      [25, 8],
    ]);
    const theta = rand.of([20, 30, 40]);
    const aA =
      (little * 9.81 * sin(theta) * cos(theta)) /
      (big + little * sin(theta) ** 2);
    const l = rand.of([1.2, 1.6, 2.5]);
    const times = rand.of([1.5, 2, 3]);
    const at = rand.of([20, 40]);
    const v = Math.sqrt((times - cos(at)) * 9.81 * l);
    return [
      number(
        `A rope at 30° above the horizontal pulls a box of ${m} kg over a floor with $\\mu_k = ${mu}$. The box speeds up with ${a} m/s². How big is the pull? Use $g = 9.81$ m/s².`,
        p,
        "N",
        `$N = mg - P\\sin 30^\\circ$ and $P\\cos 30^\\circ - \\mu_kN = ma$. So $P = \\dfrac{m(a + \\mu_kg)}{\\cos 30^\\circ + \\mu_k\\sin 30^\\circ} = ${tidy(p)}$ N.`,
      ),
      number(
        `A crane lifts ${lift} kg and speeds it up with ${up} m/s² upwards. How big is the pull in the cable? Use $g = 9.81$ m/s².`,
        lift * (9.81 + up),
        "N",
        `$T - mg = ma$, so $T = ${lift} \\times (9.81 + ${up}) = ${tidy(lift * (9.81 + up))}$ N.`,
      ),
      number(
        `Block A of ${mA} kg lies on a smooth table. A cord runs from it over a light pulley at the edge to block B of ${mB} kg, which hangs freely. How big is the acceleration of the blocks?`,
        (mB * 9.81) / (mA + mB),
        "m/s²",
        `$T = ${mA}a$ and $${mB}g - T = ${mB}a$. Add them: $a = ${mB} \\times 9.81/${mA + mB} = ${tidy((mB * 9.81) / (mA + mB), 2)}$ m/s².`,
      ),
      number(
        `A block of ${little} kg slides on a wedge of ${big} kg with a slope of ${theta}°. The wedge stands on a floor, and nothing has friction. How big is the acceleration of the wedge?`,
        aA,
        "m/s²",
        `$N\\sin\\theta = m_Aa_A$ and $N = m_B(g\\cos\\theta - a_A\\sin\\theta)$. So $a_A = \\dfrac{m_Bg\\sin\\theta\\cos\\theta}{m_A + m_B\\sin^2\\theta} = ${tidy(aA, 2)}$ m/s².`,
      ),
      number(
        `The bob of a pendulum hangs on a cord of ${l} m. When the cord makes ${at}° with the vertical, its pull is ${times} times the weight of the bob. How fast is the bob?`,
        v,
        "m/s",
        `$T - W\\cos\\theta = mv^2/l$. So $v^2 = (${times} - \\cos ${at}^\\circ)gl$, and $v = ${tidy(v, 2)}$ m/s.`,
      ),
      sort(
        rand,
        "You draw the pair of pictures for a block B that slides on a moving wedge A. In which picture does each arrow belong?",
        {
          "Free body diagram": ["The weight of B", "The push N of the wedge"],
          "Kinetic diagram": ["$m_B\\vec a_A$", "$m_B\\vec a_{B/A}$"],
        },
        "On the left stand only things that other bodies do to B. $m\\vec a$ is no force. It is what the forces cause.",
      ),
      choice(
        rand,
        "A block slides down a wedge that is free to move. How does N compare with the N on a fixed wedge?",
        [
          "It is smaller, because the wedge moves away",
          "It is bigger, because the wedge pushes back",
          "It is the same, because the slope is the same",
          "It is zero, because there is no friction",
        ],
        "Across the slope: $N = W\\cos\\theta - m_Ba_A\\sin\\theta$. The second term is there only when the wedge moves.",
      ),
    ];
  },
  written: [
    (rand) => {
      const mA = rand.of([20, 30, 50]);
      const mB = rand.of([80, 120, 150]);
      const aA = (mB * 9.81) / (2 * mA + mB / 2);
      return {
        ask: `Block A has ${mA} kg and block B has ${mB} kg. They start from rest. The table is smooth, and the pulleys have no mass and no friction. Find the acceleration of each block, the tension in the cable, and the pull in the cord that joins B to its pulley.`,
        guide: [
          [1, "The cable: $x_A + 2y_B$ is constant, so $a_B = \\tfrac12a_A$"],
          [
            1.5,
            "Free body diagram = kinetic diagram for A and for B, with every force",
          ],
          [1, `A: $T = ${mA}a_A$`],
          [1, `B: $${mB} \\times 9.81 - 2T = ${mB}a_B$`],
          [
            1,
            `$a_A = ${tidy(aA, 2)}$ m/s² to the right, $a_B = ${tidy(aA / 2, 2)}$ m/s² down`,
          ],
          [
            0.5,
            `$T = ${tidy(mA * aA, 0)}$ N, and the cord of B has $2T = ${tidy(2 * mA * aA, 0)}$ N`,
          ],
        ],
        figure: {
          label:
            "Block A lies on a table. Its cable runs over a pulley at the edge, down around a pulley on block B, and up to the ceiling.",
          draw: onCable(false),
        },
      };
    },
    (rand) => {
      const mA = rand.of([15, 25, 40]);
      const mB = rand.of([5, 8, 10]);
      const theta = rand.of([25, 35, 40]);
      const aA =
        (mB * 9.81 * sin(theta) * cos(theta)) / (mA + mB * sin(theta) ** 2);
      const rel = 9.81 * sin(theta) + aA * cos(theta);
      return {
        ask: `Block B of ${mB} kg starts from rest and slides on wedge A of ${mA} kg, with θ = ${theta}°. The wedge stands on a level floor. Neglect friction. Find (i) the acceleration of the wedge, (ii) the acceleration of the block relative to the wedge.`,
        guide: [
          [1, "$\\vec a_B = \\vec a_A + \\vec a_{B/A}$, with both directions"],
          [
            1.5,
            "Free body diagram = kinetic diagram for the wedge and for the block",
          ],
          [1, `Wedge, level: $N\\sin ${theta}^\\circ = ${mA}a_A$`],
          [
            1,
            `Block, across the slope: $N - ${mB}g\\cos ${theta}^\\circ = -${mB}a_A\\sin ${theta}^\\circ$, so (i) $a_A = ${tidy(aA, 2)}$ m/s² to the right`,
          ],
          [
            1.5,
            `Block, along the slope: $${mB}g\\sin ${theta}^\\circ = ${mB}(a_{B/A} - a_A\\cos ${theta}^\\circ)$, so (ii) $a_{B/A} = ${tidy(rel, 2)}$ m/s², down the slope`,
          ],
        ],
        figure: {
          label:
            "Block B on the slope of wedge A, which stands on a level floor. The slope has the angle theta.",
          draw: wedge("θ", false),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "825ea4df-090b-4536-954e-dce77e599705",
      "19013a52-ff21-4457-8e43-e6e6156ea7e2",
      "d5c1ef59-cfc5-495e-ae44-e11e2fd50a5f",
      "4c9f2b78-1202-48b2-92a8-3bf4b00b6310",
      "db763242-3951-431b-bd8d-4b0028af973b",
      "79d9c5c5-a5a7-4fb8-9b43-3d058d2efb49",
    ],
  },
};
export default lesson;
