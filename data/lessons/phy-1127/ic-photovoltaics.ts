import {
  arrow,
  box,
  dot,
  graph,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { electron, hole } from "../eee-2187/parts-diodes";
import { best, photon, solar, tidy } from "./parts-phy1127-c";

/** A small chip in its package, from above. */
const chip: Draw = [
  box(190, 90, 300, 220, [], { part: "package" }),
  path("M190 185a15 15 0 0 1 0 30", { part: "package" }),
  box(280, 150, 120, 100, "chip", { part: "die", tone: "action" }),
  [225, 305, 385, 465].flatMap((x, i) => [
    path(`M${x - 12} 90V50h14V90M${x - 12} 310V350h14V310`, {
      part: "pins",
    }),
    path(`M${x - 5} 96L${292 + i * 32} 150M${x - 5} 304L${292 + i * 32} 250`, {
      part: "wires",
      tone: "action",
    }),
  ]),
  text(560, 70, "pins", { part: "pins", at: "start" }),
  text(520, 200, "package", { part: "package", at: "start" }),
  text(20, 200, "bond wires", { part: "wires", tone: "action", at: "start" }),
];

/** Three steps on one slice of silicon: light, etching, doping. */
const slice = (left: number, part: string, name: string, body: Draw): Draw => [
  path(`M${left} 220H${left + 190}V320H${left}z`, { part }),
  text(left + 95, 290, "silicon", { part, small: true }),
  body,
  text(left + 95, 362, name, { part }),
];
const making: Draw = [
  slice(20, "light", "light", [
    path("M20 200H210V220H20z", { part: "light" }),
    path("M20 176H210V200H20z", { part: "light", tone: "action" }),
    path("M20 110H80v12H20zM150 110H210v12H150z", {
      part: "light",
      fill: true,
    }),
    [95, 115, 135].map((x) => arrow(x, 50, x, 168, { part: "light" })),
    text(50, 80, "mask", { part: "light", small: true }),
  ]),
  slice(245, "etch", "etch", [
    path("M245 200H305V220H245zM375 200H435V220H375z", { part: "etch" }),
    path("M245 176H305V200H245zM375 176H435V200H375z", {
      part: "etch",
      tone: "action",
    }),
    text(340, 146, "window", { part: "etch", small: true }),
    arrow(340, 162, 340, 208, { part: "etch" }),
  ]),
  slice(470, "dope", "dope", [
    path("M470 200H530V220H470zM600 200H660V220H600z", { part: "dope" }),
    path("M530 220C530 264 600 264 600 220z", {
      part: "dope",
      tone: "action",
      fill: true,
    }),
    [545, 565, 585].map((x) => arrow(x, 140, x, 208, { part: "dope" })),
    text(565, 112, "phosphorus", { part: "dope", small: true }),
  ]),
];

const energy: Graph = {
  at: [110, 40, 490, 330],
  x: [0, 12],
  y: [-2.6, 2.8],
};
const spot = placeIn(energy);
/** 2.3 eV over Planck's constant, in units of 10^14 Hz. */
const threshold = 2.3 / 0.41357;

/** A solar cell from the side, with a load beside it. */
const cell: Draw = [
  path("M60 150H440V190H60z", { part: "n" }),
  path("M60 190H440V310H60z", { part: "p" }),
  path("M60 310H440V324H60z", { part: "metal", fill: true }),
  [100, 220, 340].map((x) =>
    path(`M${x} 138h50v12h-50z`, { part: "metal", fill: true }),
  ),
  path("M60 180H440M60 214H440", {
    part: "field",
    dashed: true,
    tone: "action",
  }),
  text(84, 252, "p", { part: "p" }),
  text(38, 170, "n", { part: "n", at: "end" }),
  photon(190, 60, 190, 186, { part: "light", tone: "action" }, 5, 8),
  photon(310, 60, 310, 186, { part: "light", tone: "action" }, 5, 8),
  text(250, 34, "sunlight", { part: "light", tone: "action" }),
  electron(208, 200, { part: "pair", tone: "action" }),
  hole(172, 200, { part: "pair", tone: "action" }),
  arrow(226, 196, 226, 160, { part: "pair", tone: "action" }),
  arrow(156, 204, 156, 262, { part: "pair", tone: "action" }),
  path("M365 138V100H580V130M250 324V372H580V290", { part: "load" }),
  resistor(580, 130, 160, "load", { down: true, part: "load" }),
  path("M250 372H580V100H365", { part: "flow", only: true, moves: true }),
];

const curve: Graph = {
  at: [90, 50, 500, 280],
  x: [0, 0.68],
  y: [0, 3.5],
  xName: "V (V)",
  yName: "I (A)",
  xMarks: [
    [0.2, "0.2"],
    [0.4, "0.4"],
  ],
  yMarks: [
    [1, "1"],
    [2, "2"],
    [3, "3"],
  ],
};
const mark = placeIn(curve);
const top = best(1);
const [topX, topY] = mark(top.volts, top.amps);
const [zeroX, zeroY] = mark(0, 0);

const lesson: Lesson = {
  id: "ic-photovoltaics",
  course: "Phy 1127",
  title: "Integrated circuits and solar cells",
  topics: ["IC", "Photoelectric effect and Photovoltaics."],
  asked:
    "The bank has no question of this course. From the syllabus, expect the steps of making an IC, Einstein's photoelectric equation with numbers, and how a solar cell works, for 3 to 6 marks.",
  recap: "write",
  stages: {
    chip: {
      label:
        "An integrated circuit from above. A small chip of silicon lies in the middle of its package. Thin bond wires lead from the chip to eight pins.",
      draw: chip,
    },
    making: {
      label:
        "Three steps on a slice of silicon. Light falls through a mask onto a light sensitive layer. Etching opens a window in the oxide. Phosphorus enters through the window and makes an n type region.",
      draw: making,
    },
    steps: {
      steps: [
        "Cut a pure crystal into thin wafers",
        "Grow a layer of oxide on it",
        "Coat it, and shine light through a mask",
        "Etch windows into the oxide",
        "Dope through the windows",
        "Repeat for each layer, then add metal lines",
        "Test, cut into chips, and pack",
      ],
    },
    scale: {
      head: ["Name", "Gates, about", "Example"],
      rows: [
        ["SSI", "up to 30", "a few logic gates"],
        ["MSI", "30 to 300", "counter"],
        ["LSI", "300 to 3000", "early memory"],
        ["VLSI", "many more", "processor"],
      ],
    },
    metal: {
      label:
        "A metal plate. A photon hits it, and an electron leaves with the energy that is left after the work function.",
      draw: [
        path("M60 250H620V330H60z", { part: "plate" }),
        text(340, 292, "metal", { part: "plate" }),
        photon(120, 70, 300, 240, { part: "photon", tone: "action" }, 6, 10),
        text(150, 180, "hf", { part: "photon", tone: "action", at: "end" }),
        electron(318, 236, { part: "electron" }),
        arrow(328, 226, 480, 100, { part: "electron" }),
        text(500, 90, "K_{max}", { part: "electron", at: "start" }),
        path("M560 330V250m-6 11l6 -11l6 11", { part: "work" }),
        text(580, 220, "φ", { part: "work" }),
      ],
    },
    line: {
      label:
        "The largest energy of the electrons against the frequency of the light, for sodium. A straight line that starts at zero at the threshold frequency and would meet the energy axis at minus the work function.",
      draw: [
        graph({
          ...energy,
          yName: "K_{max} (eV)",
          xMarks: [[10, "10"]],
          yMarks: [
            [-2.3, "−φ"],
            [2, "2"],
          ],
          curves: [
            {
              f: (f) => 0.41357 * f - 2.3,
              from: threshold,
              part: "line",
              tone: "action",
            },
            {
              f: (f) => 0.41357 * f - 2.3,
              to: threshold,
              part: "back",
              dashed: true,
              tone: "action",
            },
          ],
        }),
        dot(...spot(threshold, 0), { part: "start" }),
        text(spot(threshold, 0)[0] - 10, spot(0, 0)[1] - 30, "f_0", {
          part: "start",
          at: "end",
        }),
        text(600, spot(0, 0)[1] + 64, "f (10^{14} Hz)", { at: "end" }),
        text(530, 72, "slope h", { part: "line", tone: "action", at: "end" }),
      ],
    },
    cell: {
      label:
        "A solar cell from the side. A thin n layer lies on a thick p layer. Light passes between the metal fingers and frees an electron and a hole near the junction. The field sends the electron up and the hole down, and a load is connected between top and bottom.",
      draw: cell,
    },
    curve: {
      label:
        "Current against voltage of a solar cell in full sun. It is nearly flat at 3 amperes, and falls to zero at 0.6 volts. The largest rectangle under the curve has its corner at 0.51 volts and 2.8 amperes.",
      draw: [
        graph({
          ...curve,
          curves: [{ f: solar(1), to: 0.6001, part: "iv", tone: "action" }],
        }),
        path(`M${zeroX} ${topY}H${topX}V${zeroY}`, {
          part: "mpp",
          dashed: true,
        }),
        dot(topX, topY, { part: "mpp", tone: "action" }),
        text(topX + 18, topY - 22, "MPP", { part: "mpp", at: "start" }),
        text(zeroX + 100, mark(0, 2.35)[1], "I_{sc} = 3 A", {
          part: "isc",
          tone: "action",
        }),
        dot(zeroX, mark(0, 3)[1], { part: "isc", tone: "action" }),
        dot(mark(0.6, 0)[0], zeroY, { part: "voc", tone: "action" }),
        text(mark(0.6, 0)[0], zeroY + 66, "V_{oc} = 0.6 V", {
          part: "voc",
          tone: "action",
        }),
      ],
    },
    compare: {
      head: ["", "Photoelectric", "Photovoltaic"],
      rows: [
        ["Where", "metal in a vacuum", "p-n junction"],
        ["The electron", "leaves the metal", "stays inside"],
        ["Needs", "$hf > \\phi$", "$hf > E_g$"],
        ["Gives", "a current in a tube", "a voltage"],
        ["Used in", "photo tubes", "solar cells"],
      ],
    },
    write: {
      steps: [
        "IC: all parts and their wiring on one piece of silicon",
        "Oxide, light and mask, etching, doping, metal",
        "$K_{max} = hf - \\phi$, $f_0 = \\phi/h$",
        "Solar cell: light makes pairs, the field parts them",
        "$\\eta = \\dfrac{V_mI_m}{P_{light}}$",
      ],
    },
  },
  scenes: [
    {
      id: "chip",
      title: "A whole circuit on one chip",
      lines: [
        {
          say: "Open a black IC, and you find a chip of silicon, a few millimetres wide. Transistors, resistors and their wiring are all in it.",
          cue: "chip:die,package",
        },
        {
          say: "Fine wires lead from the chip to the pins. That is an integrated circuit.",
          cue: "chip:wires,pins,die",
        },
        {
          say: "Compared with single parts it is small, cheap, fast and reliable, because there are hardly any joints. But big capacitors and coils don't fit.",
          cue: "chip",
        },
        {
          say: "By the number of gates we speak of small, medium, large and very large scale integration.",
          cue: "scale",
        },
      ],
    },
    {
      id: "making",
      title: "How it is made",
      lines: [
        {
          say: "A slice of silicon gets a skin of oxide and a coat that light can change. Light falls through a mask, like a photo.",
          cue: "making:light",
        },
        {
          say: "Then the coat is washed off where the light was, and the oxide below is etched away. Now there is a window.",
          cue: "making:etch",
        },
        {
          say: "Through the window, atoms such as phosphorus enter the silicon. So this spot, and only this one, becomes n type.",
          cue: "making:dope",
        },
        {
          say: "Repeat this many times for all the layers, add metal lines, test, cut and pack. Thousands of chips are made at once.",
          cue: "steps",
        },
      ],
      stop: {
        question: "What is the mask for?",
        choices: [
          "It keeps dust away from the finished chip",
          "It carries the current between the transistors",
          "It decides where light reaches the coat, and so where doping goes",
          "It holds the bond wires in place",
        ],
        answer: 2,
        because:
          "The pattern of the mask becomes the pattern of the windows, and through these the silicon is doped.",
      },
    },
    {
      id: "photo",
      title: "Light throws electrons out",
      lines: [
        {
          say: "Light can also free electrons. On a clean metal, one photon gives all its energy to one electron.",
          cue: "metal:photon,electron",
        },
        {
          say: "Getting out costs energy: the work function phi. What is left is the energy of motion. This is Einstein's equation.",
          text: "Getting out costs energy: the work function $\\phi$. What is left is the energy of motion. This is Einstein's equation.",
          cue: "metal:work,electron",
          formula: "K_{max} = hf - \\phi",
        },
        {
          say: "Below the threshold frequency nothing comes out, however bright the light is. More light means more electrons, not faster ones.",
          cue: "line:start,line,back",
          formula: "f_0 = \\dfrac{\\phi}{h}",
        },
        {
          say: "Violet light of four hundred nanometres has three point one electron volts. In sodium, two point three of them are spent.",
          text: "Violet light of 400 nm has 3.1 eV. In sodium, 2.3 eV of them are spent.",
          cue: "metal:photon,work,electron",
          formula: "\\dfrac{1240}{400} - 2.3 = 0.8\\text{ eV}",
        },
      ],
      stop: {
        question:
          "You double the brightness of a lamp, without changing its colour. What happens to the electrons of the photoelectric effect?",
        choices: [
          "They leave with twice the energy",
          "They leave with half the energy",
          "Nothing changes at all",
          "Twice as many leave, with the same energy",
        ],
        answer: 3,
        because:
          "Brighter means more photons of the same $hf$. Each one still frees one electron with $hf - \\phi$ at most.",
      },
    },
    {
      id: "cell",
      title: "A battery made of light",
      lines: [
        {
          say: "In a solar cell the electron doesn't leave the crystal. Light only has to lift it over the gap, and a hole stays behind.",
          cue: "cell:light,pair",
          formula: "hf > E_g",
        },
        {
          say: "The junction has a field built in. It sends the electron to the n side and the hole to the p side, before they meet again.",
          cue: "cell:field,pair,n,p",
        },
        {
          say: "So the top becomes minus and the bottom plus. Connect a load, and a current flows.",
          cue: "cell:load,flow",
          formula: "",
        },
        {
          say: "Shorted, this cell gives three amperes, but no voltage. Open, it gives zero point six volts, but no current.",
          cue: "curve:isc,voc,iv",
        },
        {
          say: "The most power lies at the bend, the maximum power point. How well the rectangle fills the curve is the fill factor.",
          cue: "curve:mpp",
          formula: "FF = \\dfrac{V_mI_m}{V_{oc}I_{sc}} \\approx 0.8",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For the IC: what it is, why it is better than single parts, and the steps in their order.",
          cue: "write:2",
        },
        {
          say: "For the photoelectric effect: one photon, one electron, Einstein's equation and the threshold.",
          cue: "write:3",
        },
        {
          say: "For the solar cell: a pair by light, parted by the field of the junction. Draw the cell, its curve, and give the efficiency.",
          cue: "write:5",
        },
        {
          say: "And keep the two effects apart.",
          cue: "compare",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wave = rand.of([310, 400, 248]);
    const [metal, work] = rand.of([
      ["Sodium", 2.3],
      ["Potassium", 2.2],
      ["Caesium", 2.1],
    ] as const);
    const cost = rand.of([2.48, 3.1, 4.13]);
    const [vm, im, area] = rand.of([
      [0.5, 3, 100],
      [0.5, 3.4, 100],
      [0.52, 5, 156],
    ]);
    const cells = rand.of([36, 60, 72]);
    return [
      number(
        `${metal} has a work function of ${work} eV. Light of ${wave} nm falls on it. What is the largest energy of the electrons, in eV? Use $E = 1240/\\lambda$.`,
        1240 / wave - work,
        "eV",
        `The photon has $1240/${wave} = ${tidy(1240 / wave)}$ eV. After $\\phi$, ${tidy(1240 / wave - work)} eV are left.`,
      ),
      number(
        `The work function of a metal is ${cost} eV. What is the longest wavelength that still frees electrons, in nm?`,
        1240 / cost,
        "nm",
        `At the threshold $hf = \\phi$, so $\\lambda_0 = 1240/${cost} = ${tidy(1240 / cost, 0)}$ nm.`,
      ),
      number(
        `A solar cell of ${area} cm² gives ${im} A at ${vm} V in sunlight of 1000 W/m². What is its efficiency in percent?`,
        (vm * im * 100) / (area / 10),
        "%",
        `Out: $${vm} \\times ${im} = ${tidy(vm * im)}$ W. In: $1000 \\times ${area / 10000} = ${area / 10}$ W. That is ${tidy((vm * im * 100) / (area / 10), 1)}%.`,
      ),
      number(
        `A solar module has ${cells} cells in series. Each gives 0.5 V at its best point. What is the voltage of the module?`,
        cells * 0.5,
        "V",
        `In series the voltages add: $${cells} \\times 0.5 = ${cells * 0.5}$ V. The current is that of one cell.`,
      ),
      order(
        rand,
        "Put the steps of making an n type region in order.",
        [
          "Grow oxide on the wafer",
          "Coat it with a layer that light can change",
          "Shine light through the mask",
          "Etch a window into the oxide",
          "Let phosphorus enter through the window",
        ],
        "The oxide protects the silicon. Only where a window was made can the doping get in.",
      ),
      sort(
        rand,
        "Photoelectric or photovoltaic?",
        {
          Photoelectric: [
            "Electrons leave the material",
            "The work function decides",
          ],
          Photovoltaic: [
            "Electrons and holes stay inside",
            "The band gap decides",
            "Works in a p-n junction",
          ],
        },
        "Both start with one photon and one electron. In a solar cell the electron only has to change its band.",
      ),
      choice(
        rand,
        "A solar cell of silicon doesn't use infrared light of 1500 nm. Why?",
        [
          "Its photons have less energy than the gap",
          "Its photons are reflected by the metal fingers",
          "Its photons only free holes and no electrons",
          "Its photons have too much energy for the gap",
        ],
        "$1240/1500 = 0.83$ eV, but the gap of silicon is 1.1 eV. So this light passes through.",
      ),
    ];
  },
  written: [
    (rand) => {
      const wave = rand.of([248, 310, 400]);
      const phi = rand.of([2.1, 2.3]);
      const left = 1240 / wave - phi;
      return {
        ask: `State Einstein's photoelectric equation and explain it. Light of ${wave} nm falls on a metal with a work function of ${phi} eV. Find the largest energy of the electrons and the threshold frequency. Take $h = 4.14\\times 10^{-15}$ eV s.`,
        guide: [
          [
            2,
            "One photon gives its energy $hf$ to one electron. $\\phi$ is spent to leave the metal, the rest is $K_{max} = hf - \\phi$",
          ],
          [1, `$hf = 1240/${wave} = ${tidy(1240 / wave)}$ eV`],
          [1, `$K_{max} = ${tidy(1240 / wave)} - ${phi} = ${tidy(left)}$ eV`],
          [
            1,
            `$f_0 = \\phi/h = ${phi}/(4.14\\times 10^{-15}) = ${tidy(phi / 0.414, 2)}\\times 10^{14}$ Hz`,
          ],
        ],
      };
    },
    () => ({
      ask: "Explain with a diagram how a solar cell makes a voltage from light. Sketch its current against its voltage and mark the point of largest power.",
      guide: [
        [
          2,
          "The diagram: a thin n layer on a p layer, metal contacts, light coming from the n side, and the load",
        ],
        [
          1,
          "A photon with $hf > E_g$ makes an electron and a hole near the junction",
        ],
        [
          1,
          "The field of the junction sends the electron to n and the hole to p, so n becomes minus and p plus",
        ],
        [
          1,
          "The curve from $I_{sc}$ to $V_{oc}$, with the maximum power point at its bend",
        ],
      ],
      figure: {
        label: "A solar cell from the side with a load.",
        draw: cell,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
