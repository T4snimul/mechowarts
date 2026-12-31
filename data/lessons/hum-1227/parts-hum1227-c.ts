import { line, path, text, type Draw, type Look } from "@/lib/lessons/draw";

/** A sheet of paper with a folded corner. */
export const paper = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
): Draw =>
  path(
    `M${x} ${y}h${w - 22}l22 22v${h - 22}h${-w}zM${x + w - 22} ${y}v22h22`,
    look,
  );

/** Lines of writing below each other. Each number is the length of one. */
export const writing = (
  x: number,
  y: number,
  lengths: number[],
  look: Look = {},
  gap = 14,
): Draw =>
  path(lengths.map((w, i) => `M${x} ${y + i * gap}h${w}`).join(""), look);

export type Block = {
  part: string;
  name: string;
  /** The first line of its writing. */
  y: number;
  lengths: number[];
  /** Where its lines start, counted from the left edge of the paper. */
  from?: number;
  /** Where its name stands, when not beside the middle of its lines. */
  nameY?: number;
  tone?: Look["tone"];
};

/**
 * A page made of blocks of writing, with the name of each beside it: the
 * layout of a letter, a memo or a report.
 */
export const page = (
  blocks: Block[],
  { x = 20, y = -6, w = 350, h = 420, names = 420 } = {},
): Draw => [
  paper(x, y, w, h),
  blocks.map(({ part, name, y: top, lengths, from = 28, nameY, tone }) => {
    const beside = nameY ?? top + ((lengths.length - 1) * 14) / 2;
    const middle = lengths.length
      ? top + ((lengths.length - 1) * 14) / 2
      : beside;
    return [
      writing(x + from, top, lengths, { part, tone }),
      line(x + w + 8, middle, names - 14, beside, {
        part,
        tone: "soft",
        dashed: true,
      }),
      text(names, beside, name, { part, tone, at: "start", small: true }),
    ];
  }),
];

/**
 * Words in italics. Each word is a formula of its own, so that a long title
 * can still go on in the next line of a phone.
 */
export const italic = (words: string) =>
  words
    .split(" ")
    .map((word) => `$\\textit{${word.replace(/&/g, "\\&")}}$`)
    .join(" ");

/** The pages from one to another, with the dash that belongs between them. */
export const pages = (from: number, to: number) => `$${from}\\text{--}${to}$`;
