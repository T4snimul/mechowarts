import {
  arrow,
  box,
  circle,
  coil,
  dot,
  line,
  path,
  resistor,
  source,
  text,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { hydraulic, tidy, turning, winding } from "./parts-mte1101-b";

/** A relay cut open, once without and once with a current in its coil. */
const relay = [
  path("M84 160V360H232V340H188V160H160V340H104V160Z", { part: "iron" }),
  winding(118, 196, 40, 120, { part: "coil", tone: "action" }),
  winding(190, 196, 40, 120, { part: "coil", tone: "action" }),
  path("M118 300H40V400M230 300H270V400", { part: "coil", tone: "action" }),
  text(155, 392, "small current", { part: "coil", tone: "action" }),
  dot(94, 150, { part: "iron" }),
  path("M94 150L370 112M94 143L370 105V112", { part: "off", only: true }),
  dot(364, 120, { part: "off", only: true }),
  path("M94 150H370M94 143H370V150", { part: "on", only: true }),
  dot(364, 158, { part: "on", only: true }),
  dot(364, 168, { part: "contact" }),
  path("M364 168V300H560M94 143V50H560", { part: "contact" }),
  source(560, 50, 130, "~", { down: true, part: "contact" }),
  circle(560, 240, 40, "", { part: "contact" }),
  path("M532 212L588 268M588 212L532 268", { part: "contact" }),
  line(560, 180, 560, 200, { part: "contact" }),
  line(560, 280, 560, 300, { part: "contact" }),
  path("M364 174V300H540", {
    part: "on",
    only: true,
    moves: true,
  }),
  text(612, 240, "lamp", { part: "contact", at: "start" }),
];

/** A coil between two poles, seen from its end. */
const field = [
  box(40, 100, 120, 220, "N", { part: "poles" }),
  box(520, 100, 120, 220, "S", { part: "poles" }),
  [140, 280].map((y) => arrow(164, y, 512, y, { part: "poles", dashed: true })),
  text(212, 110, "B", { part: "poles" }),
  path("M252 210H428", { part: "wire", dashed: true, tone: "soft" }),
  dot(340, 210, { part: "wire" }),
  circle(240, 210, 18, "", { part: "wire" }),
  dot(240, 210, { part: "wire" }),
  circle(440, 210, 18, "", { part: "wire" }),
  path("M427 197l26 26M453 197l-26 26", { part: "wire" }),
  arrow(240, 188, 240, 70, { part: "force", tone: "action" }),
  text(258, 64, "F", { part: "force", tone: "action", at: "start" }),
  arrow(440, 232, 440, 350, { part: "force", tone: "action" }),
  text(458, 356, "F", { part: "force", tone: "action", at: "start" }),
  turning(340, 210, 58, 130, 50, { part: "force", tone: "action" }),
];

/** A DC motor: its circuit at the left, its shaft with the load at the right. */
const motor = [
  source(60, 80, 260, "V_a", { down: true, part: "circuit" }),
  line(60, 80, 80, 80, { part: "circuit" }),
  resistor(80, 80, 140, "R_a", { part: "circuit" }),
  coil(220, 80, 130, "L_a", { part: "circuit" }),
  path("M350 80H380V166M380 254V340H60", { part: "circuit" }),
  circle(380, 210, 44, "V_b", { part: "circuit back", tone: "action" }),
  path("M100 126H200", { part: "circuit", moves: true }),
  arrow(200, 126, 218, 126, { part: "circuit", tone: "action" }),
  text(160, 156, "i_a", { part: "circuit", tone: "action" }),
  path("M424 204H480M424 216H480M520 204H620M520 216H620V204", {
    part: "shaft",
  }),
  box(480, 120, 40, 180, "I", { part: "shaft" }),
  box(550, 164, 50, 26, "", { part: "shaft" }),
  box(550, 230, 50, 26, "", { part: "shaft" }),
  text(575, 284, "c", { part: "shaft" }),
  turning(610, 210, 56, 65, -65, { part: "shaft torque", tone: "action" }),
  text(620, 120, "T, ω", { part: "shaft torque", tone: "action" }),
];

const lesson: Lesson = {
  id: "electromechanical-hydraulic",
  course: "MTE 1101",
  title: "Relay, motor and hydraulic cylinder as systems",
  topics: ["Electro-Mechanical systems and Hydraulic-Mechanical System."],
  asked:
    "The final of 2021 asked for three electromechanical devices and how one of them works, for 3 marks. The hydraulic system hasn't been asked yet, so 3 to 5 marks are the depth to expect.",
  recap: "write",
  stages: {
    relay: {
      label:
        "A relay cut open: a coil on an iron core, an iron lever on a pivot, and a contact in the circuit of a lamp.",
      draw: relay,
    },
    devices: {
      head: ["Device", "In", "Out"],
      rows: [
        ["Motor", "current", "turning"],
        ["Relay", "small current", "a switch closes"],
        ["Solenoid", "current", "a short pull"],
        ["Loudspeaker", "current", "sound"],
        ["Generator", "turning", "voltage"],
      ],
    },
    field: {
      label:
        "A coil between the poles N and S, seen from its end. On its left side the current comes out of the page and the force acts up. On its right side it goes in, and the force acts down.",
      draw: field,
    },
    motor: {
      label:
        "A DC motor as a system. Left the armature circuit with V a, R a, L a and the back EMF V b. Right the shaft with the inertia I and a bearing with friction c.",
      draw: motor,
    },
    loop: {
      label:
        "Four boxes in a ring: voltage left makes current, current makes torque, torque makes speed, and speed makes back EMF, which is taken from the supply voltage.",
      draw: [
        text(30, 120, "V_a", { part: "in", at: "middle" }),
        arrow(54, 120, 96, 120, { part: "in" }),
        circle(120, 120, 22, "", { part: "in" }),
        text(84, 160, "−", { part: "back", tone: "action" }),
        arrow(142, 120, 186, 120, { part: "current" }),
        box(190, 70, 130, 100, ["current", "i_a"], { part: "current" }),
        arrow(320, 120, 356, 120, { part: "torque" }),
        box(360, 70, 130, 100, ["torque", "T"], { part: "torque" }),
        arrow(490, 120, 526, 120, { part: "speed" }),
        box(530, 70, 130, 100, ["speed", "ω"], { part: "speed" }),
        path("M595 170V310H494", { part: "back", tone: "action" }),
        arrow(500, 310, 474, 310, { part: "back", tone: "action" }),
        box(270, 260, 200, 100, ["back EMF", "V_b"], {
          part: "back",
          tone: "action",
        }),
        path("M270 310H120V160", { part: "back", tone: "action" }),
        arrow(120, 170, 120, 146, { part: "back", tone: "action" }),
      ],
    },
    cylinder: {
      label:
        "A valve over a cylinder, cut open. The spool with two lands is moved to the right by x. Oil from the pump goes to the left of the piston, and the oil on its right goes back to the tank. The piston moves a mass m by y.",
      draw: hydraulic(),
    },
    write: {
      steps: [
        "Three devices: motor, relay, solenoid. Say what goes in and out",
        "Motor: $T = K_t i_a$ and $V_b = K_b\\,\\omega$",
        "Circuit: $V_a = R_a i_a + L_a\\dfrac{di_a}{dt} + V_b$",
        "Shaft: $T = I\\dfrac{d\\omega}{dt} + c\\,\\omega$",
        "Cylinder: $q = A\\dfrac{dy}{dt}$, $F = pA$, valve $q = Kx$",
      ],
    },
  },
  scenes: [
    {
      id: "relay",
      title: "Current that moves something",
      lines: [
        {
          say: "A computer can't switch a strong lamp by itself. A relay helps. There is no current in its coil now, so the contact is open.",
          cue: "relay:off,contact",
        },
        {
          say: "A small current makes the iron core a magnet. It pulls the lever down, the contact closes, and the lamp is on.",
          cue: "relay:on,coil,iron,contact",
        },
        {
          say: "This is an electromechanical system: an electrical part and a mechanical part, joined by a magnetic field.",
          cue: "relay:coil,iron,on",
        },
        {
          say: "Motors, solenoids and loudspeakers work with the same idea. A generator does it the other way around.",
          cue: "devices",
        },
      ],
    },
    {
      id: "motor",
      title: "The DC motor: two systems in one",
      lines: [
        {
          say: "Take the DC motor, because it is the standard example. A wire that carries current in a magnetic field feels a force.",
          cue: "field",
          formula: "F = B\\,i\\,L",
        },
        {
          say: "The forces on both sides of the coil make a torque. Twice the current gives twice the torque.",
          cue: "field:force,wire",
          formula: "T = K_t\\,i_a",
        },
        {
          say: "But the turning coil is also a generator. It makes a voltage against the supply, the back EMF, that grows with the speed.",
          cue: "motor:back,torque",
          formula: "V_b = K_b\\,\\omega",
        },
        {
          say: "Now write one equation for the circuit.",
          cue: "motor:circuit,back",
          formula: "V_a = R_a i_a + L_a\\dfrac{di_a}{dt} + V_b",
        },
        {
          say: "And one for the shaft, with its inertia and its friction.",
          cue: "motor:shaft,torque",
          formula: "T = I\\,\\dfrac{d\\omega}{dt} + c\\,\\omega",
        },
        {
          say: "So the motor controls itself. More speed means more back EMF, less current and less torque, until the speed is steady.",
          cue: "loop",
          formula: "",
        },
      ],
      stop: {
        question:
          "A motor has 24 V, $R_a = 2$ Ω and $K_b = 0.1$ V s/rad. It turns steadily at 200 rad/s. How big is the current?",
        say: "A motor has twenty four volts, two ohms, and a back EMF constant of zero point one. It turns steadily at two hundred radians per second. How big is the current?",
        choices: ["12 A", "2 A", "10 A", "22 A"],
        answer: 1,
        because:
          "The back EMF is $0.1 \\times 200 = 20$ V. Only 4 V are left for the 2 Ω, so 2 A. At the start, without back EMF, it was 12 A.",
      },
    },
    {
      id: "hydraulic",
      title: "Oil that moves a heavy mass",
      lines: [
        {
          say: "For very big forces we use oil. A pump gives the pressure, and a small valve decides where the oil goes.",
          cue: "cylinder:supply,valve,tank",
        },
        {
          say: "Push the spool a little to the right. Oil flows to the left of the piston, and the oil on its right goes back to the tank.",
          cue: "cylinder:spool,oil",
        },
        {
          say: "The more you open the valve, the more oil flows. For small openings and a light load, this is a straight line.",
          cue: "cylinder:spool,oil,valve",
          formula: "q \\approx K\\,x",
        },
        {
          say: "The oil can't be pressed together. So the piston has to make room for it, and a large piston moves slowly.",
          cue: "cylinder:oil,piston,cylinder",
          formula: "q = A\\,\\dfrac{dy}{dt}",
        },
        {
          say: "Join both. The opening of the valve sets the speed of the piston. So its position is the integral of the opening.",
          cue: "cylinder:spool,piston",
          formula: "\\dfrac{dy}{dt} = \\dfrac{K}{A}\\,x",
        },
        {
          say: "The force comes from the difference of pressure on both sides. It moves the mass against the friction.",
          text: "The force comes from the difference of pressure on both sides. It moves the mass against the friction. (The area of the thin rod is left out.)",
          cue: "cylinder:piston",
          formula:
            "(p_1 - p_2)\\,A = m\\,\\dfrac{d^2y}{dt^2} + c\\,\\dfrac{dy}{dt}",
        },
      ],
      stop: {
        question:
          "You take a piston with twice the area, and keep the pressure and the flow. What happens?",
        choices: [
          "Twice the force, and twice the speed",
          "Half the force, and twice the speed",
          "Twice the force, but half the speed",
          "The same force, but half the speed",
        ],
        answer: 2,
        because:
          "$F = pA$ doubles. The same oil has to fill a wider cylinder, so $v = q/A$ is halved. The power stays the same.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Name three devices, and describe one with a drawing, step by step from the current to the movement.",
          cue: "write:1",
        },
        {
          say: "For a motor, give the two constants that join both sides.",
          cue: "write:2",
        },
        {
          say: "Then the equation of the circuit, and that of the shaft.",
          cue: "write:4",
        },
        {
          say: "For a cylinder, write that the flow gives the speed, and the pressure gives the force.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const kb = rand.of([0.05, 0.1, 0.2]);
    const ra = rand.of([1, 2, 4]);
    const amps = rand.of([1.5, 2, 3]);
    const speed = rand.of([80, 100, 150]);
    const supply = tidy(kb * speed + ra * amps);
    const area = rand.of([20, 40, 50]);
    const litres = rand.of([6, 12, 30]);
    const bar = rand.of([60, 100, 150]);
    const gain = rand.of([0.2, 0.4, 0.5]);
    const open = rand.of([1, 2, 4]);
    return [
      number(
        `A DC motor with $R_a = ${ra}$ Ω and $K_b = ${kb}$ V s/rad runs at ${supply} V. It turns steadily at ${speed} rad/s. How big is its current in A?`,
        amps,
        "A",
        `$V_b = ${kb} \\times ${speed} = ${tidy(kb * speed)}$ V. Then $i_a = \\dfrac{${supply} - ${tidy(kb * speed)}}{${ra}} = ${amps}$ A.`,
      ),
      number(
        `A motor has $K_t = ${kb}$ N m/A and takes ${amps} A. How big is its torque in N m?`,
        kb * amps,
        "N m",
        `$T = K_t i_a = ${kb} \\times ${amps} = ${tidy(kb * amps)}$ N m.`,
      ),
      number(
        `Oil flows into a cylinder with ${litres} litres per minute. The piston has an area of ${area} cm². How fast does it move, in cm/s?`,
        (litres * 1000) / 60 / area,
        "cm/s",
        `${litres} l/min are $\\dfrac{${litres * 1000}}{60} = ${tidy((litres * 1000) / 60)}$ cm³/s. So $v = \\dfrac{q}{A} = \\dfrac{${tidy((litres * 1000) / 60)}}{${area}} = ${tidy((litres * 1000) / 60 / area)}$ cm/s.`,
      ),
      number(
        `The oil on one side of a piston of ${area} cm² has ${bar} bar more than on the other side. How big is the force in kN? One bar is 10 N/cm².`,
        (bar * 10 * area) / 1000,
        "kN",
        `$F = \\Delta p\\,A = ${bar * 10} \\times ${area} = ${bar * 10 * area}$ N $= ${tidy((bar * 10 * area) / 1000)}$ kN.`,
      ),
      number(
        `A valve lets ${gain} l/s through for each millimetre of opening. It is ${open} mm open, and the piston has 100 cm². How fast does the piston move, in cm/s?`,
        (gain * open * 1000) / 100,
        "cm/s",
        `$q = Kx = ${gain} \\times ${open} = ${tidy(gain * open)}$ l/s $= ${tidy(gain * open * 1000)}$ cm³/s. Divided by 100 cm², this is ${tidy((gain * open * 1000) / 100)} cm/s.`,
      ),
      sort(
        rand,
        "Does this device turn electricity into movement, or movement into electricity?",
        {
          "Into movement": ["Motor", "Relay", "Solenoid", "Loudspeaker"],
          "Into electricity": ["Generator", "Moving-coil microphone"],
        },
        "All of them have a coil and a magnetic field. The direction of the energy differs.",
      ),
      order(
        rand,
        "How does a relay switch on a lamp? Put the steps in order.",
        [
          "A small current flows through the coil",
          "The iron core becomes a magnet",
          "The core pulls the lever",
          "The contact closes",
          "The strong current of the lamp flows",
        ],
        "The two circuits never touch each other. Only the lever joins them.",
      ),
      choice(
        rand,
        "The spool of a hydraulic valve is moved by 2 mm and left there. What does the piston do?",
        [
          "It moves on with a constant speed until its end",
          "It moves by 2 mm and then stops",
          "It moves faster and faster until its end",
          "It moves away and then comes back",
        ],
        "The opening sets the flow, and the flow sets the speed. To stop the piston, the valve has to close again.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Name three devices that turn electrical energy into movement. Draw one of them, and explain step by step how it works.",
      guide: [
        [1, "Three devices, such as a motor, a relay and a solenoid"],
        [
          1,
          "A drawing of one, such as a relay with coil, core, lever and contact",
        ],
        [
          1,
          "Relay: the current makes the core a magnet, it pulls the lever, and the contact closes. Without current, a spring opens it. For a motor: $F = BiL$ on the sides of the coil makes a torque, and the commutator keeps its direction",
        ],
      ],
      figure: {
        label: "A relay with its coil, core, lever and contact.",
        draw: [
          relay,
          path("M94 150L370 112M94 143L370 105V112"),
          dot(364, 120),
        ],
      },
    }),
    (rand) => {
      const k = rand.of([0.1, 0.2]);
      const x = rand.of([2, 3]);
      const area = rand.of([25, 50]);
      const bar = rand.of([80, 120]);
      const q = k * x;
      return {
        ask: `A valve with a spool controls a hydraulic cylinder that moves a mass m against friction c. (i) Derive the relation between the opening x and the position y of the piston, for a light load. (ii) Write the equation of the forces. (iii) The valve gives ${k} l/s for each millimetre, it is ${x} mm open, and the piston has ${area} cm². How fast does it move? (iv) How big is the force at a pressure difference of ${bar} bar?`,
        guide: [
          [
            1.5,
            "$q = Kx$ and $q = A\\,\\dfrac{dy}{dt}$, so $\\dfrac{dy}{dt} = \\dfrac{K}{A}\\,x$ and $y = \\dfrac{K}{A}\\int x\\,dt$",
          ],
          [
            1.5,
            "$(p_1 - p_2)A = m\\,\\dfrac{d^2y}{dt^2} + c\\,\\dfrac{dy}{dt}$",
          ],
          [
            1,
            `$q = ${k} \\times ${x} = ${tidy(q)}$ l/s $= ${tidy(q * 1000)}$ cm³/s, so $v = \\dfrac{${tidy(q * 1000)}}{${area}} = ${tidy((q * 1000) / area)}$ cm/s`,
          ],
          [
            1,
            `$F = ${bar * 10}\\ \\text{N/cm}^2 \\times ${area}\\ \\text{cm}^2 = ${tidy((bar * 10 * area) / 1000)}$ kN`,
          ],
        ],
        figure: {
          label: "A valve with a spool over a cylinder with a piston.",
          draw: hydraulic(),
        },
      };
    },
  ],
  past: {
    test: [],
    final: ["bce9e63c-b7b4-4eea-b1e1-6cd86839e7a2"],
  },
};
export default lesson;
