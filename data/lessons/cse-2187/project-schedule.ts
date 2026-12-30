import {
  dot,
  graph,
  line,
  path,
  placeIn,
  text,
  type Draw,
  type Graph,
} from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { network, plan, robotJobs, tidy, type Job } from "./parts-software";

const jobs = robotJobs();
const { dates, end } = plan(jobs);

/** Optimistic, most likely and pessimistic days of the critical tasks. */
const guesses: [string, number, number, number][] = [
  ["A", 1, 2, 3],
  ["B", 3, 4, 11],
  ["D", 2, 4, 6],
  ["F", 1, 2, 3],
];
const mean = ([a, c, b]: number[]) => (a + 4 * c + b) / 6;
const variance = ([a, , b]: number[]) => ((b - a) / 6) ** 2;
const sum = (all: number[]) => all.reduce((one, more) => one + more, 0);

/** What stands where in a box of the network. */
const key: Draw = [
  path("M40 90H640V330H40zM40 170H640M40 250H640"),
  path("M240 90v80M440 90v80M240 250v80M440 250v80"),
  text(140, 130, "early start"),
  text(340, 130, "days"),
  text(540, 130, "early finish"),
  text(340, 210, "task", { tone: "action" }),
  text(140, 290, "late start"),
  text(340, 290, "slack"),
  text(540, 290, "late finish"),
];

// ---- The timeline chart ----------------------------------------------------

const [left, day, row] = [70, 43, 52];
/** The tasks as bars over the days. What is dashed is the slack. */
const bars: Draw = [
  jobs.map(({ name, days }, i) => {
    const { es, lf, ef, slack } = dates[name];
    const y = 20 + i * row;
    const tone = slack ? ("ink" as const) : ("action" as const);
    return [
      text(34, y + 17, name, { part: "bars", tone }),
      path(`M${left + es * day} ${y}h${days * day}v34h${-days * day}z`, {
        part: "bars",
        tone,
      }),
      slack
        ? path(`M${left + ef * day} ${y + 17}H${left + lf * day}m0 -10v20`, {
            part: "slack",
            dashed: true,
          })
        : [],
    ];
  }),
  line(left, 344, left + end * day + 12, 344),
  [0, 5, 10].map((at) => [
    line(left + at * day, 344, left + at * day, 354),
    text(left + at * day, 372, `${at}`, { small: true }),
  ]),
  text(left + 12 * day, 372, "days", { small: true }),
  path(`M${left + 11 * day} 172l14 15l-14 15l-14 -15z`, {
    part: "mile",
    fill: true,
    tone: "action",
  }),
  text(left + 11 * day + 22, 187, "tested", {
    part: "mile",
    tone: "action",
    at: "start",
    small: true,
  }),
];

// ---- Earned value ----------------------------------------------------------

const [planned, earned, spent, today] = [60, 45, 75, 6];
/** A slow start, a fast middle and a slow end. */
const bend = (x: number) => 3 * (x / end) ** 2 - 2 * (x / end) ** 3;
const money: Graph = { at: [70, 44, 560, 300], x: [0, end], y: [0, 145] };
const on = placeIn(money);
const upTo = (value: number) => (x: number) => (value * bend(x)) / bend(today);
const mark = (value: number, part: string, tone: "ink" | "action") => {
  const [x, y] = on(today, value);
  return [
    dot(x, y, { part, tone }),
    line(on(0, 0)[0] + 8, y, x - 8, y, { part, tone: "soft", dashed: true }),
  ];
};
const curves: Draw = [
  graph({
    ...money,
    xName: "days",
    yName: "thousand Tk",
    yMarks: [earned, planned, spent],
    curves: [
      { f: upTo(planned), part: "planned" },
      { f: upTo(earned), to: today, part: "earned", tone: "action" },
      { f: upTo(spent), to: today, part: "spent" },
    ],
  }),
  mark(planned, "planned", "ink"),
  mark(earned, "earned", "action"),
  mark(spent, "spent", "ink"),
  line(on(today, 0)[0], on(0, 0)[1], on(today, 0)[0], on(0, 112)[1], {
    part: "today",
    dashed: true,
  }),
  text(on(today, 0)[0], on(0, 120)[1], "today", { part: "today" }),
  text(on(8.1, 0)[0], on(0, 74)[1], "planned value", {
    part: "planned",
    at: "start",
  }),
  text(on(today, 0)[0] + 18, on(0, 41)[1], "earned value", {
    part: "earned",
    tone: "action",
    at: "start",
  }),
  text(on(5.2, 0)[0], on(0, 86)[1], "actual cost", {
    part: "spent",
    at: "end",
  }),
];

/** Another plan of six tasks, for the question on paper. */
const paper: { jobs: [name: string, after: string[]][] } = {
  jobs: [
    ["A", []],
    ["B", ["A"]],
    ["C", ["A"]],
    ["D", ["B"]],
    ["E", ["B", "C"]],
    ["F", ["D", "E"]],
  ],
};

const lesson: Lesson = {
  id: "project-schedule",
  course: "CSE 2187",
  title: "Schedules, risk and earned value",
  topics: ["Support Processes and Software Quality"],
  asked:
    "In six of the eight finals. A network with its critical path and PERT came three times, for 6 or 7 marks. Risk came in five finals and in a class test, for 3 to 5 marks.",
  recap: "write",
  stages: {
    tasks: {
      head: ["Task", "Waits for", "Days"],
      rows: [
        ["A: plan", "", "2"],
        ["B: write the control", "A", "5"],
        ["C: buy the sensors", "A", "3"],
        ["D: test the robot", "B, C", "4"],
        ["E: write the manual", "C", "5"],
        ["F: hand it over", "D, E", "2"],
      ],
    },
    net: {
      label:
        "Six boxes joined by arrows: A to B and C, B and C to D, C to E, D and E to F. The path A, B, D, F has no slack and takes 13 days.",
      draw: network(jobs),
    },
    key: {
      label:
        "One box. On top: early start, days, early finish. In the middle the name. Below: late start, slack, late finish.",
      draw: key,
    },
    paths: {
      head: ["Path", "Days"],
      rows: [
        ["**A-B-D-F**", "$2 + 5 + 4 + 2 = 13$"],
        ["A-C-D-F", "$2 + 3 + 4 + 2 = 11$"],
        ["A-C-E-F", "$2 + 3 + 5 + 2 = 12$"],
      ],
    },
    guesses: {
      head: ["Task", "$a,\\; c,\\; b$", "$T$", "$V$"],
      rows: guesses.map(([name, ...three]) => [
        name,
        three.join(", "),
        `${mean(three)}`,
        `$${(three[2] - three[0]) ** 2 / 4}/9$`,
      ]),
    },
    chart: {
      label:
        "A bar for each task over the days. A 0 to 2, B 2 to 7, C 2 to 5 with one day of slack, D 7 to 11, E 5 to 10 with one day of slack, F 11 to 13.",
      draw: bars,
    },
    value: {
      label:
        "Three curves over the days. On day 6 the planned value is 60, the earned value is 45 and the actual cost is 75 thousand Tk.",
      draw: curves,
    },
    strategies: {
      head: ["Reactive", "Proactive"],
      rows: [
        ["Waits for the trouble", "Looks for it before the work starts"],
        ["Fights fires, in a hurry", "Has a plan ready"],
        [
          "Crisis: time and money are lost",
          "Avoids most risks, controls the rest",
        ],
      ],
    },
    checklist: {
      points: [
        "Size of the product",
        "Business: market, deadline",
        "Customer: knows what they want?",
        "Process: is there one?",
        "Tools for the development",
        "Technology: new to us?",
        "Staff: number and experience",
      ],
    },
    handle: {
      steps: [
        "Identify: use the checklist",
        "Estimate: chance $P$ and cost $C$",
        "Sort by $P \\times C$",
        "Mitigate: make it less likely",
        "Monitor: watch for signs",
        "Manage: do what you planned",
      ],
    },
    write: {
      steps: [
        "Network: a box for each task, six numbers in it",
        "All paths with their days, the longest is critical",
        "PERT: a table with $T$ and $V$",
        "$\\sigma = \\sqrt{\\sum V}$ on the critical path only",
        "Risk: compare both strategies in a table",
        "Four components, then mitigate, monitor, manage",
      ],
    },
  },
  scenes: [
    {
      id: "network",
      title: "Which task must not slip?",
      lines: [
        {
          say: "A robot project has six tasks. Some can run side by side, and others have to wait. When is it ready?",
          cue: "tasks",
        },
        {
          say: "Draw a box for each task, and an arrow from every task that it waits for.",
          cue: "net:frame,link",
        },
        {
          say: "Each box holds six numbers. The early dates stand on top, and the late ones below.",
          cue: "key",
        },
        {
          say: "Go forward first. A task starts when the last of the tasks before it is finished. The robot is ready after thirteen days.",
          cue: "net:frame,link,early",
        },
        {
          say: "Then go back from the end. How late may each task finish, without making the next ones late?",
          cue: "net:frame,link,late",
        },
        {
          say: "Late start minus early start is the slack. So long can a task wait.",
          cue: "net:frame,slack",
          formula: "\\text{slack} = LS - ES",
        },
        {
          say: "Tasks without slack make the critical path. When one of them is late, everything is late.",
          text: "Tasks without slack make the **critical path**. When one of them is late, everything is late.",
          cue: "net:crit",
          formula: "",
        },
        {
          say: "Check it with all paths. The critical one is always the longest.",
          cue: "paths",
        },
      ],
      stop: {
        question:
          "C has 1 day of slack. It takes 2 days longer than planned. How much later is the robot ready?",
        say: "C has one day of slack. It takes two days longer than planned. How much later is the robot ready?",
        choices: ["Not at all", "1 day", "2 days", "3 days"],
        answer: 1,
        because:
          "The slack takes the first day. The second one moves the end. Now A-C-E-F is the longest path, with 14 days.",
      },
    },
    {
      id: "pert",
      title: "Three guesses with PERT",
      lines: [
        {
          say: "Nobody knows the days exactly. So PERT asks for three: optimistic, most likely and pessimistic.",
          text: "Nobody knows the days exactly. So **PERT** asks for three: optimistic $a$, most likely $c$ and pessimistic $b$.",
          cue: "guesses",
        },
        {
          say: "The expected time counts the most likely one four times.",
          cue: "guesses",
          formula: "T = \\dfrac{a + 4c + b}{6}",
        },
        {
          say: "The variance says how unsure you are. Task B is the worst.",
          cue: "guesses",
          formula: "V = \\left(\\dfrac{b - a}{6}\\right)^2",
        },
        {
          say: "Add the variances of the critical path only, and take the root. So it's thirteen days, give or take one and a half.",
          cue: "guesses",
          formula: "\\sigma = \\sqrt{\\dfrac{1 + 16 + 4 + 1}{9}} = 1.56",
        },
        {
          say: "One of our slides divides by two. Six is the standard, so always write down the formula that you use.",
          cue: "guesses",
          formula: "V = \\left(\\dfrac{b - a}{6}\\right)^2",
        },
      ],
      stop: {
        question:
          "Optimistic 2 days, most likely 5, pessimistic 14. What is the expected time?",
        say: "Optimistic two days, most likely five, pessimistic fourteen. What is the expected time?",
        choices: ["5 days", "7 days", "6 days", "21 days"],
        answer: 2,
        because:
          "$(2 + 4 \\times 5 + 14)/6 = 36/6 = 6$ days. The plain average, 7, doesn't count the most likely time four times.",
      },
    },
    {
      id: "value",
      title: "Are we on time?",
      lines: [
        {
          say: "A timeline chart shows the plan as bars. A milestone marks something finished that you can check.",
          text: "A **timeline chart** shows the plan as bars. A **milestone** marks something finished that you can check.",
          cue: "chart:bars,slack,mile",
        },
        {
          say: "On day six, seventy-five thousand taka are spent, but sixty were planned. That alone doesn't tell you much.",
          cue: "value:planned,spent,today",
        },
        {
          say: "The earned value does. It's the planned cost of the work that is really done, here forty-five.",
          text: "The **earned value** does. It's the planned cost of the work that is really done, here 45.",
          cue: "value:earned,today",
        },
        {
          say: "Divide it by the planned value. The schedule index is below one, so you're late.",
          cue: "value:earned,planned,today",
          formula: "SPI = \\dfrac{EV}{PV} = \\dfrac{45}{60} = 0.75",
        },
        {
          say: "Divide it by the actual cost. This cost index is below one too, so the work is too expensive.",
          cue: "value:earned,spent,today",
          formula: "CPI = \\dfrac{EV}{AC} = \\dfrac{45}{75} = 0.6",
        },
      ],
    },
    {
      id: "risk",
      title: "What could go wrong?",
      lines: [
        {
          say: "A risk is trouble that may come. A reactive team waits for it, and a proactive one is prepared.",
          cue: "strategies",
          formula: "",
        },
        {
          say: "Find the risks with a checklist. They can hurt performance, cost, support or schedule: the four components.",
          cue: "checklist",
        },
        {
          say: "Multiply the chance by the cost, and you have the exposure. The largest comes first.",
          cue: "handle:3",
          formula: "RE = P \\times C",
        },
        {
          say: "Then plan three things: how to avoid it, how to watch for it, and what to do when it comes.",
          cue: "handle:6",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the network with six numbers in each box. List all paths, and mark the critical one.",
          cue: "write:2",
        },
        {
          say: "For PERT, make a table, and add the variances of the critical path only.",
          cue: "write:4",
        },
        {
          say: "For risk, compare both strategies, name the four components, and explain the three plans.",
          cue: "write:6",
        },
      ],
    },
  ],
  practice: (rand) => {
    // C goes on to D, and E waits for both B and D.
    const five = (b: number, c: number, d: number, e: number): Job[] => [
      { name: "A", days: 3, after: [] },
      { name: "B", days: b, after: ["A"] },
      { name: "C", days: c, after: ["A"] },
      { name: "D", days: d, after: ["C"] },
      { name: "E", days: e, after: ["B", "D"] },
    ];
    const [b, c, d, e] = rand.of([
      [6, 4, 5, 3],
      [9, 3, 4, 2],
      [8, 5, 2, 4],
      [5, 6, 3, 7],
    ]);
    const [b2, c2, d2, e2] = rand.of([
      [4, 7, 5, 6],
      [6, 5, 4, 2],
      [7, 3, 6, 5],
      [3, 4, 4, 8],
    ]);
    const { dates: late } = plan(five(b2, c2, d2, e2));
    const three = rand.of([
      [3, 6, 15],
      [4, 7, 16],
      [2, 8, 14],
      [5, 6, 13],
    ]);
    const spreads = rand.of([
      [6, 12, 6],
      [12, 6, 12],
      [18, 6, 12],
    ]);
    const all = sum(spreads.map((one) => (one / 6) ** 2));
    const [pv, ev, ac] = rand.of([
      [80, 60, 75],
      [90, 72, 60],
      [50, 60, 75],
      [60, 72, 64],
    ]);
    const stands = (late: boolean, dear: boolean) =>
      `${late ? "Late" : "Early"}, ${late === dear ? "and" : "but"} ${dear ? "over" : "below"} the budget`;
    const [chance, loss] = rand.of([
      [0.3, 90000],
      [0.6, 45000],
      [0.15, 240000],
    ]);
    const table = (b: number, c: number, d: number, e: number) =>
      `A takes 3 days. B (${b} days) and C (${c} days) wait for A. D (${d} days) waits for C. E (${e} days) waits for B and D.`;
    return [
      number(
        `${table(b, c, d, e)} After how many days is the project finished?`,
        plan(five(b, c, d, e)).end,
        "days",
        `The paths: A-B-E takes $3 + ${b} + ${e} = ${3 + b + e}$ days, A-C-D-E takes $3 + ${c} + ${d} + ${e} = ${3 + c + d + e}$ days. The longest one counts.`,
        0,
      ),
      number(
        `${table(b2, c2, d2, e2)} How many days of slack does B have?`,
        late.B.slack,
        "days",
        `E can't start before day ${late.E.es}, when D is finished. B is finished on day ${late.B.ef}. So B can wait $${late.E.es} - ${late.B.ef} = ${late.B.slack}$ days.`,
        0,
      ),
      number(
        `A task takes ${three[0]} days when all goes well, ${three[2]} days when much goes wrong, and most likely ${three[1]} days. What is the expected time?`,
        mean(three),
        "days",
        `$T = (${three[0]} + 4 \\times ${three[1]} + ${three[2]})/6 = ${sum([three[0], 4 * three[1], three[2]])}/6 = ${tidy(mean(three))}$ days.`,
      ),
      number(
        `The critical path has three tasks. Pessimistic minus optimistic time is ${spreads[0]}, ${spreads[1]} and ${spreads[2]} days. Find the standard deviation of the path, with $V = ((b - a)/6)^2$.`,
        Math.sqrt(all),
        "days",
        `The variances are ${spreads.map((one) => (one / 6) ** 2).join(", ")}. Their sum is ${all}, and $\\sqrt{${all}} = ${tidy(Math.sqrt(all))}$ days. Never add the standard deviations themselves.`,
      ),
      choice(
        rand,
        `Planned value ${pv}, earned value ${ev} and actual cost ${ac} thousand Tk. How does the project stand?`,
        [
          stands(ev < pv, ev < ac),
          stands(ev < pv, ev > ac),
          stands(ev > pv, ev < ac),
          stands(ev > pv, ev > ac),
        ],
        `$EV/PV = ${ev}/${pv} = ${tidy(ev / pv)}$, so it's ${ev < pv ? "late" : "early"}. $EV/AC = ${ev}/${ac} = ${tidy(ev / ac)}$, so it costs ${ev < ac ? "more" : "less"} than planned for this work.`,
      ),
      number(
        `A supplier may go out of business, with a probability of ${tidy(chance * 100)}%. Then you lose ${loss.toLocaleString("en-US")} Tk. How big is the risk exposure, in Tk?`,
        chance * loss,
        "Tk",
        `$RE = P \\times C = ${chance} \\times ${loss.toLocaleString("en-US").replaceAll(",", "{,}")} = ${tidy(
          chance * loss,
        )
          .toLocaleString("en-US")
          .replaceAll(",", "{,}")}$ Tk.`,
      ),
      rand.of([
        () =>
          sort(
            rand,
            "Which component of risk is it?",
            {
              Performance: [
                "The arm may not reach the speed that was promised",
              ],
              Cost: ["The licences may eat up the budget"],
              Support: ["The code may be too hard to correct and adapt later"],
              Schedule: ["The delivery may slip by a month"],
            },
            "Performance: does it do its job? Cost: is the money enough? Support: can it be maintained? Schedule: is it ready in time?",
          ),
        () =>
          choice(
            rand,
            ...rand.of<[string, string[], string]>([
              [
                "A schedule needs effort validation. What do you check?",
                [
                  "That no more people are planned at any time than you have",
                  "That each task has a start and an end",
                  "That each task has a result",
                  "That the tests find all faults",
                ],
                "Every project has a fixed number of people. Giving each task working days, a start and an end is another principle, time allocation.",
              ],
              [
                "The control of a plant has failed, and it has to run again today. Which degree of rigor fits?",
                ["Quick reaction", "Casual", "Structured", "Strict"],
                "In an emergency you do only what good quality can't do without. The documents and reviews that are missing follow afterwards.",
              ],
            ]),
          ),
        () =>
          order(
            rand,
            "How do you handle risks? Put the steps in order.",
            [
              "Find risks with a checklist",
              "Estimate the chance and the cost of each",
              "Sort them by exposure, the largest first",
              "Plan how to avoid and watch the largest ones",
              "Use the plan for the worst case when a risk comes true",
            ],
            "Identify, estimate, sort, then mitigate and monitor. What was planned for the worst case comes last, and only if it's needed.",
          ),
      ])(),
    ];
  },
  written: [
    (rand) => {
      const [c, d] = rand.of([
        [
          [3, 6, 9],
          [4, 5, 12],
        ],
        [
          [4, 7, 10],
          [4, 5, 12],
        ],
        [
          [3, 6, 9],
          [6, 8, 16],
        ],
      ]);
      const three: Record<string, number[]> = {
        A: [1, 3, 5],
        B: [2, 4, 6],
        C: c,
        D: d,
        E: [2, 5, 8],
        F: [1, 2, 3],
      };
      const own: Job[] = paper.jobs.map(([name, after]) => ({
        name,
        after,
        days: mean(three[name]),
      }));
      const found = plan(own);
      const length = (path: string) =>
        sum([...path].map((name) => mean(three[name])));
      const paths = ["ABDF", "ABEF", "ACEF"];
      const critical = paths.toSorted((p, q) => length(q) - length(p))[0];
      const ninths = [...critical].map(
        (name) => (three[name][2] - three[name][0]) ** 2 / 4,
      );
      const names = (path: string) => [...path].join("-");
      return {
        ask: `Draw the network of this project. Find all paths and the critical path, the expected time, and the variance and the standard deviation of the critical path with PERT.\n\n| Task | Waits for | Optimistic | Most likely | Pessimistic |\n|---|---|---|---|---|\n${paper.jobs.map(([name, after]) => `| ${name} | ${after.join(", ") || "-"} | ${three[name].join(" | ")} |`).join("\n")}`,
        guide: [
          [
            1,
            `Expected times $T = (a + 4c + b)/6$: ${own.map(({ name, days }) => `${name} ${tidy(days)}`).join(", ")}`,
          ],
          [
            2,
            "The network: A to B and C, B to D and E, C to E, D and E to F. In each box the earliest and latest dates",
          ],
          [
            1,
            `The paths: ${paths.map((one) => `${names(one)} ${length(one)}`).join(", ")}. The longest is critical: ${names(critical)}, with ${found.end} days`,
          ],
          [
            1,
            `Variances $V = ((b - a)/6)^2$ of these tasks: $${ninths.map((one) => `${one}/9`).join(" + ")} = ${tidy(sum(ninths) / 9)}$`,
          ],
          [
            1,
            `Standard deviation $\\sqrt{${tidy(sum(ninths) / 9)}} = ${tidy(Math.sqrt(sum(ninths) / 9))}$ days`,
          ],
        ],
        figure: {
          label: `The network with the critical path ${names(critical)}. On top of each box: early start, days, early finish. Below: late start, slack, late finish.`,
          draw: network(own),
        },
      };
    },
    (rand) => {
      const [risk, avoid, watch, act] = rand.of([
        [
          "the only programmer of the vision system may leave",
          "let two people know every part, and keep documents up to date",
          "talk with the team often, and look at how many open tasks one person has",
          "the second person takes over, and less important functions wait",
        ],
        [
          "the new sensors may arrive too late",
          "order early, from two suppliers",
          "ask for the state of the delivery every week",
          "go on with a simulated sensor, and test the real one later",
        ],
      ]);
      return {
        ask: `What is a software risk, and which components does it have? Compare the reactive and the proactive strategy. Then plan for this risk: ${risk}.`,
        guide: [
          [
            1,
            "A risk is a possible event that harms the project. Two properties: it is uncertain, and it causes a loss",
          ],
          [1, "Its components: performance, cost, support and schedule"],
          [
            1,
            "Reactive: does nothing until the trouble is there, then works in crisis mode. Proactive: identifies risks early, estimates chance and cost, and has a plan",
          ],
          [2, `Mitigation: ${avoid}. Monitoring: ${watch}. Management: ${act}`],
        ],
      };
    },
  ],
  past: {
    test: ["d6764274-cab0-4d36-81e3-a590c3c8d4f2"],
    final: [
      "6d5c839f-613d-42e1-b5bd-c7f0cda16b73",
      "7bd63494-fed5-4fee-995c-80f435d91265",
      "14250ce0-d9ac-4d8b-b207-71142f3dc625",
      "479cad31-7b84-44ea-a70b-39de6af45093",
      "6df8feab-f107-4c38-9975-943d5f483abc",
      "c5d0b2fe-616e-4986-b1f5-4888fb909b0b",
    ],
  },
};
export default lesson;
