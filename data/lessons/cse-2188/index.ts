import type { Lesson } from "@/lib/lessons/types";
import labConstructors from "./lab-constructors";
import labFirstClass from "./lab-first-class";
import labFirstPrograms from "./lab-first-programs";
import labJavaTypes from "./lab-java-types";
import labObjectFunctions from "./lab-object-functions";
import labOverloadedConstructors from "./lab-overloaded-constructors";
import labPolymorphism from "./lab-polymorphism";

/** The lessons of CSE 2188, in the order of its syllabus. */
export const lessons: Lesson[] = [
  labFirstPrograms,
  labFirstClass,
  labPolymorphism,
  labConstructors,
  labObjectFunctions,
  labOverloadedConstructors,
  labJavaTypes,
];
