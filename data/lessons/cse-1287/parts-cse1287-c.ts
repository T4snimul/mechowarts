import { box, path, text, type Draw, type Look } from "@/lib/lessons/draw";

/** Rounds a number for what the page shows. */
export const tidy = (value: number, places = 2) =>
  Number(value.toFixed(places));

/** Lines of code for a stage. The spaces in front of a line stay. */
export const code = (...lines: string[]) =>
  lines.map((one) => {
    const words = one.trimStart();
    return "\u00a0".repeat((one.length - words.length) * 2) + `\`${words}\``;
  });

/** A whole piece of code below a sentence. */
export const listing = (words: string) =>
  "\n\n```c\n" + words.replace(/^\n|\n\s*$/g, "") + "\n```";

/** Only there while it is pointed at. */
export const on = (part: string, look: Look = {}): Look => ({
  part,
  only: true,
  ...look,
});
export const hot: Look = { tone: "action" };

/** A variable: its name above, and its value in a box. */
export const variable = (
  x: number,
  y: number,
  w: number,
  name: string,
  value: string,
  look: Look = {},
  h = 60,
): Draw => [text(x + w / 2, y - 24, name, look), box(x, y, w, h, value, look)];

/**
 * The cells of an array, side by side, each with its index below. All of them
 * are the part `part`, and each one is also `part` with its index: "a2".
 */
export const row = (
  x: number,
  y: number,
  w: number,
  values: string[],
  {
    part = "a",
    h = 64,
    index = values.map((_, i) => String(i)),
    looks = {},
  }: {
    part?: string;
    h?: number;
    index?: string[];
    looks?: Record<number, Look>;
  } = {},
): Draw =>
  values.map((value, i) => {
    const look = { part: `${part} ${part}${i}`, ...looks[i] };
    return [
      box(x + i * w, y, w, h, value, look),
      index[i]
        ? text(x + i * w + w / 2, y + h + 24, index[i], {
            small: true,
            ...look,
            tone: looks[i]?.tone ?? "soft",
          })
        : [],
    ];
  });

/** Code in a drawing. Line number three is the part "l3". */
export const program = (
  x: number,
  y: number,
  lines: string[],
  gap = 46,
): Draw =>
  lines.map((one, i) =>
    text(
      x + (one.length - one.trimStart().length) * 9,
      y + i * gap,
      one.trim(),
      { at: "start", part: `l${i + 1}` },
    ),
  );

/** The question of a flow chart, around the middle (x, y). */
export const diamond = (
  x: number,
  y: number,
  w: number,
  h: number,
  words: string,
  look?: Look,
): Draw => [
  path(
    `M${x - w / 2} ${y}L${x} ${y - h / 2}L${x + w / 2} ${y}L${x} ${y + h / 2}z`,
    look,
  ),
  text(x, y, words, look),
];

/** A way along these points, with a tip at its end. */
export function way(points: [number, number][], look?: Look): Draw {
  const [x2, y2] = points[points.length - 1];
  const [x1, y1] = points[points.length - 2];
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const wing = (turn: number) =>
    `${x2 - 15 * Math.cos(angle + turn)} ${y2 - 15 * Math.sin(angle + turn)}`;
  return path(
    `M${points.map((one) => one.join(" ")).join("L")}M${wing(0.45)}L${x2} ${y2}L${wing(-0.45)}`,
    look,
  );
}

/** Bytes in rows of eight. A dot stands for a byte that nobody uses. */
export const bytes = (x: number, y: number, all: string, part = ""): Draw =>
  [...all].map((one, i) => {
    const free = one === ".";
    return box(
      x + (i % 8) * 46,
      y + Math.floor(i / 8) * 56,
      46,
      56,
      free ? [] : one,
      {
        part: `${part}${free ? "free" : one}`,
        tone: free ? "soft" : one === "d" ? "action" : "ink",
        dashed: free,
      },
    );
  });

/** Bytes that a value of each type takes. */
export const sizes: Record<string, number> = {
  char: 1,
  int: 4,
  float: 4,
  double: 8,
};
/** How large a structure with these members is, with its unused bytes. */
export function sizeOf(members: string[]) {
  const widest = Math.max(...members.map((one) => sizes[one]));
  let end = 0;
  for (const one of members)
    end = Math.ceil(end / sizes[one]) * sizes[one] + sizes[one];
  return Math.ceil(end / widest) * widest;
}
