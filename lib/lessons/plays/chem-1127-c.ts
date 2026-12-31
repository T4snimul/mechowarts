import {
  acetic,
  acidPh,
  ammonia,
  etched,
  galvanic,
  potassium,
  tidy,
} from "@/data/lessons/chem-1127/parts-chem1127-c";
import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Graph,
} from "../draw";
import type { Play } from "../types";

// ---- Speed and temperature --------------------------------------------------

/** How many times faster than at 300 K, for a hill in kJ/mol. */
const faster = (hill: number, t: number) =>
  Math.exp(((hill * 1000) / 8.314) * (1 / 300 - 1 / t));
const speeds: Graph = { at: [110, 50, 510, 300], x: [300, 350], y: [0, 3.2] };

// ---- Ammonia ----------------------------------------------------------------

const yields: Graph = { at: [90, 50, 520, 300], x: [0, 400], y: [0, 70] };

// ---- Conductance ------------------------------------------------------------

const conduct: Graph = { at: [100, 50, 520, 290], x: [1, 5], y: [0, 420] };

// ---- Zinc and copper --------------------------------------------------------

/** Nernst at 25 degrees, for the powers of ten of the two. */
const volts = (zinc: number, copper: number) =>
  1.1 + (0.0591 / 2) * (copper - zinc);

// ---- Etching ----------------------------------------------------------------

/** The gap in 35 thick copper, in micrometres. */
const gap = (opening: number, eaten: number) => ({
  top: opening + 2 * eaten,
  bottom: eaten < 35 ? 0 : opening + 2 * Math.sqrt(eaten ** 2 - 35 ** 2),
});

// ---- Oxide on silicon -------------------------------------------------------

/** Thickness in micrometres at 1100 degrees, after Deal and Grove. */
function grown(hours: number, steam: boolean) {
  const [a, b, start] = steam ? [0.11, 0.51, 0] : [0.09, 0.027, 0.076];
  return (-a + Math.sqrt(a * a + 4 * b * (hours + start))) / 2;
}

// ---- From uranium to lead ---------------------------------------------------

const names =
  "Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf".split(
    " ",
  );
const chart: Graph = { at: [90, 40, 420, 310], x: [122, 148], y: [75, 99] };
/** The real chain: a is alpha, b is beta. */
const nature = "abbaaaaabbabba";
const chainOf = (steps: string) => {
  let [n, z] = [146, 92];
  return [
    [n, z],
    ...[...steps].map((one) => {
      n -= one === "a" ? 2 : 1;
      z += one === "a" ? -2 : 1;
      return [n, z];
    }),
  ];
};
const drawn = (steps: string) =>
  chainOf(steps)
    .map(([n, z], i) => `${i ? "L" : "M"}${placeIn(chart)(n, z).join(" ")}`)
    .join("");

/** 0.0032 as 3.2 × 10⁻³, for a line of plain text. */
function power(value: number) {
  const [digits, ten] = (10 ** value).toExponential(1).split("e");
  if (Number(ten) === 0) return Number(digits).toString();
  return `${Number(digits)} × 10⁻${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.abs(Number(ten))]}`;
}

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "chemical-kinetics": {
    knobs: [
      {
        id: "hill",
        name: "Activation energy",
        unit: "kJ/mol",
        from: 20,
        to: 120,
        step: 1,
        start: 40,
      },
      {
        id: "t",
        name: "Temperature",
        unit: "K",
        from: 300,
        to: 350,
        step: 1,
        start: 300,
      },
    ],
    goals: [
      {
        ask: "People say that ten degrees more double the speed. For which activation energy is that true, from 300 K on?",
        hint: "Set 310 K first. Then change the hill until the speed is 2 times.",
        done: ({ hill, t }) =>
          t === 310 && Math.abs(faster(hill, t) - 2) < 0.03,
      },
      {
        ask: "Make a reaction ten times as fast, and stay below 320 K.",
        hint: "Which reaction feels heat more: one with a low hill or one with a high hill?",
        done: ({ hill, t }) => t < 320 && faster(hill, t) >= 10,
      },
      {
        ask: "Now heat by the full 50 degrees, but stay below four times the speed.",
        hint: "With a very low hill, most collisions already have enough energy.",
        done: ({ hill, t }) => t === 350 && faster(hill, t) < 4,
      },
    ],
    show: ({ hill, t }) => {
      const now = faster(hill, t);
      const f = (at: number) => Math.log10(faster(hill, at));
      return {
        label: `The speed against the temperature. The scale of the speed goes in steps of ten times. At ${t} kelvin the reaction is ${tidy(now)} times as fast as at 300.`,
        draw: [
          graph({
            ...speeds,
            xName: "T (K)",
            yName: "speed, against 300 K",
            xMarks: [300, 310, 320, 330],
            yMarks: [
              [0, "1"],
              [1, "10"],
              [2, "100"],
              [3, "1000"],
            ],
            curves: [
              { f: (at) => Math.log10(faster(20, at)), tone: "soft" },
              { f: (at) => Math.log10(faster(120, at)), tone: "soft" },
              { f, tone: "action" },
            ],
          }),
          dot(...placeIn(speeds)(t, f(t)), { tone: "action" }),
        ],
        read: [
          ["Heated by", `${t - 300} K`],
          ["Speed", `${now < 100 ? tidy(now, 2) : tidy(now, 0)} times`],
        ],
      };
    },
  },
  equilibrium: {
    knobs: [
      {
        id: "t",
        name: "Temperature",
        unit: "°C",
        from: 350,
        to: 550,
        step: 10,
        start: 500,
      },
      {
        id: "p",
        name: "Pressure",
        unit: "atm",
        from: 10,
        to: 400,
        step: 10,
        start: 100,
      },
    ],
    goals: [
      {
        ask: "Turn more than half of the mixture into ammonia.",
        hint: "The reaction gives off heat and makes fewer molecules. What does it like?",
        done: ({ t, p }) => ammonia(t, p) > 50,
      },
      {
        ask: "The catalyst is too slow below 450 °C. Get 30% without going colder than that.",
        hint: "Only one thing is left that can help: the pressure.",
        done: ({ t, p }) => t >= 450 && ammonia(t, p) >= 30,
      },
      {
        ask: "At 400 °C and 100 atm there is 24% ammonia. Get the same 24% at 450 °C.",
        hint: "Fifty degrees more cost a lot. Try twice the pressure.",
        done: ({ t, p }) => t === 450 && Math.abs(ammonia(t, p) - 24) < 1,
      },
    ],
    show: ({ t, p }) => {
      const now = ammonia(t, p);
      return {
        label: `The share of ammonia against the pressure, at ${t} degrees. At ${p} atmospheres it is ${tidy(now)} percent.`,
        draw: [
          graph({
            ...yields,
            xName: "atm",
            yName: "% NH_3",
            xMarks: [100, 200, 300],
            yMarks: [20, 40, 60],
            curves: [
              { f: (x) => (x ? ammonia(350, x) : 0), tone: "soft" },
              { f: (x) => (x ? ammonia(550, x) : 0), tone: "soft" },
              {
                f: (x) => (x ? ammonia(t, x) : 0),
                tone: "action",
              },
            ],
          }),
          text(400, 90, "350 °C", { at: "end" }),
          text(610, 310, "550 °C", { at: "end" }),
          dot(...placeIn(yields)(p, now), { tone: "action" }),
        ],
        read: [
          ["Ammonia", `${tidy(now)}%`],
          ["Catalyst", t < 450 ? "too slow" : "works well"],
        ],
      };
    },
  },
  "water-ph": {
    knobs: [
      {
        id: "thin",
        name: "Dilution, −log c",
        from: 0,
        to: 9,
        step: 0.5,
        start: 1,
      },
      { id: "pKa", name: "pKa", from: -2, to: 9, step: 1, start: 7 },
    ],
    goals: [
      {
        ask: "Take a strong acid, with a pKa of 0 or less, and give it a pH of 3.",
        hint: "A strong acid splits up completely. So its pH is −log c.",
        done: ({ thin, pKa }) =>
          pKa <= 0 && Math.abs(acidPh(10 ** -thin, pKa) - 3) < 0.1,
      },
      {
        ask: "Now the same pH of 3 with a weak acid, pKa of 4 or more.",
        hint: "Only a few of its molecules split. So you need many more of them.",
        done: ({ thin, pKa }) =>
          pKa >= 4 && Math.abs(acidPh(10 ** -thin, pKa) - 3) < 0.1,
      },
      {
        ask: "Thin a strong acid to 0.00000001 mol/L. Is its pH 8?",
        hint: "Set the dilution to 8 and pKa to 0 or less. Water has hydrogen ions of its own.",
        done: ({ thin, pKa }) => thin === 8 && pKa <= 0,
      },
    ],
    show: ({ thin, pKa }) => {
      const c = 10 ** -thin;
      const ph = acidPh(c, pKa);
      const split = 10 ** -pKa / (10 ** -pKa + 10 ** -ph);
      const many = Math.round(split * 10);
      const x = 60 + ph * 40;
      return {
        label: `A scale of pH from 0 to 14 with a pointer at ${tidy(ph, 2)}. Below it are ten molecules of the acid, and ${many} of them have split up.`,
        draw: [
          line(20, 130, 620, 130),
          path(
            Array.from({ length: 15 }, (_, i) => `M${60 + i * 40} 120v20`).join(
              "",
            ),
          ),
          text(60, 170, "0"),
          text(340, 170, "7"),
          text(620, 170, "14"),
          text(150, 170, "acid"),
          text(520, 170, "basic"),
          path(`M${x} 122l-14 -30h28z`, {
            tone: "action",
            fill: true,
          }),
          text(x < 60 ? 60 : x, 64, `pH ${ph.toFixed(1)}`.replace("-", "−"), {
            tone: "action",
          }),
          Array.from({ length: 10 }, (_, i) => {
            const at = 70 + i * 60;
            const off = i < many;
            return [
              circle(at, 280, 18, "A", { tone: off ? "action" : "ink" }),
              circle(off ? at + 6 : at + 27, off ? 236 : 280, 8, [], {
                tone: off ? "action" : "ink",
              }),
            ];
          }),
          text(340, 350, "split up: teal, H^+ has left"),
        ],
        read: [
          ["c", `${power(-thin)} mol/L`],
          ["pH", ph.toFixed(2).replace("-", "−")],
          [
            "Split",
            split > 0.9995
              ? "all"
              : split < 0.0001
                ? "almost none"
                : `${tidy(100 * split, 2)}%`,
          ],
        ],
      };
    },
  },
  "solution-conductance": {
    knobs: [
      {
        id: "thin",
        name: "Dilution, −log c",
        from: 1,
        to: 5,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "Thin the two solutions until acetic acid conducts better than potassium chloride.",
        hint: "Go on for long. Hydrogen ions are very quick, once the acid has split up.",
        done: ({ thin }) => acetic(10 ** -thin) > potassium(10 ** -thin),
      },
      {
        ask: "Find the dilution where half of the acetic acid has split.",
        hint: "Then its conductance is half of its limit of 390.7.",
        done: ({ thin }) => Math.abs(acetic(10 ** -thin) / 390.7 - 0.5) < 0.03,
      },
      {
        ask: "Bring the salt to within 1% of its limit of 149.9, while less than 30% of the acid has split.",
        hint: "The salt is there early: 148.4 is enough. Go back a bit.",
        done: ({ thin }) =>
          potassium(10 ** -thin) >= 148.4 && acetic(10 ** -thin) / 390.7 < 0.3,
      },
    ],
    show: ({ thin }) => {
      const c = 10 ** -thin;
      return {
        label: `Equivalent conductance against dilution. The salt rises a little to its limit. Acetic acid stays low, and then rises steeply. Now the salt has ${tidy(potassium(c))} and the acid ${tidy(acetic(c))}.`,
        draw: [
          graph({
            ...conduct,
            xName: "−log c",
            yName: "conductance",
            xMarks: [2, 3, 4],
            yMarks: [100, 200, 300],
            curves: [
              { f: (x) => potassium(10 ** -x) },
              { f: (x) => acetic(10 ** -x), tone: "action" },
              { f: () => 390.7, dashed: true, tone: "action" },
            ],
          }),
          text(120, 200, "KCl", { at: "start" }),
          text(120, 306, "acetic acid", { at: "start", tone: "action" }),
          text(120, 98, "limit of the acid", { at: "start", tone: "action" }),
          dot(...placeIn(conduct)(thin, potassium(c))),
          dot(...placeIn(conduct)(thin, acetic(c)), { tone: "action" }),
        ],
        read: [
          ["c", `${power(-thin)} mol/L`],
          ["KCl", tidy(potassium(c)).toFixed(1)],
          ["Acetic acid", tidy(acetic(c)).toFixed(1)],
          ["Acid split", `${tidy((100 * acetic(c)) / 390.7)}%`],
        ],
      };
    },
  },
  electrochemistry: {
    knobs: [
      {
        id: "zinc",
        name: "log [Zn²⁺]",
        from: -6,
        to: 0,
        step: 0.5,
        start: 0,
      },
      {
        id: "copper",
        name: "log [Cu²⁺]",
        from: -6,
        to: 0,
        step: 0.5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Bring the cell above 1.20 V.",
        hint: "Zinc wants to go into the solution. When is there most room for its ions?",
        done: ({ zinc, copper }) => volts(zinc, copper) > 1.2,
      },
      {
        ask: "Thin both solutions at least a hundred times, but keep exactly 1.10 V.",
        hint: "The voltage only asks for the ratio of the two.",
        done: ({ zinc, copper }) => zinc === copper && zinc <= -2,
      },
      {
        ask: "Make the cell as weak as you can here.",
        hint: "Take away what the reaction needs, and leave what it makes.",
        done: ({ zinc, copper }) => zinc === 0 && copper === -6,
      },
    ],
    show: ({ zinc, copper }) => {
      const now = volts(zinc, copper);
      const spots = [
        [76, 262],
        [150, 256],
        [184, 276],
        [76, 300],
        [150, 300],
        [186, 320],
        [76, 338],
      ];
      return {
        label: `A cell of zinc on the left and copper on the right, with a salt bridge. The meter shows ${now.toFixed(2)} volts. Electrons run from zinc to copper.`,
        draw: [
          galvanic({
            left: "Zn",
            right: "Cu",
            ions: ["Zn^{2+}", "Cu^{2+}"],
          }),
          spots
            .slice(0, Math.ceil(7 + zinc))
            .map(([x, y]) => circle(x, y, 9, [], { tone: "action" })),
          spots
            .slice(0, Math.ceil(7 + copper))
            .map(([x, y]) => circle(680 - x, y, 9, [], { tone: "action" })),
          text(340, 290, `${now.toFixed(2)} V`, { tone: "action" }),
        ],
        read: [
          ["[Zn²⁺]", `${power(zinc)} mol/L`],
          ["[Cu²⁺]", `${power(copper)} mol/L`],
          ["Voltage", `${now.toFixed(2)} V`],
        ],
      };
    },
  },
  "etching-metal": {
    knobs: [
      {
        id: "opening",
        name: "Opening in the mask",
        unit: "µm",
        from: 50,
        to: 160,
        step: 5,
        start: 100,
      },
      {
        id: "time",
        name: "Time in the bath",
        unit: "min",
        from: 0,
        to: 6,
        step: 0.1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Etch until the board is free under the whole opening.",
        hint: "The copper is 35 µm thick, and the bath eats 12 µm in a minute.",
        done: ({ time }) => 12 * time >= 35,
      },
      {
        ask: "The gap should be 200 µm wide at the top, with the board free below.",
        hint: "The bath eats under the mask on both sides. So the opening has to be smaller than the gap.",
        done: ({ opening, time }) =>
          12 * time >= 35 && Math.abs(opening + 24 * time - 200) <= 3,
      },
      {
        ask: "Make the walls steep: the gap at most 25 µm wider at the top than at the bottom.",
        hint: "Etch on after the board is free. The foot of the wall moves faster then.",
        done: ({ opening, time }) => {
          const { top, bottom } = gap(opening, 12 * time);
          return bottom > 0 && top - bottom <= 25;
        },
      },
    ],
    show: ({ opening, time }) => {
      const eaten = 12 * time;
      const { top, bottom } = gap(opening, eaten);
      const [l, r] = [340 - opening, 340 + opening];
      return {
        label: `Copper under a mask with an opening of ${opening} micrometres. After ${time} minutes the bath has eaten ${tidy(eaten)} micrometres down and to both sides.`,
        draw: [
          etched(opening, 35, eaten),
          line(l, 150, r, 150, { tone: "action" }),
          path(`M${l} 142v16M${r} 142v16`, { tone: "action" }),
          text(340, 122, `opening ${opening} µm`, { tone: "action" }),
          text(40, 122, "mask", { at: "start" }),
          text(40, 60, "copper: 35 µm, bath: 12 µm in a minute", {
            at: "start",
          }),
        ],
        read: [
          ["Eaten", `${tidy(eaten)} µm`],
          ["Gap at the top", `${tidy(top, 0)} µm`],
          ["At the bottom", bottom ? `${tidy(bottom, 0)} µm` : "closed"],
        ],
      };
    },
  },
  "silicon-chemistry": {
    knobs: [
      {
        id: "hours",
        name: "Time at 1100 °C",
        unit: "h",
        from: 0.1,
        to: 10,
        step: 0.1,
        start: 1,
      },
      {
        id: "steam",
        name: "Steam: 0 no, 1 yes",
        from: 0,
        to: 1,
        step: 1,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Grow at least 0.5 µm of oxide in less than an hour.",
        hint: "Dry oxygen needs far too long. Water gets through the oxide much better.",
        done: ({ hours, steam }) => hours < 1 && grown(hours, !!steam) >= 0.5,
      },
      {
        ask: "The oxide under a gate must be dense, so it is grown dry. Make 0.30 µm.",
        hint: "Set steam to 0. It takes some hours.",
        done: ({ hours, steam }) =>
          !steam && Math.abs(grown(hours, false) - 0.3) < 0.005,
      },
      {
        ask: "One hour of steam gives 0.66 µm. Get twice as much, 1.32 µm, also with steam.",
        hint: "Two hours are not enough. The thicker the oxide, the longer the way through it.",
        done: ({ hours, steam }) =>
          !!steam && Math.abs(grown(hours, true) - 1.32) < 0.02,
      },
    ],
    show: ({ hours, steam }) => {
      const thick = grown(hours, !!steam);
      const up = 0.56 * thick * 100;
      const down = 0.44 * thick * 100;
      return {
        label: `A cut through a silicon wafer after ${hours} hours in ${steam ? "steam" : "dry oxygen"}. The oxide is ${tidy(thick, 2)} micrometres thick. A bit less than half of it lies below the old surface.`,
        draw: [
          path(`M60 ${220 - up}H400V${220 + down}H60z`, {
            tone: "action",
            fill: true,
          }),
          path(`M60 ${220 + down}V390H400V${220 + down}`),
          text(230, 360, "Si"),
          line(40, 220, 430, 220, { dashed: true }),
          text(444, 220, "old surface", { at: "start" }),
          text(444, 140, "SiO_2", { at: "start", tone: "action" }),
          line(438, 144, 396, 220 - (up - down) / 2, { tone: "action" }),
          arrow(180, 30, 180, 76),
          arrow(280, 30, 280, 76),
          text(300, 44, steam ? "H_2O" : "O_2", { at: "start" }),
        ],
        read: [
          ["Oxide", `${tidy(thick, 2)} µm`],
          ["Silicon used up", `${tidy(0.44 * thick, 2)} µm`],
        ],
      };
    },
  },
  "nuclear-chemistry": {
    knobs: [
      { id: "a", name: "Alpha rays", from: 0, to: 8, step: 1, start: 0 },
      { id: "b", name: "Beta rays", from: 0, to: 6, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Start at uranium 238, send out some rays, and end at uranium again, only lighter.",
        hint: "An alpha takes two protons away. How many betas bring them back?",
        done: ({ a, b }) => a > 0 && b === 2 * a,
      },
      {
        ask: "Reach radon 222, the radioactive gas that gathers in cellars. It has 86 protons.",
        hint: "Only alpha changes the mass, by 4 each time. Then count the protons.",
        done: ({ a, b }) => a === 4 && b === 2,
      },
      {
        ask: "Reach the end of the chain: lead 206, with 82 protons.",
        hint: "The mass falls by 32. That gives the alphas, and the protons give the betas.",
        done: ({ a, b }) => a === 8 && b === 6,
      },
    ],
    show: ({ a, b }) => {
      const mass = 238 - 4 * a;
      const z = 92 - 2 * a + b;
      const n = mass - z;
      const real = Array.from({ length: nature.length + 1 }, (_, i) =>
        nature.slice(0, i),
      ).some(
        (way) =>
          way.replaceAll("b", "").length === a &&
          way.replaceAll("a", "").length === b,
      );
      return {
        label: `A chart of protons against neutrons. From uranium 238, ${a} alpha rays lead down to the left, and ${b} beta rays up to the left, to ${names[z - 76]} ${mass}. A thin line shows the real chain down to lead 206.`,
        draw: [
          graph({
            ...chart,
            xName: "neutrons",
            yName: "protons",
            xMarks: [126, 134],
            yMarks: [82, 86, 92],
          }),
          path(drawn(nature), { tone: "soft" }),
          path(drawn("a".repeat(a) + "b".repeat(b)), {
            tone: "action",
          }),
          dot(...placeIn(chart)(146, 92)),
          dot(...placeIn(chart)(124, 82)),
          dot(...placeIn(chart)(n, z), { tone: "action" }),
          text(600, 120, names[z - 76], { tone: "action" }),
          text(600, 156, String(mass), { tone: "action" }),
          text(600, 250, "α: down 2"),
          text(600, 286, "β: up 1"),
        ],
        read: [
          ["Atom", `${names[z - 76]}-${mass}`],
          ["Protons", String(z)],
          ["Neutrons", String(n)],
          ["In the real chain", real ? "yes" : "no"],
        ],
      };
    },
  },
};
