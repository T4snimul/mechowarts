import type { Lesson } from "@/lib/lessons/types";
import labBeltFriction from "./lab-belt-friction";
import labInclinedFriction from "./lab-inclined-friction";
import labMechanisms from "./lab-mechanisms";
import labQuickReturn from "./lab-quick-return";
import labRadiusGyration from "./lab-radius-gyration";
import labSpringScale from "./lab-spring-scale";

/** The lessons of ME 2156, in the order of its syllabus. */
export const lessons: Lesson[] = [
  labMechanisms,
  labQuickReturn,
  labBeltFriction,
  labInclinedFriction,
  labRadiusGyration,
  labSpringScale,
];
