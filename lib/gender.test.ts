import { expect, it } from "vitest";
import { photosFor, type Gender } from "./gender";

const known = new Map<string, Gender>([
  ["2408001", "male"],
  ["2408002", "male"],
  ["2408003", "female"],
]);

it("shows pictures of the same gender and one's own only", () => {
  const photo = photosFor("2408001", known);
  expect(photo("2408002", "a")).toBe("a");
  expect(photo("2408003", "a")).toBeNull();
  expect(photosFor("2408003", known)("2408001", "a")).toBeNull();
});

it("shows none while a gender is missing", () => {
  expect(photosFor("2408001", known)("2408009", "a")).toBeNull();
  const unknown = photosFor("2408009", known);
  expect(unknown("2408001", "a")).toBeNull();
  // Two who said nothing are not the same.
  expect(unknown("2408010", "a")).toBeNull();
  expect(unknown("2408009", "a")).toBe("a");
  expect(photosFor(undefined, known)("2408001", "a")).toBeNull();
});
