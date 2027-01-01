import { englishDigits } from "@/lib/phone";

/** An answer, and how it was understood. */
export type Answer = { value: string; detail: string };

const FUNCTIONS: Record<string, (x: number) => number> = {
  sin: (x) => tidy(Math.sin(x * DEGREE)),
  cos: (x) => tidy(Math.cos(x * DEGREE)),
  tan: (x) => {
    const below = tidy(Math.cos(x * DEGREE));
    return below ? tidy(Math.sin(x * DEGREE)) / below : NaN;
  },
  asin: (x) => Math.asin(x) / DEGREE,
  acos: (x) => Math.acos(x) / DEGREE,
  atan: (x) => Math.atan(x) / DEGREE,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  sqrt: Math.sqrt,
  cbrt: Math.cbrt,
  abs: Math.abs,
  exp: Math.exp,
  ln: Math.log,
  log: Math.log10,
};
const DEGREE = Math.PI / 180;
const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
  /** Angles are in degrees, so "sin(1 rad)" says otherwise. */
  rad: 1 / DEGREE,
  deg: 1,
};
/** sin 180 is 0, and not almost 0. */
const tidy = (x: number) => (Math.abs(x) < 1e-15 ? 0 : x);

/** The longest sum somebody writes here. It also keeps the reader shallow. */
const LONGEST = 80;

/** Reads a sum. It throws when that is not what the text is. */
function read(text: string) {
  const parts =
    text.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[-+*/^()!%]|\S/g) ??
    [];
  let at = 0;
  const take = (...wanted: string[]) =>
    wanted.includes(parts[at]) ? parts[at++] : undefined;

  function sum(): number {
    let left = product();
    for (let sign = take("+", "-"); sign; sign = take("+", "-")) {
      const right = product();
      left = sign === "+" ? left + right : left - right;
    }
    return left;
  }
  function product(): number {
    let left = signed();
    for (;;) {
      if (take("*")) left *= signed();
      else if (take("/")) left /= signed();
      // "2pi" and "3(4 + 1)"
      else if (/^[a-z(]/.test(parts[at] ?? "")) left *= power();
      else return left;
    }
  }
  function signed(): number {
    if (take("-")) return -signed();
    if (take("+")) return signed();
    return power();
  }
  function power(): number {
    const base = after();
    // 2^3^2 is 2^9, and 2^-1 is a half.
    return take("^") ? base ** signed() : base;
  }
  function after(): number {
    let value = single();
    for (let mark = take("!", "%"); mark; mark = take("!", "%"))
      value = mark === "%" ? value / 100 : factorial(value);
    return value;
  }
  function single(): number {
    const part = parts[at++];
    if (part === "(") {
      const inside = sum();
      // The last ones may be left out, as on a calculator.
      if (at < parts.length && !take(")")) throw new Error("No end.");
      return inside;
    }
    if (/^[\d.]/.test(part ?? "")) return Number(part);
    if (Object.hasOwn(CONSTANTS, part)) return CONSTANTS[part];
    if (Object.hasOwn(FUNCTIONS, part))
      // "sqrt 2" works without brackets.
      return FUNCTIONS[part](parts[at] === "(" ? single() : signed());
    throw new Error("Not a sum.");
  }
  const value = sum();
  if (at < parts.length) throw new Error("Something is left.");
  return value;
}

function factorial(n: number) {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let all = 1;
  for (let i = 2; i <= n; i++) all *= i;
  return all;
}

/** Enough figures for any exam, and never 0.30000000000000004. */
export function formatNumber(value: number) {
  const short = Number(value.toPrecision(10));
  const size = Math.abs(short);
  return size && (size >= 1e15 || size < 1e-6)
    ? short.toExponential().replace("e+", "e")
    : String(short);
}

type Unit = [names: string, size: number];
/** What can be turned into each other. The first name is the one to show. */
const UNITS: Record<string, Unit[]> = {
  length: [
    ["m metre metres meter meters", 1],
    ["km", 1e3],
    ["cm", 1e-2],
    ["mm", 1e-3],
    ["µm um micron microns", 1e-6],
    ["nm", 1e-9],
    ["in inch inches", 0.0254],
    ["ft foot feet", 0.3048],
    ["yd yard yards", 0.9144],
    ["mi mile miles", 1609.344],
  ],
  area: [
    ["m² m2 m^2", 1],
    ["cm² cm2 cm^2", 1e-4],
    ["mm² mm2 mm^2", 1e-6],
    ["in² in2 in^2", 0.0254 ** 2],
    ["ft² ft2 ft^2", 0.3048 ** 2],
  ],
  volume: [
    ["m³ m3 m^3", 1],
    ["L l litre litres liter liters", 1e-3],
    ["mL ml cm3 cm^3 cc", 1e-6],
    ["mm³ mm3 mm^3", 1e-9],
    ["gal gallon gallons", 3.785411784e-3],
  ],
  mass: [
    ["kg", 1],
    ["g gram grams", 1e-3],
    ["mg", 1e-6],
    ["t tonne tonnes", 1e3],
    ["lb lbs pound pounds", 0.45359237],
    ["oz ounce ounces", 0.028349523125],
  ],
  force: [
    ["N newton newtons", 1],
    ["mN", 1e-3],
    ["kN", 1e3],
    ["MN", 1e6],
    ["kgf", 9.80665],
    ["lbf", 4.4482216152605],
  ],
  torque: [
    ["N·m Nm N*m", 1],
    ["N·mm Nmm", 1e-3],
    ["kN·m kNm", 1e3],
    ["kgf·cm kgfcm kgcm", 0.0980665],
    ["lbf·ft lbfft lbft", 1.3558179483314],
  ],
  pressure: [
    ["Pa pascal", 1],
    ["kPa", 1e3],
    ["MPa", 1e6],
    ["GPa", 1e9],
    ["bar", 1e5],
    ["psi", 6894.757293168],
    ["atm", 101325],
    ["mmHg torr", 133.322387415],
  ],
  energy: [
    ["J joule joules", 1],
    ["kJ", 1e3],
    ["MJ", 1e6],
    ["Wh", 3600],
    ["kWh", 3.6e6],
    ["cal", 4.184],
    ["kcal", 4184],
    ["BTU btu", 1055.05585262],
    ["eV ev", 1.602176634e-19],
  ],
  power: [
    ["W watt watts", 1],
    ["mW", 1e-3],
    ["kW", 1e3],
    ["MW", 1e6],
    ["hp", 745.69987158227],
  ],
  speed: [
    ["m/s mps", 1],
    ["km/h kmh kph", 1 / 3.6],
    ["mph", 0.44704],
    ["ft/s fps", 0.3048],
  ],
  turning: [
    ["rad/s", 1],
    ["rpm", Math.PI / 30],
    ["deg/s", DEGREE],
    ["Hz hz rev/s rps", 2 * Math.PI],
  ],
  angle: [
    ["rad radian radians", 1],
    ["° deg degree degrees", DEGREE],
    ["rev turn turns", 2 * Math.PI],
  ],
  time: [
    ["s sec second seconds", 1],
    ["ms", 1e-3],
    ["µs us", 1e-6],
    ["min minute minutes", 60],
    ["h hr hour hours", 3600],
    ["d day days", 86400],
  ],
};
/** These don't start at zero together: how to reach kelvin, and come back. */
const HEAT: [string, (x: number) => number, (x: number) => number][] = [
  ["°C C c celsius", (x) => x + 273.15, (x) => x - 273.15],
  [
    "°F F f fahrenheit",
    (x) => ((x - 32) * 5) / 9 + 273.15,
    (x) => ((x - 273.15) * 9) / 5 + 32,
  ],
  ["K k kelvin", (x) => x, (x) => x],
];

type Known = {
  kind: string;
  name: string;
  to: (x: number) => number;
  from: (x: number) => number;
};
const units = new Map<string, Known>();
/** The same without capitals, as long as that can only mean one of them. */
const loose = new Map<string, Known | null>();
function learn(names: string, unit: Omit<Known, "name">) {
  const all = names.split(" ");
  const known = { ...unit, name: all[0] };
  for (const name of all) {
    units.set(name, known);
    const small = name.toLowerCase();
    const other = loose.get(small);
    loose.set(small, other === undefined || other === known ? known : null);
  }
}
for (const [kind, all] of Object.entries(UNITS))
  for (const [names, size] of all)
    learn(names, { kind, to: (x) => x * size, from: (x) => x / size });
for (const [names, to, from] of HEAT) learn(names, { kind: "heat", to, from });
const unitOf = (name: string) =>
  units.get(name) ?? loose.get(name.toLowerCase()) ?? undefined;

/** "25 mm in inches" or "3000 rpm to rad/s". */
function convert(text: string): Answer | null {
  const match = text.match(
    /^(.+?)\s*([^\s\d).][^\s]*)\s+(?:to|in|as)\s+(\S+)$/,
  );
  if (!match) return null;
  const [from, to] = [unitOf(match[2]), unitOf(match[3])];
  if (!from || !to || from === to || from.kind !== to.kind) return null;
  const amount = number(match[1]);
  if (amount === null) return null;
  const value = to.from(from.to(amount));
  // Nothing is colder than zero kelvin.
  if (!Number.isFinite(value) || (from.kind === "heat" && from.to(amount) < 0))
    return null;
  return {
    value: `${formatNumber(value)} ${to.name}`,
    detail: `${formatNumber(amount)} ${from.name}`,
  };
}

function number(text: string) {
  try {
    const value = read(text.toLowerCase());
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

const looksLikeSum = (text: string) =>
  /\d/.test(text) &&
  // One number, or one that is written with dashes, such as a roll.
  !/^[\d.]+$/.test(text) &&
  !/^\d+(-\d+){2,}$/.test(text) &&
  // A semester.
  !/^[1-4]-[12]$/.test(text);

/**
 * The answer, if somebody typed a sum or a unit to change. Anything else is
 * left to the search: a number alone, a semester such as "2-2", or a name.
 */
export function calculate(typed: string): Answer | null {
  const text = englishDigits(typed)
    .trim()
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/[−–]/g, "-")
    .replace(/√/g, "sqrt ")
    .replace(/π/g, "pi")
    .replace(/(\d),(?=\d{2,3}(?:\D|$))/g, "$1")
    .replace(/\*\*/g, "^");
  const asked = text.startsWith("=");
  const sum = text.replace(/^=|=$/g, "").trim();
  if (!sum || sum.length > LONGEST) return null;
  const turned = convert(sum);
  if (turned) return turned;
  const small = sum.toLowerCase();
  if (!asked && !looksLikeSum(small)) return null;
  const value = number(small);
  if (value === null) return null;
  return {
    value: formatNumber(value),
    detail: sum + (/sin|cos|tan/.test(small) ? " · angles in degrees" : ""),
  };
}
