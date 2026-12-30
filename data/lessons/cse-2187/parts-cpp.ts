import {
  box,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** Lines of code for a stage. The spaces in front of a line stay. */
export const code = (...lines: string[]) =>
  lines.map((one) => {
    const words = one.trimStart();
    return "\u00a0".repeat((one.length - words.length) * 2) + `\`${words}\``;
  });

/** A whole piece of code below a sentence. */
export const listing = (words: string) =>
  "\n\n```cpp\n" + words.replace(/^\n|\n\s*$/g, "") + "\n```";

/** An object in memory: its name above it, and a box for each of its values. */
export const object = (
  x: number,
  y: number,
  w: number,
  name: string,
  values: string[],
  look: Look = {},
  h = 58,
): Draw => [
  text(x + w / 2, y - 26, name, look),
  values.map((value, i) => box(x, y + i * h, w, h, value, look)),
];

/** A class: its name on top, and below it what it has. */
export const classBox = (
  x: number,
  y: number,
  w: number,
  name: string,
  has: string[],
  look: Look = {},
): Draw => [
  box(x, y, w, 54, name, look),
  has.length ? box(x, y + 54, w, has.length * 42 + 12, [], look) : [],
  has.map((one, i) => text(x + w / 2, y + 81 + i * 42, one, look)),
];

/** From a derived class to its base, with the open head that UML uses. */
export function isA(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
): Draw {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const at = (back: number, side: number): [number, number] => [
    x2 - back * Math.cos(angle) - side * Math.sin(angle),
    y2 - back * Math.sin(angle) + side * Math.cos(angle),
  ];
  const [a, b, neck] = [at(22, 12), at(22, -12), at(22, 0)];
  return [
    line(x1, y1, ...neck, look),
    path(`M${x2} ${y2}L${a.join(" ")}L${b.join(" ")}z`, look),
  ];
}

/** Places on the screen, with one letter or digit in each. */
export const cells = (
  x: number,
  y: number,
  count: number,
  words: string,
  part = "",
) => {
  const size = 52;
  const empty = Math.max(0, count - words.length);
  return Array.from({ length: Math.max(count, words.length) }, (_, i) => [
    path(`M${x + i * size} ${y}h${size}v60h${-size}z`, {
      part,
      dashed: i < empty,
      tone: i < empty ? "soft" : "ink",
    }),
    i < empty
      ? []
      : text(x + i * size + size / 2, y + 30, words[i - empty], {
          part,
          tone: "action",
        }),
  ]);
};
