import type { Lesson } from "@/lib/lessons/types";
import basisPathTesting from "./basis-path-testing";
import cocomoEstimation from "./cocomo-estimation";
import cppClasses from "./cpp-classes";
import cppConstructors from "./cpp-constructors";
import cppInheritance from "./cpp-inheritance";
import cppObjectPointers from "./cpp-object-pointers";
import cppOopIdeas from "./cpp-oop-ideas";
import cppOverloading from "./cpp-overloading";
import cppStreams from "./cpp-streams";
import cppVirtualBase from "./cpp-virtual-base";
import cppVirtualFunctions from "./cpp-virtual-functions";
import evolutionaryModels from "./evolutionary-models";
import filesDataStructures from "./files-data-structures";
import javaAppletsRobots from "./java-applets-robots";
import javaClasses from "./java-classes";
import javaDataTypes from "./java-data-types";
import javaOrCpp from "./java-or-cpp";
import javaPlatform from "./java-platform";
import javaThreads from "./java-threads";
import linkedLists from "./linked-lists";
import projectSchedule from "./project-schedule";
import softwareModules from "./software-modules";
import softwareProcess from "./software-process";
import softwareQuality from "./software-quality";
import softwareRequirements from "./software-requirements";
import stacksQueues from "./stacks-queues";
import testingStrategies from "./testing-strategies";
import umlDiagrams from "./uml-diagrams";
import waterfallModels from "./waterfall-models";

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
  javaPlatform,
  javaOrCpp,
  javaDataTypes,
  javaClasses,
  javaThreads,
  javaAppletsRobots,
  softwareProcess,
  waterfallModels,
  evolutionaryModels,
  softwareRequirements,
  umlDiagrams,
  testingStrategies,
  basisPathTesting,
  cocomoEstimation,
  projectSchedule,
  softwareQuality,
  softwareModules,
  filesDataStructures,
  linkedLists,
  stacksQueues,
];
