import { englishDigits } from "@/lib/phone";

/** "Op-amp" and "op amp" are the same to whoever searches. */
export const plain = (text: string) =>
  englishDigits(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
const split = (text: string) => plain(text).split(" ").filter(Boolean);

/** The texts of something, ready to be searched at every key. */
export type Ready = {
  title: string;
  starts: string[];
  initials: string;
  all: string;
  /** Without spaces, because many write a code as "mte2205". */
  close: string;
};
export function prepare(
  title: string,
  others: (string | undefined)[] = [],
): Ready {
  const starts = split(title);
  const all = plain([title, ...others].filter(Boolean).join(" "));
  return {
    title: starts.join(" "),
    starts,
    initials: starts.map((word) => word[0]).join(""),
    all,
    close: all.replaceAll(" ", ""),
  };
}

/** From here on, something without its spaces can't be a part of a word. */
const CLOSE = 4;

/**
 * How well something fits, and 0 when it does not. It has to have every word
 * that was typed. Its own name counts most, then the start of its words, its
 * initials, the rest of its name, and last what is said about it.
 */
export function rank(search: string, { title, starts, ...text }: Ready) {
  const words = split(search);
  const whole = words.join(" ");
  if (!whole) return 0;
  if (title === whole) return 6;
  if (title.startsWith(whole)) return 5;
  if (words.every((word) => starts.some((start) => start.startsWith(word))))
    return 4;
  if (whole.length > 1 && text.initials === whole) return 3;
  if (words.every((word) => title.includes(word))) return 2;
  if (words.every((word) => text.all.includes(word))) return 1;
  const close = words.join("");
  return close.length >= CLOSE && text.close.includes(close) ? 1 : 0;
}
