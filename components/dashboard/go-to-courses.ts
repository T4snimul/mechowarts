import type { OwnCourse } from "@/lib/schedule/own-courses";

/** A semester lasts for months, so an answer is good for a while. */
const FRESH = 10 * 60_000;
let kept: { at: number; courses: Promise<OwnCourse[]> } | undefined;

async function ask(): Promise<OwnCourse[]> {
  const response = await fetch("/api/courses");
  if (!response.ok) throw new Error("No answer.");
  return response.json();
}

/** The student's courses. Nobody who does not use "Go to" loads them. */
export function loadCourses() {
  if (kept && Date.now() - kept.at < FRESH) return kept.courses;
  const now = { at: Date.now(), courses: ask() };
  kept = now;
  // A failure is not kept, so the next time asks again.
  now.courses.catch(() => {
    if (kept === now) kept = undefined;
  });
  return now.courses;
}

/** For tests, which must not see the answer of the one before. */
export const forgetCourses = () => void (kept = undefined);
