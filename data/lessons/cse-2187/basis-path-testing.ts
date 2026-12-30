import { circle, path, text, type Draw } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { code, listing } from "./parts-cpp";
import { edge, nodes, tankGraph, type Spot } from "./parts-software";

/** One of the small shapes that every flow graph is made of. */
const shape = (
  name: string,
  part: string,
  spots: Spot[],
  edges: [number, number][],
  back = "",
): Draw => [
  spots.map(([x, y]) => circle(x, y, 13, [], { part })),
  edges.map(([a, b]) => edge(spots[a], spots[b], { part }, 13)),
  back ? path(back, { part, tone: "action" }) : [],
  text(spots[0][0], 350, name, { part }),
];

/** The program for the written question, with its four regions. */
const coolSpots: Spot[] = [
  [170, 26],
  [170, 108],
  [170, 194],
  [290, 270],
  [170, 346],
  [430, 108],
  [550, 200],
  [430, 292],
];
const cooling = [
  nodes(coolSpots),
  [
    [1, 2],
    [2, 3],
    [2, 6],
    [3, 4],
    [3, 5],
    [4, 5],
    [6, 7],
    [6, 8],
    [7, 8],
  ].map(([a, b]) => edge(coolSpots[a - 1], coolSpots[b - 1])),
  path("M146 346H50V108H142M127 99L142 108L127 117"),
  text(214, 270, "R1", { tone: "action" }),
  text(104, 240, "R2", { tone: "action" }),
  text(474, 200, "R3", { tone: "action" }),
  text(620, 330, "R4", { tone: "action" }),
];

const lesson: Lesson = {
  id: "basis-path-testing",
  course: "CSE 2187",
  title: "White box tests and basis paths",
  topics: ["Software Integration and Testing"],
  asked:
    "In six of the eight finals, for 2 to 7 marks: what white box testing is, and above all the flow graph of a short program with its complexity and its independent paths.",
  recap: "write",
  stages: {
    code: {
      steps: code(
        "cin >> level >> valve; n = 0;",
        "while (level < 90) {",
        "  if (valve == 1)",
        "    level += 8;",
        "  else level += 3;",
        "  n++; }",
        "cout << n;",
      ),
    },
    must: {
      points: [
        "Every independent path once",
        "Every decision, both ways",
        "Every loop, inside and at its limits",
        "The data structures inside",
      ],
    },
    flow: {
      label:
        "A flow graph with seven nodes. One leads to two. From two an edge goes to seven, and one to three. Three splits into four and five, and both lead to six. From six an edge goes back to two. There are three regions: the diamond, the loop, and the outside.",
      draw: tankGraph(),
    },
    shapes: {
      label:
        "Four shapes. Sequence: two nodes in a line. If: one node splits into two, which meet again. While: a condition on top, a body that goes back to it. Until: a body, and a condition below that goes back.",
      draw: [
        shape(
          "sequence",
          "seq",
          [
            [75, 90],
            [75, 190],
          ],
          [[0, 1]],
        ),
        shape(
          "if",
          "if",
          [
            [255, 60],
            [205, 155],
            [305, 155],
            [255, 250],
          ],
          [
            [0, 1],
            [0, 2],
            [1, 3],
            [2, 3],
          ],
        ),
        shape(
          "while",
          "while",
          [
            [430, 80],
            [430, 190],
            [500, 160],
          ],
          [
            [0, 1],
            [0, 2],
          ],
          "M417 190H385V80H412M399 72L412 80L399 88",
        ),
        shape(
          "until",
          "until",
          [
            [605, 80],
            [605, 180],
            [605, 275],
          ],
          [
            [0, 1],
            [1, 2],
          ],
          "M592 180H560V80H587M574 72L587 80L574 88",
        ),
      ],
    },
    both: {
      label:
        "The condition a and b as two nodes. From a, true leads to b and false to no. From b, true leads to yes and false to no.",
      draw: [
        text(340, 24, "a && b", { tone: "action" }),
        circle(180, 100, 30, "a", { part: "cond" }),
        circle(360, 200, 30, "b", { part: "cond" }),
        circle(540, 320, 36, "yes", { part: "way" }),
        circle(180, 320, 36, "no", { part: "way" }),
        edge([180, 100], [360, 200], { part: "true" }, 32),
        edge([360, 200], [540, 320], { part: "true" }, 36),
        edge([180, 100], [180, 320], { part: "false" }, 36),
        edge([360, 200], [180, 320], { part: "false" }, 36),
        text(296, 130, "true", { part: "true", small: true }),
        text(480, 236, "true", { part: "true", small: true }),
        text(130, 206, "false", { part: "false", small: true }),
        text(310, 292, "false", { part: "false", small: true }),
      ],
    },
    tests: {
      head: ["Path", "level, valve", "Output"],
      rows: [
        ["1-2-7", "95, 0", "0"],
        ["1-2-3-4-6-2-7", "85, 1", "1"],
        ["1-2-3-5-6-2-7", "88, 0", "1"],
      ],
    },
    write: {
      steps: [
        "Number the statements, and draw the flow graph",
        "$V(G)$ in three ways: regions, edges and nodes, predicate nodes",
        "Write down that many independent paths",
        "An input and an output for each path",
      ],
    },
  },
  scenes: [
    {
      id: "white",
      title: "Looking inside",
      lines: [
        {
          say: "In a white box test you see the code. This one fills a tank until its level reaches ninety.",
          text: "In a **white box test** you see the code. This one fills a tank until its level reaches 90.",
          cue: "code",
        },
        {
          say: "You choose the tests so that four things happen: every path, every decision, every loop and the inner data are tried.",
          cue: "must",
        },
        {
          say: "But a loop alone makes endless paths. So McCabe looked for a small set that is enough. This is basis path testing.",
          text: "But a loop alone makes endless paths. So McCabe looked for a small set that is enough. This is **basis path testing**.",
          cue: "code:6",
        },
      ],
    },
    {
      id: "graph",
      title: "The flow graph",
      lines: [
        {
          say: "Number the statements. Each number becomes a circle, a node. Each jump from one to another becomes an arrow, an edge.",
          cue: "flow:nodes,edges",
        },
        {
          say: "Lines that always run together may share one node.",
          cue: "flow:nodes",
        },
        {
          say: "Two and three hold a condition. Such a node is a predicate node. Two edges leave it, one for true and one for false.",
          text: "Two and three hold a condition. Such a node is a **predicate node**. Two edges leave it, one for true and one for false.",
          cue: "flow:pred",
        },
        {
          say: "Learn these shapes. An if opens and closes again. A loop has an edge that goes back.",
          cue: "shapes",
        },
        {
          say: "When a condition joins two parts with and, or with or, each part becomes a node of its own.",
          cue: "both",
        },
      ],
      stop: {
        question:
          "How many predicate nodes does `if (a > 0 && b > 0 && c > 0)` give?",
        say: "An if joins three comparisons with and. How many predicate nodes does it give?",
        choices: ["One", "Two", "Three", "Six"],
        answer: 2,
        because:
          "Each comparison gets its own node with two edges. If one is false, the next ones are never asked, so these are really different paths.",
      },
    },
    {
      id: "complexity",
      title: "How many paths?",
      lines: [
        {
          say: "How many paths are enough? The cyclomatic complexity tells you, and there are three ways to find it.",
          text: "How many paths are enough? The **cyclomatic complexity** tells you, and there are three ways to find it.",
          cue: "flow",
        },
        {
          say: "First, count the regions: the closed areas, and the outside. Here they are three.",
          cue: "flow:regions,edges",
          formula: "V(G) = \\text{regions} = 3",
        },
        {
          say: "Second, edges minus nodes plus two. Eight minus seven plus two is three.",
          cue: "flow:edges,nodes",
          formula: "V(G) = E - N + 2 = 3",
        },
        {
          say: "Third, predicate nodes plus one. When all three agree, your graph is probably right.",
          cue: "flow:pred",
          formula: "V(G) = P + 1 = 3",
        },
      ],
      stop: {
        question:
          "A flow graph has 13 edges and 10 nodes. How many independent paths does it have?",
        say: "A flow graph has thirteen edges and ten nodes. How many independent paths does it have?",
        choices: ["3", "4", "23", "5"],
        answer: 3,
        because:
          "$13 - 10 + 2 = 5$. So it must also have 4 predicate nodes and 5 regions. Count them to check.",
      },
    },
    {
      id: "paths",
      title: "The paths",
      lines: [
        {
          say: "So we need three independent paths. Start with the shortest. The tank is full already, and the loop never runs.",
          cue: "flow:p1",
        },
        {
          say: "Every next path must use at least one new edge. This one goes through node four, and back to two.",
          cue: "flow:p2",
        },
        {
          say: "And this one goes through node five. Now every statement has run, and every decision went both ways.",
          cue: "flow:p3",
        },
        {
          say: "Last, find an input that forces each path, and write down what must come out.",
          cue: "tests",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Write a number beside each line of the program, and draw the graph with the same numbers.",
          cue: "write:1",
        },
        {
          say: "Find the complexity in all three ways, even when only one is asked. They check each other.",
          cue: "write:2",
        },
        {
          say: "List the paths, the shortest first. In a loop, don't forget the way back and out.",
          cue: "write:3",
        },
        {
          say: "Then add a test for each path.",
          cue: "write:4",
        },
      ],
    },
  ],
  practice: (rand) => {
    const n = rand.of([8, 9, 11, 12]);
    const p = rand.of([2, 3, 4, 5]);
    const e = n + p - 1;
    const [program, count, why] = rand.of<[string, number, string]>([
      [
        `
cin >> n;
while (n > 1) {
  if (n % 2 == 0)
    n = n / 2;
  else
    n = n - 1;
}
cout << n;`,
        3,
        "Two conditions, the `while` and the `if`: $2 + 1 = 3$.",
      ],
      [
        `
cin >> t >> on;
if (t > 40 && on == 1)
  fan = 1;
else
  fan = 0;
while (t > 40)
  t = t - 5;
cout << t;`,
        4,
        "The `&&` counts as two conditions, and the `while` is the third: $3 + 1 = 4$.",
      ],
      [
        `
cin >> m;
if (m >= 80)
  g = 'A';
else if (m >= 60)
  g = 'B';
else
  g = 'C';
cout << g;`,
        3,
        "There are two conditions. The last `else` has none of its own: $2 + 1 = 3$.",
      ],
      [
        `
cin >> a >> b;
if (a < 0)
  a = -a;
if (b < 0)
  b = -b;
while (a > b)
  a = a - b - 1;
cout << a;`,
        4,
        "Two times `if` and one `while`: $3 + 1 = 4$.",
      ],
    ]);
    return [
      number(
        `A flow graph has ${e} edges and ${n} nodes. What is its cyclomatic complexity?`,
        p + 1,
        "",
        `$V(G) = E - N + 2 = ${e} - ${n} + 2 = ${p + 1}$. So it has ${p} predicate nodes, and you need at most ${p + 1} tests to run every edge.`,
        0.5,
      ),
      number(
        `What is the cyclomatic complexity of this program?${listing(program)}`,
        count,
        "",
        why,
        0.5,
      ),
      choice(
        rand,
        "In the tank program of this lesson, node 2 is the loop, node 3 the `if`, 4 and 5 its two ways, 6 the end of the loop, and 7 the output. You have the path 1-2-7. Which one is a complete path that adds new edges?",
        ["1-2-3-5-6-2-7", "1-2-3-7", "2-3-4-6", "1-2-3-4-5-6-2-7"],
        "It starts at 1, ends at 7, and follows the arrows. There is no edge from 3 to 7, and none from 4 to 5.",
      ),
      sort(
        rand,
        "White box or black box?",
        {
          "White box": [
            "Every loop is run zero, one and many times",
            rand.of([
              "You draw a flow graph before you test",
              "Both sides of each `if` are run",
            ]),
          ],
          "Black box": [
            "Only inputs and outputs are compared",
            "A user without the code can do it",
            rand.of([
              "It finds a function that was forgotten",
              "Tests come from the specification only",
            ]),
          ],
        },
        "The white box looks at paths, decisions and loops. The black box looks at what the software does, so only it can notice that something is missing.",
      ),
      order(
        rand,
        "Put the steps of basis path testing in order.",
        [
          "Draw the flow graph",
          "Find the cyclomatic complexity",
          "Write down the independent paths",
          "Choose an input for each path",
          "Run the tests, and compare the outputs",
        ],
        "The complexity comes before the paths, because it tells you how many of them you have to find.",
      ),
      choice(
        rand,
        rand.of([
          "Which line makes a predicate node?",
          "Which of these lines needs a node with two edges going out?",
        ]),
        [
          rand.of(["`if (x > 3)`", "`while (x > 3)`"]),
          "`x = x + 3;`",
          "`cin >> x;`",
          "`cout << x;`",
        ],
        "It holds a condition, so the program can go on in two ways. The others always go on to the next line.",
      ),
      choice(
        rand,
        `The cyclomatic complexity of a module is ${p + 1}. What does this number tell a tester?`,
        [
          `${p + 1} tests are enough to run every statement`,
          `The module has ${p + 1} errors to find`,
          `Its loops run ${p + 1} times`,
          `It has ${p + 1} lines with conditions`,
        ],
        `It is the number of independent paths, and the upper limit for the tests that reach every statement and every branch. The conditions are one fewer: ${p}.`,
      ),
    ];
  },
  written: [
    () => ({
      ask: `Draw the flow graph of this program. Find its cyclomatic complexity in three ways, and give the independent paths with an input for each.${listing(`
cin >> x >> k; n = 0;   // 1
while (x > 10) {        // 2
  if (x > 50)           // 3
    x = x / 10;         // 4
  x = x - 5; n++;       // 5
}
if (k == 1)             // 6
  cout << "cooled ";    // 7
cout << n;              // 8`)}`,
      guide: [
        [2, "The flow graph with 8 nodes and 10 edges"],
        [1, "Regions: three closed ones and the outside, so $V(G) = 4$"],
        [
          1,
          "$V(G) = 10 - 8 + 2 = 4$, and with the predicate nodes 2, 3 and 6: $3 + 1 = 4$",
        ],
        [
          2,
          "The paths: 1-2-6-8, then 1-2-6-7-8, then 1-2-3-5-2-6-8, then 1-2-3-4-5-2-6-8",
        ],
        [
          1,
          "Inputs in the same order: `x` = 8, `k` = 0; `x` = 8, `k` = 1; `x` = 12, `k` = 0; `x` = 60, `k` = 0. The last path is the longest",
        ],
      ],
      figure: {
        label:
          "The flow graph with eight nodes and the regions R1 to R4. R4 is the outside.",
        draw: cooling,
      },
    }),
    () => ({
      ask: "What is white box testing? Explain with a small example why the cyclomatic complexity matters for it.",
      guide: [
        [
          1,
          "Tests that are made from the code: its paths, decisions, loops and inner data",
        ],
        [
          1,
          "$V(G)$ measures how complex the logic is: regions, or $E - N + 2$, or $P + 1$",
        ],
        [1, "A short program with one loop or `if`, and its flow graph"],
        [
          1,
          "It gives the number of independent paths, and so the upper limit for the tests that run every statement at least once",
        ],
        [
          1,
          "A high value warns: such a module is hard to test and to change, so divide it",
        ],
      ],
      figure: {
        label: "An example: a loop with one decision, and three regions.",
        draw: tankGraph(),
      },
    }),
  ],
  past: {
    test: [],
    final: [
      "69b2c1b0-ccaf-4aeb-bf9e-e52ac0223c14",
      "50bccf32-1809-44b9-be76-2ccb2dac9b0e",
      "bbd455f4-c592-4434-9538-980e1d645ccb",
      "0f2432aa-8f76-4704-8fd0-c005fe314c50",
      "260ad47c-26c3-4061-833b-f61aad0b45db",
      "8d38da35-58b2-4cab-8bc3-2363b0a571da",
    ],
  },
};
export default lesson;
