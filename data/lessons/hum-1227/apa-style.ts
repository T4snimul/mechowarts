import { arrow, box, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { italic, pages, paper, writing } from "./parts-hum1227-c";

/** Invented sources: how they are named in the text, and in the list. */
const books = [
  {
    names: ["Nadia Sen"],
    in: "Sen",
    list: "Sen, N.",
    year: 2020,
    title: "Motors in small boats",
    caps: "Motors in Small Boats",
    press: "Surma House",
  },
  {
    names: ["Abdul Karim", "Bina Das"],
    in: "Karim & Das",
    list: "Karim, A., & Das, B.",
    year: 2021,
    title: "Bridges of the delta",
    caps: "Bridges of the Delta",
    press: "Padma Press",
  },
  {
    names: ["Musa Khan", "Sima Roy", "Palash Dey"],
    in: "Khan et al.",
    list: "Khan, M., Roy, S., & Dey, P.",
    year: 2018,
    title: "Robots for wet fields",
    caps: "Robots for Wet Fields",
    press: "Meghna Books",
  },
];
type Book = (typeof books)[number];
const entry = ({ list, year, title, press }: Book) =>
  `${list} (${year}). ${italic(title)}. ${press}.`;

const row = (
  y: number,
  part: string,
  asks: string,
  words: string,
  tone?: "action",
): Draw => [
  text(20, y, asks, { part, at: "start", tone: "soft" }),
  box(180, y - 32, 480, 64, words, { part, tone }),
];

const lesson: Lesson = {
  id: "apa-style",
  course: "Hum 1227",
  title: "Citing in APA style (7th edition)",
  topics: ["APA Style Sheet"],
  asked:
    "In four of the ten finals we have, from 2015 to 2019: in-text citations and reference entries for four kinds of sources, for 4 to 8 marks. Plagiarism came three times, for 4 marks or as a part.",
  recap: "write",
  stages: {
    link: {
      label:
        "On the left a page of your text with Sen, 2020 in brackets. On the right the reference list with the full entry of Sen. An arrow leads from one to the other and back.",
      draw: [
        paper(10, 20, 290, 330),
        writing(34, 66, [236, 240, 230], { part: "text" }, 22),
        text(34, 152, "(Sen, 2020)", {
          part: "text",
          tone: "action",
          at: "start",
        }),
        writing(34, 196, [240, 226, 240, 150], { part: "text" }, 22),
        text(155, 384, "your text", { part: "text" }),
        paper(380, 20, 290, 330),
        text(525, 62, "References", { part: "list" }),
        writing(404, 104, [230], { part: "list" }),
        writing(434, 122, [180], { part: "list" }),
        text(404, 164, "Sen, N. (2020).", {
          part: "list",
          tone: "action",
          at: "start",
        }),
        writing(434, 192, [190, 120], { part: "list" }, 18),
        writing(404, 246, [240], { part: "list" }),
        writing(434, 264, [150], { part: "list" }),
        text(525, 384, "the list", { part: "list" }),
        arrow(308, 146, 372, 146, { part: "text list", tone: "action" }),
        arrow(372, 176, 308, 176, { part: "text list", tone: "action" }),
      ],
    },
    four: {
      label:
        "A reference in four parts. Who: Karim, A., and Das, B. When: 2021 in brackets. What: Bridges of the delta, underlined. Where: Padma Press. Below, the citation in the text takes only who and when.",
      draw: [
        row(26, "who", "who?", "Karim, A., & Das, B.", "action"),
        row(100, "when", "when?", "(2021).", "action"),
        row(174, "what", "what?", "Bridges of the delta."),
        path("M274 194H560", { part: "what" }),
        row(248, "where", "where?", "Padma Press."),
        path("M20 306H660", { tone: "soft", dashed: true }),
        text(20, 360, "in text", { part: "in", at: "start", tone: "soft" }),
        box(180, 326, 480, 66, "(Karim & Das, 2021)", {
          part: "in",
          tone: "action",
        }),
      ],
    },
    intext: {
      head: ["Source", "In the text"],
      rows: [
        ["One author", "(Sen, 2020)"],
        ["Two", "(Karim & Das, 2021)"],
        ["Three or more", "(Khan et al., 2018)"],
        ["Group", "(Padma Tea Board, 2022)"],
        ["No author", "(“Safe Lifts,” 2019)"],
        ["Exact words", "(Sen, 2020, p. 14)"],
      ],
    },
    books: {
      head: ["Book", "Entry in the list"],
      rows: [
        [
          "Edited",
          `Roy, S., & Ali, T. (Eds.). (2019). ${italic("Rivers and cities")}. Meghna Books.`,
        ],
        [
          "Translated",
          `Alim, K. (2015). ${italic("The last boat")} (S. Roy, Trans.). Surma House. (Original work published 1962)`,
        ],
      ],
    },
    parts: {
      head: ["Inside", "Entry in the list"],
      rows: [
        [
          "Journal",
          `Khan, M., & Dey, P. (2020). Cooling small motors. ${italic("Delta Engineering Review,")} $\\textit{12}(3)$, ${pages(45, 60)}. https://doi.org/...`,
        ],
        [
          "Chapter",
          `Haque, N. (2019). Floating schools. In S. Roy & T. Ali (Eds.), ${italic("Rivers and cities")} (pp. ${pages(41, 58)}). Meghna Books.`,
        ],
      ],
    },
    others: {
      head: ["Kind", "Entry in the list"],
      rows: [
        [
          "Thesis",
          `Akter, J. (2023). ${italic("Sorting jute")} [Unpublished master’s thesis]. Padma University.`,
        ],
        [
          "No author",
          `Lift stops again. (2021, May 4). ${italic("The Morning Bell,")} 5.`,
        ],
        [
          "Dictionary",
          `Meghna Books. (2018). Torque. In ${italic("Science dictionary")} (3rd ed., p. 512).`,
        ],
      ],
    },
    old: {
      head: ["6th edition", "7th edition"],
      rows: [
        ["Dhaka: Padma Press", "Padma Press"],
        [
          "3 to 5 authors: name all the first time",
          "et al. from three, at once",
        ],
        ["doi:10. ...", "https://doi.org/10. ..."],
      ],
    },
    write: {
      steps: [
        "Citation: naming the source of a word or an idea",
        "In the text: surname, year, and page for exact words",
        "In the list: who, when, what, where",
        "Italics: book, journal and its volume",
        "Every citation has an entry, and every entry a citation",
      ],
    },
  },
  scenes: [
    {
      id: "link",
      title: "Two halves of a citation",
      lines: [
        {
          say: "You read in a book that small boats waste half of their fuel. You write it down. Who says so, you or the book?",
          cue: "link:text",
        },
        {
          say: "If you don't say it, readers take the idea for yours. That is plagiarism: using words or ideas of others as your own.",
          cue: "link:text",
        },
        {
          say: "So you put a short note in the text, with surname and year.",
          cue: "link:text",
          text: "So you put a short note in the text, with surname and year: (Sen, 2020).",
        },
        {
          say: "At the end stands the list of references, in the order of the alphabet. There the reader finds all that is needed to get the book.",
          cue: "link:list",
        },
        {
          say: "The two belong together. No citation without an entry, and no entry without a citation.",
          cue: "link",
        },
      ],
    },
    {
      id: "intext",
      title: "In the text",
      lines: [
        {
          say: "With two authors, name both every time. In brackets join them with the and sign. In your sentence, write the word and.",
          text: "With two authors, name both every time: (Karim & Das, 2021). In your sentence, write: Karim and Das (2021) found ...",
          cue: "intext:2",
        },
        {
          say: "From three authors on, give the first one and et al. It is Latin for: and others.",
          cue: "intext:3",
        },
        {
          say: "A group, such as a ministry, is an author too. Without any author, the title takes that place.",
          cue: "intext:5",
        },
        {
          say: "If you copy the exact words, put them in quotation marks, and add the page.",
          cue: "intext:6",
        },
      ],
      stop: {
        question:
          "A book of 2017 was written by Paul, Rima and Haque. How do you cite it for the first time, in brackets?",
        say: "A book was written by three people: Paul, Rima and Haque. How do you cite it for the first time, in brackets?",
        choices: [
          "(Paul, Rima, & Haque, 2017)",
          "(Paul et al., 2017)",
          "(Paul & others, 2017)",
          "(Paul, 2017)",
        ],
        answer: 1,
        because:
          "The seventh edition uses et al. from three authors on, already the first time. All three names stand in the reference list.",
      },
    },
    {
      id: "list",
      title: "In the reference list",
      lines: [
        {
          say: "An entry answers four questions: who, when, what, and where to get it. A full stop follows each answer.",
          cue: "four:who,when,what,where",
        },
        {
          say: "Surname first, then initials. The title of the book is in italics, and only its first word and names get a capital.",
          cue: "four:who,what",
        },
        {
          say: "The short note in the text takes just who and when from it.",
          cue: "four:who,when,in",
        },
        {
          say: "For editors, add E d s in brackets. For a translated book, name the translator and the first year.",
          text: "For editors, add (Eds.). For a translated book, name the translator and the year of the original.",
          cue: "books",
        },
      ],
      stop: {
        question: "Which part of a book entry is printed in italics?",
        choices: ["The author", "The year", "The publisher", "The title"],
        answer: 3,
        because:
          "Italics show what a library can find on its shelf: the book. For an article, that is the journal with its volume number.",
      },
    },
    {
      id: "parts",
      title: "Articles, chapters and others",
      lines: [
        {
          say: "An article stands inside a journal. So the title of the article is plain, and the journal and its volume are in italics.",
          cue: "parts:1",
        },
        {
          say: "The issue follows in brackets, then the pages. If there is a D O I, close with it as a link.",
          text: "The issue follows in brackets, then the pages. If there is a DOI, close with it as a link.",
          cue: "parts:1",
        },
        {
          say: "For a chapter, begin with the person who wrote it. Then write In, the editors with initials first, the book, and the pages.",
          cue: "parts:2",
        },
        {
          say: "For a thesis, say what it is in square brackets. A magazine or a newspaper gets the full date.",
          cue: "others",
        },
        {
          say: "Older notes follow the sixth edition. Today the city of the publisher is left out.",
          cue: "old",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define citation in one line. It names the source of a word or an idea that is not yours.",
          cue: "write:1",
        },
        {
          say: "For each source write two things: the citation in the text, and the entry in the list.",
          cue: "write:3",
        },
        {
          say: "You can't write italics by hand, so underline those titles.",
          cue: "write:4",
        },
        {
          say: "Against plagiarism: note your sources while you read, use your own words, mark exact words, and cite every time.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const book = rand.of(books);
    const [first, second] = book.names.map((name) => name.split(" ")[1]);
    const wrong =
      book.names.length === 1
        ? [
            `(Nadia Sen, ${book.year})`,
            `(Sen et al., ${book.year})`,
            `(${book.title}, ${book.year})`,
          ]
        : book.names.length === 2
          ? [
              `(${first} et al., ${book.year})`,
              `(${first}, ${book.year})`,
              `(${book.title}, ${book.year})`,
            ]
          : [
              `(${first} & ${second}, ${book.year})`,
              `(${first}, ${book.year})`,
              `(Khan, Roy, & Dey, ${book.year})`,
            ];
    const other = rand.of(books);
    const people = rand.of([4, 6, 9, 14]);
    const from = rand.of([31, 58, 112]);
    const long = rand.of([14, 17, 22]);
    return [
      choice(
        rand,
        `${book.names.join(", ")}: this is the full list of authors of a book from ${book.year}. How do you cite it in brackets?`,
        [`(${book.in}, ${book.year})`, ...wrong],
        "One author: the surname. Two: both, every time. Three or more: the first one with et al., already the first time.",
      ),
      choice(
        rand,
        "Which entry in the reference list is right in the seventh edition?",
        [
          entry(other),
          `${other.names.join(", ")} (${other.year}). ${italic(other.title)}. ${other.press}.`,
          `${other.list} (${other.year}). ${italic(other.caps)}. Dhaka: ${other.press}.`,
          `${other.list} ${other.title} (${other.year}). ${italic(other.press)}.`,
        ],
        "Surname with initials, the year in brackets, then the title in italics with one capital, then the publisher without a city.",
      ),
      order(
        rand,
        "Put the parts of a journal article in the order of the reference list.",
        [
          "Surnames and initials of the authors",
          "The year in brackets",
          "Title of the article",
          "Title of the journal",
          "Volume with the issue in brackets",
          "Pages",
          "DOI as a link",
        ],
        "Who, when, what, where. The where of an article is the journal, volume, issue, pages and the link.",
      ),
      sort(
        rand,
        "In italics or plain?",
        {
          Italics: ["Title of a book", "Title of a journal", "Volume number"],
          Plain: [
            "Title of an article",
            "Title of a chapter",
            "Name of the publisher",
          ],
        },
        "The thing that stands on a shelf is in italics, together with its volume number. What is inside it stays plain.",
      ),
      number(
        `A journal article has ${people} authors. How many of their names do you write in the reference list?`,
        people,
        "names",
        `All ${people}. The list names up to twenty authors. Only the citation in the text is shortened, to the first name with et al.`,
        0.5,
      ),
      choice(
        rand,
        `Rahim wrote a chapter (2022, pages ${from} to ${from + long}) in a book that Sultana edited. Whom do you cite in the text?`,
        [
          "(Rahim, 2022)",
          "(Sultana, 2022)",
          "(Rahim & Sultana, 2022)",
          `(Rahim, pp. ${pages(from, from + long)})`,
        ],
        "The idea is from the person who wrote the chapter. The editor and the pages appear in the reference list.",
      ),
      sort(
        rand,
        "Plagiarism or honest work?",
        {
          Plagiarism: [
            "You change three words of a page and don't name the book",
            "You hand in the report of last year's group",
            "You copy a drawing from a website, without a source",
          ],
          Honest: [
            "You tell an idea in your own words, with name and year",
            "You copy one sentence in quotation marks, with name, year and page",
          ],
        },
        "What counts is whether the reader can see where words, ideas and pictures come from. New words alone don't make an idea yours.",
      ),
    ];
  },
  written: [
    (rand) => {
      const [one, two] = rand.mix(books);
      return {
        ask: `What is a citation? Give the in-text citation and the reference entry for these sources: (a) the book ${one.title} by ${one.names.join(", ")} (${one.press}, ${one.year}); (b) the book ${two.title} by ${two.names.join(", ")} (${two.press}, ${two.year}); (c) the article Quiet fans by Omar Faruk and Lipi Barua, Delta Engineering Review, 2023, volume 15, issue 2, pages 88 to 97; (d) the chapter Roads on water by Tania Mitra, pages 12 to 29 of Living with floods, edited by Jamal Uddin, Surma House, 2017.`,
        guide: [
          [
            1,
            "A citation names the source of words or ideas that are not your own, in the text and in the reference list",
          ],
          [1, `(${one.in}, ${one.year}). ${entry(one)}`],
          [1, `(${two.in}, ${two.year}). ${entry(two)}`],
          [
            2,
            `(Faruk & Barua, 2023). Faruk, O., & Barua, L. (2023). Quiet fans. ${italic("Delta Engineering Review,")} $\\textit{15}(2)$, ${pages(88, 97)}.`,
          ],
          [
            2,
            `(Mitra, 2017). Mitra, T. (2017). Roads on water. In J. Uddin (Ed.), ${italic("Living with floods")} (pp. ${pages(12, 29)}). Surma House.`,
          ],
          [
            1,
            "Commas, full stops and brackets are right, and the titles of books and journals are underlined, because handwriting has no italics",
          ],
        ],
      };
    },
    () => ({
      ask: "Write a short note on plagiarism and on how to avoid it.",
      guide: [
        [
          1,
          "Meaning: presenting the words, ideas, data or pictures of others as your own, on purpose or by carelessness",
        ],
        [
          1,
          "Forms: copying without a source, changing a few words, buying or sharing work, reusing your own old work as new",
        ],
        [
          1,
          "Why it matters: it is unfair to the author, misleads the reader, and can cost marks or a degree",
        ],
        [
          1,
          "How to avoid it: note sources while reading, retell in your own words, use quotation marks for exact words, cite both in the text and in the list",
        ],
      ],
    }),
  ],
  past: {
    test: ["34325168-aaa5-42b0-b3a8-b5d17dab7370"],
    final: [
      "0467f7cc-e073-470d-b82e-c47608188703",
      "2d0e73bd-efdd-4ecb-a516-4e36419093b8",
      "049927e8-1008-454b-8be1-157d70d19c4c",
      "a09b3990-6bdf-4c3e-a04d-43b3ddb509ec",
      "d8249ad6-de06-4c3f-8a48-d06a23c553b0",
      "c73a484d-eae4-4ffc-9d2f-f3f8c0f1591b",
    ],
  },
};
export default lesson;
