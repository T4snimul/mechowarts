import sharp from "sharp";
import { expect, it, vi } from "vitest";
import { keepPicture } from "./pictures";
import { memoryInput } from "./rules";
import { altText, byYear, hiddenDay } from "./words";

vi.mock("server-only", () => ({}));

it("reads the day from what a camera writes into a photo", () => {
  const today = "2026-12-28";
  const text = "Exif\0II*\0Canon\0" + "2025:03:14 16:20:11\0";
  expect(hiddenDay(text, today)).toBe("2025-03-14");
  // A camera with a wrong clock, and a file without a day.
  expect(hiddenDay("2031:01:01 00:00:00", today)).toBeUndefined();
  expect(hiddenDay("2025:13:14 16:20", today)).toBeUndefined();
  expect(hiddenDay("no day here", today)).toBeUndefined();
});

it("groups photos by year, with the class photo first", () => {
  const photo = (id: string, takenOn: string | null) => ({ id, takenOn });
  const years = byYear([
    photo("class", null),
    photo("a", "2024-02-01"),
    photo("b", "2024-12-31"),
    photo("c", "2025-01-01"),
  ]);
  expect(
    years.map(({ year, pictures }) => [year, pictures.map(({ id }) => id)]),
  ).toEqual([
    [null, ["class"]],
    ["2024", ["a", "b"]],
    ["2025", ["c"]],
  ]);
  expect(byYear([])).toEqual([]);
  expect(altText({ caption: "" }, "24")).toBe("A memory of 24 Series");
});

it("checks the caption and the day", () => {
  const issue = (input: object) =>
    memoryInput.safeParse({ caption: "", takenOn: "2025-01-01", ...input })
      .error?.issues[0].message;
  expect(issue({})).toBeUndefined();
  expect(issue({ caption: "a".repeat(141) })).toMatch(/140 letters/);
  expect(issue({ takenOn: "2999-01-01" })).toMatch(/has passed/);
  expect(issue({ takenOn: "1990-01-01" })).toMatch(/after 2000/);
  expect(issue({ takenOn: "2025-02-31" })).toMatch(/Choose the day/);
});

it("keeps two small clean pictures of a photo, and nothing hidden", async () => {
  const photo = await sharp({
    create: { width: 3000, height: 2000, channels: 3, background: "#7a9" },
  })
    .jpeg()
    .withExif({ IFD3: { GPSLatitudeRef: "N", GPSLatitude: "24/1 21/1 0/1" } })
    .toBuffer();
  expect((await sharp(photo).metadata()).exif).toBeDefined();
  const kept = (await keepPicture(photo))!;
  expect(kept).toMatchObject({ width: 1920, height: 1280 });
  expect(kept.bytes).toBe(kept.large.length + kept.small.length);
  expect(kept.blur.length).toBeLessThan(500);
  for (const [picture, height] of [
    [kept.large, 1280],
    [kept.small, 520],
  ] as const) {
    const about = await sharp(picture).metadata();
    expect(about).toMatchObject({ format: "webp", height });
    expect(about.exif).toBeUndefined();
  }
});

it("turns a photo the right way up, and refuses what is no photo", async () => {
  const lying = await sharp({
    create: { width: 400, height: 200, channels: 3, background: "#7a9" },
  })
    .jpeg()
    .withMetadata({ orientation: 6 })
    .toBuffer();
  expect(await keepPicture(lying)).toMatchObject({ width: 200, height: 400 });
  expect(await keepPicture(Buffer.from("<svg/>"))).toBeNull();
});
