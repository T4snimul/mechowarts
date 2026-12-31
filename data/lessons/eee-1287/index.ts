import type { Lesson } from "@/lib/lessons/types";
import acGeneration from "./ac-generation";
import acParallel from "./ac-parallel";
import acResonance from "./ac-resonance";
import ampereBhCurve from "./ampere-bh-curve";
import averageRms from "./average-rms";
import complexPower from "./complex-power";
import coupledCoils from "./coupled-coils";
import deltaStar from "./delta-star";
import fourWire from "./four-wire";
import ironLosses from "./iron-losses";
import jOperator from "./j-operator";
import kirchhoffLaws from "./kirchhoff-laws";
import linePhaseValues from "./line-phase-values";
import magneticBranches from "./magnetic-branches";
import magneticCircuits from "./magnetic-circuits";
import meshCurrent from "./mesh-current";
import nodeVoltage from "./node-voltage";
import nortonMaxPower from "./norton-max-power";
import phasorDiagrams from "./phasor-diagrams";
import powerFactorCorrection from "./power-factor-correction";
import relayForce from "./relay-force";
import rlcSeries from "./rlc-series";
import seriesParallel from "./series-parallel";
import superposition from "./superposition";
import theveninTheorem from "./thevenin-theorem";
import threePhaseEmf from "./three-phase-emf";
import threePhaseSolution from "./three-phase-solution";
import twoWattmeters from "./two-wattmeters";

export const lessons: Lesson[] = [
  kirchhoffLaws,
  seriesParallel,
  nodeVoltage,
  meshCurrent,
  deltaStar,
  superposition,
  theveninTheorem,
  nortonMaxPower,
  acGeneration,
  averageRms,
  jOperator,
  rlcSeries,
  phasorDiagrams,
  acParallel,
  complexPower,
  powerFactorCorrection,
  threePhaseEmf,
  linePhaseValues,
  threePhaseSolution,
  twoWattmeters,
  fourWire,
  ampereBhCurve,
  magneticCircuits,
  magneticBranches,
  coupledCoils,
  ironLosses,
  relayForce,
  acResonance,
];
