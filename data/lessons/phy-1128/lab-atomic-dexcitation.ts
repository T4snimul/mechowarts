import {
  arrow,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { electron } from "../eee-2187/parts-diodes";
import { photon, span, tidy } from "../phy-1127/parts-phy1127-c";
import { beam, EM, field, label, tube } from "./parts-phy1127-c";

const seen: Draw = [
  tube(beam(200, 1.2)),
  label(454, 60, "coils", "coils"),
  path("M392 104L444 68", { part: "coils", tone: "soft" }),
  label(454, 130, "glass bulb", "bulb"),
  path("M350 158L444 134", { part: "bulb", tone: "soft" }),
  label(454, 218, "electron gun", "gun"),
  line(342, 218, 444, 218, { part: "gun", tone: "soft" }),
  text(252, 212, "beam", { part: "beam", tone: "action" }),
  [
    [180, 118],
    [180, 290],
    [250, 306],
    [130, 200],
  ].map(([x, y]) => [
    path(`M${x - 9} ${y}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z`, {
      part: "field",
      only: true,
    }),
    dot(x, y, { part: "field", only: true }),
  ]),
  text(454, 300, "B points to you", { part: "field", only: true, at: "start" }),
];

const plot: Graph = {
  at: [90, 40, 480, 310],
  x: [0, 290],
  y: [0, 52],
  xName: "V (V)",
  yName: "r^2 (cm^2)",
  xMarks: [50, 100, 150, 200],
  yMarks: [10, 20, 30, 40],
};
const at = placeIn(plot);
/** Our readings: volts, and the diameter in cm at 1.0 A. */
const readings = [
  [125, 9.4],
  [150, 10.3],
  [175, 11.1],
  [200, 11.9],
  [225, 12.6],
  [250, 13.2],
];
const slopeOf = (amps: number) => (beam(1, amps) * 100) ** 2;

const lesson: Lesson = {
  id: "lab-atomic-dexcitation",
  course: "Phy 1128",
  title: "Excited atoms and e/m of the electron",
  topics: [
    "Study of the atomic de-excitation phenomenon according to Bohr's atomic model by using e/m apparatus",
  ],
  asked:
    "It is the first experiment of the present list. An old lab quiz asked which fields act on the electron in this tube, and why there are two coils.",
  recap: "board",
  stages: {
    tube: {
      label:
        "The apparatus from the front. Two round coils stand around a glass bulb. An electron gun at the right shoots electrons upwards, and the beam bends to the left into a full circle.",
      draw: seen,
    },
    atom: {
      label:
        "Two energy levels of an atom of the gas, twice. First a fast electron hits it and lifts it from E one to E two. Then it falls back, and a photon leaves.",
      draw: [
        [60, 390].map((x, i) => [
          line(x, 110, x + 200, 110, { part: i ? "fall" : "hit" }),
          line(x, 300, x + 200, 300, { part: i ? "fall" : "hit" }),
        ]),
        text(325, 110, "E_2"),
        text(325, 300, "E_1"),
        electron(36, 230, { part: "hit", tone: "action" }),
        arrow(48, 230, 150, 230, { part: "hit", tone: "action" }),
        arrow(170, 294, 170, 116, { part: "hit" }),
        text(160, 350, "hit and excited", { part: "hit" }),
        arrow(470, 116, 470, 294, { part: "fall" }),
        photon(490, 205, 650, 205, { part: "fall", tone: "action" }, 5, 10),
        text(490, 350, "falls, and shines", { part: "fall" }),
        text(575, 164, "hf", { part: "fall", tone: "action" }),
      ],
    },
    coils: {
      label:
        "The Helmholtz coils from the side. The two coils are as far apart as their radius a. Between them the field lines are straight and evenly spaced.",
      draw: [
        [265, 415].flatMap((x) =>
          [50, 330].map((y) =>
            path(`M${x - 12} ${y}h24v20h-24z`, { part: "coils", fill: true }),
          ),
        ),
        [265, 415].map((x) =>
          line(x, 70, x, 330, { part: "coils", tone: "soft", dashed: true }),
        ),
        [140, 170, 200, 230, 260].map((y) =>
          arrow(180, y, 500, y, { part: "field", tone: "action" }),
        ),
        text(526, 200, "B", { part: "field", tone: "action", at: "start" }),
        span(265, 415, 378, "a", { part: "gap" }),
        path("M600 200V60m-6 11l6 -11l6 11M594 189l6 11l6 -11", {
          part: "gap",
        }),
        text(618, 130, "a", { part: "gap", at: "start" }),
      ],
    },
    supplies: {
      head: ["Supply", "Range", "What it does"],
      rows: [
        ["Heater", "6.3 V", "heats the cathode, electrons come out"],
        ["Anode", "0 to 275 V", "makes them fast"],
        ["Coils", "0 to 2 A", "make the field $B$"],
      ],
    },
    steps: {
      steps: [
        "Level table, all knobs at zero",
        "Power on, 20 minutes to warm up",
        "Raise the anode voltage until a beam shows",
        "Coil current 1 A: the beam closes to a circle",
        "Raise $V$ in steps, and read the diameter $d$",
        "Do it again with another coil current",
      ],
    },
    table: {
      head: ["$V$ (V)", "$d$ (cm)", "$r^2$ (cm²)"],
      rows: readings.map(([v, d]) => [
        String(v),
        d.toFixed(1),
        ((d * d) / 4).toFixed(1),
      ]),
    },
    graph: {
      label:
        "The square of the radius against the anode voltage. Two straight lines start at zero. The one for a coil current of 1 ampere is steeper than the one for 1.5 amperes. The readings lie on the steeper one.",
      draw: [
        graph({
          ...plot,
          curves: [
            {
              f: (v) => slopeOf(1) * v,
              to: 280,
              part: "one",
              tone: "action",
            },
            { f: (v) => slopeOf(1.5) * v, to: 280, part: "more" },
          ],
        }),
        readings.map(([v, d]) =>
          dot(...at(v, (d * d) / 4), { part: "one", tone: "action" }),
        ),
        text(588, at(280, slopeOf(1) * 280)[1], "1.0 A", {
          part: "one",
          tone: "action",
          at: "start",
        }),
        text(588, at(280, slopeOf(1.5) * 280)[1], "1.5 A", {
          part: "more",
          at: "start",
        }),
      ],
    },
    board: {
      points: [
        "Excited by a hit, light on the way back: $E_2 - E_1 = hf$",
        "$eV = \\tfrac{1}{2}mv^2$ and $\\dfrac{mv^2}{r} = evB$",
        "$\\dfrac{e}{m} = \\dfrac{2V}{B^2r^2}$, standard $1.7588\\times 10^{11}$ C/kg",
        "Two coils, their radius apart: an even field",
        "High voltage: below 275 V, coils below 2 A",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Why the beam can be seen",
      lines: [
        {
          say: "Nobody can see an electron. But in this glass bulb you see their way: a thin ring of light in a dark room.",
          cue: "tube:beam,bulb",
        },
        {
          say: "There is a little gas in the bulb. A fast electron hits an atom, and lifts it to a higher level. The atom is excited.",
          cue: "atom:hit",
        },
        {
          say: "According to Bohr, an atom only has certain levels. It falls back at once, and the difference leaves as light. This is de-excitation.",
          cue: "atom:fall",
          formula: "E_2 - E_1 = hf",
        },
        {
          say: "So the ring is a line of atoms that were just hit. Its colour belongs to the gas, because the levels do.",
          cue: "tube:beam",
        },
      ],
    },
    {
      id: "circle",
      title: "Why it is a circle",
      lines: [
        {
          say: "A hot cathode sets electrons free. That is thermionic emission. The anode voltage pulls them to a high speed.",
          cue: "tube:gun",
          formula: "eV = \\tfrac{1}{2}mv^2",
        },
        {
          say: "The coils make a field that points towards you. A magnetic force is always at right angles to the motion.",
          cue: "tube:field,beam,coils",
          formula: "F = evB",
        },
        {
          say: "So it never makes the electron faster or slower. It only bends its way, always by the same amount, and that is a circle.",
          cue: "tube:beam",
          formula: "\\dfrac{mv^2}{r} = evB",
        },
        {
          say: "Put both equations together, and the speed falls out. What is left can all be measured.",
          cue: "tube:beam",
          formula: "\\dfrac{e}{m} = \\dfrac{2V}{B^2r^2}",
        },
      ],
      stop: {
        question:
          "You raise the coil current and leave the anode voltage as it is. What does the ring do?",
        choices: [
          "It gets bigger, because the electrons get faster",
          "It keeps its size and gets brighter",
          "It turns into a straight line",
          "It gets smaller, because the force gets stronger",
        ],
        answer: 3,
        because:
          "$r = \\dfrac{mv}{eB}$. The speed depends only on the anode voltage, so a larger $B$ makes the circle tighter.",
      },
    },
    {
      id: "coils",
      title: "Two coils, one even field",
      lines: [
        {
          say: "For a clean circle the field has to be the same everywhere in the bulb. One coil can't do that.",
          cue: "coils:coils",
          formula: "",
        },
        {
          say: "Helmholtz took two equal coils, and put them as far apart as their radius. Where one gets weaker, the other gets stronger.",
          cue: "coils:gap,field",
        },
        {
          say: "Their field is easy to work out. n is the number of turns of each coil, and a the radius.",
          text: "Their field is easy to work out. $n$ is the number of turns of each coil, and $a$ the radius.",
          cue: "coils:field",
          formula:
            "B = \\left(\\tfrac{4}{5}\\right)^{3/2}\\dfrac{\\mu_0 n i}{a}",
        },
        {
          say: "Our coils have one hundred and thirty two turns and a radius of fourteen point seven five centimetres. One ampere gives this field.",
          text: "Our coils have 132 turns and a radius of 14.75 cm. One ampere gives this field.",
          cue: "coils",
          formula: "B = 8.05\\times 10^{-4}\\text{ T}",
        },
      ],
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Three supplies feed the tube. The one of the anode is dangerous, so touch nothing while it is on.",
          cue: "supplies",
          formula: "",
        },
        {
          say: "Let the tube warm up. Then raise the voltage, switch the coils on, and a ring appears.",
          cue: "steps:4",
        },
        {
          say: "Read the diameter with one eye in line with its mirror image on the scale. Otherwise parallax spoils the reading.",
          cue: "steps:5",
        },
        {
          say: "These are readings for one ampere. The square of the radius grows evenly with the voltage.",
          cue: "table",
        },
        {
          say: "So draw it: a straight line through zero. Its slope gives e over m. A stronger field makes a flatter line.",
          text: "So draw it: a straight line through zero. Its slope gives $e/m$. A stronger field makes a flatter line.",
          cue: "graph:one,more",
          formula: "\\dfrac{e}{m} = \\dfrac{2}{B^2 \\times \\text{slope}}",
        },
        {
          say: "Here the slope is zero point one seven six square centimetres per volt. The result is less than one percent away from the true value.",
          text: "Here the slope is $1.76\\times 10^{-5}$ m² per volt. The result is less than 1% away from the true value.",
          cue: "graph:one",
          formula: "\\dfrac{e}{m} = 1.75\\times 10^{11}\\text{ C/kg}",
        },
      ],
      stop: {
        question:
          "You read the diameter, but use it as the radius in the formula. What happens to e/m?",
        say: "You read the diameter, but use it as the radius in the formula. What happens to e over m?",
        choices: [
          "It comes out twice as big",
          "It comes out four times too small",
          "It comes out half as big",
          "It comes out four times too big",
        ],
        answer: 1,
        because:
          "$e/m$ goes with $1/r^2$. A radius that is twice too big makes the result four times too small.",
      },
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Why can you see the beam? Say it with Bohr: excited by a hit, and light on the way back.",
          cue: "board:1",
        },
        {
          say: "Derive the formula from the two equations, and know the true value.",
          cue: "board:3",
        },
        {
          say: "Say why there are two coils, and name the limits of the apparatus.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const amps = rand.of([1.2, 1.4, 1.6, 1.8]);
    const volts = rand.of([100, 150, 200, 250]);
    const b = rand.of([0.9, 1, 1.1]);
    // The ring that belongs to it, read to a millimetre.
    const d = tidy((200 * Math.sqrt((2 * volts) / EM)) / (b * 1e-3), 1);
    const ratio = (2 * volts) / ((b * 1e-3) ** 2 * (d / 200) ** 2);
    const [hv, wrong] = rand.of([
      [2.55, 486],
      [1.89, 656],
      [2.86, 434],
    ]);
    const slope = rand.of([1.1, 1.15, 1.2]);
    return [
      number(
        `The coils have 132 turns each and a radius of 0.1475 m. The current is ${amps} A. What is the field in mT? Take $B = 8.99\\times 10^{-7}\\, ni/a$.`,
        (8.99e-7 * 132 * amps * 1000) / 0.1475,
        "mT",
        `$8.99\\times 10^{-7} \\times \\dfrac{132 \\times ${amps}}{0.1475} = ${tidy(field(amps) * 1000, 3)}\\times 10^{-3}$ T.`,
      ),
      number(
        `At ${volts} V and $B = ${b}$ mT the ring is ${d.toFixed(1)} cm wide. What is $e/m$, in units of $10^{11}$ C/kg?`,
        ratio / 1e11,
        "× 10¹¹ C/kg",
        `$r = ${tidy(d / 2, 2)}$ cm $= ${tidy(d / 200, 4)}$ m. $\\dfrac{2 \\times ${volts}}{(${b}\\times 10^{-3})^2 \\times ${tidy(d / 200, 4)}^2} = ${tidy(ratio / 1e11, 2)}\\times 10^{11}$.`,
      ),
      number(
        `An excited hydrogen atom falls by ${hv} eV. What wavelength does its light have, in nm? Use $\\lambda = 1240/E$.`,
        1240 / hv,
        "nm",
        `$1240/${hv} \\approx ${tidy(1240 / hv, 0)}$ nm. This is a line of hydrogen, at ${wrong} nm in the tables.`,
      ),
      number(
        `Your graph of $r^2$ against $V$ has a slope of $${slope}\\times 10^{-5}$ m²/V, at $B = 1.0$ mT. What is $e/m$, in units of $10^{11}$ C/kg?`,
        2 / (1e-6 * slope * 1e-5) / 1e11,
        "× 10¹¹ C/kg",
        `$\\dfrac{2}{B^2 \\times \\text{slope}} = \\dfrac{2}{10^{-6} \\times ${slope}\\times 10^{-5}} = ${tidy(2 / slope, 2)}\\times 10^{11}$.`,
      ),
      sort(
        rand,
        "What happens to the ring?",
        {
          "Gets bigger": [
            "You raise the anode voltage",
            "You lower the coil current",
          ],
          "Gets smaller": [
            "You raise the coil current",
            "You lower the anode voltage",
          ],
        },
        "$r = \\dfrac{1}{B}\\sqrt{\\dfrac{2V}{e/m}}$: fast electrons turn in wide circles, and a strong field makes them tight.",
      ),
      order(
        rand,
        "From the hot cathode to the light: put it in order.",
        [
          "The heater makes the cathode hot, and electrons come out",
          "The anode voltage accelerates them",
          "The field bends their way into a circle",
          "An electron hits an atom of the gas and excites it",
          "The atom falls back and sends out a photon",
        ],
        "The electron makes no light itself. The atoms along its way do.",
      ),
      choice(
        rand,
        "The beam makes a spiral instead of a flat ring. What is wrong?",
        [
          "The beam does not start at a right angle to the field",
          "The anode voltage is a little too low",
          "The coil current flows in the wrong direction",
          "The room is not dark enough",
        ],
        "The part of the velocity along the field is not bent. So the electron also moves on sideways, and the way is a helix. Turn the tube a little.",
      ),
    ];
  },
  viva: [
    {
      ask: "Why can you see the way of the electrons?",
      say: "They hit atoms of the thin gas in the bulb and excite them. When the atoms fall back, they send out light along the way of the beam.",
    },
    {
      ask: "What do excitation and de-excitation mean in Bohr's model?",
      say: "Excitation lifts an electron of the atom to a higher level. De-excitation is the fall back, and the energy leaves as a photon with $hf = E_2 - E_1$.",
    },
    {
      ask: "What is thermionic emission?",
      say: "A hot metal gives some of its electrons enough energy to overcome the work function and leave.",
    },
    {
      ask: "Which fields act on the electron in this tube?",
      say: "In the gun the electric field between cathode and anode, which makes it fast. In the bulb only the magnetic field of the coils, which bends it.",
    },
    {
      ask: "Why is the way a circle?",
      say: "The magnetic force is always at a right angle to the motion and has the same strength. So it acts as a centripetal force.",
    },
    {
      ask: "Why are there two coils, and how far apart are they?",
      say: "Two equal coils at a distance equal to their radius give a nearly even field between them. One coil alone does not.",
    },
    {
      ask: "Does the magnetic field change the speed of the electron?",
      say: "No. The force is across the motion, so it does no work. Only the direction changes.",
    },
    {
      ask: "Derive the formula for e/m.",
      say: "From $eV = \\tfrac{1}{2}mv^2$ and $mv^2/r = evB$ we get $v = eBr/m$. Put it into the first, and $e/m = 2V/(B^2r^2)$.",
    },
    {
      ask: "What is the standard value of e/m?",
      say: "About 1.76 times ten to the eleven coulombs per kilogram.",
    },
    {
      ask: "What do you plot, and what does the slope tell you?",
      say: "$r^2$ against $V$. It is a line through zero, and its slope is $\\dfrac{2}{B^2(e/m)}$.",
    },
    {
      ask: "Why must the anode voltage not be higher than needed?",
      say: "Too high a voltage shortens the life of the tube, and it is dangerous. We stay below 275 volts.",
    },
    {
      ask: "Where do the errors come from?",
      say: "The ring is not sharp, reading it has parallax, the field of the earth adds to that of the coils, and hits make the electrons slower.",
    },
  ],
};
export default lesson;
