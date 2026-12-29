/** Read by the layout, so a page has the right colours from the start. */
export const COLOURS_COOKIE = "colours";

/** What a donor can choose. The colours themselves are in `styles/colours.css`. */
export const colours = [
  { id: "teal", name: "Teal", swatch: "#0b6e66" },
  { id: "blue", name: "Blue", swatch: "#1b5eac" },
  { id: "violet", name: "Violet", swatch: "#664aa5" },
  { id: "plum", name: "Plum", swatch: "#8e3c76" },
  { id: "green", name: "Green", swatch: "#356e38" },
  { id: "graphite", name: "Graphite", swatch: "#5b6065" },
] as const;
export type ColoursId = (typeof colours)[number]["id"];

/** The usual ones for anything that is not on the list. */
export const readColours = (saved: string | undefined): ColoursId =>
  colours.find(({ id }) => id === saved)?.id ?? "teal";
