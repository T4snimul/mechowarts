import type { Lesson } from "@/lib/lessons/types";
import cadAssembly from "./cad-assembly";
import cadAutocadCommands from "./cad-autocad-commands";
import cadCatiaCreoNx from "./cad-catia-creo-nx";
import cadConstructions from "./cad-constructions";
import cadCoordinates from "./cad-coordinates";
import cadElectricalCircuit from "./cad-electrical-circuit";
import cadLineTypes from "./cad-line-types";
import cadMachinePart from "./cad-machine-part";
import cadSolidFeatures from "./cad-solid-features";
import cadSolidworksSketch from "./cad-solidworks-sketch";

/** The lessons of ME 2130, in the order of its syllabus. */
export const lessons: Lesson[] = [
  cadLineTypes,
  cadCoordinates,
  cadConstructions,
  cadAutocadCommands,
  cadMachinePart,
  cadElectricalCircuit,
  cadSolidworksSketch,
  cadSolidFeatures,
  cadAssembly,
  cadCatiaCreoNx,
];
