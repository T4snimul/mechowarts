/** Shapes and numbers that the middle lessons of Chem 1127 share. */
import {
  arrow,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** A number for a sentence, without zeros that say nothing. */
export const tidy = (value: number, places = 2) =>
  Number(value.toFixed(places)) || 0;

/** The place at a distance from (x, y). The angle turns to the left. */
export const around = (
  x: number,
  y: number,
  far: number,
  angle: number,
): [number, number] => [
  x + far * Math.cos((angle * Math.PI) / 180),
  y - far * Math.sin((angle * Math.PI) / 180),
];

// ---- Structures -------------------------------------------------------------

type Ends = Look & { from?: number; to?: number };
/** Both ends of a bond, without the room that the letters need. */
function shorter(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  from: number,
  to: number,
) {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / long, (y2 - y1) / long];
  return {
    a: [x1 + ux * from, y1 + uy * from],
    b: [x2 - ux * to, y2 - uy * to],
    /** Square to the bond. */
    side: [-uy, ux],
  };
}

/** One, two or three lines between the middles of two atoms. */
export function bond(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  { order = 1, from = 24, to = 24, ...look }: Ends & { order?: number } = {},
): Draw {
  const { a, b, side } = shorter(x1, y1, x2, y2, from, to);
  const shifts = order === 1 ? [0] : order === 2 ? [-6, 6] : [-11, 0, 11];
  return path(
    shifts
      .map(
        (s) =>
          `M${a[0] + side[0] * s} ${a[1] + side[1] * s}L${b[0] + side[0] * s} ${b[1] + side[1] * s}`,
      )
      .join(""),
    look,
  );
}

/** A bond that comes out of the paper. */
export function wedge(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  { from = 24, to = 24, ...look }: Ends = {},
): Draw {
  const { a, b, side } = shorter(x1, y1, x2, y2, from, to);
  return path(
    `M${a[0]} ${a[1]}L${b[0] + side[0] * 9} ${b[1] + side[1] * 9}L${b[0] - side[0] * 9} ${b[1] - side[1] * 9}z`,
    { ...look, fill: true },
  );
}

/** A bond that goes behind the paper. */
export function hash(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  { from = 24, to = 24, ...look }: Ends = {},
): Draw {
  const { a, b, side } = shorter(x1, y1, x2, y2, from, to);
  return path(
    [0.08, 0.31, 0.54, 0.77, 1]
      .map((t) => {
        const [x, y] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        const w = 2 + 7 * t;
        return `M${x + side[0] * w} ${y + side[1] * w}L${x - side[0] * w} ${y - side[1] * w}`;
      })
      .join(""),
    look,
  );
}

const spot = (x: number, y: number) =>
  `M${x - 4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z`;
/** A lone pair beside an atom, on the side of the angle. */
export function lone(
  x: number,
  y: number,
  angle: number,
  { far = 27, ...look }: Look & { far?: number } = {},
): Draw {
  const [cx, cy] = around(x, y, far, angle);
  const [dx, dy] = around(0, 0, 8, angle + 90);
  return path(spot(cx + dx, cy + dy) + spot(cx - dx, cy - dy), {
    ...look,
    fill: true,
  });
}

/** An arc for an angle, from one direction to another, turning left. */
export function arc(
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
): Draw {
  const [ax, ay] = around(x, y, r, from);
  const [bx, by] = around(x, y, r, to);
  return path(
    `M${ax} ${ay}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 0 ${bx} ${by}`,
    look,
  );
}

// ---- Electron pairs around a central atom -----------------------------------

type Place = [x: number, y: number, how: "flat" | "front" | "back"];
const turned = (angle: number, how: Place[2] = "flat", far = 1): Place => [
  far * Math.cos((angle * Math.PI) / 180),
  -far * Math.sin((angle * Math.PI) / 180),
  how,
];
/** Where 2 to 7 pairs sit, on paper. Every length is a part of one bond. */
const places: Record<number, Place[]> = {
  2: [turned(0), turned(180)],
  3: [turned(90), turned(210), turned(330)],
  4: [
    turned(90),
    turned(200),
    turned(285, "front", 0.95),
    turned(335, "back", 0.95),
  ],
  5: [
    turned(90),
    turned(270),
    turned(180),
    turned(328, "front"),
    turned(32, "back"),
  ],
  6: [
    turned(90),
    turned(270),
    turned(28, "back"),
    turned(152, "back"),
    turned(208, "front"),
    turned(332, "front"),
  ],
  7: [
    turned(90),
    turned(270),
    [1, 0, "flat"],
    [0.42, -0.6, "back"],
    [-0.85, -0.3, "back"],
    [-0.85, 0.3, "front"],
    [0.42, 0.6, "front"],
  ],
};
/** Water and its like: two bonds in the paper, 104.5 degrees apart. */
const bent = [turned(52), turned(128), turned(217.75), turned(322.25)];
/** Six bonds that make room for a lone pair on the upper right (XeF6). */
const distorted = [
  turned(98),
  turned(270),
  turned(6, "back"),
  turned(152, "back"),
  turned(208, "front"),
  turned(322, "front"),
  turned(51),
];
/** The places that lone pairs take first. */
const taken: Record<string, number[]> = {
  "3,1": [0],
  "4,1": [0],
  "4,2": [0, 1],
  "5,1": [2],
  "5,2": [3, 4],
  "5,3": [2, 3, 4],
  "6,1": [1],
  "6,2": [0, 1],
  "7,1": [6],
  "7,2": [0, 1],
};

/** A molecule with all its bonds and the lone pairs of the central atom. */
export function molecule(
  x: number,
  y: number,
  long: number,
  pairs: number,
  alone: number,
  center: string,
  outer: string,
  look: Look & { lobes?: Look } = {},
): Draw {
  const { lobes = { tone: "action" }, ...rest } = look;
  const wide = (name: string) =>
    name.replace(/[_^]./g, "").length > 1 ? 29 : 24;
  const free = taken[`${pairs},${alone}`] ?? [];
  return [
    text(x, y, center, rest),
    (pairs === 4 && alone === 2
      ? bent
      : pairs === 7 && alone === 1
        ? distorted
        : places[pairs]
    ).map(([dx, dy, how], i) => {
      const [px, py] = [x + dx * long, y + dy * long];
      if (free.includes(i)) {
        // A fat lobe with two electrons in it.
        const angle = (Math.atan2(-dy, dx) * 180) / Math.PI;
        const [ax, ay] = around(x, y, 22, angle);
        const [lx, ly] = around(x, y, long * 0.95, angle + 32);
        const [rx, ry] = around(x, y, long * 0.95, angle - 32);
        return [
          path(`M${ax} ${ay}C${lx} ${ly} ${rx} ${ry} ${ax} ${ay}z`, {
            ...rest,
            ...lobes,
          }),
          lone(x, y, angle, { ...rest, ...lobes, far: long * 0.58 }),
        ];
      }
      const ends = { ...rest, from: wide(center), to: wide(outer) };
      return [
        how === "front"
          ? wedge(x, y, px, py, ends)
          : how === "back"
            ? hash(x, y, px, py, ends)
            : bond(x, y, px, py, ends),
        text(px, py, outer, rest),
      ];
    }),
  ];
}

// ---- Electrons in orbitals --------------------------------------------------

/** One electron: an arrow up or down on its level. */
export const spin = (x: number, y: number, up: boolean, look?: Look): Draw =>
  up
    ? path(
        `M${x} ${y + 14}V${y - 20}M${x - 7} ${y - 11}L${x} ${y - 20}L${x + 7} ${y - 11}`,
        look,
      )
    : path(
        `M${x} ${y - 20}V${y + 14}M${x - 7} ${y + 5}L${x} ${y + 14}L${x + 7} ${y + 5}`,
        look,
      );

/** How electrons sit in orbitals of the same energy: first one in each. */
export const hund = (electrons: number, orbitals: number) =>
  Array.from(
    { length: orbitals },
    (_, i) => (electrons > i ? 1 : 0) + (electrons > orbitals + i ? 1 : 0),
  );

/** Boxes for the orbitals of one subshell, with their electrons. */
export function boxes(
  x: number,
  y: number,
  electrons: number[],
  name = "",
  look?: Look,
): Draw {
  const w = 46;
  return [
    electrons.map((count, i) => [
      path(`M${x + i * w} ${y - 25}h${w}v50h${-w}z`, look),
      count ? spin(x + i * w + (count > 1 ? 14 : 23), y + 3, true, look) : [],
      count > 1 ? spin(x + i * w + 32, y + 3, false, look) : [],
    ]),
    name ? text(x + (electrons.length * w) / 2, y + 48, name, look) : [],
  ];
}

// ---- Molecular orbitals -----------------------------------------------------

type Level = { name: string; part: string; many: number; bonding: boolean };
const s2 = { name: "σ_{2s}", part: "s", many: 1, bonding: true };
const s2star = { name: "σ*_{2s}", part: "sstar", many: 1, bonding: false };
const pi = { name: "π_{2p}", part: "pi", many: 2, bonding: true };
const sigma = { name: "σ_{2p}", part: "sigma", many: 1, bonding: true };
const piStar = { name: "π*_{2p}", part: "pistar", many: 2, bonding: false };
const sigmaStar = {
  name: "σ*_{2p}",
  part: "sigmastar",
  many: 1,
  bonding: false,
};
/** Up to N2 the sigma orbital of 2p lies above pi. From O2 on it lies below. */
export const levelsOf = (likeOxygen: boolean): Level[] => [
  s2,
  s2star,
  ...(likeOxygen ? [sigma, pi] : [pi, sigma]),
  piStar,
  sigmaStar,
];

/** Fills the valence electrons of a molecule of two equal atoms. */
export function fillOrbitals(electrons: number, likeOxygen: boolean) {
  let left = electrons;
  let bonding = 0;
  let against = 0;
  let single = 0;
  const filled = levelsOf(likeOxygen).map((level) => {
    const here = Math.min(left, 2 * level.many);
    left -= here;
    if (level.bonding) bonding += here;
    else against += here;
    const each = hund(here, level.many);
    single += each.filter((one) => one === 1).length;
    return { ...level, each };
  });
  return { filled, bonding, against, single, order: (bonding - against) / 2 };
}

const heights = [386, 318, 238, 178, 98, 42];
/** The energy levels: atom, molecule, atom. */
export function orbitalDiagram(
  atom: string,
  name: string,
  /** Valence electrons of one atom: 5 for nitrogen. */
  own: number,
  /** Valence electrons of the molecule. */
  all: number,
  likeOxygen: boolean,
): Draw {
  const { filled } = fillOrbitals(all, likeOxygen);
  const slot = (x: number, y: number, count: number, look?: Look) => [
    line(x, y, x + 48, y, look),
    count ? spin(x + (count > 1 ? 15 : 24), y, true, look) : [],
    count > 1 ? spin(x + 33, y, false, look) : [],
  ];
  const side = (x: number): Draw => [
    hund(Math.max(0, own - 2), 3).map((count, i) =>
      slot(x + i * 38, 150, count, { part: "atoms" }).map((one, j) =>
        j === 0
          ? line(x + i * 38, 150, x + i * 38 + 32, 150, { part: "atoms" })
          : one,
      ),
    ),
    text(x + 54, 190, "2p", { part: "atoms" }),
    slot(x + 30, 340, Math.min(own, 2), { part: "atoms" }),
    text(x + 54, 382, "2s", { part: "atoms" }),
    text(x + 54, 2, atom, { part: "atoms" }),
  ];
  return [
    side(12),
    side(560),
    text(312, 2, name),
    filled.map(({ name: label, part, many, each }, i) => {
      const y = heights[i];
      const own2p = !part.startsWith("s") || part.startsWith("sigma");
      const from = own2p ? 150 : 340;
      const left = many === 2 ? 254 : 288;
      const right = many === 2 ? 370 : 336;
      return [
        line(own2p ? 124 : 94, from, left - 6, y, {
          part: "links",
          tone: "soft",
          dashed: true,
        }),
        line(474, y, own2p ? 554 : 586, from, {
          part: "links",
          tone: "soft",
          dashed: true,
        }),
        each.map((count, k) =>
          slot(many === 2 ? left + k * 68 : left, y, count, { part }),
        ),
        text(right + 14, y, label, { part, at: "start" }),
      ];
    }),
  ];
}

// ---- Water, with real numbers ------------------------------------------------

/** Vapour pressure in atm at t in °C: over ice below 0, over water above. */
export const vapour = (t: number) =>
  (t < 0.01
    ? 6.1115 * Math.exp((23.036 - t / 333.7) * (t / (279.82 + t)))
    : 6.1121 * Math.exp((18.678 - t / 234.5) * (t / (257.14 + t)))) / 1013.25;
/** Pressure in atm at which ice melts at t in °C, for t between -21 and 0. */
export const melting = (t: number) => {
  const cold = (t + 273.15) / 273.16;
  return (
    (611.657 *
      (1 +
        1195393.37 * (1 - cold ** 3) +
        80818.3159 * (1 - cold ** 25.75) +
        3338.2686 * (1 - cold ** 103.75))) /
    101325
  );
};

/** The phase diagram as a student draws it, not to scale. */
export const waterDiagram: Draw = [
  arrow(80, 370, 650, 370),
  arrow(80, 370, 80, 20),
  text(646, 402, "temperature", { at: "end" }),
  text(98, 20, "pressure", { at: "start" }),
  path("M100 352Q190 330 260 270", { part: "sublime" }),
  path("M260 270L226 60", { part: "melt" }),
  path("M260 270Q430 225 560 90", { part: "boil" }),
  path("M260 270Q222 284 188 300", { part: "cool", dashed: true }),
  text(150, 150, "ice", { part: "ice" }),
  text(350, 130, "water", { part: "water" }),
  text(520, 280, "vapour", { part: "steam" }),
  path("M252 270a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z", {
    part: "triple",
    fill: true,
    tone: "action",
  }),
  text(272, 304, "O", { part: "triple", tone: "action" }),
  path("M552 90a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z", {
    part: "critical",
    fill: true,
  }),
  text(590, 82, "A", { part: "critical" }),
  text(248, 46, "C", { part: "melt" }),
  text(112, 322, "B", { part: "sublime" }),
];

// ---- The first twenty elements ------------------------------------------------

/** Symbol, name, and first ionization energy in kJ/mol. */
export const elements: [symbol: string, name: string, ie: number][] = [
  ["H", "hydrogen", 1312],
  ["He", "helium", 2372],
  ["Li", "lithium", 520],
  ["Be", "beryllium", 899],
  ["B", "boron", 801],
  ["C", "carbon", 1086],
  ["N", "nitrogen", 1402],
  ["O", "oxygen", 1314],
  ["F", "fluorine", 1681],
  ["Ne", "neon", 2081],
  ["Na", "sodium", 496],
  ["Mg", "magnesium", 738],
  ["Al", "aluminium", 578],
  ["Si", "silicon", 786],
  ["P", "phosphorus", 1012],
  ["S", "sulphur", 1000],
  ["Cl", "chlorine", 1251],
  ["Ar", "argon", 1521],
  ["K", "potassium", 419],
  ["Ca", "calcium", 590],
];
/** Electrons in each shell, for the first twenty. */
export const shellsOf = (z: number) => {
  const shells: number[] = [];
  let left = z;
  for (const room of [2, 8, 8, 2]) {
    if (left <= 0) break;
    shells.push(Math.min(left, room));
    left -= room;
  }
  return shells;
};
/** Slater: what an outer s or p electron does not feel of the nucleus. */
export function shielding(z: number) {
  const shells = shellsOf(z);
  const outer = shells[shells.length - 1] - 1;
  if (shells.length === 1) return outer * 0.3;
  const next = shells[shells.length - 2];
  const deep = shells.slice(0, -2).reduce((sum, one) => sum + one, 0);
  return outer * 0.35 + next * 0.85 + deep;
}

// ---- Hybrid orbitals ----------------------------------------------------------

export const hybrids: Record<number, string> = {
  2: "sp",
  3: "sp^2",
  4: "sp^3",
  5: "sp^3d",
  6: "sp^3d^2",
  7: "sp^3d^3",
};
/** Shapes by pairs and lone pairs. */
export const shapeNames: Record<string, string> = {
  "2,0": "straight line",
  "3,0": "flat triangle",
  "3,1": "bent",
  "4,0": "tetrahedron",
  "4,1": "pyramid",
  "4,2": "bent",
  "5,0": "trigonal bipyramid",
  "5,1": "seesaw",
  "5,2": "T shape",
  "5,3": "straight line",
  "6,0": "octahedron",
  "6,1": "square pyramid",
  "6,2": "flat square",
  "7,0": "pentagonal bipyramid",
  "7,1": "distorted octahedron",
  "7,2": "flat pentagon",
};

// ---- Oxygen in water ------------------------------------------------------------

/**
 * Oxygen that water takes from air of 1 atm at t in °C, in mg/L (0 to 40), by
 * the equation of Benson and Krause that the USGS uses for its tables.
 */
export const oxygenIn = (t: number) => {
  const k = t + 273.15;
  return Math.exp(
    -139.34411 +
      1.575701e5 / k -
      6.642308e7 / k ** 2 +
      1.2438e10 / k ** 3 -
      8.621949e11 / k ** 4,
  );
};
