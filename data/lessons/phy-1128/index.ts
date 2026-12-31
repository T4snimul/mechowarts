import type { Lesson } from "@/lib/lessons/types";
import labAtomicDexcitation from "./lab-atomic-dexcitation";
import labConductivity from "./lab-conductivity";
import labGalvanometer from "./lab-galvanometer";
import labGravity from "./lab-gravity";
import labPhotoelectric from "./lab-photoelectric";
import labStationaryWave from "./lab-stationary-wave";
import labWavelength from "./lab-wavelength";

export const lessons: Lesson[] = [
  labAtomicDexcitation,
  labPhotoelectric,
  labGravity,
  labStationaryWave,
  labWavelength,
  labGalvanometer,
  labConductivity,
];
