import {
  arrow,
  chain,
  circle,
  dot,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { rx, rxTwo, tidy } from "./parts-chem1127-c";

/** Nine atoms of a crystal, with a foreign one in the middle. */
const crystal = (x: number, name: string, part: string): Draw => [
  [0, 1, 2].flatMap((row) =>
    [0, 1, 2].map((column) => {
      const own = row === 1 && column === 1;
      return [
        circle(
          x + column * 100,
          90 + row * 90,
          26,
          own ? name : "Si",
          own ? { part, tone: "action" } : { part },
        ),
        column < 2
          ? path(`M${x + column * 100 + 28} ${86 + row * 90}h44m-44 8h44`, {
              part,
            })
          : [],
        row < 2
          ? path(`M${x + column * 100 - 4} ${118 + row * 90}v34m8 -34v34`, {
              part,
            })
          : [],
      ];
    }),
  ),
];

/** One stage of making a window: silicon, oxide and resist. */
const slice = (
  x: number,
  part: string,
  { oxide, resist }: { oxide: boolean; resist: "whole" | "open" | "gone" },
): Draw => {
  const layer = (y: number, h: number, open: boolean) =>
    open
      ? `M${x} ${y}h46v${h}h-46zM${x + 94} ${y}h46v${h}h-46z`
      : `M${x} ${y}h140v${h}h-140z`;
  return [
    path(`M${x} 270h140v80h-140z`, { part }),
    path(layer(244, 26, oxide), { part, tone: "soft", fill: true }),
    resist === "gone" ? [] : path(layer(220, 24, resist === "open"), { part }),
  ];
};

const lesson: Lesson = {
  id: "silicon-chemistry",
  course: "Chem 1127",
  title: "From sand to chip: the chemistry of silicon",
  topics: ["Chemistry of silicon technology"],
  asked:
    "No paper in the bank asks for it, so this is as deep as 3 to 5 marks: the way from sand to a doped wafer, with its equations.",
  recap: "write",
  stages: {
    way: {
      label:
        "Four steps in a row: sand, raw silicon, trichlorosilane, pure silicon.",
      draw: chain([
        ["sand", "SiO_2"],
        ["raw Si", "98%"],
        ["gas", "SiHCl_3"],
        ["pure Si", "9 nines"],
      ]),
    },
    pull: {
      label:
        "Pulling a crystal. A quartz crucible holds molten silicon at 1414 degrees, with heater coils on both sides. A rod with a small seed turns and rises slowly, and a thick round crystal hangs from it, touching the melt.",
      draw: [
        path("M190 230V350q0 22 22 22H448q22 0 22 -22V230", {
          part: "melt",
        }),
        path("M190 280H270M400 280H470", { part: "melt" }),
        text(335, 330, "molten Si", { part: "melt" }),
        [250, 290, 330].map((y) => [
          circle(160, y, 13, [], { part: "heat", tone: "action" }),
          circle(500, y, 13, [], { part: "heat", tone: "action" }),
        ]),
        text(530, 290, "heater", { part: "heat", tone: "action", at: "start" }),
        path("M326 20V100M344 20V100M326 100L329 122H341L344 100z", {
          part: "seed",
        }),
        text(364, 100, "seed", { part: "seed", at: "start" }),
        path("M329 122L270 176V282Q335 296 400 282V176L341 122", {
          part: "crystal",
        }),
        text(335, 224, "crystal", { part: "crystal" }),
        arrow(240, 170, 240, 70, { part: "seed", tone: "action" }),
        text(222, 116, "slowly up", {
          part: "seed",
          tone: "action",
          at: "end",
        }),
      ],
    },
    doped: {
      label:
        "Two pieces of a silicon crystal. In the left one a phosphorus atom sits in the middle, with one electron left over. In the right one a boron atom sits in the middle, with one electron missing, a hole.",
      draw: [
        crystal(60, "P", "n"),
        crystal(410, "B", "p"),
        dot(194, 146, { part: "n", tone: "action" }),
        text(160, 340, "one electron more", { part: "n", tone: "action" }),
        text(160, 380, "n type", { part: "n" }),
        circle(546, 146, 7, [], { part: "p", tone: "action" }),
        text(510, 340, "one hole", { part: "p", tone: "action" }),
        text(510, 380, "p type", { part: "p" }),
      ],
    },
    window: {
      label:
        "Four cuts through a wafer of silicon with an oxide layer. One: resist on the oxide, and light falls on its middle. Two: the lit resist is washed away. Three: acid has removed the oxide in the opening. Four: the resist is gone, and doping atoms enter the silicon through the window.",
      draw: [
        slice(12, "one", { oxide: false, resist: "whole" }),
        slice(182, "two", { oxide: false, resist: "open" }),
        slice(352, "three", { oxide: true, resist: "open" }),
        slice(522, "four", { oxide: true, resist: "gone" }),
        [70, 94].map((x) =>
          arrow(x, 140, x, 212, { part: "one", tone: "action" }),
        ),
        line(12, 126, 58, 126, { part: "one" }),
        line(106, 126, 152, 126, { part: "one" }),
        text(82, 94, "light", { part: "one", tone: "action" }),
        text(252, 184, "wash", { part: "two", tone: "action" }),
        text(422, 184, "HF", { part: "three", tone: "action" }),
        [580, 604].map((x) =>
          arrow(x, 200, x, 262, { part: "four", tone: "action" }),
        ),
        path("M566 270Q568 302 592 302Q616 302 618 270", {
          part: "four",
          tone: "action",
        }),
        text(592, 172, "P atoms", { part: "four", tone: "action" }),
        text(82, 324, "Si", { part: "one" }),
        text(252, 324, "Si", { part: "two" }),
        text(422, 324, "Si", { part: "three" }),
        text(592, 328, "Si", { part: "four" }),
        [82, 252, 422, 592].map((x, i) =>
          text(x, 382, String(i + 1), {
            part: ["one", "two", "three", "four"][i],
          }),
        ),
      ],
    },
    oxide: {
      head: ["Growing $\\mathrm{SiO_2}$", "Dry", "Wet"],
      rows: [
        ["Gas", "$\\mathrm{O_2}$", "steam"],
        ["Speed", "slow", "about 10 times faster"],
        ["Quality", "dense, very good", "a little looser"],
        ["Used for", "gate of a transistor", "thick layers"],
      ],
    },
    write: {
      steps: [
        `$${rx("SiO2 + 2C -> Si + 2CO")}$`,
        `$${rx("Si + 3HCl -> SiHCl3 + H2")}$, distil, and back`,
        "Pull one crystal, saw it into wafers",
        `$${rx("Si + O2 -> SiO2")}$, resist, light, HF`,
        "Dope: P or As for n type, B for p type",
      ],
    },
  },
  scenes: [
    {
      id: "pure",
      title: "Make it pure",
      lines: [
        {
          say: "Sand is silicon with oxygen. At about nineteen hundred degrees, carbon pulls the oxygen away.",
          cue: "way:1,2",
          formula: rx("SiO2 + 2C -> Si + 2CO"),
        },
        {
          say: "Now it is about ninety eight percent pure. For a chip that is terribly dirty: one wrong atom in a billion can matter.",
          cue: "way:2",
          formula: "",
        },
        {
          say: "A solid is hard to clean, a liquid is easy. So turn it into trichlorosilane, which boils at thirty two degrees.",
          cue: "way:3",
          formula: rx("Si + 3HCl -> SiHCl3 + H2"),
        },
        {
          say: "Distil it again and again. Then hydrogen turns it back into silicon, at eleven hundred degrees. It is the same reaction backwards.",
          cue: "way:3,4",
          formula: rx("SiHCl3 + H2 -> Si + 3HCl"),
        },
      ],
      stop: {
        question:
          "Why is the raw silicon turned into $\\mathrm{SiHCl_3}$ at all?",
        say: "Why is the raw silicon turned into trichlorosilane at all?",
        choices: [
          "Because the gas conducts better than silicon",
          "Because chlorine is needed in the chip",
          "Because it can be distilled, and so gets very pure",
          "Because silicon does not melt",
        ],
        answer: 2,
        because:
          "Its impurities boil at other temperatures, so distillation separates them. The chlorine leaves again as HCl.",
      },
    },
    {
      id: "crystal",
      title: "One single crystal",
      lines: [
        {
          say: "Pure is not enough. The atoms must stand in one order through the whole piece, because electrons stumble at every border.",
          cue: "pull:crystal",
          formula: "",
        },
        {
          say: "So melt it at fourteen hundred fourteen degrees. Dip in a small seed crystal, turn it, and pull it up very slowly.",
          cue: "pull:melt,heat,seed",
        },
        {
          say: "The melt freezes onto the seed, atom by atom, in the same order. This is the Czochralski method. Then it is sawn into wafers.",
          cue: "pull:crystal,seed",
        },
      ],
    },
    {
      id: "dope",
      title: "Doping",
      lines: [
        {
          say: "Silicon has four outer electrons, all busy in bonds. So the pure crystal hardly conducts.",
          cue: "doped",
        },
        {
          say: "Phosphorus has five. Four go into bonds, and the fifth is free to move: n type.",
          cue: "doped:n",
        },
        {
          say: "Boron has only three. One bond misses an electron, and this hole can move: p type.",
          cue: "doped:p",
        },
        {
          say: "The dopant comes as an oxide or a gas. In a hot oven its atoms go into the silicon.",
          cue: "doped:n,p",
          formula: rxTwo("2P2O5 + 5Si -> 4P + 5SiO2"),
        },
      ],
      stop: {
        question:
          "Arsenic stands below phosphorus in the periodic table. What does it make of silicon?",
        choices: [
          "p type, because it is heavier",
          "Nothing, because the hole and the electron cancel",
          "p type, because it takes an electron",
          "n type, because it has five outer electrons",
        ],
        answer: 3,
        because:
          "The number of outer electrons counts. Group 15 (P, As, Sb) gives electrons, group 13 (B, Al, Ga) gives holes.",
      },
    },
    {
      id: "window",
      title: "Oxide and windows",
      lines: [
        {
          say: "Doping should go only to certain places. For that, silicon has a gift: its own oxide is a tight, hard cover.",
          cue: "window:one",
          formula: rx("Si + O2 -> SiO2"),
        },
        {
          say: "It grows in dry oxygen, or much faster in steam.",
          cue: "oxide",
          formula: rx("Si + 2H2O -> SiO2 + 2H2"),
        },
        {
          say: "Spread a resist on it, and shine light through a mask. Where light fell, the resist can be washed away.",
          cue: "window:one,two",
          formula: "",
        },
        {
          say: "Hydrofluoric acid opens the oxide there. It eats glass, and burns skin badly, but it stops at the silicon.",
          cue: "window:three",
          formula: rx("SiO2 + 6HF -> H2SiF6 + 2H2O"),
        },
        {
          say: "Take the resist off. Through this window the dopant enters. Repeat it many times with new masks, and you have a chip.",
          cue: "window:four",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Go from sand to raw silicon to the pure one, with the three equations.",
          cue: "write:2",
        },
        {
          say: "Draw the crucible with the seed, and say why one single crystal is needed.",
          cue: "write:3",
        },
        {
          say: "Then oxide, window and doping, with the drawing of the four cuts.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const kilo = rand.of([10, 25, 40]);
    const sand = (kilo * 60.09) / 28.09;
    const made = rand.of([5, 8, 12]);
    const oxide = rand.of([50, 100, 250, 400]);
    const share = rand.of([1, 2, 5]);
    const zeros = rand.of([7, 8, 6]);
    return [
      number(
        `How much $\\mathrm{SiO_2}$ is needed for ${kilo} kg of silicon, if nothing is lost? (Si = 28.09, O = 16.00)`,
        sand,
        "kg",
        `One mole of $\\mathrm{SiO_2}$, 60.09 g, gives one mole of Si, 28.09 g: $${kilo} \\times \\dfrac{60.09}{28.09} = ${tidy(sand)}$ kg.`,
      ),
      number(
        `$${rx("SiHCl3 + H2 -> Si + 3HCl")}$. How much $\\mathrm{SiHCl_3}$ gives ${made} kg of silicon? ($\\mathrm{SiHCl_3}$ = 135.5, Si = 28.09)`,
        (made * 135.5) / 28.09,
        "kg",
        `$${made} \\times \\dfrac{135.5}{28.09} = ${tidy((made * 135.5) / 28.09)}$ kg. Most of the mass is chlorine.`,
      ),
      number(
        `An oxide layer of ${oxide} nm uses up silicon of 0.44 times its thickness. By how much does the surface rise above the old one, in nm?`,
        0.56 * oxide,
        "nm",
        `$0.44 \\times ${oxide} = ${tidy(0.44 * oxide)}$ nm grow into the silicon, so the other ${tidy(0.56 * oxide)} nm stand above it.`,
      ),
      number(
        `Silicon has $5 \\times 10^{22}$ atoms in 1 cm³. ${share} of every $10^{${zeros}}$ atoms is phosphorus. How many free electrons does it give, in units of $10^{14}$ per cm³?`,
        (share * 5 * 10 ** (22 - zeros)) / 1e14,
        "",
        `$5 \\times 10^{22} \\times ${share}/10^{${zeros}} = ${share * 5} \\times 10^{${22 - zeros}}$, one electron from each P atom. That is ${(share * 5 * 10 ** (22 - zeros)) / 1e14} times $10^{14}$.`,
      ),
      sort(
        rand,
        "Which type does each make of silicon?",
        {
          "n type": ["Phosphorus", "Arsenic", "Antimony"],
          "p type": ["Boron", "Gallium"],
        },
        "Five outer electrons give one away: n. Three leave a hole: p.",
      ),
      order(
        rand,
        "From sand to a wafer. In which order?",
        [
          "Reduce sand with carbon",
          "Make $\\mathrm{SiHCl_3}$ and distil it",
          "Turn it back into silicon with hydrogen",
          "Melt it and pull a single crystal",
          "Saw it into wafers",
        ],
        "First pure, then ordered, then cut. Doing it the other way round would lose the order again.",
      ),
      choice(
        rand,
        "Why does hydrofluoric acid open the oxide, but leave the silicon?",
        [
          "It forms $\\mathrm{H_2SiF_6}$ with the oxide, but can't oxidize silicon",
          "It melts the oxide, but silicon melts higher",
          "It is a strong acid, and silicon is a base",
          "It dissolves only what was lit",
        ],
        "The fluorine takes the silicon of the oxide, the hydrogen takes its oxygen. Pure silicon would first have to be oxidized.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Describe how very pure silicon and then a single crystal are made from sand. Give the equations, and draw how the crystal is pulled.",
      guide: [
        [
          1,
          `Reduction in the electric furnace: $${rx("SiO2 + 2C -> Si + 2CO")}$, about 98% pure`,
        ],
        [
          1,
          `$${rx("Si + 3HCl -> SiHCl3 + H2")}$ at about 300 °C. The product boils at 32 °C and is distilled`,
        ],
        [
          1,
          `$${rx("SiHCl3 + H2 -> Si + 3HCl")}$ at about 1100 °C: polycrystalline silicon, better than 99.9999999%`,
        ],
        [
          1,
          "Drawing: quartz crucible with melt and heater, and a seed on a rod that turns and rises",
        ],
        [
          1,
          "The melt freezes on the seed in the same order of atoms, so the whole rod is one crystal. A dopant can be added to the melt",
        ],
      ],
    }),
  ],
  past: { test: [], final: [] },
};
export default lesson;
