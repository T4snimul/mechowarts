import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { headAt, MU0, through, tidy, traced } from "./parts-phy1127-b";

/** An electron on its orbit, seen a little from above. */
const atom: Draw = [
  traced(
    (t) => [220 + 160 * Math.cos(t), 220 - 55 * Math.sin(t)],
    0,
    2 * Math.PI,
    { part: "orbit" },
  ),
  circle(220, 220, 17, [], { part: "orbit" }),
  path("M211 220h18M220 211v18", { part: "orbit" }),
  circle(330, 260, 13, [], { part: "electron" }),
  path("M324 260h12", { part: "electron" }),
  // In front, the electron runs to the left and the current to the right.
  arrow(330, 290, 262, 305, { part: "electron" }),
  text(300, 336, "electron", { part: "electron" }),
  arrow(110, 290, 178, 305, { part: "current", tone: "action" }),
  text(130, 332, "I", { part: "current", tone: "action" }),
  arrow(220, 196, 220, 60, { part: "moment", tone: "action" }),
  text(246, 74, "m", { part: "moment", tone: "action", at: "start" }),
  text(440, 220, "=", { part: "magnet" }),
  path("M520 110h70v220h-70zM520 220h70", { part: "magnet" }),
  text(555, 165, "N", { part: "magnet" }),
  text(555, 275, "S", { part: "magnet" }),
  arrow(630, 290, 630, 150, { part: "magnet", tone: "action" }),
  text(646, 220, "m", { part: "magnet", tone: "action", at: "start" }),
];

/** Small moments in a rod, each with its own direction. */
const moments = (y: number, angles: number[], part: string): Draw => [
  path(`M60 ${y - 60}H480V${y + 60}H60z`, { part }),
  angles.map((angle, i) => {
    const x = 105 + (i % 6) * 66;
    const cy = y - 28 + Math.floor(i / 6) * 56;
    const [dx, dy] = [
      19 * Math.cos((angle * Math.PI) / 180),
      19 * Math.sin((angle * Math.PI) / 180),
    ];
    return arrow(x - dx, cy + dy, x + dx, cy - dy, { part, tone: "action" });
  }),
];
const aligned: Draw = [
  moments(
    90,
    [100, 215, 330, 40, 160, 275, 300, 60, 190, 130, 350, 235],
    "off",
  ),
  text(510, 74, "no field", { part: "off", at: "start" }),
  text(510, 110, "M = 0", { part: "off", at: "start" }),
  moments(290, [8, 0, -10, 5, 0, -6, 0, 10, -4, 0, 6, 0], "on"),
  text(510, 274, "in a field", { part: "on", at: "start" }),
  text(510, 310, "M is large", { part: "on", at: "start" }),
];

const [CX, CY, OUT, IN] = [220, 205, 170, 95];
const onRing = (r: number, degrees: number): [number, number] => [
  CX + r * Math.cos((degrees * Math.PI) / 180),
  CY - r * Math.sin((degrees * Math.PI) / 180),
];
/**
 * A coil on a ring. In front, the current runs outwards in every turn. By the
 * right hand rule its field then runs anticlockwise.
 */
const ring: Draw = [
  circle(CX, CY, OUT, [], { part: "core", tone: "soft" }),
  circle(CX, CY, IN, [], { part: "core", tone: "soft" }),
  Array.from({ length: 21 }, (_, i) => 24 + i * 15.2).map((degrees) =>
    through([onRing(IN - 9, degrees), onRing(OUT + 9, degrees + 8)], {
      part: "coil",
    }),
  ),
  circle(CX, CY, (OUT + IN) / 2, [], {
    part: "path",
    tone: "action",
    dashed: true,
  }),
  headAt(
    ...onRing((OUT + IN) / 2, 98),
    188,
    { part: "path", tone: "action" },
    20,
  ),
  text(CX, 205, "H", { part: "path", tone: "action" }),
  // The two ends of the wire. The upper one goes behind the ring.
  line(500, 170, 387, 170, { part: "coil" }),
  line(384, 278, 500, 278, { part: "coil" }),
  headAt(436, 170, 180, { part: "coil" }, 18),
  text(520, 170, "I", { part: "coil", at: "start" }),
  text(430, 70, "N turns", { part: "coil", at: "start" }),
  text(430, 330, "length l", { part: "path", tone: "action", at: "start" }),
];

/** What the coil gives, and what the iron adds. Both to the same scale. */
const share: Draw = [
  line(60, 350, 640, 350),
  path("M130 350v-3h110v3z", { part: "coil", tone: "action", fill: true }),
  text(185, 310, "0.5 mT", { part: "coil", tone: "action" }),
  text(185, 386, "coil alone", { part: "coil" }),
  path("M400 350V70H550V350z", { part: "iron" }),
  text(475, 210, "402 mT", { part: "iron" }),
  text(475, 386, "iron adds", { part: "iron" }),
  text(185, 266, "µ_0H", { part: "coil", tone: "action" }),
  text(475, 36, "µ_0M", { part: "iron" }),
  text(330, 210, "+", { part: "coil iron" }),
];

const lesson: Lesson = {
  id: "magnetic-properties",
  course: "Phy 1127",
  title: "Magnetism in matter: moment, MMF and H",
  topics: [
    "Magnetic properties of matter",
    "Magneto-motive force",
    "Magnetic field intensity",
  ],
  asked:
    "The bank has no question of this course yet. At first-year level, expect definitions of M, H and MMF with their units, the link between B, H and M, or a coil on a ring to calculate, for 3 to 5 marks.",
  recap: "write",
  stages: {
    atom: {
      label:
        "An electron runs round a nucleus. In front it moves to the left, so the current I runs to the right there. The magnetic moment m points up. It works like a small bar magnet with its north pole on top.",
      draw: atom,
    },
    aligned: {
      label:
        "A rod with many small moments. Without a field they point in all directions, and the magnetisation M is zero. In a field most of them point to the right, and M is large.",
      draw: aligned,
    },
    ring: {
      label:
        "A ring with a coil of N turns around it. The dashed circle in the middle of the ring is the path of length l. The field H runs along it, anticlockwise.",
      draw: ring,
    },
    share: {
      label:
        "Two bars to the same scale. The coil alone gives 0.5 millitesla. The iron adds 402 millitesla.",
      draw: share,
    },
    table: {
      head: ["Quantity", "Formula", "Unit"],
      rows: [
        ["MMF", "$\\mathcal{F} = NI$", "A"],
        ["Field intensity", "$H = NI/l$", "A/m"],
        ["Magnetisation", "$M = m/V$", "A/m"],
        ["Flux density", "$B = \\mu_0(H + M)$", "T"],
        ["Flux", "$\\Phi = BA = \\mathcal{F}/\\mathcal{R}$", "Wb"],
      ],
    },
    write: {
      steps: [
        "Source: moving and spinning electrons, each with $m = IA$",
        "$M$ = magnetic moment per volume, in A/m",
        "MMF: $\\mathcal{F} = NI$ drives the flux round the circuit",
        "$H = \\dfrac{NI}{l}$ depends on the current and the coil only",
        "$B = \\mu_0(H + M)$ is the whole field, in tesla",
      ],
    },
  },
  scenes: [
    {
      id: "atom",
      title: "Every atom has small magnets",
      lines: [
        {
          say: "Cut a magnet in two, and you get two magnets. Go on and on, and you end at single atoms. So where does their magnetism come from?",
          cue: "atom:magnet",
        },
        {
          say: "An electron runs round the nucleus. A moving charge is a current, and this one runs in a tiny loop.",
          cue: "atom:orbit,electron",
        },
        {
          say: "The electron is negative, so the current runs the other way. By the right hand rule, its field points up through the loop.",
          cue: "atom:orbit,electron,current,moment",
        },
        {
          say: "A current loop acts like a small bar magnet. Its strength is the magnetic moment: the current times the area of the loop.",
          cue: "atom:current,moment,magnet",
          formula: "m = IA = \\dfrac{evr}{2}",
        },
        {
          say: "Each electron also has a moment of its own, its spin. In most atoms, nearly all of these moments cancel in pairs.",
          cue: "atom:electron,moment",
        },
      ],
    },
    {
      id: "magnetisation",
      title: "From atoms to a whole piece",
      lines: [
        {
          say: "Take a rod whose atoms keep a moment. Without a field, heat turns them in all directions, and together they give nothing.",
          cue: "aligned:off",
          formula: "",
        },
        {
          say: "Bring a field, and many of them turn along it. Now the rod is magnetised.",
          cue: "aligned:on",
        },
        {
          say: "Magnetisation is the moment of the whole piece, divided by its volume. Its unit is ampere per metre.",
          cue: "aligned:on",
          formula: "M = \\dfrac{\\text{total moment}}{V}",
        },
      ],
      stop: {
        question:
          "A magnet has a volume of 2 cm³ and a magnetic moment of 0.8 A m². How big is its magnetisation?",
        say: "A magnet has a volume of two cubic centimetres and a magnetic moment of zero point eight ampere square metres. How big is its magnetisation?",
        choices: [
          "0.4 A/m",
          "$4 \\times 10^5$ A/m",
          "$1.6 \\times 10^{-6}$ A/m",
          "$4 \\times 10^3$ A/m",
        ],
        answer: 1,
        because:
          "$M = \\dfrac{0.8}{2 \\times 10^{-6}} = 4 \\times 10^5$ A/m. One cubic centimetre is $10^{-6}$ m³.",
      },
    },
    {
      id: "mmf",
      title: "What the coil gives: MMF and H",
      lines: [
        {
          say: "Now wind a coil around a ring. The ring has no ends, so there are no poles that disturb the field.",
          cue: "ring:core,coil",
          formula: "",
        },
        {
          say: "The coil drives flux round the ring, like a battery drives a current round a circuit. This drive is the magneto-motive force, or MMF.",
          text: "The coil drives flux round the ring, like a battery drives a current round a circuit. This drive is the magneto-motive force, or MMF.",
          cue: "ring:coil,path",
          formula: "\\mathcal{F} = NI",
        },
        {
          say: "On a longer path, the same drive is spread thinner. The MMF for each metre is the magnetic field intensity, H.",
          text: "On a longer path, the same drive is spread thinner. The MMF for each metre is the magnetic field intensity, $H$.",
          cue: "ring:path,coil",
          formula: "H = \\dfrac{NI}{l}",
        },
        {
          say: "Five hundred turns with zero point four amperes give two hundred ampere turns. On half a metre, that is four hundred amperes per metre.",
          cue: "ring:coil,path",
          formula: "H = \\dfrac{500 \\times 0.4}{0.5} = 400\\text{ A/m}",
        },
        {
          say: "Look at what is missing: the material. H is the same for a ring of wood or of iron, if the coil is the same.",
          text: "Look at what is missing: the material. $H$ is the same for a ring of wood or of iron, if the coil is the same.",
          cue: "ring:core,path",
        },
      ],
      stop: {
        question:
          "The iron ring in a coil is replaced by a wooden ring of the same size. The current stays the same. What stays the same too?",
        choices: [
          "Only the flux density $B$",
          "Both $B$ and $H$",
          "The MMF and $H$",
          "The magnetisation $M$",
        ],
        answer: 2,
        because:
          "$NI$ and $NI/l$ know nothing about the core. $B$ and $M$ fall to almost nothing without the iron.",
      },
    },
    {
      id: "both",
      title: "What the material adds",
      lines: [
        {
          say: "The flux density B is the whole field. One part comes from the coil, and one from the magnetised material.",
          text: "The flux density $B$ is the whole field. One part comes from the coil, and one from the magnetised material.",
          cue: "share",
          formula: "B = \\mu_0(H + M)",
        },
        {
          say: "In our ring, the coil alone gives half a millitesla. That is only about ten times the field of the earth.",
          cue: "share:coil",
          formula: "\\mu_0H = \\mu_0 \\times 400 = 0.5\\text{ mT}",
        },
        {
          say: "Suppose the iron reaches three hundred and twenty thousand amperes per metre. It adds eight hundred times as much.",
          cue: "share:iron",
          formula: "\\mu_0 \\times 3.2 \\times 10^5 = 402\\text{ mT}",
        },
        {
          say: "Here are all of them together. The script R is the reluctance: how hard it is to drive flux through the ring.",
          text: "Here are all of them together. $\\mathcal{R}$ is the reluctance: how hard it is to drive flux through the ring.",
          cue: "table",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say where magnetism comes from: electrons that move and spin.",
          cue: "write:1",
        },
        { say: "Define the magnetisation, with its unit.", cue: "write:2" },
        { say: "The MMF is the cause of the flux.", cue: "write:3" },
        {
          say: "H is the MMF per length. The material is not in it.",
          text: "$H$ is the MMF per length. The material is not in it.",
          cue: "write:4",
        },
        {
          say: "Last, put H and M together.",
          text: "Last, put $H$ and $M$ together.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const turns = rand.of([200, 300, 400, 600]);
    const amps = rand.of([0.5, 1.5, 2]);
    const long = rand.of([40, 60, 80]);
    const h = (turns * amps) / (long / 100);
    const need = rand.of([500, 800, 1200]);
    const coil = rand.of([200, 250, 400]);
    const moment = rand.of([0.6, 1.2, 1.5]);
    const volume = rand.of([3, 5, 6]);
    const m = (moment / volume) * 10;
    const field = rand.of([500, 1000, 2000]);
    const inner = rand.of([4, 6, 8]);
    const b = MU0 * (field + inner * 1e5);
    return [
      number(
        `A ring has a mean length of ${long} cm. A coil of ${turns} turns on it carries ${amps} A. How big is the field intensity, in A/m?`,
        h,
        "A/m",
        `$H = \\dfrac{NI}{l} = \\dfrac{${turns} \\times ${amps}}{${long / 100}} = ${tidy(h, 1)}$ A/m. What the ring is made of does not matter.`,
      ),
      number(
        `You need ${need} A/m in a ring with a mean length of 50 cm. The coil has ${coil} turns. Which current does it need, in A?`,
        (need * 0.5) / coil,
        "A",
        `The MMF is $Hl = ${need} \\times 0.5 = ${need / 2}$ A. Divided by ${coil} turns: ${tidy((need * 0.5) / coil, 3)} A.`,
      ),
      number(
        `A bar magnet has a magnetic moment of ${moment} A m² and a volume of ${volume} cm³. Its magnetisation is $x \\times 10^5$ A/m. How big is $x$?`,
        m,
        "",
        `$M = \\dfrac{${moment}}{${volume} \\times 10^{-6}} = ${tidy(m, 2)} \\times 10^5$ A/m.`,
      ),
      number(
        `Iron has $M = ${inner} \\times 10^5$ A/m at $H$ = ${field} A/m. How big is $B$, in T?`,
        b,
        "T",
        `$B = \\mu_0(H + M) = 4\\pi \\times 10^{-7} \\times (${field} + ${inner}00\\,000) = ${tidy(b, 3)}$ T. The part of $H$ is tiny.`,
      ),
      choice(
        rand,
        "Seen from above, an electron runs clockwise round its nucleus. Which way does the magnetic moment of this orbit point?",
        [
          "Up, because the current runs anticlockwise",
          "Down, because the electron runs clockwise",
          "Along the direction in which the electron moves",
          "From the nucleus to the electron",
        ],
        "The electron is negative, so the current runs the other way round. Then use the right hand: fingers along the current, thumb along the moment.",
      ),
      sort(
        rand,
        "Does it change when an iron core is replaced by wood of the same size, with the same current?",
        {
          Changes: ["The flux density B", "The magnetisation M", "The flux"],
          Stays: ["The field intensity H", "The MMF"],
        },
        "The coil sets the MMF and H. How the material answers decides the rest.",
      ),
      order(
        rand,
        "Find the flux in a magnetised ring from its coil. Put the steps in order.",
        [
          "Multiply turns and current: $NI$",
          "Divide by the length of the path to get $H$",
          "Add what the material gives: $B = \\mu_0(H + M)$",
          "Multiply $B$ by the area of the ring",
        ],
        "It runs from the cause to the effect: MMF, field intensity, flux density, flux.",
      ),
    ];
  },
  written: [
    (rand) => {
      const turns = rand.of([300, 400, 600]);
      const amps = rand.of([0.5, 1, 1.5]);
      const m = rand.of([5, 6, 8]);
      const h = (turns * amps) / 0.6;
      const b = MU0 * (h + m * 1e5);
      return {
        ask: `Define magneto-motive force, magnetic field intensity and magnetisation, each with its unit. An iron ring has a mean length of 60 cm and an area of 5 cm². A coil of ${turns} turns on it carries ${amps} A, and the iron then has $M = ${m} \\times 10^5$ A/m. Find the MMF, $H$, $B$ and the flux.`,
        guide: [
          [
            1,
            "MMF: the drive for the flux, $\\mathcal{F} = NI$, in ampere (turns)",
          ],
          [
            1,
            "Field intensity: the MMF for each metre of the path, $H = NI/l$, in A/m",
          ],
          [1, "Magnetisation: the magnetic moment per volume, in A/m"],
          [
            1,
            `$\\mathcal{F} = ${turns} \\times ${amps} = ${turns * amps}$ A and $H = ${turns * amps}/0.6 = ${tidy(h, 0)}$ A/m`,
          ],
          [
            1,
            `$B = \\mu_0(H + M) = 4\\pi \\times 10^{-7} \\times (${tidy(h, 0)} + ${m}00\\,000) = ${tidy(b, 3)}$ T`,
          ],
          [
            1,
            `$\\Phi = BA = ${tidy(b, 3)} \\times 5 \\times 10^{-4} = ${tidy(Number(b.toFixed(3)) * 0.5, 3)}$ mWb`,
          ],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
