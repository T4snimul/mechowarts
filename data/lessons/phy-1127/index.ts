import type { Lesson } from "@/lib/lessons/types";
import acoustics from "./acoustics";
import cameraFiber from "./camera-fiber";
import capacitanceDielectrics from "./capacitance-dielectrics";
import dopplerSound from "./doppler-sound";
import electricChargeCoulomb from "./electric-charge-coulomb";
import faradayLenz from "./faraday-lenz";
import gaussLaw from "./gauss-law";
import icPhotovoltaics from "./ic-photovoltaics";
import inductance from "./inductance";
import laserPhotonics from "./laser-photonics";
import lensEquation from "./lens-equation";
import magneticProperties from "./magnetic-properties";
import membraneVibrations from "./membrane-vibrations";
import microscopes from "./microscopes";
import ohmAmpere from "./ohm-ampere";
import permeabilityMaterials from "./permeability-materials";
import pnJunctionDiode from "./pn-junction-diode";
import potentialEnergy from "./potential-energy";
import progressiveWave from "./progressive-wave";
import rectifiersLed from "./rectifiers-led";
import resolutionDepthOfField from "./resolution-depth-of-field";
import semiconductorBasics from "./semiconductor-basics";
import shmBasics from "./shm-basics";
import shmEquation from "./shm-equation";
import stationaryWave from "./stationary-wave";
import transistorsFet from "./transistors-fet";
import wheatstoneBridge from "./wheatstone-bridge";

export const lessons: Lesson[] = [
  electricChargeCoulomb,
  gaussLaw,
  potentialEnergy,
  capacitanceDielectrics,
  ohmAmpere,
  faradayLenz,
  inductance,
  wheatstoneBridge,
  magneticProperties,
  permeabilityMaterials,
  shmBasics,
  shmEquation,
  membraneVibrations,
  progressiveWave,
  stationaryWave,
  dopplerSound,
  acoustics,
  lensEquation,
  resolutionDepthOfField,
  microscopes,
  cameraFiber,
  laserPhotonics,
  semiconductorBasics,
  pnJunctionDiode,
  rectifiersLed,
  transistorsFet,
  icPhotovoltaics,
];
