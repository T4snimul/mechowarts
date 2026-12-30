import {
  arrow,
  box,
  chain,
  line,
  text,
  type Draw,
  type Look,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { span, tidy } from "../me-2155/parts-statics";
import { cross, plate, ring } from "./parts-lab-me";

/** A plate with a hole in its middle, whatever its width is. */
const part = (x: number, w: number, size: string, look: Look): Draw => [
  plate(x, 130, w, 130, look),
  ring(x + w / 2, 195, 30, look),
  cross(x + w / 2, 195, 44, look),
  span(x, 310, x + w, 310, size, { ...look, tone: "action" }),
];

const lesson: Lesson = {
  id: "cad-catia-creo-nx",
  course: "ME 2130",
  title: "CATIA, Pro/Engineer and NX: what they are for",
  topics: ["CATIA", "Pro/Engineer", "Uni-graphics NX etc."],
  asked:
    "The last three topics of the syllabus. No sheet or report of the earlier series that we have uses these programs, so expect only short questions: who makes them, what they are good at, and how they differ from SolidWorks.",
  recap: "board",
  stages: {
    programs: {
      head: ["Program", "Maker", "Known for"],
      rows: [
        ["CATIA", "Dassault Systèmes", "aircraft, cars, surfaces"],
        ["Creo", "PTC", "was Pro/Engineer"],
        ["NX", "Siemens", "was Unigraphics"],
        ["SolidWorks", "Dassault Systèmes", "machines, easy start"],
      ],
    },
    idea: {
      label:
        "A plate 40 wide with a hole in its middle. Its width is changed to 70, and the hole is still in the middle of the wider plate.",
      draw: [
        part(60, 150, "40", { part: "first" }),
        arrow(250, 195, 324, 195, { part: "step", tone: "action" }),
        part(364, 262, "70", { part: "second" }),
        text(135, 86, "before", { part: "first" }),
        text(495, 86, "after", { part: "second" }),
      ],
    },
    flow: {
      label:
        "Three boxes in a row: CAD draws the part, CAE tests it in the computer, and CAM makes the path for the tool.",
      draw: [
        chain(["CAD", "CAE", "CAM"], { y: 160, h: 96, gap: 70 }),
        text(100, 254, "shape", { part: "1" }),
        text(340, 254, "test", { part: "2" }),
        text(580, 254, "tool path", { part: "3" }),
        box(10, 304, 660, 64, "one file in NX", {
          part: "one",
          tone: "action",
        }),
      ],
    },
    exchange: {
      label:
        "A part goes from CATIA into a STEP file, and from there into SolidWorks. Below, it goes into an STL file, and from there to a 3D printer.",
      draw: [
        box(20, 70, 160, 76, "CATIA", { part: "from" }),
        arrow(184, 108, 256, 108, { part: "step" }),
        box(262, 70, 140, 76, "STEP", { part: "step", tone: "action" }),
        arrow(406, 108, 476, 108, { part: "step" }),
        box(482, 70, 186, 76, "SolidWorks", { part: "step" }),
        text(332, 178, "exact solid, no features", { part: "step" }),
        line(100, 146, 100, 292, { part: "stl" }),
        arrow(100, 292, 256, 292, { part: "stl" }),
        box(262, 254, 140, 76, "STL", { part: "stl", tone: "action" }),
        arrow(406, 292, 476, 292, { part: "stl" }),
        box(482, 254, 186, 76, "3D printer", { part: "stl" }),
        text(332, 362, "only triangles", { part: "stl" }),
      ],
    },
    files: {
      head: ["Program", "Part", "Assembly"],
      rows: [
        ["CATIA", "`.CATPart`", "`.CATProduct`"],
        ["Creo", "`.prt`", "`.asm`"],
        ["NX", "`.prt`", "`.prt`"],
        ["SolidWorks", "`.SLDPRT`", "`.SLDASM`"],
      ],
    },
    board: {
      points: [
        "CATIA: Dassault, aircraft, surfaces",
        "Creo: PTC, the first with parameters",
        "NX: Siemens, draw, test and mill",
        "STEP for programs, STL for printers",
        "All: sketch, feature, assembly",
      ],
    },
  },
  scenes: [
    {
      id: "idea",
      title: "One idea behind all of them",
      lines: [
        {
          say: "You know SolidWorks now. The other big programs work in the same way: sketch, feature, assembly, drawing.",
          cue: "programs:4",
        },
        {
          say: "The idea behind it is called parametric. A part is not a picture. It is a list of steps, with sizes that you can change.",
          cue: "idea:first",
        },
        {
          say: "Change forty to seventy, and the plate gets wider. The hole stays in the middle, because you told it to.",
          cue: "idea:step,second",
        },
        {
          say: "So a change costs little, as long as the part is only in the computer.",
          cue: "idea:first,second",
        },
      ],
    },
    {
      id: "creo",
      title: "Pro/Engineer, now Creo",
      lines: [
        {
          say: "Pro Engineer came out in the late nineteen eighties. It was the first big program that was built on this idea.",
          text: "Pro/Engineer came out in the late 1980s. It was the first big program that was built on this idea.",
          cue: "programs:2",
        },
        {
          say: "Since about twenty eleven it is called Creo. It is strong in big machines with many parts that depend on each other.",
          text: "Since about 2011 it is called Creo. It is strong in big machines with many parts that depend on each other.",
          cue: "programs:2",
        },
        {
          say: "Each time you save, it makes a new file with a higher number. So the older versions are still there.",
          cue: "files:2",
        },
      ],
      stop: {
        question: "What does parametric mean in a CAD program?",
        choices: [
          "The part is shown in colour",
          "Sizes and rules drive the shape",
          "The part consists of triangles",
          "All parts are stored in one file",
        ],
        answer: 1,
        because:
          "You change a number, and the program builds the part again with it. Holes and edges follow their rules.",
      },
    },
    {
      id: "catia",
      title: "CATIA and NX",
      lines: [
        {
          say: "CATIA was first made to design aircraft. Its strength is smooth, free surfaces, like a wing or the body of a car.",
          cue: "programs:1",
        },
        {
          say: "It has workbenches for each kind of work: one for solids, one for surfaces, one for assemblies.",
          cue: "programs:1",
        },
        {
          say: "NX was called Unigraphics before, and belongs to Siemens. Its strength is that one program does all of the work.",
          cue: "programs:3",
        },
        {
          say: "You draw the part, test it under load, and make the path for the milling tool. The model stays the same all the way.",
          cue: "flow:1,2,3,one",
        },
        {
          say: "In NX, parts and assemblies have the same ending. You only see inside which one it is.",
          cue: "files:3",
        },
      ],
      stop: {
        question:
          "A team wants to design the smooth body of a car. Which strength do they need most?",
        choices: [
          "Free surfaces, as in CATIA",
          "Wiring symbols",
          "Flat drawings with layers",
          "A list of standard screws",
        ],
        answer: 0,
        because:
          "A car body has hardly any flat or round faces. It is built from surfaces that flow into each other.",
      },
    },
    {
      id: "exchange",
      title: "From one program to another",
      lines: [
        {
          say: "Each program has its own files. The ending of a file tells you where it is from.",
          cue: "files:4",
        },
        {
          say: "To send a part to somebody with another program, save it as STEP. The solid stays exact, but the list of features is lost.",
          cue: "exchange:from,step",
        },
        {
          say: "For a printer, save it as STL. This file only knows triangles, so round faces turn into many small flat ones.",
          cue: "exchange:from,stl",
        },
      ],
    },
    {
      id: "board",
      title: "What the board asks",
      lines: [
        {
          say: "Name the maker of each program, and what it is good at.",
          cue: "board:3",
        },
        {
          say: "Say which file you would send, and what gets lost on the way.",
          cue: "board:4",
        },
        {
          say: "And say why a new program is not hard to learn, when you know one of them well.",
          cue: "board:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const [w, wide, hole] = rand.of([
      [40, 100, 20],
      [60, 90, 16],
      [50, 120, 30],
    ] as const);
    const sides = rand.of([12, 24, 36]);
    const r = rand.of([20, 50]);
    const gap = r * (1 - Math.cos(Math.PI / sides));
    return [
      sort(
        rand,
        "Who makes which program?",
        {
          "Dassault Systèmes": ["CATIA", "SolidWorks"],
          Siemens: ["NX"],
          PTC: ["Creo"],
        },
        "CATIA and SolidWorks come from one house, but for different users. NX was Unigraphics, and Creo was Pro/Engineer.",
      ),
      sort(
        rand,
        "STEP or STL: which file do you save?",
        {
          STEP: [
            "For a friend with another CAD program",
            "For a workshop that measures exact faces",
          ],
          STL: ["For a 3D printer"],
        },
        "STEP keeps the exact solid. STL only has triangles, and that is enough for a printer.",
      ),
      number(
        `A hole of Ø${hole} mm is tied to the middle of a plate that is ${w} mm wide. You change the width to ${wide} mm. How far is it now from the left edge to the rim of the hole?`,
        (wide - hole) / 2,
        "mm",
        `The hole stays in the middle: $(${wide} - ${hole})/2 = ${(wide - hole) / 2}$ mm. Its diameter doesn't change, because it has its own size.`,
        0.5,
      ),
      number(
        `In an STL file, a circle with a radius of ${r} mm is drawn with ${sides} straight edges, whose corners lie on the circle. How far is the middle of an edge from the true circle? Give three decimals.`,
        gap,
        "mm",
        `The middle of an edge is $${r}\\cos\\dfrac{180°}{${sides}} = ${tidy(r - gap, 3)}$ mm from the centre. So $${tidy(gap, 3)}$ mm are missing. More triangles make it smaller.`,
        3,
      ),
      choice(
        rand,
        "You open a STEP file from another program in SolidWorks. What do you miss?",
        [
          "The list of features with their sizes",
          "The exact shape of the round faces",
          "The size of the part in millimetres",
          "The holes that go through the part",
        ],
        "STEP carries the finished solid. How it was made stays in the first program.",
      ),
      choice(
        rand,
        "Somebody sends you a file that ends in `.CATProduct`. What is it?",
        [
          "An assembly from CATIA",
          "A single part from CATIA",
          "A drawing from Creo",
          "A tool path from NX",
        ],
        "A product consists of parts. A single part would end in `.CATPart`.",
      ),
      order(
        rand,
        "Put the way from the idea to the metal in order.",
        [
          "Sketch the shape and make a solid",
          "Put it into the assembly, and check that it fits",
          "Test it under load in the computer",
          "Make the path for the milling tool",
          "Mill the part, and measure it",
        ],
        "A change is cheap as long as the part is only in the computer. So you test before you cut metal.",
      ),
    ];
  },
  viva: [
    {
      ask: "What is CATIA used for?",
      say: "For aircraft, cars and ships. It is strong in free surfaces and in very big assemblies.",
    },
    {
      ask: "Who makes CATIA?",
      say: "Dassault Systèmes from France. The same company also owns SolidWorks.",
    },
    {
      ask: "What is Pro Engineer called today?",
      say: "Creo. It comes from the company PTC.",
    },
    {
      ask: "Why was Pro Engineer important?",
      say: "It was the first successful program with parametric features. Sizes drive the shape, and the others followed this idea.",
    },
    {
      ask: "What is NX?",
      say: "A program from Siemens, called Unigraphics before. It has design, analysis and machining in one.",
    },
    {
      ask: "What do CAD, CAE and CAM mean?",
      say: "Computer aided design, engineering and manufacturing. So: draw it, test it, and make it.",
    },
    {
      ask: "Why do we learn SolidWorks and not CATIA?",
      say: "It is easier to start with, and it is enough for most machine parts. What we learn also works in the others.",
    },
    {
      ask: "What is a STEP file?",
      say: "A neutral file for solids that nearly every program can read. It keeps the exact shape, but not the features.",
    },
    {
      ask: "What is wrong with an STL file for further design?",
      say: "It only has triangles. There are no real round faces, and no sizes that I could change.",
    },
    {
      ask: "What is the difference between solid and surface modelling?",
      say: "A solid has a volume and a mass. A surface is only a skin without thickness. It is used for free shapes, and made solid later.",
    },
    {
      ask: "How would you choose a program for a company?",
      say: "By its products, by what its partners use, and by the price. Files should not be converted again and again.",
    },
  ],
};
export default lesson;
