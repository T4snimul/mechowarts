import { circle, path, type Draw, type Look } from "@/lib/lessons/draw";

/** A number as we write it on paper, without a long tail. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/** The same with three significant figures. */
export const three = (value: number) => Number(value.toPrecision(3));

/** Three significant figures with a power of ten, for KaTeX. */
export const power = (value: number) => {
  const [digits, exponent] = value.toExponential(2).split("e");
  return `${Number(digits)} \\times 10^{${Number(exponent)}}`;
};

/** A charge as a small circle with a plus or a minus inside. */
export function charge(
  x: number,
  y: number,
  plus: boolean,
  look: Look = {},
  r = 18,
): Draw {
  return [
    ...circle(x, y, r, [], look),
    path(
      `M${x - r * 0.45} ${y}h${r * 0.9}` +
        (plus ? `M${x} ${y - r * 0.45}v${r * 0.9}` : ""),
      look,
    ),
  ];
}
