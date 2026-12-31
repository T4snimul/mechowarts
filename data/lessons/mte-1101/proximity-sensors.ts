import { arrow, box, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { flow } from "./parts-mte-a";
import { cut, echoTank, tidy, winding } from "./parts-mte1101-b";

/** A bottle in a beam: once between two halves, once in front of one case. */
const light = [
  box(20, 60, 110, 70, "light", { part: "through" }),
  box(540, 60, 120, 70, "receiver", { part: "through" }),
  flow(134, 95, 296, 95, { part: "through", tone: "action" }),
  line(364, 95, 536, 95, { part: "through", dashed: true, tone: "soft" }),
  path("M318 20h24v26q18 8 18 26v74h-60v-74q0 -18 18 -26z", {
    part: "through",
  }),
  box(20, 230, 140, 110, ["light +", "receiver"], { part: "back" }),
  flow(164, 262, 390, 262, { part: "back", tone: "action" }),
  flow(390, 308, 164, 308, { part: "back", tone: "action" }),
  path("M414 190h24v26q18 8 18 26v104h-60v-104q0 -18 18 -26z", {
    part: "back",
  }),
  text(490, 285, "sent back", { part: "back", at: "start" }),
];

/** An inductive sensor cut open, with a metal plate in front of it. */
const inductive = [
  path("M60 110H400V310H60Z", { part: "body" }),
  path("M400 130H336V290H400V268H362V234H400V186H362V152H400Z", {
    part: "coil",
  }),
  winding(366, 156, 32, 26, { part: "coil", tone: "action" }),
  winding(366, 238, 32, 26, { part: "coil", tone: "action" }),
  text(366, 60, "coil", { part: "coil", tone: "action" }),
  line(372, 78, 380, 152, { part: "coil", tone: "action" }),
  box(84, 132, 196, 60, "oscillator", { part: "oscillator" }),
  arrow(284, 162, 332, 162, { part: "oscillator" }),
  box(84, 228, 196, 60, "trigger", { part: "trigger" }),
  arrow(182, 196, 182, 224, { part: "trigger" }),
  arrow(84, 258, 14, 258, { part: "trigger" }),
  text(20, 350, "on / off", { part: "trigger", at: "start" }),
  path(
    "M404 196C470 190 470 142 404 140M404 224C470 230 470 278 404 280M404 204C530 200 530 122 404 126M404 216C530 220 530 298 404 294",
    { part: "field", tone: "action", dashed: true },
  ),
  cut(530, 100, 34, 220, { part: "metal" }),
  path("M520 130A13 34 0 1 1 519 130.1M520 226A13 34 0 1 1 519 226.1", {
    part: "eddy",
    only: true,
    tone: "action",
  }),
  text(580, 60, "metal", { part: "metal" }),
  text(560, 370, "eddy currents", {
    part: "eddy",
    only: true,
    tone: "action",
  }),
];

/** Two thin strips in a glass tube, and a magnet that closes them. */
const reed = [
  path("M120 250H560A35 35 0 0 1 560 320H120A35 35 0 0 1 120 250Z", {
    part: "reed",
  }),
  path("M30 285H140L360 292M650 285H540L320 279", {
    part: "reed",
    tone: "action",
  }),
  text(340, 365, "reed switch", { part: "reed" }),
  box(240, 60, 100, 70, "N", { part: "magnet" }),
  box(340, 60, 100, 70, "S", { part: "magnet" }),
  path("M240 95C130 95 130 230 200 276M440 95C550 95 550 230 480 276", {
    part: "magnet",
    dashed: true,
  }),
];

/** A capacitive sensor that looks through the wall of a grain tank. */
const capacitive = [
  path("M120 160H372V280H120Z", { part: "body" }),
  text(236, 220, "sensor", { part: "body" }),
  path("M372 170V270M362 170V270", { part: "body", tone: "action" }),
  path(
    "M380 200C500 196 500 160 382 166M380 240C500 244 500 280 382 274M380 212C560 208 560 130 384 152M380 228C560 232 560 310 384 288",
    { part: "field", dashed: true, tone: "action" },
  ),
  path("M424 40V390H660V40M438 40V376H646V40", { part: "wall" }),
  text(400, 60, "plastic", { part: "wall", at: "end" }),
  path("M438 130Q540 90 646 120", { part: "grain" }),
  Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 4 }, (_, i) =>
      row === 2 && i > 0
        ? []
        : dot(542 + (i - 1.5) * 44, 160 + row * 48, { part: "grain" }),
    ),
  ),
  text(586, 256, "grain", { part: "grain" }),
];

const lesson: Lesson = {
  id: "proximity-sensors",
  course: "MTE 1101",
  title: "Proximity sensors: seeing without touching",
  topics: ["Proximity sensors."],
  asked:
    "The finals of 2023 and 2024 asked it for 6 and 3 marks: choose the right proximity sensor for a job, and give reasons. In 2023, 4 more marks were for controlling the level of a tank.",
  recap: "write",
  stages: {
    light: {
      label:
        "Photoelectric sensors. Above, a bottle blocks the beam between a light and a receiver. Below, light and receiver share one case, and the bottle sends the light back.",
      draw: light,
    },
    inductive: {
      label:
        "An inductive sensor cut open: an oscillator feeds a coil on a ferrite core, and its field reaches a metal plate in front. A trigger switches the output.",
      draw: inductive,
    },
    reed: {
      label:
        "A magnetic sensor: a magnet comes near two thin iron strips in a glass tube, and they close.",
      draw: reed,
    },
    capacitive: {
      label:
        "A capacitive sensor outside a plastic tank. Its electric field goes through the wall into the grain.",
      draw: capacitive,
    },
    echo: {
      label:
        "An ultrasonic sensor over a tank. The pulse goes down to the water, and the echo comes back. The distance is d, the level h, and the height of the sensor H.",
      draw: echoTank(270),
    },
    control: {
      label:
        "The same tank with a controller. The sensor tells it the level, and the controller switches a pump that fills the tank.",
      draw: [
        path("M60 110V400H330V110", { part: "tank" }),
        path("M60 270H330M160 286h70M175 298h40", { part: "tank" }),
        path("M140 40h70v36h-70z", { part: "sensor" }),
        text(100, 20, "sensor", { part: "sensor" }),
        flow(162, 84, 162, 262, { part: "sensor", tone: "action" }),
        flow(188, 262, 188, 84, { part: "sensor", tone: "action" }),
        arrow(214, 58, 436, 58, { part: "sensor controller" }),
        text(385, 28, "h", { part: "sensor controller", tone: "action" }),
        box(440, 20, 190, 76, "controller", { part: "controller" }),
        arrow(535, 98, 535, 206, { part: "controller pump" }),
        circle(535, 250, 40, "", { part: "pump", tone: "action" }),
        path("M555 216L495 250L555 284", { part: "pump", tone: "action" }),
        text(590, 250, "pump", { part: "pump", at: "start" }),
        path("M535 290V360H660", { part: "pump" }),
        path("M495 250H400V96H290V130", { part: "pump" }),
        path("M495 250H400V96H290V255", {
          part: "pump",
          only: true,
          moves: true,
        }),
      ],
    },
    compare: {
      head: ["Sensor", "Detects", "Reach"],
      rows: [
        ["Inductive", "metal only", "up to 60 mm"],
        ["Magnetic", "magnets", "up to 70 mm"],
        ["Capacitive", "any material", "a few cm"],
        ["Ultrasonic", "all that reflects sound", "cm to several m"],
        ["Photoelectric", "all that blocks light", "many metres"],
      ],
    },
    write: {
      steps: [
        "Define: detects a near object without touching it",
        "Name the five types: inductive, magnetic, capacitive, ultrasonic, photoelectric",
        "Harsh place, any material, short distance: capacitive",
        "Up to several metres: ultrasonic, $d = vt/2$",
        "Give reasons, and say why the others fail",
      ],
    },
  },
  scenes: [
    {
      id: "light",
      title: "A beam of light",
      lines: [
        {
          say: "Bottles run past on a belt. A machine has to know that one is there, and must not touch it. This is the job of a proximity sensor.",
          cue: "light:through",
        },
        {
          say: "The simplest way is light. A bottle breaks the beam, and the receiver goes dark.",
          cue: "light:through",
        },
        {
          say: "Or the light and its receiver share one case, and wait until something sends the light back.",
          cue: "light:back",
        },
        {
          say: "A photoelectric sensor reaches many metres. But dust on the lens or clear glass can fool it.",
          cue: "light",
        },
      ],
    },
    {
      id: "metal",
      title: "Only for metal",
      lines: [
        {
          say: "Now cut open an inductive sensor. An oscillator feeds a coil, and the coil makes a changing magnetic field in front.",
          cue: "inductive:oscillator,coil,field",
        },
        {
          say: "When metal comes near, eddy currents flow in it. They take energy away from the coil.",
          cue: "inductive:metal,eddy,field",
        },
        {
          say: "So the oscillation becomes weak. The trigger notices it, and switches the output.",
          cue: "inductive:oscillator,trigger",
        },
        {
          say: "Oil, dirt and hits don't matter. But it sees only metal, and only up to about sixty millimetres.",
          cue: "inductive:body,metal,coil",
        },
        {
          say: "A magnetic sensor needs a magnet on the object. Often it is a reed switch: two thin strips that close in the field.",
          cue: "reed",
        },
      ],
      stop: {
        question:
          "Aluminium cans and plastic bottles run on one belt. Which sensor reacts to the cans only?",
        choices: [
          "An ultrasonic sensor",
          "A capacitive sensor",
          "An inductive sensor",
          "A photoelectric sensor",
        ],
        answer: 2,
        because:
          "Eddy currents need a conductor, so the plastic is invisible for it. The other three react to both.",
      },
    },
    {
      id: "any",
      title: "Any material",
      lines: [
        {
          say: "The front of a capacitive sensor is one plate of a capacitor. What comes near is the other plate, or the material in between.",
          cue: "capacitive:body,field",
          formula: "C = \\dfrac{\\varepsilon A}{d}",
        },
        {
          say: "Every material has a higher permittivity than air. So the capacitance rises for metal, water, plastic and grain.",
          cue: "capacitive:field,grain",
        },
        {
          say: "It even feels the grain through a plastic wall. And it has no moving part, so dust and damp disturb it little.",
          cue: "capacitive:wall,grain,body",
        },
        {
          say: "So for any material in a harsh place, at a short distance, choose the capacitive one.",
          cue: "compare:3",
          formula: "",
        },
      ],
    },
    {
      id: "sound",
      title: "Listening for the echo",
      lines: [
        {
          say: "For metres, use sound. An ultrasonic sensor sends a pulse that we can't hear, and measures the time until the echo.",
          cue: "echo:pulse",
        },
        {
          say: "The sound goes there and back. So the distance is only half of the way.",
          cue: "echo:pulse,d",
          formula: "d = \\dfrac{v\\,t}{2}, \\quad v \\approx 340\\ \\text{m/s}",
        },
        {
          say: "Over a tank, take this distance from the height of the sensor. Then you have the level.",
          cue: "echo:d,h,height",
          formula: "h = H - d",
        },
        {
          say: "A controller compares the level with the one you want, and switches the pump. So one sensor keeps a tank full.",
          cue: "control",
          formula: "",
        },
      ],
      stop: {
        question:
          "The echo comes back after 10 ms. How far away is the object? Take 340 m/s.",
        say: "The echo comes back after ten milliseconds. How far away is the object? Take three hundred forty metres per second.",
        choices: ["3.4 m", "1.7 m", "0.85 m", "34 m"],
        answer: 1,
        because:
          "In 10 ms, the sound travels 3.4 m. That is there and back, so the object is at 1.7 m.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Learn this table. It answers every question that asks which one, and why.",
          cue: "compare",
        },
        {
          say: "Begin with the definition: it detects a near object without touching it.",
          cue: "write:1",
        },
        {
          say: "Any material in a harsh place: capacitive. Several metres: ultrasonic.",
          cue: "write:4",
        },
        {
          say: "Then give the working principle with a drawing, and one reason against each of the others.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const time = rand.of([4, 6, 8, 12, 20]);
    const height = rand.of([3, 4, 5]);
    const back = rand.of([5, 8, 10]);
    const far = rand.of([0.68, 1.02, 2.38]);
    return [
      number(
        `An ultrasonic sensor gets its echo after ${time} ms. How far away is the object in m? The speed of sound is 340 m/s.`,
        (340 * time) / 2000,
        "m",
        `$d = \\dfrac{vt}{2} = \\dfrac{340 \\times ${time / 1000}}{2} = ${tidy((340 * time) / 2000)}$ m.`,
      ),
      number(
        `An ultrasonic sensor hangs ${height} m above the bottom of a tank. The echo from the water comes after ${back} ms. How high is the water in m? The speed of sound is 340 m/s.`,
        height - (340 * back) / 2000,
        "m",
        `The water is $\\dfrac{340 \\times ${back / 1000}}{2} = ${tidy((340 * back) / 2000)}$ m below the sensor. So $h = ${height} - ${tidy((340 * back) / 2000)} = ${tidy(height - (340 * back) / 2000)}$ m.`,
      ),
      number(
        `A car stands ${far} m behind an ultrasonic parking sensor. After how many ms does the echo come? The speed of sound is 340 m/s.`,
        (2 * far * 1000) / 340,
        "ms",
        `$t = \\dfrac{2d}{v} = \\dfrac{2 \\times ${far}}{340}$ s $= ${tidy((2000 * far) / 340)}$ ms. The sound goes both ways.`,
      ),
      sort(
        rand,
        "Which sensor fits which job?",
        {
          Inductive: ["Counts steel bolts in an oily machine"],
          Capacitive: ["Feels plastic grain through the wall of a tank"],
          Ultrasonic: ["Measures the level of a river, 3 m below a bridge"],
        },
        "Metal in dirt: inductive. Any material, through a wall, at some centimetres: capacitive. Metres: ultrasonic.",
      ),
      choice(
        rand,
        "Powder fills a dusty tank. A sensor on its plastic wall has to say when the powder reaches a mark. Which sensor suits best, and why?",
        [
          "Capacitive, because it detects any material and dust hardly disturbs it",
          "Inductive, because it is very strong against dirt and hits",
          "Photoelectric, because its beam reaches many metres",
          "Magnetic, because its field goes through the wall",
        ],
        "The inductive one needs metal, and the magnetic one a magnet. Dust blocks the light. Only the capacitive one feels powder through the wall.",
      ),
      order(
        rand,
        "How does an inductive sensor switch? Put the steps in order.",
        [
          "The oscillator feeds the coil",
          "A changing magnetic field appears in front",
          "A metal part comes near, and eddy currents flow in it",
          "The oscillation becomes weaker",
          "The trigger switches the output",
        ],
        "The eddy currents take their energy from the coil. That is why the oscillation gets weaker.",
      ),
      choice(
        rand,
        "Why is the time divided by two in the formula of an ultrasonic sensor?",
        [
          "The sound travels to the object and back again",
          "The sensor has two parts, a sender and a receiver",
          "The sound is only half as fast on its way back",
          "Only every second pulse of the sensor is counted",
        ],
        "The measured time belongs to twice the distance.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is a proximity sensor? A silo in a dusty factory holds flour on one day and metal powder on another. Which proximity sensor would you fix on its plastic wall to indicate the level? Explain how it works, and why the other types are worse.",
      guide: [
        [
          1,
          "It detects the presence of a near object without touching it, and gives an electrical signal",
        ],
        [1, "Choice: the capacitive sensor"],
        [
          1.5,
          "Principle: its front is a plate of a capacitor. Material near it raises $\\varepsilon$, so $C = \\varepsilon A/d$ rises, and a trigger switches the output",
        ],
        [
          1.5,
          "Reasons: detects metals and non-metals, works through a plastic wall, has no moving parts, and dust or damp hardly disturb it",
        ],
        [
          1,
          "Others: inductive only metal, magnetic only magnets, photoelectric is blocked by dust, ultrasonic is weaker on soft powder and does not work through the wall",
        ],
      ],
      figure: {
        label: "A capacitive sensor that feels grain through a plastic wall.",
        draw: capacitive,
      },
    }),
    (rand) => {
      const height = rand.of([2, 3]);
      const want = rand.of([1.3, 1.5]);
      const time = rand.of([5, 6]);
      const d = (340 * time) / 2000;
      const h = height - d;
      return {
        ask: `Design a system that keeps the water in a tank at ${want} m. An ultrasonic sensor hangs ${height} m above the bottom. Explain how it finds the level, and draw the control loop. What does the controller do when the echo comes after ${time} ms? Use 340 m/s.`,
        guide: [
          [
            1,
            "The sensor sends a pulse and measures the time until the echo: $d = vt/2$ and $h = H - d$",
          ],
          [
            1,
            "Loop: wanted level, comparison, controller, pump, tank, and the sensor as feedback",
          ],
          [
            1,
            `$d = \\dfrac{340 \\times ${time / 1000}}{2} = ${tidy(d)}$ m, so $h = ${height} - ${tidy(d)} = ${tidy(h)}$ m`,
          ],
          [
            1,
            `${tidy(h)} m is ${h < want ? "below" : "above"} ${want} m, so the controller switches the pump ${h < want ? "on" : "off"}. A small gap between the on and off levels stops it from switching all the time`,
          ],
        ],
        figure: {
          label: "An ultrasonic sensor over a tank with d, h and H.",
          draw: echoTank(270),
        },
      };
    },
  ],
  past: {
    test: [],
    final: [
      "3685ac7a-e17c-4a26-b136-31a4f58dd330",
      "517ce9c0-8d05-4b3c-a25a-288776d28d8f",
      "49b676bc-5df1-4c80-a3dd-3bb401ac8088",
    ],
  },
};
export default lesson;
