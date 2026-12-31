import { arrow, circle, line, path, text, type Draw } from "@/lib/lessons/draw";

/** A number for a formula, without zeros that say nothing. */
export const tidy = (value: number, places = 1) =>
  Number(value.toFixed(places));

/** 0.000012 as 1.2 times ten to the minus five, for KaTeX. */
export function sci(value: number, places = 1) {
  const [digits, power] = value.toExponential(places).split("e");
  return `${digits} \\times 10^{${Number(power)}}`;
}

/** One substance of an equation: 2MnO4^- or CuSO4.5H2O or Cu(s). */
function substance(one: string) {
  const [, count, name, state = ""] = /^(\d*)(.+?)(\((?:s|l|g|aq)\))?$/.exec(
    one,
  )!;
  const [formula, charge] = name.split("^");
  const letters = formula
    .replace(/(?<=[A-Za-z)\]])(\d+)/g, "_{$1}")
    .replace(/\./g, "\\cdot ");
  return `${count}\\mathrm{${letters}${charge ? `^{${charge}}` : ""}${state}}`;
}
const side = (all: string) => all.split(" + ").map(substance).join(" + ");
const arrows = { "->": "\\rightarrow", "<=>": "\\rightleftharpoons" };

/**
 * An equation written as "2H2 + O2 -> 2H2O", for KaTeX. All of them are written
 * this way, so that a script can count their atoms and charges.
 */
export function rx(equation: string) {
  const [, left, sign, right] = /^(.+) (->|<=>) (.+)$/.exec(equation)!;
  return `${side(left)} ${arrows[sign as "->"]} ${side(right)}`;
}

/** The same on two lines, for one that is too wide for a phone. */
export function rxTwo(equation: string) {
  const [, left, sign, right] = /^(.+) (->|<=>) (.+)$/.exec(equation)!;
  return `\\begin{gathered}${side(left)}\\\\ ${arrows[sign as "->"]} ${side(right)}\\end{gathered}`;
}

/** The places where a line of liquid shows, between what stands in it. */
export const surface = (y: number, ...ends: number[]) =>
  ends.map((x, i) => (i % 2 ? `L${x} ${y}` : `M${x} ${y}`)).join("");

/** A glass that is open on top, with its spout on the left. */
export const beaker = (
  x: number,
  y: number,
  w: number,
  h: number,
  part?: string,
) =>
  path(
    `M${x - 10} ${y - 6}Q${x} ${y - 4} ${x} ${y + 8}V${y + h - 12}q0 12 12 12H${x + w - 12}q12 0 12 -12V${y - 6}`,
    { part },
  );

/** A metal plate that dips into a solution. */
export const plate = (x: number, y: number, h: number, part: string) =>
  path(`M${x - 12} ${y}h24v${h}h-24z`, { part });

/**
 * Two half cells with a salt bridge and a meter. Electrons go from the left
 * plate to the right one: the left is the anode.
 */
export const galvanic = ({
  left,
  right,
  ions,
  meter = "V",
}: {
  left: string;
  right: string;
  ions: [string, string];
  meter?: string;
}): Draw => [
  beaker(50, 200, 220, 190, "anode"),
  beaker(410, 200, 220, 190, "cathode"),
  path(surface(238, 50, 100, 124, 210, 232, 270), { part: "anode" }),
  path(surface(238, 410, 448, 470, 556, 580, 630), { part: "cathode" }),
  plate(112, 110, 220, "anode"),
  plate(568, 110, 220, "cathode"),
  text(84, 130, left, { part: "anode", at: "end" }),
  text(84, 166, "−", { part: "anode", at: "end" }),
  text(596, 130, right, { part: "cathode", at: "start" }),
  text(596, 166, "+", { part: "cathode", at: "start" }),
  text(160, 362, ions[0], { part: "anode" }),
  text(520, 362, ions[1], { part: "cathode" }),
  path("M210 330V170H470V330M232 330V192H448V330M210 330H232M448 330H470", {
    part: "bridge",
  }),
  text(340, 142, "salt bridge", { part: "bridge" }),
  path("M112 110V40H310M370 40H568V110", { part: "wire" }),
  circle(340, 40, 30, meter, { part: "wire meter" }),
  arrow(170, 68, 250, 68, { part: "electrons", tone: "action" }),
  text(210, 98, "electrons", { part: "electrons", tone: "action" }),
];

/** A round ion with its sign, in a solution. */
export const ion = (
  x: number,
  y: number,
  sign: string,
  look: { part?: string; tone?: "action" | "soft"; only?: boolean } = {},
) => circle(x, y, 17, sign, look);

/** A scale with a word beside it, used for levels of energy. */
export const level = (
  x1: number,
  x2: number,
  y: number,
  name: string,
  part: string,
): Draw => [
  line(x1, y, x2, y, { part }),
  text(x2 + 16, y, name, { part, at: "start" }),
];

/**
 * The share of ammonia, in percent, that a mixture of one nitrogen and three
 * hydrogen reaches. Kp is 1.64e-4 at 400 degrees and 1.45e-5 at 500, in
 * 1/atm^2. For an ideal gas, which is good enough to see the trend.
 */
export function ammonia(celsius: number, atm: number) {
  const kp = 1.64e-4 * Math.exp(12620 * (1 / (celsius + 273) - 1 / 673));
  let [low, high] = [0, 1];
  for (let i = 0; i < 50; i++) {
    const x = (low + high) / 2;
    const now = (16 * x * x * (2 - x) ** 2) / (27 * (1 - x) ** 4 * atm * atm);
    if (now < kp) low = x;
    else high = x;
  }
  return (100 * 2 * low) / (4 - 2 * low);
}

/** The pH of an acid, for its concentration and pKa, with the ions of water. */
export function acidPh(c: number, pKa: number) {
  const ka = 10 ** -pKa;
  let [low, high] = [-1, 14];
  for (let i = 0; i < 50; i++) {
    const ph = (low + high) / 2;
    const h = 10 ** -ph;
    // More plus than minus: there are too many hydrogen ions.
    if (h > (ka * c) / (ka + h) + 1e-14 / h) low = ph;
    else high = ph;
  }
  return low;
}

/** Equivalent conductance at 25 degrees, for c in mol/L. */
export const potassium = (c: number) => 149.9 - 94.5 * Math.sqrt(c) + 90 * c;
export function acetic(c: number) {
  const ka = 1.8e-5;
  const share = (-ka + Math.sqrt(ka * ka + 4 * ka * c)) / (2 * c);
  return 390.7 * share;
}

/**
 * A hydrogen electrode: gas comes in at the side, runs over platinum, and
 * bubbles out at the bottom. `x` is the wire.
 */
export const hydrogenElectrode = (
  x: number,
  part: string,
  other = false,
): Draw => {
  const s = other ? -1 : 1;
  return [
    path(
      `M${x + 20 * s} 300V112H${x - 20 * s}V132M${x - 20 * s} 152V300M${x} 300V262`,
      { part },
    ),
    path(`M${x} 112V262`, { part }),
    path(`M${x - 9} 262h18v44h-18z`, { part, fill: true }),
    arrow(x - 78 * s, 142, x - 24 * s, 142, { part, tone: "action" }),
    text(x - 58 * s, 110, "H_2", { part, tone: "action" }),
    [-26, 28].map((dx) =>
      [322, 296].map((y, i) =>
        circle(x + dx + i * 5, y, 5, [], { part, tone: "action" }),
      ),
    ),
  ];
};

/**
 * A nuclear equation written as "238,92,U -> 234,90,Th + 4,2,He", for KaTeX.
 * A number in front, such as "3 1,0,n", says how many there are.
 */
export function nuclear(equation: string) {
  const one = (all: string) => {
    const [, count = "", mass, charge, name] =
      /^(?:(\d) )?(\d+),(-?\d+),(\w+)$/.exec(all)!;
    const letter = { a: "\\alpha", b: "\\beta" }[name] ?? `\\mathrm{${name}}`;
    return `${count}\\,{}^{${mass}}_{${charge}}${letter}`;
  };
  const [left, right] = equation
    .split(" -> ")
    .map((all) => all.split(" + ").map(one).join(" + "));
  return `${left} \\rightarrow ${right}`;
}

/**
 * Copper on a board under a mask with an opening, eaten evenly in all
 * directions. All in thousandths of a millimetre; two units of the sheet each.
 */
export function etched(opening: number, copper: number, eaten: number): Draw {
  const top = 200;
  const bottom = top + 2 * copper;
  const [l, r] = [340 - opening, 340 + opening];
  const d = 2 * eaten;
  const foot = 2 * Math.sqrt(Math.max(0, eaten ** 2 - copper ** 2));
  const round = `A${d} ${d} 0 0 0`;
  const metal =
    eaten <= 0
      ? `M30 ${top}H650V${bottom}H30z`
      : eaten < copper
        ? `M30 ${top}H${l - d}${round} ${l} ${top + d}H${r}${round} ${r + d} ${top}H650V${bottom}H30z`
        : `M30 ${top}H${l - d}${round} ${l - foot} ${bottom}H30zM650 ${top}H${r + d}A${d} ${d} 0 0 1 ${r + foot} ${bottom}H650z`;
  return [
    path(metal, { part: "copper", tone: "soft", fill: true }),
    path(`M30 ${top - 26}H${l}V${top}H30zM650 ${top - 26}H${r}V${top}H650z`, {
      part: "mask",
    }),
    path(`M30 ${bottom}H650V${bottom + 60}H30z`, { part: "board" }),
    text(340, bottom + 32, "board", { part: "board" }),
  ];
}

/**
 * The pH while a base of 0.1 M runs into 25 mL of an acid of 0.1 M, from the
 * balance of all charges.
 */
export function titrated(ml: number, pKa: number) {
  const all = 25 + ml;
  const acid = 2.5 / all;
  const sodium = (0.1 * ml) / all;
  const ka = 10 ** -pKa;
  let [low, high] = [0, 14];
  for (let i = 0; i < 45; i++) {
    const ph = (low + high) / 2;
    const h = 10 ** -ph;
    if (h + sodium > (ka * acid) / (ka + h) + 1e-14 / h) low = ph;
    else high = ph;
  }
  return low;
}
