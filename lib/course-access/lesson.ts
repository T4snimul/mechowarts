import "server-only";
import curriculum from "@/data/curriculum.json";
import { lessonsOf, type RecordedLesson } from "@/lib/lessons/lessons";
import type { ScheduleAccess } from "@/lib/schedule/access";
import { unlocked } from "./data";
import { sampleSize } from "./rules";

export function freeLessons(code: string) {
  const course = curriculum.find((c) => c.code === code);
  return course ? lessonsOf(code).slice(0, sampleSize(course)) : [];
}

export async function canStudy(access: ScheduleAccess, lesson: RecordedLesson) {
  return (
    freeLessons(lesson.course).some((one) => one.id === lesson.id) ||
    unlocked(access, lesson.course)
  );
}
