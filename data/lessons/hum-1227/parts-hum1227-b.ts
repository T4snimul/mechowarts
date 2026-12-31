import { circle, line, path, type Draw, type Look } from "@/lib/lessons/draw";

/** A person of sticks, `h` tall, who stands at (x, y). */
export const person = (x: number, y: number, h = 110, look?: Look): Draw => {
  const r = h * 0.15;
  const neck = y - h + 2 * r;
  const hip = y - h * 0.36;
  return [
    circle(x, y - h + r, r, [], look),
    path(
      `M${x} ${neck}V${hip}M${x - h * 0.2} ${neck + h * 0.24}L${x} ${neck + h * 0.08}L${x + h * 0.2} ${neck + h * 0.24}M${x - h * 0.17} ${y}L${x} ${hip}L${x + h * 0.17} ${y}`,
      look,
    ),
  ];
};

/** A thick stroke, such as a title on a page. */
export const bar = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
): Draw => path(`M${x} ${y - h / 2}h${w}v${h}h${-w}z`, { ...look, fill: true });

const paragraph = [0, 1, 2, 3];
/**
 * A page of a book with a title, two headings and two paragraphs. Its parts
 * are title, heads, first, last and rest. `hole` leaves room for a word.
 */
export function page(look: Look = {}, hole?: [number, number]): Draw {
  const lines = [150, 290].flatMap((top) =>
    paragraph.map((i) => {
      const y = top + i * 26;
      const part = i === 0 ? "first" : i === 3 ? "last" : "rest";
      const on = part === "rest" ? { tone: "soft" as const } : look;
      return hole && top === 290 && i === 2
        ? [
            line(50, y, hole[0], y, { ...on, part }),
            line(hole[1], y, 330, y, { ...on, part }),
          ]
        : line(50, y, i === 3 ? 250 : 330, y, { ...on, part });
    }),
  );
  return [
    path("M20 8h340v400h-340z", { part: "page" }),
    bar(50, 46, 210, 18, { ...look, part: "title" }),
    bar(50, 114, 130, 11, { ...look, part: "heads" }),
    bar(50, 260, 150, 11, { ...look, part: "heads" }),
    lines,
  ];
}
