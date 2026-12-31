import {
  arrow,
  cell,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import {
  core,
  middle,
  MU,
  steelB,
  steelH,
  tidy,
  turns,
} from "./parts-eee1287-c";

const ring = { x: 400, y: 70, w: 260, h: 280, t: 62 };
/** The same idea twice: a circuit of wires and a circuit of iron. */
const pair: Draw = [
  cell(60, 90, 240, "", { down: true, part: "electric push" }),
  text(98, 210, "E", { part: "electric push" }),
  line(60, 90, 240, 90, { part: "electric" }),
  line(60, 330, 240, 330, { part: "electric" }),
  resistor(240, 90, 240, "R", {
    down: true,
    other: true,
    part: "electric against",
  }),
  arrow(120, 90, 165, 90, { part: "electric flow", tone: "action" }),
  text(142, 56, "I", { part: "electric flow", tone: "action" }),
  core(ring, 0, { part: "magnetic against" }),
  middle(ring, { part: "magnetic flow", tone: "action", dashed: true }),
  path("M524 92l14 9l-14 9", { part: "magnetic flow", tone: "action" }),
  text(530, 210, "Φ", { part: "magnetic flow", tone: "action" }),
  turns(400, 150, 62, 5, { part: "magnetic push" }),
  text(318, 210, "NI", { part: "magnetic push" }),
];

/** Steel on three sides and a bar of cast iron on the right. */
const mixed: Draw = [
  path("M570 60H250V360H570V296H314V124H570z", { part: "steel" }),
  path("M570 60H634V360H570z", { part: "iron" }),
  // The cast iron has thin lines across it.
  path(
    Array.from({ length: 9 }, (_, i) => `M570 ${92 + i * 32}l64 -32`).join(""),
    { part: "iron", tone: "soft" },
  ),
  path("M282 328V92H602V328z", { part: "path", tone: "action", dashed: true }),
  path("M430 83l14 9l-14 9", { part: "path", tone: "action" }),
  turns(250, 150, 64, 5, { part: "coil" }),
  text(110, 190, "200", { part: "coil" }),
  text(110, 226, "turns", { part: "coil" }),
  text(440, 30, "steel: 0.3 m", { part: "steel" }),
  text(442, 210, "Φ", { part: "path", tone: "action" }),
  text(520, 390, "cast iron: 0.1 m", { part: "iron" }),
];

const castB = (h: number) => (1.2 * h) / (h + 2000);
const frame: Graph = { at: [90, 40, 520, 310], x: [0, 2600], y: [0, 1.5] };
const at = placeIn(frame);
const [steelX, level] = at(100, 0.6);
const [ironX] = at(2000, 0.6);
const curves: Draw = [
  graph({
    ...frame,
    xName: "H",
    yName: "B",
    curves: [
      { f: steelB, part: "steel" },
      { f: castB, part: "iron", tone: "soft" },
    ],
  }),
  line(90, level, ironX, level, {
    part: "level",
    dashed: true,
    tone: "action",
  }),
  text(78, level, "0.6 T", {
    part: "level",
    tone: "action",
    at: "end",
    small: true,
  }),
  dot(steelX, level, { part: "steel", tone: "action" }),
  dot(ironX, level, { part: "iron", tone: "action" }),
  line(ironX, level, ironX, 350, {
    part: "iron",
    dashed: true,
    tone: "action",
  }),
  line(steelX, level, steelX, 350, {
    part: "steel",
    dashed: true,
    tone: "action",
  }),
  text(steelX + 2, 380, "100", { part: "steel", small: true }),
  text(ironX - 10, 380, "2000", { part: "iron", small: true }),
  text(400, 112, "steel", { part: "steel" }),
  text(320, 316, "cast iron", { part: "iron", at: "start", tone: "soft" }),
];

const lesson: Lesson = {
  id: "magnetic-circuits",
  course: "EEE 1287",
  title: "Magnetic circuits: flux, MMF and reluctance",
  topics: ["Solution of magnetic circuits"],
  asked:
    "In five of the nine finals and one class test: mostly how a magnetic circuit differs from an electric one, for 2 or 3 marks, or the current for a given flux, for 4 or 5. Questions on coupled coils stand under the same topic, and have a lesson of their own.",
  recap: "write",
  stages: {
    pair: {
      label:
        "Left, a battery E drives a current I through a resistor R. Right, a coil with the push NI drives a flux through an iron ring.",
      draw: pair,
    },
    same: {
      head: ["", "Electric", "Magnetic"],
      rows: [
        ["Push", "EMF $E$", "MMF $NI$"],
        ["Flow", "current $I$", "flux $\\Phi$"],
        [
          "Against it",
          "$R = \\dfrac{\\rho l}{A}$",
          "$\\mathcal{R} = \\dfrac{l}{\\mu A}$",
        ],
        ["Law", "$I = \\dfrac{E}{R}$", "$\\Phi = \\dfrac{NI}{\\mathcal{R}}$"],
      ],
    },
    different: {
      head: ["", "Electric", "Magnetic"],
      rows: [
        ["What flows", "electrons", "nothing, it is a field"],
        ["Keeping it up", "makes heat all the time", "takes no energy"],
        ["Insulator", "many", "none: flux leaks into air"],
        ["Resistance", "constant", "changes with $B$"],
      ],
    },
    mixed: {
      label:
        "A rectangular core. Three sides are steel, with a middle path of 0.3 metres. The right side is cast iron, 0.1 metres. A coil of 200 turns sits on the left leg, and the flux runs once around.",
      draw: mixed,
    },
    curves: {
      label:
        "B against H for two materials. At 0.6 tesla, the steel needs an H of 100, and the cast iron 2000.",
      draw: curves,
    },
    table: {
      head: ["Part", "$B$", "$H$", "$l$", "$Hl$"],
      rows: [
        ["steel", "0.6", "100", "0.3", "30"],
        ["cast iron", "0.6", "2000", "0.1", "200"],
        ["together", "", "", "", "230"],
      ],
    },
    write: {
      steps: [
        "Draw the core, its middle path and the direction of $\\Phi$",
        "$B = \\dfrac{\\Phi}{A}$ for each part",
        "$H$ from the B-H curve of its material",
        "$Hl$ for each part, and add them",
        "$NI = \\sum Hl$, so $I = \\dfrac{\\sum Hl}{N}$",
      ],
    },
  },
  scenes: [
    {
      id: "loop",
      title: "A circuit for flux",
      lines: [
        {
          say: "Wind a coil on an iron ring and send a current through it. Each turn makes a field, and the fields of all turns add up.",
          cue: "pair:push",
        },
        {
          say: "The field lines stay in the iron, because it is the easy way. All of them together are the flux, phi.",
          cue: "pair:magnetic,flow",
          formula: "\\Phi = BA",
        },
        {
          say: "So the flux goes round in a closed loop, like a current in a wire. That is a magnetic circuit.",
          cue: "pair:electric,magnetic,flow",
        },
        {
          say: "The coil is the battery. Its push is current times turns, the magnetomotive force, or M M F.",
          cue: "pair:push",
          formula: "\\mathcal{F}=NI",
        },
        {
          say: "What stands against the flux is the reluctance. Long and thin is hard, thick iron is easy.",
          cue: "pair:against",
          formula:
            "\\mathcal{R}=\\dfrac{l}{\\mu A},\\quad \\Phi=\\dfrac{NI}{\\mathcal{R}}",
        },
      ],
      stop: {
        question:
          "A core gets twice the cross section. The coil, its current and the length stay. What does the flux do, if $\\mu$ is constant?",
        say: "A core gets twice the cross section. The coil, its current and the length stay. What does the flux do, if mu is constant?",
        choices: [
          "It is halved",
          "It stays the same",
          "It becomes four times as big",
          "It doubles",
        ],
        answer: 3,
        because:
          "$\\mathcal{R} = \\dfrac{l}{\\mu A}$ is halved, so $\\Phi = NI/\\mathcal{R}$ doubles.",
      },
    },
    {
      id: "compare",
      title: "Same, and not the same",
      lines: [
        {
          say: "Exams like this table. Each quantity of the electric circuit has a partner here.",
          cue: "same",
          formula: "",
        },
        {
          say: "But they also ask what is different. Nothing really flows, and a steady flux needs no energy to stay.",
          cue: "different:2",
        },
        {
          say: "Nothing stops flux completely, so some leaks into the air.",
          cue: "different:3",
        },
        {
          say: "And the reluctance of iron is not constant. Near saturation it grows. So for iron, we work with its B H curve.",
          cue: "different:4",
        },
      ],
    },
    {
      id: "solve",
      title: "Solve one with the curve",
      lines: [
        {
          say: "How much current makes a flux of three times ten to the minus four weber here? The area is five square centimetres everywhere.",
          cue: "mixed:path,coil",
          formula: "\\Phi=3\\times10^{-4}\\text{ Wb}",
        },
        {
          say: "It is a series circuit, so the flux is the same in both parts. Divide it by the area.",
          cue: "mixed:steel,iron,path",
          formula:
            "B=\\dfrac{\\Phi}{A}=\\dfrac{3\\times10^{-4}}{5\\times10^{-4}}=0.6\\text{ T}",
        },
        {
          say: "Now go to the curves. Steel needs one hundred for this, and cast iron two thousand.",
          cue: "curves:level,steel,iron",
          formula: "H=100\\;\\text{ and }\\;2000\\text{ A/m}",
        },
        {
          say: "Multiply each H by its own length. This is like a voltage drop.",
          cue: "table:2",
          formula: "Hl",
        },
        {
          say: "Add them. The coil has to bring two hundred and thirty.",
          cue: "table:3",
          formula: "NI=30+200=230\\text{ A}",
        },
        {
          say: "Divide by the turns. The short piece of cast iron takes most of the current.",
          cue: "mixed:coil,iron",
          formula: "I=\\dfrac{230}{200}=1.15\\text{ A}",
        },
      ],
      stop: {
        question:
          "Two parts in series have the same material and length, but one is thinner. Which one needs the larger $Hl$?",
        say: "Two parts in series have the same material and length, but one is thinner. Which one needs more of the M M F?",
        choices: [
          "The thinner one, because its $B$ is higher",
          "The thicker one, because it has more iron",
          "Both the same, because the flux is the same",
          "The one closer to the coil",
        ],
        answer: 0,
        because:
          "The flux is equal, but $B = \\Phi/A$ is higher in the thin part. So its $H$ is higher too.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Draw the core with its middle path.", cue: "write:1" },
        { say: "From flux to B, for each part.", cue: "write:2" },
        { say: "From B to H, on the curve of its material.", cue: "write:3" },
        {
          say: "Then H times length, in a table. Add the last column.",
          cue: "write:4",
        },
        { say: "Divide by the number of turns.", cue: "write:5" },
      ],
    },
  ],
  practice: (rand) => {
    const flux = rand.of([2, 3, 4.5, 6]);
    const area = rand.of([4, 5, 7.5]);
    const count = rand.of([120, 250, 400]);
    const long = rand.of([0.2, 0.35, 0.5]);
    const wide = rand.of([4, 6, 8]);
    const mu = rand.of([1200, 2000, 3000]);
    const against = long / (mu * MU * wide * 1e-4);
    const [h1, l1, h2, l2] = rand.of([
      [120, 0.4, 900, 0.1],
      [200, 0.25, 1500, 0.08],
      [80, 0.5, 1200, 0.15],
    ] as const);
    const push = rand.of([300, 450, 600]);
    const rel = rand.of([150000, 200000, 250000]);
    const need = h1 * l1 + h2 * l2;
    return [
      number(
        `A core with an area of ${area} cm² carries a flux of ${flux} × 10⁻⁴ Wb. How big is the flux density, in T?`,
        flux / area,
        "T",
        `$B = \\dfrac{\\Phi}{A} = \\dfrac{${flux} \\times 10^{-4}}{${area} \\times 10^{-4}} = ${tidy(flux / area, 3)}$ T.`,
      ),
      number(
        `A core is ${long} m long, has an area of ${wide} cm² and $\\mu_r = ${mu}$. Its reluctance is $x \\times 10^5$ A/Wb. How big is $x$?`,
        against / 1e5,
        "",
        `$\\mathcal{R} = \\dfrac{l}{\\mu_0\\mu_rA} = \\dfrac{${long}}{4\\pi \\times 10^{-7} \\times ${mu} \\times ${wide} \\times 10^{-4}} = ${tidy(against / 1e5, 3)} \\times 10^5$ A/Wb.`,
      ),
      number(
        `An MMF of ${push} A works on a reluctance of ${rel} A/Wb. How big is the flux, in mWb?`,
        (push / rel) * 1000,
        "mWb",
        `$\\Phi = \\dfrac{NI}{\\mathcal{R}} = \\dfrac{${push}}{${rel}} = ${tidy((push / rel) * 1000, 3)}$ mWb.`,
      ),
      number(
        `A series core has two parts. For the wanted flux, the first needs $H = ${h1}$ A/m over ${l1} m, the second $H = ${h2}$ A/m over ${l2} m. The coil has ${count} turns. How much current is needed, in A?`,
        need / count,
        "A",
        `$\\sum Hl = ${h1} \\times ${l1} + ${h2} \\times ${l2} = ${tidy(need)}$ A, and $I = \\dfrac{${tidy(need)}}{${count}} = ${tidy(need / count, 3)}$ A.`,
      ),
      order(
        rand,
        "The flux of a series core is given. Put the steps to the current in order.",
        [
          "Divide $\\Phi$ by the area for $B$",
          "Read $H$ from the curve of each material",
          "Multiply each $H$ by its length",
          "Add the results for $NI$",
          "Divide by the number of turns",
        ],
        "From the flux inwards to $H$, and then outwards to the current.",
      ),
      sort(
        rand,
        "True for an electric or for a magnetic circuit?",
        {
          Electric: [
            "Something really flows: electrons",
            "Keeping it up makes heat all the time",
          ],
          Magnetic: [
            "No material stops it completely",
            "The opposition changes a lot with $B$",
            "The push is current times turns",
          ],
        },
        "The formulas look alike, but flux is a field. Nothing moves along it.",
      ),
      choice(
        rand,
        "Which part of a magnetic circuit has the same job as a battery?",
        [
          "The coil with its current",
          "The iron core",
          "The flux in the core",
          "The reluctance of the core",
        ],
        "The MMF $NI$ of the coil drives the flux, as the EMF drives the current.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [flux, area] = rand.of([
        [3, 4],
        [3.6, 6],
        [3.75, 5],
      ] as const);
      const b = tidy(flux / area, 3);
      const hs = tidy(steelH(b), 0);
      const hc = Math.round((200 * b) / (1.2 - b)) * 10;
      const ls = rand.of([0.4, 0.5]);
      const lc = rand.of([0.12, 0.2]);
      const count = rand.of([200, 400]);
      const [us, uc] = [tidy(hs * ls), tidy(hc * lc)];
      return {
        ask: `A core has two parts in series: steel with a middle path of ${ls} m, and cast iron with ${lc} m. The area is ${area} cm² everywhere. A coil of ${count} turns sits on the steel. At this flux density, the B-H curves give $H = ${hs}$ A/m for the steel and $H = ${hc}$ A/m for the cast iron. Find the current that makes a flux of $${flux} \\times 10^{-4}$ Wb. Which part needs more?`,
        guide: [
          [
            1,
            "Sketch: the core with its middle path, the coil, and the direction of $\\Phi$ from the right hand",
          ],
          [
            1,
            `$B = \\dfrac{${flux} \\times 10^{-4}}{${area} \\times 10^{-4}} = ${b}$ T in both parts, because the flux and the area are the same`,
          ],
          [
            1,
            `Steel: $Hl = ${hs} \\times ${ls} = ${us}$ A. Cast iron: $Hl = ${hc} \\times ${lc} = ${uc}$ A`,
          ],
          [
            1,
            `$NI = ${tidy(us + uc)}$ A, so $I = \\dfrac{${tidy(us + uc)}}{${count}} = ${tidy((us + uc) / count, 3)}$ A. The cast iron needs more`,
          ],
        ],
      };
    },
    () => ({
      ask: "What are a magnetic circuit and reluctance? Compare a magnetic circuit with an electric circuit: what is alike, and what is different?",
      guide: [
        [
          1,
          "Magnetic circuit: a closed path for flux, mostly of iron, driven by a coil",
        ],
        [
          1,
          "Reluctance: the opposition to flux, $\\mathcal{R} = \\dfrac{l}{\\mu A}$, in A/Wb",
        ],
        [
          1,
          "Alike: EMF and MMF, $I$ and $\\Phi$, $R$ and $\\mathcal{R}$, $I = E/R$ and $\\Phi = NI/\\mathcal{R}$",
        ],
        [
          2,
          "Different, two or more: no charge flows, a steady flux takes no energy, there is no insulator for flux, and $\\mathcal{R}$ changes with $B$",
        ],
      ],
      figure: {
        label: "An electric circuit beside a magnetic one.",
        draw: pair,
      },
    }),
  ],
  past: {
    test: ["2eef0df8-1c7f-4d71-a2d8-2f5e470db8d1"],
    final: [
      "ab6cd69c-c897-4c68-85d8-5ac07b3539ce",
      "fb871019-99de-48be-b34f-2e0c6837d48f",
      "adf62bdd-121f-4346-a572-8d345aa3d6dd",
      "2b52d5ca-3a75-40d1-b8fc-3dedff629ceb",
    ],
  },
};
export default lesson;
