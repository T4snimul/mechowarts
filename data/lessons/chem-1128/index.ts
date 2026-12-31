import type { Lesson } from "@/lib/lessons/types";
import labAcidBase from "./lab-acid-base";
import labCalcium from "./lab-calcium";
import labChloride from "./lab-chloride";
import labCopper from "./lab-copper";
import labIodometry from "./lab-iodometry";
import labIronOre from "./lab-iron-ore";
import labPermanganate from "./lab-permanganate";

export const lessons: Lesson[] = [
  labAcidBase,
  labPermanganate,
  labIodometry,
  labIronOre,
  labCalcium,
  labCopper,
  labChloride,
];
