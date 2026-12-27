import { arrow, box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { cut, melt, rect, tag, type Point } from "./parts";

/** A deep, narrow weld around the axis `x`, with the open hole in it. */
const keyhole = (x: number, y: number, deep: number, wide = 24): Point[] => [
  [x - wide, y],
  [x - wide * 0.6, y + deep * 0.3],
  [x - wide * 0.5, y + deep * 0.9],
  [x, y + deep],
  [x + wide * 0.5, y + deep * 0.9],
  [x + wide * 0.6, y + deep * 0.3],
  [x + wide, y],
  [x + 7, y],
  [x + 5, y + deep * 0.75],
  [x - 5, y + deep * 0.75],
  [x - 7, y],
];
/** The same weld after the melt has closed the hole. */
const frozen = (x: number, y: number, deep: number, wide: number) =>
  keyhole(x, y, deep, wide).slice(0, 7);
/** A shallow pool, as wide as an arc or a weak beam makes it. */
const pool = (x: number, y: number, wide: number, deep: number): Point[] =>
  Array.from({ length: 13 }, (_, i): Point => {
    const angle = (i * Math.PI) / 12;
    return [x - wide * Math.cos(angle), y + deep * Math.sin(angle)];
  });

const modes: Draw = [
  cut([rect(20, 150, 300, 180)], { part: "shallow plate" }),
  cut([rect(360, 150, 300, 180)], { part: "keyhole plate" }),
  melt(pool(170, 150, 80, 48), { part: "shallow" }),
  melt(keyhole(510, 150, 158, 30), { part: "keyhole" }),
  path("M120 20L140 146M220 20L200 146", { part: "shallow", tone: "action" }),
  path("M490 20L504 146M530 20L516 146", { part: "keyhole", tone: "action" }),
  path("M170 10V140", { part: "shallow", moves: true }),
  path("M510 10V270", { part: "keyhole beam", moves: true }),
  text(170, 375, "conduction", { part: "shallow" }),
  text(510, 375, "keyhole", { part: "keyhole" }),
  text(70, 100, "pool", { part: "shallow", tone: "action" }),
  line(96, 116, 118, 166, { part: "shallow" }),
  path(
    "M494 142Q466 124 470 88M461 102L470 88L481 100M526 142Q554 124 550 88M539 100L550 88L559 102",
    { part: "vapour" },
  ),
  text(622, 88, "vapour", { part: "vapour" }),
];

/** The same thick plate, joined in three ways. */
const seam = (x: number, name: string, weld: Draw): Draw => [
  cut([rect(x - 100, 90, 200, 200)], { part: name }),
  weld,
  text(x, 335, name, { part: name }),
];
const seams: Draw = [
  seam(112, "arc", [
    melt(
      [
        [32, 90],
        [50, 80],
        [112, 72],
        [174, 80],
        [192, 90],
        [128, 290],
        [96, 290],
      ],
      { part: "arc" },
    ),
  ]),
  seam(340, "laser", melt(frozen(340, 90, 120, 20), { part: "laser" })),
  seam(568, "electron", melt(frozen(568, 90, 200, 16), { part: "electron" })),
];

const laser: Draw = [
  box(20, 20, 160, 100, ["laser", "source"], { part: "source" }),
  melt(
    [
      [180, 50],
      [450, 50],
      [490, 90],
      [490, 168],
      [450, 168],
      [450, 90],
      [180, 90],
    ],
    { part: "beam mirror" },
  ),
  cut(
    [
      [
        [434, 34],
        [506, 106],
        [518, 94],
        [446, 22],
      ],
    ],
    { part: "mirror", gap: 10 },
  ),
  path("M430 170Q470 150 510 170Q470 190 430 170z", { part: "lens" }),
  melt(
    [
      [450, 182],
      [490, 182],
      [472, 306],
      [468, 306],
    ],
    { part: "beam lens" },
  ),
  path("M418 196L446 284M522 196L494 284M418 196H436M504 196H522", {
    part: "nozzle",
  }),
  arrow(330, 236, 424, 236, { part: "gas", tone: "action" }),
  path("M340 236H452V292H410M452 292", {
    part: "gas",
    moves: true,
    only: true,
  }),
  cut([rect(220, 306, 248, 64), rect(472, 306, 188, 64)], { part: "work" }),
  melt(keyhole(470, 306, 58, 13), { part: "weld" }),
  path("M100 120C100 260 380 220 400 130Q408 96 440 130", {
    part: "fibre",
    tone: "action",
    only: true,
  }),
  text(190, 240, "fibre", { part: "fibre", tone: "action", only: true }),
  arrow(462, 300, 380, 268, { part: "back", tone: "action", only: true }),
  arrow(478, 300, 560, 268, { part: "back", tone: "action", only: true }),
  text(574, 60, "mirror", { part: "mirror" }),
  tag(596, 170, "lens", [560, 170, 500, 170], { part: "lens" }),
  text(296, 236, "gas", { part: "gas", tone: "action" }),
  text(340, 396, "work", { part: "work" }),
];

/** A winding, cut through: a box with a cross. */
const winding = (x: number, y: number, w: number, h: number, part: string) => {
  const one = (left: number) =>
    path(`M${left} ${y}h${w}v${h}h${-w}zl${w} ${h}m0 ${-h}l${-w} ${h}`, {
      part,
    });
  return [one(330 - x - w), one(330 + x)];
};
const gun: Draw = [
  cut(
    [
      [
        [180, 0],
        [480, 0],
        [480, 408],
        [180, 408],
      ],
      [
        [196, 16],
        [196, 392],
        [464, 392],
        [464, 16],
      ],
    ],
    { part: "wall", gap: 12 },
  ),
  path("M312 18V40L330 58L348 40V18", { part: "filament", tone: "action" }),
  path("M288 46V80H316M372 46V80H344", { part: "grid" }),
  cut([rect(240, 116, 76, 14), rect(344, 116, 76, 14)], {
    part: "anode",
    gap: 10,
  }),
  winding(28, 166, 44, 44, "focus"),
  winding(28, 240, 28, 28, "deflect"),
  melt(
    [
      [328, 62],
      [332, 62],
      [340, 122],
      [346, 188],
      [333, 330],
      [327, 330],
      [314, 188],
      [320, 122],
    ],
    { part: "beam" },
  ),
  cut([rect(230, 330, 98, 48), rect(332, 330, 98, 48)], { part: "work" }),
  melt(keyhole(330, 330, 46, 11), { part: "weld work" }),
  text(262, 48, "−", { part: "filament", tone: "action" }),
  text(222, 122, "+", { part: "anode", tone: "action" }),
  tag(506, 30, "filament", [502, 30, 350, 30], {
    part: "filament",
    at: "start",
  }),
  tag(506, 80, "grid", [502, 80, 368, 80], { part: "grid", at: "start" }),
  tag(506, 123, "anode", [502, 123, 408, 123], { part: "anode", at: "start" }),
  tag(506, 188, "focus coil", [502, 188, 390, 188], {
    part: "focus",
    at: "start",
  }),
  tag(506, 254, "deflection", [502, 254, 374, 254], {
    part: "deflect",
    at: "start",
  }),
  tag(506, 354, "work", [502, 354, 412, 354], { part: "work", at: "start" }),
  tag(84, 200, "vacuum", [138, 200, 222, 200], { part: "vacuum" }),
  box(24, 320, 104, 60, "pump", { part: "vacuum" }),
  path("M196 338H128M196 362H128", { part: "vacuum" }),
  arrow(300, 322, 204, 262, { part: "rays", tone: "action", only: true }),
  arrow(298, 326, 206, 304, { part: "rays", tone: "action", only: true }),
  text(90, 270, "X-rays", { part: "rays", tone: "action", only: true }),
];

const lesson: Lesson = {
  id: "laser-electron-welding",
  course: "ME 2255",
  title: "Laser and electron beam welding",
  topics: ["LASER", "Electron beam etc"],
  asked:
    "No paper in our bank asked for these two so far. They are in the syllabus, so know each sketch, the keyhole and the comparison for 3 to 5 marks.",
  recap: "write",
  stages: {
    seams: {
      label:
        "One thick plate, welded in three ways. The arc weld is a wide wedge. The laser weld is narrow and goes half way down. The electron beam weld is narrow and goes through the whole plate.",
      draw: seams,
    },
    modes: {
      label:
        "Two welds. On the left a wide beam melts a shallow pool. On the right a narrow beam has opened a deep thin hole, with melt around it and vapour coming out.",
      draw: modes,
    },
    laser: {
      label:
        "Laser welding. The beam leaves the source, a mirror turns it down, and a lens gathers it on the joint. A nozzle around the beam blows gas on the melt.",
      draw: laser,
    },
    gun: {
      label:
        "Electron beam welding. In a chamber with thick walls, a hot filament stands on top, with a grid around it. Below are an anode with a hole, a focus coil, a deflection coil, and the work. A pump keeps the chamber empty.",
      draw: gun,
    },
    compare: {
      head: ["", "Laser", "Electron"],
      rows: [
        ["In", "air and gas", "vacuum"],
        ["Depth / width", "about 10", "about 25"],
        ["Steel", "to 20 mm", "to 150 mm"],
        ["Part", "any size", "fits inside"],
        ["Danger", "eyes", "X-rays"],
        ["For", "car bodies", "jet engines"],
      ],
    },
    write: {
      points: [
        "Much power on a tiny spot: keyhole",
        "Laser: source, mirror, lens, gas",
        "Electron: filament, grid, anode, coils",
        "Vacuum: no scatter, clean weld",
        "Good: deep, narrow, hardly bends",
        "Bad: costly machine, exact edges",
      ],
    },
  },
  scenes: [
    {
      id: "hole",
      title: "A hole that welds",
      lines: [
        {
          say: "The heat of an arc enters at the top and spreads to the sides. So the weld is wide, and the plate bends.",
          cue: "seams:arc",
        },
        {
          say: "A laser or an electron beam puts its power on a spot smaller than one millimetre. The weld gets deep and thin.",
          cue: "seams:laser,electron",
        },
        {
          say: "With little power on the spot, the metal only melts. The heat spreads by conduction, and the pool stays shallow.",
          cue: "modes:shallow",
          formula: "q = \\dfrac{P}{A}",
        },
        {
          say: "From about ten kilowatts on a square millimetre, the metal boils. Its vapour pushes the melt aside and opens a thin hole, the keyhole.",
          cue: "modes:keyhole,vapour",
        },
        {
          say: "Now the beam heats the metal deep inside. As it moves on, the melt closes the hole behind it.",
          cue: "modes:beam,keyhole",
        },
      ],
      stop: {
        question: "Why is a keyhole weld so deep and narrow?",
        choices: [
          "The beam pushes the melt down with its weight",
          "The heat flows down faster than to the sides",
          "The beam goes into the hole and heats its whole depth",
          "The gas from the nozzle drills a hole first",
        ],
        answer: 2,
        because:
          "In a shallow pool all heat enters at the surface. In a keyhole the beam reaches the bottom directly.",
      },
    },
    {
      id: "laser",
      title: "Welding with light",
      lines: [
        {
          say: "A laser gives light in a narrow beam that hardly spreads. So its source may stand far away.",
          cue: "laser:source,beam",
        },
        {
          say: "A mirror turns the beam to the work. Or a thin glass fibre carries it to a robot.",
          cue: "laser:mirror,fibre",
        },
        {
          say: "A lens gathers it to a spot of a few tenths of a millimetre, right on the joint.",
          cue: "laser:lens,weld,work",
        },
        {
          say: "A nozzle blows argon or helium on the melt, to keep the air away. No vacuum is needed.",
          cue: "laser:gas,nozzle",
        },
        {
          say: "Shiny copper and aluminium throw most of the light back. So they are hard to weld.",
          cue: "laser:back,work",
        },
      ],
    },
    {
      id: "electron",
      title: "Welding with electrons",
      lines: [
        {
          say: "The other beam is made of electrons. They come out of a white hot wire, the filament. It is the cathode.",
          cue: "gun:filament",
        },
        {
          say: "The grid controls how many leave. The anode has a hole, and pulls them with up to a hundred and fifty thousand volts.",
          cue: "gun:grid,anode",
          formula: "P = V\\,I",
        },
        {
          say: "They fly at about half the speed of light. One coil focuses the beam, the next one steers it along the joint.",
          cue: "gun:beam,focus,deflect",
        },
        {
          say: "In the work they stop, and their motion becomes heat. They also make X-rays, so the walls have to be thick.",
          cue: "gun:work,rays,wall",
          formula: "",
        },
        {
          say: "Air would scatter the electrons and burn the filament. So everything stands in a vacuum, and the weld stays clean.",
          cue: "gun:vacuum,beam",
        },
      ],
      stop: {
        question:
          "Air leaks into the chamber of an electron beam welder. What happens to the weld?",
        choices: [
          "The beam spreads, so the weld gets wide and shallow",
          "The beam gets stronger, because air conducts",
          "Nothing, since the coils still focus the beam",
          "The anode stops pulling, because it is cold",
        ],
        answer: 0,
        because:
          "Electrons hit the molecules of the air and leave their path. The power lands on a larger spot, and the keyhole closes.",
      },
    },
    {
      id: "compare",
      title: "Which one fits?",
      lines: [
        {
          say: "The laser is easier. It works in air, on parts of any size, and with a robot. So it welds car bodies.",
          cue: "compare",
        },
        {
          say: "The electron beam goes deepest. One pass can join steel of a hundred and fifty millimetres.",
          cue: "seams:electron",
        },
        {
          say: "The same beams can also cut. There the melt is blown out. In a weld it stays and freezes.",
          cue: "modes:keyhole,beam",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Begin with the principle: high power on a tiny spot makes a keyhole.",
          cue: "write:1",
        },
        {
          say: "Draw the machine, name its parts in the order of the beam, and say why there is a vacuum.",
          cue: "write:4",
        },
        {
          say: "End with good and bad sides. The machine is costly, and the edges must fit exactly, because the beam is so thin.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [power, spot] = rand.of([
      [2, 0.4],
      [3, 0.4],
      [4, 0.5],
      [6, 0.5],
      [6, 0.6],
    ]);
    const area = (Math.PI * spot * spot) / 4;
    const volts = rand.of([60, 100, 120, 150]);
    const amps = rand.of([20, 40, 50, 80]);
    return [
      number(
        `A laser of ${power} kW is focused on a round spot with a diameter of ${spot} mm. How much power falls on each square millimetre?`,
        power / area,
        "kW/mm²",
        `$A = \\pi \\times ${spot}^2/4 = ${area.toFixed(3)}$ mm², and $q = ${power}/${area.toFixed(3)} = ${(power / area).toFixed(1)}$ kW/mm². That is more than 10, so a keyhole opens.`,
      ),
      number(
        `An electron beam welder works with ${volts} kV and a beam current of ${amps} mA. How big is the power of the beam?`,
        (volts * amps) / 1000,
        "kW",
        `$P = VI = ${volts} \\times 10^3 \\times ${amps} \\times 10^{-3} = ${volts * amps}$ W, which is ${(volts * amps) / 1000} kW.`,
      ),
      order(
        rand,
        "Follow the electrons through the machine.",
        [
          "The hot filament sends them out",
          "The grid lets some of them pass",
          "The anode speeds them up",
          "The focus coil gathers them",
          "The deflection coil steers them",
          "They stop in the work and heat it",
        ],
        "First the beam is made and sped up, then it is formed, and last it gives its energy to the metal.",
      ),
      sort(
        rand,
        "Laser or electron beam welding?",
        {
          Laser: [
            "A robot welds a car door in air",
            "A glass fibre brings the beam",
            "Copper throws the beam back",
          ],
          "Electron beam": [
            "Steel of 100 mm in one pass",
            "The work stands in a vacuum",
            "Walls must stop X-rays",
          ],
        },
        "Light passes through air, but a shiny face reflects it. Electrons need a vacuum, go deeper, and make X-rays when they stop.",
      ),
      choice(
        rand,
        "The spot of a beam gets twice as wide, with the same power. What happens to the power on a square millimetre?",
        [
          "It falls to a quarter",
          "It falls to one half",
          "It stays the same",
          "It doubles",
        ],
        "Twice the diameter is four times the area. This can be enough to lose the keyhole.",
      ),
      choice(
        rand,
        rand.of([
          "A thin steel box is welded with a laser and not with an arc. Why does it bend less?",
          "Why does a plate stay straighter with a beam weld than with an arc weld?",
        ]),
        [
          "Only a narrow strip gets hot, and only for a short time",
          "The gas from the nozzle holds the plate down",
          "The weld is not melted, only pressed together",
          "The beam cools the plate while it heats it",
        ],
        "The weld is thin and fast, so little heat goes into the plate. Less hot metal shrinks, and less shrinking means less bending.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain electron beam welding with a neat sketch. Why is it done in a vacuum?",
      guide: [
        [
          2,
          "Sketch: filament, grid, anode, focus coil, deflection coil, work, chamber with pump",
        ],
        [
          1,
          "Fast electrons stop in the work, and their kinetic energy turns into heat",
        ],
        [1, "Keyhole: the weld is deep and narrow, and the part hardly bends"],
        [1, "Air would scatter the beam, burn the filament and spoil the melt"],
      ],
      figure: {
        label: "The parts of an electron beam welding machine.",
        draw: gun,
      },
    }),
    () => ({
      ask: "Compare laser beam welding with electron beam welding in four points.",
      guide: [
        [1, "Beam of light against beam of fast electrons"],
        [1, "Works in air with a shielding gas, against a vacuum chamber"],
        [1, "Any size of part, against parts that fit into the chamber"],
        [
          1,
          "About 20 mm of steel in one pass, against about 150 mm. Or: shiny metals reflect the laser, the electron beam makes X-rays",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
