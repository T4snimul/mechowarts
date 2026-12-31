import { dot, text } from "@/lib/lessons/draw";
import { choice, number, order } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { slanted, tidy } from "./parts-eee-a";

type Names = [string, string, string];

/** The three terminals, in the same places for both networks. */
const corners = (x: number) => [
  [x, 80],
  [x - 95, 270],
  [x + 95, 270],
];
const letters = (x: number, part: string) =>
  corners(x).map(([a, b], i) => [
    dot(a, b, { part }),
    text(a + [0, -18, 18][i], b + [-32, 14, 14][i], "ABC"[i], {
      part,
      at: (["middle", "end", "start"] as const)[i],
    }),
  ]);

/** A delta: a resistor on each side of the triangle, with its name. */
const delta = (x: number, names: Names, part: string) => {
  const [[ax, ay], [bx, by], [cx, cy]] = corners(x);
  return [
    slanted(ax, ay, bx, by, { part }),
    slanted(bx, by, cx, cy, { part }),
    slanted(cx, cy, ax, ay, { part }),
    letters(x, part),
    text(x - 76, 165, names[0], { part, at: "end" }),
    text(x, 310, names[1], { part }),
    text(x + 76, 165, names[2], { part, at: "start" }),
  ];
};

/** A star: a resistor from each terminal to the middle, with its name. */
const star = (x: number, names: Names, part: string) => {
  const [a, b, c] = corners(x);
  const middle = 200;
  return [
    [a, b, c].map(([px, py]) => slanted(x, middle, px, py, { part })),
    letters(x, part),
    dot(x, middle, { part, tone: "action" }),
    text(x - 26, 140, names[0], { part, at: "end" }),
    text(x - 72, 206, names[1], { part, at: "end" }),
    text(x + 72, 206, names[2], { part, at: "start" }),
    text(x + 20, 180, "n", { part, tone: "action", at: "start" }),
  ];
};

const shapes = [
  delta(160, ["R_{ab}", "R_{bc}", "R_{ca}"], "delta"),
  star(505, ["R_a", "R_b", "R_c"], "star"),
];

const worked = [
  delta(160, ["20 Ω", "30 Ω", "50 Ω"], "delta"),
  star(505, ["10 Ω", "6 Ω", "15 Ω"], "star"),
];

const balanced = [
  delta(160, ["R", "R", "R"], "delta"),
  star(505, ["R/3", "R/3", "R/3"], "star"),
];

const lesson: Lesson = {
  id: "delta-star",
  course: "EEE 1287",
  title: "Delta and star conversion",
  topics: ["Delta-star and star-delta conversion"],
  asked:
    "In six of nine finals, for 3 or 4 marks: convert one network, prove a formula, or use the conversion to reduce a circuit. A class test in 2025 gave 10 marks for an equivalent resistance.",
  recap: "write",
  stages: {
    shapes: {
      label:
        "Left, a delta network: three resistors Rab, Rbc and Rca join terminals A, B and C in a triangle. Right, a star network: three resistors Ra, Rb and Rc join the same three terminals to one middle node n.",
      draw: shapes,
    },
    worked: {
      label:
        "A delta of twenty, thirty and fifty ohms, and its equivalent star of ten, six and fifteen ohms.",
      draw: worked,
    },
    balanced: {
      label:
        "A balanced delta of three equal resistors R, and its star of three resistors each R over three.",
      draw: balanced,
    },
    write: {
      steps: [
        "Mark the three terminals and the three resistors",
        "Delta to star: first add the three delta resistances",
        "Star resistor = product of its two touching delta resistors over that sum",
        "Star to delta: multiply the star resistors in pairs, add the three products, divide by the opposite star resistor",
        "Redraw with the new values and continue with series and parallel",
      ],
    },
  },
  scenes: [
    {
      id: "shapes",
      title: "Two shapes",
      lines: [
        {
          say: "A delta network has three resistors in a triangle between three terminals. A star network has three resistors that meet at one middle point.",
          cue: "shapes:delta,star",
        },
        {
          say: "Across the same three terminals, the two behave in exactly the same way. So we may swap one for the other whenever it makes the circuit easier.",
          cue: "shapes:delta,star",
        },
        {
          say: "You need this when no two resistors are in series or in parallel, as in a bridge. Change one triangle into a star, and simple groups appear.",
          cue: "shapes:delta",
        },
      ],
      stop: {
        question:
          "Three resistors form a triangle between terminals A, B and C. Why can't you use the series and parallel rules directly?",
        say: "Three resistors form a triangle between terminals A, B and C. Why can you not use the series and parallel rules directly?",
        choices: [
          "No two of them share the same current or the same pair of nodes",
          "The triangle has too many resistors",
          "The resistors are not connected to a source",
          "The total resistance would be negative",
        ],
        answer: 0,
        because:
          "A third wire leaves at every corner, so two sides never carry the same current. And each side has its own pair of nodes, so no two are in parallel.",
      },
    },
    {
      id: "convert",
      title: "Delta to star",
      lines: [
        {
          say: "Name each delta resistor by its two terminals, and each star resistor by the terminal it reaches. Add the three delta resistors to get the denominator.",
          cue: "shapes:delta,star",
          formula: "S = R_{ab} + R_{bc} + R_{ca}",
        },
        {
          say: "The star resistor at A touches delta resistors ab and ca. It is their product over the sum.",
          cue: "shapes:star,delta",
          formula: "R_a = \\dfrac{R_{ab}R_{ca}}{S}",
        },
        {
          say: "Do the same at B and C. Each star resistor is the product of the two delta resistors that touch its terminal, divided by the sum.",
          cue: "shapes:star",
          formula:
            "R_b = \\dfrac{R_{ab}R_{bc}}{S}, \\quad R_c = \\dfrac{R_{bc}R_{ca}}{S}",
        },
        {
          say: "Going the other way, multiply each pair of star resistors, add the three products, and divide by the star resistor opposite the new delta side.",
          cue: "shapes:delta",
          formula: "R_{ab} = \\dfrac{R_aR_b + R_bR_c + R_cR_a}{R_c}",
        },
      ],
      stop: {
        question:
          "A balanced delta has 30 Ω on every side. What is each resistor of the equivalent star?",
        say: "A balanced delta has thirty ohms on every side. What is each resistor of the equivalent star?",
        choices: ["90 Ω", "10 Ω", "15 Ω", "30 Ω"],
        answer: 1,
        because:
          "$R_a = \\dfrac{30 \\times 30}{30 + 30 + 30} = \\dfrac{900}{90} = 10$ Ω. A balanced star is one third of the delta.",
      },
    },
    {
      id: "worked",
      title: "A worked conversion",
      lines: [
        {
          say: "Take a delta of twenty, thirty and fifty ohms. Their sum is one hundred.",
          cue: "worked:delta",
          formula: "S = 20 + 30 + 50 = 100\\text{ Ω}",
        },
        {
          say: "At A, the two touching resistors are twenty and fifty. Their product is one thousand, over one hundred gives ten ohms.",
          cue: "worked:delta,star",
          formula: "R_a = \\dfrac{20 \\times 50}{100} = 10\\text{ Ω}",
        },
        {
          say: "At B it is twenty times thirty over one hundred, six ohms. At C it is thirty times fifty over one hundred, fifteen ohms.",
          cue: "worked:star",
          formula: "R_b = 6\\text{ Ω}, \\quad R_c = 15\\text{ Ω}",
        },
        {
          say: "Check by going back. The pairwise products are sixty, ninety and one hundred fifty, and their sum is three hundred.",
          cue: "worked:star",
          formula: "60 + 90 + 150 = 300",
        },
        {
          say: "Divide by the opposite star resistor and the delta returns: three hundred over fifteen is twenty, over ten is thirty, over six is fifty.",
          cue: "worked:delta",
          formula: "R_{ab} = \\dfrac{300}{15} = 20\\ \\Omega",
        },
      ],
      stop: {
        question:
          "A delta has 6 Ω, 6 Ω and 12 Ω. What is the star resistor at the node where the two 6 Ω sides meet?",
        say: "A delta has six, six and twelve ohms. What is the star resistor at the node where the two six ohm sides meet?",
        choices: ["1.5 Ω", "3 Ω", "2 Ω", "6 Ω"],
        answer: 0,
        because:
          "The sum is 24. The two touching sides are 6 and 6, so $R = (6 \\times 6)/24 = 1.5$ Ω.",
      },
    },
    {
      id: "balanced",
      title: "The balanced shortcut",
      lines: [
        {
          say: "When all three delta resistors are equal, all three star resistors are equal too. Each is one third of the delta value.",
          cue: "balanced:delta,star",
          formula: "R_{star} = \\dfrac{R_{delta}}{3}",
        },
        {
          say: "The other way round, a balanced star becomes a delta of three times each resistor.",
          cue: "balanced:star,delta",
          formula: "R_{delta} = 3R_{star}",
        },
        {
          say: "For anything else, use the full formulas. After the swap, redraw the circuit: the new star often turns a bridge into simple series and parallel parts.",
          cue: "balanced",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Label the three terminals and name every resistor by them.",
          cue: "write:1",
        },
        {
          say: "Write the sum of the delta resistors once, and show the substitution in each formula.",
          cue: "write:3",
        },
        {
          say: "Draw the new network with its values, then continue with series and parallel.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const ab = rand.of([6, 10, 20, 30]);
    const bc = rand.of([6, 12, 30]);
    const ca = rand.of([10, 20, 30]);
    const sum = ab + bc + ca;
    const ra = (ab * ca) / sum;
    const rb = (ab * bc) / sum;
    const x = rand.of([4, 6, 10]);
    const y = rand.of([6, 12, 20]);
    const z = rand.of([10, 15, 30]);
    const top = x * y + y * z + z * x;
    const rxy = top / z;
    const r = rand.of([9, 12, 15, 30]);
    const rstar = r / 3;
    return [
      number(
        `A delta has $R_{ab} = ${ab}$ Ω, $R_{bc} = ${bc}$ Ω and $R_{ca} = ${ca}$ Ω. What is the star resistor at A, in Ω?`,
        ra,
        "Ω",
        `Sum $= ${sum}$ Ω, so $R_a = \\dfrac{${ab} \\times ${ca}}{${sum}} = ${tidy(ra)}$ Ω.`,
      ),
      number(
        `A delta has $R_{ab} = ${ab}$ Ω, $R_{bc} = ${bc}$ Ω and $R_{ca} = ${ca}$ Ω. What is the star resistor at B, in Ω?`,
        rb,
        "Ω",
        `$R_b = \\dfrac{${ab} \\times ${bc}}{${sum}} = ${tidy(rb)}$ Ω.`,
      ),
      number(
        `A star has $R_a = ${x}$ Ω, $R_b = ${y}$ Ω and $R_c = ${z}$ Ω. What is the equivalent delta resistor $R_{ab}$, in Ω?`,
        rxy,
        "Ω",
        `$R_{ab} = \\dfrac{${x} \\times ${y} + ${y} \\times ${z} + ${z} \\times ${x}}{${z}} = \\dfrac{${top}}{${z}} = ${tidy(rxy)}$ Ω.`,
      ),
      number(
        `A balanced delta has ${r} Ω on each side. What is each resistor of the equivalent star, in Ω?`,
        rstar,
        "Ω",
        `A balanced star is one third of the delta: $${r}/3 = ${tidy(rstar)}$ Ω.`,
      ),
      choice(
        rand,
        "You turn a star into a delta. By what do you divide to get $R_{ab}$?",
        [
          "The star resistor at C, opposite side ab",
          "The star resistor at A",
          "The star resistor at B",
          "The sum of the three star resistors",
        ],
        "In $R_{ab} = (R_aR_b + R_bR_c + R_cR_a)/R_c$, the denominator is the star resistor at the terminal not on side ab.",
      ),
      order(
        rand,
        "How do you reduce a network with a delta or star?",
        [
          "Choose the delta or star that is in the way",
          "Mark its three terminals",
          "Compute the new resistor values and redraw",
          "Finish with series and parallel combinations",
        ],
        "The conversion is only a step. Redrawing with the new values usually turns the rest into ordinary series and parallel parts.",
      ),
    ];
  },
  written: [
    (rand) => {
      // All of these give whole numbers.
      const [ab, bc, ca] = rand.of([
        [20, 40, 40],
        [10, 40, 50],
        [30, 60, 90],
        [12, 24, 36],
      ]);
      const sum = ab + bc + ca;
      const ra = (ab * ca) / sum;
      const rb = (ab * bc) / sum;
      const rc = (bc * ca) / sum;
      return {
        ask: `A delta network has $R_{ab} = ${ab}$ Ω, $R_{bc} = ${bc}$ Ω and $R_{ca} = ${ca}$ Ω. Convert it to an equivalent star network. Draw both networks, find each star resistor, and show by converting back that the delta values return.`,
        guide: [
          [
            1,
            "Both networks drawn with terminals A, B, C and the middle point n marked",
          ],
          [1, `Sum of the delta: $S = ${ab} + ${bc} + ${ca} = ${sum}$ Ω`],
          [
            1,
            `$R_a = \\dfrac{${ab} \\times ${ca}}{${sum}} = ${tidy(ra)}$ Ω, $R_b = ${tidy(rb)}$ Ω, $R_c = ${tidy(rc)}$ Ω`,
          ],
          [
            1,
            `Pairwise products of the star: $${tidy(ra * rb)}$, $${tidy(rb * rc)}$ and $${tidy(rc * ra)}$, sum $${tidy(ra * rb + rb * rc + rc * ra)}$`,
          ],
          [
            1,
            `Dividing by the opposite star resistor gives back $${tidy((ra * rb + rb * rc + rc * ra) / rc)}$, $${tidy((ra * rb + rb * rc + rc * ra) / ra)}$ and $${tidy((ra * rb + rb * rc + rc * ra) / rb)}$ Ω`,
          ],
        ],
      };
    },
    () => ({
      ask: "Show that each resistor of a star network is the product of the two adjacent delta resistors divided by the sum of the three delta resistors. Then derive the formula for the way back, from star to delta.",
      guide: [
        [
          1,
          "Between A and B, the delta has $R_{ab}$ in parallel with $R_{bc} + R_{ca}$, and the star has $R_a + R_b$",
        ],
        [
          1,
          "With $S = R_{ab} + R_{bc} + R_{ca}$: $R_a + R_b = \\dfrac{R_{ab}(R_{bc} + R_{ca})}{S}$, and in the same way for B-C and C-A",
        ],
        [
          1,
          "Add the equations of A-B and C-A, and subtract that of B-C: $2R_a = \\dfrac{2R_{ab}R_{ca}}{S}$, so $R_a = \\dfrac{R_{ab}R_{ca}}{S}$. The same steps give $R_b$ and $R_c$",
        ],
        [
          1,
          "Way back: $R_aR_b + R_bR_c + R_cR_a = \\dfrac{R_{ab}R_{bc}R_{ca}}{S}$",
        ],
        [
          1,
          "Divide by $R_c = \\dfrac{R_{bc}R_{ca}}{S}$: $R_{ab} = \\dfrac{R_aR_b + R_bR_c + R_cR_a}{R_c}$",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "8a86ace4-ae7d-4b35-91ef-af3f480e4dee",
      "2d6d4c8b-6a91-474f-bbb1-ab5775c6aca9",
    ],
    final: [
      "58e14713-c463-4116-b45b-ed9624119f7c",
      "30cd0cf0-d9b4-4ca8-b225-102a4a08d295",
      "8c7fd5bf-9f23-4e1b-b2aa-3f76d2ca1b8a",
      "b04fbbc6-fa08-4442-9c8e-56313fc10bb8",
      "eb9a8a8d-5994-4e8d-9b55-159b56d61ace",
    ],
  },
};
export default lesson;
