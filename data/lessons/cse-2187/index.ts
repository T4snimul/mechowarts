import type { Lesson } from "@/lib/lessons/types";
import cppClasses from "./cpp-classes";
import cppConstructors from "./cpp-constructors";
import cppInheritance from "./cpp-inheritance";
import cppObjectPointers from "./cpp-object-pointers";
import cppOopIdeas from "./cpp-oop-ideas";
import cppOverloading from "./cpp-overloading";
import cppStreams from "./cpp-streams";
import cppVirtualBase from "./cpp-virtual-base";
import cppVirtualFunctions from "./cpp-virtual-functions";

/** The lessons of CSE 2187, in the order of its syllabus. */
export const lessons: Lesson[] = [
  cppClasses,
  cppConstructors,
  cppInheritance,
  cppVirtualBase,
  cppObjectPointers,
  cppStreams,
  cppOverloading,
  cppVirtualFunctions,
  cppOopIdeas,
];
