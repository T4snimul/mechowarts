import { arrow, dot, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { ear, size, tidy, traced, waveFronts } from "./parts-phy1127-b";

const still: Draw = [
  waveFronts(340, 200, 42, 0, 4, { part: "waves", tone: "action" }),
  dot(340, 200, { part: "source" }),
  text(316, 200, "S", { part: "source" }),
  ear(90, 200, "right", { part: "behind" }),
  ear(590, 200, "left", { part: "ahead" }),
  text(90, 254, "f", { part: "behind" }),
  text(590, 254, "f", { part: "ahead" }),
];

const moving: Draw = [
  waveFronts(400, 200, 42, 0.5, 4, { part: "waves", tone: "action" }),
  dot(400, 200, { part: "source" }),
  arrow(408, 200, 448, 200, { part: "source" }),
  text(376, 200, "S", { part: "source" }),
  ear(90, 200, "right", { part: "behind" }),
  ear(590, 200, "left", { part: "ahead" }),
  text(90, 254, "lower", { part: "behind" }),
  text(590, 254, "higher", { part: "ahead" }),
  text(620, 60, "crowded", { part: "ahead", at: "end" }),
  text(60, 60, "stretched", { part: "behind", at: "start" }),
];

/** What a source sends out in one second, when it moves by a quarter of v. */
const second: Draw = [
  line(80, 180, 620, 180, { part: "way", tone: "soft" }),
  dot(100, 180, { part: "start" }),
  text(100, 214, "S", { part: "start" }),
  dot(225, 180, { part: "source" }),
  text(225, 214, "S'", { part: "source" }),
  traced(
    (x) => [x, 180 - 44 * Math.sin((2 * Math.PI * 6 * (x - 225)) / 375)],
    225,
    600,
    { part: "waves", tone: "action" },
  ),
  text(412, 104, "f waves", { part: "waves", tone: "action" }),
  path("M100 236V350M225 236V300M600 236V350", {
    part: "start",
    dashed: true,
    tone: "soft",
  }),
  size(100, 270, 225, 270, "v_s", { part: "source" }),
  size(225, 270, 600, 270, "v − v_s", { part: "waves", tone: "action" }),
  size(100, 336, 600, 336, "v: one second of sound", { part: "way" }, -1),
];

/** Waves with even gaps, and an ear that runs towards them. */
const listener: Draw = [
  dot(60, 170, { part: "source" }),
  text(60, 204, "S", { part: "source" }),
  [150, 225, 300, 375, 450].map((x) =>
    path(`M${x - 14} 80Q${x + 14} 170 ${x - 14} 260`, {
      part: "waves",
      tone: "action",
    }),
  ),
  size(225, 300, 300, 300, "λ", { part: "waves" }, -1),
  arrow(300, 44, 390, 44, { part: "waves", tone: "action" }),
  text(410, 44, "v", { part: "waves", tone: "action", at: "start" }),
  ear(600, 170, "left", { part: "ear" }),
  arrow(570, 170, 490, 170, { part: "ear" }),
  text(530, 138, "v_o", { part: "ear" }),
];

const wallAt = 560;
const echo: Draw = [
  path(`M${wallAt} 40V340`, { part: "wall" }),
  path(
    Array.from(
      { length: 15 },
      (_, i) => `M${wallAt} ${60 + i * 20}l18 -16`,
    ).join(""),
    { part: "wall" },
  ),
  // A car that drives to the right.
  path(
    "M70 230V196H112L140 160H212L240 196H276V230zM140 160V196M212 160V196M112 196H240",
    { part: "car" },
  ),
  [116, 230].map((x) =>
    path(`M${x - 17} 232a17 17 0 1 0 34 0a17 17 0 1 0 -34 0z`, { part: "car" }),
  ),
  arrow(130, 120, 220, 120, { part: "car" }),
  text(175, 86, "u", { part: "car" }),
  arrow(310, 170, 530, 170, { part: "out" }),
  text(420, 136, "f_1 at the wall", { part: "out" }),
  arrow(530, 240, 310, 240, { part: "back", tone: "action" }),
  text(420, 276, "f_2 in the car", { part: "back", tone: "action" }),
];

const lesson: Lesson = {
  id: "doppler-sound",
  course: "Phy 1127",
  title: "The Doppler effect in sound",
  topics: ["Sound waves-Doppler Effect"],
  asked:
    "The bank has no question of this course yet. At first-year level, expect the formula for a moving source or a moving listener with its derivation, and one numerical, for 4 to 6 marks.",
  recap: "write",
  stages: {
    still: {
      label:
        "A source at rest with its waves as even circles around it. An ear on each side hears the same frequency.",
      draw: still,
    },
    moving: {
      label:
        "A source that moves to the right at half the speed of sound. Each circle has its centre where it was sent out, so the circles are crowded in front and stretched behind. The ear in front hears a higher note, the ear behind a lower one.",
      draw: moving,
    },
    second: {
      label:
        "One second of sound. The first wave has run the distance v from the place S. Meanwhile the source has moved by v s to S prime. All f waves lie between S prime and the first wave, on the length v minus v s.",
      draw: second,
    },
    listener: {
      label:
        "A source at rest at the left sends waves with even gaps to the right. An ear at the right runs towards them with v o.",
      draw: listener,
    },
    cases: {
      head: ["Who moves", "Towards", "Away"],
      rows: [
        ["Source", "$f\\dfrac{v}{v - v_s}$", "$f\\dfrac{v}{v + v_s}$"],
        ["Listener", "$f\\dfrac{v + v_o}{v}$", "$f\\dfrac{v - v_o}{v}$"],
      ],
    },
    echo: {
      label:
        "A car drives with the speed u towards a wall and sounds its horn. The wall gets the frequency f one and sends it back. The driver hears f two.",
      draw: echo,
    },
    write: {
      steps: [
        "Moving source or listener: another frequency is heard",
        "Source: $\\lambda' = \\dfrac{v - v_s}{f}$ and $f' = \\dfrac{v}{\\lambda'}$",
        "Listener: $f' = f\\dfrac{v + v_o}{v}$",
        "Both: $f' = f\\,\\dfrac{v \\pm v_o}{v \\mp v_s}$. Up: towards",
        "Check: nearer is higher, away is lower",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Crowded waves",
      lines: [
        {
          say: "An ambulance comes with its siren on, and passes you. At that moment its note drops. The siren itself has not changed.",
          cue: "moving:source,ahead,behind",
        },
        {
          say: "When the source is at rest, its waves spread as even circles. Everybody around it hears the same note.",
          cue: "still",
        },
        {
          say: "When it moves, each new wave starts a little further on. In front the waves are crowded, and behind they are stretched.",
          cue: "moving:waves,source",
        },
        {
          say: "The speed of sound in the air stays the same. So more waves reach an ear in front every second, and fewer reach one behind.",
          cue: "moving:waves,ahead,behind",
          formula: "f' = \\dfrac{v}{\\lambda'}",
        },
      ],
    },
    {
      id: "source",
      title: "The source moves",
      lines: [
        {
          say: "Look at one second. The first wave has run the distance v. The source has followed it by v s.",
          text: "Look at one second. The first wave has run the distance $v$. The source has followed it by $v_s$.",
          cue: "second:start,source,way",
          formula: "",
        },
        {
          say: "In this second it has sent f waves, and all of them have to fit into the rest. So each one is shorter.",
          text: "In this second it has sent $f$ waves, and all of them have to fit into the rest. So each one is shorter.",
          cue: "second:waves",
          formula: "\\lambda' = \\dfrac{v - v_s}{f}",
        },
        {
          say: "Divide the speed of sound by this wavelength. That is the frequency in front.",
          cue: "second:waves,source",
          formula: "f' = \\dfrac{v}{\\lambda'} = f\\,\\dfrac{v}{v - v_s}",
        },
        {
          say: "Behind the source, it runs away from its waves. Then the minus becomes a plus, and the note is lower.",
          cue: "moving:behind,waves",
          formula: "f' = f\\,\\dfrac{v}{v + v_s}",
        },
      ],
      stop: {
        question:
          "A siren of 640 Hz comes towards you at 20 m/s. Sound travels with 340 m/s. What do you hear?",
        say: "A siren of six hundred and forty hertz comes towards you at twenty metres per second. Sound travels with three hundred and forty metres per second. What do you hear?",
        choices: ["680 Hz", "604 Hz", "640 Hz", "660 Hz"],
        answer: 0,
        because:
          "$f' = 640 \\times \\dfrac{340}{340 - 20} = 680$ Hz. When it has passed, it is $640 \\times \\dfrac{340}{360} = 604$ Hz.",
      },
    },
    {
      id: "listener",
      title: "The listener moves",
      lines: [
        {
          say: "Now the source stands still, and you run towards it. The waves have their normal length, but you meet more of them.",
          cue: "listener:waves,ear",
          formula: "\\lambda = \\dfrac vf",
        },
        {
          say: "Against you, the waves come with the speed v plus v o. Divide by the wavelength.",
          text: "Against you, the waves come with the speed $v + v_o$. Divide by the wavelength.",
          cue: "listener:ear,waves",
          formula: "f' = \\dfrac{v + v_o}{\\lambda} = f\\,\\dfrac{v + v_o}{v}",
        },
        {
          say: "If you run away, the plus becomes a minus. At the speed of sound, no wave would reach you any more.",
          cue: "listener:ear",
          formula: "f' = f\\,\\dfrac{v - v_o}{v}",
        },
        {
          say: "So these are two different formulas. A moving source changes the waves, and a moving listener changes how many he meets.",
          cue: "cases",
          formula: "",
        },
      ],
    },
    {
      id: "both",
      title: "Both together, and echoes",
      lines: [
        {
          say: "If both move, put the two together. On top is the listener, below is the source. Take the upper signs for towards.",
          cue: "cases:2",
          formula: "f' = f\\,\\dfrac{v \\pm v_o}{v \\mp v_s}",
        },
        {
          say: "Don't learn the signs by heart. Ask if the note must rise or fall, and choose the sign that does it.",
          cue: "cases:2",
        },
        {
          say: "A car drives to a wall and sounds its horn. First the wall is a listener at rest, and the car is the source.",
          cue: "echo:car,out,wall",
          formula: "f_1 = f\\,\\dfrac{v}{v - u}",
        },
        {
          say: "Then the wall sends this note back, and the driver runs into it. So the car counts twice.",
          cue: "echo:back,car,wall",
          formula: "f_2 = f_1\\,\\dfrac{v + u}{v} = f\\,\\dfrac{v + u}{v - u}",
        },
        {
          say: "Radar and ultrasound measure the speed of cars and of blood with such an echo. For light, the exact formula is a different one.",
          cue: "echo:back,out",
          formula: "",
        },
      ],
      stop: {
        question:
          "A train and a car drive side by side at 30 m/s in the same direction. The train whistles at 500 Hz. What does the driver of the car hear?",
        say: "A train and a car drive side by side at the same speed, in the same direction. The train whistles at five hundred hertz. What does the driver of the car hear?",
        choices: ["548 Hz", "456 Hz", "500 Hz", "596 Hz"],
        answer: 2,
        because:
          "Nobody comes nearer, so nothing changes. In the formula, the same speed stands on top and below, and cancels.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        { say: "Say what the effect is, in one sentence.", cue: "write:1" },
        {
          say: "For a moving source, draw one second and find the new wavelength.",
          cue: "write:2",
        },
        {
          say: "For a moving listener, use the relative speed.",
          cue: "write:3",
        },
        { say: "Then give the formula for both.", cue: "write:4" },
        {
          say: "Last, check if the answer went the right way.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const v = 340;
    const f = rand.of([400, 500, 800]);
    const s = rand.of([15, 20, 30]);
    const o = rand.of([10, 17, 34]);
    const [note, u] = rand.of([
      [450, 10],
      [600, 15],
      [720, 20],
    ]);
    const wall = (note * (v + u)) / (v - u);
    const ahead = rand.of([25, 40]);
    const behind = rand.of([600, 900]);
    const between = rand.of([10, 15, 20]);
    const both = (f * (v + between)) / (v - s);
    const found = rand.of([20, 34, 40]);
    const high = (510 * v) / (v - found);
    return [
      number(
        `A motorbike with a note of ${f} Hz comes towards you at ${s} m/s. Which frequency do you hear, in Hz? Sound travels with 340 m/s. Round to 1 Hz.`,
        (f * v) / (v - s),
        "Hz",
        `$f' = ${f} \\times \\dfrac{340}{340 - ${s}} = ${tidy((f * v) / (v - s), 0)}$ Hz. It comes nearer, so the note is higher.`,
        0.3,
      ),
      number(
        `You drive away from a siren of ${behind} Hz at ${ahead} m/s. The siren stands still. Which frequency do you hear, in Hz? Sound travels with 340 m/s. Round to 1 Hz.`,
        (behind * (v - ahead)) / v,
        "Hz",
        `The listener moves: $f' = ${behind} \\times \\dfrac{340 - ${ahead}}{340} = ${tidy((behind * (v - ahead)) / v, 0)}$ Hz.`,
        0.3,
      ),
      number(
        `Two cars drive towards each other, one at ${s} m/s and one at ${between} m/s. The first sounds its horn at ${f} Hz. Which frequency does the second driver hear, in Hz? Sound travels with 340 m/s. Round to 1 Hz.`,
        both,
        "Hz",
        `$f' = ${f} \\times \\dfrac{340 + ${between}}{340 - ${s}} = ${tidy(both, 0)}$ Hz. Both movements raise the note.`,
        0.3,
      ),
      number(
        `A bus drives at ${u} m/s towards a high wall and sounds its horn at ${note} Hz. Which frequency does the echo have for the driver, in Hz? Sound travels with 340 m/s. Round to 1 Hz.`,
        wall,
        "Hz",
        `$f_2 = ${note} \\times \\dfrac{340 + ${u}}{340 - ${u}} = ${tidy(wall, 0)}$ Hz. The bus is the source first and the listener afterwards.`,
        0.3,
      ),
      number(
        `A whistle of 510 Hz sounds like ${tidy(high, 1)} Hz to somebody in front of the train. How fast is the train, in m/s? Sound travels with 340 m/s.`,
        found,
        "m/s",
        `$\\dfrac{v}{v - v_s} = \\dfrac{${tidy(high, 1)}}{510}$, so $v_s = 340\\left(1 - \\dfrac{510}{${tidy(high, 1)}}\\right) = ${found}$ m/s.`,
        3,
      ),
      sort(
        rand,
        "Does the listener hear a higher or a lower note than the source sends?",
        {
          Higher: [
            "The source comes, the listener stands",
            "The listener runs to the source",
          ],
          Lower: [
            "The source drives away",
            `The listener is ahead of the source and moves away faster`,
          ],
          "The same": ["Both drive with the same velocity"],
        },
        "What counts is if the distance gets shorter or longer. With the same velocity it stays the same.",
      ),
      choice(
        rand,
        `Once the source moves towards you at ${o} m/s. Once you move towards the source at ${o} m/s. How do the two notes compare?`,
        [
          "Both are higher, the moving source a little more",
          "Both are higher, and exactly equal",
          "Both are higher, the moving listener a little more",
          "One is higher and one is lower",
        ],
        `$\\dfrac{340}{340 - ${o}} = ${tidy(v / (v - o), 4)}$, but $\\dfrac{340 + ${o}}{340} = ${tidy((v + o) / v, 4)}$. For slow speeds they are nearly equal.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const f = rand.of([480, 640, 960]);
      const u = rand.of([20, 40]);
      const front = (f * 340) / (340 - u);
      const back = (f * 340) / (340 + u);
      return {
        ask: `What is the Doppler effect? Derive the heard frequency when the source moves with $v_s$ towards a listener at rest. A train with a whistle of ${f} Hz passes a station at ${u} m/s. Which frequencies does somebody on the platform hear before and after it passes? Sound travels with 340 m/s.`,
        guide: [
          [
            1,
            "The heard frequency differs from the sent one when source and listener move relative to each other",
          ],
          [
            1,
            "In one second the first wave runs $v$ and the source follows by $v_s$, so $f$ waves lie on $v - v_s$. Drawing",
          ],
          [1, "$\\lambda' = \\dfrac{v - v_s}{f}$"],
          [1, "$f' = \\dfrac{v}{\\lambda'} = f\\dfrac{v}{v - v_s}$"],
          [
            1,
            `Before: $${f} \\times \\dfrac{340}{340 - ${u}} = ${tidy(front, 0)}$ Hz`,
          ],
          [
            1,
            `After: $${f} \\times \\dfrac{340}{340 + ${u}} = ${tidy(back, 0)}$ Hz`,
          ],
        ],
        figure: {
          label:
            "One second of sound: the first wave has run v, the source has followed by v s, and all waves lie in between.",
          draw: second,
        },
      };
    },
  ],
  past: { test: [], final: [] },
};
export default lesson;
