import type { Lesson } from "@/lib/lessons/types";
import boilers from "./boilers";
import boilingCondensation from "./boiling-condensation";
import convection from "./convection";
import dieselCycle from "./diesel-cycle";
import dualBrayton from "./dual-brayton";
import energySources from "./energy-sources";
import enginePerformance from "./engine-performance";
import engineStrokes from "./engine-strokes";
import entropyEnthalpy from "./entropy-enthalpy";
import firstLaw from "./first-law";
import heatExchangers from "./heat-exchangers";
import heatModes from "./heat-modes";
import heatRadiation from "./heat-radiation";
import heatWork from "./heat-work";
import hvacSystems from "./hvac-systems";
import lmtdMethod from "./lmtd-method";
import moistAir from "./moist-air";
import ottoCycle from "./otto-cycle";
import petrolDieselEngines from "./petrol-diesel-engines";
import pipeConduction from "./pipe-conduction";
import processesCycles from "./processes-cycles";
import rankineCycle from "./rankine-cycle";
import refrigerationBasics from "./refrigeration-basics";
import reheatCycle from "./reheat-cycle";
import renewableEnergy from "./renewable-energy";
import secondLaw from "./second-law";
import steadyFlow from "./steady-flow";
import steadyFlowDevices from "./steady-flow-devices";
import thermalTrends from "./thermal-trends";
import thermoSystems from "./thermo-systems";
import vaporAbsorption from "./vapor-absorption";
import vaporCompression from "./vapor-compression";
import wallConduction from "./wall-conduction";

export const lessons: Lesson[] = [
  thermoSystems,
  processesCycles,
  firstLaw,
  secondLaw,
  heatWork,
  steadyFlow,
  steadyFlowDevices,
  entropyEnthalpy,
  rankineCycle,
  reheatCycle,
  ottoCycle,
  dieselCycle,
  dualBrayton,
  boilers,
  engineStrokes,
  petrolDieselEngines,
  enginePerformance,
  energySources,
  renewableEnergy,
  refrigerationBasics,
  vaporCompression,
  vaporAbsorption,
  moistAir,
  hvacSystems,
  heatModes,
  wallConduction,
  pipeConduction,
  heatRadiation,
  convection,
  heatExchangers,
  lmtdMethod,
  boilingCondensation,
  thermalTrends,
];
