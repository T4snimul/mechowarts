import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { colours, readColours } from "./colours";

const css = (name: string) =>
  readFileSync("styles/" + name + ".css", "utf8").replaceAll("\r\n", "\n");
/** The hex values in the block that starts with this selector. */
function tokens(text: string, selector: string) {
  const from = text.indexOf(selector + " {");
  expect(from, selector).toBeGreaterThan(-1);
  const block = text.slice(from, text.indexOf("\n}", from));
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );
}
function light(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => {
    const c = parseInt(hex.slice(at, at + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [high, low] = [light(a), light(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

it.each(colours.map(({ id }) => id))("can be read in %s", (id) => {
  for (const mode of [":root", ".dark"]) {
    const set = {
      ...tokens(css("theme"), ":root"),
      ...tokens(css("theme"), mode),
      ...(id !== "teal" &&
        tokens(css("colours"), `${mode}:has([data-colours="${id}"])`)),
    };
    for (const [text, on, least] of [
      ["ink", "page", 7],
      ["muted-foreground", "page", 4.5],
      ["muted-foreground", "selected", 4.5],
      ["action", "page", 4.5],
      ["action", "selected", 4.5],
      ["on-action", "action", 4.5],
      ["danger", "page", 4.5],
      ["dash", "page", 3],
      ["earned", "page", 3],
    ] as const)
      expect(
        contrast(set[text], set[on]),
        `${mode} ${text} on ${on}`,
      ).toBeGreaterThanOrEqual(least);
  }
});

it("shows each set as it is, and the usual one for anything else", () => {
  for (const { id, swatch } of colours) {
    const set =
      id === "teal"
        ? tokens(css("theme"), ":root")
        : tokens(css("colours"), `:root:has([data-colours="${id}"])`);
    expect(set.action).toBe(swatch);
    expect(readColours(id)).toBe(id);
  }
  expect(readColours(undefined)).toBe("teal");
  expect(readColours('"] evil')).toBe("teal");
});
