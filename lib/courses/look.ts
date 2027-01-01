/**
 * How each course looks wherever it is shown: the drawing of its part and its
 * hue, see "Courses" in design.md. In a semester no two subjects share a hue. A
 * sessional looks like its theory, and is hatched. A test says when a course of
 * the curriculum is missing here.
 */
export const HUES = [
  "teal",
  "blue",
  "orange",
  "violet",
  "plum",
  "green",
  "olive",
  "slate",
] as const;
export type Hue = (typeof HUES)[number];

export type PartName =
  | "words"
  | "brain"
  | "robot"
  | "thesis"
  | "compass"
  | "wave"
  | "motor"
  | "circuit"
  | "chip"
  | "gear"
  | "code"
  | "sensor"
  | "plot"
  | "heat"
  | "fluid"
  | "atom"
  | "flask"
  | "contour"
  | "beam"
  | "money"
  | "people";

export const courseLooks: Record<string, [part: PartName, hue: Hue]> = {
  "MTE 1101": ["robot", "teal"],
  "Math 1127": ["contour", "plum"],
  "Phy 1127": ["atom", "blue"],
  "Chem 1127": ["flask", "green"],
  "Hum 1127": ["people", "olive"],
  "ME 1130": ["compass", "slate"],
  "MTE 1102": ["robot", "teal"],
  "Phy 1128": ["atom", "blue"],
  "Chem 1128": ["flask", "green"],
  "ME 1255": ["heat", "orange"],
  "EEE 1287": ["circuit", "blue"],
  "CSE 1287": ["code", "violet"],
  "Math 1227": ["contour", "plum"],
  "Hum 1227": ["words", "olive"],
  "ME 1256": ["heat", "orange"],
  "EEE 1288": ["circuit", "blue"],
  "CSE 1288": ["code", "violet"],
  "Hum 1228": ["words", "olive"],
  "ME 2155": ["beam", "orange"],
  "EEE 2187": ["circuit", "blue"],
  "CSE 2187": ["code", "violet"],
  "Math 2127": ["contour", "plum"],
  "Hum 2127": ["money", "olive"],
  "ME 2130": ["compass", "slate"],
  "ME 2156": ["beam", "orange"],
  "EEE 2188": ["circuit", "blue"],
  "CSE 2188": ["code", "violet"],
  "MTE 2205": ["sensor", "violet"],
  "ME 2255": ["gear", "orange"],
  "EEE 2297": ["wave", "blue"],
  "EEE 2287": ["motor", "teal"],
  "Math 2227": ["contour", "plum"],
  "MTE 2206": ["sensor", "violet"],
  "MTE 2210": ["plot", "green"],
  "EEE 2288": ["motor", "teal"],
  "ME 2256": ["gear", "orange"],
  "MTE 3101": ["plot", "green"],
  "MTE 3103": ["chip", "olive"],
  "MTE 3105": ["circuit", "blue"],
  "ME 3155": ["beam", "orange"],
  "Math 3127": ["contour", "plum"],
  "MTE 3100": ["thesis", "slate"],
  "MTE 3102": ["plot", "green"],
  "MTE 3104": ["chip", "olive"],
  "MTE 3106": ["circuit", "blue"],
  "ME 3156": ["beam", "orange"],
  "MTE 3201": ["motor", "teal"],
  "MTE 3205": ["plot", "green"],
  "ME 3255": ["beam", "orange"],
  "ME 3265": ["fluid", "blue"],
  "EEE 3287": ["wave", "violet"],
  "MTE 3200": ["thesis", "slate"],
  "MTE 3202": ["motor", "teal"],
  "MTE 3206": ["plot", "green"],
  "ME 3256": ["beam", "orange"],
  "MTE 4101": ["plot", "green"],
  "MTE 4103": ["wave", "blue"],
  "MTE 4107": ["compass", "slate"],
  "IPE 4155": ["money", "olive"],
  "MTE 4105(a)": ["brain", "violet"],
  "MTE 4105(b)": ["beam", "orange"],
  "MTE 4105(c)": ["fluid", "blue"],
  "MTE 4105(d)": ["contour", "plum"],
  "MTE 4105(e)": ["beam", "orange"],
  "MTE 4105(f)": ["beam", "orange"],
  "MTE 4100": ["thesis", "teal"],
  "MTE 4110": ["thesis", "orange"],
  "MTE 4102": ["plot", "green"],
  "MTE 4104": ["wave", "blue"],
  "MTE 4108": ["compass", "slate"],
  "MTE 4203": ["chip", "olive"],
  "MTE 4205": ["robot", "teal"],
  "MTE 4207": ["gear", "orange"],
  "CSE 4287": ["brain", "violet"],
  "MTE 4209(a)": ["robot", "teal"],
  "MTE 4209(b)": ["wave", "blue"],
  "MTE 4209(c)": ["sensor", "violet"],
  "MTE 4209(d)": ["code", "violet"],
  "MTE 4209(e)": ["code", "violet"],
  "MTE 4209(f)": ["compass", "slate"],
  "MTE 4209(g)": ["plot", "green"],
  "MTE 4200": ["thesis", "slate"],
  "MTE 4210": ["thesis", "blue"],
  "MTE 4204": ["chip", "olive"],
  "MTE 4206": ["robot", "teal"],
  "CSE 4288": ["brain", "violet"],
};

/** A course that an administrator added by hand gets a look of its own too. */
export function courseLook(code: string) {
  const known = courseLooks[code];
  if (known) return { part: known[0], hue: known[1] };
  let sum = 0;
  for (const letter of code) sum += letter.charCodeAt(0);
  return { part: "gear" as const, hue: HUES[sum % HUES.length] };
}
