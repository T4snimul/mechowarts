import "server-only";
import curriculum from "@/data/curriculum.json";
import { lessonsOf, type RecordedLesson } from "@/lib/lessons/lessons";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { loadSettings, unlocked } from "./data";
import { included, sampleSize } from "./rules";

export async function freeLessons(code: string) {
  const course = curriculum.find((c) => c.code === code);
  return course
    ? lessonsOf(code).slice(0, sampleSize(course, await loadSettings()))
    : [];
}

export async function canStudy(access: ScheduleAccess, lesson: RecordedLesson) {
  return (
    included(access) ||
    (await freeLessons(lesson.course)).some((one) => one.id === lesson.id) ||
    unlocked(access, lesson.course)
  );
}
