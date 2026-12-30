import { arrow, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  block,
  degrees,
  force,
  push,
  shape,
  span,
  surface,
  tan,
  tidy,
} from "./parts-statics";

/** Block A against a wall, on a wedge B of 15 degrees that P drives in. */
const wedge = [
  surface(90, 60, 90, 370),
  surface(90, 370, 640, 370),
  shape(
    [
      [93, 150],
      [340, 150],
      [340, 277],
      [93, 343],
    ],
    { part: "a" },
  ),
  text(216, 220, "A", { part: "a" }),
  shape(
    [
      [120, 367],
      [560, 367],
      [560, 220],
      [120, 338],
    ],
    { part: "b" },
  ),
  text(440, 322, "B", { part: "b" }),
  push(216, 148, 270, 110, { part: "w" }),
  text(238, 70, "W", { part: "w", at: "start" }),
  push(562, 300, 180, 96, { part: "p", tone: "action" }),
  text(620, 266, "P", { part: "p", tone: "action" }),
  line(342, 278, 548, 278, { part: "angle", dashed: true }),
  text(524, 252, "θ", { part: "angle" }),
];

const blockFree = [
  shape([
    [230, 130],
    [470, 130],
    [470, 226],
    [230, 290],
  ]),
  text(290, 190, "A"),
  push(350, 128, 270, 110, { part: "w" }),
  text(372, 50, "W", { part: "w", at: "start" }),
  push(228, 214, -11.3, 140, { part: "r1", tone: "action" }),
  line(84, 214, 228, 214, { part: "r1", dashed: true }),
  text(150, 160, "R_1", { part: "r1", tone: "action" }),
  text(72, 202, "φ_s", { part: "r1", at: "end" }),
  push(350, 259, 116.3, 160, { part: "r2", tone: "action" }),
  line(350, 259, 350, 408, { part: "r2", dashed: true }),
  text(434, 372, "R_2", { part: "r2", tone: "action", at: "start" }),
  text(334, 376, "θ + φ_s", { part: "r2", at: "end" }),
  arc(350, 259, 118, 270, 296.3, { part: "r2" }),
];

const wedgeFree = [
  shape([
    [130, 252],
    [540, 252],
    [540, 114],
    [130, 224],
  ]),
  text(490, 190, "B"),
  push(320, 173, 296.3, 150, { part: "r2", tone: "action" }),
  text(232, 70, "R_2", { part: "r2", tone: "action", at: "end" }),
  push(542, 184, 180, 110, { part: "p", tone: "action" }),
  text(612, 150, "P", { part: "p", tone: "action" }),
  push(350, 254, 78.7, 140, { part: "r3" }),
  line(350, 254, 350, 396, { part: "r3", dashed: true }),
  text(306, 372, "R_3", { part: "r3", at: "end" }),
  text(368, 378, "φ_s", { part: "r3", at: "start" }),
];

/** One turn of a thread, unrolled into a slope. */
const thread = [
  shape([
    [90, 330],
    [560, 330],
    [560, 180],
  ]),
  span(90, 368, 560, 368, "", { part: "sizes" }),
  text(325, 398, "one turn: 2πr", { part: "sizes" }),
  span(590, 330, 590, 180, "L", { part: "sizes" }),
  arc(90, 330, 130, 0, 17.7, { part: "sizes" }),
  text(250, 304, "θ", { part: "sizes" }),
  block(360, 243.8, 110, 70, 17.7, { part: "nut" }),
  push(350, 172, 270, 110, { part: "nut" }),
  text(372, 80, "W", { part: "nut", at: "start" }),
  push(298, 230, 0, 120, { part: "nut", tone: "action" }),
  text(212, 196, "Q", { part: "nut", tone: "action" }),
];

/** A belt over a drum that is about to slip to the right. */
const belt = [
  circle(320, 190, 108),
  dot(320, 190),
  path("M206 190A114 114 0 0 1 434 190", { part: "belt" }),
  force(206, 190, 270, 90, { part: "small" }),
  text(184, 250, "T_1", { part: "small", at: "end" }),
  force(434, 190, 270, 190, { part: "big", tone: "action" }),
  text(456, 330, "T_2", { part: "big", tone: "action", at: "start" }),
  arc(320, 190, 50, 0, 180, { part: "angle" }),
  line(224, 190, 416, 190, { part: "angle", dashed: true }),
  text(320, 112, "β", { part: "angle" }),
];

/** A short piece of the belt, with every force on it. */
const piece = [
  path("M248 191A380 380 0 0 1 432 191L427 211A360 360 0 0 0 253 211z"),
  line(253, 211, 292, 368, { part: "angle", dashed: true }),
  line(427, 211, 388, 368, { part: "angle", dashed: true }),
  arc(340, 560, 270, 76.1, 103.9, { part: "angle" }),
  text(340, 324, "Δθ", { part: "angle" }),
  force(248, 199, 194, 150, { part: "along", tone: "action" }),
  text(120, 200, "T", { part: "along", tone: "action" }),
  force(432, 199, -14, 170, { part: "along", tone: "action" }),
  text(560, 270, "T + ΔT", { part: "along", tone: "action" }),
  line(432, 199, 610, 199, { part: "half", dashed: true }),
  arc(432, 199, 130, 0, -14, { part: "half" }),
  text(588, 172, "Δθ/2", { part: "half" }),
  force(340, 180, 90, 130, { part: "normal" }),
  text(362, 80, "ΔN", { part: "normal", at: "start" }),
  arrow(400, 232, 290, 232, { part: "friction" }),
  text(340, 262, "μ_s ΔN", { part: "friction" }),
];

const lesson: Lesson = {
  id: "wedge-belt-friction",
  course: "ME 2155",
  title: "Wedges, screws and belts",
  topics: ["Friction"],
  asked:
    "In every final since 2015 except 2018, for 5 or 6 marks. The proof for belt friction came in the finals of 2021, 2022, 2023 and 2024, a rope around a bollard in 2019, 2020 and 2022, and a wedge in 2017, 2025 and a class test. No paper asked for screws.",
  recap: "write",
  stages: {
    wedge: {
      label:
        "Block A leans against a wall on the left and lies on a wedge B with the angle theta. The force P pushes the wedge to the left, under the block.",
      draw: wedge,
    },
    blockFree: {
      label:
        "The free body diagram of A: W down, R 1 from the wall to the right and leaning down by phi s, and R 2 from the wedge up to the left, leaning from the vertical by theta plus phi s.",
      draw: blockFree,
    },
    wedgeFree: {
      label:
        "The free body diagram of B: R 2 down to the right, P to the left, and R 3 from the floor up, leaning to the right by phi s.",
      draw: wedgeFree,
    },
    thread: {
      label:
        "A thread unrolled into a slope. Its length is two pi r, its height is the lead L. The load W is pushed up the slope by a horizontal force Q.",
      draw: thread,
    },
    belt: {
      label:
        "A belt lies over the upper half of a drum. T 1 pulls down on the left, the bigger T 2 on the right. Beta is the angle of contact.",
      draw: belt,
    },
    piece: {
      label:
        "A short piece of belt. T pulls at its left end, T plus delta T at its right end, the drum pushes outwards with delta N, and friction acts to the left.",
      draw: piece,
    },
    write: {
      steps: [
        "Wedge: draw both bodies, each $R$ leans by $\\varphi_s$ against the motion",
        "Solve the body with the known load first",
        "Belt proof: a short piece with $T$, $T + \\Delta T$, $\\Delta N$, $\\mu_s\\Delta N$",
        "$\\ln\\dfrac{T_2}{T_1} = \\mu_s\\beta$, with $\\beta$ in radians",
        "Pulley: $M = (T_2 - T_1)r$. The smaller $\\beta$ slips first",
      ],
    },
  },
  scenes: [
    {
      id: "wedge",
      title: "A wedge",
      lines: [
        {
          say: "A thin wedge lifts a heavy block with a push that is smaller than the load. P drives it to the left, and the block climbs up along the wall.",
          cue: "wedge:p,a,b,w",
        },
        {
          say: "At each surface, join the normal force and the friction into one reaction. When it is about to slip, it leans by the angle of friction.",
          cue: "blockFree:r1,r2",
          formula: "\\tan\\varphi_s = \\mu_s",
        },
        {
          say: "Which way? Always against the motion of this body. The block goes up, so the wall holds it down.",
          cue: "blockFree:r1",
        },
        {
          say: "Now the block has only three forces, and one of them is known. Their triangle gives R two.",
          cue: "blockFree:w,r1,r2",
          formula:
            "R_2 = \\dfrac{W\\cos\\varphi_s}{\\cos(\\theta + 2\\varphi_s)}",
        },
        {
          say: "The wedge feels the same R two, turned around. Its own triangle gives the push.",
          cue: "wedgeFree:r2,r3,p",
          formula: "P = W\\tan(\\theta + 2\\varphi_s)",
        },
        {
          say: "To just hold the block, turn every friction around. If theta is smaller than two phi, the wedge stays by itself. It is self-locking.",
          cue: "wedge:angle,p,b",
          formula: "P = W\\tan(\\theta - 2\\varphi_s)",
        },
      ],
      stop: {
        question:
          "P pushes the wedge to the left, over the floor. Which way does the friction of the floor act on the wedge?",
        choices: ["To the left", "To the right", "Up", "Down"],
        answer: 1,
        because:
          "Friction acts against the motion. The wedge moves to the left, so the floor holds it back to the right.",
      },
    },
    {
      id: "screw",
      title: "A screw",
      lines: [
        {
          say: "A screw is a wedge that is wrapped around a rod. Unroll one turn, and you get a slope again.",
          cue: "thread:sizes",
          formula: "\\tan\\theta = \\dfrac{L}{2\\pi r}",
        },
        {
          say: "Turning it pushes the load up the slope. If the slope is flatter than the angle of friction, the load can't push the screw back.",
          cue: "thread:nut",
          formula: "M = Wr\\tan(\\theta + \\varphi_s)",
        },
      ],
    },
    {
      id: "belt",
      title: "A belt",
      lines: [
        {
          say: "Wrap a rope around a post. Now a small pull at one end can hold a very big one at the other. How big?",
          cue: "belt:small,big,belt",
        },
        {
          say: "Cut out a very short piece. The belt is about to slip to the right, so the tension there is a little bigger, and friction points left.",
          cue: "piece:along,friction",
        },
        {
          say: "Both tensions lean inwards a little, by half of the small angle. The drum has to push back outwards.",
          cue: "piece:normal,half,along",
          formula:
            "\\Delta N = (2T + \\Delta T)\\sin\\dfrac{\\Delta\\theta}{2}",
        },
        {
          say: "Along the belt, friction makes up for the growth of the tension.",
          cue: "piece:friction,along",
          formula:
            "\\Delta T\\cos\\dfrac{\\Delta\\theta}{2} = \\mu_s\\,\\Delta N",
        },
        {
          say: "Make the piece shorter and shorter. The cosine becomes one, and the sine becomes its angle.",
          cue: "piece:angle",
          formula: "\\dfrac{dT}{T} = \\mu_s\\,d\\theta",
        },
        {
          say: "Add up all pieces, from one end of the contact to the other. This is the proof that the exam wants.",
          cue: "belt:angle,small,big",
          formula: "\\ln\\dfrac{T_2}{T_1} = \\mu_s\\beta",
        },
      ],
      stop: {
        question:
          "With one turn around a post, $T_2/T_1 = 10$. What is it with two turns?",
        say: "With one turn around a post, the big tension is ten times the small one. How many times is it with two turns?",
        choices: ["20", "14", "100", "1000"],
        answer: 2,
        because:
          "The angle stands in the exponent: $T_2/T_1 = e^{\\mu_s\\beta}$. Twice the angle gives $10 \\times 10 = 100$.",
      },
    },
    {
      id: "use",
      title: "Use it",
      lines: [
        {
          say: "A worker holds a boat of twelve hundred newtons with sixty newtons, and one and a half turns. That gives the coefficient of friction.",
          text: "A worker holds a boat of 1200 N with 60 N, and one and a half turns. That gives the coefficient of friction.",
          cue: "belt:small,big",
          formula: "\\mu_s = \\dfrac{\\ln 20}{3\\pi} = 0.318",
        },
        {
          say: "T two is always the bigger tension, on the side where the belt wants to go. And the angle has to be in radians.",
          cue: "belt:big,angle",
        },
        {
          say: "A belt also turns a pulley. The torque comes from the difference of the two tensions.",
          cue: "belt:small,big",
          formula: "M = (T_2 - T_1)\\,r",
        },
        {
          say: "With two pulleys, the one with less contact slips first. So use its angle.",
          cue: "belt:angle,belt",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For a wedge, draw both bodies apart. Let every reaction lean against the motion.",
          cue: "write:1",
        },
        {
          say: "Begin with the body that carries the known load, and then go to the other one.",
          cue: "write:2",
        },
        {
          say: "For the belt proof, draw the short piece with its four forces. This drawing is half of the answer.",
          cue: "write:3",
        },
        {
          say: "Then write both sums, let the angle go to zero, and integrate.",
          cue: "write:4",
        },
        {
          say: "For a pulley, take the difference of the tensions times the radius.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const hand = rand.of([50, 80, 100]);
    const ratio = rand.of([15, 25, 40]);
    const turns = rand.of([1.5, 2, 2.5]);
    const beta = 2 * Math.PI * turns;
    const mu = rand.of([0.2, 0.25, 0.3]);
    const pull = rand.of([40, 60, 90]);
    const wraps = rand.of([1, 1.5, 2]);
    const held = pull * Math.exp(mu * 2 * Math.PI * wraps);
    const most = rand.of([400, 600, 800]);
    const radius = rand.of([50, 80, 120]);
    const slack = most / Math.exp(mu * Math.PI);
    const load = rand.of([2, 3, 5]);
    const theta = rand.of([8, 10, 12]);
    const phi = degrees(Math.atan(mu));
    const lift = load * tan(theta + 2 * phi);
    return [
      number(
        `A rope goes ${turns} turns around a post. With ${hand} N at one end, a worker just holds ${hand * ratio} N at the other. How big is $\\mu_s$?`,
        Math.log(ratio) / beta,
        "",
        `$\\beta = ${turns} \\times 2\\pi = ${tidy(beta, 2)}$ rad. So $\\mu_s = \\dfrac{\\ln ${ratio}}{${tidy(beta, 2)}} = ${tidy(Math.log(ratio) / beta, 3)}$.`,
      ),
      number(
        `A rope with $\\mu_s = ${mu}$ goes ${wraps === 1 ? "one full turn" : `${wraps} turns`} around a post. You hold one end with ${pull} N. Which pull at the other end can you just hold?`,
        held,
        "N",
        `$T_2 = ${pull}\\,e^{${mu} \\times ${tidy(2 * Math.PI * wraps, 2)}} = ${tidy(held)}$ N.`,
      ),
      number(
        `A flat belt lies around half of a pulley with a radius of ${radius} mm. $\\mu_s = ${mu}$, and the belt may carry ${most} N at most. What is the biggest torque on the pulley, in N·m?`,
        ((most - slack) * radius) / 1000,
        "N·m",
        `$T_2 = ${most}$ N and $T_1 = ${most}/e^{${mu}\\pi} = ${tidy(slack)}$ N. So $M = (${most} - ${tidy(slack)}) \\times ${radius / 1000} = ${tidy(((most - slack) * radius) / 1000, 2)}$ N·m.`,
      ),
      number(
        `A wedge of ${theta}° is pushed under a block of ${load} kN that leans against a vertical wall. $\\mu_s = ${mu}$ at the wall, at the wedge and at the floor. How big must P be to lift the block, in kN?`,
        lift,
        "kN",
        `$\\varphi_s = \\tan^{-1} ${mu} = ${tidy(phi, 2)}^\\circ$. So $P = W\\tan(\\theta + 2\\varphi_s) = ${load}\\tan ${tidy(theta + 2 * phi, 2)}^\\circ = ${tidy(lift, 2)}$ kN.`,
      ),
      choice(
        rand,
        "A wedge lifts a block that slides up along a wall. Which way does the friction of the wall act on the block?",
        [
          "Down, because the block moves up",
          "Up, because it helps to carry the block",
          "Away from the wall",
          "There is none, because the wall is vertical",
        ],
        "Friction is always against the motion of the body that you draw. It comes from the push of the block against the wall.",
      ),
      order(
        rand,
        "Prove the formula of belt friction. Put the steps in order.",
        [
          "Cut out a short piece of the belt",
          "Draw T, T + ΔT, ΔN and the friction on it",
          "Write the sums along and across the belt",
          "Let Δθ go to zero, which gives $dT/T = \\mu_s\\,d\\theta$",
          "Integrate over the angle of contact",
        ],
        "The two sums together remove the normal force. The integral then brings the logarithm.",
      ),
      choice(
        rand,
        "A belt runs over a big and a small pulley with the same $\\mu_s$. Where does it slip first?",
        [
          "On the small one, because its angle of contact is smaller",
          "On the big one, because it turns slower",
          "On the big one, because its torque is bigger",
          "On both at the same moment",
        ],
        "The highest ratio $T_2/T_1$ is $e^{\\mu_s\\beta}$. An open belt touches less than half of the small pulley.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define the angle of friction. With a neat diagram, prove that $\\ln\\dfrac{T_2}{T_1} = \\mu_s\\beta$ for a flat belt that is about to slip on a drum.",
      guide: [
        [
          1,
          "It is the angle between the normal force and the resultant of normal force and friction when slipping is about to begin: $\\tan\\varphi_s = \\mu_s$",
        ],
        [
          1,
          "Diagram of a piece of belt with the angle $\\Delta\\theta$: $T$, $T + \\Delta T$, $\\Delta N$ and $\\Delta F = \\mu_s\\Delta N$",
        ],
        [
          1,
          "$\\sum F_x = 0$: $(T + \\Delta T)\\cos\\dfrac{\\Delta\\theta}{2} - T\\cos\\dfrac{\\Delta\\theta}{2} - \\mu_s\\Delta N = 0$, and $\\sum F_y = 0$: $\\Delta N - (2T + \\Delta T)\\sin\\dfrac{\\Delta\\theta}{2} = 0$",
        ],
        [
          1,
          "Take out $\\Delta N$, divide by $\\Delta\\theta$ and let it go to zero: $\\dfrac{dT}{d\\theta} = \\mu_sT$",
        ],
        [
          1,
          "Integrate $T$ from $T_1$ to $T_2$ and $\\theta$ from 0 to $\\beta$: $\\ln\\dfrac{T_2}{T_1} = \\mu_s\\beta$",
        ],
      ],
      figure: {
        label: "A short piece of belt with its forces.",
        draw: piece,
      },
    }),
    (rand) => {
      const load = rand.of([4, 6, 8]);
      const theta = rand.of([12, 15, 20]);
      const mu = rand.of([0.2, 0.3]);
      const phi = degrees(Math.atan(mu));
      const cosine = (angle: number) => Math.cos((angle * Math.PI) / 180);
      const r2 = (load * cosine(phi)) / cosine(theta + 2 * phi);
      return {
        ask: `Block A carries a load W = ${load} kN. The wedge has θ = ${theta}°, and $\\mu_s = ${mu}$ at all surfaces. The blocks themselves weigh nothing. Find the smallest force P that lifts A.`,
        guide: [
          [1, `$\\varphi_s = \\tan^{-1} ${mu} = ${tidy(phi, 2)}^\\circ$`],
          [
            1,
            "Free body of A: W down, $R_1$ to the right and leaning down by $\\varphi_s$, $R_2$ up to the left at $\\theta + \\varphi_s$ from the vertical",
          ],
          [
            1.5,
            `Law of sines for A: $R_2 = \\dfrac{W\\sin(90^\\circ + \\varphi_s)}{\\sin(90^\\circ - \\theta - 2\\varphi_s)} = ${tidy(r2, 2)}$ kN`,
          ],
          [
            1,
            "Free body of B: $R_2$ turned around, P to the left, $R_3$ up and leaning to the right by $\\varphi_s$",
          ],
          [
            1.5,
            `$P = \\dfrac{R_2\\sin(\\theta + 2\\varphi_s)}{\\sin(90^\\circ - \\varphi_s)} = ${tidy(load * tan(theta + 2 * phi), 2)}$ kN, to the left`,
          ],
        ],
        figure: {
          label: "Block A against a wall, on a wedge B with the angle theta.",
          draw: wedge,
        },
      };
    },
  ],
  past: {
    test: [
      "994ca613-45e0-42df-8613-36613359c13f",
      "d9de2d34-333c-4c72-a3f3-bba3fbaa8ff9",
    ],
    final: [
      "994ca613-45e0-42df-8613-36613359c13f",
      "3f6e870e-d528-4fbf-af28-db984e974b4e",
      "bd4ae7af-ba7e-455e-816c-d1901eb107f4",
      "d1958699-727c-4890-b436-f2176511f116",
      "a60b6a39-dc16-4a4e-adf2-f8debe3d3dd5",
      "2ff5b2e6-50ac-4798-bc5b-2d37c5d01359",
    ],
  },
};
export default lesson;
