import { arrow, graph, line, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { charge, three, tidy } from "./parts-phy-a";

/** Two charges a distance r apart, pulling on each other. */
const pair = [
  charge(210, 180, true, { part: "pair" }, 22),
  charge(470, 180, false, { part: "pair" }, 22),
  line(232, 180, 448, 180, { part: "pair", dashed: true }),
  text(210, 110, "q_1", { part: "pair" }),
  text(340, 110, "r", { part: "pair" }),
  text(470, 110, "q_2", { part: "pair" }),
  arrow(210, 260, 285, 260, { part: "force", tone: "action" }),
  arrow(470, 260, 395, 260, { part: "force", tone: "action" }),
  text(340, 298, "F", { part: "force", tone: "action" }),
];

/** How the force falls when the distance grows. */
const inverse = [
  graph({
    at: [90, 50, 500, 290],
    x: [0, 4.5],
    y: [0, 1.2],
    xName: "distance",
    yName: "force",
    xMarks: [
      [1, "r"],
      [2, "2r"],
    ],
    yMarks: [
      [1, "F"],
      [0.25, "F/4"],
    ],
    curves: [
      { f: (x) => 1 / (x * x), from: 0.92, part: "curve", tone: "action" },
    ],
  }),
];

/** Three charges on one line, with the two forces on the middle one. */
const row = [
  line(168, 180, 327, 180, { part: "row", dashed: true }),
  line(363, 180, 522, 180, { part: "row", dashed: true }),
  charge(150, 180, true, { part: "row" }),
  charge(345, 180, true, { part: "row" }),
  charge(540, 180, false, { part: "row" }),
  text(150, 110, "q_1", { part: "row" }),
  text(345, 110, "q_2", { part: "row" }),
  text(540, 110, "q_3", { part: "row" }),
  arrow(321, 215, 246, 215, { part: "f1", tone: "action" }),
  arrow(369, 215, 444, 215, { part: "f2", tone: "action" }),
  text(283, 252, "F_1", { part: "f1", tone: "action" }),
  text(407, 252, "F_2", { part: "f2", tone: "action" }),
];

const lesson: Lesson = {
  id: "electric-charge-coulomb",
  course: "Phy 1127",
  title: "Electric charge and Coulomb's law",
  topics: ["Electric charge", "Coulomb’s law"],
  asked:
    "The bank has no question of this course. From the syllabus, expect a definition or a short numerical on charge and Coulomb's law for 2 to 5 marks.",
  recap: "write",
  stages: {
    pair: {
      label:
        "Two charges, q1 positive on the left and q2 negative on the right, a distance r apart. They pull each other with equal and opposite forces F.",
      draw: pair,
    },
    inverse: {
      label:
        "A graph of force against distance. The curve falls steeply, reaching one quarter of its value when the distance is doubled.",
      draw: inverse,
    },
    row: {
      label:
        "Three charges on a line. The middle charge is pushed to the left by the left charge and pulled to the right by the right charge.",
      draw: row,
    },
    write: {
      steps: [
        "Sketch the charges and mark every distance",
        "Use $F = k|q_1q_2|/r^2$ for each pair",
        "Mark each force direction on the sketch",
        "Add forces as vectors, or add their parts",
        "Give the size with its unit and the direction",
      ],
    },
  },
  scenes: [
    {
      id: "charge",
      title: "Electric charge",
      lines: [
        {
          say: "There are two kinds of charge, positive and negative. Like charges push each other away, and unlike charges pull together.",
          cue: "pair",
        },
        {
          say: "Charge is measured in coulombs. One coulomb is very large, about six times ten to the eighteen electron charges.",
          cue: "pair:pair",
          formula: "q = ne",
        },
        {
          say: "Every charge is a whole number of electron charges. An electron carries minus one point six times ten to the minus nineteen coulombs.",
          cue: "pair:pair",
          formula: "e = 1.6 \\times 10^{-19}\\text{ C}",
        },
        {
          say: "Charge is never made or destroyed, only moved. Rubbing a rod just passes electrons from one body to the other.",
          cue: "pair:pair",
          formula: "q_1 + q_2 = \\text{constant}",
        },
      ],
      stop: {
        question:
          "A plastic rod gains $5.0 \\times 10^{12}$ electrons. What is its charge?",
        say: "A plastic rod gains five times ten to the twelve electrons. What is its charge?",
        choices: [
          "$-8.0 \\times 10^{-7}$ C",
          "$+8.0 \\times 10^{-7}$ C",
          "$-8.0 \\times 10^{-6}$ C",
          "$-3.1 \\times 10^{31}$ C",
        ],
        answer: 0,
        because:
          "$q = -ne = -5.0 \\times 10^{12} \\times 1.6 \\times 10^{-19} = -8.0 \\times 10^{-7}$ C. Electrons are negative.",
      },
    },
    {
      id: "coulomb",
      title: "Coulomb's law",
      lines: [
        {
          say: "Now hold two small charges a distance r apart. Each pushes or pulls the other along the line joining them.",
          cue: "pair",
          formula: "F = k\\dfrac{|q_1q_2|}{r^2}",
        },
        {
          say: "The force grows with both charges and falls with the square of the distance. Double r and the force becomes a quarter.",
          cue: "inverse:curve",
          formula: "F \\propto \\dfrac{1}{r^2}",
        },
        {
          say: "This force is far stronger than gravity. Two protons repel about ten to the thirty six times harder than their gravity pulls them together.",
          cue: "inverse:curve",
          formula: "F_e \\approx 10^{36}\\,F_g",
        },
        {
          say: "The two forces are equal and opposite, by Newton's third law. A big charge and a small one pull on each other just the same.",
          cue: "pair:force",
          formula: "\\vec{F}_{12} = -\\vec{F}_{21}",
        },
        {
          say: "The constant k is about nine times ten to the nine in SI units. With coulombs and metres, the force comes out in newtons.",
          cue: "pair:pair",
          formula:
            "k = \\dfrac{1}{4\\pi\\varepsilon_0} \\approx 9 \\times 10^9\\;\\dfrac{\\text{N m}^2}{\\text{C}^2}",
        },
      ],
      stop: {
        question:
          "Two charges of $2.0$ μC and $3.0$ μC are $0.30$ m apart. What is the force between them?",
        say: "Two charges of two and three microcoulombs are thirty centimetres apart. What is the force between them?",
        choices: ["0.60 N", "1.8 N", "0.20 N", "6.0 N"],
        answer: 0,
        because:
          "$F = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-6} \\times 3 \\times 10^{-6}}{0.3^2} = 0.60$ N.",
      },
    },
    {
      id: "superposition",
      title: "More than two charges",
      lines: [
        {
          say: "With more than two charges, add the forces on one charge as vectors. Each pair acts as if the other charges were not there.",
          cue: "row",
          formula: "\\vec{F} = \\vec{F}_1 + \\vec{F}_2",
        },
        {
          say: "Here the middle charge is pushed away by the charge on the left, and pulled toward the charge on the right.",
          cue: "row:f1,f2",
          formula: "",
        },
        {
          say: "On one line, opposite forces subtract and forces the same way add. In general, split each force into x and y parts and add those.",
          cue: "row:f1,f2",
          formula: "F_x = F_{1x} + F_{2x}",
        },
        {
          say: "Check the direction of each arrow before you add. A force pointing left counts as negative on the x axis.",
          cue: "row:f1",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In an exam, sketch the charges first and write every distance on the sketch.",
          cue: "write:1",
        },
        {
          say: "Then use Coulomb's law for each pair, with the charges in coulombs and the distance in metres.",
          cue: "write:2",
        },
        {
          say: "Mark the direction of each force. Like charges repel, and unlike charges attract.",
          cue: "write:3",
        },
        {
          say: "Add the forces as vectors. On a line, give one direction a minus sign.",
          cue: "write:4",
        },
        {
          say: "Finish with the size in newtons and the direction, or the angle from an axis.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const electrons = rand.of([2, 3, 4, 5, 6, 8]);
    const q1 = rand.of([2, 3, 4, 5]);
    const q2 = rand.of([2, 3, 4, 6]);
    const r = rand.of([10, 20, 30, 40, 50]);
    const factor = rand.of([2, 3, 4]);
    const force = three((90 * q1 * q2) / (r * r));
    const farther = three(force / (factor * factor));
    return [
      number(
        `A body gains ${electrons} × 10¹² electrons. What is the magnitude of its charge, in μC?`,
        tidy(electrons * 0.16, 2),
        "μC",
        `Each electron carries $1.6 \\times 10^{-19}$ C, so $q = ${electrons} \\times 10^{12} \\times 1.6 \\times 10^{-19} = ${tidy(electrons * 1.6, 1)} \\times 10^{-7}$ C $= ${tidy(electrons * 0.16, 2)}$ μC.`,
      ),
      number(
        `Two point charges of ${q1} μC and ${q2} μC are ${r} cm apart in air. What is the force between them, in N? Give three significant figures.`,
        force,
        "N",
        `$F = 9 \\times 10^9 \\times \\dfrac{${q1} \\times 10^{-6} \\times ${q2} \\times 10^{-6}}{(${r / 100})^2} = ${force}$ N.`,
      ),
      number(
        `Two charges attract with a force of ${force} N. If their distance is made ${factor} times larger, what is the new force, in N? Give three significant figures.`,
        farther,
        "N",
        `Force goes as $1/r^2$, so the new force is $${force}/${factor}^2 = ${farther}$ N.`,
      ),
      choice(
        rand,
        "One of two charges is doubled, and the distance between them is also doubled. What happens to the electric force?",
        [
          "It halves",
          "It stays the same",
          "It doubles",
          "It becomes one quarter",
        ],
        "$F \\propto q_1q_2/r^2$. The charge gives a factor of 2 and the distance gives $1/2^2 = 1/4$, so the force is multiplied by $2/4 = 1/2$.",
      ),
      order(
        rand,
        "Three charges stand at the corners of a triangle. Put the steps to find the net force on one of them in order.",
        [
          "Sketch the charges and mark every distance",
          "Find the size of each pair force from Coulomb's law",
          "Split each of these forces into an x part and a y part",
          "Add the x parts together, and the y parts together",
          "Combine the two sums into one size and one direction",
        ],
        "Coulomb's law gives one pair at a time. Only the x and y parts can be added as plain numbers.",
      ),
      sort(
        rand,
        "Is each statement about electric charge or about the Coulomb force?",
        {
          Charge: [
            "Is a whole number of electron charges",
            "Is never created or destroyed",
          ],
          Force: [
            "Falls as one over r squared",
            "Acts along the line joining the charges",
          ],
        },
        "Charge is a property of a body, quantised and conserved. The force is the push or pull between two charges.",
      ),
    ];
  },
  written: [
    (rand) => {
      const q1 = rand.of([3, 4, 5, 6]);
      const q2 = rand.of([2, 3, 4, 5]);
      const r = rand.of([0.1, 0.2, 0.3, 0.4]);
      const f = (9e9 * q1 * 1e-6 * q2 * 1e-6) / (r * r);
      return {
        ask: `Two point charges, $+${q1.toFixed(1)}$ μC and $-${q2.toFixed(1)}$ μC, are placed ${r} m apart in air. Draw a sketch showing both charges and the force on each. Find the magnitude of the force. What happens to the force if the distance is doubled?`,
        guide: [
          [
            1,
            "Sketch with both charges, the distance and equal opposite arrows pointing toward each other",
          ],
          [
            1,
            `Coulomb's law: $F = 9 \\times 10^9 \\times \\dfrac{${q1} \\times 10^{-6} \\times ${q2} \\times 10^{-6}}{${r}^2}$`,
          ],
          [1, `$F = ${three(f)}$ N, attractive`],
          [1, "Each charge feels this same force, toward the other charge"],
          [
            1,
            `At double the distance the force is $F/4 = ${three(three(f) / 4)}$ N`,
          ],
        ],
      };
    },
    () => ({
      ask: "State Coulomb's law for two point charges in a vacuum. Define the coulomb, and explain how electric charge is quantised and conserved.",
      guide: [
        [
          1,
          "The force is proportional to the product of the charges and inversely proportional to the square of their distance",
        ],
        [
          1,
          "It acts along the line joining the charges and is attractive for unlike charges, repulsive for like charges",
        ],
        [
          1,
          "$F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{|q_1q_2|}{r^2}$ with $k = 9 \\times 10^9$ N m²/C²",
        ],
        [
          1,
          "One coulomb is the charge that a one ampere current carries in one second; it is a very large charge",
        ],
        [
          1,
          "Quantised: $q = ne$, where $n$ is a whole number and $e = 1.6 \\times 10^{-19}$ C",
        ],
        [
          1,
          "Conserved: the total charge of an isolated system stays the same; charge is only transferred",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
