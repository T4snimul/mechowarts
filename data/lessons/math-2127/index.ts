import type { Lesson } from "@/lib/lessons/types";
import fourierBoundary from "./fourier-boundary";
import fourierCoefficients from "./fourier-coefficients";
import fourierConvolution from "./fourier-convolution";
import fourierEvenOdd from "./fourier-even-odd";
import fourierIntegralFormula from "./fourier-integral-formula";
import fourierProperties from "./fourier-properties";
import fourierSineCosine from "./fourier-sine-cosine";
import fourierSums from "./fourier-sums";
import fourierTransformPair from "./fourier-transform-pair";
import heatFlow from "./heat-flow";
import laplaceBoundaryValue from "./laplace-boundary-value";
import laplaceDefinition from "./laplace-definition";
import laplaceDerivatives from "./laplace-derivatives";
import laplaceImpulsePeriodic from "./laplace-impulse-periodic";
import laplaceInitialValue from "./laplace-initial-value";
import laplaceInverse from "./laplace-inverse";
import laplaceInverseConvolution from "./laplace-inverse-convolution";
import laplaceRealIntegrals from "./laplace-real-integrals";
import laplaceShifting from "./laplace-shifting";
import laplaceTimesT from "./laplace-times-t";
import pdeCharpit from "./pde-charpit";
import pdeFormation from "./pde-formation";
import pdeHigherOrder from "./pde-higher-order";
import pdeLagrange from "./pde-lagrange";
import pdeStandardForms from "./pde-standard-forms";
import stringEquation from "./string-equation";
import waveletTransform from "./wavelet-transform";
import zTransform from "./z-transform";

/** The lessons of Math 2127, in the order of its syllabus. */
export const lessons: Lesson[] = [
  fourierCoefficients,
  fourierEvenOdd,
  fourierSums,
  fourierIntegralFormula,
  fourierTransformPair,
  fourierSineCosine,
  fourierProperties,
  fourierConvolution,
  fourierBoundary,
  zTransform,
  waveletTransform,
  laplaceDefinition,
  laplaceShifting,
  laplaceDerivatives,
  laplaceImpulsePeriodic,
  laplaceTimesT,
  laplaceInverse,
  laplaceInverseConvolution,
  laplaceRealIntegrals,
  laplaceInitialValue,
  laplaceBoundaryValue,
  pdeFormation,
  pdeLagrange,
  pdeCharpit,
  pdeStandardForms,
  pdeHigherOrder,
  stringEquation,
  heatFlow,
];
