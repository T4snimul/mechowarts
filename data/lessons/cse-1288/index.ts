import type { Lesson } from "@/lib/lessons/types";
import labArraysStrings from "./lab-arrays-strings";
import labCalculations from "./lab-calculations";
import labComputerParts from "./lab-computer-parts";
import labConditionals from "./lab-conditionals";
import labFiles from "./lab-files";
import labLogicFlowchart from "./lab-logic-flowchart";
import labLoops from "./lab-loops";
import labSearch from "./lab-search";
import labStrings from "./lab-strings";
import labStructures from "./lab-structures";

export const lessons: Lesson[] = [
  labComputerParts,
  labLogicFlowchart,
  labConditionals,
  labLoops,
  labArraysStrings,
  labCalculations,
  labSearch,
  labStrings,
  labStructures,
  labFiles,
];
