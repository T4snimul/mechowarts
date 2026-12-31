import type { Lesson } from "@/lib/lessons/types";
import labAuxiliaryViews from "./lab-auxiliary-views";
import labEquipment from "./lab-equipment";
import labGeometricConstruction from "./lab-geometric-construction";
import labIsometric from "./lab-isometric";
import labLinesLetters from "./lab-lines-letters";
import labMissingViews from "./lab-missing-views";
import labObliquePerspective from "./lab-oblique-perspective";
import labOrthographic from "./lab-orthographic";
import labPrinciples from "./lab-principles";
import labProjections from "./lab-projections";
import labScaleDimensioning from "./lab-scale-dimensioning";
import labSectionalViews from "./lab-sectional-views";

export const lessons: Lesson[] = [
  labPrinciples,
  labEquipment,
  labLinesLetters,
  labGeometricConstruction,
  labScaleDimensioning,
  labProjections,
  labOrthographic,
  labMissingViews,
  labIsometric,
  labObliquePerspective,
  labAuxiliaryViews,
  labSectionalViews,
];
