import {
  arrow,
  box,
  dot,
  graph,
  line,
  path,
  placeIn,
  resistor,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery } from "../eee-2187/parts-diodes";
import { tidy } from "../phy-1127/parts-phy1127-c";
import { label, needle } from "./parts-phy1127-c";

/** Our galvanometer, its shunt, and 0.5 µA for each division. */
const [COIL, SHUNT] = [95, 0.5];
const divisions = (series: number, extra: number) => {
  const inner = (series * SHUNT) / (series + SHUNT);
  const volts = (2 * SHUNT) / (series + SHUNT);
  return (volts / (inner + COIL + extra) / 0.5) * 1e6;
};

const circuit: Draw = [
  battery(60, 70, 260, "E", { down: true, other: true, part: "supply" }),
  line(60, 70, 100, 70, { part: "supply" }),
  box(100, 46, 48, 48, "K", { part: "k" }),
  resistor(148, 70, 232, "R", { part: "series" }),
  resistor(380, 70, 260, "S", { down: true, part: "shunt" }),
  dot(380, 70, { part: "shunt" }),
  dot(380, 330, { part: "shunt" }),
  resistor(380, 70, 220, "R_1", { part: "extra", tone: "action" }),
  line(600, 70, 600, 166, { part: "coil" }),
  needle(600, 200, 34, 0.5, { part: "coil" }),
  line(600, 234, 600, 330, { part: "coil" }),
  text(548, 200, "G", { part: "coil" }),
  line(60, 330, 380, 330, { part: "supply" }),
  line(380, 330, 600, 330, { part: "coil" }),
  arrow(348, 130, 348, 270, { part: "most", only: true, tone: "action" }),
  text(330, 200, "nearly all", {
    part: "most",
    only: true,
    tone: "action",
    at: "end",
  }),
  arrow(450, 300, 410, 300, { part: "little", only: true, tone: "action" }),
  text(466, 300, "a little", {
    part: "little",
    only: true,
    tone: "action",
    at: "start",
  }),
];

const plot: Graph = {
  at: [80, 40, 500, 310],
  x: [0, 260],
  y: [0, 24],
  xName: "R_1 (Ω)",
  yName: "deflection",
  xMarks: [
    [95.5, "95.5"],
    [200, "200"],
  ],
  yMarks: [
    [10.45, "half"],
    [20.9, "full"],
  ],
};
const at = placeIn(plot);

const lesson: Lesson = {
  id: "lab-galvanometer",
  course: "Phy 1128",
  title: "Coil resistance by half deflection",
  topics: [
    "To determine the resistance of a galvanometer coil by the half deflection method",
  ],
  asked:
    "It is the sixth experiment of the present list. An older lab quiz asked for the circuit, the parts of a galvanometer, and why the shunt is so small.",
  recap: "board",
  stages: {
    inside: {
      label:
        "Inside a galvanometer: a coil hangs between the poles N and S of a magnet. A small current turns the coil and the pointer on it, and a spring turns it back.",
      draw: [
        path("M120 130h140q-34 90 0 180h-140z", { part: "magnet" }),
        path("M560 130h-140q34 90 0 180h140z", { part: "magnet" }),
        text(180, 220, "N", { part: "magnet" }),
        text(500, 220, "S", { part: "magnet" }),
        path("M288 160L392 150V282L288 292z", { part: "coil", tone: "action" }),
        path("M300 169L380 161V272L300 280z", { part: "coil", tone: "action" }),
        path("M340 156V60M340 286v44", { part: "pointer" }),
        path("M340 156L396 44", { part: "pointer", tone: "action" }),
        path("M340 330c30 0 30 20 0 20c-22 0 -22 -13 0 -13c13 0 13 8 0 8", {
          part: "spring",
        }),
        label(384, 344, "spring", "spring"),
        text(276, 40, "zero", { part: "pointer", at: "end" }),
        path("M296 48A112 112 0 0 1 430 90", { part: "pointer" }),
        text(230, 344, "coil", { part: "coil", tone: "action" }),
        line(256, 330, 290, 296, { part: "coil", tone: "soft" }),
      ],
    },
    circuit: {
      label:
        "The circuit. A battery E, a commutator K and a large resistance R feed a small shunt S. Beside the shunt lie the resistance box R one and the galvanometer G, in series.",
      draw: circuit,
    },
    halves: {
      label:
        "The same galvanometer twice. With R one at zero the pointer stands at 20 divisions. With R one equal to G it stands at 10.",
      draw: [
        needle(180, 210, 110, 1, { part: "full" }),
        text(180, 350, "R_1 = 0", { part: "full" }),
        text(180, 68, "full", { part: "full" }),
        needle(500, 210, 110, 0.5, { part: "half" }),
        text(500, 350, "R_1 = G", { part: "half" }),
        text(500, 68, "half", { part: "half" }),
      ],
    },
    graph: {
      label:
        "The deflection against R one. It starts at the full value and falls along a curve. At 95.5 ohms it is half.",
      draw: [
        graph({
          ...plot,
          curves: [
            {
              f: (ohms) => divisions(1000, ohms),
              to: 250,
              part: "curve",
              tone: "action",
            },
          ],
        }),
        path(`M${at(0, 10.45).join(" ")}H${at(95.5, 0)[0]}V${at(0, 0)[1]}`, {
          part: "half",
          dashed: true,
        }),
        dot(...at(95.5, 10.45), { part: "half", tone: "action" }),
      ],
    },
    steps: {
      steps: [
        "Shunt $S$ small, $R$ large, $R_1$ at zero",
        "Close the key, lower $R$ until the pointer is far out",
        "Read the deflection",
        "Raise $R_1$ until it is exactly half",
        "Read $R_1$, reverse the current, do it again",
        "Take other values of $R$, and the mean",
      ],
    },
    table: {
      head: ["$R$ (Ω)", "Full", "Half", "$R_1$ (Ω)"],
      rows: (
        [
          [1000, 92],
          [1200, 99],
          [1500, 95],
        ] as const
      ).map(([ohms, box]) => [
        String(ohms),
        divisions(ohms, 0).toFixed(1),
        (divisions(ohms, 0) / 2).toFixed(1),
        String(box),
      ]),
    },
    board: {
      points: [
        "$R_1$ in series with $G$, both across the shunt $S$",
        "Half the current: resistance doubled, so $G = R_1$",
        "The lab sheet uses that. Closer: $G \\approx R_1 - S$",
        "$S$ very small: its voltage stays the same",
        "$R$ never zero, or the coil burns",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "A meter with a secret",
      lines: [
        {
          say: "A galvanometer shows very small currents. Its coil hangs in the field of a magnet, and a current turns it.",
          cue: "inside:magnet,coil,pointer",
        },
        {
          say: "A spring turns it back. So the pointer moves twice as far for twice the current.",
          cue: "inside:spring,pointer",
          formula: "\\theta \\propto I",
        },
        {
          say: "The coil is a long thin wire, so it has a resistance. To build an ammeter or a voltmeter from it, you have to know this G.",
          text: "The coil is a long thin wire, so it has a resistance. To build an ammeter or a voltmeter from it, you have to know this $G$.",
          cue: "inside:coil",
        },
        {
          say: "Here is the trick. Put a known resistance in series, and turn it up until the pointer falls to half.",
          cue: "halves:full,half",
        },
        {
          say: "Half the current at the same voltage means twice the resistance. So the box now has as much as the coil.",
          cue: "halves:half",
          formula: "R_1 = G",
        },
      ],
      stop: {
        question:
          "The deflection falls from 24 to 12 divisions when $R_1$ is 80 Ω. What would you see at $R_1 = 160$ Ω?",
        say: "The pointer falls from twenty four to twelve divisions when the box has eighty ohms. What would you see with twice that resistance?",
        choices: ["6 divisions", "8 divisions", "0 divisions", "12 divisions"],
        answer: 1,
        because:
          "$G = 80$ Ω. With 160 Ω more the total is 240 Ω, three times as much, so the pointer shows a third of 24.",
      },
    },
    {
      id: "circuit",
      title: "Why there is a shunt",
      lines: [
        {
          say: "The trick needs a voltage that stays the same. That is the job of the shunt S, a very small resistance.",
          cue: "circuit:shunt",
          formula: "",
        },
        {
          say: "The battery sends its current through the large R, and nearly all of it goes through S.",
          cue: "circuit:supply,series,shunt,most",
        },
        {
          say: "Only a little flows through the coil. If you change the box, the voltage across S hardly notices.",
          cue: "circuit:extra,coil,little",
        },
        {
          say: "Now write the coil current twice, first without the box, then with it. This is where the half comes from.",
          cue: "circuit:extra,coil,shunt",
          formula: "\\dfrac{V}{G + R_1} = \\dfrac{1}{2}\\cdot\\dfrac{V}{G}",
        },
        {
          say: "The lab sheet takes G as equal to R one. Look closely, and the shunt lies in the way of the coil current too. So the box shows G plus S.",
          text: "The lab sheet takes $G = R_1$. Look closely, and the shunt lies in the way of the coil current too. So the box shows $G + S$.",
          cue: "circuit:shunt,extra,coil",
          formula: "G \\approx R_1 \\qquad \\text{closer: } R_1 - S",
        },
      ],
      stop: {
        question: "Why must the shunt be so small?",
        choices: [
          "So that the voltage across it doesn't change with $R_1$",
          "So that the battery lives longer",
          "So that more current flows through the coil",
          "So that the pointer moves faster",
        ],
        answer: 0,
        because:
          "$S$ is much smaller than $G$. So the branch of the coil takes almost no current, and changing it leaves the voltage as it was.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "Start with a large R and a small S. Then lower R, until the pointer goes far out, but stays on the scale.",
          cue: "steps:2",
          formula: "",
        },
        {
          say: "R must never be zero. The coil is made for millionths of an ampere, and would burn.",
          cue: "circuit:series,coil",
        },
        {
          say: "Raise the box until the pointer shows exactly half. Half a division more or less is already nine ohms, so read with care.",
          cue: "graph:curve,half",
        },
        {
          say: "The commutator K turns the current around. Read on both sides, because the zero of the pointer may be a little off.",
          cue: "circuit:k,coil",
        },
        {
          say: "Three readings give a mean of ninety five point three ohms. Write this as G on the lab sheet. Without the half ohm of the shunt it is a little closer.",
          text: "Three readings give a mean of 95.3 Ω. Write this as $G$ on the lab sheet. Without the 0.5 Ω of the shunt it is a little closer.",
          cue: "table",
          formula: "G = 95.3\\ \\Omega \\qquad \\text{closer: } 94.8\\ \\Omega",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Draw the circuit without looking. The box is in series with the coil, and the shunt lies across both.",
          cue: "board:1",
        },
        {
          say: "Show in two lines why half the deflection means the same resistance.",
          cue: "board:2",
        },
        {
          say: "Then say what S and R are for, and how a galvanometer works.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const box = rand.of([64, 82, 96, 110]);
    const shunt = rand.of([0.2, 0.5]);
    const coil = rand.of([60, 80, 100]);
    const full = rand.of([24, 30]);
    const times = rand.of([2, 3, 4]);
    const [milli, small] = rand.of([
      [100, 1],
      [200, 2],
      [500, 5],
    ]);
    const volts = rand.of([5, 10]);
    const away = (coil * small) / (milli - small);
    return [
      number(
        `The shunt has ${shunt} Ω, and the pointer falls to half at $R_1 = ${box}$ Ω. $R$ is very large. What is $G$, when you also correct for the shunt?`,
        box - shunt,
        "Ω",
        `$G \\approx R_1 - S = ${box} - ${shunt} = ${tidy(box - shunt)}$ Ω. The lab sheet leaves the small shunt out and writes $G = R_1 = ${box}$ Ω.`,
        0.2,
      ),
      number(
        `A coil has $G = ${coil}$ Ω and shows ${full} divisions at $R_1 = 0$. The voltage stays the same. How many divisions does it show at $R_1 = ${coil * (times - 1)}$ Ω?`,
        full / times,
        "divisions",
        `The total resistance is $${coil} + ${coil * (times - 1)} = ${coil * times}$ Ω, ${times} times as much. So $${full}/${times} = ${tidy(full / times)}$.`,
      ),
      number(
        `The coil has ${coil} Ω and full deflection at ${small} mA. Which shunt makes it an ammeter for ${milli} mA?`,
        away,
        "Ω",
        `${milli - small} mA have to go past the coil: $\\dfrac{${small} \\times ${coil}}{${milli - small}} = ${tidy(away, 3)}$ Ω.`,
      ),
      number(
        `The coil has ${coil} Ω and full deflection at 1 mA. Which resistance in series makes it a voltmeter for ${volts} V?`,
        volts * 1000 - coil,
        "Ω",
        `$\\dfrac{${volts}\\text{ V}}{1\\text{ mA}} = ${volts * 1000}$ Ω in all. The coil has ${coil} Ω of them, so ${volts * 1000 - coil} Ω are missing.`,
        0.4,
      ),
      sort(
        rand,
        "Large or small?",
        {
          Large: ["The series resistance $R$", "The resistance of a voltmeter"],
          Small: ["The shunt $S$", "The resistance of an ammeter"],
        },
        "$R$ protects the coil, and $S$ keeps the voltage steady. A voltmeter must take little current, an ammeter must take little voltage.",
      ),
      choice(
        rand,
        "You forget to change the zero, and the pointer rests one division to the right of it. What helps?",
        [
          "Reading in both directions of the current",
          "A larger shunt",
          "Waiting until the pointer is warm",
          "A second battery in series",
        ],
        "With the current one way the reading is too large by one, and the other way too small by one. The mean is right.",
      ),
      order(
        rand,
        "One reading: put it in order.",
        [
          "Set $R$ large and $R_1$ to zero",
          "Close the key",
          "Lower $R$ until the deflection is large",
          "Raise $R_1$ until the deflection is half",
          "Write down $R_1$",
        ],
        "The large $R$ comes before the key, because it protects the coil from the first moment on.",
      ),
    ];
  },
  viva: [
    {
      ask: "How does a galvanometer work?",
      say: "A coil hangs in the field of a magnet. A current through it gives a turning force, and a spring holds against it. So the angle grows with the current.",
    },
    {
      ask: "Why is the deflection a measure of the current?",
      say: "The poles are curved, so the field always lies in the plane of the coil. The turning force is then $NBIA$, and it goes evenly with $I$.",
    },
    {
      ask: "What is a shunt?",
      say: "A small resistance in parallel with a meter. It takes most of the current past it.",
    },
    {
      ask: "Why is the method called half deflection?",
      say: "We raise a series resistance until the pointer shows half. Then the resistance of the branch has doubled, so the box has as much as the coil.",
    },
    {
      ask: "Why must the shunt be small?",
      say: "So that the voltage across it stays the same when $R_1$ changes. Only then is half the current twice the resistance.",
    },
    {
      ask: "Which formula do you use, and is it exact?",
      say: "On the lab sheet $G = R_1$, because $S$ is very small. The exact one is $G = R_1 - \\dfrac{RS}{R+S}$, and with a large $R$ this is about $R_1 - S$.",
    },
    {
      ask: "Why must R never be zero?",
      say: "Then the full battery would lie across the coil. The current would be a thousand times too large, and the thin wire would burn.",
    },
    {
      ask: "Why do you reverse the current?",
      say: "The pointer may not rest exactly at zero. The mean of both directions removes this error.",
    },
    {
      ask: "How do you make an ammeter from a galvanometer?",
      say: "With a small shunt in parallel. For a voltmeter it is a large resistance in series.",
    },
    {
      ask: "Should the deflection be large or small?",
      say: "Large, but on the scale. Then an error of half a division counts less.",
    },
  ],
};
export default lesson;
