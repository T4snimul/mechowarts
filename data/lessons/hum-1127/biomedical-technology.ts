import {
  arrow,
  box,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { person, tested, tidy, timeline } from "./parts-hum1127-b";

const label = (
  x: number,
  y: number,
  words: string,
  part: string,
  end?: boolean,
): Draw =>
  text(x, y, words, { part, tone: "action", at: end ? "end" : "start" });
const body: Draw = [
  circle(340, 56, 36, []),
  path(
    "M318 92C260 100 262 130 258 200M362 92C420 100 418 130 422 200M290 130V230L300 390M390 130V230L386 300M340 240L326 390M340 240L352 300",
  ),
  // An implant for hearing.
  path("M374 50a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", {
    part: "ear",
    tone: "action",
  }),
  line(396, 50, 446, 50, { part: "ear", tone: "action" }),
  label(456, 50, "hearing implant", "ear"),
  // A pacemaker with its wire to the heart.
  box(352, 122, 30, 22, [], { part: "heart", tone: "action" }),
  path("M352 134q-20 4 -10 34", { part: "heart", tone: "action" }),
  line(386, 134, 446, 134, { part: "heart", tone: "action" }),
  label(456, 134, "pacemaker", "heart"),
  // An insulin pump on the belt.
  box(294, 200, 22, 28, [], { part: "pump", tone: "action" }),
  line(290, 214, 234, 214, { part: "pump", tone: "action" }),
  label(224, 214, "insulin pump", "pump", true),
  // A hip joint of metal.
  circle(312, 252, 9, [], { part: "hip", tone: "action" }),
  path("M308 260l4 44", { part: "hip", tone: "action" }),
  line(300, 262, 234, 286, { part: "hip", tone: "action" }),
  label(224, 290, "new hip", "hip", true),
  // A leg.
  path("M352 306H388M370 306V350Q372 384 400 390", {
    part: "leg",
    tone: "action",
  }),
  line(396, 330, 446, 310, { part: "leg", tone: "action" }),
  label(456, 306, "artificial leg", "leg"),
];

const beat = (x: number, y: number) =>
  `M${x} ${y}h16q6 -12 12 0h8l5 8l8 -58l8 70l5 -20h8q8 -18 16 0h14`;
const chain: Draw = [
  person(70, 280, 170, { part: "body" }),
  dot(56, 176, { part: "body", tone: "action" }),
  dot(86, 176, { part: "body", tone: "action" }),
  path("M86 176Q130 150 176 190", { part: "body", tone: "action" }),
  text(76, 316, "electrodes", { part: "body" }),
  path("M180 140V244L272 192z", { part: "amp" }),
  text(226, 280, "amplifier", { part: "amp" }),
  text(226, 108, "× 1000", { part: "amp", tone: "action" }),
  arrow(276, 192, 318, 192, { part: "filter" }),
  box(322, 152, 100, 80, "filter", { part: "filter" }),
  text(372, 280, "no hum", { part: "filter" }),
  arrow(426, 192, 466, 192, { part: "screen" }),
  box(470, 116, 200, 152, [], { part: "screen" }),
  path(beat(472, 200) + beat(568, 200).replace("M", "L"), {
    part: "screen",
    tone: "action",
  }),
  text(570, 304, "ECG", { part: "screen" }),
];

const count = tested(1000, 1, 90, 90);
const tree: Draw = [
  box(240, 10, 200, 56, "1000 people", { part: "all" }),
  arrow(300, 68, 190, 128, { part: "ill" }),
  arrow(380, 68, 490, 128, { part: "well" }),
  box(85, 132, 200, 56, `${count.ill} are ill`, { part: "ill" }),
  box(395, 132, 200, 56, `${count.well} are well`, { part: "well" }),
  arrow(185, 192, 185, 252, { part: "right" }),
  arrow(495, 192, 495, 252, { part: "wrong" }),
  box(80, 256, 210, 56, `${count.right} positive`, {
    part: "right",
    tone: "action",
  }),
  box(390, 256, 210, 56, `${tidy(count.wrong)} positive`, { part: "wrong" }),
  text(340, 360, "positive: 108. Really ill: 9", {
    part: "sum",
    tone: "action",
  }),
];

const history = timeline(
  [
    { when: "1895", what: ["X-rays"], part: "xray" },
    { when: "1958", what: ["implanted", "pacemaker"], part: "pace" },
    { when: "1978", what: ["first baby", "by IVF"], part: "ivf" },
    { when: "1996", what: ["Dolly,", "a clone"], part: "dolly" },
    { when: "2012", what: ["CRISPR", "cuts genes"], part: "gene" },
  ],
  { from: 80, to: 590 },
);

const lesson: Lesson = {
  id: "biomedical-technology",
  course: "Hum 1127",
  title: "Biomedical technology: what it can do and what it may do",
  topics: ["Biomedical Technology"],
  asked:
    "The question bank has no paper of this course yet, so this goes as deep as a question of 5 marks: what biomedical technology does, and the ethical principles for using it.",
  recap: "write",
  stages: {
    body: {
      label:
        "A person with devices: a hearing implant at the ear, a pacemaker at the chest, an insulin pump at the belt, a new hip joint and an artificial leg.",
      draw: body,
    },
    fields: {
      head: ["Field", "Example"],
      rows: [
        ["To find an illness", "ECG, X-ray, MRI"],
        ["To treat", "dialysis, robot surgery"],
        ["To replace", "hip, leg, kidney transplant"],
        ["To change life itself", "IVF, gene editing"],
      ],
    },
    chain: {
      label:
        "How an ECG is made. Electrodes on the skin pick up the signal of the heart. An amplifier makes it about a thousand times larger, a filter takes out the hum of the mains, and a screen shows the beats.",
      draw: chain,
    },
    history: {
      label:
        "A line of time: X-rays in 1895, the first implanted pacemaker in 1958, the first baby by IVF in 1978, the cloned sheep Dolly in 1996, CRISPR in 2012. The distances are not to scale.",
      draw: history,
    },
    tree: {
      label:
        "Of 1000 people, 10 are ill and 990 are well. The test is positive for 9 of the ill and for 99 of the well. So of 108 positive people only 9 are really ill.",
      draw: tree,
    },
    four: {
      head: ["Principle", "It asks"],
      rows: [
        ["Autonomy", "Did the patient understand, and say yes?"],
        ["Do good", "Does it really help?"],
        ["Do no harm", "Are the risks smaller than the gain?"],
        ["Justice", "Who can get it, and who pays?"],
      ],
    },
    hard: {
      points: [
        "Organs: a gift, or something to sell?",
        "Genes: to heal, or to design a child?",
        "Machines at the end of life: how long?",
        "Health data: who may see them?",
        "Trials: who takes the risk?",
      ],
    },
    write: {
      steps: [
        "Engineering for medicine: to find, to treat, to replace, to change",
        "One device explained, such as the ECG chain",
        "Effects: longer life, but cost, and unequal access",
        "Four principles: autonomy, do good, no harm, justice",
        "Beauchamp and Childress, 1979. Apply them to the case",
      ],
    },
  },
  scenes: [
    {
      id: "body",
      title: "Engineers inside the body",
      lines: [
        {
          say: "Medicine and engineering meet in the body. A pacemaker gives a weak heart its beat.",
          cue: "body:heart",
        },
        {
          say: "An implant lets a deaf child hear, and a pump gives insulin at the right time.",
          cue: "body:ear,pump",
        },
        {
          say: "Hips and legs can be replaced. An artificial leg with sensors and motors is mechatronics.",
          cue: "body:hip,leg",
        },
        {
          say: "Biomedical technology does four things: it finds an illness, treats it, replaces parts, or changes life itself.",
          cue: "fields:4",
        },
      ],
    },
    {
      id: "chain",
      title: "One device from inside",
      lines: [
        {
          say: "Take the ECG. The heart makes a voltage on the skin of only about a thousandth of a volt.",
          cue: "chain:body",
        },
        {
          say: "An amplifier makes it large. A filter takes out the hum of the mains.",
          cue: "chain:amp,filter",
        },
        {
          say: "Then the screen shows the beats, and a doctor reads them. Most medical sensors follow this chain.",
          cue: "chain:screen",
        },
        {
          say: "It all went fast: from the first X-rays to a tool that cuts genes in little more than a hundred years.",
          cue: "history",
        },
      ],
      stop: {
        question:
          "An ECG shows a fast regular wave of 50 hertz over the beats. What failed?",
        say: "An ECG shows a fast regular wave of fifty hertz over the beats. What failed?",
        choices: [
          "The heart of the patient",
          "The filter against the mains",
          "The screen",
          "The amplifier has no power",
        ],
        answer: 1,
        because:
          "Our mains have 50 Hz, and the wires in the room send it into the body and the leads. The filter should have taken it out.",
      },
    },
    {
      id: "test",
      title: "When a good test misleads",
      lines: [
        {
          say: "A test finds nine of ten ill people, and clears nine of ten healthy ones. We test a thousand people, and ten of them are ill.",
          cue: "tree:all,ill,well",
        },
        {
          say: "Nine of the ten ill are found. But of the nine hundred and ninety healthy ones, ninety-nine are also positive.",
          cue: "tree:right,wrong",
        },
        {
          say: "So only nine of one hundred and eight positive people are really ill. When a disease is rare, most alarms are false.",
          cue: "tree:sum,right,wrong",
        },
        {
          say: "That is why a doctor tests a second time before treating. An engineer should say so in the manual.",
          cue: "tree:sum",
        },
      ],
      stop: {
        question:
          "The same test is used in a ward where half of the people have the disease. What happens to a positive result?",
        choices: [
          "It is as weak as before",
          "It becomes worthless",
          "It is right for every person",
          "It is much more likely to be right",
        ],
        answer: 3,
        because:
          "Of 100 people, 45 of the 50 ill and 5 of the 50 well are positive. So 45 of 50 are right, or 90%.",
      },
    },
    {
      id: "ethics",
      title: "May we do all that we can?",
      lines: [
        {
          say: "Tom Beauchamp and James Childress gave four principles. The first is autonomy: the patient understands and agrees.",
          text: "Tom Beauchamp and James Childress gave four principles (1979). The first is autonomy: the patient understands and agrees.",
          cue: "four:1",
        },
        {
          say: "The next two belong together: do good, and do no harm. Weigh the gain against the risk.",
          cue: "four:3",
        },
        {
          say: "The last is justice. A machine that only the rich can pay for helps few. Oral saline costs little and has saved millions.",
          cue: "four:4",
        },
        {
          say: "Hard questions remain. May one sell a kidney? May parents choose the genes of a child?",
          cue: "hard:2",
        },
      ],
      stop: {
        question:
          "A firm tests a new implant on poor patients. The paper is in English, and they cannot read it. Which principle is broken first?",
        choices: [
          "Autonomy",
          "Do good",
          "Confidentiality",
          "None, because they signed",
        ],
        answer: 0,
        because:
          "A signature is no consent when the person does not understand. That only the poor carry the risk also breaks justice.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what biomedical technology does, in four fields, each with an example.",
          cue: "write:1",
        },
        {
          say: "Draw one device as a chain: sensor, amplifier, filter, display.",
          cue: "chain",
        },
        {
          say: "Then use the four principles on the case, and end with cost and access in Bangladesh.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const sick = rand.of([1, 2, 5]);
    const finds = rand.of([80, 90]);
    const clears = rand.of([90, 95]);
    const t = tested(10000, sick, finds, clears);
    const signal = rand.of([1, 1.5, 2]);
    const gain = rand.of([500, 1000]);
    return [
      number(
        `10 000 people take a test. ${sick}% of them have the disease. The test is positive for ${finds}% of the ill, and for ${100 - clears}% of the healthy. What percent of the positive results are right? One decimal.`,
        tidy(t.sure),
        "%",
        `Ill and positive: $${t.ill} \\times ${finds / 100} = ${tidy(t.right)}$. Well and positive: $${t.well} \\times ${(100 - clears) / 100} = ${tidy(t.wrong)}$. So $${tidy(t.right)}/${tidy(t.right + t.wrong)} = ${tidy(t.sure)}\\%$.`,
      ),
      number(
        `Electrodes pick up ${signal} mV from the heart. The amplifier has a gain of ${gain}. What is the output, in volts?`,
        (signal * gain) / 1000,
        "V",
        `$${signal}\\text{ mV} \\times ${gain} = ${signal * gain}\\text{ mV} = ${(signal * gain) / 1000}$ V.`,
      ),
      sort(
        rand,
        "What is the technology for?",
        {
          "To find": ["MRI scanner", "Blood sugar meter"],
          "To treat": ["Dialysis machine"],
          "To replace": ["Artificial hip", "Heart valve of metal"],
        },
        "Finding gives a picture or a number. Treating works on the illness. Replacing takes over the job of a body part.",
      ),
      sort(
        rand,
        "Which principle is meant?",
        {
          Autonomy: ["The patient may say no"],
          "Do no harm": [
            "The battery must never leak into the body",
            "Stop the trial when side effects get serious",
          ],
          Justice: [
            "A cheap ventilator for small hospitals",
            "Kidneys go by need, and not by money",
          ],
        },
        "Autonomy is the choice of the patient, no harm is about risk, and justice is about who gets it.",
      ),
      order(
        rand,
        "Put the parts of an ECG machine in the order of the signal.",
        ["Heart", "Electrodes on the skin", "Amplifier", "Filter", "Screen"],
        "The signal is so small that it is amplified first. In a real machine some filtering also happens inside the amplifier.",
      ),
      choice(
        rand,
        "What is needed for real consent of a patient?",
        [
          "Understanding, a free choice, and the right to stop",
          "A signature on the form before the treatment starts",
          "The yes of the doctor who knows the illness best",
          "The yes of the richest member of the family",
        ],
        "Consent is a decision, and not a paper. The person must know what will happen, and may say no at any time.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "What is biomedical technology? Give an example for three of its fields, and explain the working of one device with a block diagram.",
      figure: {
        label: "The chain of an ECG: electrodes, amplifier, filter, screen.",
        draw: chain,
      },
      guide: [
        [1, "Engineering and science used for health and medicine"],
        [
          2,
          "Three of: to find (ECG), to treat (dialysis), to replace (hip), to change life (IVF, genes)",
        ],
        [
          2,
          "Block diagram of one device, such as the ECG: electrodes, amplifier, filter, screen, with a word on each",
        ],
      ],
    }),
    () => ({
      ask: "Name the four principles of medical ethics. Use them on this case: a hospital wants to try a new heart device on ten patients.",
      guide: [
        [
          2,
          "Autonomy, doing good, doing no harm, justice. Beauchamp and Childress, 1979",
        ],
        [
          1,
          "Autonomy: explained in their language, free to say no and to stop",
        ],
        [
          1,
          "Good and harm: tested before, gain larger than the risk, doctors ready",
        ],
        [
          1,
          "Justice: not only the poor carry the risk, and all can get it later",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
