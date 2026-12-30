import { arrow, dot, line, text, type Look } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  force,
  pin,
  push,
  roller,
  sin,
  span,
  tan,
  tidy,
  wallPin,
  wallRoller,
} from "./parts-statics";

// A is at the left end, C is 4 m from it, D is 2.25 m further, and B is 3 m
// above C. So both halves are triangles of 3, 4 and 5.
const [A, B, C, D] = [
  [100, 262],
  [400, 37],
  [400, 262],
  [569, 262],
];
const bars = (look: Record<string, Look> = {}) => [
  line(A[0], A[1], B[0], B[1], { part: "ab", ...look.ab }),
  line(A[0], A[1], C[0], C[1], { part: "ac", ...look.ac }),
  line(C[0], C[1], B[0], B[1], { part: "bc", ...look.bc }),
  line(D[0], D[1], B[0], B[1], { part: "bd", ...look.bd }),
  line(C[0], C[1], D[0], D[1], { part: "cd", ...look.cd }),
  [A, B, C, D].map(([x, y]) => dot(x, y)),
  text(74, 252, "A"),
  text(382, 20, "B", { at: "end" }),
  text(596, 252, "D"),
];
const loaded = [
  force(400, 262, 270, 74, { part: "load", tone: "action" }),
  text(422, 322, "25 kN", { part: "load", tone: "action", at: "start" }),
];

const sizes = [
  span(100, 362, 400, 362, "4 m", { part: "sizes" }),
  span(400, 362, 569, 362, "2.25 m", { part: "sizes" }),
];

const truss = [
  bars(),
  sizes,
  span(40, 37, 40, 262, "3 m", { part: "sizes" }),
  pin(A[0], A[1]),
  roller(D[0], D[1]),
  loaded,
  text(376, 290, "C", { at: "end" }),
];

const reactions = [
  bars(),
  sizes,
  loaded,
  text(376, 290, "C", { at: "end" }),
  push(100, 266, 90, 76, { part: "supports" }),
  text(122, 322, "9 kN", { part: "supports", at: "start" }),
  push(569, 266, 90, 76, { part: "supports" }),
  text(591, 322, "16 kN", { part: "supports", at: "start" }),
];

/** Joint A alone. Both bars are drawn as if they pull. */
const jointA = [
  dot(240, 250),
  text(214, 232, "A"),
  push(240, 256, 90, 120, { part: "up" }),
  text(262, 356, "9 kN", { part: "up", at: "start" }),
  force(240, 250, 36.87, 230, { part: "ab", tone: "action" }),
  text(440, 90, "F_{AB}", { part: "ab", tone: "action", at: "start" }),
  force(240, 250, 0, 200, { part: "ac", tone: "action" }),
  text(460, 250, "F_{AC}", { part: "ac", tone: "action", at: "start" }),
  line(400, 130, 400, 244, { part: "slope", dashed: true }),
  text(416, 196, "3", { part: "slope", at: "start" }),
  text(350, 278, "4", { part: "slope" }),
  text(306, 168, "5", { part: "slope" }),
];

const jointC = [
  dot(330, 210),
  text(306, 182, "C"),
  force(330, 210, 180, 160, { part: "ac" }),
  text(150, 210, "12 kN", { part: "ac", at: "end" }),
  force(330, 210, 0, 160, { part: "cd", tone: "action" }),
  text(510, 210, "F_{CD}", { part: "cd", tone: "action", at: "start" }),
  force(330, 210, 90, 160, { part: "bc", tone: "action" }),
  text(352, 60, "F_{BC}", { part: "bc", tone: "action", at: "start" }),
  force(330, 210, 270, 160, { part: "load" }),
  text(352, 350, "25 kN", { part: "load", at: "start" }),
];

const result = [
  bars({
    ac: { tone: "action" },
    bc: { tone: "action" },
    cd: { tone: "action" },
  }),
  loaded,
  text(376, 290, "C", { at: "end" }),
  text(232, 122, "15 C", { part: "ab", at: "end" }),
  text(240, 234, "12 T", { part: "ac", tone: "action" }),
  text(384, 172, "25 T", { part: "bc", tone: "action", at: "end" }),
  text(500, 122, "20 C", { part: "bd", at: "start" }),
  text(456, 234, "12 T", { part: "cd", tone: "action" }),
];

/** What a bar does to its joints. */
const pull = [
  line(160, 120, 520, 120, { part: "tension" }),
  dot(160, 120),
  dot(520, 120),
  arrow(168, 120, 270, 120, { part: "tension", tone: "action" }),
  arrow(512, 120, 410, 120, { part: "tension", tone: "action" }),
  text(340, 74, "tension: away from the joint", { part: "tension" }),
  line(160, 300, 520, 300, { part: "push" }),
  dot(160, 300),
  dot(520, 300),
  arrow(270, 300, 168, 300, { part: "push", tone: "action" }),
  arrow(410, 300, 512, 300, { part: "push", tone: "action" }),
  text(340, 254, "compression: into the joint", { part: "push" }),
];

/** The same truss with its load on top. */
const zero = [
  bars({ bc: { dashed: true } }),
  pin(A[0], A[1]),
  roller(D[0], D[1]),
  push(406, 37, 180, 110, { part: "load", tone: "action" }),
  text(530, 37, "load", { part: "load", tone: "action", at: "start" }),
  text(400, 294, "C"),
  text(384, 172, "0", { part: "bc", at: "end" }),
];

/** A square bay on a wall, with a load at its outer lower corner. */
const bay = [
  wallPin(180, 90),
  wallRoller(180, 300),
  line(180, 90, 460, 90),
  line(180, 300, 460, 300),
  line(180, 90, 180, 300),
  line(460, 90, 460, 300),
  line(180, 300, 460, 90),
  [
    [180, 90],
    [180, 300],
    [460, 90],
    [460, 300],
  ].map(([x, y]) => dot(x, y)),
  text(206, 60, "A"),
  text(206, 332, "B"),
  text(486, 80, "D"),
  text(490, 300, "C"),
  force(460, 306, 270, 84, { tone: "action" }),
  text(482, 376, "W", { tone: "action", at: "start" }),
  span(180, 32, 460, 32, "4 m", { other: true }),
  span(560, 90, 560, 300, "3 m"),
];

const lesson: Lesson = {
  id: "truss-joints",
  course: "ME 2155",
  title: "Trusses by the method of joints",
  topics: ["Forces in truss and frames"],
  asked:
    "In almost every final since 2015, for 5 or 6 marks: find the force in each member, and say tension or compression. Class tests of 2023 and 2024 gave 6 and 12 marks for it. The definition of a truss brings 3 or 4 more.",
  recap: "write",
  stages: {
    truss: {
      label:
        "A truss of five bars. A and D stand on supports, C lies between them, and B is above C. A load of 25 kilonewtons hangs at C.",
      draw: truss,
    },
    pull: {
      label:
        "A bar in tension pulls both of its joints towards itself, away from them. A bar in compression pushes into both joints.",
      draw: pull,
    },
    reactions: {
      label:
        "The whole truss without its supports: 9 kilonewtons up at A, 16 up at D, and 25 down at C.",
      draw: reactions,
    },
    jointA: {
      label:
        "Joint A alone: 9 kilonewtons up, the force of the bar AB up to the right with a slope of 3 to 4, and the force of the bar AC to the right.",
      draw: jointA,
    },
    jointC: {
      label:
        "Joint C alone: 12 kilonewtons to the left, the force of the bar CD to the right, the force of the bar BC up, and the load of 25 kilonewtons down.",
      draw: jointC,
    },
    result: {
      label:
        "All forces: AB 15 compression, AC 12 tension, BC 25 tension, BD 20 compression, CD 12 tension, in kilonewtons.",
      draw: result,
    },
    zero: {
      label:
        "The same truss with a sideways load at B and none at C. The bar BC carries no force.",
      draw: zero,
    },
    write: {
      steps: [
        "Truss: straight bars, pinned at their ends, loaded at the joints",
        "Whole truss: find the reactions",
        "A joint with at most two unknown bars, all drawn as tension",
        "$\\sum F_x = 0$, $\\sum F_y = 0$. Minus means compression",
        "Next joint. Check with the last one, then list all with T or C",
      ],
    },
  },
  scenes: [
    {
      id: "what",
      title: "What a truss is",
      lines: [
        {
          say: "A bridge has to be strong, and still light. So we build it from straight bars that are joined at their ends. This is a truss.",
          cue: "truss:ab,ac,bc,bd,cd,load",
        },
        {
          say: "We think of every joint as a pin, and we put loads only on the joints. Then a bar is only pulled or pushed along its own line.",
          cue: "truss:load,ab,bd",
        },
        {
          say: "A pulled bar is in tension. It pulls back, so its arrow on the joint points away from the joint.",
          cue: "pull:tension",
        },
        {
          say: "A pushed bar is in compression. It pushes into the joint.",
          cue: "pull:push",
        },
        {
          say: "Why triangles? A square of bars can fold. A triangle can't, so the whole truss keeps its shape. With n joints it needs this many bars.",
          cue: "truss:ab,ac,bc,bd,cd",
          formula: "m = 2n - 3",
        },
      ],
      stop: {
        question: "Why does a bar of a truss not bend?",
        choices: [
          "Because it is made of strong steel",
          "Because it only gets forces at its two ends, along its line",
          "Because the supports carry all of the load",
          "Because it is short",
        ],
        answer: 1,
        because:
          "With two forces only, both must lie on the line between the ends. That is why loads belong on the joints, and why we leave out the weight of the bars.",
      },
    },
    {
      id: "whole",
      title: "The whole truss first",
      lines: [
        {
          say: "First draw the whole truss without its supports. The bars inside don't matter yet.",
          cue: "reactions:supports,load",
        },
        {
          say: "Take moments about A. The load is four metres away, and the support at D is six and a quarter.",
          cue: "reactions:supports,load,sizes",
          formula: "D = \\dfrac{25 \\times 4}{6.25} = 16\\ \\text{kN}",
        },
        {
          say: "So nine kilonewtons are left for A.",
          cue: "reactions:supports",
          formula: "A = 25 - 16 = 9\\ \\text{kN}",
        },
      ],
    },
    {
      id: "joints",
      title: "Joint by joint",
      lines: [
        {
          say: "Now look at single joints. A joint is a point, so it gives only two equations. Start where at most two bars are unknown.",
          cue: "truss:ab,ac",
        },
        {
          say: "Draw joint A alone. Guess that both bars pull, so both arrows point away.",
          cue: "jointA:ab,ac,up",
        },
        {
          say: "Up and down: this bar rises three for every five along it. Its force comes out negative.",
          cue: "jointA:up,ab,slope",
          formula: "9 + \\tfrac{3}{5}F_{AB} = 0, \\quad F_{AB} = -15",
        },
        {
          say: "Minus means that the guess was wrong. The bar pushes: fifteen kilonewtons of compression. Keep the minus in the next line.",
          cue: "jointA:ac,ab,slope",
          formula: "F_{AC} + \\tfrac{4}{5}(-15) = 0, \\quad F_{AC} = 12",
        },
        {
          say: "Go on to C, where just two bars are new. To the side it needs twelve on the right, and upwards twenty-five.",
          cue: "jointC",
          formula: "F_{CD} = 12, \\quad F_{BC} = 25",
        },
        {
          say: "Joint D gives the last bar. Joint B is left over, and we use it as a check.",
          cue: "result:bd,cd",
          formula: "F_{BD} = -\\dfrac{16}{4/5} = -20",
        },
        {
          say: "Write the answer as a list or into the drawing, with a T or a C for every bar.",
          cue: "result",
          formula: "",
        },
      ],
      stop: {
        question:
          "You drew a bar as tension, and you get $F = -8$ kN. What do you write?",
        say: "You drew a bar as tension, and you get minus eight kilonewtons. What do you write?",
        choices: [
          "8 kN, tension",
          "8 kN, compression",
          "−8 kN, tension",
          "0, the bar is slack",
        ],
        answer: 1,
        because:
          "The arrow points away from the joint for tension. A negative value turns it around, into the joint.",
      },
    },
    {
      id: "zero",
      title: "Bars without force",
      lines: [
        {
          say: "Look for bars that carry nothing. At C, two bars lie on one line, the third one stands across, and there is no load.",
          cue: "zero:ac,cd,bc",
        },
        {
          say: "Nothing could balance the third one. So its force is zero, and you save a joint. But the bar still keeps the truss stiff.",
          cue: "zero:bc",
          formula: "F_{BC} = 0",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a truss with three facts: straight bars, pins at their ends, and loads only at the joints.",
          cue: "write:1",
        },
        {
          say: "Then the free body diagram of the whole truss gives the reactions.",
          cue: "write:2",
        },
        {
          say: "Draw each joint alone, with every unknown bar as tension.",
          cue: "write:3",
        },
        {
          say: "Two sums for every joint. Minus means compression.",
          cue: "write:4",
        },
        {
          say: "Go on until every bar is known. Then check the last joint, and write T or C behind each force.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const load = rand.of([12, 18, 24]);
    const at = rand.of([2, 3, 4]);
    const up = rand.of([6, 9, 15, 20]);
    const lean = rand.of([30, 40, 50, 60]);
    const foot = rand.of([8, 12, 14]);
    const slant = rand.of([35, 45, 55]);
    const joints = rand.of([5, 6, 7, 8]);
    return [
      number(
        `A truss of 6 m stands on a pin at A and a roller at D, at its two ends. A load of ${load} kN hangs ${at} m from A. How big is the reaction at A?`,
        (load * (6 - at)) / 6,
        "kN",
        `Moments about D: $6A = ${load} \\times ${6 - at}$, so $A = ${tidy((load * (6 - at)) / 6)}$ kN.`,
      ),
      number(
        `At the left support of a truss, the reaction is ${up} kN up. Two bars meet there: one is horizontal, and one goes up to the right at ${lean}°. How big is the force in the sloping bar, without its sign?`,
        up / sin(lean),
        "kN",
        `Up and down: $${up} + F\\sin ${lean}^\\circ = 0$, so $F = -${tidy(up / sin(lean))}$ kN. The bar is in compression.`,
      ),
      number(
        `At a support joint the reaction is ${foot} kN up. One bar is horizontal, and the other one goes up at ${slant}°. How big is the tension in the horizontal bar?`,
        foot / tan(slant),
        "kN",
        `The sloping bar pushes with $${foot}/\\sin ${slant}^\\circ$. Its horizontal part is $${foot}/\\tan ${slant}^\\circ = ${tidy(foot / tan(slant))}$ kN, and the horizontal bar holds it.`,
      ),
      sort(
        rand,
        "Tension or compression?",
        {
          Tension: [
            "Its arrow points away from the joint",
            "A cable could take the place of the bar",
          ],
          Compression: [
            "Its arrow points into the joint",
            "A long thin bar could buckle",
          ],
        },
        "A cable can only pull. Bars that are pushed have to be thicker, because thin ones bend out to the side.",
      ),
      choice(
        rand,
        "Three bars meet at a joint without a load. Two of them lie on one line. What do you know at once?",
        [
          "The third bar carries no force",
          "All three bars carry no force",
          "The two bars in line carry no force",
          "All three forces are equal",
        ],
        "Look across the line of the two bars. Only the third one has a part there, so it has to be zero. The other two are equal.",
      ),
      order(
        rand,
        "Find the forces in a truss. Put the steps in order.",
        [
          "Draw the whole truss without its supports",
          "Find the reactions",
          "Draw a joint with at most two unknown bars",
          "Solve its two equations",
          "Go to the next joint, until all bars are known",
          "Check with the last joint",
        ],
        "Without the reactions, there is often no joint with only two unknowns.",
      ),
      number(
        `A simple truss is built from triangles and has ${joints} joints. How many bars does it have?`,
        2 * joints - 3,
        "",
        `$m = 2n - 3 = 2 \\times ${joints} - 3 = ${2 * joints - 3}$. The first triangle has 3 joints and 3 bars. Each new joint needs 2 more.`,
        0.5,
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a truss? Why is it built from triangles, and why do we calculate the force in every bar before we build it?",
      guide: [
        [
          2,
          "A structure of straight members that are joined by pins at their ends, with loads only at the joints. So every member is a two-force member, in tension or in compression",
        ],
        [
          1,
          "Triangles keep their shape, so a truss is stiff with little material. $m = 2n - 3$ shows whether bars are missing",
        ],
        [
          1,
          "The analysis gives the force in every member. So each one gets the right size: thick against buckling in compression, thin in tension. No member fails, and nothing is wasted",
        ],
      ],
    }),
    (rand) => {
      const w = rand.of([6, 9, 12, 15]);
      return {
        ask: `Using the method of joints, find the force in each member of the truss for W = ${w} kN. A is a pin, and B is a roller on the wall. State tension or compression.`,
        guide: [
          [
            1.5,
            `Whole truss, moments about A: $3B = 4 \\times ${w}$, so $B = ${tidy((4 * w) / 3)}$ kN to the right. Then $A_x = ${tidy((4 * w) / 3)}$ kN to the left and $A_y = ${w}$ kN up`,
          ],
          [1.5, `Joint C: BC = 0, and CD = ${w} kN tension`],
          [
            2,
            `Joint D: $\\tfrac{3}{5}F_{BD} + ${w} = 0$, so BD = ${tidy((5 * w) / 3)} kN compression. Then AD = $\\tfrac{4}{5} \\times ${tidy((5 * w) / 3)} = ${tidy((4 * w) / 3)}$ kN tension`,
          ],
          [
            1,
            `Joint B: AB = $\\tfrac{3}{5} \\times ${tidy((5 * w) / 3)} = ${w}$ kN tension. Joint A checks it`,
          ],
        ],
        figure: {
          label:
            "A truss on a wall. A is above B on the wall, D is above C. The bars are AB, AD, BC, CD and BD. The load W hangs at C.",
          draw: bay,
        },
      };
    },
  ],
  past: {
    test: [
      "18e68e34-1bde-4175-9d44-9ede7e4e68db",
      "dbd93308-dba8-499c-90de-d6bc202abb0d",
      "450fd9cf-264f-4107-9ff8-b9547b5bb0af",
    ],
    final: [
      "dbd93308-dba8-499c-90de-d6bc202abb0d",
      "a17f7f18-bfb3-45b3-be65-f2325c5882f2",
      "8a04d8e6-a0cf-48fb-b156-f1c826d7530e",
      "b76c090e-1b71-45d4-806b-01bcf4e328fd",
      "046314c9-73f1-416a-96ed-4f5623600e36",
      "b1644fee-65fc-4da6-8e94-979daf67c099",
    ],
  },
};
export default lesson;
