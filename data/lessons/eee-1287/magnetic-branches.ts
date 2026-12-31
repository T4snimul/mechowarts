import {
  arrow,
  cell,
  dot,
  line,
  path,
  resistor,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { core, middle, MU, tidy, turns } from "./parts-eee1287-c";

const ring = { x: 240, y: 60, w: 300, h: 300, t: 70 };
/** A core with a gap in its right leg. */
const gapped: Draw = [
  core(ring, 32, { part: "iron" }),
  middle(ring, { part: "path", tone: "action", dashed: true }),
  path("M390 86l14 9l-14 9", { part: "path", tone: "action" }),
  turns(240, 150, 70, 5, { part: "coil" }),
  text(140, 210, "NI", { part: "coil" }),
  text(400, 210, "Φ", { part: "path", tone: "action" }),
  text(574, 210, "air gap", {
    part: "gap",
    tone: "action",
    at: "start",
    small: true,
  }),
  // The field bulges a little on both sides of the gap.
  path("M470 194q-22 16 0 32M540 194q22 16 0 32", {
    part: "fringe",
    tone: "action",
    only: true,
  }),
];

/** Three legs: the coil on the left, and two ways for the flux. */
const limbs = (names = ["Φ_1", "Φ_2", "Φ_T"]): Draw => [
  path("M190 60H640V360H190zM250 120H385V300H250zM445 120H580V300H445z", {
    part: "iron",
  }),
  turns(190, 150, 60, 5, { part: "coil" }),
  text(96, 210, "NI", { part: "coil" }),
  path("M415 330H220V90H415", { part: "whole", tone: "action", dashed: true }),
  path("M300 81l14 9l-14 9", { part: "whole", tone: "action" }),
  path("M415 90V330", { part: "one", tone: "action", dashed: true }),
  path("M406 250l9 14l9 -14", { part: "one", tone: "action" }),
  path("M415 90H610V330H415", { part: "two", tone: "action", dashed: true }),
  path("M601 250l9 14l9 -14", { part: "two", tone: "action" }),
  text(318, 210, names[2], { part: "whole", tone: "action" }),
  text(478, 210, names[0], { part: "one", tone: "action" }),
  text(545, 210, names[1], { part: "two", tone: "action" }),
];
const scale = 560 / 1254;

const lesson: Lesson = {
  id: "magnetic-branches",
  course: "EEE 1287",
  title: "Air gaps and cores with branches",
  topics: ["Solution of magnetic circuits"],
  asked:
    "Two of the nine finals gave such a core and asked for the current, one with an air gap and one with a parallel branch, for 5 marks or more. A class test asked for the one with the gap.",
  recap: "write",
  stages: {
    gapped: {
      label:
        "A rectangular iron core with a coil on its left leg. The right leg is cut by a small air gap. The flux goes round through the iron and across the gap.",
      draw: gapped,
    },
    shares: {
      label:
        "A bar for the 1254 amperes of the coil, drawn to scale. The iron takes 60 of them, a thin slice. The air gap takes 1194, almost everything.",
      draw: [
        path(`M60 150h${60 * scale}v90h${-60 * scale}z`, { part: "iron" }),
        path(`M${60 + 60 * scale} 150H620v90H${60 + 60 * scale}z`, {
          part: "gap",
          tone: "action",
        }),
        text(60, 118, "iron: 60 A", { part: "iron", at: "start" }),
        text(350, 195, "2 mm of air: 1194 A", { part: "gap", tone: "action" }),
        text(340, 285, "together 1254 A"),
      ],
    },
    limbs: {
      label:
        "An iron core with three legs. The coil sits on the left leg. At the top its flux splits: one part goes down the middle leg, the other down the right leg. At the bottom they join.",
      draw: limbs(),
    },
    partner: {
      label:
        "The electric circuit that behaves in the same way. A battery with a resistor RT in line, and then two resistors R1 and R2 in parallel.",
      draw: [
        cell(90, 90, 240, "", { down: true, part: "coil" }),
        text(146, 210, "NI", { part: "coil" }),
        resistor(90, 90, 270, "R_T", { part: "whole", tone: "action" }),
        line(360, 90, 580, 90),
        line(90, 330, 580, 330),
        dot(360, 90),
        dot(360, 330),
        resistor(360, 90, 240, "R_1", {
          down: true,
          part: "one",
          tone: "action",
        }),
        resistor(580, 90, 240, "R_2", {
          down: true,
          part: "two",
          tone: "action",
        }),
        arrow(384, 110, 384, 150, { part: "one", tone: "action" }),
        text(402, 128, "Φ_1", { part: "one", tone: "action", at: "start" }),
        arrow(604, 110, 604, 150, { part: "two", tone: "action" }),
        text(622, 128, "Φ_2", { part: "two", tone: "action", at: "start" }),
      ],
    },
    example: {
      head: ["Leg", "$B$", "$H$", "$l$", "$Hl$"],
      rows: [
        ["right", "0.375", "50", "0.3", "15"],
        ["middle", "0.75", "150", "0.1", "15"],
        ["with coil", "1.125", "450", "0.3", "135"],
      ],
    },
    write: {
      steps: [
        "In line: the same $\\Phi$. Side by side: the same $Hl$",
        "Air: $H_g = \\dfrac{B}{\\mu_0}$, no curve needed",
        "Gap: $NI = H_{iron}l_{iron} + H_gl_g$",
        "Branches: $H_1l_1 = H_2l_2$, then the curve gives $B_1$",
        "$\\Phi_T = \\Phi_1 + \\Phi_2$, and $NI = H_Tl_T + H_2l_2$",
      ],
    },
  },
  scenes: [
    {
      id: "gap",
      title: "A small gap",
      lines: [
        {
          say: "A motor, a relay, a lifting magnet: each has an air gap, because something has to move.",
          cue: "gapped:gap",
        },
        {
          say: "The gap lies in line with the iron. So the same flux goes through both, and B is the same too.",
          cue: "gapped:path,iron,gap",
          formula: "B_g=B_{iron}=\\dfrac{\\Phi}{A}",
        },
        {
          say: "At the edges the field bulges out a little. This is fringing. In a short gap we leave it out.",
          cue: "gapped:gap,fringe",
        },
        {
          say: "Air has no curve. Only divide by mu nought, and that is a tiny number. So H in the gap is huge.",
          text: "Air has no curve. Only divide by $\\mu_0$, and that is a tiny number. So $H$ in the gap is huge.",
          cue: "gapped:gap",
          formula: "H_g=\\dfrac{B}{\\mu_0}\\approx 7.96\\times10^5\\,B",
        },
      ],
      stop: {
        question:
          "A core and its air gap lie in series. What is the same in both?",
        choices: ["$\\Phi$", "$H$", "$Hl$", "The reluctance"],
        answer: 0,
        because:
          "In a series circuit the flux is the same everywhere. $H$ is thousands of times bigger in the air.",
      },
    },
    {
      id: "example",
      title: "The gap takes nearly all",
      lines: [
        {
          say: "A core has a flux density of zero point seven five tesla. Its curve says that the iron needs one hundred and fifty.",
          cue: "gapped:iron,path",
          formula: "B=0.75\\text{ T},\\quad H=150\\text{ A/m}",
        },
        {
          say: "The path in the iron is zero point four metres. That takes only sixty amperes of the coil.",
          cue: "shares:iron",
          formula: "Hl=150\\times0.4=60\\text{ A}",
        },
        {
          say: "The gap is two millimetres. And yet it takes twenty times as much.",
          cue: "shares:gap",
          formula:
            "\\dfrac{0.75}{4\\pi\\times10^{-7}}\\times0.002=1194\\text{ A}",
        },
        {
          say: "With five hundred turns, that is two and a half amperes. Without the gap, a small part of it would do.",
          cue: "shares:iron,gap",
          formula: "I=\\dfrac{1254}{500}=2.51\\text{ A}",
        },
      ],
    },
    {
      id: "branches",
      title: "Two ways for the flux",
      lines: [
        {
          say: "Here the flux has a choice. It splits at the top, and joins again at the bottom.",
          cue: "limbs:whole,one,two",
          formula: "\\Phi_T=\\Phi_1+\\Phi_2",
        },
        {
          say: "Draw the electric partner, and you see it: two resistors in parallel.",
          cue: "partner:one,two",
        },
        {
          say: "Resistors in parallel have the same voltage. So both branches have the same H times l.",
          cue: "limbs:one,two",
          formula: "H_1l_1=H_2l_2",
        },
        {
          say: "And the whole loop, through the coil and one branch, gives the current. It does not matter which branch you take.",
          cue: "limbs:coil,whole,two",
          formula: "NI=H_Tl_T+H_2l_2",
        },
      ],
      stop: {
        question:
          "The middle leg is 0.1 m long, the right one 0.3 m. In the right one, $H = 80$ A/m. What is $H$ in the middle leg?",
        say: "The middle leg is zero point one metres long, the right one zero point three. In the right one, H is eighty. What is H in the middle leg?",
        choices: ["80 A/m", "26.7 A/m", "240 A/m", "24 A/m"],
        answer: 2,
        because:
          "$H_1 = \\dfrac{H_2l_2}{l_1} = \\dfrac{80 \\times 0.3}{0.1} = 240$ A/m. The shorter way gets the bigger $H$.",
      },
    },
    {
      id: "solve",
      title: "Solve it from the far end",
      lines: [
        {
          say: "We want three times ten to the minus four weber in the right leg. The area is eight square centimetres everywhere. Start there.",
          cue: "limbs:two",
          formula:
            "B_2=\\dfrac{3\\times10^{-4}}{8\\times10^{-4}}=0.375\\text{ T}",
        },
        {
          say: "The curve of this steel gives an H of fifty. Times its length, that is fifteen.",
          cue: "example:1",
          formula: "H_2l_2=50\\times0.3=15\\text{ A}",
        },
        {
          say: "The middle leg has the same fifteen, on a shorter way. So its H is one hundred and fifty. Now use the curve backwards for B.",
          cue: "example:2",
          formula: "H_1=\\dfrac{15}{0.1}=150\\;\\Rightarrow\\;0.75\\text{ T}",
        },
        {
          say: "Add the two fluxes, and you know the leg with the coil. Its B is one point one two five.",
          cue: "limbs:whole,one,two",
          formula: "\\Phi_T=(6+3)\\times10^{-4}\\text{ Wb}",
        },
        {
          say: "The curve gives four hundred and fifty for it. With one hundred turns, the current is one and a half amperes.",
          cue: "example:3",
          formula: "I=\\dfrac{135+15}{100}=1.5\\text{ A}",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First decide what lies in line, and what side by side.",
          cue: "write:1",
        },
        {
          say: "For a gap, add its part to the part of the iron.",
          cue: "write:3",
        },
        {
          say: "For branches, begin where the flux is given. Equal H times l takes you to the other branch.",
          cue: "write:4",
        },
        {
          say: "Add the fluxes, and close the loop through the coil.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const b = rand.of([0.4, 0.6, 0.9, 1.1]);
    const mm = rand.of([1, 1.5, 3]);
    const count = rand.of([400, 600, 800]);
    const h = rand.of([120, 200, 260]);
    const long = rand.of([0.3, 0.45, 0.6]);
    const air = (b / MU) * (mm / 1000);
    const h2 = rand.of([60, 90, 120]);
    const l2 = rand.of([0.24, 0.32, 0.4]);
    const l1 = rand.of([0.06, 0.08, 0.12]);
    const [b1, b2, area] = rand.of([
      [0.8, 0.3, 6],
      [0.9, 0.45, 4],
      [0.7, 0.25, 10],
    ] as const);
    const share = rand.of([180, 240, 320]);
    const branch = rand.of([18, 24, 30]);
    return [
      number(
        `The flux density in an air gap of ${mm} mm is ${b} T. How much MMF does the gap take, in A?`,
        air,
        "A",
        `$H_gl_g = \\dfrac{B}{\\mu_0}l_g = \\dfrac{${b}}{4\\pi \\times 10^{-7}} \\times ${mm} \\times 10^{-3} = ${tidy(air, 0)}$ A.`,
      ),
      number(
        `A steel core with a path of ${long} m needs $H = ${h}$ A/m at ${b} T. In series with it is an air gap of ${mm} mm. The coil has ${count} turns. How much current gives ${b} T, in A?`,
        (h * long + air) / count,
        "A",
        `Steel: $${h} \\times ${long} = ${tidy(h * long)}$ A. Gap: ${tidy(air, 0)} A. So $I = \\dfrac{${tidy(h * long + air, 0)}}{${count}} = ${tidy((h * long + air) / count, 3)}$ A.`,
      ),
      number(
        `Two branches of a core lie in parallel. The long one has $H_2 = ${h2}$ A/m over ${l2} m. The short one is ${l1} m long. How big is $H_1$ in it, in A/m?`,
        (h2 * l2) / l1,
        "A/m",
        `$H_1 = \\dfrac{H_2l_2}{l_1} = \\dfrac{${h2} \\times ${l2}}{${l1}} = ${tidy((h2 * l2) / l1, 1)}$ A/m.`,
      ),
      number(
        `The two branches of a core carry ${b1} T and ${b2} T. Every leg has an area of ${area} cm². How big is the flux through the coil, in mWb?`,
        ((b1 + b2) * area) / 10,
        "mWb",
        `$\\Phi_T = (${b1} + ${b2}) \\times ${area} \\times 10^{-4}\\text{ Wb} = ${tidy(((b1 + b2) * area) / 10, 3)}$ mWb.`,
      ),
      number(
        `The leg with the coil needs $H_Tl_T = ${share}$ A. Each of the two parallel branches needs $Hl = ${branch}$ A. The coil has 200 turns. How much current is needed, in A?`,
        (share + branch) / 200,
        "A",
        `One loop goes through the coil and only one branch: $\\dfrac{${share} + ${branch}}{200} = ${tidy((share + branch) / 200, 3)}$ A.`,
      ),
      choice(
        rand,
        "The air gap of an electromagnet closes, and its current stays. What happens to $B$ in the iron?",
        [
          "It rises, because the reluctance falls",
          "It falls, because $H$ in the gap falls",
          "It stays, because $NI$ stays",
          "It becomes zero, because there is no gap left",
        ],
        "The gap was most of the reluctance. With the same $NI$, less reluctance means more flux.",
      ),
      order(
        rand,
        "A core has two parallel branches, and the flux of the right one is given. Put the steps to the current in order.",
        [
          "Find $B_2$ and $H_2$ of the right branch",
          "Find $H_1$ from $H_1l_1 = H_2l_2$",
          "Read $B_1$ from the curve, and find $\\Phi_1$",
          "Add both for the flux through the coil",
          "Find $H_T$, and add $H_Tl_T + H_2l_2 = NI$",
        ],
        "You can only add the fluxes when you know both. So the second branch comes before the leg with the coil.",
      ),
    ];
  },
  written: [
    (rand) => {
      const flux = rand.of([2.4, 3, 3.6]);
      const mm = rand.of([1, 2]);
      const count = rand.of([250, 500]);
      const b = tidy(flux / 4, 3);
      const steel = b / 0.004;
      const airH = b / MU;
      const airA = tidy((airH * mm) / 1000, 0);
      const ironA = tidy(steel * 0.36, 1);
      return {
        ask: `A steel core has an area of 4 cm² everywhere and a middle path of 0.36 m. In one leg is an air gap of ${mm} mm. The steel has $\\mu = 0.004$ Wb/(A·m), and the coil has ${count} turns. Find the current for a flux of $${flux} \\times 10^{-4}$ Wb. Leave out fringing.`,
        guide: [
          [
            1,
            `Series circuit, so the flux is the same everywhere: $B = \\dfrac{${flux} \\times 10^{-4}}{4 \\times 10^{-4}} = ${b}$ T`,
          ],
          [
            1,
            `Steel: $H = \\dfrac{B}{\\mu} = \\dfrac{${b}}{0.004} = ${tidy(steel, 1)}$ A/m, so $Hl = ${tidy(steel, 1)} \\times 0.36 = ${ironA}$ A`,
          ],
          [
            1,
            `Gap: $H_g = \\dfrac{B}{\\mu_0} = \\dfrac{${b}}{4\\pi \\times 10^{-7}} = ${tidy(airH / 1e5, 3)} \\times 10^5$ A/m`,
          ],
          [1, `$H_gl_g = ${airA}$ A, far more than the steel needs`],
          [
            1,
            `$NI = ${tidy(airA + ironA, 1)}$ A, so $I = \\dfrac{${tidy(airA + ironA, 1)}}{${count}} = ${tidy((airA + ironA) / count)}$ A`,
          ],
        ],
        figure: {
          label: "The core with its coil and its air gap.",
          draw: gapped,
        },
      };
    },
    (rand) => {
      const count = rand.of([50, 150, 200]);
      const lt = rand.of([0.2, 0.25, 0.4]);
      const total = tidy(450 * lt + 12);
      return {
        ask: `A steel core has three legs. The coil of ${count} turns is on the left leg. The flux splits into the middle leg (0.08 m) and the way through the right leg (0.24 m). The part with the coil is ${lt} m long. The area is 6 cm² everywhere. The B-H curve gives 0.375 T at 50 A/m, 0.75 T at 150 A/m and 1.125 T at 450 A/m. Find the current for a flux of $2.25 \\times 10^{-4}$ Wb in the right leg.`,
        guide: [
          [
            1,
            "Right leg: $B_2 = \\dfrac{2.25}{6} = 0.375$ T, so $H_2 = 50$ A/m and $H_2l_2 = 12$ A",
          ],
          [
            1,
            "Parallel: $H_1l_1 = H_2l_2$, so $H_1 = \\dfrac{12}{0.08} = 150$ A/m",
          ],
          [
            1,
            "The curve gives $B_1 = 0.75$ T, so $\\Phi_1 = 0.75 \\times 6 \\times 10^{-4} = 4.5 \\times 10^{-4}$ Wb",
          ],
          [
            1,
            "$\\Phi_T = 6.75 \\times 10^{-4}$ Wb, so $B_T = 1.125$ T and $H_T = 450$ A/m",
          ],
          [
            1,
            `$NI = 450 \\times ${lt} + 12 = ${total}$ A, so $I = \\dfrac{${total}}{${count}} = ${tidy(total / count)}$ A`,
          ],
        ],
        figure: {
          label: "The core with three legs. The coil is on the left one.",
          draw: limbs(),
        },
      };
    },
  ],
  past: {
    test: ["614e9306-ad87-4c0e-b61f-01b15fa95341"],
    final: [
      "614e9306-ad87-4c0e-b61f-01b15fa95341",
      "9a7565d8-8fb3-4cd2-aaeb-fa3e6a3fd3b1",
      "adf62bdd-121f-4346-a572-8d345aa3d6dd",
    ],
  },
};
export default lesson;
