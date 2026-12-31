import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { level, rx, tidy } from "./parts-chem1127-c";

/** Steel with a coating that has a scratch, and a drop of water on it. */
const scratched = (x: number, name: string, part: string): Draw => [
  path(
    `M${x} 210H${x + 110}V240H${x}zM${x + 290} 210H${x + 180}V240H${x + 290}z`,
    {
      part,
    },
  ),
  path(`M${x + 46} 209Q${x + 145} 40 ${x + 244} 209`, { part }),
  text(x + 18, 176, name, { part }),
  text(x + 145, 390, "steel", { part }),
];

/** Two rough faces with a gap between them. */
const face = (x: number, y: number, up: boolean, part: string) =>
  path(
    `M${x} ${up ? y - 90 : y + 90}V${y}` +
      Array.from(
        { length: 9 },
        (_, i) => `l${13} ${i % 2 ? 12 : -12}l${13} ${i % 2 ? -12 : 12}`,
      ).join("") +
      `V${up ? y - 90 : y + 90}`,
    { part },
  );

const lesson: Lesson = {
  id: "coatings-lasers",
  course: "Chem 1127",
  title: "Coatings, lubricants and the chemistry of lasers",
  topics: ["Coating materials and Lubricants Chemistry of Lasers"],
  asked:
    "No paper in the bank asks for it, so this is as deep as 3 to 5 marks: one picture and the main facts for each of the three.",
  recap: "write",
  stages: {
    paint: {
      head: ["Part of paint", "Example", "What it does"],
      rows: [
        ["Pigment", "$\\mathrm{TiO_2}$, iron oxide", "colour, hides the metal"],
        ["Binder", "linseed oil, epoxy", "hardens to the film"],
        ["Thinner", "turpentine", "makes it flow, then dries off"],
        ["Drier", "cobalt salts", "hardens the oil faster"],
      ],
    },
    scratch: {
      label:
        "Two steel plates with a scratch through the coating and a drop of water on it. Left, coated with zinc: electrons go from the zinc into the steel, and the zinc dissolves. Right, coated with tin: electrons go from the steel into the tin, and the steel gets a deep pit.",
      draw: [
        scratched(30, "zinc", "zinc"),
        scratched(360, "tin", "tin"),
        path("M30 240H320V360H30z", { part: "zinc" }),
        path("M360 240H470Q505 330 540 240H650V360H360z", { part: "tin" }),
        path("M100 226Q120 296 166 256M150.7 257.5L166 256L159.7 270", {
          part: "zinc",
          tone: "action",
        }),
        text(118, 306, "e^−", { part: "zinc", tone: "action" }),
        text(175, 180, "Zn^{2+}", { part: "zinc", tone: "action" }),
        path("M540 290Q590 290 592 232M583.5 246L592 232L600 247", {
          part: "tin",
          tone: "action",
        }),
        text(616, 290, "e^−", { part: "tin", tone: "action" }),
        text(505, 180, "Fe^{2+}", { part: "tin", tone: "action" }),
        text(175, 70, "zinc dies first", { part: "zinc" }),
        text(505, 70, "steel is eaten", { part: "tin" }),
      ],
    },
    films: {
      label:
        "Two pairs of rough metal faces. On the left a thick film of oil keeps them apart. On the right they nearly touch, and only a thin layer of molecules clings to each face.",
      draw: [
        face(40, 130, true, "thick"),
        face(40, 260, false, "thick"),
        [172, 195, 218].map((y) =>
          arrow(90, y, 90 + (y - 140) * 1.8, y, {
            part: "thick",
            tone: "action",
          }),
        ),
        text(157, 70, "moves", { part: "thick" }),
        text(157, 396, "thick film", { part: "thick" }),
        face(390, 170, true, "thin"),
        face(390, 220, false, "thin"),
        Array.from({ length: 9 }, (_, i) => [
          path(`M${404 + i * 26} 172v14M${404 + i * 26} 218v-14`, {
            part: "thin",
            tone: "action",
          }),
        ]),
        text(507, 110, "heavy load", { part: "thin" }),
        text(507, 396, "thin film", { part: "thin" }),
      ],
    },
    lubricants: {
      head: ["Kind", "Example", "Where"],
      rows: [
        ["Liquid", "mineral oil", "engines, bearings"],
        ["Semi-solid", "grease: oil in soap", "where oil runs away"],
        [
          "Solid",
          "graphite, $\\mathrm{MoS_2}$",
          "very hot, heavy load; $\\mathrm{MoS_2}$ also in vacuum",
        ],
      ],
    },
    levels: {
      label:
        "Energy levels in ruby. Green light lifts electrons from the ground level to a broad upper band. They drop fast to a level in the middle and wait there. From there they fall back together, and give red light of 694 nanometres.",
      draw: [
        line(90, 350, 590, 350, { part: "ground" }),
        text(340, 384, "ground level", { part: "ground" }),
        path("M90 60H290V100H90z", { part: "band" }),
        text(190, 30, "broad band", { part: "band" }),
        level(330, 520, 170, "waits", "wait"),
        arrow(170, 350, 170, 106, { part: "pump", tone: "action" }),
        text(154, 230, "pump", { part: "pump", tone: "action", at: "end" }),
        arrow(270, 104, 350, 164, { part: "drop", dashed: true }),
        text(334, 116, "fast", { part: "drop", at: "start" }),
        [390, 420, 450].map((x) =>
          dot(x, 158, { part: "wait inverted", tone: "action" }),
        ),
        arrow(430, 176, 430, 344, { part: "light", tone: "action" }),
        text(450, 260, "694 nm", {
          part: "light",
          tone: "action",
          at: "start",
        }),
      ],
    },
    rod: {
      label:
        "A ruby rod between two mirrors, with a flash lamp beside it. Light runs back and forth between the mirrors. The left mirror reflects all of it, the right one lets a little out as the beam.",
      draw: [
        path("M170 170H480V240H170z", { part: "rod" }),
        text(325, 270, "ruby rod", { part: "rod" }),
        line(110, 140, 110, 270, { part: "mirrors" }),
        line(102, 140, 102, 270, { part: "mirrors" }),
        line(530, 140, 530, 270, { part: "mirrors", dashed: true }),
        text(20, 110, "full mirror", { part: "mirrors", at: "start" }),
        text(530, 110, "half mirror", { part: "mirrors" }),
        path("M180 340H470V376H180z", { part: "lamp" }),
        text(325, 358, "flash lamp", { part: "lamp" }),
        [210, 440].map((x) =>
          arrow(x, 332, x, 250, { part: "lamp", tone: "action" }),
        ),
        path("M116 205H524", { part: "beam", moves: true, only: true }),
        arrow(540, 205, 650, 205, { part: "beam", tone: "action" }),
        text(600, 176, "beam", { part: "beam", tone: "action" }),
      ],
    },
    lasers: {
      head: ["Laser", "What shines", "Pumped by"],
      rows: [
        [
          "Ruby, 694 nm",
          "$\\mathrm{Cr^{3+}}$ in $\\mathrm{Al_2O_3}$",
          "flash lamp",
        ],
        ["He-Ne, 633 nm", "Ne", "current, through He"],
        [
          "$\\mathrm{CO_2}$, 10.6 µm",
          "$\\mathrm{CO_2}$, it vibrates",
          "current, through $\\mathrm{N_2}$",
        ],
        ["HF, about 2.8 µm", "HF, fresh and excited", "the reaction itself"],
      ],
    },
    write: {
      steps: [
        "Paint: pigment, binder, thinner, drier",
        "Zinc protects even when scratched, tin only while whole",
        "Lubricant: thick film, or a thin layer that clings",
        "Laser: pump, population inversion, stimulated emission, mirrors",
        "$E = \\dfrac{hc}{\\lambda}$",
      ],
    },
  },
  scenes: [
    {
      id: "coatings",
      title: "Coatings",
      lines: [
        {
          say: "Steel rusts where water and oxygen reach it. A coating keeps them out. Paint is the cheapest one.",
          cue: "paint:1",
        },
        {
          say: "The binder holds it all. A drying oil takes up oxygen from the air, its molecules link up, and the film gets hard.",
          cue: "paint:2",
        },
        {
          say: "Metal can protect metal too. Zinc on steel is called galvanizing. Look at what happens in a scratch.",
          cue: "scratch:zinc",
        },
        {
          say: "Zinc gives up electrons more easily than iron. So the zinc dissolves, and the steel stays whole. It is sacrificed.",
          cue: "scratch:zinc",
          formula: rx("Zn -> Zn^2+ + 2e^-"),
        },
        {
          say: "Tin is the other way round. Once it is scratched, the iron is the anode, and rusts even faster in one deep hole.",
          cue: "scratch:tin",
          formula: rx("Fe -> Fe^2+ + 2e^-"),
        },
      ],
      stop: {
        question:
          "A bridge gets a coating that may be scratched. Zinc or tin, and why?",
        choices: [
          "Tin, because it is the nobler metal",
          "Tin, because it gives its electrons to the steel",
          "Zinc, because it does not react with water",
          "Zinc, because it dissolves in place of the steel",
        ],
        answer: 3,
        because:
          "$E^0$ is −0.76 V for zinc, −0.44 V for iron and −0.14 V for tin. The most negative one becomes the anode.",
      },
    },
    {
      id: "lubricants",
      title: "Lubricants",
      lines: [
        {
          say: "Even polished metal is rough. Where the tips touch, they weld and tear: friction, heat and wear.",
          cue: "films:thin",
          formula: "",
        },
        {
          say: "In a fast bearing, oil is dragged in between, and carries the load. The faces don't touch: that is thick film lubrication.",
          cue: "films:thick",
        },
        {
          say: "When it is slow or heavily loaded, the oil is squeezed out. Then only a layer that clings to the metal helps. Fatty acids do that.",
          cue: "films:thin",
        },
        {
          say: "Graphite and molybdenum sulphide are solids made of sheets. The sheets slide on each other, even when it is too hot for oil.",
          cue: "lubricants:3",
        },
        {
          say: "Oil gets thinner when it is warm. An oil that changes little has a high viscosity index, and that is good.",
          cue: "lubricants:1",
          formula: "\\text{V.I.} = \\dfrac{L - U}{L - H} \\times 100",
        },
      ],
    },
    {
      id: "lasers",
      title: "Lasers",
      lines: [
        {
          say: "Now light. When a photon meets an excited atom, the atom can give off a second photon, exactly like the first. That is stimulated emission.",
          cue: "levels:wait,light",
          formula: "E = h\\nu = \\dfrac{hc}{\\lambda}",
        },
        {
          say: "Normally most atoms are in the ground level and only swallow light. A laser needs more atoms above: population inversion.",
          cue: "levels:ground,inverted",
        },
        {
          say: "Ruby is aluminium oxide with a little chromium. A flash lifts the chromium ions up. They drop to a level where they wait for milliseconds.",
          cue: "levels:pump,band,drop,wait",
        },
        {
          say: "Mirrors send the light through the rod again and again, and it grows. A part leaves through the half mirror: one colour, one direction, in step.",
          cue: "rod:mirrors,beam,rod",
          formula: "",
        },
        {
          say: "A reaction can be the pump too. Fluorine atoms meet hydrogen, and the new molecule is born excited: a chemical laser.",
          cue: "lasers:4",
          formula: rx("F + H2 -> HF^* + H"),
        },
      ],
      stop: {
        question: "What does a laser need before it can amplify light?",
        choices: [
          "More atoms in the ground level",
          "More atoms in the upper level than in the lower one",
          "A lamp of exactly the same colour as the beam",
          "Atoms that fall back at once",
        ],
        answer: 1,
        because:
          "Only then does a photon more often release a new one than get swallowed. For that, the upper level must hold its atoms for a while.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "For coatings, name the parts of paint, and compare zinc with tin by a drawing.",
          cue: "write:2",
        },
        {
          say: "For lubricants, explain the thick and the thin film, with an example for each kind.",
          cue: "write:3",
        },
        {
          say: "For a laser, draw the levels of ruby, and explain inversion and stimulated emission.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [name, nm] = rand.of([
      ["He-Ne laser", 633],
      ["laser pointer", 532],
      ["argon laser", 488],
      ["neodymium laser", 1064],
    ] as const);
    const ev = 1240 / nm;
    const l = rand.of([420, 440, 460]);
    const h = rand.of([200, 220]);
    const u = rand.of([240, 260, 280]);
    const vi = (100 * (l - u)) / (l - h);
    const area = rand.of([1.5, 2, 4]);
    const thick = rand.of([50, 70, 85]);
    const zinc = area * thick * 7.14;
    return [
      number(
        `A ${name} shines at ${nm} nm. What is the energy of one photon, in eV? Use $hc = 1240$ eV nm.`,
        ev,
        "eV",
        `$E = \\dfrac{hc}{\\lambda} = \\dfrac{1240}{${nm}} = ${tidy(ev, 2)}$ eV.`,
      ),
      number(
        `An oil has a viscosity of ${u} units at the lower test temperature. The bad reference oil has $L = ${l}$, the good one $H = ${h}$. What is its viscosity index?`,
        vi,
        "",
        `$\\dfrac{${l} - ${u}}{${l} - ${h}} \\times 100 = ${tidy(vi)}$. Close to 100 means that it changes as little as the good oil.`,
      ),
      number(
        `A steel sheet of ${area} m² gets a zinc layer of ${thick} µm on one side. How much zinc is that, in g? (Density 7.14 g/cm³)`,
        zinc,
        "g",
        `The volume is $${area} \\times ${thick} = ${area * thick}$ cm³, since 1 m² times 1 µm is 1 cm³. Times 7.14: ${tidy(zinc, 0)} g.`,
      ),
      order(
        rand,
        "How does a ruby laser give a pulse? Put it in order.",
        [
          "The flash lamp excites chromium ions",
          "They drop to the level where they wait",
          "More ions are up there than in the ground level",
          "One photon releases more and more like itself",
          "The beam leaves through the half mirror",
        ],
        "Pump, wait, inversion, stimulated emission, beam. Without the inversion, the light would be swallowed.",
      ),
      sort(
        rand,
        "Liquid, semi-solid or solid lubricant?",
        {
          Liquid: ["Mineral oil"],
          "Semi-solid": ["Grease"],
          Solid: ["Graphite", "Molybdenum sulphide"],
        },
        "Grease is oil held in soap. Graphite and $\\mathrm{MoS_2}$ are made of sheets that slide on each other.",
      ),
      sort(
        rand,
        "The coating has a scratch. What happens?",
        {
          "Zinc coat": [
            "The coating is the anode",
            "The steel is still protected",
          ],
          "Tin coat": [
            "The steel is the anode",
            "A deep pit grows in the steel",
          ],
        },
        "The more negative potential dissolves: zinc before iron, and iron before tin.",
      ),
      choice(
        rand,
        "A hinge moves slowly under a heavy load. Which kind of lubrication acts there?",
        [
          "A thin layer that clings to the metal",
          "A thick film that carries the load",
          "None, because slow parts have no friction",
          "A film of air",
        ],
        "A thick film builds up only when the speed drags enough oil in. Slow and heavy means thin film, also called boundary lubrication.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain with an energy diagram how a ruby laser works. Say what population inversion and stimulated emission are, and what the two mirrors do.",
      guide: [
        [
          1,
          "Ruby is $\\mathrm{Al_2O_3}$ with about 0.05% $\\mathrm{Cr^{3+}}$. A flash lamp lifts the ions to a broad band",
        ],
        [
          1,
          "Diagram with three levels: ground, band, and between them a level where they stay for some milliseconds",
        ],
        [
          1,
          "Population inversion: more ions in that level than in the ground level",
        ],
        [
          1,
          "Stimulated emission: a photon releases a second one of the same wavelength, direction and phase, here 694 nm",
        ],
        [
          1,
          "The mirrors send the light through the rod many times, so it grows. One lets a small part out as the beam",
        ],
      ],
    }),
    () => ({
      ask: "Galvanized steel is still protected when it is scratched, but tinned steel is not. Explain it with drawings and electrode reactions. ($E^0$: Zn −0.76 V, Fe −0.44 V, Sn −0.14 V)",
      guide: [
        [1, "Drawing: scratch, water, and the way of the electrons in both"],
        [
          1,
          `Zinc is more negative than iron, so it is the anode: $${rx("Zn -> Zn^2+ + 2e^-")}$`,
        ],
        [1, "The steel gets electrons, is the cathode, and does not dissolve"],
        [
          1,
          `Tin is less negative than iron. In the scratch iron is the anode: $${rx("Fe -> Fe^2+ + 2e^-")}$. A small anode beside a large cathode is eaten fast`,
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
