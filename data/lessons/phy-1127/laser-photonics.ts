import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { photon, tidy } from "./parts-phy1127-c";

/** Two levels of an atom, and what light does between them. */
const pairOf = (left: number, part: string, name: string, body: Draw) => [
  line(left + 40, 100, left + 160, 100, { part }),
  line(left + 40, 280, left + 160, 280, { part }),
  body,
  text(left + 100, 334, name, { part }),
];

/** Atoms on their levels, as dots in rows. */
const crowd = (x: number, y: number, count: number, part: string): Draw =>
  Array.from({ length: count }, (_, i) =>
    dot(x + (i % 8) * 20, y - 14 - Math.floor(i / 8) * 18, {
      part,
      tone: "action",
    }),
  );

/** Two levels with so many atoms above and below. */
const filled = (above: number, below: number): Draw => [
  line(220, 130, 480, 130),
  line(220, 330, 480, 330),
  crowd(280, 130, above, "up"),
  crowd(280, 330, below, "low"),
  text(200, 130, "E_2", { at: "end" }),
  text(200, 330, "E_1", { at: "end" }),
  text(500, 112, "N_2", { at: "start", part: "up" }),
  text(500, 312, "N_1", { at: "start", part: "low" }),
];

const resonator: Draw = [
  path("M110 140H560V240H110z", { part: "tube" }),
  path("M52 120h16v140h-16z", { part: "mirrors", fill: true }),
  path("M602 120h12v140h-12z", { part: "mirrors out" }),
  [
    [170, 165],
    [240, 215],
    [310, 160],
    [390, 218],
    [460, 165],
    [520, 210],
  ].map(([x, y]) => circle(x, y, 8, [], { part: "tube" })),
  photon(340, 190, 74, 190, { part: "beam", tone: "action" }, 7, 7),
  photon(340, 190, 596, 190, { part: "beam", tone: "action" }, 7, 7),
  photon(618, 190, 676, 190, { part: "out", tone: "action" }, 2, 7),
  [170, 260, 350, 440, 520].map((x) => arrow(x, 330, x, 252, { part: "pump" })),
  text(335, 360, "pump energy", { part: "pump" }),
  text(335, 108, "gain medium", { part: "tube" }),
  text(70, 86, "100%", { part: "mirrors" }),
  text(606, 86, "99%", { part: "mirrors out" }),
];

const link: Draw = [
  box(20, 150, 150, 90, ["laser", "diode"], { part: "source" }),
  box(510, 150, 150, 90, ["photo", "diode"], { part: "detector" }),
  path("M190 178H490M190 212H490", { part: "fibre" }),
  photon(176, 195, 504, 195, { part: "fibre light", tone: "action" }, 9, 7),
  text(340, 146, "optical fibre", { part: "fibre" }),
  arrow(95, 330, 95, 246, { part: "source" }),
  arrow(585, 246, 585, 330, { part: "detector" }),
  text(95, 360, "current in", { part: "source" }),
  text(585, 360, "current out", { part: "detector" }),
];

const lesson: Lesson = {
  id: "laser-photonics",
  course: "Phy 1127",
  title: "Lasers and photonics",
  topics: ["Physics of LASER", "Photonics."],
  asked:
    "The bank has no question of this course. From the syllabus, expect stimulated emission, population inversion and the parts of a laser, for 3 to 5 marks.",
  recap: "write",
  stages: {
    three: {
      label:
        "Two energy levels, three times. Absorption: a photon comes in and lifts the atom from E one to E two. Spontaneous emission: the atom falls by itself and sends out one photon. Stimulated emission: one photon comes in and two equal ones leave.",
      draw: [
        pairOf(-10, "absorb", "absorption", [
          photon(4, 190, 74, 190, { part: "absorb", tone: "action" }, 2),
          arrow(100, 274, 100, 106, { part: "absorb" }),
          dot(100, 280, { part: "absorb" }),
        ]),
        pairOf(220, "alone", "spontaneous", [
          arrow(300, 106, 300, 274, { part: "alone" }),
          photon(326, 190, 412, 160, { part: "alone", tone: "action" }, 3),
          dot(300, 100, { part: "alone" }),
        ]),
        pairOf(460, "pushed", "stimulated", [
          photon(466, 190, 536, 190, { part: "pushed", tone: "action" }, 2),
          arrow(560, 106, 560, 274, { part: "pushed" }),
          photon(584, 172, 672, 172, { part: "pushed", tone: "action" }, 3),
          photon(584, 208, 672, 208, { part: "pushed", tone: "action" }, 3),
          dot(560, 100, { part: "pushed" }),
        ]),
        text(200, 100, "E_2", { small: true }),
        text(200, 280, "E_1", { small: true }),
      ],
    },
    normal: {
      label:
        "Two levels with atoms as dots. Normally the lower level holds nearly all of them.",
      draw: filled(2, 24),
    },
    inverted: {
      label:
        "The same two levels with population inversion: many more atoms on the upper level than on the lower one.",
      draw: filled(20, 6),
    },
    levels: {
      label:
        "Four levels of a laser atom. Pumping lifts it from E zero to E three. It falls quickly to E two, where it stays for long. From E two to E one it gives the laser light, and then it falls quickly back to E zero.",
      draw: [
        line(120, 60, 560, 60, { part: "e3" }),
        line(120, 130, 560, 130, { part: "e2" }),
        line(120, 280, 560, 280, { part: "e1" }),
        line(120, 350, 560, 350, { part: "e0" }),
        text(100, 60, "E_3", { at: "end", part: "e3" }),
        text(100, 130, "E_2", { at: "end", part: "e2" }),
        text(100, 280, "E_1", { at: "end", part: "e1" }),
        text(100, 350, "E_0", { at: "end", part: "e0" }),
        arrow(160, 346, 160, 66, { part: "pump" }),
        text(182, 208, "pump", { at: "start", part: "pump" }),
        path("M330 62V122m-7 -10l7 12l7 -12", {
          part: "fast",
          dashed: true,
        }),
        path("M330 282V342m-7 -10l7 12l7 -12", {
          part: "fast",
          dashed: true,
        }),
        text(350, 96, "fast", { at: "start", part: "fast" }),
        text(350, 314, "fast", { at: "start", part: "fast" }),
        arrow(420, 134, 420, 276, { part: "laser", tone: "action" }),
        photon(440, 205, 520, 205, { part: "laser", tone: "action" }, 3),
        text(534, 205, "laser", { at: "start", part: "laser", tone: "action" }),
        crowd(440, 128, 6, "e2 many"),
      ],
    },
    resonator: {
      label:
        "A laser from the side. A tube with the gain medium lies between two mirrors. The left mirror reflects everything, the right one about 99 percent, and the beam leaves through it. Arrows from below bring the pump energy.",
      draw: resonator,
    },
    beams: {
      label:
        "Above, a lamp sends waves of different length and timing in all directions. Below, a laser sends equal waves in step, in one narrow beam.",
      draw: [
        circle(80, 110, 26, [], { part: "lamp" }),
        photon(110, 92, 300, 30, { part: "lamp" }, 7, 7),
        photon(112, 112, 330, 112, { part: "lamp" }, 4, 12),
        photon(108, 130, 290, 196, { part: "lamp" }, 9, 7),
        photon(52, 100, 8, 70, { part: "lamp" }, 2, 6),
        text(370, 112, "lamp", { part: "lamp", at: "start" }),
        box(20, 270, 130, 90, "laser", { part: "laser" }),
        [290, 315, 340].map((y) =>
          photon(156, y, 480, y, { part: "laser", tone: "action" }, 8, 8),
        ),
        text(504, 315, "in step", { part: "laser", at: "start" }),
      ],
    },
    link: {
      label:
        "A photonic link. A laser diode turns a current into light, an optical fibre carries it, and a photodiode turns it back into a current.",
      draw: link,
    },
    kinds: {
      head: ["Laser", "Medium", "Used for"],
      rows: [
        ["He-Ne, 633 nm", "gas", "measuring, labs"],
        ["CO₂, 10.6 µm", "gas", "cutting, welding"],
        ["Ruby, 694 nm", "crystal", "the first one, 1960"],
        ["Laser diode", "p-n junction", "fibres, scanners"],
      ],
    },
    write: {
      steps: [
        "Laser: light amplification by stimulated emission of radiation",
        "Stimulated: one photon in, two equal ones out",
        "Population inversion: $N_2 > N_1$, by pumping into a long-lived level",
        "Two mirrors send the light back through the medium",
        "The beam: one colour, in step, narrow, intense",
        "Photonics: make, guide and detect light",
      ],
    },
  },
  scenes: [
    {
      id: "three",
      title: "What light does to an atom",
      lines: [
        {
          say: "An atom can only have certain energies. A photon with exactly the right energy can lift it up. This is absorption.",
          cue: "three:absorb",
          formula: "hf = E_2 - E_1",
        },
        {
          say: "After a short while the atom falls back by itself, and sends out a photon in any direction. So does every lamp.",
          cue: "three:alone",
        },
        {
          say: "But something else can happen. A photon passes an atom that is already up, and makes it fall right now.",
          cue: "three:pushed",
        },
        {
          say: "Then two photons fly on, and they are twins: the same colour, the same direction, and in step. This is stimulated emission.",
          cue: "three:pushed",
        },
        {
          say: "One makes two, two make four. That is the amplification in the word laser.",
          cue: "three:pushed",
          formula: "1 \\to 2 \\to 4 \\to 8 \\to \\dots",
        },
      ],
      stop: {
        question: "How does stimulated emission differ from spontaneous?",
        choices: [
          "It needs an atom in the lower level",
          "The new photon is a copy of the one that caused it",
          "It takes a photon away from the light",
          "The new photon flies in any direction",
        ],
        answer: 1,
        because:
          "Both start from the upper level. Only the stimulated photon has the same colour, direction and phase as the one that came by.",
      },
    },
    {
      id: "inversion",
      title: "More above than below",
      lines: [
        {
          say: "Normally nearly all atoms are down. Then a photon is far more likely to be swallowed than doubled.",
          cue: "normal:low,up",
          formula: "\\dfrac{N_2}{N_1} = e^{-(E_2 - E_1)/kT}",
        },
        {
          say: "For a laser we need the opposite: more atoms above than below. This is population inversion.",
          cue: "inverted",
          formula: "N_2 > N_1",
        },
        {
          say: "To get it we pump: we bring in energy with a flash of light, a gas discharge or a current. The atoms go up to a high level.",
          cue: "levels:pump,e3,e0",
        },
        {
          say: "They quickly fall one step, into a level where they stay a thousand times longer. Such a level is called metastable, and there they pile up.",
          cue: "levels:e2,fast,many",
        },
        {
          say: "The step from there gives the laser light. The level below empties quickly, so it stays almost free.",
          cue: "levels:laser,e1,fast",
        },
      ],
    },
    {
      id: "mirrors",
      title: "The parts of a laser",
      lines: [
        {
          say: "So a laser needs three things. A medium that can amplify, a pump, and two mirrors.",
          cue: "resonator:tube,pump,mirrors",
          formula: "",
        },
        {
          say: "Photons along the axis run to and fro between the mirrors, and get more on each trip. The others leave at the side and are lost.",
          cue: "resonator:beam,mirrors",
        },
        {
          say: "One mirror lets about one percent through. This is the beam. The laser starts when the gain covers all losses.",
          cue: "resonator:out",
        },
        {
          say: "That is why laser light is special: one colour, all waves in step, a narrow beam, and much power on a small spot.",
          cue: "beams:laser",
        },
        {
          say: "Light of a lamp is a crowd that walks where it likes. Laser light is a crowd that marches.",
          cue: "beams:lamp,laser",
        },
      ],
      stop: {
        question: "What would happen without population inversion?",
        choices: [
          "The beam would be wider but still work",
          "The laser would send out white light",
          "More photons would be absorbed than added",
          "The mirrors would become transparent",
        ],
        answer: 2,
        because:
          "An atom below absorbs a photon just as easily as an atom above doubles it. With more atoms below, the light gets weaker on its way.",
      },
    },
    {
      id: "photonics",
      title: "Photonics",
      lines: [
        {
          say: "Electronics works with electrons. Photonics works with photons: it makes light, guides it, changes it, and detects it.",
          cue: "link",
        },
        {
          say: "This is how the internet travels. A laser diode turns a current into light, a fibre carries it, and a photodiode turns it back.",
          cue: "link:source,fibre,light,detector",
        },
        {
          say: "Shorter waves carry more energy in each photon. With the wavelength in nanometres, this gives electron volts.",
          cue: "link:light",
          formula:
            "E = \\dfrac{hc}{\\lambda} \\approx \\dfrac{1240}{\\lambda}\\text{ eV}",
        },
        {
          say: "Lasers cut steel, read bar codes, measure distances for robots, and mend eyes.",
          cue: "kinds",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Spell out the word laser first. Then draw the three processes on two levels.",
          cue: "write:2",
        },
        {
          say: "Say what population inversion is, and how pumping and a metastable level make it.",
          cue: "write:3",
        },
        {
          say: "Draw medium, pump and mirrors, and name what is special in the beam.",
          cue: "write:5",
        },
        {
          say: "Photonics is the wider field: sources, fibres and detectors for light.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const wave = rand.of([405, 532, 633, 850, 1550]);
    const gap = rand.of([1.55, 1.96, 2.48, 3.1]);
    const milli = rand.of([1, 2, 5]);
    const each = (6.626e-34 * 3e8) / 633e-9;
    const out = rand.of([1, 2, 5]);
    const round = rand.of([1.5, 3]);
    return [
      number(
        `What is the energy of one photon of ${wave} nm, in eV?`,
        1240 / wave,
        "eV",
        `$1240/${wave} = ${tidy(1240 / wave)}$ eV.`,
      ),
      number(
        `The two levels of a laser lie ${gap} eV apart. Which wavelength does it send out, in nm?`,
        1240 / gap,
        "nm",
        `$\\lambda = 1240/${gap} = ${tidy(1240 / gap, 0)}$ nm.`,
      ),
      number(
        `A helium neon laser gives ${milli} mW at 633 nm. One photon has $3.14\\times 10^{-19}$ J. How many photons leave each second, in units of $10^{15}$?`,
        (milli * 1e-3) / each / 1e15,
        "× 10¹⁵",
        `$\\dfrac{${milli}\\times 10^{-3}}{3.14\\times 10^{-19}} = ${tidy((milli * 1e-3) / 3.14e-19 / 1e15, 1)}\\times 10^{15}$.`,
        3,
      ),
      number(
        `The mirrors of a laser are 0.${round * 10} m apart. How long does light need for one trip to the other mirror and back, in ns? Take $3\\times 10^8$ m/s.`,
        (2 * round * 0.1) / 0.3,
        "ns",
        `The way is $2 \\times 0.${round * 10} = ${tidy(round * 0.2)}$ m. Light covers 0.3 m in one ns, so it takes ${tidy((2 * round * 0.1) / 0.3)} ns.`,
      ),
      order(
        rand,
        "What happens in a four level laser? Put it in order.",
        [
          "The pump lifts atoms to a high level",
          "They fall quickly into the metastable level",
          "There are more atoms above than below",
          "A passing photon makes an atom send out its twin",
          `The mirrors send the light back, and ${out}% leaves as the beam`,
        ],
        "Inversion has to be there before the light can be amplified, and the mirrors use the amplified light again.",
      ),
      sort(
        rand,
        "Laser or lamp?",
        {
          Laser: [
            "Mostly stimulated emission",
            "All waves are in step",
            "A narrow beam",
          ],
          Lamp: [
            "Mostly spontaneous emission",
            "Many colours, in all directions",
          ],
        },
        "In a lamp each atom falls when it likes. In a laser the light itself decides when, and in which direction.",
      ),
      choice(
        rand,
        "Why is a metastable level needed for a laser?",
        [
          "Atoms stay there long enough to pile up",
          "Atoms fall from there faster than from others",
          "It is the lowest level of the atom",
          "It absorbs the light of the laser",
        ],
        "An ordinary level empties in about ten nanoseconds. A metastable one holds the atoms for a thousand times longer or more, so inversion is possible.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Explain with energy level diagrams what absorption, spontaneous emission and stimulated emission are. Why is population inversion necessary for a laser, and how is it reached?",
      guide: [
        [
          2,
          "Three diagrams with $E_1$, $E_2$ and photons of $hf = E_2 - E_1$: one in, one out, and one in with two out",
        ],
        [
          1,
          "In stimulated emission the new photon has the same frequency, phase and direction",
        ],
        [
          1,
          "Normally $N_1 > N_2$, so absorption wins. Light is only amplified when $N_2 > N_1$",
        ],
        [
          1,
          "Pumping lifts the atoms to a high level. From there they fall into a metastable level and collect there",
        ],
      ],
    }),
    () => ({
      ask: "Draw the main parts of a laser and explain the task of each one. Name four properties of laser light and two uses.",
      guide: [
        [
          2,
          "The drawing: the gain medium between a full mirror and a partly transparent one, with the pump and the beam",
        ],
        [
          1,
          "Medium: amplifies by stimulated emission. Pump: makes the inversion",
        ],
        [
          1,
          "Mirrors: send the light through the medium again and again, along one axis only",
        ],
        [1, "One colour, coherent, narrow, intense"],
        [1, "Two uses, such as cutting steel and light for optical fibres"],
      ],
      figure: {
        label:
          "A laser from the side: the medium between two mirrors, pump energy from below, and the beam to the right.",
        draw: resonator,
      },
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
