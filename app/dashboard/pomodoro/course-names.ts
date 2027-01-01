import "server-only";
import curriculum from "@/data/curriculum.json";

export type CourseNames = Record<string, { title: string; lab: boolean }>;

/** What these courses are called. One an administrator added is not in it. */
export const courseNames = (codes: string[]): CourseNames =>
  Object.fromEntries(
    curriculum
      .filter(({ code }) => codes.includes(code))
      .map(({ code, title, type }) => [code, { title, lab: type === "lab" }]),
  );
