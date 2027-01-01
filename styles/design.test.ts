import { readdirSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { locate } from "@/components/dashboard/places";

/** The rules of `design.md` that a machine can check. */

const read = (path: string) =>
  readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const theme = read("styles/theme.css");
const colours = read("styles/colours.css");

type Tokens = Record<string, string>;
/** The colours in every rule with exactly this selector. */
function tokens(css: string, selector: string): Tokens {
  const found: Tokens = {};
  for (const [, name, body] of css.matchAll(/(?:^|\n)([^\n{}]+) \{([^{}]*)\}/g))
    if (name.trim() === selector)
      for (const [, key, value] of body.matchAll(/--([\w-]+): (#\w{6});/g))
        found[key] = value;
  return found;
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const part = parseInt(hex.slice(i, i + 2), 16) / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(one: string, other: string) {
  const [light, dark] = [luminance(one), luminance(other)].sort(
    (a, b) => b - a,
  );
  return (light + 0.05) / (dark + 0.05);
}

const light = tokens(theme, ":root");
const dark = { ...light, ...tokens(theme, ".dark") };
const sets: [string, Tokens][] = [
  ["light", light],
  ["dark", dark],
];
for (const [, name] of colours.matchAll(/^:root:has\(.*?"(\w+)"/gm))
  sets.push(
    [
      name,
      { ...light, ...tokens(colours, `:root:has([data-colours="${name}"])`) },
    ],
    [
      name + " dark",
      { ...dark, ...tokens(colours, `.dark:has([data-colours="${name}"])`) },
    ],
  );
sets.push(["the bench", { ...light, ...tokens(theme, ".bench") }]);

const TEXT = 4.5;
const SHAPE = 3;
const pairs: [string, string, number][] = [
  ["ink", "page", TEXT],
  ["ink", "sheet", TEXT],
  ["ink", "steel", TEXT],
  ["ink", "selected", TEXT],
  ["muted-foreground", "page", TEXT],
  ["muted-foreground", "sheet", TEXT],
  ["muted-foreground", "selected", TEXT],
  ["action", "page", TEXT],
  ["action", "sheet", TEXT],
  ["action", "selected", TEXT],
  ["on-action", "action", TEXT],
  ["danger", "page", TEXT],
  ["danger", "sheet", TEXT],
  ["danger", "danger-soft", TEXT],
  ["warning", "warning-surface", TEXT],
  ["dash", "page", SHAPE],
  ["dash", "sheet", SHAPE],
  ["earned", "sheet", SHAPE],
  ["earned", "page", SHAPE],
  ["earned", "steel", SHAPE],
];

it("has every set of colours", () => expect(sets).toHaveLength(13));

it.each(sets)("can be read in %s", (name, set) => {
  const low = pairs
    // These two are only used on sheets, never on the bench.
    .filter(([, on]) => name !== "the bench" || !/-s(oft|urface)$/.test(on))
    .map(([on, under, least]) => ({
      pair: on + " on " + under,
      ratio: contrast(set[on], set[under]),
      least,
    }))
    .filter(({ ratio, least }) => ratio < least);
  expect(low).toEqual([]);
});

it("can read the hue of every course on its tint and on a sheet", () => {
  const names = [...theme.matchAll(/^\[data-hue="(\w+)"\]/gm)].map(
    ([, name]) => name,
  );
  expect(names).toHaveLength(8);
  for (const name of names)
    for (const [selector, base] of [
      [`[data-hue="${name}"]`, light],
      [`.dark [data-hue="${name}"]`, dark],
    ] as const) {
      const { hue, tint } = tokens(theme, selector);
      for (const [text, under] of [
        [hue, tint],
        [hue, base.sheet],
        [base["on-hue"], hue],
        [base.ink, tint],
        [base["muted-foreground"], tint],
      ])
        expect(
          contrast(text, under),
          `${selector}: ${text} on ${under}`,
        ).toBeGreaterThanOrEqual(TEXT);
    }
});

it("has every page of the dashboard in the menu", () => {
  const pages = readdirSync("app/dashboard", {
    recursive: true,
    encoding: "utf8",
  })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => /(^|\/)page\.tsx$/.test(file) && !file.includes("["))
    .filter((file) => !/\bredirect\(/.test(read("app/dashboard/" + file)))
    .map((file) =>
      ("/dashboard/" + file).replace(/\/page\.tsx$/, "").replace(/\/$/, ""),
    );
  expect(pages.length).toBeGreaterThan(20);
  expect(pages.filter((page) => !locate(page).place)).toEqual([]);
});

it("has one bench on a page at most", () => {
  const many = ["app", "components"]
    .flatMap((root) =>
      readdirSync(root, { recursive: true, encoding: "utf8" }).map(
        (file) => root + "/" + file.replaceAll("\\", "/"),
      ),
    )
    .filter((file) => file.endsWith(".tsx") && !file.includes("figma"))
    // Two of them in one file are the two states of one page. Three are not.
    .filter((file) => (read(file).match(/<Bench\b/g) ?? []).length > 2);
  expect(many).toEqual([]);
});
