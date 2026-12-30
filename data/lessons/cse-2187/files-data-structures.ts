import { arrow, box, path, text } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "./parts-cpp";
import { blockchain, chainOf } from "./parts-java";

const good = chainOf([5, 8, 3]);
/** Somebody changes the first payment, and works out its hash again. */
const cheated = [chainOf([9])[0], good[1], good[2]];

const lesson: Lesson = {
  id: "files-data-structures",
  course: "CSE 2187",
  title: "Random access files and data structures",
  topics: ["Random Access files systems", "Data structures"],
  asked:
    "In three of the eight finals, 2021 to 2023, for 2 or 3 marks each: a short note on random access files, why we need data structures, and twice the blockchain of Bitcoin.",
  recap: "write",
  stages: {
    kinds: {
      head: ["Structure", "Good for"],
      rows: [
        ["array", "value number $i$ at once"],
        ["linked list", "insert and delete"],
        ["stack", "last in, first out"],
        ["queue", "first in, first out"],
        ["tree", "quick search"],
        ["graph", "roads and networks"],
      ],
    },
    where: {
      head: ["", "Memory", "File"],
      rows: [
        ["Speed", "fast", "slow"],
        ["Change", "one value", "often all of it"],
        ["Links", "pointers", "only bytes"],
        ["Power off", "all is lost", "it stays"],
      ],
    },
    file: {
      label:
        "A file with six records of 40 bytes, number 0 to 5. They start at 0, 40, 80, 120, 160 and 200. In sequence, you pass records 0, 1 and 2 to reach 3. With seekg you jump to 120 at once.",
      draw: [
        [0, 1, 2, 3, 4, 5].map((i) => [
          box(40 + i * 100, 190, 100, 80, `no. ${i}`, {
            part: i === 3 ? "record third" : "record",
            tone: i === 3 ? "action" : "ink",
          }),
          text(40 + i * 100, 300, String(i * 40), {
            part: i === 3 ? "place third" : "place",
            small: true,
          }),
        ]),
        [0, 1, 2].map((i) =>
          path(
            `M${84 + i * 100} 180C${100 + i * 100} 110 ${164 + i * 100} 110 ${180 + i * 100} 178m-16 -8l16 8l3 -18`,
            { part: "walk", only: true },
          ),
        ),
        text(236, 90, "one by one", { part: "walk", only: true }),
        box(290, 40, 200, 64, "seekg(120)", {
          part: "jump",
          only: true,
          tone: "action",
        }),
        arrow(390, 108, 390, 184, { part: "jump", only: true, tone: "action" }),
        text(340, 370, "bytes from the start", { part: "place", tone: "soft" }),
      ],
    },
    seek: {
      steps: code(
        'fstream f("arms.dat", ios::in',
        "  | ios::out | ios::binary);",
        "f.seekg(3 * sizeof(Arm));",
        "f.read((char*)&a, sizeof(a));",
        "f.seekp(3 * sizeof(Arm));",
        "f.write((char*)&a, sizeof(a));",
      ),
    },
    chain: {
      label:
        "Three blocks. Each holds a payment, the hash of the block before it and its own hash. The value prev of block 2 is the hash of block 1, and prev of block 3 is the hash of block 2.",
      draw: blockchain(good),
    },
    cheat: {
      label:
        "The same three blocks, but the payment in block 1 was changed from 5 to 9. Its hash is another one now, and it doesn't fit the value prev in block 2 any more.",
      draw: blockchain(cheated, { changed: 0 }),
    },
    block: {
      steps: code(
        "struct Block {",
        "  string data;",
        "  size_t prev, hash;",
        "};",
      ),
    },
    add: {
      steps: code(
        "Block b;",
        'b.data = "Rina pays 5";',
        "b.prev = chain.back().hash;",
        "b.hash = hash<string>()(",
        "  b.data + to_string(b.prev));",
        "chain.push_back(b);",
      ),
    },
    write: {
      steps: [
        "Data structure: data arranged so that you can use it quickly",
        "Memory is fast. A file stays without power",
        "Random access: start = number × size of a record",
        "`seekg` before reading, `seekp` before writing",
        "Block: data, the hash before, its own hash",
      ],
    },
  },
  scenes: [
    {
      id: "why",
      title: "Data needs an order",
      lines: [
        {
          say: "Think of a drawer with a thousand screws. If each size has its own box, you find one at once. Data needs boxes too.",
          cue: "kinds:1",
        },
        {
          say: "A data structure is a way to arrange data in memory, so that a program can find and change it quickly.",
          text: "A **data structure** is a way to arrange data in memory, so that a program can find and change it quickly.",
          cue: "kinds:4",
        },
        {
          say: "Each one is good at something else. You choose it by what your program does most often.",
          cue: "kinds:6",
        },
        {
          say: "Why not keep everything in files? A disk is about a thousand times slower than memory, or even more.",
          cue: "where:1",
        },
        {
          say: "And a file is only a row of bytes, without pointers. So work in memory, and use a file to keep the result without power.",
          cue: "where:4",
        },
      ],
    },
    {
      id: "random",
      title: "Jump inside a file",
      lines: [
        {
          say: "A sequential file is read from the start, like a tape. To reach record three, you pass all records before it.",
          text: "A **sequential** file is read from the start, like a tape. To reach record 3, you pass all records before it.",
          cue: "file:record,third,walk",
        },
        {
          say: "In a random access file you jump there at once. Random means any place you like, and has nothing to do with luck.",
          text: "In a **random access** file you jump there at once. Random means any place you like, and has nothing to do with luck.",
          cue: "file:third,jump",
        },
        {
          say: "For this, all records have the same size. Then the number times the size gives the first byte.",
          cue: "file:record,third,place,jump",
          formula: "\\text{start} = 3 \\times 40 = 120",
        },
        {
          say: "In C plus plus, seek g sets the place to read, and seek p the place to write. The letters stand for get and put.",
          text: "In C++, `seekg` sets the place to read, and `seekp` the place to write. The letters stand for get and put.",
          cue: "seek:6",
          formula: "",
        },
      ],
      stop: {
        question:
          "Each record has 25 bytes, and counting starts at 0. At which byte does record number 8 start?",
        say: "Each record has twenty five bytes, and counting starts at zero. At which byte does record number eight start?",
        choices: ["175", "225", "33", "200"],
        answer: 3,
        because:
          "Eight records lie before it, number 0 to 7. They take $8 \\times 25 = 200$ bytes, so it starts at byte 200.",
      },
    },
    {
      id: "chain",
      title: "The chain of Bitcoin",
      lines: [
        {
          say: "Bitcoin keeps all its payments in a blockchain. That is a list of blocks, and each new block goes to the end.",
          text: "Bitcoin keeps all its payments in a **blockchain**. That is a list of blocks, and each new block goes to the end.",
          cue: "chain:blocks,data",
        },
        {
          say: "Each block has a hash. That is a number worked out from everything in the block, like a fingerprint.",
          text: "Each block has a **hash**. That is a number worked out from everything in the block, like a fingerprint.",
          cue: "chain:blocks,data,hash",
        },
        {
          say: "Each block also keeps the hash of the block before it. That is the link of the chain.",
          cue: "chain:blocks,prev,hash,link",
        },
        {
          say: "Now somebody changes an old payment. The hash of this block becomes a different one, and the next block doesn't fit any more.",
          cue: "cheat:blocks,data,prev,hash,wrong,link",
        },
        {
          say: "To hide it, all later blocks would have to be made again. Thousands of computers have a copy, so the others would notice.",
          cue: "cheat:blocks,prev,hash,wrong,link",
        },
      ],
      stop: {
        question:
          "A chain has 5 blocks, and somebody changes a payment in block 3. Which block shows it first, with a `prev` that doesn't fit?",
        say: "A chain has five blocks, and somebody changes a payment in block three. Which block shows it first, because its link doesn't fit?",
        choices: ["Block 2", "Block 4", "Block 5", "Block 1"],
        answer: 1,
        because:
          "Block 4 keeps the old hash of block 3. The blocks before the change never looked at block 3, so they still fit.",
      },
    },
    {
      id: "code",
      title: "A small chain in code",
      lines: [
        {
          say: "In code, a block is a structure with the data and two hashes.",
          cue: "block:4",
        },
        {
          say: "To add one, copy the hash of the last block. Then work out your own hash from the data and from that copy.",
          cue: "add:5",
        },
        {
          say: "This hash is only good for learning. Bitcoin uses a much safer one, called SHA two five six.",
          text: "This hash is only good for learning. Bitcoin uses a much safer one, called SHA-256.",
          cue: "add:6",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Define a data structure, and name four or five of them.",
          cue: "write:1",
        },
        {
          say: "Then compare memory with files. Speed comes first.",
          cue: "write:2",
        },
        {
          say: "For random access, write the small formula and the two functions.",
          cue: "write:4",
        },
        {
          say: "For the blockchain, draw three blocks with their links, and say what happens when one of them is changed.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const size = rand.of([24, 32, 48, 64]);
    const place = rand.of([5, 7, 9, 12]);
    const other = rand.of([4, 6, 11]);
    const blocks = rand.of([8, 10, 12]);
    const from = rand.of([3, 4, 5]);
    const [need, right, why] = rand.of([
      [
        "A drawing program can undo your last step, and then the one before it.",
        "A stack",
        "The last step has to come back first, and a stack gives the last one first.",
      ],
      [
        "Jobs come to a printer, and it should do them in the order in which they came.",
        "A queue",
        "Who comes first is served first. That is a queue.",
      ],
      [
        "A program stores which cities are joined by roads, and how long the roads are.",
        "A graph",
        "Things and the links between them are a graph.",
      ],
      [
        "A program reads value number 500 of 1000, then number 12, then number 731.",
        "An array",
        "An array finds a value by its number in one step.",
      ],
    ]);
    const all = ["A stack", "A queue", "A graph", "An array"];
    return [
      number(
        `Each record of a file has ${size} bytes, and counting starts at 0. At which byte does record number ${place} start?`,
        place * size,
        "",
        `${place} records lie before it: ${place} times ${size} = ${place * size}.`,
        0.1,
      ),
      number(
        `Each record of a file has ${size} bytes, and counting starts at 0. A program calls \`f.seekg(${other * size});\` and then reads one record. Which number does this record have?`,
        other,
        "",
        `${other * size} / ${size} = ${other}. So ${other} records lie before it, number 0 to ${other - 1}.`,
        0.5,
      ),
      number(
        `A blockchain has ${blocks} blocks. Somebody changes a payment in block ${from}. For how many blocks does the hash have to be worked out again, until the whole chain fits?`,
        blocks - from + 1,
        "",
        `Block ${from} itself and all blocks after it: ${from} to ${blocks}. That makes ${blocks} - ${from} + 1 = ${blocks - from + 1}.`,
        0.5,
      ),
      choice(
        rand,
        `${need} Which data structure fits best?`,
        [right, ...all.filter((one) => one !== right)],
        why,
      ),
      sort(
        rand,
        "Sequential or random access?",
        {
          Sequential: [
            "You pass all records before the one you want",
            "Records may have different lengths",
          ],
          "Random access": [
            "`seekg` goes to the place at once",
            "All records have the same size",
            "Every record takes about the same time to reach",
          ],
        },
        "With the same size for all, the place of a record can be worked out. Without it, only reading from the start tells where a record begins.",
      ),
      order(
        rand,
        "A new block goes into the chain. Put the steps in order.",
        [
          "Put the new payments into a block",
          "Copy the hash of the last block into it",
          "Work out the hash of the new block",
          "Put the block at the end of the chain",
          "The block after it copies its hash",
        ],
        "The own hash comes after the copy, because it is worked out from everything in the block, also from the copy.",
      ),
      choice(
        rand,
        "Why does a program not simply keep all its data in a file while it works?",
        [
          "Memory is much faster, and links between data are easy there",
          "A file is lost when the power goes off",
          "A file can't hold numbers, only text",
          "Memory has more room than a disk",
        ],
        "A file is right for keeping data, because it stays without power. For the work itself, every step on the disk would cost far too much time.",
      ),
    ];
  },
  written: [
    (rand) => {
      const k = rand.of([2, 3, 4]);
      const temps = rand.mix([21.5, 24.5, 30.5, 27.5, 19.5]);
      return {
        ask: `What is a random access file? How does it differ from a sequential one? Write C++ code that puts 5 temperatures into a file, and then reads only number ${k}, counted from 0.`,
        guide: [
          [
            1,
            "In a random access file, a program goes straight to any record. In a sequential one it has to read everything before it",
          ],
          [
            1,
            "All records have the same size, so record $n$ starts at $n \\times$ size",
          ],
          [
            1,
            `Write all of them, as bytes${listing(`
#include <iostream>
#include <fstream>
using namespace std;
int main() {
  double t[5] = {${temps.join(", ")}};
  fstream f("temp.dat", ios::in | ios::out
            | ios::binary | ios::trunc);
  f.write((char*)t, sizeof(t));`)}`,
          ],
          [
            1,
            `Jump, and read one. It prints \`${temps[k]}\`${listing(`
  double x;
  f.seekg(${k} * sizeof(double));
  f.read((char*)&x, sizeof(x));
  cout << x;
  return 0;
}`)}`,
          ],
        ],
      };
    },
    () => ({
      ask: "Which data structure does Bitcoin use? Explain with a drawing how it works, and why an old payment can't be changed secretly. Then add the code that puts a new block at the end.",
      guide: [
        [
          1,
          "A blockchain: a list of blocks. Each one has its data, the hash of the block before it, and its own hash",
        ],
        [
          1,
          "A changed payment changes the hash of its block. The next block still keeps the old one, so the link is broken. All later blocks would have to be made again, and thousands of computers have a copy",
        ],
        [
          2,
          `The code, with a function that adds a block${listing(`
#include <iostream>
#include <string>
#include <vector>
using namespace std;
struct Block {
  string data;
  size_t prev, hash;
};
vector<Block> chain;
void add(string data) {
  Block b;
  b.data = data;
  b.prev = chain.empty() ? 0 : chain.back().hash;
  b.hash = hash<string>()(data + to_string(b.prev));
  chain.push_back(b);
}
int main() {
  add("Rina pays 5");
  add("Omar pays 8");
  cout << (chain[1].prev == chain[0].hash);
  return 0;
}`)}\n\nIt prints \`1\`, because the link fits.`,
        ],
      ],
      figure: {
        label:
          "Three blocks. Each keeps the hash of the one before it as prev.",
        draw: blockchain(good),
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "5ece98ba-23c3-4c2d-80d9-df9f779f7bde",
      "7cb90fa5-8a64-470e-ae8d-105f7525f307",
      "d2acac07-99de-46fc-9dda-80dff0f066a0",
      "3026a0be-5ff4-4db3-af69-65f5cb7819b4",
    ],
  },
};
export default lesson;
