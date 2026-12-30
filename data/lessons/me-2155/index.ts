import type { Lesson } from "@/lib/lessons/types";
import areaInertia from "./area-inertia";
import centroidIntegration from "./centroid-integration";
import compositeCentroid from "./composite-centroid";
import dryFriction from "./dry-friction";
import forceAddition from "./force-addition";
import massInertia from "./mass-inertia";
import mechanicsBasics from "./mechanics-basics";
import particleEquilibrium from "./particle-equilibrium";
import rigidBodyEquilibrium from "./rigid-body-equilibrium";
import trussJoints from "./truss-joints";
import trussSections from "./truss-sections";
import wedgeBeltFriction from "./wedge-belt-friction";

/** The lessons of ME 2155, in the order of its syllabus. */
export const lessons: Lesson[] = [
  mechanicsBasics,
  forceAddition,
  particleEquilibrium,
  rigidBodyEquilibrium,
  dryFriction,
  wedgeBeltFriction,
  trussJoints,
  trussSections,
  compositeCentroid,
  centroidIntegration,
  areaInertia,
  massInertia,
];
