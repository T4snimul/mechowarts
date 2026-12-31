import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";

/** Round a number that is shown, so 0.1 + 0.2 stays 0.3. */
export const tidy = (value: number, places = 1) =>
  Number(value.toFixed(places)) + 0;

/** Kelvin from degrees Celsius. */
export const kelvin = (celsius: number) => celsius + 273;

/** The graph frame most diagrams in these lessons share. */
export const frame = {
  at: [90, 50, 500, 290] as [number, number, number, number],
};

/** The two branches of a saturation dome that peak at its middle. */
export const bell = (x0: number, x1: number, top: number) => {
  const mid = (x0 + x1) / 2;
  return {
    left: (x: number) =>
      top * Math.sqrt(Math.max(0, 1 - ((mid - x) / (mid - x0)) ** 2)),
    right: (x: number) =>
      top * Math.sqrt(Math.max(0, 1 - ((x - mid) / (x1 - mid)) ** 2)),
  };
};

/** Steam goes through a turbine: from its small end to its large one. */
export const turbineFlow: Draw = [
  path("M230 170L410 110V310L230 250z", { part: "turbine" }),
  text(325, 210, "turbine", { part: "turbine" }),
  arrow(60, 210, 226, 210, { part: "in", tone: "action" }),
  arrow(380, 304, 380, 380, { part: "out", tone: "action" }),
  arrow(414, 210, 620, 210, { part: "shaft", tone: "action" }),
  text(140, 178, "steam", { part: "in" }),
  text(140, 242, "h_1", { part: "in" }),
  text(400, 350, "h_2", { part: "out", at: "start" }),
  text(520, 178, "w", { part: "shaft" }),
];

/** Steam becomes water in a condenser, and its heat goes away below. */
export const condenserFlow: Draw = [
  box(230, 140, 220, 130, ["condenser"], { part: "condenser" }),
  arrow(60, 205, 226, 205, { part: "steam", tone: "action" }),
  arrow(454, 205, 620, 205, { part: "water", tone: "action" }),
  arrow(340, 274, 340, 356, { part: "heat", tone: "action" }),
  text(140, 175, "steam", { part: "steam" }),
  text(540, 175, "water", { part: "water" }),
  text(140, 240, "h_1", { part: "steam" }),
  text(540, 240, "h_2", { part: "water" }),
  text(362, 318, "heat out", { part: "heat", at: "start" }),
];

/** Air is pressed through a compressor, and the shaft puts work in. */
export const compressorFlow: Draw = [
  path("M230 110L410 170V250L230 310z", { part: "compressor" }),
  text(318, 210, "compressor", { part: "compressor" }),
  arrow(60, 210, 226, 210, { part: "in", tone: "action" }),
  arrow(414, 210, 620, 210, { part: "out", tone: "action" }),
  arrow(320, 380, 320, 284, { part: "shaft", tone: "action" }),
  text(140, 178, "air", { part: "in" }),
  text(140, 242, "h_1", { part: "in" }),
  text(520, 242, "h_2", { part: "out" }),
  text(342, 350, "w_{in}", { part: "shaft", at: "start" }),
];
