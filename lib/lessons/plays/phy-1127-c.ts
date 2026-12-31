import { battery, junction } from "@/data/lessons/eee-2187/parts-diodes";
import {
  airy,
  best,
  degrees,
  fibre,
  fixed,
  imaging,
  inFibre,
  led,
  lens,
  onSheet,
  radians,
  ray,
  solar,
  type Point,
} from "@/data/lessons/phy-1127/parts-phy1127-c";
import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

// ---- Lens: an object of 10 cm, and 5 units of the sheet for each cm. -------
const glass = { x: 340, y: 200 };
const seenAt = (u: number, f: number) => {
  // At the focus the image is endlessly far away.
  const away = u === f ? u + 1e-4 : u;
  const v = (away * f) / (away - f);
  return { away, v, m: -v / away, none: u === f };
};

// ---- Depth of field: a lens of 50 mm and a limit of 0.03 mm. ---------------
const sharpZone = (n: number, metres: number) => {
  const [f, u] = [0.05, metres];
  const far = (f * f) / (n * 0.00003) + f;
  return {
    near: (u * (far - f)) / (far + u - 2 * f),
    far: u >= far ? Infinity : (u * (far - f)) / (far - u),
  };
};
const people = [2, 4, 8];
const isSharp = (n: number, u: number, at: number) => {
  const { near, far } = sharpZone(n, u);
  return at >= near && at <= far;
};

/** The smallest distance in nm that an objective shows. */
const smallest = (na: number, wave: number) => (0.61 * wave) / na;

/** Up to which angle a fibre with a core of 1.5 takes light in. */
const accepted = (cladding: number) =>
  degrees(Math.asin(Math.sqrt(2.25 - cladding ** 2)));

// ---- A silicon diode with 10 mA at about 0.7 V. ----------------------------
const saturation = 2e-14;
const diodeAmps = (volts: number) => saturation * (Math.exp(volts / 0.026) - 1);
const width = (volts: number) => Math.sqrt((0.8 - volts) / 0.8);

// ---- An LED on 5 V. Its voltage is about its gap. --------------------------
const waveOf = (gap: number) => 1240 / gap;
const ledAmps = (gap: number, ohms: number) => (5 - gap) / ohms;
const colours: [number, string][] = [
  [400, "ultraviolet"],
  [450, "violet"],
  [490, "blue"],
  [500, "cyan"],
  [565, "green"],
  [590, "yellow"],
  [620, "orange"],
  [750, "red"],
];
const colourOf = (nm: number) =>
  colours.find(([end]) => nm < end)?.[1] ?? "infrared";

/** Where the line of a load meets the curve of the solar cell. */
const working = (ohms: number, sun: number) => {
  let [low, high] = [0, 0.7];
  for (let i = 0; i < 50; i++) {
    const v = (low + high) / 2;
    if (solar(sun)(v) > v / ohms) low = v;
    else high = v;
  }
  return { volts: low, amps: low / ohms, watts: (low * low) / ohms };
};
const share = (ohms: number, sun: number) =>
  working(ohms, sun).watts / best(sun).watts;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lens-equation": {
    knobs: [
      {
        id: "u",
        name: "Object distance u",
        unit: "cm",
        from: 4,
        to: 60,
        step: 1,
        start: 45,
      },
      {
        id: "f",
        name: "Focal length f",
        unit: "cm",
        from: 5,
        to: 20,
        step: 1,
        start: 15,
      },
    ],
    goals: [
      {
        ask: "Make a real image that is exactly as big as the object.",
        hint: "Then $v$ has to be equal to $u$. What does the lens equation say about $u$ and $f$?",
        done: ({ u, f }) => Math.abs(seenAt(u, f).m + 1) < 0.05,
      },
      {
        ask: "Use the lens as a magnifying glass: an upright image, three times as big.",
        hint: "The object has to be inside the focus. Try $u$ at two thirds of $f$.",
        done: ({ u, f }) => Math.abs(seenAt(u, f).m - 3) < 0.2,
      },
      {
        ask: "A screen stands 30 cm behind the lens. Get a sharp image on it.",
        hint: "$1/u = 1/f - 1/30$. With $f = 15$ cm, for example.",
        done: ({ u, f }) => Math.abs(seenAt(u, f).v - 30) <= 0.6,
      },
    ],
    show: ({ u, f }) => {
      const { away, v, m, none } = seenAt(u, f);
      const { rays, tip, image } = imaging({
        ...glass,
        f: 5 * f,
        u: 5 * away,
        h: 50,
      });
      const drawn = rays.filter(
        ({ light }) => Math.abs(light[1][1] - 200) < 115,
      );
      const shown = onSheet([image[0], 200], image);
      const words = none
        ? "none, the rays stay parallel"
        : `${Math.abs(v).toFixed(1)} cm ${v > 0 ? "behind, real" : "in front, virtual"}`;
      return {
        label: `A lens with a focal length of ${f} cm, and an object ${u} cm in front of it. Image: ${words}.`,
        draw: [
          line(4, 200, 676, 200, { tone: "soft", dashed: true }),
          lens(glass.x, glass.y, 120),
          drawn.map(({ light, back }) => [
            ray(light, { tone: "action" }),
            back.length
              ? ray(back, { tone: "action", dashed: true }, false)
              : [],
          ]),
          arrow(tip[0], 200, ...tip),
          shown && Math.abs(shown[1][1] - shown[0][1]) > 4
            ? // Its tip can lie outside of the sheet.
              Math.abs(shown[1][1] - image[1]) < 1
              ? arrow(...shown[0], ...shown[1])
              : line(...shown[0], ...shown[1])
            : [],
          dot(glass.x - 5 * f, 200),
          dot(glass.x + 5 * f, 200),
          text(glass.x - 5 * f, 228, "F"),
          text(glass.x + 5 * f + 14, 176, "F", { at: "start" }),
        ],
        read: [
          ["Image", words],
          ["Magnification", none ? "endless" : fixed(m)],
        ],
      };
    },
  },
  "resolution-depth-of-field": {
    knobs: [
      {
        id: "n",
        name: "Aperture f/",
        from: 2,
        to: 22,
        step: 1,
        start: 8,
      },
      {
        id: "u",
        name: "Focused on",
        unit: "m",
        from: 1,
        to: 10,
        step: 0.2,
        start: 2,
      },
    ],
    goals: [
      {
        ask: "Make only the person at 4 m sharp, and blur the other two.",
        hint: "Focus on 4 m. If the others are sharp too, open the aperture.",
        done: ({ n, u }) =>
          isSharp(n, u, 4) && !isSharp(n, u, 2) && !isSharp(n, u, 8),
      },
      {
        ask: "Now get all three sharp.",
        hint: "Close the aperture far. And don't focus on the middle: the sharp zone goes further back than to the front.",
        done: ({ n, u }) => people.every((at) => isSharp(n, u, at)),
      },
      {
        ask: "Let the sharp zone reach as far as you can see, up to the stars.",
        hint: "With a small aperture, focus a little further away. From one distance on, the far end is endless.",
        done: ({ n, u }) => sharpZone(n, u).far === Infinity,
      },
    ],
    show: ({ n, u }) => {
      const { near, far } = sharpZone(n, u);
      const at = (metres: number) => 60 + 56 * metres;
      const end = Math.min(at(far), 664);
      return {
        label: `A camera at f/${n}, focused on ${u.toFixed(1)} metres. Sharp from ${near.toFixed(1)} metres to ${far === Infinity ? "infinity" : `${far.toFixed(1)} metres`}.`,
        draw: [
          path("M10 176h36v32h-36zM46 184h12v16h-12zM28 208V290"),
          line(6, 290, 674, 290),
          path(`M${at(near)} 290V96H${end}${far === Infinity ? "" : "V290"}`, {
            tone: "action",
          }),
          text(Math.min(Math.max((at(near) + end) / 2, 70), 610), 66, "sharp", {
            tone: "action",
          }),
          people.map((metres) => {
            const x = at(metres);
            const look = isSharp(n, u, metres)
              ? {}
              : { dashed: true, tone: "soft" as const };
            return [
              circle(x, 168, 16, [], look),
              path(
                `M${x} 184V240M${x - 22} 210H${x + 22}M${x} 240L${x - 17} 290M${x} 240L${x + 17} 290`,
                look,
              ),
              text(x, 322, `${metres} m`),
            ];
          }),
          path(`M${at(u)} 370v-24m-8 12l8 -12l8 12`, { tone: "action" }),
          text(Math.max(at(u), 60), 392, "focus", { tone: "action" }),
        ],
        read: [
          ["Sharp from", `${near.toFixed(1)} m`],
          ["to", far === Infinity ? "infinity" : `${far.toFixed(1)} m`],
          ["Width of the hole", `${(50 / n).toFixed(1)} mm`],
        ],
      };
    },
  },
  microscopes: {
    knobs: [
      {
        id: "na",
        name: "Numerical aperture",
        from: 0.1,
        to: 1.4,
        step: 0.05,
        start: 0.5,
      },
      {
        id: "wave",
        name: "Wavelength",
        unit: "nm",
        from: 400,
        to: 700,
        step: 10,
        start: 550,
      },
    ],
    goals: [
      {
        ask: "Two points lie 300 nm apart. Show them as two.",
        hint: "$d_{min} = 0.61\\lambda/NA$ has to fall to 300 nm. Which knob does more?",
        done: ({ na, wave }) => smallest(na, wave) <= 300,
      },
      {
        ask: "Now do it with red light, of at least 650 nm.",
        hint: "Long waves need the widest cone of light. That takes oil.",
        done: ({ na, wave }) => wave >= 650 && smallest(na, wave) <= 300,
      },
      {
        ask: "Your lens is a dry one, with an aperture of 0.95 at most. Do it again.",
        hint: "In air only a shorter wave helps.",
        done: ({ na, wave }) => na <= 0.951 && smallest(na, wave) <= 300,
      },
    ],
    show: ({ na, wave }) => {
      const limit = smallest(na, wave);
      const seen = limit <= 300;
      const bright = (nm: number) => airy((3.8317 * nm) / limit);
      return {
        label: `The light of two points that are 300 nanometres apart. The microscope resolves ${limit.toFixed(0)} nanometres, so they look like ${seen ? "two" : "one"}.`,
        draw: [
          graph({
            at: [60, 60, 560, 270],
            x: [-600, 600],
            y: [0, 2.1],
            xMarks: [
              [-300, "−300"],
              [300, "300"],
            ],
            curves: [
              {
                f: (x) => bright(x - 150),
                dashed: true,
                tone: "soft",
              },
              {
                f: (x) => bright(x + 150),
                dashed: true,
                tone: "soft",
              },
              {
                f: (x) => bright(x - 150) + bright(x + 150),
                tone: "action",
              },
            ],
          }),
          [-150, 150].map((x) => dot(340 + (x * 560) / 1200, 330)),
          text(640, 392, "nm", { at: "end", small: true }),
          text(360, 36, "light", { at: "start" }),
        ],
        read: [
          ["Smallest distance", `${limit.toFixed(0)} nm`],
          ["You see", seen ? "two points" : "one point"],
        ],
      };
    },
  },
  "camera-fiber": {
    knobs: [
      {
        id: "angle",
        name: "Angle of the light",
        unit: "°",
        from: 5,
        to: 80,
        step: 1,
        start: 60,
      },
      {
        id: "n",
        name: "Cladding n₂",
        from: 1.3,
        to: 1.49,
        step: 0.01,
        start: 1.45,
      },
    ],
    goals: [
      {
        ask: "Keep light inside that comes in at 30° or more.",
        hint: "The core has $n_1 = 1.5$. The bigger the difference to the cladding, the wider the cone that it accepts.",
        done: ({ angle, n }) => angle >= 30 && inFibre(angle, n).stays,
      },
      {
        ask: "Now lose light that comes in at less than 15°.",
        hint: "Make both kinds of glass almost equal.",
        done: ({ angle, n }) => angle < 15 && !inFibre(angle, n).stays,
      },
      {
        ask: "Build a fibre with an acceptance angle of 20°.",
        hint: "$\\sin 20° = 0.34 = \\sqrt{1.5^2 - n_2^2}$.",
        done: ({ n }) => Math.abs(accepted(n) - 20) <= 0.5,
      },
    ],
    show: ({ angle, n }) => {
      const { points, stays } = inFibre(angle, n);
      return {
        label: `Light meets a fibre at ${angle} degrees from its axis. It ${stays ? "stays inside" : "leaves into the cladding"}.`,
        draw: [
          fibre,
          ray(points, { tone: "action" }),
          text(385, 346, stays ? "stays inside" : "leaks out", {
            tone: "action",
          }),
        ],
        read: [
          ["Acceptance angle", `${accepted(n).toFixed(1)}°`],
          ["Numerical aperture", Math.sin(radians(accepted(n))).toFixed(2)],
          ["Critical angle", `${degrees(Math.asin(n / 1.5)).toFixed(1)}°`],
        ],
      };
    },
  },
  "pn-junction-diode": {
    knobs: [
      {
        id: "v",
        name: "Voltage at the p side",
        unit: "V",
        from: -6,
        to: 0.75,
        step: 0.01,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Let about 10 mA flow.",
        hint: "Go forwards. Below 0.6 V you see almost nothing.",
        done: ({ v }) => Math.abs(diodeAmps(v) * 1000 - 10) <= 1.5,
      },
      {
        ask: "Now double the current, to about 20 mA. How much more voltage does it take?",
        hint: "A very small step. $e^{\\Delta V/26\\text{ mV}} = 2$.",
        done: ({ v }) => Math.abs(diodeAmps(v) * 1000 - 20) <= 2.5,
      },
      {
        ask: "Make the depletion region twice as wide as it is without a battery.",
        hint: "Go backwards. The width grows with the root of the barrier, so the barrier has to be four times as high.",
        done: ({ v }) => Math.abs(width(v) - 2) <= 0.05,
      },
    ],
    show: ({ v }) => {
      const amps = diodeAmps(v);
      const milli = amps * 1000;
      return {
        label: `A p-n junction at ${v.toFixed(2)} volts. Its depletion region is ${width(v).toFixed(2)} times as wide as without a battery.`,
        draw: [
          junction(28 + 30 * width(v), 40),
          text(180, 12, "p"),
          text(500, 12, "n"),
          Math.abs(v) < 0.005
            ? path("M70 145H34V330H646V145H610")
            : [
                path("M70 145H34V330M610 145H646V330"),
                battery(34, 330, 612, `${Math.abs(v).toFixed(2)} V`, {
                  back: v < 0,
                  other: true,
                }),
              ],
        ],
        read: [
          [
            "Current",
            milli >= 0.001
              ? `${milli.toPrecision(3)} mA`
              : milli > 0
                ? "below 1 µA"
                : milli < 0
                  ? "−0.02 pA"
                  : "0",
          ],
          ["Depletion region", `${width(v).toFixed(2)} times`],
          ["Bias", v > 0 ? "forward" : v < 0 ? "reverse" : "none"],
        ],
      };
    },
  },
  "rectifiers-led": {
    knobs: [
      {
        id: "gap",
        name: "Band gap",
        unit: "eV",
        from: 1.3,
        to: 3.1,
        step: 0.05,
        start: 1.5,
      },
      {
        id: "r",
        name: "Resistor R",
        unit: "Ω",
        from: 50,
        to: 1000,
        step: 10,
        start: 1000,
      },
    ],
    goals: [
      {
        ask: "Make it shine green.",
        hint: "Green light has about 530 nm. $E_g = 1240/530$.",
        done: ({ gap }) => colourOf(waveOf(gap)) === "green",
      },
      {
        ask: "Build a blue LED with 15 mA.",
        hint: "Blue has about 470 nm. Then $R = (5 - V_F)/15\\text{ mA}$.",
        done: ({ gap, r }) =>
          colourOf(waveOf(gap)) === "blue" &&
          Math.abs(ledAmps(gap, r) * 1000 - 15) <= 0.7,
      },
      {
        ask: "Change it to a red one, again with 15 mA. Does the same resistor do?",
        hint: "A red LED keeps less voltage, so more is left for $R$.",
        done: ({ gap, r }) =>
          colourOf(waveOf(gap)) === "red" &&
          Math.abs(ledAmps(gap, r) * 1000 - 15) <= 0.7,
      },
    ],
    show: ({ gap, r }) => {
      const nm = waveOf(gap);
      const place = (wave: number) => 60 + ((wave - 380) / 600) * 560;
      return {
        label: `Five volts, a resistor of ${r} ohms and an LED with a gap of ${gap.toFixed(2)} electron volts. It shines ${colourOf(nm)}.`,
        draw: [
          battery(120, 50, 190, "5 V", { down: true, other: true }),
          resistor(120, 50, 380, `${r} Ω`, { other: true }),
          led(500, 50, 190, { down: true, tone: "action" }),
          line(120, 240, 500, 240),
          text(470, 145, `${gap.toFixed(2)} V`, { at: "end" }),
          line(60, 330, 620, 330),
          [400, 500, 600, 700, 800, 900].map((wave) => [
            path(`M${place(wave)} 324v12`),
            text(place(wave), 360, String(wave), { small: true }),
          ]),
          path(`M${place(nm)} 326l-9 -18h18z`, { tone: "action", fill: true }),
          text(Math.min(Math.max(place(nm), 80), 600), 288, colourOf(nm), {
            tone: "action",
          }),
          text(620, 396, "nm", { at: "end", small: true }),
        ],
        read: [
          ["Wavelength", `${nm.toFixed(0)} nm`],
          ["Current", `${(ledAmps(gap, r) * 1000).toFixed(1)} mA`],
        ],
      };
    },
  },
  "ic-photovoltaics": {
    knobs: [
      {
        id: "r",
        name: "Load",
        unit: "Ω",
        from: 0.05,
        to: 1,
        step: 0.01,
        start: 0.3,
      },
      {
        id: "sun",
        name: "Sunlight",
        unit: "W/m²",
        from: 200,
        to: 1000,
        step: 50,
        start: 1000,
      },
    ],
    goals: [
      {
        ask: "In full sun, find the load that gets the most power.",
        hint: "The rectangle under the curve has to be as large as possible. Look at the bend.",
        done: ({ r, sun }) => sun === 1000 && share(r, 1) >= 0.985,
      },
      {
        ask: "A cloud comes, and only 500 W/m² are left. Find the best load again.",
        hint: "The current halves, but the voltage hardly changes. So the load has to be about twice as large.",
        done: ({ r, sun }) => sun === 500 && share(r, 0.5) >= 0.985,
      },
      {
        ask: "In full sun again, choose a load that wastes more than half of the best power.",
        hint: "Too small a load shorts the cell, and too large a load takes hardly any current.",
        done: ({ r, sun }) => sun === 1000 && share(r, 1) < 0.5,
      },
    ],
    show: ({ r, sun }) => {
      const part = sun / 1000;
      const { volts, amps, watts } = working(r, part);
      const frame: Graph = {
        at: [90, 40, 520, 290],
        x: [0, 0.68],
        y: [0, 3.4],
        xName: "V (V)",
        yName: "I (A)",
        xMarks: [
          [0.2, "0.2"],
          [0.4, "0.4"],
        ],
        yMarks: [
          [1, "1"],
          [2, "2"],
          [3, "3"],
        ],
      };
      const at = placeIn(frame);
      const corner: Point = at(volts, amps);
      const open = 0.6 + 0.03 * Math.log(part + Math.exp(-20));
      return {
        label: `The curve of a solar cell at ${sun} watts per square metre, and the line of a load of ${r.toFixed(2)} ohms. They meet at ${volts.toFixed(2)} volts and ${amps.toFixed(2)} amperes.`,
        draw: [
          graph({
            ...frame,
            curves: [
              { f: solar(part), to: open, tone: "action" },
              {
                f: (v) => v / r,
                to: Math.min(0.66, 3.3 * r),
                tone: "soft",
              },
            ],
          }),
          path(`M${at(0, 0)[0]} ${corner[1]}H${corner[0]}V${at(0, 0)[1]}`, {
            dashed: true,
          }),
          dot(...corner, { tone: "action" }),
        ] satisfies Draw,
        read: [
          ["Power", `${watts.toFixed(2)} W`],
          ["Of the best", `${(100 * share(r, part)).toFixed(0)}%`],
          ["Voltage", `${volts.toFixed(2)} V`],
        ],
      };
    },
  },
};
