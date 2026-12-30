import type { Lesson } from "@/lib/lessons/types";
import labBjtBiasing from "./lab-bjt-biasing";
import labClippingClamping from "./lab-clipping-clamping";
import labDiodeCurve from "./lab-diode-curve";
import labElectronicsTools from "./lab-electronics-tools";
import labFullWave from "./lab-full-wave";
import labHalfWave from "./lab-half-wave";
import labOpAmp from "./lab-op-amp";
import labRegulatorRelay from "./lab-regulator-relay";
import labZener from "./lab-zener";

/** The lessons of EEE 2188, in the order of its syllabus. */
export const lessons: Lesson[] = [
  labElectronicsTools,
  labDiodeCurve,
  labHalfWave,
  labFullWave,
  labClippingClamping,
  labZener,
  labBjtBiasing,
  labOpAmp,
  labRegulatorRelay,
];
