import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { size, through, tidy, traced, type Point } from "./parts-phy1127-b";

/** A person: a head and shoulders, with the head at (x, y). */
const person = (x: number, y: number, part: string): Draw => [
  circle(x, y, 11, [], { part }),
  path(`M${x - 16} ${y + 34}q0 -20 16 -20t16 20`, { part }),
];
const room: Draw = [
  path("M40 40H640V370H40z", { part: "room" }),
  path("M40 320H170V370", { part: "room" }),
  path("M250 370L640 310", { part: "room", tone: "soft" }),
  person(110, 274, "speaker"),
  [310, 380, 450, 520, 590].map((x) =>
    person(x, 325 - (x - 250) * 0.154, x === 520 ? "listener" : "people"),
  ),
];
const [EAR_X, EAR_Y] = [508, 280];
const hall: Draw = [
  room,
  arrow(128, 270, EAR_X, EAR_Y, { part: "direct", tone: "action" }),
  // Mirror points at the ceiling and at the back wall.
  path("M128 266L313.2 40", { part: "echoes" }),
  arrow(313.2, 40, EAR_X, EAR_Y - 6, { part: "echoes" }),
  path("M128 262L506.5 40L640 118.3", { part: "echoes", dashed: true }),
  arrow(640, 118.3, 540, 176.9, { part: "echoes", dashed: true }),
  text(250, 246, "direct", { part: "direct", tone: "action" }),
  text(190, 88, "reflected", { part: "echoes" }),
];

const decayFrame: Graph = { at: [120, 40, 480, 300], x: [0, 3.6], y: [0, 100] };
const decayAt = placeIn(decayFrame);
const decay: Draw = [
  graph({
    ...decayFrame,
    xName: "t in s",
    yName: "level in dB",
    yMarks: [30, 90],
    xMarks: [1, 3],
    curves: [
      { f: (t) => 90 - 20 * t, to: 3.4, part: "long", tone: "action" },
      { f: (t) => 90 - 60 * t, to: 1.4, part: "short" },
    ],
  }),
  line(...decayAt(0, 30), ...decayAt(3.4, 30), {
    part: "sixty",
    dashed: true,
    tone: "soft",
  }),
  text(...decayAt(2, 66), "bare hall", {
    part: "long",
    tone: "action",
    at: "start",
  }),
  text(...decayAt(1.42, 14), "with curtains", { part: "short", at: "start" }),
  size(...decayAt(3.3, 30), ...decayAt(3.3, 90), "60", { part: "sixty" }),
];

// A round ceiling. What starts at one side of its centre meets at the other.
const [OX, OY, OR] = [340, 340, 310];
const FROM: Point = [270, 340];
const bounce = (degrees: number): Draw => {
  const a = (degrees * Math.PI) / 180;
  const hit: Point = [OX + OR * Math.cos(a), OY - OR * Math.sin(a)];
  const [dx, dy] = [hit[0] - FROM[0], hit[1] - FROM[1]];
  // The normal points to the centre of the ceiling.
  const [nx, ny] = [(OX - hit[0]) / OR, (OY - hit[1]) / OR];
  const along = dx * nx + dy * ny;
  const [rx, ry] = [dx - 2 * along * nx, dy - 2 * along * ny];
  const run = (OY - hit[1]) / ry;
  return [
    through([FROM, hit], { part: "rays" }),
    arrow(hit[0], hit[1], hit[0] + rx * run * 0.96, hit[1] + ry * run * 0.96, {
      part: "rays",
      tone: "action",
    }),
  ];
};
const dome: Draw = [
  traced((a) => [OX + OR * Math.cos(a), OY - OR * Math.sin(a)], 0, Math.PI, {
    part: "ceiling",
  }),
  path("M30 340V372H650V340", { part: "ceiling" }),
  [60, 75, 90, 105, 120].map(bounce),
  dot(...FROM, { part: "source" }),
  text(240, 340, "S", { part: "source" }),
  text(446, 340, "loud", { part: "focus", tone: "action", at: "start" }),
];

const lesson: Lesson = {
  id: "acoustics",
  course: "Phy 1127",
  title: "Room acoustics and Sabine's formula",
  topics: ["Sabine’s formula", "Architected acoustics."],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the reverberation time with Sabine's formula and a numerical, or the conditions of a good hall and its defects, for 4 to 6 marks.",
  recap: "write",
  stages: {
    hall: {
      label:
        "A hall cut open from the side, with a speaker at the left and listeners at the right. One listener gets the direct sound, one reflection from the ceiling, and later ones that bounced off the ceiling and the back wall.",
      draw: hall,
    },
    decay: {
      label:
        "The sound level after the source stops. In the bare hall it falls from 90 to 30 decibels in three seconds, with curtains in one second.",
      draw: decay,
    },
    materials: {
      head: ["Surface", "Share taken, $\\alpha$"],
      rows: [
        ["Open window", "1.00"],
        ["Plaster, concrete", "about 0.03"],
        ["Wood panels", "about 0.10"],
        ["Heavy curtain", "about 0.50"],
        ["One person", "about 0.5 m² in all"],
      ],
    },
    dome: {
      label:
        "A hall with a round ceiling. Sound from a point S left of the middle meets again, after the ceiling, in one place on the right.",
      draw: dome,
    },
    defects: {
      head: ["Fault", "Cause", "Cure"],
      rows: [
        ["Reverberation", "bare walls", "curtains"],
        ["Echo", "far wall", "absorb"],
        ["Focus", "round ceiling", "flat ceiling"],
        ["Noise", "street, fans", "double doors"],
      ],
    },
    write: {
      steps: [
        "Reverberation: sound that stays on by many reflections",
        "$T$: time in which the level falls by 60 dB, to $10^{-6}$",
        "$A = \\alpha_1S_1 + \\alpha_2S_2 + \\dots$ in m² (sabin)",
        "Sabine: $T = \\dfrac{0.161\\,V}{A}$ in metres and seconds",
        "Good hall: right $T$, loud everywhere, no echo, focus or noise",
      ],
    },
  },
  scenes: [
    {
      id: "stays",
      title: "Sound that stays",
      lines: [
        {
          say: "Clap once in an empty hall. The sound does not stop at once. It stays for a second or more.",
          cue: "hall:speaker,room",
        },
        {
          say: "Your ear gets the direct sound first. Then come the reflections from the ceiling and the walls, one after another, closer than you can tell apart.",
          cue: "hall:direct,echoes,listener",
        },
        {
          say: "This is reverberation. A little of it makes a voice full. Too much of it, and each word runs into the next.",
          cue: "hall:echoes,people,listener",
        },
        {
          say: "An echo is something else. It is one reflection that comes a tenth of a second later or more, so you hear it on its own.",
          cue: "hall:echoes,listener",
          formula: "2d = 340 \\times 0.1 \\;\\Rightarrow\\; d = 17\\text{ m}",
        },
      ],
    },
    {
      id: "time",
      title: "Reverberation time",
      lines: [
        {
          say: "To compare halls, switch off a source and measure the time until the sound has fallen by sixty decibels.",
          cue: "decay:long,sixty",
          formula: "\\dfrac{I}{I_0} = 10^{-6}",
        },
        {
          say: "That is one millionth of the intensity, about from loud music to a whisper. This hall needs three seconds.",
          cue: "decay:long,sixty",
        },
        {
          say: "With curtains, the same hall needs one second. For speech, about one second is good. For music it may be up to two.",
          cue: "decay:short,sixty",
        },
      ],
      stop: {
        question:
          "The reverberation time of a hall is 3 s. By how much has the level fallen after 1 s?",
        say: "The reverberation time of a hall is three seconds. By how much has the level fallen after one second?",
        choices: ["60 dB", "20 dB", "3 dB", "180 dB"],
        answer: 1,
        because:
          "In decibels, the level falls evenly: 60 dB in 3 s are 20 dB in each second.",
      },
    },
    {
      id: "sabine",
      title: "Sabine's formula",
      lines: [
        {
          say: "What decides this time? In a big hall, the sound runs longer between two walls. So the time grows with the volume V.",
          text: "What decides this time? In a big hall, the sound runs longer between two walls. So the time grows with the volume $V$.",
          cue: "hall:room,echoes",
          formula: "T \\propto V",
        },
        {
          say: "And every wall takes a share of the sound that hits it. This share is alpha. An open window takes everything.",
          text: "And every wall takes a share of the sound that hits it. This share is $\\alpha$. An open window takes everything.",
          cue: "materials",
          formula: "",
        },
        {
          say: "Multiply each surface by its share, and add. The sum A is the area of an open window that would take as much sound.",
          text: "Multiply each surface by its share, and add. The sum $A$ is the area of an open window that would take as much sound.",
          cue: "materials",
          formula: "A = \\alpha_1S_1 + \\alpha_2S_2 + \\dots",
        },
        {
          say: "In each moment, the room loses a fixed part of its sound energy. So the energy falls like a capacitor that runs empty.",
          cue: "decay:long,short",
          formula: "E = E_0\\,e^{-vAt/4V}",
        },
        {
          say: "Set this equal to one millionth and solve for the time. That is Sabine's formula, in metres and seconds.",
          cue: "decay:sixty,long",
          formula:
            "T = \\dfrac{4\\ln 10^6}{v}\\,\\dfrac VA \\approx \\dfrac{0.161\\,V}{A}",
        },
      ],
    },
    {
      id: "numbers",
      title: "Make a hall better",
      lines: [
        {
          say: "A hall is twenty by fifteen by eight metres. Its surfaces take as much as one hundred and twenty square metres of open window.",
          cue: "hall:room",
          formula: "T = \\dfrac{0.161 \\times 2400}{120} = 3.2\\text{ s}",
        },
        {
          say: "That is too long for speech. We want one point two seconds. So how much absorption does it need?",
          cue: "decay:short,long",
          formula: "A = \\dfrac{0.161 \\times 2400}{1.2} = 322\\text{ m}^2",
        },
        {
          say: "Two hundred and two are missing. Two hundred people bring about one hundred. The rest can be curtains on the walls.",
          cue: "materials",
          formula: "\\dfrac{322 - 120 - 100}{0.5} = 204\\text{ m}^2",
        },
      ],
      stop: {
        question:
          "Every length of a hall is doubled, and the materials stay the same. What happens to the reverberation time?",
        choices: [
          "It stays the same",
          "It becomes four times as long",
          "It becomes eight times as long",
          "It doubles",
        ],
        answer: 3,
        because:
          "The volume grows 8 times and all surfaces 4 times. $T$ goes with $V/A$, so it doubles.",
      },
    },
    {
      id: "design",
      title: "Building a good hall",
      lines: [
        {
          say: "A round ceiling is dangerous. It works like a mirror, and collects the sound in one place. Elsewhere it is too quiet.",
          cue: "dome:rays,ceiling,focus",
          formula: "",
        },
        {
          say: "These are the usual faults, with their cure. Put soft material where the late reflections come from, above all at the back wall.",
          cue: "defects",
        },
        {
          say: "Behind the speaker you want the opposite: a hard wall that sends the sound to the people.",
          cue: "hall:speaker,direct,people,listener",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define reverberation, and set it apart from an echo.",
          cue: "write:1",
        },
        {
          say: "The reverberation time needs its number: sixty decibels.",
          cue: "write:2",
        },
        {
          say: "Add up the absorption of all surfaces and people.",
          cue: "write:3",
        },
        { say: "Then Sabine's formula, with its units.", cue: "write:4" },
        {
          say: "For a good hall, list the conditions and the cures.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const volume = rand.of([1500, 2000, 3000, 4800]);
    const taken = rand.of([150, 200, 250]);
    const [a, b, c] = rand.of([
      [10, 8, 4],
      [12, 10, 5],
      [15, 10, 4],
    ]);
    const [wall, floor] = rand.of([
      [0.04, 0.3],
      [0.05, 0.2],
      [0.1, 0.25],
    ]);
    const box = wall * (a * b + 2 * (a + b) * c) + floor * a * b;
    const goal = rand.of([1, 1.4]);
    const large = rand.of([2500, 3200]);
    const now = rand.of([110, 140]);
    const need = (0.161 * large) / goal;
    const people = rand.of([100, 200, 300]);
    const quiet = rand.of([1.5, 2, 2.5]);
    const after = rand.of([0.5, 1]);
    return [
      number(
        `A hall has a volume of ${volume} m³, and all its surfaces together absorb like ${taken} m² of open window. How long is its reverberation time, in s?`,
        (0.161 * volume) / taken,
        "s",
        `$T = \\dfrac{0.161 \\times ${volume}}{${taken}} = ${tidy((0.161 * volume) / taken, 2)}$ s.`,
      ),
      number(
        `A room is ${a} m long, ${b} m wide and ${c} m high. Its walls and ceiling have $\\alpha$ = ${wall}, and its floor has $\\alpha$ = ${floor}. How long is its reverberation time, in s?`,
        (0.161 * a * b * c) / box,
        "s",
        `Walls and ceiling: ${a * b + 2 * (a + b) * c} m², floor: ${a * b} m². $A = ${tidy(box, 1)}$ m², so $T = \\dfrac{0.161 \\times ${a * b * c}}{${tidy(box, 1)}} = ${tidy((0.161 * a * b * c) / box, 2)}$ s.`,
      ),
      number(
        `A hall of ${large} m³ has an absorption of ${now} m². How much absorption do you have to add for a reverberation time of ${goal} s, in m²?`,
        need - now,
        "m²",
        `You need $A = \\dfrac{0.161 \\times ${large}}{${goal}} = ${tidy(need, 0)}$ m². So ${tidy(need - now, 0)} m² are missing.`,
      ),
      number(
        `An empty hall of 3000 m³ has an absorption of 200 m². Then ${people} people come in, each with 0.45 m². How long is the reverberation time now, in s?`,
        483 / (200 + 0.45 * people),
        "s",
        `$A = 200 + ${people} \\times 0.45 = ${200 + 0.45 * people}$ m², and $T = \\dfrac{0.161 \\times 3000}{${200 + 0.45 * people}} = ${tidy(483 / (200 + 0.45 * people), 2)}$ s. A full hall sounds drier.`,
      ),
      number(
        `The reverberation time of a room is ${quiet} s. By how many dB does the level fall in ${after} s?`,
        (60 * after) / quiet,
        "dB",
        `60 dB take ${quiet} s, and the level falls evenly: $60 \\times \\dfrac{${after}}{${quiet}} = ${tidy((60 * after) / quiet, 1)}$ dB.`,
      ),
      sort(
        rand,
        "Does it make the reverberation time longer or shorter?",
        {
          Longer: [
            "The curtains are taken down",
            "The ceiling is made higher, from the same material",
          ],
          Shorter: [
            "A carpet is laid",
            "The audience comes in",
            "The windows are opened",
          ],
        },
        "$T = 0.161\\,V/A$. More volume makes it longer, and more absorption makes it shorter.",
      ),
      choice(
        rand,
        "Listeners in the front hear each word twice. The back wall is 25 m away and hard. What helps best?",
        [
          "Cover the back wall with absorbing panels",
          "Make the back wall round, so that it collects the sound",
          "Put a hard reflector on the back wall",
          "Take the carpet off the floor",
        ],
        "The reflection from the back wall comes about 0.15 s late, so it is an echo. It has to be absorbed, or broken up.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [a, b, c] = rand.of([
        [20, 12, 5],
        [25, 16, 6],
      ]);
      const people = rand.of([150, 300]);
      const v = a * b * c;
      const rest = a * b + 2 * (a + b) * c;
      const A = 0.05 * rest + 0.2 * a * b;
      const full = A + 0.5 * people;
      return {
        ask: `What is the reverberation time? State Sabine's formula with its units. A hall is ${a} m long, ${b} m wide and ${c} m high. Walls and ceiling have an absorption coefficient of 0.05, and the floor has 0.2. Find the reverberation time when it is empty, and with ${people} people of 0.5 m² each.`,
        guide: [
          [
            1,
            "The time in which the sound level falls by 60 dB, so to one millionth of the intensity, after the source stops",
          ],
          [
            1,
            "$T = \\dfrac{0.161\\,V}{A}$, with $V$ in m³ and $A = \\sum \\alpha S$ in m²",
          ],
          [1, `$V = ${a} \\times ${b} \\times ${c} = ${v}$ m³`],
          [
            1,
            `$A = 0.05 \\times ${rest} + 0.2 \\times ${a * b} = ${tidy(A, 1)}$ m²`,
          ],
          [1, `Empty: $T = ${tidy((0.161 * v) / A, 2)}$ s`],
          [
            1,
            `With people: $A = ${tidy(full, 1)}$ m² and $T = ${tidy((0.161 * v) / full, 2)}$ s`,
          ],
        ],
      };
    },
    () => ({
      ask: "What makes the acoustics of a hall good? Name four faults of halls with the cause and the cure of each.",
      guide: [
        [
          1,
          "The sound is loud enough and even everywhere, the reverberation time fits speech or music, and there is no echo and little noise",
        ],
        [
          1,
          "Too much reverberation: hard, bare surfaces. Curtains, carpets, panels",
        ],
        [1, "Echo: a hard wall far away. Absorb there, or make it uneven"],
        [
          1,
          "Focus and dead spots: round walls or ceilings. Flat or uneven surfaces",
        ],
        [1, "Noise from outside or from machines: double doors, soft mounts"],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
