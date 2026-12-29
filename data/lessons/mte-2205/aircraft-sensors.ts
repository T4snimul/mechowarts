import {
  arrow,
  circle,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { flow, trace } from "./parts";

/** A pitot tube, cut open. Both pressures end at a thin plate. */
const pitot: Draw = [
  path("M20 60H310M380 60H650", { part: "air", moves: true }),
  flow(20, 140, 146, 140, { part: "air", tone: "action" }),
  text(62, 100, "air", { part: "air", tone: "action" }),
  path("M150 128Q176 92 240 92H330M352 92H470V128M150 152Q176 188 240 188H330"),
  path("M352 188H392V290M470 152V188H416V290", { part: "static" }),
  path("M150 128H540V290M150 152H516V290", { part: "total" }),
  text(341, 24, "static port", { part: "static" }),
  arrow(341, 44, 341, 86, { part: "static" }),
  arrow(341, 236, 341, 194, { part: "static" }),
  text(376, 262, "static", { part: "static", at: "end" }),
  text(556, 220, "total", { part: "total", at: "start" }),
  path("M392 290H340V390H590V290H540M416 290H516", { part: "plate" }),
  line(466, 290, 466, 390, { part: "plate", tone: "soft", dashed: true }),
  path("M466 290Q428 340 466 390", { part: "plate", tone: "action" }),
  text(388, 342, "p_s", { part: "static" }),
  text(535, 342, "p_t", { part: "total" }),
  text(324, 342, "thin plate", { part: "plate", tone: "action", at: "end" }),
];

/** Pressure of the standard atmosphere in kPa, for a height in kilometres. */
const pressure = (km: number) => 101.3 * (1 - 0.0225577 * km) ** 5.2559;
const sky = {
  at: [100, 50, 520, 290] as [number, number, number, number],
  x: [0, 11] as [number, number],
  y: [0, 110] as [number, number],
};
const [halfX, halfY] = placeIn(sky)(5, pressure(5));

/** Points beside and in front of a middle, turned clockwise by an angle. */
const turned = (cx: number, cy: number, degrees: number) => {
  const a = (degrees * Math.PI) / 180;
  return (right: number, front: number): [number, number] => [
    cx + right * Math.cos(a) + front * Math.sin(a),
    cy + right * Math.sin(a) - front * Math.cos(a),
  ];
};
const outline = (points: [number, number][], look?: Look) =>
  path(
    `M${points.map((at) => at.map((one) => one.toFixed(1)).join(" ")).join("L")}Z`,
    look,
  );

const plane = (() => {
  const at = turned(330, 250, 50);
  const half: [number, number][] = [
    [0, 130],
    [10, 108],
    [13, 24],
    [128, 10],
    [128, -10],
    [13, -22],
    [9, -84],
    [46, -108],
    [46, -122],
    [0, -114],
  ];
  return outline(
    [
      ...half,
      ...half
        .slice(1, -1)
        .toReversed()
        .map(([x, y]): [number, number] => [-x, y]),
    ].map(([x, y]) => at(x, y)),
    { part: "plane", tone: "soft" },
  );
})();
const from = turned(330, 250, 50);
const nose = from(0, 128.6);
const left = from(-153.2, 0);
const far = from(0, 240);

/** A wing of 390 units that is turned 15 degrees against the wind. */
const wing = (() => {
  const at = turned(120, 150, 15);
  const thick = (s: number) =>
    390 *
    0.55 *
    (0.2969 * Math.sqrt(s) -
      0.126 * s -
      0.3516 * s ** 2 +
      0.2843 * s ** 3 -
      0.1036 * s ** 4);
  const steps = Array.from({ length: 31 }, (_, i) => (i / 30) ** 2);
  return outline(
    [
      ...steps.map((s) => at(390 * s, thick(s))),
      ...steps.toReversed().map((s) => at(390 * s, -thick(s))),
    ],
    { part: "wing" },
  );
})();
const [tailX, tailY] = turned(120, 150, 15)(540, 0);

const hall = [
  path(
    "M130 270L230 160H550L450 270ZM130 270V296H450V270M450 296L550 186V160",
    {
      part: "plate",
    },
  ),
  arrow(40, 215, 168, 215, { part: "current" }),
  arrow(504, 215, 600, 215, { part: "current" }),
  path("M190 215H490", { part: "current", moves: true }),
  text(60, 180, "I", { part: "current" }),
  arrow(240, 200, 240, 40, { part: "field", tone: "action" }),
  arrow(320, 200, 320, 40, { part: "field", tone: "action" }),
  path("M240 392V302M320 392V302", { part: "field", tone: "action" }),
  text(280, 60, "B", { part: "field", tone: "action" }),
  [190, 280, 370].map((x) => text(x, 248, "−", { part: "charge" })),
  [280, 380, 480].map((x) => text(x, 181, "+", { part: "charge" })),
  path("M500 160V90H634V254M400 296V370H634V326", { part: "volt" }),
  circle(634, 290, 36, "V_H", { part: "volt", tone: "action" }),
];

const lesson: Lesson = {
  id: "aircraft-sensors",
  course: "MTE 2205",
  title: "Aircraft sensors: air data and the magnetometer",
  topics: ["Aerospace sensors", "Magnetometer"],
  asked:
    "One final asked it: in 2021, 3 marks for the accelerometer and its role in an aerospace system. No paper in our bank asked for air data or the magnetometer so far, so know one drawing and one formula for each.",
  recap: "write",
  stages: {
    pitot: {
      label:
        "A pitot tube, cut open. Air runs into its mouth and stops. A hole in the side feels the still air. Two pipes lead both pressures to a thin plate, which bends to the side of the lower pressure.",
      draw: pitot,
    },
    height: {
      label:
        "The pressure of the air against the height. It is 101 kilopascals at the ground, and 54 at five kilometres.",
      draw: [
        graph({
          ...sky,
          xName: "height",
          yName: "pressure in kPa",
          xMarks: [[5, "5 km"]],
          yMarks: [
            [101.3, "101"],
            [54, "54"],
          ],
          curves: [{ f: pressure, part: "curve", tone: "action", to: 10.6 }],
        }),
        path(`M100 ${halfY}H${halfX}V340`, { part: "half", dashed: true }),
        text(450, 160, "thinner air", { part: "thin" }),
        flow(520, 190, 590, 238, { part: "thin" }),
      ],
    },
    vane: {
      label:
        "A wing stands at an angle against the wind. This is the angle of attack, alpha. A small vane on a pivot turns with the wind.",
      draw: [
        flow(20, 150, 112, 150, { part: "wind", tone: "action" }),
        flow(20, 340, 142, 340, { part: "wind", tone: "action" }),
        text(66, 110, "wind", { part: "wind", tone: "action" }),
        wing,
        text(300, 100, "wing", { part: "wing" }),
        line(120, 150, 640, 150, { part: "angle", dashed: true }),
        line(120, 150, tailX, tailY, { part: "angle", dashed: true }),
        trace(
          (a) => [
            120 + 470 * Math.cos((a * Math.PI) / 180),
            150 + 470 * Math.sin((a * Math.PI) / 180),
          ],
          0,
          15,
          { part: "angle", tone: "action" },
        ),
        text(622, 210, "α", { part: "angle", tone: "action" }),
        circle(170, 340, 22, [], { part: "vane" }),
        path("M192 334L320 316V364L192 346Z", { part: "vane", fill: true }),
        text(345, 340, "vane", { part: "vane", at: "start" }),
      ],
    },
    jobs: {
      head: ["What", "Sensor"],
      rows: [
        ["Airspeed", "pitot tube, static port"],
        ["Height", "static port"],
        ["Angle of attack", "vane"],
        ["Engine heat", "thermocouple"],
        ["Engine speed", "toothed wheel and coil"],
        ["Own motion", "accelerometer, gyro"],
      ],
    },
    hall: {
      label:
        "A thin plate with a current from left to right. A magnetic field goes up through it. Negative charges gather at the front edge, positive ones at the back. A meter between both edges shows the Hall voltage.",
      draw: hall,
    },
    flux: {
      label:
        "A fluxgate. A drive coil runs around two parallel iron cores, in opposite directions. A second coil goes around both. The field of the earth runs along the cores.",
      draw: [
        path("M170 130H520V160H170ZM170 250H520V280H170Z", { part: "core" }),
        text(345, 98, "core", { part: "core" }),
        circle(60, 205, 30, "~", { part: "drive" }),
        path("M60 175V104H196L206 168M60 235V306H196L206 242", {
          part: "drive",
        }),
        path(
          "M216 122l10 46M236 122l10 46M256 122l10 46M276 122l10 46V205M216 288l10 -46M236 288l10 -46M256 288l10 -46M276 288l10 -46V205",
          { part: "drive" },
        ),
        text(130, 72, "drive", { part: "drive" }),
        arrow(312, 145, 385, 145, { part: "core", tone: "action" }),
        arrow(385, 265, 312, 265, { part: "core", tone: "action" }),
        path(
          "M410 112l10 186M430 112l10 186M450 112l10 186M470 112l10 186M410 112V70H610V169M480 298V312H610V241",
          { part: "sense" },
        ),
        circle(610, 205, 36, "V", { part: "sense", tone: "action" }),
        text(300, 340, "earth's field", { part: "earth", tone: "action" }),
        arrow(120, 380, 480, 380, { part: "earth", tone: "action" }),
      ],
    },
    heading: {
      label:
        "An aircraft from above. Its nose points between north and east. The field of the earth points north, and is split into a part along the nose and a part along the left wing. Psi is the angle from north to the nose.",
      draw: [
        plane,
        arrow(330, 250, 330, 50, { part: "north", tone: "action" }),
        text(330, 18, "north", { part: "north", tone: "action" }),
        line(330, 250, ...far, { part: "angle nose", dashed: true }),
        text(far[0] + 14, far[1] - 16, "nose", {
          part: "angle nose",
          at: "start",
        }),
        arrow(330, 250, ...nose, { part: "nose" }),
        arrow(330, 250, ...left, { part: "left" }),
        text(left[0] - 16, left[1] - 8, "left wing", {
          part: "left",
          at: "end",
        }),
        path(`M${nose.join(" ")}L330 50L${left.join(" ")}`, {
          part: "nose left",
          tone: "soft",
          dashed: true,
        }),
        trace(
          (a) => [
            330 + 70 * Math.sin((a * Math.PI) / 180),
            250 - 70 * Math.cos((a * Math.PI) / 180),
          ],
          0,
          50,
          { part: "angle", tone: "action" },
        ),
        text(372, 160, "ψ", { part: "angle", tone: "action" }),
      ],
    },
    iron: {
      label:
        "Both parts of the field, drawn against each other in a full turn. Without iron they make a circle around zero. With iron the same circle has moved away from zero.",
      draw: [
        arrow(120, 220, 580, 220),
        arrow(300, 400, 300, 24),
        text(590, 252, "nose", { at: "end" }),
        text(284, 26, "left wing", { at: "end" }),
        circle(300, 220, 120, [], { part: "clean", dashed: true }),
        text(178, 330, "clean", { part: "clean", at: "end" }),
        circle(385, 160, 120, [], { part: "iron", tone: "action" }),
        text(512, 100, "with iron", {
          part: "iron",
          tone: "action",
          at: "start",
        }),
        arrow(300, 220, 382, 162, { part: "offset" }),
      ],
    },
    write: {
      steps: [
        "Pitot tube: $v = \\sqrt{2(p_t - p_s)/\\rho}$",
        "Height from $p_s$, angle from the vane",
        "Accelerometer: speed, place, vibration",
        "Hall plate: $V_H = \\dfrac{IB}{nqt}$",
        "Heading: $\\tan\\psi = B_{left}/B_{nose}$",
        "Hard iron: take the wrong centre away",
      ],
    },
  },
  scenes: [
    {
      id: "speed",
      title: "Air that stops",
      lines: [
        {
          say: "An aircraft can't count the turns of a wheel. So it measures how hard the air comes against it.",
          cue: "pitot:air",
        },
        {
          say: "The pitot tube points forward. The air runs in and stops, and the pressure rises. This is the total pressure.",
          cue: "pitot:air,total",
        },
        {
          say: "A small hole in the side, the static port, feels only the pressure of the still air around.",
          cue: "pitot:static",
        },
        {
          say: "Both meet at a thin plate. It bends with the difference, and this comes only from the speed.",
          cue: "pitot:plate,static,total",
          formula: "v = \\sqrt{\\dfrac{2(p_t - p_s)}{\\rho}}",
        },
      ],
      stop: {
        question:
          "An aircraft flies twice as fast at the same height. What does the difference $p_t - p_s$ do?",
        say: "An aircraft flies twice as fast at the same height. What does the difference of the two pressures do?",
        choices: [
          "It doubles",
          "It becomes four times as big",
          "It stays the same",
          "It grows by the root of two",
        ],
        answer: 1,
        because:
          "$p_t - p_s = \\frac{1}{2}\\rho v^2$, so it goes with the square of the speed. That is also why slow flight is hard to measure: the difference is tiny.",
      },
    },
    {
      id: "height",
      title: "Height, angle and motion",
      lines: [
        {
          say: "The static port also tells the height. Near the ground the pressure falls by about twelve pascals for each metre.",
          text: "The static port also tells the height. Near the ground the pressure falls by about 12 Pa for each metre.",
          cue: "height:curve",
        },
        {
          say: "Higher up the air gets thinner. So a computer takes the pressures and the temperature, and works out the true speed.",
          cue: "height:thin,half",
        },
        {
          say: "A small vane turns with the wind. It shows the angle of attack, between the wing and the wind. If this gets too big, the wing loses its lift.",
          cue: "vane:vane,wind,angle",
        },
        {
          say: "And accelerometers feel every push. Added up over time, this gives speed and place, without any signal from outside.",
          cue: "jobs",
        },
      ],
      stop: {
        question: "Ice closes the static port. What becomes wrong?",
        say: "The static port is closed by ice. What becomes wrong?",
        choices: [
          "Only the height",
          "Only the airspeed",
          "The height and the airspeed",
          "The angle of attack",
        ],
        answer: 2,
        because:
          "The height comes from the static pressure alone, and the airspeed from the difference to it. So probes are heated.",
      },
    },
    {
      id: "field",
      title: "Feeling a magnetic field",
      lines: [
        {
          say: "Which way does the nose point? A magnetometer measures a magnetic field, here that of the earth. It is weak, about twenty five to sixty five microtesla.",
          text: "Which way does the nose point? A magnetometer measures a magnetic field, here that of the earth. It is weak, about 25 to 65 µT.",
          cue: "heading:plane,north",
        },
        {
          say: "Many use the Hall effect. A current flows along a thin plate, and the field goes through it.",
          cue: "hall:current,field",
        },
        {
          say: "The field pushes the moving charges to one side. So a small voltage appears across the plate. It grows with the field and the current.",
          cue: "hall:charge,volt",
          formula: "V_H = \\dfrac{IB}{nqt}",
        },
        {
          say: "A fluxgate is finer. An alternating current magnetises two iron cores, always in opposite directions.",
          cue: "flux:drive,core",
          formula: "",
        },
        {
          say: "Alone, they cancel in the second coil. The field of the earth helps one core and works against the other, so a signal is left.",
          cue: "flux:earth,sense",
        },
      ],
    },
    {
      id: "heading",
      title: "Finding north",
      lines: [
        {
          say: "Two sensors measure the field along the nose and along the left wing. Their ratio gives the heading, counted from north.",
          cue: "heading:nose,left,angle",
          formula: "\\tan\\psi = \\dfrac{B_{left}}{B_{nose}}",
        },
        {
          say: "Iron in the aircraft adds its own field, and it turns with the aircraft. So in a full circle, the readings lie around a wrong centre.",
          cue: "iron:iron,offset",
          formula: "",
        },
        {
          say: "This is the hard iron error. Turn once, find the centre, and take it away from every reading.",
          cue: "iron:clean,offset",
        },
      ],
      stop: {
        question:
          "The field along the nose and along the left wing are equal and positive. Where does the nose point?",
        choices: ["North", "North-east", "East", "North-west"],
        answer: 1,
        because:
          "The ratio is 1, so $\\psi = 45^\\circ$ from north. North lies to the left of the nose, so the nose has turned to the east.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the tube with both pressures, and give the formula for the speed.",
          cue: "write:1",
        },
        {
          say: "Name the other jobs. For the accelerometer, add its use: speed, place and vibration.",
          cue: "write:3",
        },
        {
          say: "For a magnetometer, draw the Hall plate with current, field and voltage.",
          cue: "write:4",
        },
        {
          say: "Then give the heading, and the error that iron makes.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = rand.of([20, 30, 40, 50, 60]);
    const climb = rand.of([100, 150, 250, 300, 400]);
    const field = rand.of([4, 8, 10, 12, 20]);
    const [along, side] = rand.of([
      [34.6, 20],
      [20, 34.6],
      [28, 28],
      [32, 24],
      [24, 32],
    ]);
    const psi = (Math.atan2(side, along) * 180) / Math.PI;
    return [
      number(
        `A small aircraft measures ${0.6 * v * v} Pa between total and static pressure. The air has 1.2 kg/m³. How fast does it fly, in m/s?`,
        v,
        "m/s",
        `$v = \\sqrt{2 \\times ${0.6 * v * v} / 1.2} = \\sqrt{${v * v}} = ${v}$ m/s.`,
      ),
      number(
        `Near the ground the pressure falls by 12 Pa for each metre. The static port shows ${12 * climb} Pa less than at the runway. How high above the runway is the aircraft, in m?`,
        climb,
        "m",
        `$${12 * climb} / 12 = ${climb}$ m. The altimeter is only a pressure sensor with a scale in metres.`,
      ),
      choice(
        rand,
        "Ice closes the mouth of the pitot tube and traps the air inside. The static port stays open, and the aircraft climbs. What does the airspeed on the display do?",
        [
          "It rises, although the real speed is the same",
          "It falls, although the real speed is the same",
          "It drops to zero at once",
          "It stays right, because the static port works",
        ],
        "The trapped total pressure stays, and the static pressure falls on the way up. So the difference grows, and looks like more speed.",
      ),
      sort(
        rand,
        "Which sensor tells it?",
        {
          "Pressure ports": ["Airspeed", "Height"],
          Magnetometer: ["Heading against north"],
          Accelerometer: [
            "Vibration of the engine",
            "Speed and place without satellites",
          ],
        },
        "An accelerometer feels every push. Added up once it gives the speed, and twice the place.",
      ),
      number(
        `A Hall sensor gives 2.5 V without a field, and 50 mV more for each mT. It shows ${(2.5 + 0.05 * field).toFixed(1)} V. How strong is the field, in mT?`,
        field,
        "mT",
        `The change is ${Number((50 * field).toFixed(0))} mV, and $${50 * field} / 50 = ${field}$ mT. The earth has only about 0.05 mT, so this sensor would hardly notice it.`,
      ),
      number(
        `A level aircraft measures ${along} µT along its nose and ${side} µT along its left wing. How many degrees from north does it head?`,
        psi,
        "°",
        `$\\tan\\psi = ${side}/${along}$, so $\\psi = ${psi.toFixed(1)}^\\circ$, to the east of north.`,
      ),
      order(
        rand,
        "The compass of a drone is wrong because of a steel screw. Put the correction in order.",
        [
          "Turn the drone once through a full circle",
          "Draw both parts of the field against each other",
          "Find the centre of this circle",
          "Take the centre away from every new reading",
        ],
        "The screw adds the same field in every direction, seen from the drone. So the whole circle moves, and its centre is the error.",
      ),
    ];
  },
  written: [
    (rand) => {
      const v = rand.of([40, 50, 60, 70]);
      const p = Math.round(0.6 * v * v);
      return {
        ask: `The sensor behind a pitot tube shows ${p} Pa, and the air has 1.2 kg/m³. Draw the tube with its two pressures, explain how the speed comes from them, and calculate it. What happens to the reading when the side hole is closed during a climb?`,
        guide: [
          [
            1,
            "The drawing: open mouth, side hole, and a thin plate between both pressures",
          ],
          [
            1,
            "In the mouth the air stops, so $p_t = p_s + \\frac{1}{2}\\rho v^2$. The side hole feels only $p_s$",
          ],
          [
            1,
            `$v = \\sqrt{2 \\times ${p}/1.2} = ${v}$ m/s, which is ${Math.round(3.6 * v)} km/h`,
          ],
          [
            1,
            "The old, higher static pressure stays in the pipe, so the difference is too small, and the speed reads too low",
          ],
        ],
        figure: { label: "A pitot tube, cut open.", draw: pitot },
      };
    },
    () => ({
      ask: "The satellite signal of an aircraft fails. Explain how a magnetometer and accelerometers help it to find its way, and name one error of each.",
      guide: [
        [
          1,
          "Magnetometer: two sensors at a right angle measure the field of the earth. $\\tan\\psi = B_{left}/B_{nose}$ gives the heading",
        ],
        [
          1,
          "Accelerometers in three directions: added up once over time they give the speed, twice the place",
        ],
        [
          1,
          "Error of the magnetometer: iron near it moves the centre of the readings, or the aircraft leans",
        ],
        [
          1,
          "Error of the accelerometer: a small constant error is added up too, so the place drifts away with time",
        ],
      ],
    }),
  ],
  past: { test: [], final: ["51b48e22-a145-4598-b103-08e7356b46f1"] },
};
export default lesson;
