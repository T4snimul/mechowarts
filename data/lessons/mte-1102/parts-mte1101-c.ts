import {
  arrow,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

export type Place = readonly [number, number];

/** A number without the noise of floating point, for texts. */
export const tidy = (value: number, digits = 2) =>
  Number(value.toFixed(digits));

/** Lines of code for a list on the stage, moved in as they are written. */
export const code = (...lines: string[]) =>
  lines.map((one) => {
    const words = one.trimStart();
    return "\u00a0".repeat((one.length - words.length) * 2) + `\`${words}\``;
  });

/** A whole piece of code below a sentence. */
export const listing = (words: string) =>
  "\n\n```cpp\n" + words.replace(/^\n|\n\s*$/g, "") + "\n```";

/** A wire over these places. */
export const wire = (places: Place[], look?: Look & { moves?: boolean }) =>
  path(
    places.map((place, i) => `${i ? "L" : "M"}${place.join(" ")}`).join(""),
    look,
  );

/** One pin on the edge of a board: its name, how far down, and its part. */
export type Pin = readonly [name: string, y: number, part?: string];

/**
 * A board or a chip seen from above, with the pins that are used on its left
 * and right edge. `name` stands in the middle.
 */
export const board = (
  x: number,
  y: number,
  w: number,
  h: number,
  name: string | string[],
  { left = [], right = [], ...look }: Look & { left?: Pin[]; right?: Pin[] },
): Draw => {
  const names = [name].flat();
  return [
    path(`M${x} ${y}h${w}v${h}h${-w}z`, look),
    names.map((one, i) =>
      text(x + w / 2, y + 26 + i * 32, one, { ...look, small: true }),
    ),
    left.map(([pin, py, part]) => [
      path(`M${x - 5} ${py - 5}h10v10h-10z`, { ...look, part, fill: true }),
      text(x + 14, py, pin, { ...look, part, at: "start", small: true }),
    ]),
    right.map(([pin, py, part]) => [
      path(`M${x + w - 5} ${py - 5}h10v10h-10z`, { ...look, part, fill: true }),
      text(x + w - 14, py, pin, { ...look, part, at: "end", small: true }),
    ]),
  ];
};

/** A resistor that lies in a wire, 60 long, as a box like in Proteus. */
export const lying = (x: number, y: number, look?: Look) =>
  path(`M${x} ${y - 9}h60v18h-60z`, look);

/** An LED in a wire that runs to the right: 34 long, with its light above. */
export const led = (x: number, y: number, on: boolean, look?: Look): Draw => [
  path(`M${x} ${y - 18}v36l34 -18z`, {
    ...look,
    fill: on,
    ...(on ? { tone: "action" as const } : {}),
  }),
  path(`M${x + 34} ${y - 18}v36`, look),
];

/** The ground sign, with its wire coming from above. */
export const earth = (x: number, y: number, look?: Look) =>
  path(`M${x} ${y}v12m-18 0h36m-29 8h22m-15 8h8`, look);

/** Which segments of a display light up for the digits 0 to 9. */
export const DIGITS = [
  "abcdef",
  "bc",
  "abdeg",
  "abcdg",
  "bcfg",
  "acdfg",
  "acdefg",
  "abc",
  "abcdefg",
  "abcdfg",
] as const;

/** The seven segments, `w` wide and twice as high, with (x, y) top left. */
export const display = (
  x: number,
  y: number,
  w: number,
  lit: string,
  names?: boolean,
  look?: Look,
): Draw => {
  const t = w * 0.09;
  /** A lying segment around y, and a standing one around x. */
  const flat = (cy: number) => {
    const [a, b] = [x + t, x + w - t];
    return `M${a} ${cy}l${t} ${-t}H${b - t}l${t} ${t}l${-t} ${t}H${a + t}z`;
  };
  const tall = (cx: number, top: number) => {
    const [a, b] = [top + t, top + w - t];
    return `M${cx} ${a}l${t} ${t}V${b - t}l${-t} ${t}l${-t} ${-t}V${a + t}z`;
  };
  const shapes: Record<string, string> = {
    a: flat(y),
    b: tall(x + w, y),
    c: tall(x + w, y + w),
    d: flat(y + 2 * w),
    e: tall(x, y + w),
    f: tall(x, y),
    g: flat(y + w),
  };
  const at: Record<string, [number, number]> = {
    a: [x + w / 2, y - 34],
    b: [x + w + 34, y + w / 2],
    c: [x + w + 34, y + w * 1.5],
    d: [x + w / 2, y + 2 * w + 36],
    e: [x - 34, y + w * 1.5],
    f: [x - 34, y + w / 2],
    g: [x + w / 2, y + w - 36],
  };
  return Object.keys(shapes).map((name) => {
    const on = lit.includes(name);
    return [
      path(shapes[name], {
        ...look,
        part: `${look?.part ?? ""} seg ${name}`.trim(),
        fill: on,
        tone: on ? "action" : "soft",
      }),
      names ? text(...at[name], name, { part: `seg ${name}` }) : [],
    ];
  });
};

/** A push button in a wire that runs down, 60 high. */
export const button = (x: number, y: number, look?: Look): Draw => [
  dot(x, y, look),
  dot(x, y + 60, look),
  path(`M${x + 16} ${y - 2}V${y + 62}M${x + 16} ${y + 30}h16m0 -12v24`, look),
];

/** A motor in a circle. */
export const motor = (x: number, y: number, look?: Look, r = 44) =>
  circle(x, y, r, "M", look);

/** A square wave that is high for `duty` of every period. */
export const pulses = (
  x: number,
  y: number,
  w: number,
  h: number,
  periods: number,
  duty: number,
  look?: Look,
) => {
  const each = w / periods;
  let d = `M${x} ${y}`;
  for (let i = 0; i < periods; i++) {
    const from = x + i * each;
    if (duty <= 0) d += `H${from + each}`;
    else if (duty >= 1) d += `V${y - h}H${from + each}`;
    else d += `V${y - h}H${from + each * duty}V${y}H${from + each}`;
  }
  return path(d, look);
};

/** Two arrow heads on a line, for a size. */
export const size = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  look?: Look,
): Draw => [
  line(x1, y1, x2, y2, look),
  arrow(x1, y1, x2, y2, look),
  arrow(x2, y2, x1, y1, look),
];

/** An arrow around (x, y), clockwise over the top for `way` 1. */
export const spin = (
  x: number,
  y: number,
  r: number,
  way: 1 | -1,
  look?: Look,
): Draw => {
  const at = (angle: number): Place => [
    x + r * Math.cos(angle),
    y + r * Math.sin(angle),
  ];
  const end = -Math.PI / 2 + way * 1.1;
  const [ex, ey] = at(end);
  const [sx, sy] = at(-Math.PI / 2 - way * 1.1);
  const along = end + (way * Math.PI) / 2;
  const wing = (turn: number) =>
    `${ex - 15 * Math.cos(along + turn)} ${ey - 15 * Math.sin(along + turn)}`;
  return path(
    `M${sx} ${sy}A${r} ${r} 0 0 ${way > 0 ? 1 : 0} ${ex} ${ey}M${wing(0.45)}L${ex} ${ey}L${wing(-0.45)}`,
    look,
  );
};

/** A potentiometer that stands, with its slider on the right at (x, y). */
export const pot = (x: number, y: number, look?: Look): Draw => [
  text(x, y - 82, "5 V", { ...look, small: true }),
  line(x, y - 64, x, y - 30, look),
  path(`M${x - 12} ${y - 30}h24v60h-24z`, look),
  line(x, y + 30, x, y + 44, look),
  earth(x, y + 44, look),
];

/** The Uno, the L298, the motor and its battery, wired as in our lab. */
export const bench = (buttons: boolean): Draw => [
  board(170, 60, 130, 330, "UNO", {
    left: [
      ["A0", 130, "pot"],
      ...(buttons
        ? ([
            ["A1", 232, "buttons"],
            ["A2", 320, "buttons"],
          ] as const)
        : []),
    ],
    right: [
      ["9", 130, "ena"],
      ["7", 190, "in"],
      ["8", 250, "in"],
      ["GND", 340, "gnd"],
    ],
    part: "uno",
  }),
  pot(50, 130, { part: "pot" }),
  arrow(164, 130, 67, 130, { part: "pot" }),
  buttons
    ? [
        [232, 320].map((y, i) => [
          line(164, y, 124, y, { part: "buttons" }),
          dot(124, y, { part: "buttons" }),
          dot(64, y, { part: "buttons" }),
          path(`M58 ${y - 14}H130M94 ${y - 14}v-12`, { part: "buttons" }),
          line(64, y, 24, y, { part: "buttons" }),
          text(94, y + 28, i ? "back" : "go", { part: "buttons", small: true }),
        ]),
        line(24, 232, 24, 366, { part: "buttons" }),
        earth(24, 366, { part: "buttons" }),
      ]
    : [],
  board(400, 60, 150, 330, "L298", {
    left: [
      ["ENA", 130, "ena"],
      ["IN1", 190, "in"],
      ["IN2", 250, "in"],
      ["GND", 340, "gnd"],
    ],
    right: [
      ["OUT1", 170, "motor"],
      ["OUT2", 270, "motor"],
    ],
    part: "driver",
  }),
  line(306, 130, 394, 130, { part: "ena", tone: "action" }),
  line(306, 190, 394, 190, { part: "in" }),
  line(306, 250, 394, 250, { part: "in" }),
  line(306, 340, 394, 340, { part: "gnd" }),
  wire(
    [
      [556, 170],
      [620, 170],
      [620, 184],
    ],
    { part: "motor" },
  ),
  wire(
    [
      [556, 270],
      [620, 270],
      [620, 256],
    ],
    { part: "motor" },
  ),
  motor(620, 220, { part: "motor" }, 36),
  arrow(520, 22, 520, 56, { part: "battery" }),
  text(506, 26, "battery 12 V", { part: "battery", at: "end" }),
];

/**
 * An H-bridge. S1 and S3 are the upper switches, S2 and S4 the lower ones,
 * with S1 and S2 on the left. `way` is where the current goes in the motor.
 */
export const bridge = (
  closed: readonly [boolean, boolean, boolean, boolean],
  way: 1 | 0 | -1,
): Draw => {
  const places = [
    [200, 80],
    [200, 270],
    [480, 80],
    [480, 270],
  ] as const;
  return [
    text(340, 22, "+12 V", { part: "supply" }),
    line(200, 40, 480, 40, { part: "supply" }),
    line(200, 380, 480, 380, { part: "supply" }),
    earth(340, 380, { part: "supply" }),
    places.map(([x, y], i) => {
      const on = closed[i];
      const look = {
        part: `s${i + 1}`,
        tone: on ? ("action" as const) : ("ink" as const),
      };
      const left = x < 340;
      return [
        line(x, i % 2 ? y - 65 : y - 40, x, y, { part: "wires" }),
        dot(x, y, look),
        dot(x, y + 60, look),
        on
          ? line(x, y, x, y + 60, look)
          : line(x, y + 60, x + (left ? -34 : 34), y + 8, look),
        line(x, y + 60, x, i % 2 ? 380 : 205, { part: "wires" }),
        text(x + (left ? -56 : 56), y + 34, `S${i + 1}`, {
          ...look,
          at: left ? "end" : "start",
        }),
      ];
    }),
    line(200, 205, 296, 205, { part: "wires" }),
    line(384, 205, 480, 205, { part: "wires" }),
    motor(340, 205, { part: "motor" }),
    way
      ? [
          wire(
            [
              [340 - way * 140, 42],
              [340 - way * 140, 205],
              [340 - way * 48, 205],
            ],
            { part: "flow", tone: "action", moves: true },
          ),
          wire(
            [
              [340 + way * 48, 205],
              [340 + way * 140, 205],
              [340 + way * 140, 378],
            ],
            { part: "flow", tone: "action", moves: true },
          ),
          spin(340, 205, 66, way, { part: "flow", tone: "action" }),
        ]
      : [],
  ];
};

/** How high a floor lies on the sheet, for the floors 1 to 4. */
export const floorY = (floor: number) => 370 - (floor - 1) * 85;

/** The shaft of a lift with four floors, its car, rope and counterweight. */
export const shaft = (floor: number, doorOpen: boolean): Draw => {
  const y = floorY(floor);
  const weight = floorY(5 - floor);
  return [
    path("M190 46V390H410V46", { part: "shaft" }),
    [1, 2, 3, 4].map((f) => [
      line(110, floorY(f), 190, floorY(f), { part: "floors" }),
      text(140, floorY(f) - 24, String(f), { part: "floors" }),
      path(`M190 ${floorY(f) - 40}h14v18h-14z`, {
        part: "switches",
        tone: "action",
        fill: f === floor,
      }),
    ]),
    path(`M215 ${y - 62}h100v62h-100z`, { part: "car", tone: "action" }),
    doorOpen
      ? path(`M235 ${y - 58}v54M295 ${y - 58}v54`, {
          part: "car door",
          tone: "action",
        })
      : line(265, y - 58, 265, y - 4, { part: "car door", tone: "action" }),
    path(`M350 ${weight - 56}h36v56h-36z`, { part: "weight", fill: true }),
    circle(287, 26, 22, [], { part: "rope" }),
    wire(
      [
        [265, 26],
        [265, y - 62],
      ],
      { part: "rope" },
    ),
    wire(
      [
        [309, 26],
        [368, 52],
        [368, weight - 56],
      ],
      { part: "rope" },
    ),
  ];
};

/** The floors in the order in which a lift stops when it finishes one way first. */
export const oneWay = (from: number, up: boolean, calls: number[]) => {
  const all = [...new Set(calls)].filter((f) => f !== from);
  const above = all.filter((f) => f > from).toSorted((a, b) => a - b);
  const below = all.filter((f) => f < from).toSorted((a, b) => b - a);
  return up ? [...above, ...below] : [...below, ...above];
};

/** How many floors a lift travels to make these stops. */
export const travelled = (from: number, stops: number[]) =>
  stops.reduce(
    ([sum, last], stop) => [sum + Math.abs(stop - last), stop],
    [0, from],
  )[0];

/** The way of a lift: floors up the sheet, travelled floors to the right. */
export const journey = (
  x: number,
  unit: number,
  from: number,
  stops: number[],
  look?: Look,
): Draw => {
  const y = (floor: number) => 330 - (floor - 1) * 80;
  let gone = 0;
  let last = from;
  const places: Place[] = [[x, y(from)]];
  for (const stop of stops) {
    gone += Math.abs(stop - last);
    last = stop;
    places.push([x + gone * unit, y(stop)]);
  }
  return [
    wire(places, { ...look, moves: true }),
    places.slice(1).map(([a, b]) => dot(a, b, look)),
    circle(x, y(from), 9, [], look),
  ];
};
