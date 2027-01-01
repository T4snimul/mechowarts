import { expect, it } from "vitest";
import curriculum from "@/data/curriculum.json";
import { courseLook, courseLooks, HUES } from "./look";

it("gives every course of the curriculum a part and a hue", () => {
  for (const { code } of curriculum)
    expect(courseLooks[code], code).toBeTruthy();
});

it("never gives two subjects of a semester the same hue", () => {
  const levels = new Set(curriculum.map(({ level }) => level));
  for (const level of levels) {
    const subjects = new Map<string, string>();
    for (const course of curriculum) {
      // Each student takes only one of the electives.
      if (course.level !== level || course.elective) continue;
      const subject = course.title.replace(/ Sessional$/, "");
      const { hue } = courseLook(course.code);
      expect(subjects.get(hue) ?? subject, `${level} ${hue}`).toBe(subject);
      subjects.set(hue, subject);
    }
  }
});

it("has a look for a course that is not in the curriculum", () => {
  const { part, hue } = courseLook("XYZ 9999");
  expect(part).toBe("gear");
  expect(HUES).toContain(hue);
  expect(courseLook("XYZ 9999")).toEqual(courseLook("XYZ 9999"));
});
