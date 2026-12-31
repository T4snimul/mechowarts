import { arrow, circle, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { charge, power, tidy } from "./parts-phy-a";

const K = 9e9;
const EPS0 = 8.85e-12;

/** A tilted area in a uniform field, with its normal and the angle between. */
const flux = [
  path("M255 142L345 102L425 258L335 298z", { part: "area" }),
  arrow(40, 118, 640, 118, { part: "field", tone: "action" }),
  arrow(40, 200, 640, 200, { part: "field", tone: "action" }),
  arrow(40, 282, 640, 282, { part: "field", tone: "action" }),
  arrow(340, 200, 473, 72, { part: "normal area" }),
  path("M416 200A76 76 0 0 0 395 147", { part: "normal area" }),
  text(444, 164, "θ", { part: "normal area" }),
  text(500, 58, "n", { part: "normal area" }),
  text(302, 334, "A", { part: "area" }),
  text(70, 78, "E", { part: "field", tone: "action" }),
];

/** A closed surface round a positive charge, with lines leaving it. */
const gauss = [
  circle(340, 200, 110, [], { part: "surface", dashed: true }),
  charge(340, 200, true, { part: "charge" }),
  [30, 90, 150, 210, 270, 330].map((angle) => {
    const [x, y] = [
      Math.cos((angle * Math.PI) / 180),
      -Math.sin((angle * Math.PI) / 180),
    ];
    return arrow(340 + 32 * x, 200 + 32 * y, 340 + 160 * x, 200 + 160 * y, {
      part: "field",
      tone: "action",
    });
  }),
  text(373, 144, "q", { part: "charge" }),
  text(430, 78, "S", { part: "surface" }),
];

/** The same surface with its charge outside: each line goes in and out. */
const outside = [
  circle(420, 200, 110, [], { part: "surface", dashed: true }),
  charge(110, 200, true, { part: "charge" }),
  [-12, 0, 12].map((angle) => {
    const slope = Math.tan((angle * Math.PI) / 180);
    return arrow(144, 200 + 34 * slope, 620, 200 + 510 * slope, {
      part: "field",
      tone: "action",
    });
  }),
  text(110, 146, "q", { part: "charge" }),
  text(420, 62, "S", { part: "surface" }),
];

/** A cylinder round a long line charge. */
const line = [
  path("M340 14V400", { part: "wire" }),
  path("M200 110a140 22 0 1 0 280 0a140 22 0 1 0 -280 0", {
    part: "cyl",
    dashed: true,
  }),
  path("M200 320a140 22 0 1 0 280 0a140 22 0 1 0 -280 0", {
    part: "cyl",
    dashed: true,
  }),
  path("M200 110V320M480 110V320", { part: "cyl", dashed: true }),
  path("M340 320H480", { part: "cyl" }),
  arrow(322, 215, 130, 215, { part: "radial", tone: "action" }),
  arrow(358, 215, 550, 215, { part: "radial", tone: "action" }),
  text(568, 215, "E", { part: "radial", tone: "action", at: "start" }),
  text(366, 40, "λ", { part: "wire" }),
  text(416, 374, "r", { part: "cyl" }),
  text(508, 276, "l", { part: "cyl" }),
];

const lesson: Lesson = {
  id: "gauss-law",
  course: "Phy 1127",
  title: "Electric flux and Gauss's law",
  topics: ["Electric flux and Gauss’s law", "Application of Gauss’s law"],
  asked:
    "The bank has no question of this course. From the syllabus, Gauss's law is asked as a statement with one application or a flux calculation, for 3 to 5 marks.",
  recap: "write",
  stages: {
    flux: {
      label:
        "A tilted flat area A in a uniform electric field E that points to the right. The normal n of the area makes an angle theta with the field.",
      draw: flux,
    },
    gauss: {
      label:
        "A dashed closed surface S around a positive charge q. Six field arrows leave the charge and cross the surface outward.",
      draw: gauss,
    },
    outside: {
      label:
        "A dashed closed surface S with a positive charge q outside it, on the left. Three field lines of the charge enter the surface on one side and leave it on the other.",
      draw: outside,
    },
    line: {
      label:
        "A long straight charged wire with a dashed cylinder of radius r and length l round it. Arrows of field E point straight out from the sides.",
      draw: line,
    },
    cases: {
      head: ["Shape", "Field $E$"],
      rows: [
        ["Point charge, or outside a sphere", "$kq/r^2$"],
        ["Inside a hollow sphere", "$0$"],
        [
          "Infinite line charge $\\lambda$",
          "$\\lambda/(2\\pi\\varepsilon_0 r)$",
        ],
        ["Infinite sheet $\\sigma$", "$\\sigma/(2\\varepsilon_0)$"],
        ["Just outside a conductor", "$\\sigma/\\varepsilon_0$"],
      ],
    },
    write: {
      steps: [
        "Choose a closed surface that fits the symmetry",
        "Find the charge $q_{enc}$ inside it",
        "Write the flux through it, such as $EA$ or $E(2\\pi rl)$",
        "Set the flux equal to $q_{enc}/\\varepsilon_0$",
        "Solve for $E$ and give its direction",
      ],
    },
  },
  scenes: [
    {
      id: "flux",
      title: "Electric flux",
      lines: [
        {
          say: "The electric field is the force on each coulomb of positive charge. Field lines show its direction.",
          cue: "flux:field",
          formula: "\\vec{E} = \\dfrac{\\vec{F}}{q}",
        },
        {
          say: "Imagine a flat area in a uniform electric field. The flux is a count of the field lines that pass through it.",
          cue: "flux:area",
          formula: "\\Phi = EA\\cos\\theta",
        },
        {
          say: "Flux is field times area, times the cosine of the angle between the field and the normal to the area. The normal is at right angles to the area.",
          cue: "flux:field,normal",
          formula: "\\Phi = \\vec{E}\\cdot\\vec{A} = EA\\cos\\theta",
        },
        {
          say: "Its unit is newton metre squared per coulomb. If the area is edge on to the field, no lines cross it and the flux is zero.",
          cue: "flux:area",
          formula: "\\Phi = 0 \\;\\text{when}\\; \\theta = 90^\\circ",
        },
        {
          say: "For a curved surface, cut it into small pieces and add the flux of every piece. That is a surface integral.",
          cue: "flux",
          formula: "\\Phi = \\int \\vec{E}\\cdot d\\vec{A}",
        },
      ],
      stop: {
        question:
          "A uniform field of 200 N/C passes through an area of 0.50 m² at 60° to the normal. What is the flux?",
        say: "A uniform field of two hundred newtons per coulomb passes through an area of half a square metre, at sixty degrees to the normal. What is the flux?",
        choices: ["50 N m²/C", "87 N m²/C", "100 N m²/C", "25 N m²/C"],
        answer: 0,
        because:
          "$\\Phi = EA\\cos\\theta = 200 \\times 0.50 \\times \\cos 60^\\circ = 50$ N m²/C. An angle measured from the area, and not from its normal, gives the wrong 87.",
      },
    },
    {
      id: "gauss",
      title: "Gauss's law",
      lines: [
        {
          say: "Now close the surface around a charge. Every line that leaves the charge must cross the surface once.",
          cue: "gauss:charge,field",
          formula: "\\Phi = \\oint \\vec{E}\\cdot d\\vec{A}",
        },
        {
          say: "Gauss's law says the total outward flux through any closed surface is the enclosed charge divided by epsilon nought.",
          cue: "gauss:surface,field",
          formula: "\\Phi = \\dfrac{q_{enc}}{\\varepsilon_0}",
        },
        {
          say: "The shape or size of the surface does not matter. Only the charge inside counts.",
          cue: "gauss:surface",
          formula: "\\Phi = \\dfrac{q_{enc}}{\\varepsilon_0}",
        },
        {
          say: "A charge outside sends lines in and out again, so its net contribution is zero.",
          cue: "outside",
          formula: "\\Phi_{outside} = 0",
        },
        {
          say: "Here epsilon nought is about eight point eight five times ten to the minus twelve farads per metre.",
          cue: "gauss:surface",
          formula:
            "\\varepsilon_0 \\approx 8.85 \\times 10^{-12}\\;\\text{F/m}",
        },
      ],
      stop: {
        question:
          "A closed surface encloses $+5.0$ μC and $-2.0$ μC. What is the net outward flux?",
        say: "A closed surface encloses plus five and minus two microcoulombs. What is the net outward flux?",
        choices: [
          "$3.4 \\times 10^5$ N m²/C",
          "$5.6 \\times 10^5$ N m²/C",
          "$2.3 \\times 10^5$ N m²/C",
          "Zero",
        ],
        answer: 0,
        because:
          "Only the net enclosed charge counts: $q_{enc} = +3.0$ μC. $\\Phi = 3.0 \\times 10^{-6}/8.85 \\times 10^{-12} = 3.4 \\times 10^5$ N m²/C.",
      },
    },
    {
      id: "applications",
      title: "Using Gauss's law",
      lines: [
        {
          say: "Gauss's law is useful when the field has symmetry. Around a long straight wire, choose a cylinder with the wire as its axis.",
          cue: "line:wire,cyl",
          formula: "",
        },
        {
          say: "The field is the same all round the curved side and points straight out. So the flux is E times two pi r l.",
          cue: "line:radial,cyl",
          formula: "\\Phi = E(2\\pi rl)",
        },
        {
          say: "The charge inside that length l is lambda times l. Put the two together and cancel l to get the field of a line charge.",
          cue: "line:radial,wire",
          formula: "E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}",
        },
        {
          say: "For a large flat sheet, a small box gives E equals sigma over two epsilon nought. Just outside a conductor it is sigma over epsilon nought.",
          cue: "cases:5",
          formula: "E = \\dfrac{\\sigma}{2\\varepsilon_0}",
        },
        {
          say: "Inside a hollow conductor or a uniformly charged shell the enclosed charge is zero, so the field is zero.",
          cue: "cases:2",
          formula: "E_{inside} = 0",
        },
      ],
      stop: {
        question:
          "An infinite line charge has $\\lambda = 2.0$ μC/m. What is $E$ at 10 cm from it?",
        say: "An infinite line charge has lambda equal to two microcoulombs per metre. What is the field at ten centimetres from it?",
        choices: [
          "$3.6 \\times 10^5$ N/C",
          "$1.8 \\times 10^5$ N/C",
          "$7.2 \\times 10^5$ N/C",
          "$3.6 \\times 10^4$ N/C",
        ],
        answer: 0,
        because:
          "$E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} = \\dfrac{2k\\lambda}{r} = \\dfrac{2 \\times 9 \\times 10^9 \\times 2 \\times 10^{-6}}{0.10} = 3.6 \\times 10^5$ N/C.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In an exam, start from Gauss's law and say which closed surface you choose, and why.",
          cue: "write:1",
        },
        {
          say: "Then find the charge inside that surface. Charges outside do not count.",
          cue: "write:2",
        },
        {
          say: "Write the flux as field times area. Use the symmetry so the field is constant and parallel to the area vector.",
          cue: "write:3",
        },
        {
          say: "Equate the flux to the enclosed charge over epsilon nought.",
          cue: "write:4",
        },
        {
          say: "Solve for the field and state its direction. For a conductor, say which charge is enclosed.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const E = rand.of([100, 200, 300, 400]);
    const A = rand.of([0.2, 0.4, 0.5, 1.0]);
    const theta = rand.of([0, 60]);
    const phi = E * A * Math.cos((theta * Math.PI) / 180);
    const flux = rand.of([1e5, 2e5, 4e5, 5e5]);
    const enclosed = (EPS0 * flux) / 1e-6;
    const lambda = rand.of([1, 2, 3, 4]);
    const r = rand.of([10, 20, 25, 50]);
    const lineE = (2 * K * lambda * 1e-6) / (r / 100);
    const sigma = rand.of([1, 2, 3, 4, 5]);
    const sheetE = (sigma * 1e-6) / (2 * EPS0);
    return [
      number(
        `A uniform field of ${E} N/C passes through an area of ${A} m². The field makes an angle of ${theta}° with the normal to the area. What is the flux, in N m²/C?`,
        tidy(phi, 2),
        "N m²/C",
        `$\\Phi = EA\\cos\\theta = ${E} \\times ${A} \\times \\cos ${theta}^\\circ = ${tidy(phi, 2)}$ N m²/C.`,
      ),
      number(
        `A closed surface has a net outward electric flux of $${flux / 1e5} \\times 10^5$ N m²/C. How much charge is enclosed, in μC?`,
        tidy(enclosed, 3),
        "μC",
        `$q_{enc} = \\varepsilon_0 \\Phi = 8.85 \\times 10^{-12} \\times ${flux / 1e5} \\times 10^5 = ${tidy(enclosed, 3)} \\times 10^{-6}$ C $= ${tidy(enclosed, 3)}$ μC.`,
      ),
      number(
        `An infinite line charge has $\\lambda = ${lambda}$ μC/m. What is the electric field at ${r} cm from the line, in kN/C?`,
        tidy(lineE / 1000, 2),
        "kN/C",
        `$E = \\dfrac{2k\\lambda}{r} = \\dfrac{2 \\times 9 \\times 10^9 \\times ${lambda} \\times 10^{-6}}{${r / 100}} = ${tidy(lineE / 1000, 2)}$ kN/C.`,
      ),
      number(
        `An infinite sheet has a surface charge density of ${sigma} μC/m². What is the field near it, in kN/C?`,
        tidy(sheetE / 1000, 2),
        "kN/C",
        `$E = \\dfrac{\\sigma}{2\\varepsilon_0} = \\dfrac{${sigma} \\times 10^{-6}}{2 \\times 8.85 \\times 10^{-12}} = ${tidy(sheetE / 1000, 2)}$ kN/C.`,
      ),
      choice(
        rand,
        "A point charge is inside a Gaussian sphere. The sphere is replaced by a much larger cube around the same charge. What happens to the net flux?",
        [
          "It stays the same",
          "It becomes smaller",
          "It becomes larger",
          "It becomes zero",
        ],
        "Gauss's law gives $\\Phi = q_{enc}/\\varepsilon_0$. Only the enclosed charge matters, not the shape or size of the surface.",
      ),
      order(
        rand,
        "Put the steps for using Gauss's law in order.",
        [
          "See which symmetry the charge has",
          "Choose a closed surface that fits this symmetry",
          "Write the flux through this surface in terms of E",
          "Set this flux equal to the enclosed charge over epsilon nought",
          "Solve for E and give its direction",
        ],
        "The closed surface is chosen so the flux is simply field times area, or zero on faces that lie along the field.",
      ),
      sort(
        rand,
        "How does the electric field depend on distance in each case?",
        {
          "One over r squared": [
            "A point charge",
            "Outside a uniformly charged sphere",
          ],
          "One over r": [
            "A long straight line charge",
            "Outside a long charged cylinder",
          ],
          Constant: ["An infinite uniformly charged sheet"],
        },
        "Each comes from Gauss's law with a different symmetric surface. A sheet gives a field that does not depend on distance.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "State Gauss's law. Use it to derive the electric field at distance $r$ from an infinite straight line charge of charge per unit length $\\lambda$. Hence find the field at 20 cm when $\\lambda = 4.0$ μC/m.",
      guide: [
        [
          1,
          "Statement: the total outward flux through any closed surface is $q_{enc}/\\varepsilon_0$",
        ],
        [
          1,
          "Choose a coaxial cylinder of radius $r$ and length $l$; flux is zero through the two flat ends",
        ],
        [1, "Flux through the curved side: $\\Phi = E(2\\pi rl)$"],
        [
          1,
          "Enclosed charge: $q_{enc} = \\lambda l$, so $E(2\\pi rl) = \\lambda l/\\varepsilon_0$",
        ],
        [
          1,
          "$E = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r} = \\dfrac{2k\\lambda}{r}$, directed radially outward for positive $\\lambda$",
        ],
        [
          1,
          "At $r = 0.20$ m: $E = \\dfrac{2 \\times 9 \\times 10^9 \\times 4.0 \\times 10^{-6}}{0.20} = 3.6 \\times 10^5$ N/C",
        ],
      ],
    }),
    (rand) => {
      const E = rand.of([150, 200, 250, 400]);
      const A = rand.of([0.2, 0.4, 0.5]);
      const theta = rand.of([0, 60]);
      const phi = E * A * Math.cos((theta * Math.PI) / 180);
      const q = rand.of([1, 2, 3, 4]);
      return {
        ask: `A uniform electric field of ${E} N/C passes through a flat area of ${A} m² whose normal makes an angle of ${theta}° with the field. Find the flux. A closed surface in the same field encloses no charge: what is its net flux? If it encloses ${q}.0 μC, what is its net outward flux?`,
        guide: [
          [
            1,
            "$\\Phi = EA\\cos\\theta = " +
              E +
              " \\times " +
              A +
              " \\times \\cos " +
              theta +
              "^\\circ = " +
              tidy(phi, 2) +
              "$ N m²/C",
          ],
          [
            1,
            "For a closed surface with no enclosed charge, the net flux is zero",
          ],
          [1, "Lines entering balance lines leaving"],
          [
            1,
            "$q_{enc} = " +
              q +
              ".0 \\times 10^{-6}$ C gives $\\Phi = q_{enc}/\\varepsilon_0$",
          ],
          [1, "$\\Phi = " + power((q * 1e-6) / EPS0) + "$ N m²/C, outward"],
        ],
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
