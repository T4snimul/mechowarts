import type { Lesson } from "@/lib/lessons/types";
import lab7Segment from "./lab-7-segment";
import labElevator from "./lab-elevator";
import labLm35 from "./lab-lm35";
import labMechatronicParts from "./lab-mechatronic-parts";
import labMotorDirection from "./lab-motor-direction";
import labMotorSpeed from "./lab-motor-speed";
import labOutputs from "./lab-outputs";

export const lessons: Lesson[] = [
  labMechatronicParts,
  lab7Segment,
  labOutputs,
  labLm35,
  labMotorSpeed,
  labMotorDirection,
  labElevator,
];
