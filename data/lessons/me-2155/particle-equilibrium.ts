import { arrow, box, dot, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  arc,
  axes,
  cos,
  force,
  sin,
  surface,
  tan,
  tidy,
} from "./parts-statics";

/** A load on two cables, with their angles to the ceiling. */
const hung = (a: number, b: number, load: string) => {
  const high = Math.min(200, 540 / (1 / tan(a) + 1 / tan(b)));
  const left = 340 - (high / tan(a) + high / tan(b)) / 2;
  const x = left + high / tan(a);
  const right = x + high / tan(b);
  const y = 50 + high;
  return [
    surface(660, 50, 20, 50),
    line(x, y, left, 50, { part: "cables" }),
    line(x, y, right, 50, { part: "cables" }),
    text(left, 16, "A"),
    text(right, 16, "B"),
    text(x - 24, y + 14, "C", { at: "end" }),
    dot(x, y),
    line(x, y, x, y + 46, { part: "load" }),
    box(x - 55, y + 46, 110, 60, load, { part: "load" }),
    arc(left, 50, 50, 0, -a, { part: "angles" }),
    text(left + 60, 76, `${a}°`, { part: "angles", at: "start" }),
    arc(right, 50, 64, 180, 180 + b, { part: "angles" }),
    text(right - 78, 76, `${b}°`, { part: "angles", at: "end" }),
  ];
};

/** The free body of the point C: three forces, their angles and the axes. */
const free = [
  axes(320, 190, 250, 140, { part: "axes", tone: "soft" }),
  line(320, 190, 180, 190, { part: "axes", tone: "soft" }),
  force(320, 190, 135, 180, { part: "ac", tone: "action" }),
  text(178, 52, "T_{AC}", { part: "ac", tone: "action", at: "end" }),
  force(320, 190, 30, 147, { part: "bc", tone: "action" }),
  text(462, 102, "T_{BC}", { part: "bc", tone: "action", at: "start" }),
  force(320, 190, 270, 200, { part: "load" }),
  text(342, 350, "500 N", { part: "load", at: "start" }),
  dot(320, 190),
  text(300, 218, "C", { at: "end" }),
  arc(320, 190, 48, 135, 180, { part: "angles" }),
  text(252, 164, "45°", { part: "angles", at: "end" }),
  arc(320, 190, 66, 0, 30, { part: "angles" }),
  text(402, 168, "30°", { part: "angles", at: "start" }),
];

/** The three forces, tip to tail. */
const closed = [
  arrow(230, 60, 230, 358, { part: "load" }),
  text(210, 210, "500 N", { part: "load", at: "end" }),
  arrow(230, 360, 418, 251, { part: "bc", tone: "action" }),
  text(346, 330, "T_{BC}", { part: "bc", tone: "action", at: "start" }),
  arrow(420, 250, 232, 62, { part: "ac", tone: "action" }),
  text(346, 130, "T_{AC}", { part: "ac", tone: "action", at: "start" }),
  arc(230, 60, 66, 270, 315, { part: "angles" }),
  text(248, 152, "45°", { part: "angles", at: "start" }),
  arc(230, 360, 48, 30, 90, { part: "angles" }),
  text(248, 294, "60°", { part: "angles", at: "start" }),
  arc(420, 250, 34, 135, 210, { part: "angles" }),
  text(374, 248, "75°", { part: "angles", at: "end" }),
];

/** Two cables hold a load, while P pulls it to the right. */
const pulled = (load: string) => [
  surface(360, 40, 70, 40),
  surface(70, 40, 70, 330),
  line(330, 230, 220, 40, { part: "steep" }),
  line(330, 230, 70, 80, { part: "flat" }),
  text(300, 100, "1", { part: "steep", at: "start" }),
  text(170, 176, "2", { part: "flat" }),
  dot(330, 230),
  text(306, 258, "C", { at: "end" }),
  force(330, 230, 0, 190, { part: "p", tone: "action" }),
  text(544, 230, "P", { part: "p", tone: "action", at: "start" }),
  force(330, 230, 270, 130, { part: "load" }),
  text(352, 330, load, { part: "load", at: "start" }),
];
/** Its free body, with both tensions along their cables. */
const pulledFree = [
  axes(320, 220, 290, 190, { part: "axes", tone: "soft" }),
  line(320, 220, 90, 220, { part: "axes", tone: "soft" }),
  force(320, 220, 120, 170, { part: "steep" }),
  text(216, 60, "T_1", { part: "steep", at: "end" }),
  force(320, 220, 150, 190, { part: "flat" }),
  text(138, 120, "T_2", { part: "flat", at: "end" }),
  force(320, 220, 0, 170, { part: "p", tone: "action" }),
  text(440, 190, "P", { part: "p", tone: "action" }),
  force(320, 220, 270, 150, { part: "load" }),
  text(342, 330, "300 N", { part: "load", at: "start" }),
  dot(320, 220),
  arc(320, 220, 112, 150, 180, { part: "flat angles" }),
  text(196, 196, "30°", { part: "flat angles", at: "end" }),
  arc(320, 220, 44, 120, 180, { part: "steep angles" }),
  text(268, 262, "60°", { part: "steep angles", at: "end" }),
];

const lesson: Lesson = {
  id: "particle-equilibrium",
  course: "ME 2155",
  title: "A particle at rest: cables and free body diagrams",
  topics: ["Statics of particles and rigid bodies"],
  asked:
    "Two cables tied at a point came in the finals of 2019, 2021 (twice) and 2024 for 4 to 6 marks, and in the class test of 2022 for 10. You find both tensions, or the loads for which both cables hold.",
  recap: "write",
  stages: {
    hung: {
      label:
        "A load of 500 newtons hangs from the point C. The cables AC and BC go up to the ceiling, at 45 and 30 degrees to it.",
      draw: hung(45, 30, "500 N"),
    },
    free: {
      label:
        "The free body diagram of C. The tension AC pulls up to the left at 45 degrees, the tension BC up to the right at 30 degrees, and the load pulls straight down.",
      draw: free,
    },
    closed: {
      label:
        "The three forces tip to tail close a triangle with the angles 45, 60 and 75 degrees.",
      draw: closed,
    },
    pulled: {
      label:
        "A load hangs at C from two cables that both go up to the left: a steep one, and a flat one. A force P pulls C to the right.",
      draw: pulled("300 N"),
    },
    pulledFree: {
      label:
        "The free body diagram of C. Tension 1 pulls up to the left at 60 degrees, and tension 2 at 30 degrees. P pulls to the right, and the load of 300 newtons down.",
      draw: pulledFree,
    },
    write: {
      steps: [
        "Free body diagram of the point, with angles and axes",
        "$\\sum F_x = 0$ and $\\sum F_y = 0$",
        "Solve, or use the triangle of forces",
        "Taut: set one tension to zero, then the other",
        "Limit: set one tension to its limit, then the other. The smaller load counts",
      ],
    },
  },
  scenes: [
    {
      id: "free",
      title: "The free body",
      lines: [
        {
          say: "A load of five hundred newtons hangs from two cables. Both are tied at C. How hard does each cable pull?",
          text: "A load of 500 N hangs from two cables. Both are tied at C. How hard does each cable pull?",
          cue: "hung",
        },
        {
          say: "Choose the body first. All forces meet at C, so we look at this point alone. We call it a particle.",
          cue: "hung:load,cables",
        },
        {
          say: "Now cut it free. Instead of each cable, draw the force that it puts on C. This is the free body diagram.",
          cue: "free:ac,bc,load",
        },
        {
          say: "A cable can only pull. So its force starts at C, and points along the cable, away from C.",
          cue: "free:ac,bc",
        },
        {
          say: "Write every angle and the axes on it. Draw only what acts on the body, and never what the body does to others.",
          cue: "free:angles,axes",
        },
      ],
    },
    {
      id: "equations",
      title: "Two equations",
      lines: [
        {
          say: "C stays at rest. So all forces together are zero, to the side and up and down.",
          cue: "free",
          formula: "\\sum F_x = 0, \\quad \\sum F_y = 0",
        },
        {
          say: "To the side, the two horizontal parts have to cancel.",
          cue: "free:ac,bc,axes",
          formula: "T_{BC}\\cos 30^\\circ = T_{AC}\\cos 45^\\circ",
        },
        {
          say: "Up and down, both cables share the load.",
          cue: "free:ac,bc,load",
          formula: "T_{AC}\\sin 45^\\circ + T_{BC}\\sin 30^\\circ = 500",
        },
        {
          say: "Two equations and two unknowns. The steeper cable carries more.",
          cue: "free:ac,bc",
          formula: "T_{AC} = 448\\ \\text{N}, \\quad T_{BC} = 366\\ \\text{N}",
        },
      ],
      stop: {
        question:
          "Both cables get flatter, and the load stays the same. What happens to the tensions?",
        choices: [
          "They get smaller, because the cables are longer",
          "They stay the same, because the load does",
          "They grow, because less of each pull points up",
          "One grows, and the other one gets smaller",
        ],
        answer: 2,
        because:
          "Only the vertical parts carry the load. A flat cable has a small sine, so it needs a big tension. With perfectly flat cables it would never work.",
      },
    },
    {
      id: "triangle",
      title: "The quick way",
      lines: [
        {
          say: "With just three forces there is a quicker way. In balance they close a triangle.",
          cue: "closed:load,ac,bc",
        },
        {
          say: "Take the angles from the vertical load. Then the law of sines gives both tensions in one line.",
          cue: "closed:angles,load",
          formula:
            "\\dfrac{T_{AC}}{\\sin 60^\\circ} = \\dfrac{T_{BC}}{\\sin 45^\\circ} = \\dfrac{500}{\\sin 75^\\circ}",
        },
        {
          say: "Use one way to solve it, and the other one to check it.",
          cue: "closed",
        },
      ],
    },
    {
      id: "limits",
      title: "Taut and breaking",
      lines: [
        {
          say: "Here both cables go up to the left, and P pulls to the right. For which P do both cables stay taut?",
          cue: "pulled",
        },
        {
          say: "Taut means that the cable still pulls. So no tension may be below zero. Look for the two edges.",
          cue: "pulledFree:steep,flat,p,load",
          formula: "T_1 \\ge 0, \\quad T_2 \\ge 0",
        },
        {
          say: "With a small P, the flat cable goes slack first. Set its tension to zero. The steep one holds the load alone.",
          cue: "pulledFree:steep,p,load",
          formula: "P_{min} = \\dfrac{300}{\\tan 60^\\circ} = 173\\ \\text{N}",
        },
        {
          say: "With a big P, the steep cable goes slack. Now the flat one is alone, and that gives the other edge.",
          cue: "pulledFree:flat,p,load",
          formula: "P_{max} = \\dfrac{300}{\\tan 30^\\circ} = 520\\ \\text{N}",
        },
        {
          say: "A limit works the same way. If a cable may carry four hundred newtons at most, set the bigger tension to that limit, and find the load.",
          cue: "hung:load,cables",
          formula:
            "W = \\dfrac{400\\sin 75^\\circ}{\\sin 60^\\circ} = 446\\ \\text{N}",
        },
      ],
      stop: {
        question: "You find $T_2 = -80$ N for a cable. What does it mean?",
        say: "You find minus eighty newtons for a cable. What does it mean?",
        choices: [
          "The cable pushes with 80 N",
          "The cable is slack, and the point is not at rest like this",
          "The cable pulls with 80 N, only the other way",
          "The arrow was wrong, so the answer is 80 N",
        ],
        answer: 1,
        because:
          "A cable can't push. So this position is impossible: cable 2 goes slack, and C moves to another place.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First the free body diagram of the point, with every force, every angle and the axes. It earns marks by itself.",
          cue: "write:1",
        },
        {
          say: "Then the two equations: one to the side, and one up and down.",
          cue: "write:2",
        },
        {
          say: "Solve them, and check with the triangle of forces.",
          cue: "write:3",
        },
        {
          say: "For taut cables, set one tension to zero, then the other. That gives the two ends of the range.",
          cue: "write:4",
        },
        {
          say: "For a breaking limit, set each tension to its limit in turn. The smaller load is the answer.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const load = rand.of([200, 300, 600, 800]);
    const a = rand.of([50, 55, 60]);
    const b = rand.of([25, 30, 40]);
    const left = (load * cos(b)) / sin(a + b);
    const lamp = rand.of([90, 160, 250]);
    const other = rand.of([20, 35, 45]);
    const limit = rand.of([500, 900, 1200]);
    const most = (limit * sin(a + b)) / cos(b);
    const weight = rand.of([150, 240, 400]);
    const flat = rand.of([20, 25, 35]);
    return [
      number(
        `A load of ${load} N hangs at C. Cable AC goes up to the left, ${a}° above the horizontal. Cable BC goes up to the right, ${b}° above it. How big is the tension in AC?`,
        left,
        "N",
        `$T_{AC} = \\dfrac{${load}\\cos ${b}^\\circ}{\\sin ${a + b}^\\circ} = ${tidy(left)}$ N, from both equations or from the triangle.`,
      ),
      number(
        `A lamp of ${lamp} N hangs at C. Cable AC goes up to the left at 60° to the horizontal, and cable BC up to the right at ${other}°. How big is the tension in BC?`,
        (lamp * cos(60)) / sin(60 + other),
        "N",
        `$T_{BC} = \\dfrac{${lamp}\\cos 60^\\circ}{\\sin ${60 + other}^\\circ} = ${tidy((lamp * cos(60)) / sin(60 + other))}$ N. The flatter cable carries less.`,
      ),
      sort(
        rand,
        "A ring hangs on two cables and carries a lamp on a hook. Does the force belong on the free body diagram of the ring?",
        {
          "Draw it": [
            "The pull of a cable on the ring",
            "The pull of the hook on the ring",
          ],
          "Leave it out": [
            "The pull of the ring on a cable",
            "The pull of a cable on the ceiling",
          ],
        },
        "Only forces that act on the ring itself belong there. What the ring does to others belongs on their diagrams.",
      ),
      number(
        `Two cables hold a load at C: AC at ${a}° to the horizontal on the left, BC at ${b}° on the right. Each may carry ${limit} N at most. The tension in AC is the bigger one. What is the biggest load?`,
        most,
        "N",
        `Set $T_{AC} = ${limit}$ N. Then $W = \\dfrac{${limit}\\sin ${a + b}^\\circ}{\\cos ${b}^\\circ} = ${tidy(most)}$ N.`,
      ),
      number(
        `A weight of ${weight} N hangs at C from two cables. Both go up to the left: one at 70° above the horizontal, one at ${flat}°. A horizontal force P pulls C to the right. What is the biggest P for which both cables stay taut?`,
        weight / tan(flat),
        "N",
        `At the biggest P the steep cable is slack. The flat one alone gives $P = \\dfrac{${weight}}{\\tan ${flat}^\\circ} = ${tidy(weight / tan(flat))}$ N.`,
      ),
      order(
        rand,
        "Two cables hold a load. Put the steps in order.",
        [
          "Choose the point where the forces meet",
          "Draw it alone, with every force on it",
          "Add the axes and the angles",
          "Write both sums of forces, equal to zero",
          "Solve for the two tensions",
        ],
        "Without the drawing, most mistakes happen in the signs and in sine or cosine.",
      ),
      choice(
        rand,
        "A cable makes 20° with the horizontal, and T is its tension. Which part of T helps to carry a load?",
        [
          "$T\\sin 20^\\circ$",
          "$T\\cos 20^\\circ$",
          "$T\\tan 20^\\circ$",
          "All of $T$",
        ],
        "The angle is measured from the horizontal, so the vertical part has the sine. For 20° that is only a third of T.",
      ),
    ];
  },
  written: [
    (rand) => {
      const a = rand.of([45, 50, 55]);
      const b = rand.of([30, 35, 40]);
      const load = rand.of([350, 450, 700]);
      const limit = rand.of([600, 800]);
      const left = cos(b) / sin(a + b);
      const right = cos(a) / sin(a + b);
      return {
        ask: `Two cables are tied together at C and carry a load W, as shown. (i) Find the tension in AC and in BC for W = ${load} N. (ii) Neither cable may carry more than ${limit} N. Find the biggest load.`,
        guide: [
          [
            1.5,
            `Free body diagram of C: $T_{AC}$ up to the left at ${a}°, $T_{BC}$ up to the right at ${b}°, W down, with axes`,
          ],
          [
            1,
            `$T_{BC}\\cos ${b}^\\circ - T_{AC}\\cos ${a}^\\circ = 0$ and $T_{AC}\\sin ${a}^\\circ + T_{BC}\\sin ${b}^\\circ - W = 0$`,
          ],
          [1, `$T_{AC} = ${tidy(load * left)}$ N`],
          [1, `$T_{BC} = ${tidy(load * right)}$ N`],
          [
            1.5,
            `AC carries more, so it reaches ${limit} N first: $W = \\dfrac{${limit}}{${tidy(left, 4)}} = ${tidy(limit / left)}$ N`,
          ],
        ],
        figure: {
          label: `A load W on two cables, at ${a} and ${b} degrees to the ceiling.`,
          draw: hung(a, b, "W"),
        },
      };
    },
    (rand) => {
      const load = rand.of([240, 400, 520]);
      return {
        ask: `A load of ${load} N hangs at C from the cables 1 and 2. Both go up to the left, cable 1 at 60° and cable 2 at 30° above the horizontal. A horizontal force P pulls C to the right. For which values of P do both cables stay taut?`,
        guide: [
          [
            1,
            "Free body diagram of C with $T_1$, $T_2$, P and the load, and the condition $T_1 \\ge 0$, $T_2 \\ge 0$",
          ],
          [
            1,
            `$P = T_1\\cos 60^\\circ + T_2\\cos 30^\\circ$ and $${load} = T_1\\sin 60^\\circ + T_2\\sin 30^\\circ$`,
          ],
          [
            1,
            `$T_2 = 0$: $P = ${load}/\\tan 60^\\circ = ${tidy(load / tan(60))}$ N`,
          ],
          [
            1,
            `$T_1 = 0$: $P = ${load}/\\tan 30^\\circ = ${tidy(load / tan(30))}$ N. Both are taut between these two values`,
          ],
        ],
        figure: {
          label:
            "A load at C on two cables that go up to the left, and a force P to the right.",
          draw: pulled(`${load} N`),
        },
      };
    },
  ],
  past: {
    test: [
      "f83b9134-a9d6-4241-9be9-faf7538b187c",
      "816ccb38-8061-45e3-993f-1891e9573304",
    ],
    final: [
      "ec7543a0-a56f-4322-8743-b7947772c758",
      "c91c0e9f-4e8a-4ccc-bdfb-d40609fa0d13",
      "57b3859d-73ab-447d-b79a-fa68fb541dbd",
      "5535bb54-7d42-418f-b6c9-ed87daf13422",
    ],
  },
};
export default lesson;
