import { circle, path, text, type Draw, type Look } from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

type Along = Look & {
  /** Runs down instead of to the right. */
  down?: boolean;
  /** The name on the other side: below the part, or left of it. */
  other?: boolean;
  /** Turned around: the plus side, or the arrow, comes last. */
  back?: boolean;
};

const turned =
  (x: number, y: number, down?: boolean) => (a: number, b: number) =>
    down ? `${x - b} ${y + a}` : `${x + a} ${y + b}`;

const named = (
  x: number,
  y: number,
  length: number,
  name: string,
  { down, other }: Along,
  look: Look,
): Draw =>
  !name
    ? []
    : down
      ? text(x + (other ? -40 : 40), y + length / 2, name, {
          ...look,
          at: other ? "end" : "start",
        })
      : text(x + length / 2, y + (other ? 48 : -48), name, look);

/** A battery with its signs. Plus, the long line, comes first. */
export function battery(
  x: number,
  y: number,
  length: number,
  name = "",
  all: Along = {},
): Draw {
  const { down, other, back, ...look } = all;
  const at = turned(x, y, down);
  const mid = length / 2;
  const body = (a: number, b: number) => at(mid + (back ? -a : a), b);
  const side = Boolean(down) === Boolean(other) ? -22 : 22;
  const plus: [number, number] = [-22, side];
  const minus: [number, number] = [22, side];
  return [
    path(
      `M${at(0, 0)}L${at(mid - 7, 0)}M${at(mid + 7, 0)}L${at(length, 0)}` +
        `M${body(-7, -24)}L${body(-7, 24)}M${body(7, -12)}L${body(7, 12)}`,
      look,
    ),
    path(
      `M${body(plus[0] - 6, plus[1])}L${body(plus[0] + 6, plus[1])}` +
        `M${body(plus[0], plus[1] - 6)}L${body(plus[0], plus[1] + 6)}` +
        (down
          ? `M${body(minus[0], minus[1] - 6)}L${body(minus[0], minus[1] + 6)}`
          : `M${body(minus[0] - 6, minus[1])}L${body(minus[0] + 6, minus[1])}`),
      look,
    ),
    named(x, y, length, name, { down, other }, look),
  ];
}

/** A round AC source, along or down a wire. */
export function acSource(
  x: number,
  y: number,
  length: number,
  name = "",
  all: Along = {},
): Draw {
  const { down, other, ...look } = all;
  const r = 30;
  const [cx, cy] = down ? [x, y + length / 2] : [x + length / 2, y];
  return [
    down
      ? path(`M${x} ${y}V${cy - r}M${x} ${cy + r}V${y + length}`, look)
      : path(`M${x} ${y}H${cx - r}M${cx + r} ${y}H${x + length}`, look),
    circle(cx, cy, r, [], look),
    path(
      down
        ? `M${cx - 16} ${cy}q8 -20 16 0t16 0`
        : `M${cx} ${cy - 16}q-20 8 0 16t0 16`,
      look,
    ),
    named(x, y, length, name, { down, other }, look),
  ];
}

/** Where a wire ends and something can be connected. */
export const post = (x: number, y: number, look?: Look) =>
  circle(x, y, 6, [], look);

/** A plus or a minus sign, drawn as lines. */
export const sign = (
  x: number,
  y: number,
  plus: boolean,
  look?: Look,
  size = 7,
) =>
  path(
    `M${x - size} ${y}h${2 * size}` +
      (plus ? `M${x} ${y - size}v${2 * size}` : ""),
    look,
  );

/** A resistor on a wire that may run at any angle, without a name. */
export function slanted(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
): Draw {
  const long = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / long, (y2 - y1) / long];
  const at = (a: number, b: number) =>
    `${(x1 + ux * a - uy * b).toFixed(1)} ${(y1 + uy * a + ux * b).toFixed(1)}`;
  const start = (long - 60) / 2;
  const teeth = [5, 15, 25, 35, 45, 55]
    .map((a, i) => `L${at(start + a, i % 2 ? -11 : 11)}`)
    .join("");
  return path(
    `M${at(0, 0)}L${at(start, 0)}${teeth}L${at(start + 60, 0)}L${at(long, 0)}`,
    look,
  );
}

/** A mesh current: an arrow that goes round clockwise, with its name inside. */
export function around(
  x: number,
  y: number,
  r: number,
  name: string,
  look: Look = {},
): Draw {
  const at = (degrees: number): [number, number] => [
    x + r * Math.cos((degrees * Math.PI) / 180),
    y + r * Math.sin((degrees * Math.PI) / 180),
  ];
  const [a, b] = at(140);
  const [c, d] = at(40);
  const wing = (turn: number) => {
    const way = (130 * Math.PI) / 180 + turn;
    return `${(c - 15 * Math.cos(way)).toFixed(1)} ${(d - 15 * Math.sin(way)).toFixed(1)}`;
  };
  return [
    path(
      `M${a.toFixed(1)} ${b.toFixed(1)}A${r} ${r} 0 1 1 ${c.toFixed(1)} ${d.toFixed(1)}` +
        `M${wing(0.45)}L${c.toFixed(1)} ${d.toFixed(1)}L${wing(-0.45)}`,
      look,
    ),
    text(x, y, name, look),
  ];
}

/**
 * A dependent source that runs down a wire: a diamond, with an arrow up for a
 * current, or with plus and minus for a voltage.
 */
export function dependent(
  x: number,
  y: number,
  length: number,
  kind: "current" | "voltage",
  look?: Look,
): Draw {
  const middle = y + length / 2;
  const r = 36;
  return [
    path(
      `M${x} ${y}V${middle - r}M${x} ${middle + r}V${y + length}` +
        `M${x} ${middle - r}L${x + r} ${middle}L${x} ${middle + r}L${x - r} ${middle}z`,
      look,
    ),
    kind === "current"
      ? path(
          `M${x} ${middle + 18}V${middle - 18}M${x - 8} ${middle - 6}L${x} ${middle - 18}L${x + 8} ${middle - 6}`,
          look,
        )
      : [sign(x, middle - 14, true, look), sign(x, middle + 14, false, look)],
  ];
}
