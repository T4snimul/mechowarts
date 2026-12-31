import { circle, path, text, type Draw, type Look } from "@/lib/lessons/draw";

/** Somebody who speaks or listens: head and shoulders, with the name below. */
export const person = (
  x: number,
  y: number,
  name: string,
  look?: Look,
): Draw => [
  circle(x, y, 26, [], look),
  path(`M${x - 50} ${y + 86}q0 -52 50 -52q50 0 50 52z`, look),
  text(x, y + 112, name, look),
];

export type Turn = {
  part: string;
  who: 0 | 1;
  from: number;
  to: number;
  words?: string;
  tone?: Look["tone"];
};

/** Who speaks when: two lanes with a block for every turn, time to the right. */
export const lanes = (names: [string, string], turns: Turn[]): Draw => [
  names.map((name, i) => [
    text(10, 100 + i * 150, name, { at: "start" }),
    path(`M90 ${140 + i * 150}H670`, { tone: "soft" }),
  ]),
  turns.map(({ part, who, from, to, words, tone }) => [
    path(`M${from} ${70 + who * 150}h${to - from}v64h${from - to}z`, {
      part,
      tone,
    }),
    words
      ? text((from + to) / 2, 102 + who * 150, words, {
          part,
          tone,
          small: true,
        })
      : [],
  ]),
];

/** The sound of speech over time: loud where somebody speaks, flat in a pause. */
export const voice = (
  x: number,
  y: number,
  /** Seconds of speech and of pause in turn, as widths on the sheet. */
  widths: number[],
  look?: Look,
): Draw => {
  let at = x;
  let d = `M${x} ${y}`;
  widths.forEach((w, i) => {
    if (i % 2) {
      d += `h${w}`;
      at += w;
      return;
    }
    const count = Math.max(2, Math.round(w / 9));
    for (let k = 1; k <= count; k++) {
      const high =
        (12 + 22 * Math.abs(Math.sin(k * 1.7 + i))) *
        Math.sin((Math.PI * k) / count);
      d += `L${at + (w * k) / count} ${y + (k % 2 ? -high : high)}`;
    }
    at += w;
    d += `L${at} ${y}`;
  });
  return path(d, look);
};
