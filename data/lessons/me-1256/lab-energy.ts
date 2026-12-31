import {
  arrow,
  box,
  circle,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-eee-me-lab";

/** What is left after each step, for 100 units of fuel. */
const left = [100, 40, 37, 33, 23];
const high = (units: number) => units * 2.7;
const stair = (i: number): Draw => {
  const x = 30 + i * 128;
  return [
    path(`M${x} ${330 - high(left[i])}h92v${high(left[i])}h-92z`, {
      part: `s${i}`,
      tone: i === 4 ? "action" : "ink",
    }),
    text(x + 46, 330 - high(left[i]) - 24, String(left[i]), {
      part: `s${i}`,
      tone: i === 4 ? "action" : "ink",
    }),
    text(x + 46, 362, ["gas", "plant", "lines", "motor", "pump"][i], {
      part: `s${i}`,
    }),
  ];
};

const lesson: Lesson = {
  id: "lab-energy",
  course: "ME 1256",
  title: "Energy as a system: from the source to the use",
  topics: ["Study of energy as a system"],
  asked:
    "The 20, 22 and 23 series studied the big chart in the lab. The board asks simple things about it: which form turns into which, whether energy can be stored, and what it does to the environment.",
  recap: "board",
  stages: {
    map: {
      label:
        "A map of energy. On top the three sources: sunlight, fossil fuel and nuclear. Sunlight drives wind and water, the other two give heat. Both turn into motion, and motion into electricity. A solar cell goes straight from sunlight to electricity. At the bottom the use, and beside it the waste heat.",
      draw: [
        box(60, 6, 170, 52, "sunlight", { part: "sun" }),
        box(250, 6, 180, 52, "fossil fuel", { part: "fossil" }),
        box(450, 6, 150, 52, "nuclear", { part: "atom" }),
        box(100, 98, 190, 52, "wind, water", { part: "wind" }),
        box(360, 98, 170, 52, "heat", { part: "heat" }),
        arrow(180, 58, 180, 96, { part: "sun wind" }),
        arrow(395, 58, 395, 96, { part: "fossil heat" }),
        arrow(500, 58, 500, 96, { part: "atom heat" }),
        box(230, 190, 180, 52, "motion", { part: "motion" }),
        arrow(255, 150, 255, 188, { part: "wind motion" }),
        arrow(385, 150, 385, 188, { part: "heat motion" }),
        box(210, 282, 220, 52, "electricity", { part: "power" }),
        arrow(320, 242, 320, 280, { part: "motion power" }),
        path("M80 58V308H206m-15 -7l15 7l-15 7", {
          part: "cell",
          tone: "action",
        }),
        text(130, 338, "solar cell", { part: "cell", tone: "action" }),
        arrow(320, 334, 320, 366, { part: "power use" }),
        text(320, 388, "light, machines, cooling", { part: "use" }),
        arrow(530, 128, 562, 128, { part: "waste heat", tone: "action" }),
        text(574, 124, "waste", { part: "waste heat", at: "start" }),
        path("M410 216H500M430 308H500", { part: "waste", tone: "action" }),
        path("M500 216V308M500 262H562m-15 -7l15 7l-15 7", {
          part: "waste",
          tone: "action",
        }),
        text(574, 262, "waste", { part: "waste", at: "start" }),
      ],
    },
    stairs: {
      label:
        "Five bars, each lower than the one before. 100 units of gas, 40 after the power plant, 37 after the lines, 33 after the motor, 23 after the pump.",
      draw: [line(14, 330, 666, 330), [0, 1, 2, 3, 4].map(stair)],
    },
    water: {
      label:
        "A dam. Water stands high behind it, runs down through a pipe, and turns a turbine with a generator. The height between the two water levels is H.",
      draw: [
        path("M20 90H230", { part: "lake", tone: "action" }),
        path("M20 116H200M20 142H170", {
          part: "lake",
          tone: "action",
          dashed: true,
        }),
        path("M230 60h50L360 350H230z", { part: "dam" }),
        path("M230 190H262L420 306M230 222H250L404 334", {
          part: "pipe",
          tone: "action",
        }),
        circle(440, 330, 34, "T", { part: "turbine" }),
        circle(440, 196, 38, "G", { part: "generator" }),
        line(440, 234, 440, 296, { part: "turbine generator" }),

        path("M478 196H600", { part: "generator" }),
        text(610, 162, "lines", { part: "generator" }),
        path("M476 350H640", { part: "tail", tone: "action" }),
        path("M560 90V350m-7 -15l7 15l7 -15M553 105l7 -15l7 15", {
          part: "head",
        }),
        path("M300 90H574", { part: "head", dashed: true, tone: "soft" }),
        text(576, 268, "H", { part: "head", at: "start" }),
      ],
    },
    forms: {
      head: ["Machine", "From", "To"],
      rows: [
        ["Engine", "chemical", "motion"],
        ["Generator", "motion", "electric"],
        ["Motor", "electric", "motion"],
        ["Solar cell", "light", "electric"],
        ["Battery, charging", "electric", "chemical"],
        ["Electric bell", "electric", "sound"],
      ],
    },
    kinds: {
      head: ["Source", "Renewable", "Its price"],
      rows: [
        ["Coal, gas", "no", "CO₂, dirty air"],
        ["Nuclear", "no", "nuclear waste"],
        ["Water", "yes", "drowned land"],
        ["Wind, sun", "yes", "much land"],
      ],
    },
    board: {
      points: [
        "Energy is never made or lost, only changed",
        "Nearly all of it began as sunlight",
        "Each step wastes a part as heat",
        "Chain: $\\eta = \\eta_1 \\times \\eta_2 \\times \\eta_3$",
        "Water: $P = \\rho g Q H \\eta$",
      ],
    },
  },
  scenes: [
    {
      id: "map",
      title: "Three sources",
      lines: [
        {
          say: "The chart in the lab looks like a city map. Read it from the top to the bottom: sources, machines, uses.",
          cue: "map:sun,fossil,atom,wind,heat,motion,power,use",
        },
        {
          say: "On top stands sunlight of today. It moves the wind, and it lifts water into the clouds, which rains into the rivers.",
          cue: "map:sun,wind",
        },
        {
          say: "Coal, oil and gas are sunlight too, only very old. Plants caught it millions of years ago.",
          cue: "map:fossil",
        },
        {
          say: "Nuclear fuel is the third source. Its energy sits in the nucleus of the atom, and does not come from the sun.",
          cue: "map:atom",
        },
      ],
    },
    {
      id: "change",
      title: "It only changes its form",
      lines: [
        {
          say: "Fuel gives heat, heat drives a turbine, and the turbine turns a generator. This is the way of most power plants.",
          cue: "map:heat,motion,power",
        },
        {
          say: "Wind and water already move, so they skip the heat. A solar cell skips the motion as well.",
          cue: "map:wind,motion,power,cell",
        },
        {
          say: "Each machine has one form going in and one coming out. Learn some of these pairs.",
          cue: "forms:6",
        },
        {
          say: "Energy can't be made or destroyed. That is the first law. When some seems to be missing, look for the heat.",
          cue: "map:waste",
          formula: "E_{in} = E_{useful} + E_{waste}",
        },
      ],
      stop: {
        question:
          "Water falls through a turbine that turns a generator. Which forms does the energy have, in this order?",
        choices: [
          "Heat, motion, electric",
          "Motion, heat, electric",
          "Energy of height, motion, electric",
          "Chemical, energy of height, motion",
        ],
        answer: 2,
        because:
          "The water stands high, so it has potential energy. Falling turns it into motion, and the generator makes electricity of that. No heat is needed.",
      },
    },
    {
      id: "chain",
      title: "Every step costs",
      lines: [
        {
          say: "Follow a hundred units of gas to a pump. The power plant turns forty of them into electricity. Sixty leave as warm water and exhaust.",
          cue: "stairs:s0,s1",
          formula: "",
        },
        {
          say: "The lines lose a little, the motor loses a little, and the pump loses more.",
          cue: "stairs:s2,s3,s4",
        },
        {
          say: "To get the whole chain, multiply the efficiencies. Never add them.",
          cue: "stairs:s0,s1,s2,s3,s4",
          formula: "0.40 \\times 0.92 \\times 0.90 \\times 0.70 = 0.23",
        },
        {
          say: "So one unit saved at the pump saves more than four units of gas. That is why we look at energy as one system.",
          cue: "stairs:s4,s0",
          formula: "\\dfrac{1}{0.23} = 4.3",
        },
      ],
      stop: {
        question:
          "A plant has an efficiency of 50%, and the machine behind it 80%. How much of the fuel becomes useful work?",
        say: "A plant has an efficiency of fifty percent, and the machine behind it eighty percent. How much of the fuel becomes useful work?",
        choices: ["65%", "40%", "30%", "130%"],
        answer: 1,
        because:
          "$0.5 \\times 0.8 = 0.4$. The machine only gets what the plant has left over. An average like 65% would be too good.",
      },
    },
    {
      id: "water",
      title: "One plant in numbers",
      lines: [
        {
          say: "Take a dam. The power depends on how much water runs each second, and from how high it falls.",
          cue: "water:lake,head,pipe",
          formula: "P = \\rho g Q H \\eta",
        },
        {
          say: "Twelve cubic metres each second from twenty five metres, with eighty five percent efficiency, give two and a half thousand kilowatts.",
          cue: "water:turbine,generator",
          formula: "9.81 \\times 12 \\times 25 \\times 0.85 = 2500",
        },
        {
          say: "The lake is also a store. Electricity itself is hard to keep, so we keep it as high water, or as chemistry in a battery.",
          cue: "water:lake,dam",
          formula: "",
        },
      ],
    },
    {
      id: "cost",
      title: "What it does to nature",
      lines: [
        {
          say: "The lowest row of the chart shows the effects: dirty air and water, waste, noise and heat. Every source has its price.",
          cue: "kinds:4",
        },
        {
          say: "Renewable means that nature brings it back as fast as we use it. Coal needs millions of years for that.",
          cue: "kinds:4",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Say the first law, and give an example of a change that you have seen.",
          cue: "board:1",
        },
        {
          say: "Explain one way through the chart, from the source to the use, and where heat is wasted.",
          cue: "board:3",
        },
        {
          say: "Then work out a chain by multiplying.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [plant, grid, use] = rand.of([
      [40, 90, 80],
      [35, 92, 85],
      [55, 95, 90],
      [45, 90, 60],
    ] as const);
    const whole = (plant * grid * use) / 10000;
    const flow = rand.of([5, 8, 15, 20]);
    const head = rand.of([12, 20, 30]);
    const eta = rand.of([80, 85, 90]);
    const mega = (9810 * flow * head * eta) / 100 / 1e6;
    const [area, sun, cell] = rand.of([
      [10, 800, 18],
      [20, 600, 20],
      [16, 900, 15],
      [25, 700, 20],
    ] as const);
    const watts = rand.of([60, 75, 100]);
    const hours = rand.of([5, 8, 10]);
    const [lamp, light] = rand.of([
      [60, 3],
      [12, 4.8],
      [40, 3.2],
      [9, 3.6],
    ] as const);
    return [
      number(
        `A power plant has ${plant}%, the lines ${grid}% and the motor ${use}% efficiency. How much of the fuel becomes work of the motor?`,
        whole,
        "%",
        `$${plant / 100} \\times ${grid / 100} \\times ${use / 100} = ${tidy(whole / 100, 3)}$, which is ${tidy(whole, 1)}%.`,
      ),
      number(
        `${flow} m³ of water fall ${head} m each second. The plant has ${eta}% efficiency. How much power does it give? Take g = 9.81 m/s².`,
        mega,
        "MW",
        `$1000 \\times 9.81 \\times ${flow} \\times ${head} \\times ${eta / 100} = ${tidy(mega, 3)}$ MW.`,
      ),
      number(
        `Solar panels have ${area} m² and ${cell}% efficiency. The sun gives ${sun} W on each m². How much electric power do they make?`,
        (area * sun * cell) / 100,
        "W",
        `$${area} \\times ${sun} = ${area * sun}$ W of light, times ${cell / 100}: ${tidy((area * sun * cell) / 100, 0)} W.`,
      ),
      number(
        `A fan of ${watts} W runs for ${hours} hours. How many kWh does it use?`,
        (watts * hours) / 1000,
        "kWh",
        `$${watts} \\times ${hours} = ${watts * hours}$ Wh, which is ${tidy((watts * hours) / 1000, 3)} kWh. One kWh is 3.6 MJ.`,
      ),
      number(
        `A lamp takes ${lamp} W and gives ${light} W of light. How much heat does it make each second?`,
        lamp - light,
        "J",
        `What does not become light becomes heat: $${lamp} - ${light} = ${tidy(lamp - light)}$ W, and one watt is one joule each second. Its efficiency is ${tidy((100 * light) / lamp)}%.`,
      ),
      sort(
        rand,
        "Renewable or not?",
        {
          Renewable: ["Wind", "Water of a river", "Sunlight"],
          "Not renewable": ["Natural gas", "Coal", "Uranium"],
        },
        "The first three come back by themselves within days or a year. The others are used up once.",
      ),
      order(
        rand,
        "Put the way of a coal power plant in order, from the source.",
        [
          "Chemical energy in the coal",
          "Heat in the steam",
          "Motion of the turbine",
          "Electricity from the generator",
          "Light of a lamp",
        ],
        "Burning gives heat, the steam pushes the turbine, and the generator sits on its shaft.",
      ),
      choice(
        rand,
        "Why does a steam power plant waste more than half of its heat, even when it is well built?",
        [
          "The second law lets only a part of heat become work",
          "The first law destroys a part of the energy",
          "The generator turns heat back into coal",
          "The lines carry only half of the electricity",
        ],
        "No energy is destroyed. But a heat engine always has to give off heat at a lower temperature.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is energy?",
      say: "The ability to do work. Its unit is the joule.",
    },
    {
      ask: "Can energy be created or destroyed?",
      say: "No. It only changes from one form to another. That is the first law of thermodynamics.",
    },
    {
      ask: "Then why do we say that energy is lost?",
      say: "It has become heat at a low temperature, which we can hardly use. The amount is still there.",
    },
    {
      ask: "Can energy be stored?",
      say: "Yes. As chemical energy in fuel and batteries, as height in a lake, as motion in a flywheel, or as heat.",
    },
    {
      ask: "What happens to the energy in a waterfall?",
      say: "Potential energy becomes kinetic energy while the water falls. At the bottom it becomes heat and sound.",
    },
    {
      ask: "Which change happens in an electric bell?",
      say: "Electric energy becomes motion of the hammer, and that becomes sound.",
    },
    {
      ask: "Why is the sun called the source of nearly all energy?",
      say: "It drives wind, rain and plants, and fossil fuels are old plants and tiny sea life. Only nuclear energy, the heat of the earth and the tides are different.",
    },
    {
      ask: "What is the difference between renewable and non renewable energy?",
      say: "Renewable energy comes back as fast as we use it. Fossil and nuclear fuel are used up.",
    },
    {
      ask: "What is mechanical energy?",
      say: "The sum of kinetic energy, from motion, and potential energy, from position.",
    },
    {
      ask: "Why should we look at energy as a system?",
      say: "Because each step loses something, and each source has effects elsewhere. A good machine at the end is of little use when the chain before it is bad.",
    },
    {
      ask: "Name some effects on the environment.",
      say: "Carbon dioxide and dirty air, warm or polluted water, solid waste, noise, and land that is lost.",
    },
  ],
};
export default lesson;
