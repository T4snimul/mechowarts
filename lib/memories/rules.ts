import { z } from "zod";
import { isDateString, todayInDhaka } from "@/lib/schedule/dates";
import { LONGEST_CAPTION } from "./words";

export const memoryInput = z.object({
  caption: z
    .string()
    .trim()
    .max(
      LONGEST_CAPTION,
      `Use ${LONGEST_CAPTION} letters or fewer for the caption.`,
    ),
  takenOn: z
    .string()
    .refine(isDateString, "Choose the day it was taken.")
    .refine((day) => day >= "2000-01-01", "Choose a day after 2000.")
    .refine((day) => day <= todayInDhaka(), "Choose a day that has passed."),
});
