import type { Lesson } from "@/lib/lessons/types";
import acDcMotors from "./ac-dc-motors";
import blockDiagrams from "./block-diagrams";
import controlComponents from "./control-components";
import electromechanicalHydraulic from "./electromechanical-hydraulic";
import fluidSmartActuators from "./fluid-smart-actuators";
import fluidThermalModels from "./fluid-thermal-models";
import linearRotaryActuators from "./linear-rotary-actuators";
import linearization from "./linearization";
import mechanicalElectricalModels from "./mechanical-electrical-models";
import mechatronicsIntro from "./mechatronics-intro";
import mechatronicsTrends from "./mechatronics-trends";
import opAmpWheatstone from "./op-amp-wheatstone";
import performanceTransfer from "./performance-transfer";
import potentiometer from "./potentiometer";
import proximitySensors from "./proximity-sensors";
import rotationalTranslational from "./rotational-translational";
import sensorCharacteristics from "./sensor-characteristics";
import sensorsTransducers from "./sensors-transducers";
import signalsSystems from "./signals-systems";
import solenoidsSteppers from "./solenoids-steppers";
import systemResponses from "./system-responses";

export const lessons: Lesson[] = [
  mechatronicsIntro,
  potentiometer,
  opAmpWheatstone,
  sensorsTransducers,
  sensorCharacteristics,
  proximitySensors,
  signalsSystems,
  mechanicalElectricalModels,
  fluidThermalModels,
  linearization,
  rotationalTranslational,
  electromechanicalHydraulic,
  controlComponents,
  systemResponses,
  performanceTransfer,
  blockDiagrams,
  linearRotaryActuators,
  acDcMotors,
  solenoidsSteppers,
  fluidSmartActuators,
  mechatronicsTrends,
];
