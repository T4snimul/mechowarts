import { box, line, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-cse-a";
import { grid } from "./parts-cse1287-b";

/** What kinds of software there are. */
const kinds: Draw = [
  box(240, 14, 200, 64, "Software", { part: "all" }),
  path("M340 78v36M175 150v-36h330v36", { part: "all" }),
  box(65, 150, 220, 64, "System", { part: "system" }),
  box(395, 150, 220, 64, "Application", { part: "app", tone: "action" }),
  ["Windows, Linux", "compiler", "drivers"].map((name, i) =>
    text(175, 256 + i * 48, name, { part: "system" }),
  ),
  ["word processor", "spreadsheet", "CAD, browser"].map((name, i) =>
    text(505, 256 + i * 48, name, { part: "app", tone: "action" }),
  ),
];

const lesson: Lesson = {
  id: "office-software",
  course: "CSE 1287",
  title: "Word processing and spreadsheets",
  topics: [
    "Essential general purpose packages for word processing",
    "Spreadsheet analysis etc",
  ],
  asked:
    "No paper in the bank asks about word processors or spreadsheets. One final, in 2015, gave 4 marks for system software against application software.",
  recap: "write",
  stages: {
    kinds: {
      label:
        "Software splits into two kinds. System software: Windows and Linux, compilers, drivers. Application software: word processors, spreadsheets, CAD, browsers.",
      draw: kinds,
    },
    differ: {
      head: ["", "System", "Application"],
      rows: [
        ["Works for", "the computer", "the user"],
        ["Needed?", "nothing runs without it", "only for its task"],
        ["Runs", "mostly from the start", "when you open it"],
        ["Such as", "Windows, a driver", "Word, Excel, a CAD"],
      ],
    },
    page: {
      label:
        "A page of a report. A heading, three lines of text, a drawing with the words Figure 1 below it, and three more lines of text.",
      draw: [
        box(180, 0, 320, 410),
        text(210, 46, "2 Method", {
          at: "start",
          part: "style",
          tone: "action",
        }),
        [90, 116].map((y) => line(210, y, 470, y, { part: "body" })),
        line(210, 142, 380, 142, { part: "body" }),
        path("M270 280V180H410V280zM270 280l50 -50l30 26l60 -56", {
          part: "figure",
        }),
        text(340, 310, "Figure 1", { part: "figure" }),
        [348, 374].map((y) => line(210, y, 470, y, { part: "body" })),
      ],
    },
    word: {
      points: [
        "**Styles**: change the look of all headings at once",
        "**Table of contents** and page numbers, made by itself",
        "**Find and replace** a word in the whole text",
        "**Check spelling** while you type",
        "**Mail merge**: one letter, a list of names, many letters",
      ],
    },
    sheet: {
      label:
        "A spreadsheet with the columns A to D and four rows. The heads are Part, Price, Pieces and Cost. Motor costs 900, and 2 are needed. The cell D2 holds the formula =B2*C2.",
      draw: grid(
        60,
        [150, 140, 140, 180],
        [
          ["Part", "Price", "Pieces", "Cost"],
          ["Motor", "900", "2", "=B2*C2"],
          ["Wheel", "150", "4", ""],
          ["Sensor", "240", "3", ""],
        ],
        (row, column) =>
          row === 1 && column === 3
            ? { part: "formula", tone: "action" }
            : row === 1 && column
              ? { part: "used cells" }
              : { part: "cells" },
      ),
    },
    copied: {
      label:
        "The same sheet after the formula was copied down. D3 now holds =B3*C3, and D4 holds =B4*C4.",
      draw: grid(
        60,
        [150, 140, 140, 180],
        [
          ["Part", "Price", "Pieces", "Cost"],
          ["Motor", "900", "2", "=B2*C2"],
          ["Wheel", "150", "4", "=B3*C3"],
          ["Sensor", "240", "3", "=B4*C4"],
        ],
        (row, column) =>
          row && column === 3
            ? { part: "formula", tone: "action" }
            : { part: "cells" },
      ),
    },
    fixed: {
      label:
        "A sheet with a price list in dollars. The rate of 120 is in cell C1. The formulas in column C are =B2*$C$1 and =B3*$C$1. Only the first part changes.",
      draw: grid(
        90,
        [170, 170, 250],
        [
          ["Rate", "", "120"],
          ["Motor", "8", "=B2*$C$1"],
          ["Wheel", "2", "=B3*$C$1"],
        ],
        (row, column) =>
          row === 0 && column === 2
            ? { part: "rate", tone: "action" }
            : row && column === 2
              ? { part: "formula" }
              : { part: "cells" },
      ),
    },
    functions: {
      head: ["Function", "What it gives"],
      rows: [
        ["`=SUM(D2:D4)`", "all of them added"],
        ["`=AVERAGE(D2:D4)`", "the mean"],
        ["`=MAX(D2:D4)`", "the largest one"],
        ['`=IF(C2<3,"order","ok")`', "one of two words"],
      ],
    },
    chart: {
      label: "A bar chart with the costs of three parts, 1800, 600 and 720.",
      draw: [
        path("M140 20V340H620", { part: "axes" }),
        [
          ["Motor", 1800],
          ["Wheel", 600],
          ["Sensor", 720],
        ].map(([name, cost], i) => {
          const tall = Number(cost) * 0.14;
          return [
            path(`M${190 + i * 140} 340v${-tall}h80v${tall}`, {
              part: "bars",
              tone: "action",
            }),
            text(230 + i * 140, 372, String(name), { part: "axes" }),
            text(230 + i * 140, 316 - tall, String(cost), { part: "bars" }),
          ];
        }),
      ],
    },
    write: {
      steps: [
        "System software runs the computer: operating system, drivers, compilers",
        "Application software does a job for the user: Word, Excel, CAD",
        "Word processor: write, format with styles, check, merge letters",
        "Spreadsheet: cells, formulas that begin with `=`, functions, charts",
        "Copied: `B2` moves along, `$B$2` stays",
      ],
    },
  },
  scenes: [
    {
      id: "software",
      title: "Two kinds of software",
      lines: [
        {
          say: "Software is all the programs of a computer. There are two kinds.",
          cue: "kinds:all",
        },
        {
          say: "System software runs the computer itself: the operating system, the drivers, and also compilers.",
          text: "**System software** runs the computer itself: the operating system, the drivers, and also compilers.",
          cue: "kinds:system",
        },
        {
          say: "Application software does a job for you, such as writing a report, calculating a table, or drawing a part.",
          text: "**Application software** does a job for you, such as writing a report, calculating a table, or drawing a part.",
          cue: "kinds:app",
        },
        {
          say: "So one works for the computer, and the other for the user. Without system software, no application can start.",
          cue: "differ:4",
        },
      ],
      stop: {
        question: "Which one is application software?",
        choices: [
          "The driver of a printer",
          "A program that draws circuits",
          "The operating system of a phone",
          "The part that shares out the memory",
        ],
        answer: 1,
        because:
          "It does a job for a person. The other three make the device itself work, so they are system software.",
      },
    },
    {
      id: "word",
      title: "Writing a report",
      lines: [
        {
          say: "A word processor is for text, such as a lab report. You write, move, correct and print it, with tables and pictures.",
          text: "A **word processor** is for text, such as a lab report. You write, move, correct and print it, with tables and pictures.",
          cue: "page:body,figure",
        },
        {
          say: "Mark each heading with a style. Then you change all of them at once, and the table of contents makes itself.",
          cue: "page:style",
        },
        {
          say: "Find and replace changes a word in the whole text at once, and the spelling is checked while you type.",
          cue: "word:4",
        },
        {
          say: "Mail merge writes one letter to many people. The names come from a list.",
          text: "**Mail merge** writes one letter to many people. The names come from a list.",
          cue: "word:5",
        },
      ],
    },
    {
      id: "sheet",
      title: "Cells that calculate",
      lines: [
        {
          say: "A spreadsheet is a table of cells. The letter gives the column, and the number gives the row. This is cell D two.",
          text: "A **spreadsheet** is a table of cells. The letter gives the column, and the number gives the row. This is cell `D2`.",
          cue: "sheet:formula",
        },
        {
          say: "It holds no number, but a formula, and that begins with an equals sign. Change the price, and the cost changes at once.",
          cue: "sheet:formula,used",
          formula: "900 \\times 2 = 1800",
        },
        {
          say: "Copy it down, and the row numbers move along. So one formula is enough for a hundred rows.",
          cue: "copied:formula",
          formula: "",
        },
        {
          say: "Sometimes a cell has to stay, such as one rate for all prices. The dollar signs fix it.",
          text: "Sometimes a cell has to stay, such as one rate for all prices. The dollar signs in `$C$1` fix it.",
          cue: "fixed:rate,formula",
        },
        {
          say: "Functions work on many cells. The colon means from here to there, and if chooses between two answers.",
          text: "Functions work on many cells. The colon means from here to there, and `IF` chooses between two answers.",
          cue: "functions:4",
        },
        {
          say: "A chart shows the numbers as a picture. It changes together with the cells.",
          cue: "chart:bars,axes",
        },
      ],
      stop: {
        question:
          "`C2` holds `=A2*B$1`. You copy it to `C3`, one row down. What is in `C3`?",
        say: "Look at the formula in the cell C two. You copy it one row down. What is in the new cell?",
        choices: ["`=A2*B$1`", "`=A3*B$2`", "`=B2*C$1`", "`=A3*B$1`"],
        answer: 3,
        because:
          "One row down makes `A2` to `A3`. The dollar sign in front of the 1 keeps that row.",
      },
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Say what each kind of software is for, with two examples each. That is what the exam asked so far.",
          cue: "write:2",
        },
        {
          say: "For a word processor, name four things that it can do.",
          cue: "write:3",
        },
        {
          say: "For a spreadsheet, show a small table with one formula, and what happens when you copy it.",
          cue: "write:5",
        },
        {
          say: "Write the formula exactly, with its equals sign, and say in which cell it stands.",
          cue: "sheet:formula",
        },
      ],
    },
  ],
  practice: (rand) => {
    const price = rand.of([120, 250, 340]);
    const pieces = rand.of([4, 6, 9]);
    const row = rand.of([5, 6, 8]);
    const last = rand.of([9, 12, 15]);
    const marks = rand.of([
      [12, 15, 18],
      [14, 17, 11],
      [16, 10, 19],
    ]);
    const mean = marks.reduce((sum, one) => sum + one, 0) / 3;
    const pass = rand.of([13, 18]);
    return [
      sort(
        rand,
        "System software or application software?",
        {
          System: ["Linux", "The driver of a camera", "A C compiler"],
          Application: ["A spreadsheet", "A program for CAD", "A web browser"],
        },
        "System software runs the computer or helps to make programs. An application does a job for its user.",
      ),
      number(
        `In a sheet, \`B2\` is ${price}, \`C2\` is ${pieces}, and \`D2\` holds \`=B2*C2+50\`. What does \`D2\` show?`,
        price * pieces + 50,
        "",
        `The star multiplies: ${price} times ${pieces} is ${price * pieces}. With 50 more it is ${price * pieces + 50}.`,
        0.5,
      ),
      choice(
        rand,
        `\`D2\` holds \`=B2*$F$1\`. It is copied to \`D${row}\`. Which formula is there?`,
        [
          `\`=B${row}*$F$1\``,
          `\`=B${row}*$F$${row - 1}\``,
          "`=B2*$F$1`",
          `\`=B2*$F$${row - 1}\``,
        ],
        `\`B2\` has no dollar sign, so its row moves along by ${row - 2}. \`$F$1\` stays as it is.`,
      ),
      number(
        `How many cells does \`=SUM(C4:C${last})\` add?`,
        last - 3,
        "cells",
        `From row 4 to row ${last}, with both ends: ${last} - 4 + 1 = ${last - 3}.`,
        0.5,
      ),
      number(
        `The cells \`B2\` to \`B4\` hold the marks ${marks.join(", ")}. What does \`=AVERAGE(B2:B4)\` show? Give two decimals.`,
        tidy(mean),
        "",
        `The sum is ${mean * 3}. Divided by 3 that is ${tidy(mean)}.`,
        0.5,
      ),
      choice(
        rand,
        `\`C2\` holds the mark ${pass}. What does \`=IF(C2>=15,"pass","again")\` show?`,
        pass >= 15
          ? ["pass", "again", "TRUE", String(pass)]
          : ["again", "pass", "FALSE", String(pass)],
        `The question is whether ${pass} is at least 15. ${pass >= 15 ? "It is, so the first word is shown" : "It is not, so the second word is shown"}.`,
      ),
      choice(
        rand,
        "The department has to invite 200 firms, each with its own name in the letter. What helps most?",
        ["Mail merge", "Find and replace", "A chart", "A table of contents"],
        "Mail merge takes the names from a list and puts one into each copy of the letter.",
      ),
    ];
  },
  written: [
    () => ({
      ask: "Define software. Explain three differences between system software and application software, with examples.",
      guide: [
        [
          1,
          "Software: the programs of a computer, in contrast to its hardware",
        ],
        [
          1,
          "System software works for the computer, application software for the user",
        ],
        [
          1,
          "System software runs from the start, and nothing works without it. An application is opened when it is needed. System software is close to the hardware",
        ],
        [
          1,
          "Examples: Windows, Linux, a driver. Word, Excel, a program for CAD",
        ],
      ],
      figure: {
        label: "Software splits into system software and application software.",
        draw: kinds,
      },
    }),
    (rand) => {
      const [a, b] = rand.of([
        [14, 17],
        [11, 18],
        [16, 13],
      ]);
      return {
        ask: `A sheet holds names in column A, and the marks of two class tests in the columns B and C, from row 2 to row 41. Which formula gives the average in \`D2\`? How do you get it for all students? How do you find the best average? What does \`D2\` show for ${a} and ${b}?`,
        guide: [
          [
            1,
            "`=AVERAGE(B2:C2)`, or `=(B2+C2)/2`. A formula begins with an equals sign",
          ],
          [
            1,
            "Copy it from `D2` down to `D41`. The row numbers move along, so row 3 uses `B3` and `C3`",
          ],
          [1, "`=MAX(D2:D41)` in a free cell"],
          [1, `(${a} + ${b}) / 2 = ${(a + b) / 2}`],
        ],
      };
    },
  ],
  past: {
    test: [],
    final: ["6d7e11ea-963f-449e-9810-974fe90632ac"],
  },
};
export default lesson;
