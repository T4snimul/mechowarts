import type { Lesson } from "@/lib/lessons/types";
import labKcl from "./lab-kcl";
import labKvl from "./lab-kvl";
import labMaxPower from "./lab-max-power";
import labMeshNodal from "./lab-mesh-nodal";
import labOhmLaw from "./lab-ohm-law";
import labReciprocity from "./lab-reciprocity";
import labSuperposition from "./lab-superposition";
import labThevenin from "./lab-thevenin";

export const lessons: Lesson[] = [
  labOhmLaw,
  labKvl,
  labKcl,
  labSuperposition,
  labReciprocity,
  labThevenin,
  labMaxPower,
  labMeshNodal,
];
