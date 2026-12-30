import type { Lesson } from "@/lib/lessons/types";
import areaInertia from "./area-inertia";
import centroidIntegration from "./centroid-integration";
import compositeCentroid from "./composite-centroid";
import conservativeForces from "./conservative-forces";
import curvilinearMotion from "./curvilinear-motion";
import dryFriction from "./dry-friction";
import forceAddition from "./force-addition";
import impact from "./impact";
import massInertia from "./mass-inertia";
import mechanicsBasics from "./mechanics-basics";
import mechanismAcceleration from "./mechanism-acceleration";
import newtonSecondLaw from "./newton-second-law";
import normalTangential from "./normal-tangential";
import particleEquilibrium from "./particle-equilibrium";
import particleMomentum from "./particle-momentum";
import planeMotionVelocity from "./plane-motion-velocity";
import radialTransverse from "./radial-transverse";
import relativeMotion from "./relative-motion";
import rigidBodyEquilibrium from "./rigid-body-equilibrium";
import rigidBodyImpulse from "./rigid-body-impulse";
import rigidBodyKinetics from "./rigid-body-kinetics";
import trussJoints from "./truss-joints";
import trussSections from "./truss-sections";
import wedgeBeltFriction from "./wedge-belt-friction";
import workKineticEnergy from "./work-kinetic-energy";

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
  curvilinearMotion,
  relativeMotion,
  normalTangential,
  radialTransverse,
  planeMotionVelocity,
  mechanismAcceleration,
  newtonSecondLaw,
  particleMomentum,
  workKineticEnergy,
  conservativeForces,
  impact,
  rigidBodyKinetics,
  rigidBodyImpulse,
];
