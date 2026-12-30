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
];
