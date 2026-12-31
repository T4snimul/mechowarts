import { arrow, dot, path, resistor, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, sign, tidy } from "./parts-eee-a";

/** A source with two resistors in series. */
const series = [
  path("M100 130V90H170M290 90H390M510 90H580V300H100V230", {
    part: "circuit",
  }),
  battery(100, 130, 100, "V_s", { down: true, other: true, part: "source" }),
  resistor(170, 90, 120, "R_1", { part: "r1" }),
  resistor(390, 90, 120, "R_2", { part: "r2" }),
  sign(186, 56, true, { part: "r1" }),
  sign(274, 56, false, { part: "r1" }),
  sign(406, 56, true, { part: "r2" }),
  sign(494, 56, false, { part: "r2" }),
  arrow(310, 90, 365, 90, { part: "flow", tone: "action" }),
  text(340, 56, "i", { part: "flow", tone: "action" }),
  path("M110 90H580V300H110", { part: "dots", only: true, moves: true }),
];

/** A source with two resistors side by side. */
const parallel = [
  path("M100 130V90H540M540 300H100V230", { part: "circuit" }),
  battery(100, 130, 100, "V_s", { down: true, other: true, part: "source" }),
  resistor(330, 90, 210, "R_1", { down: true, part: "r1", other: true }),
  resistor(540, 90, 210, "R_2", { down: true, part: "r2", other: true }),
  dot(330, 90, { part: "node", tone: "action" }),
  dot(330, 300, { part: "node", tone: "action" }),
  arrow(180, 90, 240, 90, { part: "flow", tone: "action" }),
  text(210, 56, "i", { part: "flow", tone: "action" }),
  arrow(330, 105, 330, 148, { part: "flow", tone: "action" }),
  text(352, 126, "i_1", { part: "flow", tone: "action", at: "start" }),
  arrow(540, 105, 540, 148, { part: "flow", tone: "action" }),
  text(562, 126, "i_2", { part: "flow", tone: "action", at: "start" }),
];

/** Twelve ohms in series with six and twelve in parallel. */
const mixed = [
  path("M110 130V90H150M270 90H580M580 300H110V230", { part: "circuit" }),
  battery(110, 130, 100, "12 V", { down: true, other: true, part: "source" }),
  resistor(150, 90, 120, "12 Ω", { part: "series" }),
  resistor(430, 90, 210, "6 Ω", { down: true, part: "p1", other: true }),
  resistor(580, 90, 210, "12 Ω", {
    down: true,
    part: "p2",
    other: true,
  }),
  dot(430, 90, { part: "split", tone: "action" }),
  dot(430, 300, { part: "split", tone: "action" }),
  text(505, 340, "6 Ω ∥ 12 Ω", { part: "p1 p2" }),
  arrow(310, 90, 370, 90, { part: "series", tone: "action" }),
  text(340, 56, "i", { part: "series", tone: "action" }),
];

const lesson: Lesson = {
  id: "series-parallel",
  course: "EEE 1287",
  title: "Series, parallel and the two dividers",
  topics: ["Kirchhoff’s laws"],
  asked:
    "In seven of nine finals, for 2 to 5 marks: reduce a network to one resistance, find a current, or prove the voltage divider or the parallel formula. Class tests give 5 to 10 marks.",
  recap: "write",
  stages: {
    series: {
      label:
        "A source Vs feeding R1 and R2 in one loop. The same current i runs through both, and each has a voltage drop marked by plus and minus.",
      draw: series,
    },
    parallel: {
      label:
        "A source Vs feeding R1 and R2 side by side between the same two nodes. The line current i splits into i1 down through R1 and i2 down through R2.",
      draw: parallel,
    },
    mixed: {
      label:
        "A twelve volt source in series with a twelve ohm resistor, then a split into six ohms and twelve ohms in parallel, which join again at the bottom wire.",
      draw: mixed,
    },
    write: {
      steps: [
        "Mark series parts: same current, resistances add",
        "Mark parallel parts: same voltage, conductances add",
        "Replace each group by one resistance, step by step",
        "Find the total current from the source",
        "Go back through the dividers for each part",
      ],
    },
  },
  scenes: [
    {
      id: "series",
      title: "In a row",
      lines: [
        {
          say: "Parts in series sit one after the other on the same path. The same current runs through all of them, so the source voltage is shared out between them.",
          cue: "series:circuit,flow",
        },
        {
          say: "By KVL the drops add up to the supply. And by Ohm's law each drop is the current times its resistance, so the resistances add.",
          cue: "series:r1,r2",
          formula: "R_{eq} = R_1 + R_2",
        },
        {
          say: "Divide the two equations, and the current cancels. The voltage across a resistor is the supply times its share of the total resistance. This is the voltage divider.",
          cue: "series:r1,r2,source",
          formula: "V_2 = V_s\\,\\dfrac{R_2}{R_1 + R_2}",
        },
        {
          say: "So a bigger resistance takes a bigger share. Adding a resistance in series always makes the total bigger, and the current smaller.",
          cue: "series:r2",
        },
      ],
      stop: {
        question:
          "A 12 V source feeds 6 Ω and 3 Ω in series. What is the voltage across the 6 Ω resistor?",
        say: "A twelve volt source feeds six ohms and three ohms in series. What is the voltage across the six ohm resistor?",
        choices: ["4 V", "8 V", "6 V", "12 V"],
        answer: 1,
        because:
          "$V = 12 \\times \\dfrac{6}{6 + 3} = 8$ V. The bigger resistance takes the bigger share.",
      },
    },
    {
      id: "parallel",
      title: "Side by side",
      lines: [
        {
          say: "Parts in parallel sit between the same two nodes. They share the same voltage, and the line current splits between them.",
          cue: "parallel:circuit,node,flow",
        },
        {
          say: "Each branch takes the voltage over its own resistance. KCL then says the branch currents add to the line current.",
          cue: "parallel:r1,r2,node",
          formula: "\\dfrac{1}{R_{eq}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}",
        },
        {
          say: "For two resistors, combine the fractions to get product over sum. The answer is always less than the smaller one of the two.",
          cue: "parallel:r1,r2",
          formula: "R_{eq} = \\dfrac{R_1R_2}{R_1 + R_2}",
        },
        {
          say: "A short across a parallel branch is a path of zero resistance. It takes all the current, and the other branches get none.",
          cue: "parallel:circuit",
        },
      ],
      stop: {
        question:
          "What is the equivalent resistance of 6 Ω and 3 Ω in parallel?",
        say: "What is the equivalent resistance of six ohms and three ohms in parallel?",
        choices: ["9 Ω", "2 Ω", "4.5 Ω", "3 Ω"],
        answer: 1,
        because:
          "$R_{eq} = \\dfrac{6 \\times 3}{6 + 3} = 2$ Ω. It is smaller than three ohms.",
      },
    },
    {
      id: "divider",
      title: "The current divider",
      lines: [
        {
          say: "In parallel the branch currents also divide, but the smaller resistance takes the bigger current.",
          cue: "parallel:flow",
          formula: "i_1 = i\\,\\dfrac{R_2}{R_1 + R_2}",
        },
        {
          say: "The top of that fraction is the other resistance. A check helps: a branch of zero resistance takes all the current.",
          cue: "parallel:r1",
        },
        {
          say: "Only two resistors share this simple form. With three or more, find the parallel resistance first, then the voltage, then each branch.",
          cue: "parallel:r2",
        },
      ],
    },
    {
      id: "mixed",
      title: "Mixed networks",
      lines: [
        {
          say: "Most networks mix the two. Start from the far end, away from the source, and work back.",
          cue: "mixed:circuit",
        },
        {
          say: "Here six and twelve ohms are in parallel. Product over sum gives four ohms.",
          cue: "mixed:p1,p2,split",
          formula: "6 \\parallel 12 = \\dfrac{72}{18} = 4\\text{ Ω}",
        },
        {
          say: "That four ohms is in series with the twelve on top, so the source sees sixteen ohms.",
          cue: "mixed:series",
          formula: "R_{eq} = 12 + 4 = 16\\text{ Ω}",
        },
        {
          say: "With twelve volts the source current is three quarters of an ampere. That current runs through the twelve ohm part, and then splits.",
          cue: "mixed:series,p1,p2",
          formula: "i = \\dfrac{12}{16} = 0.75\\text{ A}",
        },
      ],
      stop: {
        question:
          "In that network the source current is 0.75 A. How much of it goes through the 6 Ω branch?",
        say: "In that network the source current is zero point seven five amperes. How much goes through the six ohm branch?",
        choices: ["0.75 A", "0.5 A", "0.25 A", "0.375 A"],
        answer: 1,
        because:
          "The parallel part has 4 Ω, so its voltage is $0.75 \\times 4 = 3$ V. Then $3/6 = 0.5$ A. The smaller resistance takes more.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "First mark the series groups and the parallel groups on the drawing.",
          cue: "write:1",
        },
        {
          say: "Replace each group by one resistance, starting furthest from the source.",
          cue: "write:3",
        },
        {
          say: "Find the total current, then go back for the branch currents and drops.",
          cue: "write:4",
        },
        {
          say: "Use the divider formulas only for two parts. Otherwise work through the voltage.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const r1 = rand.of([2, 3, 5]);
    const r2 = rand.of([4, 6, 8, 12]);
    const v = rand.of([12, 18, 24]);
    const req = (r1 * r2) / (r1 + r2);
    const share = (v * r2) / (r1 + r2);
    const ra = rand.of([2, 4, 6]);
    const rb = rand.of([3, 6, 9]);
    const rc = rand.of([4, 8, 12]);
    const total = ra + (rb * rc) / (rb + rc);
    const i = v / total;
    return [
      number(
        `A supply of ${v} V feeds ${r1} Ω and ${r2} Ω in series. What is the voltage across the ${r2} Ω resistor, in V?`,
        share,
        "V",
        `$V_2 = ${v} \\times \\dfrac{${r2}}{${r1} + ${r2}} = ${tidy(share)}$ V.`,
      ),
      number(
        `${r1} Ω and ${r2} Ω are connected in parallel. What is their equivalent resistance, in Ω?`,
        req,
        "Ω",
        `$R = \\dfrac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${tidy(req)}$ Ω.`,
      ),
      number(
        `A source of ${v} V is in series with ${ra} Ω, then the path splits into ${rb} Ω and ${rc} Ω in parallel. What current does the source give, in A?`,
        i,
        "A",
        `The parallel pair is $\\dfrac{${rb} \\times ${rc}}{${rb} + ${rc}} = ${tidy((rb * rc) / (rb + rc))}$ Ω. Total is $${tidy(total)}$ Ω, so $i = ${v}/${tidy(total)} = ${tidy(i)}$ A.`,
      ),
      choice(
        rand,
        `Two resistors, ${r1} Ω and ${r2} Ω, are in parallel on a supply of ${v} V. The ${r1} Ω one is shorted by a wire. What happens to the supply current?`,
        [
          "It rises, because the parallel resistance falls to zero",
          "It falls, because one path is lost",
          "It stays the same, because the voltage is fixed",
          "It becomes zero, because the short takes everything",
        ],
        "A short is a zero ohm branch across the supply. It takes all the current and the other branch gets none. In practice the supply or the wire is damaged.",
      ),
      choice(
        rand,
        "A student says: adding a resistor in series gives the current more paths, so the current rises. What is wrong?",
        [
          "There is still one path, now with more resistance, so the current falls",
          "Nothing is wrong, the current does rise",
          "The voltage rises to keep the current the same",
          "The current stays the same, because the source fixes it",
        ],
        "In series there is only one path. More resistance means $i = V/(R_1 + R_2)$ is smaller. More paths would be a parallel circuit: there the total resistance falls, and the current of the source rises.",
      ),
      order(
        rand,
        "How do you reduce a mixed resistor network?",
        [
          "Mark the series and parallel groups",
          "Replace the furthest group by one resistor",
          "Repeat until one resistance is left",
          "Find the total current and go back for the parts",
        ],
        "Working from the far end keeps each step to a simple series or parallel pair.",
      ),
    ];
  },
  written: [
    (rand) => {
      const v = rand.of([12, 18, 24]);
      const ra = rand.of([2, 4, 6]);
      const rb = rand.of([6, 12]);
      const rc = rand.of([3, 4]);
      const pair = (rb * rc) / (rb + rc);
      const total = ra + pair;
      const i = v / total;
      const vp = i * pair;
      const ib = vp / rb;
      const ic = vp / rc;
      return {
        ask: `A source of ${v} V feeds a resistor of ${ra} Ω in series with a parallel pair of ${rb} Ω and ${rc} Ω. Draw the circuit. Find the equivalent resistance, the source current, the voltage across the parallel pair and the current in each branch.`,
        guide: [
          [
            1,
            "The circuit drawn with the series part and the parallel pair marked",
          ],
          [
            1,
            `The pair: $\\dfrac{${rb} \\times ${rc}}{${rb} + ${rc}} = ${tidy(pair)}$ Ω`,
          ],
          [
            1,
            `Total: $${tidy(total)}$ Ω, so $i = ${v}/${tidy(total)} = ${tidy(i)}$ A`,
          ],
          [
            1,
            `Voltage of the pair: $${tidy(i)} \\times ${tidy(pair)} = ${tidy(vp)}$ V`,
          ],
          [
            1,
            `Branch currents: $${tidy(ib)}$ A in ${rb} Ω and $${tidy(ic)}$ A in ${rc} Ω, which add to ${tidy(i)} A`,
          ],
        ],
      };
    },
    () => ({
      ask: "Show that in a series circuit the source voltage divides between two resistors in direct proportion to their resistances. Then prove that two parallel resistors have an equivalent resistance equal to their product divided by their sum.",
      guide: [
        [1, "Series: the same current $i$ flows through both"],
        [1, "$V_1 = iR_1$, $V_2 = iR_2$, and $V_s = i(R_1 + R_2)$"],
        [
          1,
          "Dividing gives $V_1/V_2 = R_1/R_2$ and $V_1 = V_sR_1/(R_1 + R_2)$",
        ],
        [
          1,
          "Parallel: both have the same voltage $V$, so $I_1 = V/R_1$ and $I_2 = V/R_2$",
        ],
        [1, "KCL: $I = V(1/R_1 + 1/R_2)$, so $R_{eq} = R_1R_2/(R_1 + R_2)$"],
      ],
    }),
  ],
  past: {
    test: [
      "ce602da4-c54d-4dce-888a-7db6b1b63074",
      "3324aaef-3572-4069-937d-ff7bfbf8d189",
      "c96b4a70-4b26-420b-9d2a-2abc31369ba7",
    ],
    final: [
      "1c00939a-b6bd-445a-9aff-06af0afd1747",
      "ece47d9c-a4c1-488e-b8fc-4c379b9dcf3d",
      "2578aa2f-fd48-4ca5-bf8a-0bc75f7acc9a",
      "3341d1ab-2869-4ce3-a761-81e7f170e755",
      "3d109812-f86f-465a-9323-073bb776508a",
    ],
  },
};
export default lesson;
