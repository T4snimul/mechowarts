import { arrow, circle, dot, line, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { charge, tidy } from "./parts-phy-a";

const K = 9e9;

/** Two charged plates with a uniform field pointing down. */
const uniform = [
  line(180, 120, 500, 120, { part: "plates" }),
  line(180, 300, 500, 300, { part: "plates" }),
  path("M340 85v16M332 93h16", { part: "plates" }),
  path("M332 326h16", { part: "plates" }),
  arrow(230, 142, 230, 280, { part: "field", tone: "action" }),
  arrow(340, 142, 340, 280, { part: "field", tone: "action" }),
  arrow(450, 142, 450, 280, { part: "field", tone: "action" }),
  charge(285, 262, true, { part: "push", only: true }, 15),
  arrow(285, 238, 285, 168, { part: "push", only: true }),
  text(530, 120, "high V", { part: "plates", at: "start" }),
  text(530, 300, "low V", { part: "plates", at: "start" }),
  path("M150 124V296M142 136L150 124L158 136M142 284L150 296L158 284", {
    part: "plates",
  }),
  text(124, 210, "d", { part: "plates", at: "end" }),
];

/** A point charge with two equipotential circles and radial field arrows. */
const radial = [
  circle(340, 200, 70, [], { part: "equip", dashed: true }),
  circle(340, 200, 140, [], { part: "equip", dashed: true }),
  charge(340, 200, true, { part: "source" }),
  [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ].map(([x, y]) =>
    arrow(340 + 20 * x, 200 + 20 * y, 340 + 122 * x, 200 + 122 * y, {
      part: "field",
      tone: "action",
    }),
  ),
  line(358, 200, 480, 200, { part: "equip" }),
  text(445, 172, "r", { part: "equip" }),
  text(296, 198, "Q", { part: "source" }),
];

const lesson: Lesson = {
  id: "potential-energy",
  course: "Phy 1127",
  title: "Electric potential and potential energy",
  topics: ["Electric potential", "Electric potential energy"],
  asked:
    "The bank has no question of this course. From the syllabus, expect definitions of potential and potential energy, and one numerical for 2 to 5 marks.",
  recap: "write",
  stages: {
    uniform: {
      label:
        "Two horizontal plates, the top one at high potential and the bottom at low potential, a distance d apart. Three field arrows point down.",
      draw: uniform,
    },
    radial: {
      label:
        "A positive point charge Q with two dashed equipotential circles round it. Field arrows point radially outward.",
      draw: radial,
    },
    write: {
      steps: [
        "Mark the charges and the point where you want $V$",
        "Find each distance from a charge to that point",
        "$V = \\sum kq_i/r_i$, with the sign of each charge",
        "Then $U = qV$ for a test charge placed there",
        "Check the sign: like charges give positive $U$",
      ],
    },
  },
  scenes: [
    {
      id: "work",
      title: "Work and potential",
      lines: [
        {
          say: "Push a positive charge against the electric field, from the negative plate to the positive plate. You do work on it.",
          cue: "uniform:plates,push",
          formula: "W = q\\Delta V",
        },
        {
          say: "The work per unit charge is the potential difference. One volt is one joule per coulomb.",
          cue: "uniform:plates,field",
          formula: "V = \\dfrac{W}{q}",
        },
        {
          say: "A battery of twelve volts gives twelve joules to every coulomb it moves from its negative side to its positive side.",
          cue: "uniform",
          formula: "1\\text{ V} = 1\\text{ J/C}",
        },
        {
          say: "Potential is a scalar. It has a sign, positive near positive charges and negative near negative ones, but no direction.",
          cue: "uniform:plates",
          formula: "",
        },
      ],
      stop: {
        question:
          "A battery moves 3.0 C from its negative terminal to its positive terminal at 12 V. How much work is done on the charge?",
        say: "A battery moves three coulombs from its negative terminal to its positive terminal at twelve volts. How much work is done on the charge?",
        choices: ["36 J", "4.0 J", "0.25 J", "12 J"],
        answer: 0,
        because: "$W = qV = 3.0 \\times 12 = 36$ J.",
      },
    },
    {
      id: "point",
      title: "Potential of a point charge",
      lines: [
        {
          say: "Around a point charge Q the field points out, and the equipotential surfaces are spheres round it.",
          cue: "radial:field,equip",
          formula: "V = k\\dfrac{Q}{r}",
        },
        {
          say: "Potential falls as one over r, not one over r squared. It is zero at infinity, where we choose our zero.",
          cue: "radial:equip",
          formula: "V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}",
        },
        {
          say: "The potential energy of a second charge q there is q times V. For two charges it is k q one q two over r.",
          cue: "radial",
          formula: "U = qV = k\\dfrac{q_1q_2}{r}",
        },
        {
          say: "Because potential is a scalar, add the potentials of several charges as plain numbers, keeping each sign.",
          cue: "radial",
          formula: "V = \\sum_i k\\dfrac{q_i}{r_i}",
        },
        {
          say: "Like charges have positive potential energy and push apart. Unlike charges have negative energy and are held together.",
          cue: "radial:source",
          formula: "",
        },
      ],
      stop: {
        question:
          "What is the electric potential at 30 cm from a $+4.0$ μC point charge?",
        say: "What is the electric potential at thirty centimetres from a positive four microcoulomb point charge?",
        choices: [
          "$1.2 \\times 10^5$ V",
          "$3.6 \\times 10^5$ V",
          "$1.2 \\times 10^4$ V",
          "$4.0 \\times 10^5$ V",
        ],
        answer: 0,
        because:
          "$V = kQ/r = 9 \\times 10^9 \\times 4.0 \\times 10^{-6}/0.30 = 1.2 \\times 10^5$ V. It falls as $1/r$, not $1/r^2$.",
      },
    },
    {
      id: "field",
      title: "Field, distance and energy",
      lines: [
        {
          say: "Take the potential difference between two plates d apart. The field is the voltage over the distance.",
          cue: "uniform:plates,field",
          formula: "E = \\dfrac{V}{d}",
        },
        {
          say: "Equipotential surfaces are always perpendicular to the field lines. Moving along one takes no work.",
          cue: "radial:equip,field",
          formula: "W = 0\\;\\text{along an equipotential}",
        },
        {
          say: "In general the field points from high potential to low potential, and its size is the fall of potential per metre.",
          cue: "uniform:field",
          formula: "E = -\\dfrac{dV}{dr}",
        },
        {
          say: "An electron volt is the energy gained by one electron through one volt. It is about one point six times ten to the minus nineteen joules.",
          cue: "uniform",
          formula: "1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J}",
        },
      ],
      stop: {
        question:
          "Two plates 2.0 mm apart have a potential difference of 100 V. What is the field between them?",
        say: "Two plates two millimetres apart have a potential difference of one hundred volts. What is the field between them?",
        choices: ["50 kV/m", "200 kV/m", "5.0 kV/m", "0.05 kV/m"],
        answer: 0,
        because: "$E = V/d = 100/0.002 = 5.0 \\times 10^4$ V/m $= 50$ kV/m.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "In an exam, sketch the charges and mark the point where you want the potential.",
          cue: "write:1",
        },
        {
          say: "Write the distance from each charge to that point, in metres.",
          cue: "write:2",
        },
        {
          say: "Add the potentials kq over r as numbers, with the sign of each charge.",
          cue: "write:3",
        },
        {
          say: "For potential energy, multiply the potential by the charge placed there.",
          cue: "write:4",
        },
        {
          say: "Check the sign. Two like charges have positive energy, and unlike charges have negative energy.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const q = rand.of([2, 4, 5, 8]);
    const dv = rand.of([100, 200, 250, 400]);
    const work = q * 1e-6 * dv;
    const qp = rand.of([2, 3, 4, 5]);
    const r = rand.of([10, 20, 30, 50]);
    const vp = (K * qp * 1e-6) / (r / 100);
    const q1 = rand.of([2, 3, 4]);
    const q2 = rand.of([2, 3, 4]);
    const r2 = rand.of([10, 20, 30]);
    const u = (K * q1 * 1e-6 * q2 * 1e-6) / (r2 / 100);
    const v = rand.of([100, 200, 300, 400]);
    const d = rand.of([2, 4, 5]);
    const field = v / d;
    const qm = rand.of([1, 2, 4]);
    const drop = rand.of([4, 6, 8]);
    return [
      number(
        `A charge of $+${q}$ μC is brought slowly to a point where the potential is ${dv} V higher. How much work must be done on it, in mJ?`,
        tidy(work * 1000, 2),
        "mJ",
        `$W = q\\Delta V = ${q} \\times 10^{-6} \\times ${dv} = ${tidy(work * 1000, 2)}$ mJ.`,
      ),
      number(
        `What is the potential at ${r} cm from a $+${qp}$ μC point charge, in kV?`,
        tidy(vp / 1000, 2),
        "kV",
        `$V = kq/r = 9 \\times 10^9 \\times ${qp} \\times 10^{-6}/${r / 100} = ${tidy(vp / 1000, 2)}$ kV.`,
      ),
      number(
        `Two point charges of ${q1} μC and ${q2} μC are ${r2} cm apart. What is their electric potential energy, in J?`,
        tidy(u, 3),
        "J",
        `$U = kq_1q_2/r = 9 \\times 10^9 \\times ${q1} \\times 10^{-6} \\times ${q2} \\times 10^{-6}/${r2 / 100} = ${tidy(u, 3)}$ J.`,
      ),
      number(
        `Two parallel plates ${d} mm apart have a potential difference of ${v} V. What is the electric field between them, in kV/m?`,
        tidy(field, 2),
        "kV/m",
        `$E = V/d = ${v}/(${d} \\times 10^{-3})$ V/m $= ${tidy(field, 2)}$ kV/m.`,
      ),
      choice(
        rand,
        `A charge of $+${qm}$ μC moves from a point at ${drop + 4} V to a point at 4.0 V. How much work does the electric field do on it?`,
        [
          `$+${qm * drop}$ μJ`,
          `$-${qm * drop}$ μJ`,
          `$+${qm * (drop + 4)}$ μJ`,
          "Zero",
        ],
        "Work by the field is $q(V_{start} - V_{end}) = " +
          qm +
          " \\times 10^{-6} \\times " +
          drop +
          " = " +
          qm * drop +
          "$ μJ. The charge falls to a lower potential, so the field does positive work.",
      ),
      order(
        rand,
        "Put the steps to find the potential at a point in order.",
        [
          "Mark each charge and its distance to the point",
          "Write each potential $kq_i/r_i$ with its sign",
          "Add the potentials as plain numbers",
          "Multiply by a test charge if energy is asked",
        ],
        "Potential is a scalar, so you add the contributions directly, keeping the sign of each source charge.",
      ),
      sort(
        rand,
        "Is each item a property of potential or of potential energy?",
        {
          "Electric potential": [
            "Measured in volts",
            "Is the same for any charge placed at the point",
          ],
          "Potential energy": [
            "Measured in joules",
            "Depends on the charge placed at the point",
          ],
        },
        "Potential is energy per unit charge at a point. Potential energy belongs to a charge placed at that point.",
      ),
    ];
  },
  written: [
    (rand) => {
      const q1 = rand.of([4, 5, 6]);
      const q2 = rand.of([1, 2, 3]);
      const d = rand.of([0.2, 0.4, 0.5, 0.6]);
      const r = d / 2;
      const v = (K * (q1 - q2) * 1e-6) / r;
      const q = rand.of([1, 2]);
      const w = q * 1e-6 * v;
      return {
        ask: `Two point charges, $+${q1}.0$ μC and $-${q2}.0$ μC, are placed ${d} m apart in air. Find the electric potential at the midpoint between them. How much work is needed to bring a $+${q}.0$ μC charge from infinity to that midpoint?`,
        guide: [
          [
            1,
            "Both charges are at distance $r = " + r + "$ m from the midpoint",
          ],
          [1, "$V = kq_1/r + kq_2/r$, with the sign of each charge"],
          [
            1,
            "$V = \\dfrac{9 \\times 10^9 \\times " +
              (q1 - q2) +
              " \\times 10^{-6}}{" +
              r +
              "} = " +
              tidy(v, 1) +
              "$ V",
          ],
          [1, "Work to bring a charge $q$ from infinity: $W = qV$"],
          [
            1,
            "$W = " +
              q +
              " \\times 10^{-6} \\times " +
              tidy(v, 1) +
              " = " +
              tidy(w, 4) +
              "$ J",
          ],
          [1, "The sign is positive, so an outside agent must do this work"],
        ],
        figure: {
          label: "Two charges on a line with the midpoint between them.",
          draw: [
            charge(180, 190, true, { part: "a" }),
            charge(460, 190, false, { part: "b" }),
            path("M198 190H442", { dashed: true }),
            dot(320, 190),
            text(320, 146, "midpoint"),
            text(250, 226, "r"),
            text(390, 226, "r"),
            text(180, 146, "q_1"),
            text(460, 146, "q_2"),
          ],
        },
      };
    },
    () => ({
      ask: "Define electric potential and electric potential energy. Show that the potential of a point charge is $V = kQ/r$, and explain the relation between potential and the electric field.",
      guide: [
        [
          1,
          "Electric potential at a point is the work done per unit positive charge to bring it from infinity to that point",
        ],
        [
          1,
          "Potential energy is the work done to bring a charge $q$ from infinity to that point: $U = qV$",
        ],
        [
          1,
          "For a point charge, the work for unit charge is $W/q = -\\int_\\infty^r (kQ/x^2)\\,dx = kQ/r$",
        ],
        [
          1,
          "The result depends only on the distance, so equipotential surfaces are spheres round the charge",
        ],
        [
          1,
          "Field is the negative gradient of potential: $E = -dV/dr$, and it points from high to low potential",
        ],
        [
          1,
          "Along an equipotential surface $dV = 0$, so no work is done and the field is perpendicular to it",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
