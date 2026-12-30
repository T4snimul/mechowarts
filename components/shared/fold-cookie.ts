// Read by the layout, so what is folded stays folded on first paint.
export const FOLD_COOKIE = "folded";

/** Those folded longest ago open again, so that the cookie stays small. */
const MOST = 40;

/** A name for a part whose title comes from the data, such as a series. */
export const foldName = (...words: string[]) =>
  words
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

/** The names of the parts that are folded on this device. */
export const readFolded = (saved: string | undefined) =>
  (saved?.split(".") ?? [])
    .filter((name) => /^[a-z0-9-]+$/.test(name))
    .slice(-MOST);
export const writeFolded = (folded: string[]) => folded.slice(-MOST).join(".");
