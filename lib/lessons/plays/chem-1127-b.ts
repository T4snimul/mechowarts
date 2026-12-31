import {
  around,
  elements,
  fillOrbitals,
  hybrids,
  melting,
  molecule,
  orbitalDiagram,
  oxygenIn,
  shapeNames,
  shellsOf,
  shielding,
  tidy,
  vapour,
} from "@/data/lessons/chem-1127/parts-chem1127-b";
import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

// ---- Molecules of two equal atoms ---------------------------------------------

const second = ["Li", "Be", "B", "C", "N", "O", "F", "Ne"];
/** Outer electrons of the molecule, and how they fill. */
const pairOf = (protons: number, charge: number) => {
  const all = 2 * (protons - 2) - charge;
  return { all, ...fillOrbitals(all, protons >= 8) };
};
const ionOf = (protons: number, charge: number) => {
  const name = second[protons - 3] + "_2";
  if (!charge) return name;
  const many = Math.abs(charge) > 1 ? Math.abs(charge) : "";
  return `${name}^{${many}${charge > 0 ? "+" : "-"}}`;
};

// ---- Hybrids --------------------------------------------------------------------

const pairsOf = (own: number, atoms: number, charge: number) => {
  const pairs = (own + atoms - charge) / 2;
  const alone = pairs - atoms;
  return { pairs, alone, shape: shapeNames[`${pairs},${alone}`] };
};

// ---- Boiling point of a solution ------------------------------------------------

/** Vapour pressure of pure water in atm, exactly 1 at 100 °C. */
const pure = (t: number) => vapour(t) / vapour(100);
/** Mole fraction of water, with so many grams in 1000 g of water. */
const share = (grams: number, molar: number) =>
  1000 / 18 / (1000 / 18 + grams / molar);
const riseOf = (grams: number, molar: number) => {
  let low = 100;
  let high = 115;
  for (let i = 0; i < 40; i++) {
    const middle = (low + high) / 2;
    if (pure(middle) * share(grams, molar) < 1) low = middle;
    else high = middle;
  }
  return low - 100;
};
const steam: Graph = { at: [100, 44, 500, 300], x: [97, 105], y: [0.85, 1.2] };

// ---- Water in its three states --------------------------------------------------

/** The pressure of a slider in atm: its powers of ten. */
const atm = (power: number) => 10 ** power;
const stateOf = (t: number, power: number) => {
  const p = atm(power);
  if (p < vapour(t)) return "vapour";
  return t < 0.01 && p < melting(t) ? "ice" : "water";
};
const map: Graph = { at: [110, 44, 520, 300], x: [-30, 130], y: [-3, 3] };

// ---- Heat of a reaction -----------------------------------------------------------

/** kJ at a temperature in K, when it is -20 kJ at 300 K. */
const heatAt = (t: number, before: number, after: number) =>
  -20 + ((after - before) * (t - 300)) / 1000;
const heat: Graph = { at: [90, 44, 510, 300], x: [250, 1050], y: [-46, 72] };

const gas: Graph = { at: [90, 44, 500, 300], x: [0, 42], y: [0, 48] };

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "periodic-table": {
    knobs: [{ id: "z", name: "Protons", from: 3, to: 20, step: 1, start: 11 }],
    goals: [
      {
        ask: "Find the element whose outer electrons feel the strongest pull of all shown here.",
        hint: "The pull grows across every period. So look at the ends of the periods.",
        done: ({ z }) => z === 18,
      },
      {
        ask: "Sodium has an effective charge of 2.2. Find another element with exactly the same value, but a lower ionization energy.",
        hint: "Stay in the group of sodium. The electron must sit farther out.",
        done: ({ z }) => z === 19,
      },
      {
        ask: "One more proton, and still the electron leaves more easily than in the element before. Find such a place inside a period.",
        hint: "Look where a new p subshell begins, or where the first p orbital gets a pair.",
        done: ({ z }) => [5, 8, 13, 16].includes(z),
      },
    ],
    show: ({ z }) => {
      const shells = shellsOf(z);
      const [symbol, name, energy] = elements[z - 1];
      const s = shielding(z);
      return {
        label: `An atom of ${name} with ${z} protons and ${shells.join(", ")} electrons in its shells.`,
        draw: [
          circle(220, 205, 30, `+${z}`),
          shells.map((many, i) => {
            const r = 70 + i * 40;
            const last = i === shells.length - 1;
            return [
              circle(220, 205, r, [], { tone: last ? "action" : "ink" }),
              Array.from({ length: many }, (_, k) =>
                dot(...around(220, 205, r, 90 + (360 * k) / many), {
                  tone: last ? "action" : "ink",
                }),
              ),
            ];
          }),
          text(540, 90, symbol),
          text(540, 130, name),
          line(470, 340, 620, 340),
          path(`M490 340v${-(z - s) * 22}h40v${(z - s) * 22}z`, {
            tone: "action",
            fill: true,
          }),
          path(`M560 340v${-energy / 14}h40v${energy / 14}z`, { fill: true }),
          text(510, 366, "Z*", { tone: "action" }),
          text(580, 366, "IE"),
        ],
        read: [
          ["Shielding S", String(tidy(s))],
          ["Z*", String(tidy(z - s))],
          ["Ionization energy", `${energy} kJ/mol`],
        ],
      };
    },
  },

  "molecular-structures": {
    knobs: [
      {
        id: "protons",
        name: "Protons in each atom",
        from: 3,
        to: 10,
        step: 1,
        start: 8,
      },
      { id: "charge", name: "Charge", from: -2, to: 2, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Find the molecule without a charge that has the strongest bond.",
        hint: "Fill all bonding orbitals, and leave pi star and sigma star of 2p empty.",
        done: ({ protons, charge }) => protons === 7 && charge === 0,
      },
      {
        ask: "Give two oxygen atoms the same bond order as that, by changing only the charge.",
        hint: "The two highest electrons of oxygen are antibonding. Take them away.",
        done: ({ protons, charge }) => protons === 8 && charge === 2,
      },
      {
        ask: "Which atoms do not form a neutral molecule at all? Find one of them.",
        hint: "The bond order has to be zero. Then every bonding pair has an antibonding one.",
        done: ({ protons, charge }) =>
          charge === 0 && pairOf(protons, 0).order === 0,
      },
    ],
    show: ({ protons, charge }) => {
      const { all, order, single } = pairOf(protons, charge);
      // Four pairs of orbitals of the second shell hold 16 electrons.
      if (all > 16)
        return {
          label: `${all} outer electrons do not fit in the orbitals of the second shell.`,
          draw: [
            text(340, 170, "not possible here"),
            text(340, 220, "only 16 electrons have room"),
          ],
          read: [["Outer electrons", String(all)]],
        };
      return {
        label: `Molecular orbitals of two ${second[protons - 3]} atoms with ${all} outer electrons.`,
        draw: orbitalDiagram(
          second[protons - 3],
          ionOf(protons, charge),
          protons - 2,
          all,
          protons >= 8,
        ),
        read: [
          ["Outer electrons", String(all)],
          ["Bond order", String(order)],
          ["Unpaired", String(single)],
          ["It is", single ? "paramagnetic" : "diamagnetic"],
        ],
      };
    },
  },

  hybridization: {
    knobs: [
      {
        id: "own",
        name: "Outer electrons of the middle atom",
        from: 2,
        to: 8,
        step: 1,
        start: 4,
      },
      {
        id: "atoms",
        name: "Fluorine atoms around it",
        from: 2,
        to: 7,
        step: 1,
        start: 4,
      },
      { id: "charge", name: "Charge", from: -2, to: 1, step: 1, start: 0 },
    ],
    goals: [
      {
        ask: "Build a flat triangle without a charge.",
        hint: "Three hybrids and no lone pair: the middle atom needs one electron for each bond.",
        done: ({ own, atoms, charge }) =>
          charge === 0 && pairsOf(own, atoms, charge).shape === "flat triangle",
      },
      {
        ask: "Four atoms can also lie in a flat square. Find how.",
        hint: "Two lone pairs have to sit above and below. So you need six pairs in all.",
        done: ({ own, atoms, charge }) =>
          pairsOf(own, atoms, charge).shape === "flat square",
      },
      {
        ask: "Phosphorus has five outer electrons. Make an ion of it that is an octahedron.",
        hint: "Six bonds need six electrons of its own. One of them has to come with the charge.",
        done: ({ own, atoms, charge }) =>
          own === 5 && pairsOf(own, atoms, charge).shape === "octahedron",
      },
    ],
    show: ({ own, atoms, charge }) => {
      const { pairs, alone, shape } = pairsOf(own, atoms, charge);
      const why =
        alone < 0
          ? "too few electrons for these bonds"
          : pairs % 1
            ? "one electron would be left alone"
            : "no common shape";
      const sign = charge
        ? `${Math.abs(charge) > 1 ? Math.abs(charge) : ""}${charge > 0 ? "+" : "−"}`
        : "";
      const draw: Draw = shape
        ? [
            molecule(340, 185, 135, pairs, alone, "X", "F"),
            sign ? text(520, 50, sign) : [],
            text(340, 384, shape, { tone: "action" }),
          ]
        : [text(340, 170, "not possible here"), text(340, 220, why)];
      return {
        label: shape
          ? `A middle atom X with ${atoms} fluorine atoms and ${alone} lone pairs: ${shape}.`
          : `Not possible here: ${why}.`,
        draw,
        read: shape
          ? [
              ["Hybrids H", String(pairs)],
              ["Lone pairs", String(alone)],
              [
                "Kind",
                hybrids[pairs].replace(/\^(\d)/g, (_, n) => "²³"[n - 2]),
              ],
            ]
          : [
              ["Hybrids H", String(pairs)],
              ["Lone pairs", "none fit"],
            ],
      };
    },
  },

  solutions: {
    knobs: [
      {
        id: "t",
        name: "Temperature",
        unit: "°C",
        from: 0,
        to: 40,
        step: 1,
        start: 30,
      },
      {
        id: "p",
        name: "Pressure of the air",
        unit: "atm",
        from: 0.5,
        to: 3,
        step: 0.1,
        start: 1,
      },
    ],
    goals: [
      {
        ask: "The fish in this tank need 10 mg of oxygen in a litre. Leave the air at 1 atm, and help them.",
        hint: "Cold water holds more gas.",
        done: ({ t, p }) => p === 1 && oxygenIn(t) >= 9.95,
      },
      {
        ask: "Now the water has to stay at 40 °C. Bring in at least 14 mg per litre.",
        hint: "By Henry's law, twice the pressure means twice the gas.",
        done: ({ t, p }) => t === 40 && oxygenIn(t) * p >= 14,
      },
    ],
    show: ({ t, p }) => {
      const at = placeIn(gas);
      const now = oxygenIn(t) * p;
      const [x, y] = at(t, now);
      return {
        label: `Oxygen in water against temperature at ${p} atm of air. At ${t} °C it is ${tidy(now, 1)} milligrams per litre.`,
        draw: [
          graph({
            ...gas,
            xName: "°C",
            yName: "mg/L",
            xMarks: [10, 20, 30],
            yMarks: [10, 20, 30, 40],
            curves: [
              { f: oxygenIn, to: 40, dashed: true, tone: "soft" },
              { f: (one) => oxygenIn(one) * p, to: 40 },
            ],
          }),
          line(x, 344, x, y, { dashed: true, tone: "action" }),
          dot(x, y, { tone: "action" }),
        ],
        read: [
          ["Oxygen", `${tidy(now, 1)} mg/L`],
          ["At 1 atm", `${tidy(oxygenIn(t), 1)} mg/L`],
        ],
      };
    },
  },

  "phase-diagram": {
    knobs: [
      {
        id: "t",
        name: "Temperature",
        unit: "°C",
        from: -15,
        to: 130,
        step: 1,
        start: 20,
      },
      {
        id: "power",
        name: "Pressure, as a power of ten",
        from: -3,
        to: 3,
        step: 0.05,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Make this water boil at 80 °C. Stop on the curve, or just below it.",
        hint: "Set 80 °C, and lower the pressure slowly until the water becomes vapour.",
        done: ({ t, power }) =>
          t === 80 &&
          stateOf(t, power) === "vapour" &&
          stateOf(t, power + 0.05) === "water",
      },
      {
        ask: "Melt ice at -4 °C, only by pressing.",
        hint: "Set -4 °C and raise the pressure. The melting curve leans to the left, so you meet it at hundreds of atmospheres.",
        done: ({ t, power }) => t === -4 && stateOf(t, power) === "water",
      },
      {
        ask: "Dry frozen coffee: at -4 °C, turn the ice into vapour without melting it.",
        hint: "Go down, below the triple point.",
        done: ({ t, power }) => t === -4 && stateOf(t, power) === "vapour",
      },
    ],
    show: ({ t, power }) => {
      const at = placeIn(map);
      const state = stateOf(t, power);
      const p = atm(power);
      // From the triple point up to 1000 atm.
      const melt: [number, number][] = [[0.01, Math.log10(vapour(0.01))]];
      for (let one = 0; one > -10; one -= 0.25) {
        const up = Math.log10(melting(one));
        if (up <= 3.02) melt.push([one, up]);
      }
      const [x, y] = at(t, power);
      const place: Record<string, [number, number]> = {
        ice: at(-15, 0.6),
        water: at(48, 1.4),
        vapour: at(90, -1.8),
      };
      const shown = p >= 10 ? tidy(p, 0) : Number(p.toPrecision(2));
      return {
        label: `Phase diagram of water with real numbers. At ${t} °C and ${shown} atmospheres it is ${state}.`,
        draw: [
          graph({
            ...map,
            curves: [{ f: (one) => Math.log10(vapour(one)) }],
          }).slice(2),
          arrow(110, 344, 650, 344),
          arrow(110, 344, 110, 24),
          text(646, 378, "°C", { at: "end" }),
          [0, 50, 100].map((mark) => {
            const [mx] = at(mark, 0);
            return [
              path(`M${mx} 338v12`),
              text(mx, 372, String(mark), { small: true }),
            ];
          }),
          text(126, 18, "atm, each step ten times", { at: "start" }),
          [-2, 0, 2].map((mark) => {
            const [, my] = at(0, mark);
            return [
              path(`M104 ${my}h12`),
              text(96, my, ["0.01", "1", "100"][mark / 2 + 1], {
                small: true,
                at: "end",
              }),
            ];
          }),
          path("M" + melt.map(([a, b]) => at(a, b).join(" ")).join("L")),
          Object.entries(place).map(([name, [px, py]]) =>
            text(px, py, name, { tone: name === state ? "action" : "soft" }),
          ),
          dot(x, y, { tone: "action" }),
          circle(x, y, 13, [], { tone: "action" }),
        ],
        read: [
          ["Pressure", `${shown} atm`],
          ["It is", state],
        ],
      };
    },
  },

  "dilute-solutions": {
    knobs: [
      {
        id: "grams",
        name: "Solute in 1 kg of water",
        unit: "g",
        from: 0,
        to: 360,
        step: 10,
        start: 60,
      },
      {
        id: "molar",
        name: "Molar mass of the solute",
        unit: "g/mol",
        from: 60,
        to: 340,
        step: 10,
        start: 60,
      },
    ],
    goals: [
      {
        ask: "180 g of an unknown sugar raise the boiling point by 0.5 K. How big is its molar mass?",
        hint: "Half a kelvin is about one mole in a kilogram of water. So 180 g have to be one mole.",
        done: ({ grams, molar }) =>
          grams === 180 && Math.abs(riseOf(grams, molar) - 0.5) < 0.015,
      },
      {
        ask: "Take a sugar of 340 g/mol. How much of it raises the boiling point just as much?",
        hint: "Only the number of moles counts. The molecules are heavier, so you need more grams.",
        done: ({ grams, molar }) =>
          molar === 340 && Math.abs(riseOf(grams, molar) - 0.5) < 0.015,
      },
      {
        ask: "Make the water boil at 102 °C or above.",
        hint: "You need about four moles. Small molecules bring the most moles for each gram.",
        done: ({ grams, molar }) => riseOf(grams, molar) >= 2,
      },
    ],
    show: ({ grams, molar }) => {
      const at = placeIn(steam);
      const rise = riseOf(grams, molar);
      const part = share(grams, molar);
      const [x0, y0] = at(100, 1);
      const [x1] = at(100 + rise, 1);
      return {
        label: `Vapour pressure of water and of the solution near 100 °C. The solution boils at ${tidy(100 + rise)} °C.`,
        draw: [
          graph({
            ...steam,
            xName: "°C",
            yName: "atm",
            xMarks: [98, 100, 102],
            yMarks: [0.9, 1, 1.1],
            curves: [{ f: pure }, { f: (t) => pure(t) * part, tone: "action" }],
          }),
          line(100, y0, 600, y0, { dashed: true }),
          line(x0, y0, x0, 344, { dashed: true, tone: "soft" }),
          line(x1, y0, x1, 344, { dashed: true, tone: "action" }),
          dot(x0, y0),
          dot(x1, y0, { tone: "action" }),
        ],
        read: [
          ["Moles in 1 kg", String(tidy(grams / molar))],
          ["Boils at", `${tidy(100 + rise)} °C`],
          ["Rise", `${tidy(rise)} K`],
        ],
      };
    },
  },

  thermochemistry: {
    knobs: [
      {
        id: "t",
        name: "Temperature",
        unit: "K",
        from: 300,
        to: 1000,
        step: 20,
        start: 300,
      },
      {
        id: "before",
        name: "Heat capacity of the reactants",
        unit: "J/K",
        from: 30,
        to: 70,
        step: 5,
        start: 40,
      },
      {
        id: "after",
        name: "Heat capacity of the products",
        unit: "J/K",
        from: 30,
        to: 70,
        step: 5,
        start: 50,
      },
    ],
    goals: [
      {
        ask: "This reaction gives out 20 kJ at 300 K. Set the heat capacities so that it gives out 20 kJ at 900 K too.",
        hint: "The two lines have to be parallel.",
        done: ({ t, before, after }) => t === 900 && before === after,
      },
      {
        ask: "Let it give out no heat at all: find where the two lines meet.",
        hint: "The products have to catch up. Give them a much larger heat capacity, and heat both.",
        done: ({ t, before, after }) =>
          Math.abs(heatAt(t, before, after)) <= 0.5,
      },
      {
        ask: "Now let it give out 30 kJ or more.",
        hint: "The lines have to move apart. So the reactants need the larger heat capacity.",
        done: ({ t, before, after }) => heatAt(t, before, after) <= -30,
      },
    ],
    show: ({ t, before, after }) => {
      const at = placeIn(heat);
      const reactants = (one: number) => (before * (one - 300)) / 1000;
      const products = (one: number) => -20 + (after * (one - 300)) / 1000;
      const now = heatAt(t, before, after);
      const [x, y1] = at(t, reactants(t));
      const [, y2] = at(t, products(t));
      const [, floor] = at(t, -46);
      const [nameX] = at(400, 0);
      return {
        label: `Enthalpy of reactants and products against temperature. At ${t} K the heat of reaction is ${tidy(now, 1)} kilojoules.`,
        draw: [
          arrow(90, floor, 620, floor),
          arrow(90, floor, 90, 24),
          text(106, 18, "H in kJ", { at: "start" }),
          text(606, floor + 32, "K"),
          [300, 600, 900].map((mark) => {
            const [mx] = at(mark, 0);
            return [
              path(`M${mx} ${floor - 6}v12`),
              text(mx, floor + 28, String(mark), { small: true }),
            ];
          }),
          graph({
            ...heat,
            curves: [
              { f: reactants, from: 300, to: 1000 },
              { f: products, from: 300, to: 1000, tone: "action" },
            ],
          }).slice(2),
          text(nameX, at(0, reactants(530))[1] - 24, "reactants"),
          text(nameX, at(0, -20)[1] + 24, "products", { tone: "action" }),
          Math.abs(y1 - y2) > 18
            ? arrow(x, y1, x, y2, { tone: "action" })
            : dot(x, y1, { tone: "action" }),
        ],
        read: [
          ["ΔCp", `${after - before} J/K`],
          ["ΔH", `${tidy(now, 1)} kJ`],
        ],
      };
    },
  },
};
