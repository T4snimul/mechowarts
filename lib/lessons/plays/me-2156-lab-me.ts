import { span, surface, tidy } from "@/data/lessons/me-2155/parts-statics";
import {
  beltRig,
  coilSpring,
  geneva,
  genevaAngle,
  hangingBar,
  pendulum,
  quickReturn,
  slipsAt,
  springScale,
  strokeAngles,
} from "@/data/lessons/me-2156/parts-lab-me";
import { box, circle, line, path, text } from "../draw";
import type { Play } from "../types";

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "lab-mechanisms": {
    knobs: [
      { id: "slots", name: "Slots", from: 3, to: 8, step: 1, start: 4 },
      {
        id: "crank",
        name: "Crank",
        unit: "°",
        from: 0,
        to: 720,
        step: 5,
        start: 0,
      },
    ],
    goals: [
      {
        ask: "Keep 4 slots, and turn the crank until the wheel has made one step and rests again.",
        hint: "The pin has to leave the slot. With four slots that takes a quarter turn of the crank.",
        done: ({ slots, crank }) =>
          slots === 4 &&
          crank < 360 &&
          Math.abs(genevaAngle(slots, crank).wheel - 90) < 0.5 &&
          !genevaAngle(slots, crank).moves,
      },
      {
        ask: "After two full turns of the crank, the wheel should have turned by 120°.",
        hint: "Two turns are two steps. So one step is 60°.",
        done: ({ slots, crank }) =>
          crank === 720 &&
          Math.abs(genevaAngle(slots, crank).wheel - 120) < 0.5,
      },
      {
        ask: "Now the wheel should move for more than 35% of each turn, so that it rests less.",
        hint: "Watch what it reads while you change the slots. More slots mean less rest.",
        done: ({ slots }) => slots >= 7,
      },
    ],
    show: ({ slots, crank }) => {
      const { wheel, moves } = genevaAngle(slots, crank);
      const share = (100 * (slots - 2)) / (2 * slots);
      return {
        label: `A Geneva wheel with ${slots} slots. The crank has turned by ${crank} degrees and the wheel by ${wheel.toFixed(0)}. The wheel ${moves ? "moves" : "rests"}.`,
        draw: [
          geneva([210, 200], 200, slots, crank),
          text(610, 200, moves ? "moves" : "rests", {
            tone: moves ? "action" : "ink",
          }),
        ],
        read: [
          ["Wheel turned", `${wheel.toFixed(0)}°`],
          ["Moves for", `${share.toFixed(1)}% of a turn`],
        ],
      };
    },
  },
  "lab-quick-return": {
    knobs: [
      {
        id: "r",
        name: "Crank length",
        unit: "mm",
        from: 20,
        to: 70,
        step: 5,
        start: 30,
      },
      {
        id: "turned",
        name: "Crank angle",
        unit: "°",
        from: 0,
        to: 360,
        step: 5,
        start: 60,
      },
    ],
    goals: [
      {
        ask: "The pivot is 100 mm below the crank. Make the cut take twice as long as the return.",
        hint: "Then the return has 120° and the cut 240°. The cosine of 60° is a half.",
        done: ({ r }) => r === 50,
      },
      {
        ask: "Keep this crank, and stop it where the cut ends.",
        hint: "The cut takes 240° of the turn. There the lever is as far to the right as it can go.",
        done: ({ r, turned }) => r === 50 && turned === 240,
      },
      {
        ask: "The job is longer now. Set a stroke of 240 mm, and look at the time ratio.",
        hint: "With this lever the stroke is four times the crank.",
        done: ({ r }) => r === 60,
      },
    ],
    show: ({ r, turned }) => {
      const { forward, back } = strokeAngles(r, 100);
      const now = turned % 360;
      const ends = now === 0 || Math.abs(now - forward) < 2.5;
      const state = ends ? "turns back" : now < forward ? "cuts" : "returns";
      return {
        label: `A slotted lever with a crank of ${r} mm. The cut takes ${forward.toFixed(0)} degrees and the return ${back.toFixed(0)}. The ram now ${state}.`,
        draw: [
          quickReturn([200, 270], { r: r * 1.1, d: 110, l: 220, turned }),
          text(560, 290, state, {
            tone: state === "cuts" ? "action" : "ink",
          }),
          text(560, 330, `${turned}°`),
        ],
        read: [
          ["Cut to return", `${(forward / back).toFixed(2)} to 1`],
          ["Stroke", `${tidy(4 * r)} mm`],
        ],
      };
    },
  },
  "lab-belt-friction": {
    knobs: [
      {
        id: "lap",
        name: "Lap angle",
        unit: "°",
        from: 30,
        to: 180,
        step: 5,
        start: 45,
      },
      {
        id: "groove",
        name: "Groove",
        unit: "°",
        from: 30,
        to: 180,
        step: 5,
        start: 180,
      },
    ],
    goals: [
      {
        ask: "A flat belt with μ = 0.25 has a preload of 20 N. Its groove is 180°, so there is none. Let it slip only at 8 N or more.",
        hint: "The only thing left is the lap angle. Move the peg further around the pulley.",
        done: ({ lap, groove }) =>
          groove === 180 && slipsAt(20, 0.25, lap) >= 8,
      },
      {
        ask: "There is only room for 90° of contact. Still, hold 12 N.",
        hint: "Now press the belt into a groove. A sharper one grips harder.",
        done: ({ lap, groove }) =>
          lap === 90 && slipsAt(20, 0.25, lap, groove) >= 12,
      },
      {
        ask: "How near can you get to the preload? Hold more than 18.5 N.",
        hint: "Take the sharpest groove, and almost half a turn of contact. The full 20 N are never reached.",
        done: ({ lap, groove }) => slipsAt(20, 0.25, lap, groove) > 18.5,
      },
    ],
    show: ({ lap, groove }) => {
      const f = slipsAt(20, 0.25, lap, groove);
      const flat = groove === 180;
      const half = Math.min(62, 70 * Math.tan((groove * Math.PI) / 360));
      const deep = flat ? 0 : half / Math.tan((groove * Math.PI) / 360);
      return {
        label: `A belt touches a pulley over ${lap} degrees, ${flat ? "without a groove" : `in a groove of ${groove} degrees`}. With 20 newtons of preload it slips at ${f.toFixed(1)} newtons.`,
        draw: [
          beltRig([220, 150], 90, lap),
          path(
            `M480 150V90H${(560 - half).toFixed(1)}L560 ${(90 + deep).toFixed(1)}L${(560 + half).toFixed(1)} 90H640V150`,
          ),
          text(560, 192, flat ? "flat" : `${groove}°`),
          path(`M450 330V${(330 - f * 5).toFixed(1)}h50V330z`, {
            tone: "action",
            fill: true,
          }),
          path("M530 330V230h50V330z"),
          text(475, 362, `${f.toFixed(1)} N`, { tone: "action" }),
          text(576, 362, "20 N"),
        ],
        read: [
          ["Slips at", `${f.toFixed(1)} N`],
          ["Left for the peg", `${(20 - f).toFixed(1)} N`],
        ],
      };
    },
  },
  "lab-radius-gyration": {
    knobs: [
      {
        id: "y",
        name: "Place of the mass",
        unit: "m",
        from: 0.1,
        to: 0.95,
        step: 0.05,
        start: 0.3,
      },
      {
        id: "m",
        name: "Mass",
        unit: "kg",
        from: 0.5,
        to: 2,
        step: 0.5,
        start: 0.5,
      },
    ],
    goals: [
      {
        ask: "The bar weighs 1 kg. Clamp 0.5 kg on it, so that G lies 0.55 m below the pivot.",
        hint: "G is always between the mass and the middle of the bar. So the mass has to go below the middle.",
        done: ({ y, m }) =>
          m === 0.5 && Math.abs(pendulum(m, y).h - 0.55) < 0.005,
      },
      {
        ask: "Keep 0.5 kg, and make the radius of gyration as small as you can.",
        hint: "k gets small when all of the mass is close to G. Where is G of the bar alone?",
        done: ({ y, m }) => m === 0.5 && Math.abs(y - 0.5) < 0.01,
      },
      {
        ask: "Now make it quick: 20 swings in less than 28 s.",
        hint: "Take a heavier mass, and clamp it higher than the middle. Too close to the pivot, it does not help any more.",
        done: ({ y, m }) => pendulum(m, y).period * 20 < 28,
      },
    ],
    show: ({ y, m }) => {
      const { h, k, period } = pendulum(m, y);
      return {
        label: `A bar on a pivot with a mass of ${m} kilograms, ${y.toFixed(2)} metres below it. G lies ${h.toFixed(2)} metres below the pivot. Twenty swings take ${(20 * period).toFixed(1)} seconds.`,
        draw: [
          hangingBar([240, 40], 350, { m, y }),
          span(330, 40, 330, 40 + 350 * h, `h = ${h.toFixed(2)} m`, {
            tone: "action",
          }),
          text(176, 40 + 350 * h, "G", { tone: "action" }),
        ],
        read: [
          ["Time of 20 swings", `${(20 * period).toFixed(1)} s`],
          ["Radius of gyration", `${k.toFixed(3)} m`],
        ],
      };
    },
  },
  "lab-spring-scale": {
    knobs: [
      { id: "f", name: "Load", unit: "N", from: 0, to: 10, step: 1, start: 4 },
      {
        id: "d",
        name: "Wire",
        unit: "mm",
        from: 1.2,
        to: 2,
        step: 0.1,
        start: 1.5,
      },
      { id: "n", name: "Turns", from: 6, to: 24, step: 1, start: 18 },
    ],
    goals: [
      {
        ask: "The coils are 20 mm wide. Build a spring that stretches by about 50 mm with a load of 6 N.",
        hint: "This spring needs 120 N/m. It is too stiff now, so take a thinner wire or more turns.",
        done: ({ f, d, n }) =>
          f === 6 && Math.abs(6000 / springScale(d, n) - 50) <= 2,
      },
      {
        ask: "Go back to a wire of 1.5 mm. Now make the spring at least 400 N/m stiff.",
        hint: "Only the turns are left. Every turn gives a bit of the stretch.",
        done: ({ d, n }) =>
          Math.abs(d - 1.5) < 0.01 && springScale(d, n) >= 400,
      },
      {
        ask: "Use 24 turns, and get more than 800 N/m.",
        hint: "With so many turns, only the wire can do it. Its thickness counts with the fourth power.",
        done: ({ d, n }) => n === 24 && springScale(d, n) > 800,
      },
    ],
    show: ({ f, d, n }) => {
      const k = springScale(d, n);
      const x = (f * 1000) / k;
      const end = 230 + x;
      return {
        label: `A spring with ${n} turns of a wire of ${d.toFixed(1)} millimetres. A load of ${f} newtons stretches it by ${x.toFixed(1)} millimetres.`,
        draw: [
          surface(320, 30, 120, 30),
          coilSpring(220, 30, end - 30, n),
          box(188, end, 64, 44, f ? "F" : "", { tone: "action" }),
          x > 8
            ? [
                line(270, 230, 330, 230, { dashed: true }),
                line(270, end, 330, end, { dashed: true }),
                path(`M330 230V${end}`, { tone: "action" }),
              ]
            : [],
          text(350, 230 + x / 2, `x = ${x.toFixed(1)} mm`, {
            tone: "action",
            at: "start",
          }),
          circle(590, 90, 14 * d),
          text(590, 150, "wire"),
        ],
        read: [
          ["Scale k", `${k.toFixed(0)} N/m`],
          ["Stretch x", `${x.toFixed(1)} mm`],
        ],
      };
    },
  },
};
