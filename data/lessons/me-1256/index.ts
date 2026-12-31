import type { Lesson } from "@/lib/lessons/types";
import labEnergy from "./lab-energy";
import labEngine from "./lab-engine";
import labHeatExchanger from "./lab-heat-exchanger";
import labRefrigeration from "./lab-refrigeration";
import labThermalConductivity from "./lab-thermal-conductivity";

export const lessons: Lesson[] = [
  labEngine,
  labRefrigeration,
  labEnergy,
  labHeatExchanger,
  labThermalConductivity,
];
