import { dot, graph, placeIn, text, type Graph } from "@/lib/lessons/draw";
import { choice, number, order, sort } from "@/lib/lessons/tasks";
import type { Lesson } from "@/lib/lessons/types";
import { tidy } from "./parts-diodes";
import { cmos, fetModel, inverted } from "./parts-transistors";

const plot: Graph = {
  at: [80, 50, 520, 290],
  x: [0, 5.2],
  y: [0, 5.4],
  xName: "V_i (V)",
  yName: "V_o (V)",
  xMarks: [2.5],
  yMarks: [5],
};
const at = placeIn(plot);

const lesson: Lesson = {
  id: "cmos-inverter",
  course: "EEE 2187",
  title: "The CMOS inverter",
  topics: ["CMOS as an inverter. small signal equivalent circuit models"],
  asked:
    "In four of ten finals, for 4 marks each time: how a CMOS circuit works as an inverter. Two finals also wanted the AC equivalent circuit of a JFET, for 2 marks. No class test has asked either.",
  recap: "write",
  stages: {
    circuit: {
      label:
        "A CMOS inverter on 5 volts. Above is a p-channel MOSFET with its source at the supply, below an n-channel MOSFET with its source on ground. Both gates are joined and are the input. Both drains are joined and are the output.",
      draw: cmos(),
    },
    table: {
      head: ["$V_i$", "p channel", "n channel", "$V_o$"],
      rows: [
        ["0 V", "on", "off", "5 V"],
        ["5 V", "off", "on", "0 V"],
      ],
    },
    curve: {
      label:
        "Output voltage against input voltage. The output stays near 5 volts, falls steeply at 2.5 volts, and stays near 0. The current from the supply is zero at both ends and has a small peak in the middle.",
      draw: [
        graph({
          ...plot,
          curves: [
            {
              f: (v) => inverted(v).output,
              to: 5,
              part: "out",
              tone: "action",
            },
            { f: (v) => 1.5 * inverted(v).current, to: 5, part: "pulse" },
          ],
        }),
        dot(...at(0, 5), { part: "ends" }),
        dot(...at(5, 0), { part: "ends" }),
        text(...at(1.1, 4.2), "output", { part: "out", tone: "action" }),
        text(at(3.15, 0)[0], at(0, 1.6)[1], "supply current", {
          part: "pulse",
          at: "start",
        }),
      ],
    },
    model: {
      label:
        "The small signal circuit of a FET. The gate G ends open, with the voltage Vgs between it and the source S. Between the drain D and the source S, a current source of gm times Vgs and the resistance rd lie side by side.",
      draw: fetModel,
    },
    write: {
      steps: [
        "The circuit: p above, n below, gates and drains joined",
        "$V_i$ high: n is on, p is off, $V_o \\approx 0$",
        "$V_i$ low: p is on, n is off, $V_o \\approx V_{DD}$",
        "The table, and the curve",
        "One is always off: almost no power at rest",
      ],
    },
  },
  scenes: [
    {
      id: "pair",
      title: "Two opposites",
      lines: [
        {
          say: "An inverter makes a low output from a high input, and a high output from a low one. It is the simplest logic gate.",
          cue: "circuit:in,out",
        },
        {
          say: "CMOS builds it from two MOSFETs of the enhancement type. The upper one has a p channel, and the lower one an n channel.",
          cue: "circuit:p,n,names",
        },
        {
          say: "The C stands for complementary. What switches one of them on switches the other off.",
          cue: "circuit:p,n,names",
        },
        {
          say: "Both gates are joined. They are the input. Both drains are joined too, and they are the output.",
          cue: "circuit:gates,in,drains,out",
        },
        {
          say: "The source of the p channel is at the supply, and the source of the n channel at ground. Don't mix them up in your drawing.",
          cue: "circuit:supply,ground,p,n",
        },
      ],
    },
    {
      id: "high",
      title: "Input high",
      lines: [
        {
          say: "Put five volts at the input. For the lower transistor, that is far above its threshold of about one volt. So it conducts.",
          cue: "circuit:high,in,gates,n",
          formula: "V_{GS,n} = 5 - 0 = 5\\text{ V} > V_T",
        },
        {
          say: "The upper one would need a gate that lies below its source. But both are at five volts, so it is off.",
          cue: "circuit:high,p,supply",
          formula: "V_{GS,p} = 5 - 5 = 0",
        },
        {
          say: "So the output is joined to ground, and cut off from the supply. It is at zero volts.",
          cue: "circuit:high,out,n",
          formula: "V_o \\approx 0",
        },
      ],
    },
    {
      id: "low",
      title: "Input low",
      lines: [
        {
          say: "Now put the input at zero. The lower transistor has no gate voltage, so its channel is gone.",
          cue: "circuit:low,in,gates,n",
          formula: "V_{GS,n} = 0 - 0 = 0",
        },
        {
          say: "The gate of the upper one is now five volts below its source. That pulls holes together, they form a channel, and it conducts.",
          cue: "circuit:low,p,supply",
          formula: "V_{GS,p} = 0 - 5 = -5\\text{ V}",
        },
        {
          say: "Now the output is joined to the supply. It rises to five volts.",
          cue: "circuit:low,out,p",
          formula: "V_o \\approx V_{DD} = 5\\text{ V}",
        },
        {
          say: "Put both cases in a table, and the inverter is explained.",
          cue: "table",
          formula: "",
        },
      ],
      stop: {
        question:
          "The n-channel transistor breaks, and never conducts again. What does the output do when the input is high?",
        say: "The n channel transistor breaks, and never conducts again. What does the output do when the input is high?",
        choices: [
          "It goes to 0 V, because the p channel is off",
          "It goes to 5 V, because the p channel is on",
          "Nothing holds it, because both are off",
          "It goes to 2.5 V, half of the supply",
        ],
        answer: 2,
        because:
          "The p channel is off when the input is high, so nothing joins the output to the supply or to ground. It isn't a safe 0 any more.",
      },
    },
    {
      id: "power",
      title: "Why everybody uses it",
      lines: [
        {
          say: "With a high or a low input, one of the two is always off. So no current can run from the supply to ground.",
          cue: "circuit:supply,p,n,ground",
        },
        {
          say: "That is why a CMOS circuit needs almost no power while nothing changes.",
          cue: "curve:ends,pulse",
          formula: "P = V_{DD}\\,I_D \\approx 0",
        },
        {
          say: "Only while the input goes through the middle do both conduct. Then a short pulse of current flows.",
          cue: "curve:pulse",
          formula: "",
        },
        {
          say: "The output falls steeply in the middle. So an input that is a little too high or too low still gives a clean output.",
          cue: "curve:out",
        },
      ],
      stop: {
        question:
          "A clock chip and a processor use the same kind of CMOS gates. Why does the processor get hot, and the clock doesn't?",
        say: "A clock chip and a processor use the same kind of CMOS gates. Why does the processor get hot, and the clock doesn't?",
        choices: [
          "Its gates switch far more often",
          "Its gates take a steady gate current",
          "Its transistors are of the depletion type",
          "Its outputs are high most of the time",
        ],
        answer: 0,
        because:
          "At rest, a CMOS gate needs almost nothing, high or low. Each change costs a little energy. So the power grows with how often, and how many, gates switch.",
      },
    },
    {
      id: "model",
      title: "A FET for small signals",
      lines: [
        {
          say: "The same topic has one more drawing: the circuit of a FET for small signals. It is the same for a JFET and a MOSFET.",
          cue: "model",
        },
        {
          say: "The gate takes no current. So draw it open, with the voltage V g s to the source.",
          text: "The gate takes no current. So draw it open, with the voltage $V_{gs}$ to the source.",
          cue: "model:gate",
          formula: "I_g = 0",
        },
        {
          say: "At the drain is a current source. It gives the transconductance, g m, times this voltage.",
          text: "At the drain is a current source. It gives the transconductance, $g_m$, times this voltage.",
          cue: "model:source,ends",
          formula: "I_d = g_mV_{gs}",
        },
        {
          say: "Beside it lies r d, the output resistance. It is large, and is often left out.",
          text: "Beside it lies $r_d$, the output resistance. It is large, and is often left out.",
          cue: "model:own",
          formula: "",
        },
      ],
    },
    {
      id: "write",
      title: "What to write",
      lines: [
        {
          say: "Draw the circuit, with the right symbol in the right place.",
          cue: "write:1",
        },
        {
          say: "Then take both inputs, one after the other. For each, say which transistor is on, and what the output is joined to.",
          cue: "write:3",
        },
        {
          say: "Give the table, and end with the advantage: hardly any power at rest.",
          cue: "write:5",
        },
      ],
    },
  ],
  practice: (rand) => {
    const vdd = rand.of([5, 6, 9, 12]);
    const input = rand.of([0, 0.5, 1]);
    const high = rand.of([true, false]);
    const [count, name] = rand.of([
      [3, "Three"],
      [4, "Four"],
      [5, "Five"],
      [6, "Six"],
    ] as [number, string][]);
    const last = count % 2 ? !high : high;
    const gm = rand.of([2, 2.5, 4]);
    const milli = rand.of([20, 40, 50]);
    return [
      number(
        `A CMOS inverter runs on $V_{DD}$ = ${vdd} V. Its input is at ${input} V. How big is $V_{GS}$ of the p-channel transistor, in V? Mind the sign.`,
        input - vdd,
        "V",
        `Its source is at $V_{DD}$, so $V_{GS} = V_i - V_{DD} = ${input} - ${vdd} = -${vdd - input}$ V. That is far below its threshold, so it conducts.`,
      ),
      choice(
        rand,
        `The input of a CMOS inverter is ${high ? "high" : "low"}. Which transistors conduct?`,
        [
          high ? "Only the n-channel one" : "Only the p-channel one",
          high ? "Only the p-channel one" : "Only the n-channel one",
          "Both of them",
          "None of them",
        ],
        high
          ? "The gate lies far above the source of the n-channel transistor, and at the same voltage as the source of the p-channel one."
          : "The gate lies far below the source of the p-channel transistor, and at the same voltage as the source of the n-channel one.",
      ),
      choice(
        rand,
        `${name} CMOS inverters are connected in a row. The input of the first one is ${high ? "high" : "low"}. What is the output of the last one?`,
        [
          last ? "High" : "Low",
          last ? "Low" : "High",
          "Half of the supply",
          "It changes all the time",
        ],
        `Each inverter turns the level over. ${count % 2 ? "An odd number of them turns it over" : "An even number of them gives it back"}.`,
      ),
      sort(
        rand,
        "Which input of a CMOS inverter does it belong to?",
        {
          "Input high": [
            "The n-channel transistor is on",
            "The output is joined to ground",
          ],
          "Input low": [
            "The p-channel transistor is on",
            "The output is joined to the supply",
          ],
          Both: ["Almost no current runs from the supply to ground"],
        },
        "With each input one transistor is on and the other one is off. That is why the current stays near zero in both cases.",
      ),
      order(
        rand,
        "The input of a CMOS inverter rises slowly from 0 V to 5 V. What happens?",
        [
          "Only the p-channel transistor conducts, and the output is high",
          "The input passes the threshold of the n-channel one, and a small current flows",
          "In the middle the output falls steeply, and the current is largest",
          "The p-channel transistor switches off, and the output is at 0 V",
        ],
        "The current from the supply flows only while both conduct. A fast change makes that time short.",
      ),
      number(
        `A FET has $g_m$ = ${gm} mS, and $r_d$ is so large that you can leave it out. $V_{gs}$ is ${milli} mV. How big is the small signal $I_d$, in µA?`,
        gm * milli,
        "µA",
        `$I_d = g_mV_{gs} = ${gm}\\text{ mS} \\times ${milli}\\text{ mV} = ${tidy(gm * milli)}$ µA.`,
      ),
    ];
  },
  written: [
    (rand) => {
      const vdd = rand.of([3, 5, 10]);
      return {
        ask: `Draw a CMOS inverter for a supply of ${vdd} V. Show with the voltages between gate and source what each transistor does for both input levels.`,
        guide: [
          [
            1,
            "The circuit: p-channel above with its source at the supply, n-channel below with its source on ground, gates and drains joined",
          ],
          [
            1,
            `$V_i = ${vdd}$ V: $V_{GS,n} = ${vdd}$ V, so n is on. $V_{GS,p} = 0$, so p is off. $V_o \\approx 0$`,
          ],
          [
            1,
            `$V_i = 0$: $V_{GS,n} = 0$, so n is off. $V_{GS,p} = -${vdd}$ V, so p is on. $V_o \\approx ${vdd}$ V`,
          ],
          [
            1,
            "The table, and that one transistor is always off, so almost no power is needed at rest",
          ],
        ],
      };
    },
    () => ({
      ask: "Draw the small signal circuit of a FET, and say what each part of it stands for.",
      guide: [
        [
          1,
          "G open, with $V_{gs}$ to S: the gate is insulated or reverse biased, so $I_g = 0$",
        ],
        [
          1,
          "Between D and S, side by side: the source $g_mV_{gs}$, which is the control by the gate, and $r_d$, the slope of the output curve",
        ],
      ],
    }),
  ],
  past: {
    test: [],
    final: [
      "46356bb2-384f-444a-94b7-b67e5d4a7018",
      "6e85d9d4-ac7f-43ea-8812-0716b7a00e16",
    ],
  },
};
export default lesson;
