import type { Lesson } from "@/lib/lessons/types";
import { lessons as cse2187 } from "./cse-2187";
import { lessons as cse2188 } from "./cse-2188";
import { lessons as eee2187 } from "./eee-2187";
import { lessons as eee2188 } from "./eee-2188";
import { lessons as eee2287 } from "./eee-2287";
import { lessons as eee2288 } from "./eee-2288";
import { lessons as eee2297 } from "./eee-2297";
import { lessons as hum2127 } from "./hum-2127";
import { lessons as math2127 } from "./math-2127";
import { lessons as math2227 } from "./math-2227";
import { lessons as me2130 } from "./me-2130";
import { lessons as me2155 } from "./me-2155";
import { lessons as me2156 } from "./me-2156";
import { lessons as me2255 } from "./me-2255";
import { lessons as me2256 } from "./me-2256";
import { lessons as mte2205 } from "./mte-2205";
import { lessons as mte2206 } from "./mte-2206";
import { lessons as mte2210 } from "./mte-2210";

/** Every lesson. Those of a course are in the order of its syllabus. */
export const written: Lesson[] = [
  ...mte2205,
  ...me2255,
  ...eee2297,
  ...eee2287,
  ...math2227,
  ...mte2206,
  ...mte2210,
  ...eee2288,
  ...me2256,
  ...eee2187,
  ...me2155,
  ...cse2187,
  ...math2127,
  ...hum2127,
  ...eee2188,
  ...cse2188,
  ...me2156,
  ...me2130,
];
