import type { Lesson } from "@/lib/lessons/types";
import clampers from "./clampers";
import clippers from "./clippers";
import diodeCircuits from "./diode-circuits";
import diodeCurve from "./diode-curve";
import filterBand from "./filter-band";
import filterLowHigh from "./filter-low-high";
import opAmpArithmetic from "./op-amp-arithmetic";
import opAmpComparator from "./op-amp-comparator";
import opAmpFeedback from "./op-amp-feedback";
import opAmpInside from "./op-amp-inside";
import opAmpLimits from "./op-amp-limits";
import phaseShiftOscillator from "./phase-shift-oscillator";
import pnJunction from "./pn-junction";
import rectifierFilter from "./rectifier-filter";
import rectifiers from "./rectifiers";
import semiconductorDoping from "./semiconductor-doping";
import wienCrystalOscillator from "./wien-crystal-oscillator";
import zenerRegulator from "./zener-regulator";

/** The lessons of EEE 2187, in the order of its syllabus. */
export const lessons: Lesson[] = [
  semiconductorDoping,
  pnJunction,
  diodeCurve,
  diodeCircuits,
  rectifiers,
  rectifierFilter,
  zenerRegulator,
  clippers,
  clampers,
  opAmpInside,
  opAmpFeedback,
  opAmpLimits,
  opAmpArithmetic,
  opAmpComparator,
  filterLowHigh,
  filterBand,
  phaseShiftOscillator,
  wienCrystalOscillator,
];
