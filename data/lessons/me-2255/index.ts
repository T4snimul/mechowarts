import type { Lesson } from "@/lib/lessons/types";
import abrasiveUltrasonic from "./abrasive-ultrasonic";
import arcWelding from "./arc-welding";
import broaching from "./broaching";
import castingDefects from "./casting-defects";
import centrifugalCasting from "./centrifugal-casting";
import chipFormation from "./chip-formation";
import cncAutomation from "./cnc-automation";
import compounding from "./compounding";
import cuttingForces from "./cutting-forces";
import deepDrawing from "./deep-drawing";
import dieCasting from "./die-casting";
import drilling from "./drilling";
import gasWelding from "./gas-welding";
import grinding from "./grinding";
import laserElectronWelding from "./laser-electron-welding";
import lathe from "./lathe";
import loamMould from "./loam-mould";
import machineToolDrives from "./machine-tool-drives";
import manufacturingTypes from "./manufacturing-types";
import milling from "./milling";
import mouldingSand from "./moulding-sand";
import nontraditionalMachining from "./nontraditional-machining";
import patterns from "./patterns";
import pcbMaking from "./pcb-making";
import plasticForming from "./plastic-forming";
import plastics from "./plastics";
import pressWorking from "./press-working";
import resistanceThermitWelding from "./resistance-thermit-welding";
import sandMould from "./sand-mould";
import shaping from "./shaping";
import toolLife from "./tool-life";
import turning from "./turning";
import weldingDefects from "./welding-defects";

/** The lessons of ME 2255, in the order of its syllabus. */
export const lessons: Lesson[] = [
  manufacturingTypes,
  patterns,
  sandMould,
  mouldingSand,
  dieCasting,
  centrifugalCasting,
  loamMould,
  castingDefects,
  gasWelding,
  arcWelding,
  weldingDefects,
  resistanceThermitWelding,
  laserElectronWelding,
  pressWorking,
  deepDrawing,
  chipFormation,
  cuttingForces,
  toolLife,
  lathe,
  machineToolDrives,
  turning,
  milling,
  drilling,
  shaping,
  grinding,
  broaching,
  nontraditionalMachining,
  abrasiveUltrasonic,
  pcbMaking,
  cncAutomation,
  plastics,
  plasticForming,
  compounding,
];
