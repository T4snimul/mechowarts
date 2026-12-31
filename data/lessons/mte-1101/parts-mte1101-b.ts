import {
  arrow,
  box,
  capacitor,
  dot,
  ground,
  line,
  opAmp,
  path,
  resistor,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";

/** A number as it is written in an answer: at most `digits` that count. */
export const tidy = (value: number, digits = 4) =>
  Number(value.toPrecision(digits));

/** A coil spring that hangs or stands, from `y` down over `length`. */
export const springDown = (
  x: number,
  y: number,
  length: number,
  look?: Look,
) => {
  const turns = 5;
  const lead = Math.min(14, length * 0.15);
  const step = (length - 2 * lead) / (turns * 2);
  const zigzag = Array.from(
    { length: turns * 2 },
    (_, i) => `L${x + (i % 2 ? 15 : -15)} ${y + lead + step * (i + 0.5)}`,
  ).join("");
  return path(
    `M${x} ${y}v${lead}${zigzag}L${x} ${y + length - lead}V${y + length}`,
    look,
  );
};

/** A dashpot that stands: the piston hangs from the top, in an open cup. */
export const damperDown = (
  x: number,
  y: number,
  length: number,
  look?: Look,
) => {
  const middle = y + length / 2;
  return path(
    `M${x} ${y}V${middle - 4}M${x - 16} ${middle - 4}H${x + 16}M${x - 22} ${middle - 22}V${middle + 18}H${x + 22}V${middle - 22}M${x} ${middle + 18}V${y + length}`,
    look,
  );
};

/** Solid ground below a line. */
export const floor = (x1: number, x2: number, y: number, look?: Look) =>
  path(
    `M${x1} ${y}H${x2}${Array.from(
      { length: Math.floor((x2 - x1) / 26) },
      (_, i) => `M${x1 + 22 + i * 26} ${y}l-16 16`,
    ).join("")}`,
    look,
  );

/** The surface of a liquid, with the short lines below it. */
export const water = (x1: number, x2: number, y: number, look?: Look): Draw => {
  const m = (x1 + x2) / 2;
  return path(
    `M${x1} ${y}H${x2}M${m - 34} ${y + 14}h68M${m - 20} ${y + 26}h40M${m - 8} ${y + 38}h16`,
    look,
  );
};

/** A winding that is cut through: a box with a cross. */
export const winding = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
) =>
  path(
    `M${x} ${y}h${w}v${h}h${-w}zM${x} ${y}l${w} ${h}M${x + w} ${y}l${-w} ${h}`,
    look,
  );

/** Hatching for a solid body that is cut through, in a box. */
export const cut = (
  x: number,
  y: number,
  w: number,
  h: number,
  look?: Look,
) => {
  const lines: string[] = [];
  for (let s = 18; s < w + h; s += 18) {
    const from = [Math.min(s, w), Math.max(0, s - w)];
    const to = [Math.max(0, s - h), Math.min(s, h)];
    lines.push(`M${x + from[0]} ${y + from[1]}L${x + to[0]} ${y + to[1]}`);
  }
  return path(`M${x} ${y}h${w}v${h}h${-w}z${lines.join("")}`, look);
};

/** An arc with a head, for something that turns. Degrees, 0 is right, 90 up. */
export const turning = (
  x: number,
  y: number,
  r: number,
  from: number,
  to: number,
  look?: Look,
) => {
  const at = (angle: number, radius = r) => {
    const a = (angle * Math.PI) / 180;
    return [x + radius * Math.cos(a), y - radius * Math.sin(a)];
  };
  const way = Math.sign(to - from);
  const [x1, y1] = at(from);
  const [x2, y2] = at(to);
  // The head looks back along the arc by about 15 units.
  const back = to - way * (15 / r) * (180 / Math.PI);
  const wing = (radius: number) =>
    at(back, radius)
      .map((one) => one.toFixed(1))
      .join(" ");
  return path(
    `M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${way > 0 ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}M${wing(r + 7)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${wing(r - 7)}`,
    look,
  );
};

/** A gear wheel seen from the front. `r` is its pitch circle. */
export const gear = (
  x: number,
  y: number,
  r: number,
  teeth: number,
  turn = 0,
  look?: Look,
): Draw => {
  const at = (part: number, radius: number) => {
    const a = ((part / teeth) * 360 + turn) * (Math.PI / 180);
    return `${(x + radius * Math.cos(a)).toFixed(1)} ${(y - radius * Math.sin(a)).toFixed(1)}`;
  };
  const points = Array.from({ length: teeth }, (_, i) => [
    at(i - 0.3, r - 8),
    at(i - 0.16, r + 7),
    at(i + 0.16, r + 7),
    at(i + 0.3, r - 8),
  ]).flat();
  return [path(`M${points.join("L")}Z`, look), dot(x, y, look)];
};

type OpAmpKind = "plus" | "difference" | "pd" | "pi";
/**
 * Op-amp circuits. R_1 leads to the minus input and R_2 is the feedback.
 * Parts: in, r1, r2, cap, amp, out, and for the difference also plus.
 */
export const opAmpCircuit = (kind: OpAmpKind): Draw => {
  const top = kind === "pd" ? 60 : 100;
  return [
    opAmp(470, 250, { part: "amp" }),
    dot(310, 210, { part: "amp" }),
    line(470, 250, 596, 250, { part: "out amp" }),
    dot(530, 250, { part: "out amp" }),
    text(632, 250, "V_o", { part: "out", tone: "action" }),
    line(300, 210, 340, 210, { part: "amp" }),
    path(`M310 210V${top}M530 250V${top}`, { part: "r2" }),
    kind === "pi"
      ? [
          resistor(310, top, 120, "R_2", { part: "r2" }),
          capacitor(430, top, 100, "", { part: "cap", tone: "action" }),
          text(480, top - 44, "C_2", { part: "cap", tone: "action" }),
        ]
      : resistor(310, top, 220, "R_2", { part: "r2" }),
    kind === "plus"
      ? [
          resistor(110, 210, 190, "R_1", { part: "r1" }),
          ground(110, 210, { part: "r1" }),
          line(80, 290, 340, 290, { part: "in" }),
          text(44, 290, "V_{in}", { part: "in", tone: "action" }),
        ]
      : [
          resistor(80, 210, 220, "R_1", {
            part: "r1",
            other: kind === "pd",
          }),
          text(44, 210, kind === "difference" ? "V_a" : "V_{in}", {
            part: "in",
            tone: "action",
          }),
        ],
    kind === "pd"
      ? [
          path("M95 210V130H100M285 210V130H280", {
            part: "cap",
            tone: "action",
          }),
          capacitor(100, 130, 180, "", { part: "cap", tone: "action" }),
          text(190, 86, "C_1", { part: "cap", tone: "action" }),
          dot(95, 210, { part: "cap" }),
          dot(285, 210, { part: "cap" }),
        ]
      : [],
    kind === "pd" || kind === "pi"
      ? [
          path("M340 290H316V312", { part: "amp" }),
          ground(316, 312, { part: "amp" }),
        ]
      : [],
    kind === "difference"
      ? [
          resistor(80, 290, 220, "R_1", { part: "plus r1", other: true }),
          line(300, 290, 340, 290, { part: "plus" }),
          dot(310, 290, { part: "plus" }),
          text(44, 290, "V_b", { part: "in", tone: "action" }),
          resistor(310, 290, 100, "R_2", {
            down: true,
            other: true,
            part: "plus",
          }),
          ground(310, 390, { part: "plus" }),
        ]
      : [],
  ];
};

/** The name of a part with an arrow to it. */
export const points = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  words: string,
  look: Look & { at?: "start" | "middle" | "end"; small?: boolean } = {},
): Draw => {
  const { at = "middle", small, ...rest } = look;
  const side = at === "start" ? 8 : at === "end" ? -8 : 0;
  return [
    text(x1 + side, y1, words, { ...rest, at, small }),
    at === "middle"
      ? line(x1, y1 + (y2 > y1 ? 20 : -20), x2, y2, rest)
      : line(x1, y1, x2, y2, rest),
  ];
};

/** The coils of an LVDT that is cut through along its tube. */
const lvdtBody: Draw = [
  path("M60 72H600V188M600 212V328H60V72", { part: "case" }),
  [90, 250].map((y) => [
    winding(90, y, 130, 60, { part: "one" }),
    winding(260, y, 140, 60, { part: "primary" }),
    winding(440, y, 130, 60, { part: "two" }),
  ]),
  text(155, 40, "S_1", { part: "one" }),
  text(330, 40, "primary, AC", { part: "primary" }),
  text(505, 40, "S_2", { part: "two" }),
  path("M80 164H580M80 236H580", { part: "case" }),
];

/**
 * The whole LVDT. The core can be at the left, in the middle or at the right,
 * by parts that only show when they are named.
 */
export const lvdtCut: Draw = [
  lvdtBody,
  (
    [
      ["null", 190],
      ["left", 130],
      ["right", 250],
    ] as const
  ).map(([part, x]) => [
    cut(x, 178, 280, 44, { part, only: true, tone: "action" }),
    line(x + 280, 200, 640, 200, { part, only: true, tone: "action" }),
  ]),
  [
    ["null", 40, 40],
    ["left", 66, 14],
    ["right", 14, 66],
  ].map(([part, one, two]) => [
    path(`M140 ${412 - Number(one)}h30v${one}h-30z`, {
      part: String(part),
      only: true,
      fill: true,
      tone: "action",
    }),
    path(`M490 ${412 - Number(two)}h30v${two}h-30z`, {
      part: String(part),
      only: true,
      fill: true,
      tone: "action",
    }),
    text(100, 385, "V_1", { part: String(part), only: true }),
    text(560, 385, "V_2", { part: String(part), only: true }),
  ]),
];

/** A size between two heights, with its name beside it. */
export const tall = (
  x: number,
  y1: number,
  y2: number,
  name: string,
  look: Look & { other?: boolean } = {},
): Draw => {
  const { other, ...rest } = look;
  const m = (y1 + y2) / 2;
  return [
    arrow(x, m, x, y1 + 2, rest),
    arrow(x, m, x, y2 - 2, rest),
    text(x + (other ? -16 : 16), m, name, {
      ...rest,
      at: other ? "end" : "start",
    }),
  ];
};

/** An ultrasonic sensor at y = 80 over a tank whose bottom is at y = 400. */
export const echoTank = (level: number): Draw => [
  path("M180 110V400H480V110", { part: "tank" }),
  level < 360
    ? water(180, 480, level, { part: "tank" })
    : line(180, level, 480, level, { part: "tank" }),
  path("M290 40h80v40h-80z", { part: "sensor pulse" }),
  text(330, 16, "sensor", { part: "sensor pulse" }),
  path(`M312 88V${level - 18}`, { part: "pulse", moves: true }),
  arrow(312, level - 20, 312, level - 4, { part: "pulse", tone: "action" }),
  path(`M348 ${level - 6}V104`, { part: "pulse", moves: true }),
  arrow(348, 104, 348, 88, { part: "pulse", tone: "action" }),
  line(120, 80, 290, 80, { part: "d height", dashed: true, tone: "soft" }),
  line(120, level, 180, level, { part: "d h", dashed: true, tone: "soft" }),
  line(120, 400, 180, 400, { part: "h", dashed: true, tone: "soft" }),
  level > 110
    ? tall(130, 80, level, "d", { part: "d", other: true, tone: "action" })
    : [],
  level < 370 ? tall(130, level, 400, "h", { part: "h", other: true }) : [],
  line(370, 80, 560, 80, { part: "height", dashed: true, tone: "soft" }),
  line(480, 400, 560, 400, { part: "height", dashed: true, tone: "soft" }),
  tall(550, 80, 400, "H", { part: "height" }),
];

/** An arrow that starts at a short line: the way a displacement is counted. */
export const counted = (
  x: number,
  y1: number,
  y2: number,
  name: string,
  look?: Look,
): Draw => [
  line(x - 12, y1, x + 12, y1, look),
  arrow(x, y1, x, y2, look),
  text(x + 16, y2 + 14, name, { ...look, at: "start" }),
];

/** A mass on a spring and a damper on the floor, pushed up by F. */
export const massOnFloor: Draw = [
  floor(150, 490, 376, { part: "spring damper" }),
  springDown(240, 226, 150, { part: "spring" }),
  text(206, 300, "k", { part: "spring", at: "end" }),
  damperDown(400, 226, 150, { part: "damper" }),
  text(436, 300, "c", { part: "damper", at: "start" }),
  path("M190 136H450V226H190Z", { part: "mass" }),
  text(320, 181, "m", { part: "mass" }),
  arrow(320, 136, 320, 46, { part: "force", tone: "action" }),
  text(338, 54, "F", { part: "force", tone: "action", at: "start" }),
  counted(540, 181, 90, "x", { part: "x" }),
];

/** A tank with an inflow from above, and a valve at its bottom. */
export const drainedTank = (level: number): Draw => [
  path("M30 60H190V96", { part: "in" }),
  path(`M190 100V${level - 14}`, { part: "in", moves: true }),
  arrow(110, 60, 126, 60, { part: "in", tone: "action" }),
  text(110, 26, "q_1", { part: "in", tone: "action" }),
  path("M130 110V360H420M420 330V110", { part: "area level" }),
  path(`M130 ${level}H420`, { part: "level", tone: "action" }),
  level < 330
    ? path(`M330 ${level + 14}h60M344 ${level + 26}h32`, {
        part: "level",
        tone: "action",
      })
    : [],
  level < 330 ? tall(96, level, 360, "h", { part: "level", other: true }) : [],
  text(275, 388, "A", { part: "area" }),
  path(
    "M420 330H480M420 360H480M480 322L540 368V322L480 368ZM540 330H650M540 360H610",
    {
      part: "out",
    },
  ),
  text(510, 292, "R", { part: "out" }),
  path("M560 345H626V400", { part: "out", moves: true }),
  text(662, 384, "q_2", { part: "out", tone: "action" }),
];

/** What leaves a tank through a hole, in litres per second, at a level in m. */
export const outflow = (level: number) => 20 * Math.sqrt(Math.max(0, level));

/** Two gears that mesh. A radius is five units for each tooth. */
export const gearPair = (n1: number, n2: number, scale = 5): Draw => {
  const [r1, r2] = [n1 * scale, n2 * scale];
  const [x1, x2] = [340 - r2, 340 + r1];
  // A tooth of the first gear points to the right, so the other has a gap.
  const gap = n2 % 2 ? 0 : 180 / n2;
  return [
    gear(x1, 190, r1, n1, 0, { part: "one" }),
    gear(x2, 190, r2, n2, gap, { part: "two" }),
  ];
};

/** A rack with its teeth at `y`. A gap is at `x`, where a pinion can mesh. */
export const rack = (
  x: number,
  y: number,
  from: number,
  to: number,
  pitch: number,
  look?: Look,
): Draw => {
  const teeth: string[] = [];
  const first = Math.ceil((from - x) / pitch - 0.2);
  for (let n = first; x + (n + 0.8) * pitch < to; n++) {
    const at = (part: number) => (x + (n + part) * pitch).toFixed(1);
    teeth.push(
      `L${at(0.2)} ${y + 8}L${at(0.34)} ${y - 7}L${at(0.66)} ${y - 7}L${at(0.8)} ${y + 8}`,
    );
  }
  return path(
    `M${from} ${y + 8}${teeth.join("")}L${to} ${y + 8}V${y + 46}H${from}Z`,
    look,
  );
};

/**
 * A valve with a spool over a cylinder. The spool is `x` to the right (up to
 * 24), so oil goes to the left of the piston, whose left face is at `y`.
 */
export const hydraulic = (x = 24, y = 310): Draw => {
  const [one, two] = [230 + x, 450 + x];
  return [
    path(
      "M120 96H150M170 96H330M350 96H510M530 96H560M560 170H460M440 170H240M220 170H120M120 96V124M120 142V170M560 96V124M560 142V170",
      { part: "valve" },
    ),
    path("M150 96V52M170 96V52M510 96V52M530 96V52", { part: "supply" }),
    text(160, 24, "p_s", { part: "supply" }),
    text(520, 24, "p_s", { part: "supply" }),
    path("M330 96V52M350 96V52", { part: "tank" }),
    text(340, 24, "tank", { part: "tank" }),
    cut(one - 18, 98, 36, 70, { part: "spool", tone: "action" }),
    cut(two - 18, 98, 36, 70, { part: "spool", tone: "action" }),
    path(
      `M${one + 18} 133H${two - 18}M${two + 18} 133H600M${one - 18} 133H90`,
      { part: "spool", tone: "action" },
    ),
    arrow(600, 133, 632, 133, { part: "spool", tone: "action" }),
    text(652, 133, "x", { part: "spool", tone: "action" }),
    path(
      "M220 170V280H190V370H500V336M500 314V280H460V170M240 170V280H440V170",
      { part: "cylinder" },
    ),
    cut(y, 282, 26, 86, { part: "piston" }),
    path(`M${y + 26} 318H${y + 250}V332H${y + 26}`, { part: "piston" }),
    box(y + 250, 296, 56, 58, "m", { part: "piston" }),
    y - 190 > 50 ? text((190 + y) / 2, 326, "p_1", { part: "piston" }) : [],
    y < 350 ? text(y + 82, 301, "p_2", { part: "piston" }) : [],
    text(y + 13, 394, "A", { part: "piston" }),
    arrow(y + 200, 392, y + 290, 392, { part: "piston", tone: "action" }),
    text(y + 312, 392, "y", { part: "piston", tone: "action" }),
    path("M160 60V133H230V300", { part: "oil", only: true, moves: true }),
    path("M450 300V133H340V60", { part: "oil", only: true, moves: true }),
    text(206, 226, "q", { part: "oil", only: true, tone: "action", at: "end" }),
    text(476, 226, "q", {
      part: "oil",
      only: true,
      tone: "action",
      at: "start",
    }),
  ];
};

/** The same LVDT for a play: its core `side` to the left, and two bars. */
export const lvdtAt = (side: number, one: number, two: number): Draw => [
  lvdtBody,
  cut(190 - side, 178, 280, 44, { tone: "action" }),
  line(470 - side, 200, 640, 200, { tone: "action" }),
  path(`M140 412h30v${-one}h-30zM490 412h30v${-two}h-30z`, {
    fill: true,
    tone: "action",
  }),
  text(100, 385, "V_1"),
  text(560, 385, "V_2"),
];
