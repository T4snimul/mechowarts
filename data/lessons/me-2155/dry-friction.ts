import { arrow, box, circle, graph, line, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  bar,
  block,
  cos,
  force,
  push,
  shape,
  sin,
  surface,
  tidy,
} from "./parts-statics";

/** A box on a rough floor, cut free: four forces. */
const floor = [
  surface(60, 262, 620, 262, { part: "floor", tone: "soft" }),
  box(260, 160, 160, 100),
  push(340, 158, 270, 110, { part: "w" }),
  text(362, 80, "W", { part: "w", at: "start" }),
  push(258, 200, 0, 120, { part: "p", tone: "action" }),
  text(180, 170, "P", { part: "p", tone: "action" }),
  push(340, 264, 90, 120, { part: "n" }),
  text(362, 350, "N", { part: "n", at: "start" }),
  arrow(530, 260, 424, 260, { part: "f", tone: "action" }),
  text(500, 226, "F", { part: "f", tone: "action" }),
];

const plot = {
  at: [90, 50, 520, 300] as [number, number, number, number],
  x: [0, 12] as [number, number],
  y: [0, 8] as [number, number],
};

/** N and F together make R, which leans away from N. */
const leaning = [
  box(250, 60, 180, 110),
  push(248, 115, 0, 110, { part: "p" }),
  text(180, 84, "P", { part: "p" }),
  push(340, 172, 90, 200, { part: "n" }),
  text(318, 330, "N", { part: "n", at: "end" }),
  arrow(424, 373, 342, 373, { part: "f", tone: "action" }),
  text(384, 402, "F", { part: "f", tone: "action" }),
  arrow(424, 372, 341, 174, { part: "r", tone: "action" }),
  text(414, 296, "R", { part: "r", tone: "action", at: "start" }),
  arc(340, 172, 108, 270, 292.6, { part: "phi" }),
  text(366, 312, "φ", { part: "phi" }),
];

/** A block on a slope of 30 degrees, with a horizontal push. */
const slope = (push1: string, weight: string) => [
  shape([
    [90, 372],
    [580, 372],
    [580, 89],
  ]),
  arc(90, 372, 110, 0, 30, { part: "slope" }),
  text(222, 342, "30°", { part: "slope", at: "start" }),
  block(330, 233.4, 130, 90, 30, { part: "body" }),
  text(307, 195, weight, { part: "body" }),
  push(250, 226, 0, 120, { part: "p", tone: "action" }),
  text(180, 194, push1, { part: "p", tone: "action" }),
];

/** The same block alone, with every force and the axes along the slope. */
const slopeFree = [
  block(352.5, 239, 130, 90, 30),
  force(330, 200, 270, 180, { part: "w" }),
  text(312, 360, "400 N", { part: "w", at: "end" }),
  push(273, 232, 0, 120, { part: "p" }),
  text(190, 200, "150 N", { part: "p" }),
  push(353.5, 240.7, 120, 135, { part: "n" }),
  text(440, 344, "N", { part: "n", at: "start" }),
  force(409, 206, 30, 90, { part: "f", tone: "action" }),
  text(506, 154, "F", { part: "f", tone: "action", at: "start" }),
  arc(330, 200, 118, 270, 300, { part: "angle" }),
  text(367, 344, "30°", { part: "angle" }),
  force(550, 340, 30, 70, { part: "axes", tone: "soft" }),
  text(632, 296, "x", { part: "axes", tone: "soft" }),
  force(550, 340, 120, 70, { part: "axes", tone: "soft" }),
  text(498, 262, "y", { part: "axes", tone: "soft" }),
];

/** The weight, the leaning reaction and the smallest pull. */
const smallest = [
  arrow(420, 80, 420, 338, { part: "w" }),
  text(442, 210, "400 N", { part: "w", at: "start" }),
  arrow(420, 340, 291, 219, { part: "r" }),
  text(336, 306, "R", { part: "r", at: "end" }),
  arrow(290.2, 217.7, 418, 82, { part: "p", tone: "action" }),
  text(336, 132, "P", { part: "p", tone: "action", at: "end" }),
  arc(420, 340, 60, 90, 136.7, { part: "angles" }),
  text(404, 212, "θ + φ_s", { part: "angles", small: true, at: "end" }),
  text(268, 218, "90°", { part: "p", tone: "action", at: "end" }),
];

/** Two blocks tied by a cable that runs around a pulley. */
const two = (upper: string, lower: string) => [
  surface(70, 110, 70, 340),
  surface(70, 340, 640, 340),
  box(250, 250, 260, 90, lower, { part: "b" }),
  box(290, 170, 180, 80, upper, { part: "a" }),
  text(490, 206, "A", { part: "a", at: "start" }),
  text(538, 316, "B", { part: "b" }),
  circle(150, 252, 42, [], { part: "cable" }),
  line(70, 252, 150, 252, { part: "cable" }),
  line(150, 210, 290, 210, { part: "cable" }),
  line(150, 294, 250, 294, { part: "cable" }),
  force(510, 280, 0, 110, { part: "p", tone: "action" }),
  text(570, 246, "P", { part: "p", tone: "action" }),
];
const twoFree = [
  box(230, 170, 240, 90),
  text(256, 236, "B"),
  force(470, 215, 0, 130, { part: "p", tone: "action" }),
  text(618, 215, "P", { part: "p", tone: "action", at: "start" }),
  force(230, 206, 180, 120, { part: "t" }),
  text(92, 206, "T", { part: "t", at: "end" }),
  arrow(330, 156, 226, 156, { part: "top" }),
  text(204, 140, "F_1", { part: "top", at: "end" }),
  arrow(330, 274, 226, 274, { part: "bottom" }),
  text(204, 290, "F_2", { part: "bottom", at: "end" }),
  push(420, 168, 270, 100, { part: "normal" }),
  text(442, 90, "N_1", { part: "normal", at: "start" }),
  force(350, 205, 270, 160, { part: "normal" }),
  text(332, 350, "200 N", { part: "normal", at: "end" }),
  push(420, 262, 90, 110, { part: "normal" }),
  text(442, 350, "N_2", { part: "normal", at: "start" }),
];

/** A ladder against a smooth wall, with its forces. */
const ladder = [
  line(140, 20, 140, 350, { tone: "soft" }),
  line(140, 350, 560, 350, { tone: "soft" }),
  bar(388, 344, 146, 58, 14),
  text(420, 316, "A", { at: "start" }),
  text(172, 48, "B", { at: "start" }),
  force(267, 201, 270, 110, { part: "w" }),
  text(247, 290, "W", { part: "w", at: "end" }),
  push(146, 58, 0, 110, { part: "wall" }),
  text(86, 26, "N_B", { part: "wall" }),
  push(388, 352, 90, 56, { part: "floor" }),
  text(410, 388, "N_A", { part: "floor", at: "start" }),
  arrow(520, 350, 396, 350, { part: "f", tone: "action" }),
  text(540, 322, "F", { part: "f", tone: "action" }),
  arc(388, 344, 80, 130.2, 180, { part: "angle" }),
  text(296, 322, "θ", { part: "angle", at: "end" }),
];

const lesson: Lesson = {
  id: "dry-friction",
  course: "ME 2155",
  title: "Dry friction: blocks and ladders",
  topics: ["Friction"],
  asked:
    "In every final since 2015 except 2022, for 5 or 6 marks, and in the class tests of 2022, 2023 and 2024 for 5 or 10. Is a block on a slope at rest? And how big must a force be to move two blocks?",
  recap: "write",
  stages: {
    floor: {
      label:
        "A box on a rough floor. P pushes it to the right. The weight W pulls it down, the floor pushes up with N, and friction F acts to the left along the floor.",
      draw: floor,
    },
    graph: {
      label:
        "Friction against the push. It grows with the push up to its highest value. Then the box moves, and friction drops to a lower value and stays there.",
      draw: [
        graph({
          ...plot,
          xName: "push P",
          yName: "friction F",
          curves: [
            { f: (x) => x, to: 6, part: "rest", tone: "action" },
            { f: () => 4.6, from: 6.4, part: "moves" },
          ],
        }),
        line(350, 125, 368, 177.5, { part: "moves" }),
        line(90, 125, 350, 125, { part: "most", dashed: true }),
        text(76, 125, "F_m", { part: "most", at: "end" }),
        line(90, 177.5, 368, 177.5, { part: "moves", dashed: true }),
        text(76, 177.5, "F_k", { part: "moves", at: "end" }),
        text(210, 300, "at rest", {
          part: "rest",
          tone: "action",
          at: "start",
        }),
        text(490, 140, "moving", { part: "moves" }),
      ],
    },
    leaning: {
      label:
        "The normal force N and the friction F add to the reaction R. R leans away from N by the angle phi.",
      draw: leaning,
    },
    slope: {
      label:
        "A block of 400 newtons on a slope of 30 degrees. A horizontal push of 150 newtons presses it against the slope.",
      draw: slope("150 N", "400 N"),
    },
    slopeFree: {
      label:
        "The free body diagram of the block: 400 newtons down, 150 newtons to the right, N at a right angle to the slope, and friction F up along the slope. The axes lie along the slope and across it.",
      draw: slopeFree,
    },
    two: {
      label:
        "Block A of 120 newtons lies on block B of 200 newtons. A cable joins them around a pulley on the wall. P pulls B away from the wall.",
      draw: two("120 N", "200 N"),
    },
    twoFree: {
      label:
        "The free body diagram of B. P points to the right. The cable T, the friction F 1 on top and the friction F 2 below all point to the left.",
      draw: twoFree,
    },
    smallest: {
      label:
        "A triangle of the weight, the reaction R and the pull P. P is shortest when it stands at a right angle to R.",
      draw: smallest,
    },
    ladder: {
      label:
        "A ladder from A on the floor to B on a smooth wall. Its weight acts in the middle, the wall pushes with N B, and the floor with N A up and friction F towards the wall.",
      draw: ladder,
    },
    write: {
      steps: [
        "Free body diagram, axes along the surface",
        "Assume rest: find $F$ and $N$",
        "Compare $F$ with $F_m = \\mu_sN$",
        "$F \\le F_m$: at rest, and friction is $F$",
        "$F > F_m$: it slides, and friction is $\\mu_kN$",
      ],
    },
  },
  scenes: [
    {
      id: "answer",
      title: "Friction answers",
      lines: [
        {
          say: "Push a heavy box gently, and it does not move. Something pushes back just as hard. That is friction, along the floor.",
          cue: "floor:p,f",
        },
        {
          say: "Push a little harder, and friction grows with you. It is only as big as it has to be.",
          cue: "graph:rest",
          formula: "F = P",
        },
        {
          say: "But it has a highest value. It depends on how hard the surfaces are pressed together, and on how rough they are.",
          cue: "graph:most,rest",
          formula: "F_m = \\mu_sN",
        },
        {
          say: "Beyond it the box slides, and friction drops to a lower value. Kinetic means that it moves.",
          cue: "graph:moves",
          formula: "F_k = \\mu_kN",
        },
      ],
      stop: {
        question:
          "A box of 200 N stands on a floor with $\\mu_s = 0.4$. You push it with 50 N. How big is the friction?",
        say: "A box of two hundred newtons stands on a floor. The static coefficient is nought point four. You push it with fifty newtons. How big is the friction?",
        choices: ["80 N", "50 N", "200 N", "30 N"],
        answer: 1,
        because:
          "The highest value is $0.4 \\times 200 = 80$ N. A push of 50 N needs only 50 N to hold it, so friction is 50 N.",
      },
    },
    {
      id: "angle",
      title: "The angle of friction",
      lines: [
        {
          say: "Put the normal force and the friction together. Their resultant R leans away from the normal. More friction, more lean.",
          cue: "leaning:n,f,r,phi",
          formula: "\\tan\\varphi = \\dfrac{F}{N}",
        },
        {
          say: "When it is about to slip, this angle is as big as it can be. It is called the angle of static friction.",
          cue: "leaning:phi,r",
          formula: "\\tan\\varphi_s = \\mu_s",
        },
        {
          say: "Tilt the floor with nothing but the box on it. It starts to slide exactly at this angle.",
          cue: "slope:slope,body",
        },
      ],
    },
    {
      id: "test",
      title: "At rest or not?",
      lines: [
        {
          say: "Now the exam question. A block of four hundred newtons lies on a slope, and a push of one hundred and fifty presses on it. Does it stay?",
          text: "Now the exam question. A block of 400 N lies on a slope, and a push of 150 N presses on it. Does it stay?",
          cue: "slope",
          formula: "\\mu_s = 0.3, \\quad \\mu_k = 0.2",
        },
        {
          say: "Draw it free, with the axes along the slope and across it. Guess that friction points up the slope.",
          cue: "slopeFree:w,p,n,f,axes",
        },
        {
          say: "Assume that it is at rest. Along the slope, this is the friction that it needs.",
          cue: "slopeFree:f,w,p,angle",
          formula: "F = W\\sin\\theta - P\\cos\\theta = 70\\ \\text{N}",
        },
        {
          say: "Across the slope, the push also presses the block down. So N is bigger than without it.",
          cue: "slopeFree:n,w,p",
          formula: "N = W\\cos\\theta + P\\sin\\theta = 421\\ \\text{N}",
        },
        {
          say: "Now compare. The surface can give up to one hundred and twenty-six newtons, and only seventy are needed. So the block stays.",
          text: "Now compare. The surface can give up to 126 N, and only 70 N are needed. So the block stays.",
          cue: "slopeFree:f,n",
          formula: "F_m = 0.3 \\times 421 = 126\\ \\text{N} > 70\\ \\text{N}",
        },
      ],
      stop: {
        question:
          "You need F = 150 N for rest, but $\\mu_sN = 126$ N and $\\mu_kN = 84$ N. How big is the friction?",
        say: "A block needs one hundred and fifty newtons of friction to stay at rest. Look at the two values in the question. How big is the friction?",
        choices: ["150 N", "126 N", "84 N", "24 N"],
        answer: 2,
        because:
          "150 N is more than the surface can give. So the block slides, and then the kinetic value counts: 84 N.",
      },
    },
    {
      id: "blocks",
      title: "The force that moves it",
      lines: [
        {
          say: "Here P has to move the lower block. A cable around a pulley ties both blocks together. So A goes one way when B goes the other.",
          cue: "two:a,b,cable,p",
        },
        {
          say: "Draw B alone. Friction acts on its top and on its bottom, and both are against its motion. The cable pulls it back too.",
          cue: "twoFree:top,bottom,t,p",
        },
        {
          say: "On top, only A presses. At the bottom, both weights press. With a coefficient of nought point three, we get this.",
          text: "On top, only A presses. At the bottom, both weights press. With $\\mu_s = 0.3$ we get this.",
          cue: "twoFree:normal,top,bottom",
          formula: "F_1 = 0.3(120), \\quad F_2 = 0.3(320)",
        },
        {
          say: "Block A is held by friction and by the cable alone, so T equals the upper friction. Now add everything that pulls B back.",
          cue: "twoFree:t,top,bottom,p",
          formula: "P = 36 + 36 + 96 = 168\\ \\text{N}",
        },
        {
          say: "Without the cable, both blocks move together. Then only the lower friction is left, ninety-six newtons.",
          cue: "two:a,b,p",
          formula: "P = F_2 = 96\\ \\text{N}",
        },
        {
          say: "What is the smallest pull that moves a block up a slope? In the triangle, P is shortest at a right angle to R. So it leans off the slope by phi.",
          cue: "smallest",
          formula: "P_{min} = W\\sin(\\theta + \\varphi_s)",
        },
      ],
    },
    {
      id: "ladder",
      title: "A ladder",
      lines: [
        {
          say: "A ladder can also turn. So it needs the moment equation too. Take moments about its foot.",
          cue: "ladder:w,wall,floor,f",
          formula: "N_B = \\dfrac{W}{2\\tan\\theta} = F",
        },
        {
          say: "The flatter it stands, the more friction it needs. With a smooth wall, this is the smallest safe angle.",
          cue: "ladder:angle,f",
          formula: "\\tan\\theta_{min} = \\dfrac{1}{2\\mu_s}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Start with the free body diagram, and lay the axes along the surface.",
          cue: "write:1",
        },
        {
          say: "Assume that the block is at rest, and find the friction that it needs, and the normal force.",
          cue: "write:2",
        },
        {
          say: "Then compare it with the highest friction. Write this comparison down, because it is the answer to the question.",
          cue: "write:3",
        },
        {
          say: "Enough? Then the friction is just what is needed. Give its direction too.",
          cue: "write:4",
        },
        {
          say: "Not enough? Then the block slides, and you use the kinetic coefficient.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const weight = rand.of([200, 300, 500]);
    const radius = rand.of([0.1, 0.2]);
    const rough = rand.of([0.2, 0.25, 0.4]);
    const under = weight / (1 + rough * rough);
    const beside = rough * under;
    const w = rand.of([300, 500]);
    const theta = rand.of([20, 25]);
    const p = rand.of([40, 60]);
    const f = w * sin(theta) - p * cos(theta);
    const n = w * cos(theta) + p * sin(theta);
    const steep = rand.of([30, 35]);
    const heavy = rand.of([200, 350]);
    const top = rand.of([100, 150, 200]);
    const low = rand.of([250, 300, 400]);
    const mu = rand.of([0.2, 0.25, 0.4]);
    const mass = rand.of([20, 30, 40]);
    const lift = rand.of([15, 20, 25]);
    const phi = (Math.atan(0.25) * 180) / Math.PI;
    return [
      number(
        `A block of ${w} N lies on a slope of ${theta}°. A horizontal force of ${p} N pushes it against the slope, and $\\mu_s = 0.45$. It is at rest. How big is the friction?`,
        f,
        "N",
        `Along the slope: $F = ${w}\\sin ${theta}^\\circ - ${p}\\cos ${theta}^\\circ = ${tidy(f)}$ N, up the slope. That is below $0.45 \\times ${tidy(n)} = ${tidy(0.45 * n)}$ N.`,
      ),
      number(
        `A block of ${heavy} N is put on a slope of ${steep}°. $\\mu_s = 0.4$ and $\\mu_k = 0.3$. How big is the friction?`,
        0.3 * heavy * cos(steep),
        "N",
        `It would need ${tidy(heavy * sin(steep))} N, but the slope gives at most ${tidy(0.4 * heavy * cos(steep))} N. So it slides: $F = 0.3 \\times ${heavy}\\cos ${steep}^\\circ = ${tidy(0.3 * heavy * cos(steep))}$ N.`,
      ),
      number(
        `Block A of ${top} N lies on block B of ${low} N. A level cable ties A to a wall. $\\mu_s = ${mu}$ everywhere. Which horizontal force on B just pulls it out from under A?`,
        mu * (2 * top + low),
        "N",
        `The cable does not touch B. So $P = ${mu} \\times ${top} + ${mu} \\times (${top} + ${low}) = ${tidy(mu * (2 * top + low))}$ N.`,
      ),
      choice(
        rand,
        "A block on a slope is pushed upwards so hard that it is about to move up. Where does the friction on it point?",
        [
          "Down the slope",
          "Up the slope",
          "At a right angle to the slope",
          "Straight down",
        ],
        "Friction works against the motion that is about to happen. Without the push, it would point up the slope.",
      ),
      order(
        rand,
        "Is a block on a slope at rest? Put the steps in order.",
        [
          "Draw the free body diagram",
          "Assume rest, and find F and N",
          "Find the highest friction, $\\mu_sN$",
          "Compare F with it",
          "Say whether it moves, and give the friction",
        ],
        "The assumption comes first. Only the comparison shows whether it was right.",
      ),
      number(
        `A block of ${mass} kg lies on a slope of ${lift}° with $\\mu_s = 0.25$. What is the smallest force, in any direction, that starts it moving up? Use $g = 9.81$ m/s².`,
        mass * 9.81 * sin(lift + phi),
        "N",
        `$\\varphi_s = \\tan^{-1} 0.25 = ${tidy(phi, 2)}^\\circ$. So $P = ${mass} \\times 9.81 \\times \\sin(${lift}^\\circ + ${tidy(phi, 2)}^\\circ) = ${tidy(mass * 9.81 * sin(lift + phi))}$ N, at $\\varphi_s$ to the slope. Just to hold a block that would slide down, $W\\sin(\\theta - \\varphi_s)$ is enough.`,
      ),
      number(
        `A cylinder of ${weight} N with a radius of ${radius} m lies on a floor and touches a wall on its left. $\\mu_s = ${rough}$ at both. A couple tries to turn it counterclockwise. How big can the couple get before the cylinder turns?`,
        rough * (under + beside) * radius,
        "N·m",
        `It slips at both places at once. Let $N_A$ come from the floor and $N_B$ from the wall. The friction of the floor points to the wall, so $N_B = ${rough}N_A$. The friction of the wall points up, so $N_A + ${rough}N_B = ${weight}$. This gives $N_A = ${tidy(under)}$ N and $N_B = ${tidy(beside)}$ N, and $M = ${rough}(${tidy(under)} + ${tidy(beside)}) \\times ${radius} = ${tidy(rough * (under + beside) * radius, 2)}$ N·m.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const w = rand.of([500, 600, 800]);
      const p = rand.of([100, 200, 400]);
      const f = w * sin(30) - p * cos(30);
      const n = w * cos(30) + p * sin(30);
      const most = 0.3 * n;
      const rests = Math.abs(f) <= most;
      const way = f > 0 ? "up" : "down";
      return {
        ask: `The block weighs W = ${w} N, and the push is P = ${p} N. $\\mu_s = 0.30$ and $\\mu_k = 0.25$. Is the block in equilibrium? Find the size and the direction of the friction force.`,
        guide: [
          [
            1.5,
            "Free body diagram: W down, P to the right, N across the slope, F along it, with the 30° angle",
          ],
          [
            1,
            `Along the slope, for rest: $F = ${w}\\sin 30^\\circ - ${p}\\cos 30^\\circ = ${tidy(f)}$ N`,
          ],
          [
            1,
            `Across it: $N = ${w}\\cos 30^\\circ + ${p}\\sin 30^\\circ = ${tidy(n)}$ N`,
          ],
          [
            1,
            `$F_m = 0.30 \\times ${tidy(n)} = ${tidy(most)}$ N, which is ${rests ? "enough" : "not enough"}`,
          ],
          [
            1.5,
            rests
              ? `The block is in equilibrium. The friction is ${tidy(Math.abs(f))} N, ${way} the slope`
              : `The block is not in equilibrium, it slides down. The friction is $0.25 \\times ${tidy(n)} = ${tidy(0.25 * n)}$ N, up the slope`,
          ],
        ],
        figure: {
          label:
            "A block of weight W on a slope of 30 degrees, with a horizontal push P.",
          draw: slope("P", "W"),
        },
      };
    },
    (rand) => {
      const a = rand.of([10, 15, 20]);
      const b = rand.of([25, 40]);
      const mu = rand.of([0.2, 0.35]);
      const one = mu * a * 9.81;
      const both = mu * (a + b) * 9.81;
      return {
        ask: `Block A has a mass of ${a} kg and block B of ${b} kg. $\\mu_s = ${mu}$ for all surfaces, and the pulley turns freely. Find the smallest force P that starts B moving (i) with the cable as shown, (ii) without the cable.`,
        guide: [
          [
            1,
            "Free body diagrams of A and of B, with friction against the motion of each",
          ],
          [
            1,
            `A: $T = F_1 = ${mu} \\times ${a} \\times 9.81 = ${tidy(one)}$ N`,
          ],
          [
            1,
            `B, below: $F_2 = ${mu} \\times (${a} + ${b}) \\times 9.81 = ${tidy(both)}$ N`,
          ],
          [1, `(i) $P = T + F_1 + F_2 = ${tidy(2 * one + both)}$ N`],
          [1, `(ii) Both move together, so $P = F_2 = ${tidy(both)}$ N`],
        ],
        figure: {
          label:
            "Block A lies on block B. A cable joins them around a pulley on the wall, and P pulls B away.",
          draw: two("", ""),
        },
      };
    },
  ],
  past: {
    test: [
      "1d1f2249-3fca-41b8-ab59-37b70122fe90",
      "2dd175f4-ee9c-4004-ae1c-d8016e2b3244",
      "56cb4973-188f-4a8b-b211-906cab09178e",
      "c21ee00a-f8fe-4b26-87eb-5ea8231496a5",
    ],
    final: [
      "c21ee00a-f8fe-4b26-87eb-5ea8231496a5",
      "8af62aa5-1e76-48f4-a533-595317d04588",
      "6edaf157-a1ae-46a2-8561-034762e1b8bf",
      "93e3c892-2654-45ba-804a-8acab71233af",
      "1b8e86ba-3ccb-440c-a784-48b445f95cb4",
      "e64bf2ce-1752-4f42-8008-240cbcb44756",
    ],
  },
};
export default lesson;
