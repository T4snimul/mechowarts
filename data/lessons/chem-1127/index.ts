import type { Lesson } from "@/lib/lessons/types";
import analyticalChemistry from "./analytical-chemistry";
import atomicStructure from "./atomic-structure";
import chemicalBonds from "./chemical-bonds";
import chemicalKinetics from "./chemical-kinetics";
import coatingsLasers from "./coatings-lasers";
import diluteSolutions from "./dilute-solutions";
import electrochemistry from "./electrochemistry";
import equilibrium from "./equilibrium";
import etchingMetal from "./etching-metal";
import hybridization from "./hybridization";
import molecularStructures from "./molecular-structures";
import nuclearChemistry from "./nuclear-chemistry";
import organicReactions from "./organic-reactions";
import periodicTable from "./periodic-table";
import phaseDiagram from "./phase-diagram";
import phaseRule from "./phase-rule";
import siliconChemistry from "./silicon-chemistry";
import solutionConductance from "./solution-conductance";
import solutions from "./solutions";
import thermochemistry from "./thermochemistry";
import waterPh from "./water-ph";

export const lessons: Lesson[] = [
  atomicStructure,
  periodicTable,
  chemicalBonds,
  molecularStructures,
  hybridization,
  organicReactions,
  solutions,
  phaseRule,
  phaseDiagram,
  diluteSolutions,
  thermochemistry,
  chemicalKinetics,
  equilibrium,
  waterPh,
  solutionConductance,
  electrochemistry,
  etchingMetal,
  coatingsLasers,
  siliconChemistry,
  nuclearChemistry,
  analyticalChemistry,
];
