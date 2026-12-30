import {
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, electron, hole, tidy } from "./parts-diodes";
import { bjt, current } from "./parts-transistors";

/** Where the layers of the crystal begin and end. */
const [left, first, second, right] = [90, 250, 300, 590];
const block = (from: number, to: number, y: number, high: number, look: Look) =>
  path(`M${from} ${y}H${to}v${high}H${from}z`, look);

/** The three layers with their free carriers, but without any wires. */
const layers: Draw = [
  block(left, first, 100, 190, { part: "emitter" }),
  block(first, second, 100, 190, { part: "base", tone: "action" }),
  block(second, right, 100, 190, { part: "collector" }),
  text(170, 66, "emitter", { part: "emitter" }),
  text(275, 26, "base", { part: "base", tone: "action" }),
  line(275, 46, 275, 92, { part: "base", tone: "action" }),
  text(445, 66, "collector", { part: "collector" }),
  text(170, 126, "n", { part: "emitter" }),
  text(275, 126, "p", { part: "base", tone: "action" }),
  text(445, 126, "n", { part: "collector" }),
  [0, 1, 2, 3, 4, 5].flatMap((i) =>
    [0, 1, 2, 3].map((row) =>
      electron(108 + i * 25, 164 + row * 34, { part: "emitter" }),
    ),
  ),
  [170, 220, 268].map((y, i) =>
    hole(275 + (i % 2 ? 8 : -8), y, { part: "base", tone: "action" }),
  ),
  [0, 1, 2, 3, 4].flatMap((i) =>
    [0, 1, 2].map((row) =>
      electron(330 + i * 57, 170 + row * 44, { part: "collector" }),
    ),
  ),
  text(170, 322, "heavily", { part: "emitter" }),
  text(275, 362, "lightly", { part: "base", tone: "action" }),
  text(445, 322, "moderately", { part: "collector" }),
  text(340, 404, "doped", { small: true }),
];

/** An npn transistor on two batteries, with the electrons that cross it. */
const flow: Draw = [
  block(left, first, 50, 140, { part: "emitter" }),
  block(first, second, 50, 140, { part: "base" }),
  block(second, right, 50, 140, { part: "collector" }),
  path(`M${first + 8} 50v140`, { part: "be", dashed: true }),
  path(`M${second - 12} 50v140M${second + 40} 50v140`, {
    part: "cb",
    dashed: true,
  }),
  text(170, 20, "n", { part: "emitter" }),
  text(275, 20, "p", { part: "base" }),
  text(445, 20, "n", { part: "collector" }),
  path(`M${left} 120H34V330H275`, { part: "be" }),
  path(`M${right} 120H646V330H275`, { part: "cb" }),
  line(275, 190, 275, 330, { part: "lost" }),
  dot(275, 330),
  battery(34, 330, 241, "V_{EE}", { part: "be", back: true, other: true }),
  battery(275, 330, 371, "V_{CC}", { part: "cb", back: true, other: true }),
  path("M104 90H574", { part: "electrons", only: true, moves: true }),
  path("M104 150H275V320", { part: "lost", only: true, moves: true }),
  current([44, 120], [80, 120], [62, 152], "I_E", { part: "sum", only: true }),
  current([602, 120], [640, 120], [620, 152], "I_C", {
    part: "sum",
    only: true,
  }),
  current([275, 222], [275, 260], [296, 236], "I_B", {
    part: "sum",
    only: true,
    at: "start",
  }),
];

/** Layers and symbol of one kind. */
const kind = (x: number, name: string, pnp: boolean): Draw => {
  const [part, small] = [name, { part: name, small: true }];
  return [
    ["E", "B", "C"].map((_, i) => {
      const at = x + [0, 90, 130][i];
      return [
        block(at, at + [90, 40, 130][i], 30, 70, { part }),
        text(at + [45, 20, 65][i], 65, name[i], { part }),
      ];
    }),
    text(x + 45, 6, "E", small),
    text(x + 110, 6, "B", small),
    text(x + 195, 6, "C", small),
    bjt(x + 110, 240, { pnp, part }),
    line(x + 40, 240, x + 72, 240, { part }),
    line(x + 146, 160, x + 146, 186, { part }),
    line(x + 146, 294, x + 146, 325, { part }),
    text(x + 24, 240, "B", { part }),
    text(x + 146, 142, "C", { part }),
    text(x + 146, 346, "E", { part }),
    text(x + 110, 394, name, { part, tone: "action" }),
    // The current of the emitter goes with the arrow.
    pnp
      ? current([x + 146, 300], [x + 146, 330], [x + 164, 312], "I_E", {
          part,
          at: "start",
        })
      : current([x + 146, 318], [x + 146, 290], [x + 164, 312], "I_E", {
          part,
          at: "start",
        }),
  ];
};

const lesson: Lesson = {
  id: "bjt-currents",
  course: "EEE 2187",
  title: "Currents inside a transistor",
  topics: ["Current components"],
  asked:
    "In every final from 2019 to 2023, for 3 or 4 marks: the layers and the symbols, the doping, or the link between α, β and γ. A class test gave 3 to 6 marks.",
  recap: "write",
  stages: {
    layers: {
      label:
        "The three layers of an npn transistor. The emitter is heavily doped n silicon with many free electrons. The base is a very thin p layer with few holes, lightly doped. The collector is the widest layer, n silicon that is moderately doped.",
      draw: layers,
    },
    flow: {
      label:
        "An npn transistor on two batteries. The minus side of VEE is at the emitter, so that junction is forward biased and its depletion region is thin. The plus side of VCC is at the collector, so that junction is reverse biased and its depletion region is wide. Electrons run from the emitter through the base to the collector. A few leave through the base.",
      draw: flow,
    },
    symbols: {
      label:
        "The layers and the symbols of both kinds. In the npn symbol the arrow on the emitter points out, away from the base. In the pnp symbol it points in, to the base.",
      draw: [kind(50, "npn", false), kind(380, "pnp", true)],
    },
    ratios: {
      head: ["Name", "Ratio", "Size"],
      rows: [
        ["$\\alpha$ (common base)", "$I_C/I_E$", "0.9 to 0.998"],
        ["$\\beta$ (common emitter)", "$I_C/I_B$", "50 to 400"],
        ["$\\gamma$ (common collector)", "$I_E/I_B$", "$\\beta + 1$"],
      ],
    },
    write: {
      steps: [
        "Layers and symbols, with E, B and C",
        "Doping: heavy, light, moderate, and why",
        "Biased: BE forward, BC reverse. Nearly all electrons cross the thin base",
        "$I_E = I_C + I_B$",
        "$\\alpha$, $\\beta$, $\\gamma$, then $\\beta = \\dfrac{\\alpha}{1-\\alpha}$",
      ],
    },
  },
  scenes: [
    {
      id: "layers",
      title: "Three layers",
      lines: [
        {
          say: "A transistor is one piece of silicon with three layers. In an n p n, a thin p layer lies between two n layers.",
          cue: "layers",
        },
        {
          say: "The emitter sends out the carriers. So it is doped heavily, and has very many free electrons.",
          cue: "layers:emitter",
        },
        {
          say: "The base is very thin, and only lightly doped. It has few holes, so hardly any electron gets lost on its way through.",
          cue: "layers:base",
        },
        {
          say: "The collector catches the carriers. It is doped moderately, so its junction can stand a high voltage.",
          cue: "layers:collector",
        },
        {
          say: "It is also the widest layer. Nearly the whole current meets a high voltage there, so it has to get rid of the most heat.",
          cue: "layers:collector",
        },
      ],
    },
    {
      id: "flow",
      title: "How it works",
      lines: [
        {
          say: "Now connect two batteries. The junction at the emitter is forward biased, and the one at the collector is reverse biased.",
          cue: "flow:be,cb",
        },
        {
          say: "The forward voltage pushes electrons from the emitter into the base.",
          cue: "flow:emitter,base,electrons",
        },
        {
          say: "Most of them cross the thin base before they meet a hole. Then the field at the reverse junction pulls them into the collector.",
          cue: "flow:cb,collector,electrons",
        },
        {
          say: "Only one or two of a hundred meet a hole in the base. They make the small base current.",
          cue: "flow:base,lost",
        },
        {
          say: "So the emitter current splits in two. Currents run against the electrons, so in the drawing the emitter current points out.",
          cue: "flow:sum",
          formula: "I_E = I_C + I_B",
        },
        {
          say: "The reverse junction also leaks a little. That part grows with the temperature. In silicon it is so small that we leave it out.",
          cue: "flow:cb,collector",
          formula: "I_C = \\alpha I_E + I_{CBO}",
        },
      ],
      stop: {
        question: "Why is the base made thin and lightly doped?",
        choices: [
          "So that it stands a high voltage",
          "So that most electrons cross it without meeting a hole",
          "So that the base current gets bigger",
          "So that it can get rid of its heat",
        ],
        answer: 1,
        because:
          "Few holes and a short way: hardly any electron is lost. The base current stays small, and $I_C$ is almost $I_E$.",
      },
    },
    {
      id: "symbols",
      title: "Symbols and the name",
      lines: [
        {
          say: "In the symbol, the arrow is always on the emitter. It shows which way the current runs.",
          cue: "symbols",
          formula: "",
        },
        {
          say: "In an n p n it points out. Remember it like this: not pointing in.",
          cue: "symbols:npn",
        },
        {
          say: "In a p n p it points in. There holes do the work, and both batteries are turned around.",
          cue: "symbols:pnp",
        },
        {
          say: "The name is short for transfer resistor. The current goes from a side with a low resistance to one with a high resistance. That is how it can amplify.",
          cue: "flow:be,cb,electrons",
        },
      ],
    },
    {
      id: "ratios",
      title: "Alpha, beta and gamma",
      lines: [
        {
          say: "Three ratios compare the currents. Alpha is the share of the emitter current that gets to the collector. It is a little below one.",
          cue: "ratios:1",
          formula: "\\alpha = \\dfrac{I_C}{I_E}",
        },
        {
          say: "Beta is the collector current over the base current. A small base current controls one that is a hundred times bigger.",
          cue: "ratios:2",
          formula: "\\beta = \\dfrac{I_C}{I_B}",
        },
        {
          say: "Gamma is the emitter current over the base current. That is beta plus one.",
          cue: "ratios:3",
          formula: "\\gamma = \\dfrac{I_E}{I_B} = \\beta + 1",
        },
        {
          say: "To link them, divide the sum of the currents by the collector current.",
          cue: "ratios:3",
          formula:
            "\\dfrac{I_E}{I_C} = 1 + \\dfrac{I_B}{I_C} \\;\\Rightarrow\\; \\dfrac{1}{\\alpha} = 1 + \\dfrac{1}{\\beta}",
        },
        {
          say: "Solve it for beta. When alpha is zero point nine eight, beta is forty nine.",
          cue: "ratios:3",
          formula:
            "\\beta = \\dfrac{\\alpha}{1 - \\alpha} = \\dfrac{0.98}{0.02} = 49",
        },
      ],
      stop: {
        question: "$I_B$ = 25 µA and $\\beta$ = 120. How big is $I_E$?",
        say: "The base current is twenty five microamperes, and beta is a hundred and twenty. How big is the emitter current?",
        choices: ["3 mA", "2.975 mA", "3.025 mA", "0.21 µA"],
        answer: 2,
        because:
          "$I_C = 120 \\times 25$ µA = 3 mA. The emitter also carries the base current: $3 + 0.025 = 3.025$ mA.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the three layers and both symbols, and name every lead.",
          cue: "write:1",
          formula: "",
        },
        {
          say: "Give the doping of each layer, with its reason.",
          cue: "write:2",
        },
        {
          say: "Say how both junctions are biased, and follow the electrons.",
          cue: "write:3",
        },
        { say: "Then the sum of the currents.", cue: "write:4" },
        {
          say: "Define alpha, beta and gamma as ratios, and derive the link from that sum.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const micro = rand.of([20, 30, 40, 50]);
    const beta = rand.of([80, 100, 150, 200]);
    const alpha = rand.of([0.96, 0.98, 0.99, 0.995]);
    const total = rand.of([4, 5, 8, 10]);
    const lost = rand.of([40, 50, 80]);
    const share = 1 - lost / 1000 / total;
    return [
      number(
        `A transistor has $\\beta$ = ${beta} and a base current of ${micro} µA. How big is the emitter current, in mA?`,
        (micro * (beta + 1)) / 1000,
        "mA",
        `$I_E = (\\beta + 1)I_B = ${beta + 1} \\times ${micro}$ µA = ${tidy((micro * (beta + 1)) / 1000, 3)} mA.`,
        0.4,
      ),
      number(
        `$\\alpha$ of a transistor is ${alpha}. How big is $\\beta$?`,
        alpha / (1 - alpha),
        "",
        `$\\beta = \\dfrac{\\alpha}{1 - \\alpha} = \\dfrac{${alpha}}{${tidy(1 - alpha, 3)}} = ${tidy(alpha / (1 - alpha), 1)}$. A small change of $\\alpha$ changes $\\beta$ a lot.`,
      ),
      sort(
        rand,
        "Emitter, base or collector?",
        {
          Emitter: ["Doped most heavily", "Sends out the carriers"],
          Base: ["The thinnest layer", "Its current is the smallest"],
          Collector: ["The widest layer", "Its junction is reverse biased"],
        },
        "Heavy doping gives many carriers. A thin base with little doping lets them pass. A wide collector gets rid of the heat.",
      ),
      number(
        `In a transistor $I_E$ = ${total} mA and $I_B$ = ${lost} µA. How big is $\\alpha$? Give four digits after the point.`,
        share,
        "",
        `$I_C = ${total} - ${lost / 1000} = ${tidy(total - lost / 1000, 3)}$ mA, so $\\alpha = \\dfrac{I_C}{I_E} = ${tidy(share, 4)}$.`,
        0.06,
      ),
      choice(
        rand,
        "In a symbol, the arrow points from the emitter lead to the base. What is it?",
        [
          "A pnp, and its emitter current runs in",
          "An npn, and its emitter current runs in",
          "A pnp, and its emitter current runs out",
          "An npn, and its emitter current runs out",
        ],
        "The arrow shows the current of the emitter. Not pointing in means npn, and this one points in.",
      ),
      order(
        rand,
        "Follow an electron through an npn transistor that amplifies.",
        [
          "The forward voltage pushes it out of the emitter",
          "It wanders through the thin base",
          "The field at the reverse junction catches it",
          "It leaves through the collector lead",
        ],
        "Nearly every electron takes this way. The few that meet a hole in the base make $I_B$.",
      ),
      choice(
        rand,
        "The base of a new transistor is made three times as thick, by mistake. What happens?",
        [
          "More electrons are lost in it, so $\\beta$ falls",
          "Fewer electrons are lost in it, so $\\beta$ rises",
          "$\\alpha$ gets bigger than 1",
          "Nothing, only the doping matters",
        ],
        "On a longer way more electrons meet a hole. $I_B$ grows and $I_C$ falls, so $\\beta = I_C/I_B$ gets smaller.",
      ),
    ];
  },
  written: [
    (rand) => {
      const collector = rand.of([2.4, 3.6, 4.8]);
      const micro = rand.of([20, 24, 30]);
      const beta = (collector * 1000) / micro;
      const emitter = collector + micro / 1000;
      return {
        ask: `What do $\\alpha$, $\\beta$ and $\\gamma$ of a transistor mean? Show how $\\beta$ follows from $\\alpha$, and find all three for $I_C$ = ${collector} mA and $I_B$ = ${micro} µA.`,
        guide: [
          [
            1,
            "$\\alpha = I_C/I_E$, $\\beta = I_C/I_B$ and $\\gamma = I_E/I_B$, with the names of the currents",
          ],
          [
            2,
            "$I_E = I_C + I_B$, divided by $I_C$: $\\dfrac{1}{\\alpha} = 1 + \\dfrac{1}{\\beta}$, so $\\beta = \\dfrac{\\alpha}{1-\\alpha}$ and $\\gamma = \\beta + 1$",
          ],
          [
            1,
            `$\\beta = ${tidy(beta, 1)}$, $\\gamma = ${tidy(beta + 1, 1)}$ and $\\alpha = ${collector}/${tidy(emitter, 3)} = ${tidy(collector / emitter, 4)}$`,
          ],
        ],
      };
    },
    () => ({
      ask: "Draw the layers of an npn transistor, biased for amplifying. Explain the doping and the width of each layer, and how the electrons move.",
      guide: [
        [
          1,
          "Three layers with E, B and C. The base-emitter junction is forward and the base-collector junction reverse biased",
        ],
        [1, "Emitter: heavily doped, because it has to send out the carriers"],
        [
          1,
          "Base: thin and lightly doped, so that few electrons meet a hole there",
        ],
        [
          1,
          "Collector: moderately doped for a high voltage, and wide to get rid of the heat",
        ],
        [
          1,
          "Electrons cross the base, and the reverse junction pulls them in. $I_E = I_C + I_B$",
        ],
      ],
    }),
  ],
  past: {
    test: [
      "447d4351-8aec-4986-a497-4ae9d1962370",
      "bd09d6bf-6f98-45b8-afda-e8ee717f2276",
      "07f68ed6-8cc5-4208-a6de-5a8f6ed8f29c",
    ],
    final: [
      "0120ce37-088b-4c66-a5e6-7b0c94218af4",
      "053d09a6-01b5-4767-a21e-bd424bdd4719",
      "0d6bfffa-f448-413b-a485-a582dc7c2c6d",
      "9a7eb830-0a7c-4b95-83d1-c45528841bf8",
      "076753f9-e233-4238-af25-1204daa3abe8",
    ],
  },
};
export default lesson;
