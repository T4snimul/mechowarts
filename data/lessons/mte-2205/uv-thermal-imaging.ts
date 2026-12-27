import {
  arrow,
  box,
  circle,
  graph,
  line,
  path,
  text,
  type Draw,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { flow, trace } from "./parts";

/** The place of a wavelength in micrometres. Every step of ten is as wide. */
const at = (length: number) => 50 + 190 * Math.log10(length / 0.1);
const slower = Math.log(9) / 570;

const spectrum: Draw = [
  trace(
    (x) => [
      x,
      62 +
        28 *
          Math.sin(
            (2 * Math.PI * (1 - Math.exp(-slower * (x - 50)))) / (15 * slower),
          ),
    ],
    50,
    620,
    { part: "energy", tone: "soft" },
    600,
  ),
  box(at(0.1), 175, at(0.4) - at(0.1), 80, "UV", { part: "uv" }),
  box(at(0.4), 175, at(0.75) - at(0.4), 80, [], { part: "visible" }),
  line(191, 175, 191, 156, { part: "visible" }),
  text(191, 136, "visible", { part: "visible" }),
  path(`M${at(0.75)} 175H620M${at(0.75)} 255H620`, { part: "ir" }),
  text(308, 215, "infrared", { part: "ir" }),
  path(`M${at(8)} 175H${at(14)}V255H${at(8)}Z`, {
    part: "warm",
    tone: "action",
    fill: true,
  }),
  line(435, 175, 435, 156, { part: "warm", tone: "action" }),
  text(435, 136, "warm bodies", { part: "warm", tone: "action" }),
  [
    [0.1, "0.1 µm"],
    [1, "1"],
    [10, "10"],
    [100, "100"],
  ].map(([length, name]) => [
    line(at(Number(length)), 255, at(Number(length)), 267),
    text(at(Number(length)), 292, String(name), { small: true }),
  ]),
  arrow(620, 345, 50, 345, { part: "energy" }),
  text(335, 380, "more energy", { part: "energy" }),
];

const spectro: Draw = [
  circle(56, 66, 34, [], { part: "lamp" }),
  path("M42 80l14 -30 14 30", { part: "lamp" }),
  text(140, 40, "lamp", { part: "lamp" }),
  flow(82, 90, 180, 184, { part: "lamp", tone: "action" }),
  path(
    "M150 184l12 -7 3 14 12 -7 3 14 12 -7 3 14 12 -7 3 14 12 -7 3 14L217 235L142 200Z",
    { part: "mono" },
  ),
  text(180, 266, "grating", { part: "mono" }),
  path("M202 200L340 118M202 200L340 158M202 202L340 238", {
    part: "mono",
    tone: "soft",
  }),
  path("M340 96V190M340 212V270", { part: "mono" }),
  text(340, 70, "slit", { part: "mono" }),
  path("M206 201H422", { part: "mono light", moves: true }),
  text(384, 170, "I_0", { part: "sample" }),
  path("M424 130V270H476V130M424 156H476", { part: "sample" }),
  text(450, 302, "sample", { part: "sample" }),
  flow(424, 201, 526, 201, { part: "sample detector", tone: "action" }),
  text(503, 170, "I", { part: "detector" }),
  box(530, 166, 144, 70, "detector", { part: "detector" }),
  arrow(602, 239, 602, 292, { part: "detector" }),
  circle(602, 330, 34, "A", { part: "detector", tone: "action" }),
];

/** Four blocks in a row, with the sample in its place. */
const blocks = (y: number, names: string[], part: string) =>
  names.map((name, i) => [
    box(8 + i * 174, y, 142, 70, name, {
      part,
      tone: name === "sample" ? "action" : "ink",
    }),
    i ? arrow(-21 + i * 174, y + 35, 4 + i * 174, y + 35, { part }) : [],
  ]);

const heat = [
  [0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0],
  [1, 1, 2, 1, 0],
  [0, 1, 2, 1, 1],
  [0, 0, 1, 0, 0],
];
const camera: Draw = [
  box(10, 150, 110, 120, ["warm", "motor"], { part: "motor" }),
  path("M124 210L262 122M124 210H262M124 210L262 298", {
    part: "rays",
    tone: "action",
  }),
  path("M262 122L408 204M262 210H408M262 298L408 216", {
    part: "rays",
    tone: "action",
  }),
  path("M262 100Q298 210 262 320Q226 210 262 100Z", { part: "lens" }),
  text(250, 40, "germanium lens", { part: "lens" }),
  path("M262 90V72H670V356H262V330"),
  path(
    "M412 140H434V280H412ZM412 160H434M412 180H434M412 200H434M412 220H434M412 240H434M412 260H434",
    { part: "pixels", tone: "action" },
  ),
  text(423, 318, "pixels", { part: "pixels", tone: "action" }),
  arrow(440, 210, 494, 210, { part: "screen" }),
  heat.map((row, i) =>
    row.map((warm, j) =>
      path(`M${502 + j * 30} ${136 + i * 30}h26v26h-26z`, {
        part: "screen",
        fill: warm > 0,
        tone: warm === 2 ? "action" : "soft",
      }),
    ),
  ),
  text(575, 318, "screen", { part: "screen" }),
];

const lesson: Lesson = {
  id: "uv-thermal-imaging",
  course: "MTE 2205",
  title: "Seeing the invisible: UV and thermal imaging",
  topics: ["UV", "Thermal imaging"],
  asked:
    "One final asked it: in 2016, 4 marks for the drawings of two spectrophotometers, and for what a thermal imaging sensor is. So know the blocks of both, and the camera.",
  recap: "write",
  stages: {
    spectrum: {
      label:
        "The spectrum of light by wavelength, from 0.1 to 100 micrometres. UV lies left of the visible light, infrared right of it. Warm bodies send out infrared of about 8 to 14 micrometres. Shorter waves have more energy.",
      draw: spectrum,
    },
    curve: {
      label:
        "Signal against wavelength. A silicon carbide diode answers only below 380 nanometres. A silicon diode answers to all the visible light, and to infrared up to 1100.",
      draw: [
        graph({
          at: [40, 60, 590, 270],
          x: [200, 1150],
          y: [0, 1.1],
          xName: "wavelength in nm",
          yName: "signal",
          curves: [
            {
              f: (x) =>
                x < 380 ? 0.9 * Math.exp(-(((x - 280) / 48) ** 2)) : 0,
              part: "sic",
              to: 384,
              tone: "action",
            },
            {
              f: (x) =>
                Math.max(
                  0,
                  Math.min(1, (x - 280) / 640) -
                    (x > 900 ? ((x - 900) / 205) ** 2 : 0),
                ),
              part: "silicon",
              from: 280,
              to: 1108,
            },
          ],
        }),
        path("M152 100V330M382 100V330", { part: "visible", dashed: true }),
        text(152, 358, "380", { part: "visible sic", small: true }),
        text(267, 90, "visible", { part: "visible" }),
        text(66, 80, "SiC", { part: "sic", tone: "action", at: "start" }),
        text(500, 250, "silicon", { part: "silicon" }),
      ],
    },
    gap: {
      label:
        "The energy of an electron in silicon and in silicon carbide. In silicon the gap is small, and visible light lifts the electron over it. In silicon carbide the gap is wide: visible light is too weak, and only UV reaches the upper band.",
      draw: [
        box(30, 320, 250, 36, [], { part: "silicon" }),
        path("M30 60V253H280V60", { part: "silicon" }),
        arrow(100, 320, 100, 182, { part: "silicon" }),
        text(195, 287, "visible", { part: "silicon" }),
        text(155, 388, "silicon", { part: "silicon" }),
        box(360, 320, 290, 36, [], { part: "sic" }),
        path("M360 30V124H650V30", { part: "sic" }),
        line(420, 320, 420, 192, { part: "sic", dashed: true }),
        path("M409 169l22 22m0 -22l-22 22", { part: "sic" }),
        text(440, 290, "visible", { part: "sic", at: "start" }),
        arrow(590, 320, 590, 64, { part: "sic uv", tone: "action" }),
        text(606, 230, "UV", { part: "sic uv", tone: "action", at: "start" }),
        text(508, 154, "wide gap", { part: "sic" }),
        text(505, 388, "SiC", { part: "sic" }),
      ],
    },
    uses: {
      head: ["UV sensor in", "because"],
      rows: [
        ["Fire alarm", "a flame sends out UV"],
        ["UV index", "UV burns the skin"],
        ["Ink and glue", "UV hardens them"],
        ["Clean water", "a UV lamp kills germs"],
      ],
    },
    spectro: {
      label:
        "A UV spectrophotometer. The light of a lamp falls on a grating, which spreads it. A slit lets one wavelength through. It passes the sample, and a detector measures what is left. The meter shows the absorbance.",
      draw: spectro,
    },
    rows: {
      label:
        "Two rows of blocks. UV-VIS: lamp, grating, sample, detector. Infrared: hot rod, sample, grating, heat sensor.",
      draw: [
        text(10, 40, "UV-VIS", { part: "uv", at: "start" }),
        blocks(75, ["lamp", "grating", "sample", "detector"], "uv"),
        text(10, 230, "infrared", { part: "ir", at: "start" }),
        blocks(265, ["hot rod", "sample", "grating", "detector"], "ir"),
        text(601, 368, "feels heat", { part: "ir" }),
        text(601, 178, "sees light", { part: "uv" }),
      ],
    },
    two: {
      head: ["", "UV-VIS", "Infrared"],
      rows: [
        ["Source", "deuterium lamp", "hot rod"],
        ["Window", "quartz", "salt"],
        ["Detector", "photodiode", "thermocouple"],
        ["Tells", "how much", "what it is"],
      ],
    },
    camera: {
      label:
        "A thermal camera. Infrared from a warm motor goes through a germanium lens onto an array of pixels. The screen shows the motor in false colours.",
      draw: camera,
    },
    pixel: {
      label:
        "One pixel, a microbolometer. A thin plate hangs on two thin legs above a chip. Infrared falls on it from above.",
      draw: [
        path(
          "M90 330L230 240H640L500 330ZM90 330V352H500V330M500 352L640 262V240",
          {
            part: "chip",
          },
        ),
        text(330, 300, "readout chip", { part: "chip" }),
        path("M150 172V300M570 108V262", { part: "leg" }),
        path("M150 172L262 104H290V110M570 108L458 176H430V170", {
          part: "leg",
        }),
        text(172, 118, "leg", { part: "leg", at: "end" }),
        path("M190 170L290 110H530L430 170Z", { part: "plate" }),
        path("M190 170V178H430V170M430 178L530 118V110", { part: "plate" }),
        text(360, 141, "thin plate", { part: "plate" }),
        [310, 360, 410].map((x) =>
          flow(x, 10, x, 100, { part: "rays", tone: "action" }),
        ),
        text(436, 40, "infrared", {
          part: "rays",
          tone: "action",
          at: "start",
        }),
      ],
    },
    pipe: {
      label:
        "A shiny pipe with a ring of dull tape. The whole pipe has 80 degrees. The camera reads 30 on the shiny metal and 80 on the tape.",
      draw: [
        path("M60 180H590M60 290H590", { part: "shiny" }),
        path("M590 180Q612 235 590 290Q568 235 590 180Z", { part: "shiny" }),
        path("M60 180Q38 235 60 290", { part: "shiny" }),
        text(470, 235, "80 °C", { part: "shiny" }),
        path("M290 180H370Q392 235 370 290H290Q312 235 290 180Z", {
          part: "tape",
          tone: "action",
          fill: true,
        }),
        arrow(170, 170, 170, 92, { part: "shiny", dashed: true }),
        [300, 330, 360].map((x) =>
          arrow(x, 170, x, 92, { part: "tape", tone: "action" }),
        ),
        text(170, 60, "30°", { part: "shiny" }),
        text(330, 60, "80°", { part: "tape", tone: "action" }),
        text(170, 330, "shiny", { part: "shiny" }),
        text(335, 330, "dull tape", { part: "tape", tone: "action" }),
        text(500, 60, "camera reads", { part: "tape shiny" }),
      ],
    },
    write: {
      steps: [
        "UV-VIS: lamp, grating, slit, sample, detector",
        "$A = \\log_{10}(I_0/I) = \\varepsilon cl$",
        "Infrared: hot rod, sample first, heat sensor",
        "UV diode: $\\lambda_{max} = 1240/E_g$",
        "Camera: germanium lens, pixels, false colours",
        "Uses: loose joints, bearings, heat leaks, night",
      ],
    },
  },
  scenes: [
    {
      id: "spectrum",
      title: "Light we can't see",
      lines: [
        {
          say: "Our eyes see only a narrow part of the light. Shorter waves are ultraviolet, or UV. Longer ones are infrared.",
          cue: "spectrum:visible,uv,ir",
        },
        {
          say: "Short waves carry much energy. That is why UV burns the skin and hardens glue.",
          cue: "spectrum:uv,energy",
        },
        {
          say: "Around ten micrometres lies the infrared that every warm body sends out, even in the dark.",
          text: "Around 10 µm lies the infrared that every warm body sends out, even in the dark.",
          cue: "spectrum:warm",
        },
      ],
    },
    {
      id: "diode",
      title: "A diode for UV only",
      lines: [
        {
          say: "A photodiode turns light into a current. But one of silicon also sees lamps and the sun, and they are much stronger than the UV.",
          cue: "curve:silicon,visible",
        },
        {
          say: "Light has to lift an electron over the band gap. In silicon carbide this gap is wide, and only UV has enough energy.",
          cue: "gap:sic,uv",
          formula:
            "\\lambda_{max} = \\dfrac{1240}{E_g} \\quad (\\text{nm, eV})",
        },
        {
          say: "So such a diode sees nothing above about three hundred eighty nanometres. It is blind to visible light.",
          text: "So such a diode sees nothing above about 380 nm. It is blind to visible light.",
          cue: "curve:sic,visible",
        },
        {
          say: "A flame sends out very short UV. Ozone keeps this part of the sunlight away from the ground. So a sensor for it finds a fire even by day.",
          cue: "uses:1",
          formula: "",
        },
      ],
      stop: {
        question: "Why is a plain silicon diode a poor UV sensor?",
        choices: [
          "Its band gap is too wide",
          "Visible light also gives it a current",
          "UV has too little energy for it",
          "It only sees flames",
        ],
        answer: 1,
        because:
          "Its gap is small, so even weak visible light lifts electrons over it. The little UV drowns in this current.",
      },
    },
    {
      id: "sample",
      title: "What is in the water?",
      lines: [
        {
          say: "Many substances absorb UV, which means they swallow it. A spectrophotometer measures this. A grating spreads the light of its lamp by wavelength.",
          cue: "spectro:lamp,mono",
        },
        {
          say: "The slit lets only one wavelength pass. Grating and slit together are the monochromator.",
          cue: "spectro:mono,light",
        },
        {
          say: "The more substance is in the sample, the less light comes out. The log of light in over light out is the absorbance.",
          cue: "spectro:sample,detector",
          formula: "A = \\log_{10}\\dfrac{I_0}{I} = \\varepsilon c l",
        },
        {
          say: "An infrared one has a hot rod as its lamp, and a detector that feels heat. And here the sample stands before the grating.",
          cue: "rows:ir",
          formula: "",
        },
        {
          say: "UV tells how much there is. Infrared tells which substance it is, because every kind of bond takes its own waves.",
          cue: "two",
        },
      ],
      stop: {
        question:
          "Only a tenth of the light comes out of a sample. How big is its absorbance?",
        choices: ["0.1", "0.9", "1", "10"],
        answer: 2,
        because:
          "$I_0/I = 10$, and $\\log_{10} 10 = 1$. If only a hundredth came out, it would be 2.",
      },
    },
    {
      id: "camera",
      title: "A picture of heat",
      lines: [
        {
          say: "A thermal camera needs no lamp, because the warm motor itself sends out infrared.",
          cue: "camera:motor,rays",
        },
        {
          say: "Glass stops these long waves. So the lens is made of germanium. To our eyes it is a dark mirror.",
          cue: "camera:lens,rays",
        },
        {
          say: "Behind it lie thousands of tiny plates, the microbolometers. Each one is a pixel. It gets a little warmer, and its resistance changes.",
          cue: "pixel:plate,rays",
          formula: "\\Delta R = \\alpha R\\, \\Delta T",
        },
        {
          say: "Thin legs keep the heat in the plate. The chip below reads all pixels, and each value gets a colour.",
          cue: "pixel:leg,chip",
          formula: "",
        },
        {
          say: "Shiny metal has a low emissivity: it sends out little, and mirrors the room. So a hot pipe looks cold. Dull tape on it shows the truth.",
          cue: "pipe:shiny,tape",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the UV instrument as blocks, and give the absorbance.",
          cue: "write:2",
        },
        {
          say: "For infrared, draw it again with the sample in front, and name the hot rod and the heat sensor.",
          cue: "write:3",
        },
        {
          say: "For a UV sensor, give the wide gap and one use, such as a fire alarm.",
          cue: "write:4",
        },
        {
          say: "For a thermal camera, draw lens, pixels and screen, and explain one pixel.",
          cue: "write:5",
        },
        {
          say: "Finish with two uses, and with the trouble that shiny metal makes.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [name, gap] = rand.of([
      ["Silicon carbide", 3.26],
      ["Gallium nitride", 3.4],
      ["Diamond", 5.5],
      ["Silicon", 1.12],
    ] as const);
    const share = rand.of([1, 10, 20, 25, 50]);
    const known = rand.of([0.2, 0.3, 0.4]);
    const times = rand.of([1.5, 2, 2.5, 3]);
    const ohms = rand.of([50, 100, 200]);
    const warmer = rand.of([0.02, 0.05, 0.1]);
    const tidy = (value: number) => Number(value.toFixed(3));
    return [
      number(
        `${name} has a band gap of ${gap} eV. Up to which wavelength can a photodiode of it see light, in nm?`,
        1240 / gap,
        "nm",
        `$1240/${gap} = ${Math.round(1240 / gap)}$ nm. ${1240 / gap < 390 ? "Visible light starts at about 380 nm, so the diode sees (almost) only UV." : "So it sees all visible light and some infrared."}`,
      ),
      number(
        `${share}% of the light comes out of a sample. How big is its absorbance? Give at least two decimals.`,
        Math.log10(100 / share),
        "",
        `$A = \\log_{10}(100/${share}) = ${tidy(Math.log10(100 / share))}$.`,
      ),
      number(
        `A sample with 2 mg/L of a dye has an absorbance of ${known}. An unknown one in the same glass has ${tidy(known * times)}. How much dye is in it, in mg/L?`,
        2 * times,
        "mg/L",
        `The absorbance grows with the concentration, so $2 \\times ${tidy(known * times)}/${known} = ${2 * times}$ mg/L.`,
      ),
      order(
        rand,
        "Put the way through a thermal camera in order.",
        [
          "A warm bearing sends out infrared",
          "The germanium lens makes a picture on the array",
          "Every plate gets a little warmer",
          "The resistance of every plate is read",
          "Each value becomes a colour",
        ],
        "The colours come last. They stand for temperatures, and are chosen by the software.",
      ),
      number(
        `A pixel of a thermal camera has ${ohms} kΩ. For each °C its resistance changes by 2%. How much does it change when the plate gets ${warmer} °C warmer, in Ω?`,
        ohms * 1000 * 0.02 * warmer,
        "Ω",
        `$0.02 \\times ${ohms * 1000} \\times ${warmer} = ${tidy(ohms * 1000 * 0.02 * warmer)}$ Ω. That is only ${tidy(2 * warmer)}% of it, so the readout has to be very good.`,
      ),
      sort(
        rand,
        "UV or long wave infrared?",
        {
          UV: [
            "It has enough energy to harden glue",
            "A diode of silicon carbide sees it",
            "It shows a flame in full sunlight",
          ],
          "Long infrared": [
            "Every warm body sends it out",
            "It passes a lens of germanium",
          ],
        },
        "UV has short waves with much energy. The infrared of warm bodies has waves of about 10 µm, and only warms what it hits.",
      ),
      choice(
        rand,
        "You point a thermal camera at a closed window. What does it show?",
        [
          "The temperature of the glass",
          "The people behind the glass",
          "Nothing, because glass sends out no heat",
          "The visible picture of the garden",
        ],
        "Glass stops waves of about 10 µm. So the camera sees the heat of the pane itself, and never what is behind it.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "One laboratory has to find how much of a known dye is in river water. Another has to find out which plastic a film is made of. Choose an instrument for each, draw both as blocks, and explain where they differ.",
      guide: [
        [
          1,
          "Dye: a UV-VIS spectrophotometer, drawn as lamp, grating with slit, sample, detector, display",
        ],
        [
          1,
          "Plastic: an infrared one, drawn as hot rod, sample, grating with slit, detector, display",
        ],
        [
          1,
          "Different parts: deuterium and tungsten lamp against a hot rod, photodiode against thermocouple, quartz against salt",
        ],
        [
          1,
          "$A = \\varepsilon cl$ gives the amount. In infrared, the waves that are missing show the bonds, and so the substance",
        ],
      ],
      figure: { label: "A UV spectrophotometer.", draw: spectro },
    }),
    () => ({
      ask: "A joint in a switch cabinet is loose and gets hot, but nobody may touch it. Explain with a drawing how a thermal camera finds it. Why can a polished copper bar beside it look cold, although it is just as hot?",
      guide: [
        [
          1,
          "The drawing: warm part, germanium lens, array of microbolometers, readout, screen",
        ],
        [
          1,
          "The joint sends out infrared of about 8 to 14 µm. The lens makes a picture of it on the array",
        ],
        [
          1,
          "Each plate gets warmer, its resistance changes, and the value is shown as a colour",
        ],
        [
          1,
          "Polished metal has a low emissivity. It sends out little and mirrors the cooler room. Dull tape or paint helps",
        ],
      ],
      figure: { label: "The parts of a thermal camera.", draw: camera },
    }),
  ],
  past: { test: [], final: ["e56e38f6-2653-47c8-9d4c-5f3781814b84"] },
};
export default lesson;
