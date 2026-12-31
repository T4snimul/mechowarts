import type { Lesson } from "@/lib/lessons/types";
import cayleyHamilton from "./cayley-hamilton";
import divergenceCurl from "./divergence-curl";
import divergenceTheorem from "./divergence-theorem";
import gradient from "./gradient";
import integralForms from "./integral-forms";
import lineIntegrals from "./line-integrals";
import matrixAlgebra from "./matrix-algebra";
import matrixInverse from "./matrix-inverse";
import matrixRank from "./matrix-rank";
import normalForm from "./normal-form";
import odeConstantCoefficients from "./ode-constant-coefficients";
import odeEuler from "./ode-euler";
import odeExact from "./ode-exact";
import odeFirstIdeas from "./ode-first-ideas";
import odeHomogeneous from "./ode-homogeneous";
import odeLinearBernoulli from "./ode-linear-bernoulli";
import odeParticularIntegral from "./ode-particular-integral";
import odeSeries from "./ode-series";
import odeSystems from "./ode-systems";
import quadraticForms from "./quadratic-forms";
import specialMatrices from "./special-matrices";
import stokesGreen from "./stokes-green";
import surfaceVolumeIntegrals from "./surface-volume-integrals";
import variationParameters from "./variation-parameters";
import vectorDerivatives from "./vector-derivatives";
import vectorIndependence from "./vector-independence";
import vectorProducts from "./vector-products";

export const lessons: Lesson[] = [
  vectorIndependence,
  vectorProducts,
  vectorDerivatives,
  lineIntegrals,
  surfaceVolumeIntegrals,
  gradient,
  divergenceCurl,
  integralForms,
  divergenceTheorem,
  stokesGreen,
  matrixAlgebra,
  specialMatrices,
  matrixInverse,
  matrixRank,
  normalForm,
  cayleyHamilton,
  quadraticForms,
  odeFirstIdeas,
  odeHomogeneous,
  odeExact,
  odeLinearBernoulli,
  odeConstantCoefficients,
  odeParticularIntegral,
  variationParameters,
  odeEuler,
  odeSystems,
  odeSeries,
];
