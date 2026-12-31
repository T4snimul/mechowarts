import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { nuclear, sci, tidy } from "./parts-chem1127-c";

const decay: Graph = {
  at: [100, 50, 510, 300],
  x: [0, 4.4],
  y: [0, 1.08],
  xName: "half-lives",
  yName: "N/N_0",
  xMarks: [1, 2, 3].map((n): [number, string] => [n, String(n)]),
  yMarks: [
    [1, "1"],
    [0.5, "1/2"],
    [0.25, "1/4"],
  ],
};
const inDecay = placeIn(decay);

/** Binding energy for each nucleon in MeV, as measured. */
const bound: [number, number][] = [
  [2, 1.11],
  [4, 7.07],
  [6, 5.33],
  [12, 7.68],
  [16, 7.98],
  [28, 8.45],
  [40, 8.55],
  [56, 8.79],
  [84, 8.72],
  [120, 8.5],
  [141, 8.33],
  [175, 8.07],
  [208, 7.87],
  [235, 7.59],
];
const binding: Graph = {
  at: [90, 50, 520, 300],
  x: [0, 245],
  y: [0, 9.6],
  xName: "A",
  yName: "MeV per nucleon",
  xMarks: [
    [56, "56"],
    [120, "120"],
  ],
  yMarks: [4, 8],
};
const inBinding = placeIn(binding);

const lesson: Lesson = {
  id: "nuclear-chemistry",
  course: "Chem 1127",
  title: "Nuclear chemistry: decay, half-life and binding energy",
  topics: ["Nuclear-chemistry"],
  asked:
    "No paper in the bank asks for it, so this is as deep as 3 to 5 marks: nuclear equations, the law of decay, and why fission and fusion give energy.",
  recap: "write",
  stages: {
    rays: {
      label:
        "A source in a block of lead sends rays up between two charged plates. Alpha bends a little to the minus plate, beta bends strongly to the plus plate, gamma goes straight on.",
      draw: [
        path("M280 400V310H326V360H354V310H400V400z", { part: "source" }),
        dot(340, 350, { part: "source" }),
        text(420, 380, "source in lead", { part: "source", at: "start" }),
        path("M110 90h26v180h-26zM544 90h26v180h-26z", { part: "plates" }),
        text(84, 180, "−", { part: "plates", at: "end" }),
        text(596, 180, "+", { part: "plates", at: "start" }),
        path("M340 340V280Q338 160 276 40M289.8 49.6L276 40L276.7 56.8", {
          part: "alpha",
        }),
        text(250, 14, "α", { part: "alpha" }),
        path("M340 340V50M333 64L340 50L347 64", { part: "gamma" }),
        text(340, 14, "γ", { part: "gamma" }),
        path("M340 340V280Q346 180 520 130M503.6 126.7L520 130L508 141.5", {
          part: "beta",
          tone: "action",
        }),
        text(450, 116, "β", { part: "beta", tone: "action" }),
      ],
    },
    kinds: {
      head: ["", "What it is", "Stopped by"],
      rows: [
        ["$\\alpha$", "nucleus of helium, 2+", "paper"],
        ["$\\beta$", "fast electron, 1−", "a few mm of aluminium"],
        ["$\\gamma$", "light of very high energy", "thick lead, only weakened"],
      ],
    },
    changes: {
      head: ["Decay", "Mass number $A$", "Atomic number $Z$"],
      rows: [
        ["$\\alpha$", "4 less", "2 less"],
        ["$\\beta$", "stays", "1 more"],
        ["$\\gamma$", "stays", "stays"],
      ],
    },
    decay: {
      label:
        "The share of nuclei that is left, against time in half-lives. After one half-life it is a half, after two a quarter, after three an eighth.",
      draw: [
        graph({
          ...decay,
          curves: [{ f: (t) => 0.5 ** t, part: "curve", tone: "action" }],
        }),
        [1, 2, 3].map((t) => {
          const [x, y] = inDecay(t, 0.5 ** t);
          return [
            line(inDecay(0, 0)[0], y, x, y, { part: "steps", dashed: true }),
            line(x, y, x, inDecay(0, 0)[1], { part: "steps", dashed: true }),
            dot(x, y, { part: "steps" }),
          ];
        }),
      ],
    },
    binding: {
      label:
        "Binding energy for each nucleon against mass number. The curve rises steeply for light nuclei, is highest near iron 56 with 8.8 MeV, and falls slowly to 7.6 for uranium. Fusion moves to the right from the left end, fission moves to the left from the right end.",
      draw: [
        graph(binding),
        path("M" + bound.map(([a, e]) => inBinding(a, e).join(" ")).join("L"), {
          part: "curve",
        }),
        dot(...inBinding(4, 7.07), { part: "helium" }),
        text(inBinding(4, 0)[0] + 24, 148, "He", {
          part: "helium",
          at: "start",
        }),
        dot(...inBinding(56, 8.79), { part: "iron", tone: "action" }),
        text(inBinding(56, 0)[0], 110, "Fe", {
          part: "iron",
          tone: "action",
        }),
        dot(...inBinding(235, 7.59), { part: "uranium" }),
        text(inBinding(235, 0)[0] + 16, 76, "U", {
          part: "uranium",
          at: "start",
        }),
        arrow(118, 240, 190, 200, { part: "fusion", tone: "action" }),
        text(170, 260, "fusion", {
          part: "fusion",
          tone: "action",
          at: "start",
        }),
        arrow(570, 170, 400, 150, { part: "fission", tone: "action" }),
        text(490, 200, "fission", { part: "fission", tone: "action" }),
      ],
    },
    chain: {
      label:
        "Fission. One neutron hits a uranium nucleus, which breaks into barium and krypton, and sets three neutrons free. Each of them can hit another uranium nucleus.",
      draw: [
        text(40, 172, "n", { part: "in" }),
        arrow(22, 210, 116, 210, { part: "in" }),
        box(130, 170, 110, 80, "U-235", { part: "in" }),
        arrow(250, 180, 340, 90, { part: "parts" }),
        box(350, 40, 110, 70, "Ba-141", { part: "parts" }),
        arrow(250, 240, 340, 330, { part: "parts" }),
        box(350, 310, 110, 70, "Kr-92", { part: "parts" }),
        [175, 210, 245].map((y) => [
          arrow(250, 210, 480, y, { part: "free", tone: "action" }),
          text(500, y, "n", { part: "free", tone: "action", at: "start" }),
        ]),
        arrow(524, 210, 556, 210, { part: "again", tone: "action" }),
        box(566, 170, 100, 80, "U-235", { part: "again" }),
      ],
    },
    write: {
      steps: [
        "Nuclear equation: sum of $A$ and sum of $Z$ equal on both sides",
        "$N = N_0e^{-\\lambda t}$, and $t_{1/2} = \\dfrac{0.693}{\\lambda}$",
        "$\\Delta m$ = mass of the parts − mass of the nucleus",
        "$E = \\Delta m\\,c^2$, and 1 u gives 931.5 MeV",
        "Energy comes when the nucleons get bound tighter",
      ],
    },
  },
  scenes: [
    {
      id: "rays",
      title: "Three kinds of rays",
      lines: [
        {
          say: "Chemistry only moves the outer electrons. Here the nucleus itself changes, so one element becomes another.",
          cue: "rays:source",
        },
        {
          say: "A nucleus with too many particles, or a bad mix of them, throws something out. An electric field shows what it is.",
          cue: "rays:plates,source",
        },
        {
          say: "Alpha is a helium nucleus, with two plus charges. It is heavy, so it bends only a little. Paper stops it.",
          cue: "rays:alpha,plates",
        },
        {
          say: "Beta is a fast electron, and bends strongly the other way. Gamma is light, and goes straight.",
          cue: "rays:beta,gamma",
        },
      ],
      stop: {
        question:
          "A nucleus of thorium sends out a $\\beta$ particle. What happens to its atomic number?",
        say: "A nucleus of thorium sends out a beta particle. What happens to its atomic number?",
        choices: [
          "It falls by 1, because a charge is lost",
          "It stays, because an electron has no mass",
          "It rises by 1, because a neutron becomes a proton",
          "It falls by 2, and the mass number by 4",
        ],
        answer: 2,
        because:
          "$n \\rightarrow p + e^-$ in the nucleus. The electron leaves, the proton stays, so there is one proton more.",
      },
    },
    {
      id: "equations",
      title: "Nuclear equations",
      lines: [
        {
          say: "Write the mass number on top and the atomic number below. Both must add up to the same on the two sides.",
          cue: "changes:1",
          formula: nuclear("238,92,U -> 234,90,Th + 4,2,He"),
        },
        {
          say: "In beta decay the top stays, and the lower number goes up by one, since the electron counts as minus one.",
          cue: "changes:2",
          formula: nuclear("14,6,C -> 14,7,N + 0,-1,e"),
        },
        {
          say: "With gamma, neither changes. The nucleus only gets rid of extra energy.",
          cue: "changes:3",
          formula: "",
        },
      ],
    },
    {
      id: "half",
      title: "The law of decay",
      lines: [
        {
          say: "Nobody can say when one nucleus breaks. But of many, the same share breaks in every second.",
          cue: "decay:curve",
          formula: "-\\dfrac{dN}{dt} = \\lambda N",
        },
        {
          say: "So it is a reaction of first order. Heat and pressure can't change it.",
          cue: "decay:curve",
          formula: "N = N_0\\,e^{-\\lambda t}",
        },
        {
          say: "After one half-life a half is left, after two a quarter, after three an eighth.",
          cue: "decay:steps",
          formula: "t_{1/2} = \\dfrac{0.693}{\\lambda}",
        },
        {
          say: "Living wood takes up carbon fourteen, dead wood does not. With a quarter left, the wood died about eleven thousand five hundred years ago.",
          cue: "decay:steps,curve",
          formula: "t = 2 \\times 5730 = 11\\,460\\text{ years}",
        },
      ],
      stop: {
        question:
          "An isotope has a half-life of 8 days. How much of 80 mg is left after 24 days?",
        say: "An isotope has a half-life of eight days. How much of eighty milligrams is left after twenty four days?",
        choices: ["10 mg", "26.7 mg", "0 mg", "20 mg"],
        answer: 0,
        because:
          "24 days are three half-lives: 80, 40, 20, 10. Dividing by three is wrong, since each step halves what is left.",
      },
    },
    {
      id: "energy",
      title: "Where the energy comes from",
      lines: [
        {
          say: "Weigh a helium nucleus. It is lighter than its two protons and two neutrons. The missing mass left as energy when they joined.",
          cue: "binding:helium,curve",
          formula: "E = \\Delta m\\,c^2",
        },
        {
          say: "Divide by the number of nucleons, and you see how tightly each one is held. Iron is at the top.",
          cue: "binding:iron,curve",
          formula: "\\dfrac{28.3\\text{ MeV}}{4} = 7.07\\text{ MeV for He}",
        },
        {
          say: "Every way towards the top gives energy. Light nuclei do it by fusion, as in the sun. This is the easiest one.",
          cue: "binding:fusion,iron",
          formula: nuclear("2,1,H + 3,1,H -> 4,2,He + 1,0,n"),
        },
        {
          say: "Heavy nuclei do it by fission: they split into two middle ones.",
          cue: "binding:fission,uranium",
          formula: `\\begin{gathered}${nuclear("235,92,U + 1,0,n -> 141,56,Ba + 92,36,Kr + 3 1,0,n").replace(" \\rightarrow", "\\\\ \\rightarrow")}\\end{gathered}`,
        },
        {
          say: "Three neutrons fly off. If one of them always hits the next nucleus, the reaction keeps going: a chain reaction. Control rods catch the rest.",
          cue: "chain:free,again",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In a nuclear equation, check both sums before anything else.",
          cue: "write:1",
        },
        {
          say: "For decay, start with the first order law, and derive the half-life from it.",
          cue: "write:2",
        },
        {
          say: "For binding energy, find the missing mass first, and then turn it into energy.",
          cue: "write:4",
        },
        {
          say: "Draw the curve with iron on top, and mark fission and fusion on it.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [from, mass, charge, alphas] = rand.of([
      ["uranium-238", 238, 92, 4],
      ["thorium-232", 232, 90, 3],
      ["uranium-235", 235, 92, 3],
    ] as const);
    const betas = rand.of([1, 2]);
    const half = rand.of([5, 8, 14, 30]);
    const start = rand.of([48, 80, 160]);
    const steps = rand.of([2, 3, 4]);
    const life = rand.of([12.3, 28.8, 5.27]);
    const left = rand.of([10, 20, 30, 60]);
    const age = (5730 * Math.log(100 / left)) / Math.log(2);
    const [name, parts, real, count] = rand.of([
      ["helium-4", 4.03298, 4.0026, 4],
      ["carbon-12", 12.09894, 12, 12],
      ["oxygen-16", 16.13192, 15.99491, 16],
    ] as const);
    const each = ((parts - real) * 931.5) / count;
    return [
      number(
        `A nucleus of ${from} (Z = ${charge}) sends out ${alphas} α particles and ${betas} β ${betas === 1 ? "particle" : "particles"}. What is the mass number of the new nucleus?`,
        mass - 4 * alphas,
        "",
        `Only α takes mass numbers away, 4 each: $${mass} - 4 \\times ${alphas} = ${mass - 4 * alphas}$.`,
        0.1,
      ),
      number(
        `A nucleus of ${from} (Z = ${charge}) sends out ${alphas} α particles and ${betas} β ${betas === 1 ? "particle" : "particles"}. What is the atomic number of the new nucleus?`,
        charge - 2 * alphas + betas,
        "",
        `Each α takes 2 away, each β adds 1: $${charge} - ${2 * alphas} + ${betas} = ${charge - 2 * alphas + betas}$.`,
        0.1,
      ),
      number(
        `An isotope has a half-life of ${half} days. How much of ${start} mg is left after ${half * steps} days, in mg?`,
        start / 2 ** steps,
        "mg",
        `${half * steps} days are ${steps} half-lives: $${start}/2^{${steps}} = ${start / 2 ** steps}$ mg.`,
      ),
      number(
        `A nuclide has a half-life of ${life} years. What is its decay constant, in units of $10^{-3}$ per year?`,
        693.1 / life,
        "",
        `$\\lambda = \\dfrac{0.693}{${life}} = ${tidy(0.6931 / life, 4)}$ per year, so ${tidy(693.1 / life)} times $10^{-3}$.`,
      ),
      number(
        `Old wood has ${left}% of the carbon-14 of living wood. How old is it, in years? (Half-life 5730 years)`,
        age,
        "years",
        `$t = \\dfrac{5730}{\\ln 2}\\ln\\dfrac{100}{${left}} = ${tidy(age, 0)}$ years.`,
      ),
      number(
        `The separate parts of one ${name} atom weigh ${parts} u, the atom itself ${real === 12 ? "12.00000" : real} u. What is its binding energy for each nucleon, in MeV? (1 u = 931.5 MeV)`,
        each,
        "MeV",
        `$\\Delta m = ${tidy(parts - real, 5)}$ u. Times 931.5 is ${tidy((parts - real) * 931.5)} MeV, over ${count} nucleons: ${tidy(each, 2)} MeV.`,
      ),
      sort(
        rand,
        "Fission or fusion?",
        {
          Fission: [
            "A heavy nucleus splits",
            "Neutrons start it and keep it going",
          ],
          Fusion: [
            "Light nuclei join",
            "Needs millions of degrees",
            "Heats the sun",
          ],
        },
        "Both go to a tighter bound nucleus. Fusion needs heat, because two positive nuclei push each other away.",
      ),
      choice(
        rand,
        "Why does iron-56 give energy neither by fission nor by fusion?",
        [
          "Its nucleons are held nearly as tightly as possible",
          "It has no neutrons to set free",
          "It is a metal and conducts the energy away",
          "Its nucleus has no mass defect",
        ],
        "Energy comes only from a move to higher binding energy for each nucleon. Iron is at the top of that curve, so both ways lead down.",
      ),
    ];
  },
  written: [
    (rand) => {
      const share = rand.of([15, 25, 35]);
      const life = 5730;
      const lambda = 0.693 / life;
      const age = Math.log(100 / share) / Number(lambda.toExponential(2));
      return {
        ask: `Derive the law of radioactive decay and the half-life from it. A piece of old wood has ${share}% of the carbon-14 of living wood. How old is it? (Half-life ${life} years)`,
        guide: [
          [
            1,
            "In every second the same share breaks: $-\\dfrac{dN}{dt} = \\lambda N$",
          ],
          [
            1,
            "Integrate, with $N = N_0$ at $t = 0$: $\\ln\\dfrac{N_0}{N} = \\lambda t$, or $N = N_0e^{-\\lambda t}$",
          ],
          [
            1,
            "Half-life: $N = N_0/2$, so $t_{1/2} = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{0.693}{\\lambda}$. It does not depend on $N_0$",
          ],
          [
            1,
            `$\\lambda = \\dfrac{0.693}{${life}} = ${sci(lambda, 2)}$ per year`,
          ],
          [
            1,
            `$t = \\dfrac{1}{\\lambda}\\ln\\dfrac{100}{${share}} = \\dfrac{${tidy(Math.log(100 / share), 3)}}{${sci(lambda, 2)}} \\approx ${tidy(age / 100, 0) * 100}$ years`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
