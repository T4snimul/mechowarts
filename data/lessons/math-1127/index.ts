import type { Lesson } from "@/lib/lessons/types";
import compositeImplicit from "./composite-implicit";
import coordinatesDistance from "./coordinates-distance";
import curvatureConcavity from "./curvature-concavity";
import directionCosines from "./direction-cosines";
import eulerHarmonic from "./euler-harmonic";
import fundamentalTheorem from "./fundamental-theorem";
import higherOrderPartial from "./higher-order-partial";
import inflectionTangentNormal from "./inflection-tangent-normal";
import integralMeanValue from "./integral-mean-value";
import limitContinuity from "./limit-continuity";
import maximaMinima from "./maxima-minima";
import planesLines from "./planes-lines";
import reductionFormulae from "./reduction-formulae";
import remainders from "./remainders";
import rolleMeanValue from "./rolle-mean-value";
import sectionProjection from "./section-projection";
import taylorMclaurin from "./taylor-mclaurin";

export const lessons: Lesson[] = [
  limitContinuity,
  rolleMeanValue,
  taylorMclaurin,
  remainders,
  compositeImplicit,
  higherOrderPartial,
  eulerHarmonic,
  maximaMinima,
  inflectionTangentNormal,
  curvatureConcavity,
  fundamentalTheorem,
  integralMeanValue,
  reductionFormulae,
  coordinatesDistance,
  sectionProjection,
  directionCosines,
  planesLines,
];
