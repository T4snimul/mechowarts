import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  placeIn,
  source,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { battery, electron } from "../eee-2187/parts-diodes";
import { rise, tidy } from "../phy-1127/parts-phy1127-c";

const cathode = "M478 80q52 62 0 124";
/** The tube with its supply. The anode is negative: it pushes back. */
const setup: Draw = [
  circle(48, 142, 24, [], { part: "lamp" }),
  path("M31 125l34 34M65 125l-34 34", { part: "lamp" }),
  text(48, 192, "lamp", { part: "lamp" }),
  path("M128 96q18 46 0 92q-18 -46 0 -92z", { part: "lens" }),
  text(128, 212, "lens", { part: "lens" }),
  path("M206 100h14v84h-14z", { part: "filter", tone: "action", fill: true }),
  text(213, 212, "filter", { part: "filter" }),
  arrow(76, 142, 114, 142, { part: "light" }),
  arrow(142, 142, 200, 142, { part: "light" }),
  arrow(226, 116, 492, 116, { part: "light", tone: "action" }),
  arrow(226, 172, 492, 172, { part: "light", tone: "action" }),
  path("M300 96V28H580V252H300V190", { part: "box" }),
  text(440, 6, "dark box", { part: "box" }),
  path(cathode, { part: "cathode" }),
  path("M396 84v116", { part: "anode" }),
  text(536, 142, "C", { part: "cathode" }),
  text(376, 142, "A", { part: "anode" }),
  [98, 145, 190].map((y) => [
    electron(470, y, { part: "electrons", tone: "action" }),
    arrow(458, y, 418, y, { part: "electrons", tone: "action" }),
  ]),
  source(396, 200, 180, "µA", { down: true, part: "meter" }),
  line(478, 204, 478, 276, { part: "supply" }),
  line(478, 276, 620, 276, { part: "supply" }),
  line(620, 276, 620, 380, { part: "supply" }),
  battery(396, 380, 224, "V", { back: true, part: "supply" }),
];

/** Our filters: name, wavelength in nm, stopping voltage. */
const readings: [string, number, number][] = [
  ["Red", 635, 0.36],
  ["Yellow", 570, 0.56],
  ["Green 1", 540, 0.69],
  ["Green 2", 500, 0.89],
  ["Blue", 460, 1.08],
];
const often = (nm: number) => 2998 / nm;

const slope = 0.408;
const lineAt = (f: number) => slope * f - 1.571;
const plot: Graph = {
  at: [90, 30, 500, 350],
  x: [0, 7],
  y: [-1.8, 1.4],
  xName: "f (10¹⁴ Hz)",
  yName: "V_s (V)",
  xMarks: [2, 4],
  yMarks: [0.5, 1],
};
const at = placeIn(plot);

const current: Graph = {
  at: [60, 40, 560, 310],
  x: [-1.6, 2.6],
  y: [0, 1.25],
  xName: "V",
  yName: "I",
  xMarks: [[-0.89, "−V_s"]],
};
const flows = (most: number) => (v: number) =>
  v < -0.89 ? 0 : most * (1 - Math.exp(-(((v + 0.89) / 0.9) ** 1.5)));

const lesson: Lesson = {
  id: "lab-photoelectric",
  course: "Phy 1128",
  title: "Photoelectric effect and Planck's constant",
  topics: [
    "Demonstration of the photo-electric effect of electron by using Planck's constant measuring apparatus",
  ],
  asked:
    "It is the second experiment of the present list. Lists of viva questions from older students ask for the work function, the stopping potential, and what brightness and frequency change.",
  recap: "board",
  stages: {
    setup: {
      label:
        "The apparatus. Light of a lamp goes through a lens and a colour filter into a dark box. There it hits the cathode C of a vacuum tube. Electrons fly to the anode A. A meter and a variable supply are between A and C, with the minus side at A.",
      draw: setup,
    },
    energy: {
      label:
        "Energy against place at the surface of the metal, for two photons. A blue one lifts an electron above the surface, and what is left is its motion. An infrared one is too small to lift it out.",
      draw: [
        line(40, 330, 640, 330),
        text(84, 356, "in the metal"),
        line(40, 200, 640, 200, { dashed: true }),
        text(90, 176, "outside"),
        rise(190, 200, 330, "φ", { part: "work" }),
        electron(320, 330, { part: "strong", tone: "action" }),
        arrow(320, 318, 320, 70, { part: "strong", tone: "action" }),
        text(302, 276, "hf", { part: "strong", tone: "action", at: "end" }),
        line(292, 70, 420, 70, { part: "strong" }),
        rise(400, 70, 200, "½mv^2", { part: "kinetic strong" }),
        electron(570, 330, { part: "weak" }),
        arrow(570, 318, 570, 238, { part: "weak" }),
        text(590, 276, "hf", { part: "weak", at: "start" }),
      ],
    },
    current: {
      label:
        "Photocurrent against voltage, for bright and for weak light of the same colour. Both curves start at the same negative voltage, minus V s, and rise to a flat top. The top of the bright one is twice as high.",
      draw: [
        graph({
          ...current,
          curves: [
            { f: flows(1), from: -1.5, part: "bright", tone: "action" },
            { f: flows(0.5), from: -1.5, part: "dim" },
          ],
        }),
        text(540, 74, "bright", { part: "bright", tone: "action" }),
        text(540, 196, "weak", { part: "dim" }),
        dot(...placeIn(current)(-0.89, 0), { part: "stop", tone: "action" }),
      ],
    },
    table: {
      head: ["Filter", "$\\lambda$ (nm)", "$f$ ($10^{14}$ Hz)", "$V_s$ (V)"],
      rows: readings.map(([name, nm, volts]) => [
        name,
        String(nm),
        often(nm).toFixed(2),
        volts.toFixed(2),
      ]),
    },
    line: {
      label:
        "Stopping voltage against frequency. The five readings lie on a straight line. It crosses the axis at 3.85 times ten to the fourteen hertz, and goes on, dashed, to minus 1.57 volts at frequency zero.",
      draw: [
        graph({
          ...plot,
          curves: [
            { f: lineAt, from: 3.85, to: 6.9, part: "line", tone: "action" },
            {
              f: lineAt,
              from: 0,
              to: 3.85,
              part: "line work",
              tone: "action",
              dashed: true,
            },
          ],
        }),
        readings.map(([, nm, volts]) =>
          dot(...at(often(nm), volts), { part: "line", tone: "action" }),
        ),
        dot(...at(3.85, 0), { part: "start" }),
        text(at(3.85, 0)[0] - 8, at(3.85, 0)[1] - 24, "f_0", {
          part: "start",
          at: "end",
        }),
        dot(...at(0, -1.571), { part: "work" }),
        text(at(0, 0)[0] + 24, at(0, -1.571)[1] + 14, "−φ/e", {
          part: "work",
          at: "start",
        }),
        path(
          `M${at(4.6, lineAt(4.6)).join(" ")}H${at(6.2, 0)[0]}V${at(6.2, lineAt(6.2))[1]}`,
          { part: "slope", only: true },
        ),
        text(at(6.2, 0)[0] + 14, at(0, 0.62)[1], "slope h/e", {
          part: "slope",
          only: true,
          at: "start",
        }),
      ],
    },
    steps: {
      steps: [
        "Cover the opening, set the meter to zero",
        "Lamp on, first filter in, cover off",
        "Voltage switch to minus",
        "Raise the voltage until the current is just zero",
        "Write down $V_s$, and take the next filter",
        "Plot $V_s$ against $f$, and measure the slope",
      ],
    },
    board: {
      points: [
        "Einstein: $hf = \\phi + \\tfrac{1}{2}mv^2_{max}$",
        "$eV_s = \\tfrac{1}{2}mv^2_{max}$, so $V_s = \\dfrac{h}{e}f - \\dfrac{\\phi}{e}$",
        "Slope $h/e$, start $f_0$, and $\\phi = hf_0$",
        "Brighter light: more electrons, not faster ones",
        "Below $f_0$: none at all, however bright",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "Light that knocks electrons out",
      lines: [
        {
          say: "Light falls on a metal plate, and electrons come out of it. That is the photoelectric effect. We use it to measure one of the smallest numbers of physics.",
          cue: "setup:light,cathode,electrons",
        },
        {
          say: "Light comes in portions, called photons. Each one carries the energy h times f, and gives all of it to one electron.",
          text: "Light comes in portions, called photons. Each one carries the energy $hf$, and gives all of it to one electron.",
          cue: "energy:strong",
          formula: "E = hf",
        },
        {
          say: "To leave the metal costs a price, the work function. What is left of the photon is the motion of the electron.",
          cue: "energy:strong,work,kinetic",
          formula: "hf = \\phi + \\tfrac{1}{2}mv^2_{max}",
        },
        {
          say: "A photon that is smaller than this price frees nobody. A million of them don't help, because an electron takes only one.",
          cue: "energy:weak,work",
        },
      ],
      stop: {
        question:
          "Red light frees no electrons from a zinc plate. You make the red lamp ten times brighter. What happens?",
        choices: [
          "Ten times nothing: still no electrons",
          "Slow electrons come out now",
          "Electrons come out after a while",
          "Fast electrons come out now",
        ],
        answer: 0,
        because:
          "Brighter light has more photons, but each of them is as small as before. Only a higher frequency helps.",
      },
    },
    {
      id: "stopping",
      title: "How to measure the speed",
      lines: [
        {
          say: "The electrons fly from the cathode C to the anode A, and a meter shows them as a current.",
          cue: "setup:electrons,anode,meter",
          formula: "",
        },
        {
          say: "Now make the anode negative. It pushes the electrons back, and only the fast ones still arrive.",
          cue: "setup:supply,anode",
        },
        {
          say: "At one voltage even the fastest one turns around. The current is zero. That is the stopping voltage.",
          cue: "current:stop,bright",
          formula: "eV_s = \\tfrac{1}{2}mv^2_{max}",
        },
        {
          say: "Weaker light of the same colour gives a smaller current, but it stops at the same voltage. The colour alone sets the energy.",
          cue: "current:stop,dim,bright",
        },
      ],
      stop: {
        question:
          "You take the blue filter out and put the red one in. What do you have to do to stop the electrons?",
        choices: [
          "Use more negative voltage",
          "Use the same voltage",
          "Move the lamp further away",
          "Use less negative voltage",
        ],
        answer: 3,
        because:
          "Red photons have less energy. After paying $\\phi$, the electron has less left, so it is easier to stop.",
      },
    },
    {
      id: "work",
      title: "In the lab",
      lines: [
        {
          say: "A lamp, a lens, a colour filter, and a tube in a dark box. Other light must not get in, so keep the cover closed when you change the filter.",
          cue: "setup:lamp,lens,filter,box",
          formula: "",
        },
        {
          say: "Set the meter to zero first. Then turn the voltage up until the current just disappears.",
          cue: "steps:4",
        },
        {
          say: "Do it with all five filters. Each wavelength gives a frequency.",
          cue: "table",
          formula: "f = \\dfrac{c}{\\lambda}",
        },
      ],
    },
    {
      id: "graph",
      title: "A line that shows Planck's constant",
      lines: [
        {
          say: "Put both equations together. The stopping voltage grows evenly with the frequency.",
          cue: "line:line",
          formula: "V_s = \\dfrac{h}{e}\\,f - \\dfrac{\\phi}{e}",
        },
        {
          say: "So the slope is h over e, whatever metal it is. Ours gives h within one and a half percent.",
          text: "So the slope is $h/e$, whatever metal it is. Ours is $4.08\\times 10^{-15}$ V s, and gives $h$ within 1.5%.",
          cue: "line:line,slope",
          formula: "h = 6.53\\times 10^{-34}\\text{ J s}",
        },
        {
          say: "The line meets the axis at the threshold frequency. Below it no electrons come out.",
          cue: "line:line,start",
          formula: "f_0 = 3.85\\times 10^{14}\\text{ Hz}",
        },
        {
          say: "Go on down to frequency zero, and you read the work function of the cathode.",
          cue: "line:work",
          formula: "\\phi = hf_0 \\approx 1.57\\text{ eV}",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Write Einstein's equation, and say what each part means.",
          cue: "board:1",
        },
        {
          say: "Show how the slope gives h, and where the work function hides in the graph.",
          cue: "board:3",
        },
        {
          say: "Say what brighter light changes and what not. Light as a wave can't explain that, and photons can.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const nm = rand.of([400, 450, 500, 550]);
    const work = rand.of([1.5, 1.6, 1.8]);
    const per = rand.of([0.4, 0.405, 0.42, 0.43]);
    const start = rand.of([4, 4.4, 5, 5.5]);
    const edge = rand.of([2.1, 2.3, 4.3]);
    return [
      number(
        `Light has a wavelength of ${nm} nm. What is the energy of one photon in eV? Use $E = 1240/\\lambda$.`,
        1240 / nm,
        "eV",
        `$1240/${nm} = ${tidy(1240 / nm)}$ eV.`,
      ),
      number(
        `Light of ${nm} nm falls on a cathode with a work function of ${work} eV. What is the stopping voltage?`,
        1240 / nm - work,
        "V",
        `$${tidy(1240 / nm)} - ${work} = ${tidy(1240 / nm - work)}$ eV are left for the motion, so $V_s = ${tidy(1240 / nm - work)}$ V.`,
        3,
      ),
      number(
        `Your line of $V_s$ against $f$ rises by ${per} V for each $10^{14}$ Hz. What is $h$, in units of $10^{-34}$ J s? Take $e = 1.602\\times 10^{-19}$ C.`,
        per * 16.02,
        "× 10⁻³⁴ J s",
        `$h = e \\times \\text{slope} = 1.602\\times 10^{-19} \\times ${per}\\times 10^{-14} = ${tidy(per * 16.02)}\\times 10^{-34}$ J s.`,
      ),
      number(
        `The line meets the axis at $f_0 = ${start}\\times 10^{14}$ Hz. What is the work function in eV? Take $h = 4.136\\times 10^{-15}$ eV s.`,
        0.4136 * start,
        "eV",
        `$\\phi = hf_0 = 4.136\\times 10^{-15} \\times ${start}\\times 10^{14} = ${tidy(0.4136 * start)}$ eV.`,
      ),
      number(
        `A metal has a work function of ${edge} eV. What is the longest wavelength that still frees electrons, in nm?`,
        1240 / edge,
        "nm",
        `$1240/${edge} \\approx ${tidy(1240 / edge, 0)}$ nm. Longer waves have smaller photons.`,
      ),
      sort(
        rand,
        "What does it change?",
        {
          "The current": [
            "A lamp that is closer",
            "Opening the light aperture further",
          ],
          "The stopping voltage": [
            "Another colour with the same brightness",
            "A cathode of another metal",
          ],
        },
        "How many photons arrive sets the current at a high voltage. The energy of each photon, and the price $\\phi$, set the stopping voltage.",
      ),
      order(
        rand,
        "One reading with a filter: put it in order.",
        [
          "Close the cover and set the meter to zero",
          "Put the filter in and open the cover",
          "Make the anode more and more negative",
          "Stop when the current is just zero",
          "Write down the voltage",
        ],
        "The zero has to be right first, because the whole reading is about the moment when the current is zero.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is the photoelectric effect?",
      say: "Light of a high enough frequency falls on a metal and frees electrons from it.",
    },
    {
      ask: "What is a photon?",
      say: "The smallest portion of light of one frequency. Its energy is $hf$.",
    },
    {
      ask: "What is the work function?",
      say: "The smallest energy that frees an electron from the surface of a metal. It depends on the metal.",
    },
    {
      ask: "What is the threshold frequency?",
      say: "The lowest frequency that still frees electrons, $f_0 = \\phi/h$. There the photon can just pay the work function.",
    },
    {
      ask: "What is the stopping potential?",
      say: "The negative voltage at the anode that just stops the fastest electrons. Then $eV_s = \\tfrac{1}{2}mv^2_{max}$.",
    },
    {
      ask: "What happens when the light gets brighter?",
      say: "More photons arrive each second, so more electrons come out and the current grows. Their greatest speed stays the same.",
    },
    {
      ask: "Why can't light as a wave explain this?",
      say: "A wave would bring enough energy at any frequency, if you only wait or make it brighter. But below the threshold nothing comes out, and above it they come at once.",
    },
    {
      ask: "How do you get Planck's constant from the graph?",
      say: "The slope of the stopping voltage against the frequency is $h/e$. Multiply it by the charge of the electron.",
    },
    {
      ask: "Would another cathode change the slope?",
      say: "No, the slope is always $h/e$. The line only moves up or down, because the work function is another one.",
    },
    {
      ask: "Why is the tube empty of air and in a dark box?",
      say: "In a vacuum the electrons don't hit any gas on their way. In the dark, only the light of the filter counts.",
    },
    {
      ask: "Why is the current sometimes a little negative?",
      say: "Some light also hits the anode and frees electrons there. They run the other way, and shift the zero a little.",
    },
  ],
};
export default lesson;
