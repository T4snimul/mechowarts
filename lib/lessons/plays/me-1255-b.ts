import {
  airCycle,
  brayton,
  CP,
  CV,
  diesel,
  dieselEta,
  DOME,
  domeTs,
  engine,
  lowPlace,
  otto,
  PETROL,
  reheatOf,
  run,
  steamOf,
  timing,
  windTurbine,
  type Points,
  type Step,
} from "@/data/lessons/me-1255/parts-me1255-b";
import {
  arrow,
  circle,
  dot,
  graph,
  line,
  path,
  text,
  type Draw,
  type Graph,
} from "../draw";
import type { Play } from "../types";

const percent = (part: number) => `${(100 * part).toFixed(1)}%`;

/** Entropy that 600 kJ make on their way between two temperatures. */
const grown = (hot: number, cold: number) => 600 / cold - 600 / hot;

/** The same cycle with its biggest volume as 1, so that the axis can stay. */
const fitted = (steps: Step[]): Step[] => {
  const most = steps[0].from.v;
  return steps.map((step) => ({
    ...step,
    from: { ...step.from, v: step.from.v / most },
    to: { ...step.to, v: step.to.v / most },
  }));
};

/** Otto with 300 K and 1 bar at the start. */
const ottoOf = (r: number, hot: number) => {
  const t2 = 300 * r ** 0.4;
  const eta = 1 - 1 / r ** 0.4;
  return { t2, eta, work: CV * (hot - t2) * eta, peak: (r * hot) / 300 };
};

/** Diesel with 300 K at the start: the hottest air. */
const dieselTop = (r: number, cut: number) => 300 * r ** 0.4 * cut;

/** Brayton with 300 K before the compressor. */
const gasTurbine = (rp: number, hot: number) => {
  const x = rp ** (0.4 / 1.4);
  const pushed = CP * 300 * (x - 1);
  const made = CP * hot * (1 - 1 / x);
  return { eta: 1 - 1 / x, pushed, made, net: made - pushed };
};

/** Air that is squeezed without losses, in °C. */
const squeezed = (r: number, start: number) => (start + 273) * r ** 0.4 - 273;

/** Valves of a petrol engine at an angle of the crank from 0 to 720. */
const inletOpen = (at: number) =>
  at >= 720 - PETROL.ivo || at <= 180 + PETROL.ivc;
const exhaustOpen = (at: number) => at >= 540 - PETROL.evo || at <= PETROL.evc;

/**
 * An engine whose friction needs 11 N m at every speed. The rope lies on a
 * drum with a radius of 0.35 m. A third of the fuel's heat becomes indicated
 * power, and the fuel has 42 000 kJ/kg.
 */
const braked = (load: number, speed: number) => {
  const turn = (2 * Math.PI * speed) / 60000;
  const brake = load * 0.35 * turn;
  const all = brake + 11 * turn;
  return {
    brake,
    all,
    eta: brake / all,
    fuel: 3600 / 42000 / 0.33 / (brake / all),
  };
};

/** Megawatts from the wind, with C_p 0.4 and air of 1.2 kg per cubic metre. */
const windPower = (wind: number, blade: number) =>
  (0.4 * 0.5 * 1.2 * Math.PI * blade ** 2 * wind ** 3) / 1e6;

const steam: Graph = {
  at: [70, 40, 560, 320],
  x: [0, 9.2],
  y: [0, 700],
  xName: "s",
  yName: "T",
};
const onSteam = lowPlace(steam);
/** Water on its way to boiling, a little above the dome to be seen. */
const warming = (from: number, to: number): Points =>
  Array.from({ length: 13 }, (_, i) => {
    const t = from + ((to - from) * i) / 12;
    return onSteam(liquid(t), t + 34 * (1 - i / 12));
  });
/** Entropy of boiling water at a temperature. */
const liquid = (t: number) => {
  const i = Math.max(
    1,
    DOME.findIndex(([one]) => one >= t),
  );
  const [a, b] = [DOME[i - 1], DOME[i]];
  return a[2] + ((b[2] - a[2]) * (t - a[0])) / (b[0] - a[0]);
};
const states = (
  list: [name: string, at: [number, number], dx: number, dy: number][],
): Draw =>
  list.map(([name, [x, y], dx, dy]) => [dot(x, y), text(x + dx, y + dy, name)]);
const teal = { tone: "action" } as const;

/** By the id of the lesson. */
export const plays: Record<string, Play> = {
  "entropy-enthalpy": {
    knobs: [
      {
        id: "hot",
        name: "Temperature of the left body",
        unit: "K",
        from: 300,
        to: 900,
        step: 50,
        start: 600,
      },
      {
        id: "cold",
        name: "Temperature of the right body",
        unit: "K",
        from: 300,
        to: 900,
        step: 50,
        start: 300,
      },
    ],
    goals: [
      {
        ask: "600 kJ flow from left to right. Let them flow, but make at most 0.2 kJ/K of new entropy.",
        hint: "Bring the two temperatures close together. The left one must stay hotter, or no heat flows.",
        done: ({ hot, cold }) => hot > cold && grown(hot, cold) <= 0.2,
      },
      {
        ask: "The heat must fall by 200 K. Keep the new entropy at or below 0.25 kJ/K.",
        hint: "The same step counts less when both bodies are hot. Move both up together.",
        done: ({ hot, cold }) => hot - cold === 200 && grown(hot, cold) <= 0.25,
      },
      {
        ask: "Now make the total negative. What does the picture say about the heat?",
        hint: "Make the left body colder than the right one. Then $Q/T$ is bigger on the left.",
        done: ({ hot, cold }) => hot < cold,
      },
    ],
    show: ({ hot, cold }) => {
      const total = grown(hot, cold);
      const can = hot > cold;
      const high = (kelvin: number) => 330 - kelvin * 0.27;
      const signed = (value: number) =>
        (value < -0.004 ? "−" : value > 0.004 ? "+" : "") +
        Math.abs(value).toFixed(2);
      return {
        label: `600 kilojoules from a body at ${hot} kelvin to one at ${cold} kelvin. ${can ? `They make ${total.toFixed(2)} kilojoules per kelvin of new entropy.` : "By itself, no heat flows this way."}`,
        draw: [
          line(30, 330, 650, 330),
          path(`M60 330V${high(hot)}H230V330z`),
          path(`M450 330V${high(cold)}H620V330z`),
          text(145, high(hot) - 24, `${hot} K`),
          text(535, high(cold) - 24, `${cold} K`),
          arrow(
            244,
            270,
            436,
            270,
            can ? teal : { dashed: true, tone: "soft" },
          ),
          text(340, 238, can ? "600 kJ" : "no heat", can ? teal : {}),
          can ? [] : text(340, 300, "by itself", { small: true }),
          text(145, 364, `−${(600 / hot).toFixed(2)} kJ/K`),
          text(535, 364, `+${(600 / cold).toFixed(2)} kJ/K`),
          text(340, 400, `total ${signed(total)}`, teal),
        ],
        read: [["Total entropy", `${signed(total)} kJ/K`]],
      };
    },
  },
  "rankine-cycle": {
    knobs: [
      {
        id: "p",
        name: "Boiler pressure",
        unit: "bar",
        from: 20,
        to: 100,
        step: 20,
        start: 40,
      },
      {
        id: "t",
        name: "Steam temperature",
        unit: "°C",
        from: 320,
        to: 600,
        step: 20,
        start: 400,
      },
      {
        id: "c",
        name: "Condenser pressure",
        unit: "bar",
        from: 0.05,
        to: 0.2,
        step: 0.05,
        start: 0.1,
      },
    ],
    goals: [
      {
        ask: "Bring the efficiency to 38% or more.",
        hint: "The heat should come in hot and leave cold: raise the pressure or the temperature of the steam, or lower the condenser pressure.",
        done: ({ p, t, c }) => steamOf(p, t, c).eta >= 0.3795,
      },
      {
        ask: "The condenser stays at 0.1 bar. Get 38.5% or more, but keep the steam at point 4 at least 85% dry.",
        hint: "Pressure alone moves point 4 to the left, into wet steam. A higher steam temperature brings it back.",
        done: ({ p, t, c }) => {
          const { eta, dry } = steamOf(p, t, c);
          return Math.abs(c - 0.1) < 0.001 && eta >= 0.3845 && dry >= 0.8495;
        },
      },
      {
        ask: "The tubes stand at most 500 °C. Reach 41%, whatever happens to point 4.",
        hint: "Take the highest pressure and the best vacuum. Then look how wet point 4 is: that is why plants use reheat.",
        done: ({ p, t, c }) => t <= 500 && steamOf(p, t, c).eta >= 0.4095,
      },
    ],
    show: ({ p, t, c }) => {
      const { eta, dry, net, sat, s3, line: up, cold } = steamOf(p, t, c);
      const water = warming(cold.t, sat.t);
      return {
        label: `T-s diagram of a Rankine cycle with ${p} bar, ${t} degrees and ${c.toFixed(2)} bar. Its efficiency is ${percent(eta)}, and the steam leaves the turbine ${(100 * dry).toFixed(0)}% dry.`,
        draw: [
          graph(steam),
          domeTs(onSteam),
          run([onSteam(cold.sf, cold.t), water[0]], teal, 1),
          run(water, teal),
          run([onSteam(sat.sf, sat.t), onSteam(sat.sg, sat.t)], teal),
          run(
            up.map(([s, one]) => onSteam(s, one)),
            teal,
            0.7,
          ),
          run([onSteam(s3, t), onSteam(s3, cold.t)], teal),
          run([onSteam(s3, cold.t), onSteam(cold.sf, cold.t)], teal),
          states([
            ["1", onSteam(cold.sf, cold.t), 4, 26],
            ["2", water[0], -12, -22],
            ["3", onSteam(s3, t), 22, -4],
            ["4", onSteam(s3, cold.t), 4, 26],
          ]),
        ],
        read: [
          ["Efficiency", percent(eta)],
          ["Net work", `${net.toFixed(0)} kJ/kg`],
          ["Dryness at 4", dry.toFixed(3)],
        ],
      };
    },
  },
  "reheat-cycle": {
    knobs: [
      {
        id: "p",
        name: "Reheat pressure",
        unit: "bar",
        from: 5,
        to: 60,
        step: 5,
        start: 40,
      },
    ],
    goals: [
      {
        ask: "The last blades need steam that is at least 92% dry. Set the reheat pressure.",
        hint: "Reheat later, at a lower pressure. Then point 6 lies further to the right.",
        done: ({ p }) => reheatOf(p).dry >= 0.92,
      },
      {
        ask: "Now find the pressure with the best efficiency.",
        hint: "Too high, and the reheat adds little. Too low, and its heat comes in cold. Try about a quarter of the 100 bar.",
        done: ({ p }) => reheatOf(p).eta >= 41.695,
      },
      {
        ask: "Find a good compromise: at least 41.6%, and at least 90% dry.",
        hint: "Start at the best efficiency, and go down one step.",
        done: ({ p }) => reheatOf(p).eta >= 41.6 && reheatOf(p).dry >= 0.9,
      },
    ],
    show: ({ p }) => {
      const { t4, s5, dry, eta, work } = reheatOf(p);
      const first = steamOf(100, 500, 0.1);
      const water = warming(first.cold.t, first.sat.t);
      const [wet, low] = [first.s3, first.cold.t];
      // From point 4 to 500 °C, a line of constant pressure bends upwards.
      const again: Points = Array.from({ length: 17 }, (_, i) => {
        const s = wet + ((s5 - wet) * i) / 16;
        const [a, b] = [Math.log(t4 + 273), Math.log(773)];
        return onSteam(s, Math.exp(a + ((b - a) * i) / 16) - 273);
      });
      return {
        label: `T-s diagram with reheat at ${p} bar. The efficiency is ${eta.toFixed(1)}%, and the steam at the end is ${(100 * dry).toFixed(0)}% dry.`,
        draw: [
          graph({ ...steam }),
          domeTs(onSteam),
          run([onSteam(first.cold.sf, low), water[0]], teal, 1),
          run(water, teal),
          run(
            [
              onSteam(first.sat.sf, first.sat.t),
              onSteam(first.sat.sg, first.sat.t),
            ],
            teal,
          ),
          run(
            first.line.map(([s, one]) => onSteam(s, one)),
            teal,
            0.6,
          ),
          run([onSteam(wet, 500), onSteam(wet, t4)], teal, 0.6),
          run(again, teal),
          run([onSteam(s5, 500), onSteam(s5, low)], teal),
          run([onSteam(s5, low), onSteam(first.cold.sf, low)], teal),
          line(...onSteam(wet, t4), ...onSteam(wet, low), {
            dashed: true,
            tone: "soft",
          }),
          states([
            ["1", onSteam(first.cold.sf, low), 4, 26],
            ["2", water[0], -12, -22],
            ["3", onSteam(wet, 500), -4, -26],
            ["4", onSteam(wet, t4), -20, 10],
            ["5", onSteam(s5, 500), 20, -10],
            ["6", onSteam(s5, low), 4, 26],
          ]),
        ],
        read: [
          ["Efficiency", `${eta.toFixed(2)}%`],
          ["Dryness at 6", dry.toFixed(3)],
          ["Net work", `${work.toFixed(0)} kJ/kg`],
        ],
      };
    },
  },
  "otto-cycle": {
    knobs: [
      {
        id: "r",
        name: "Compression ratio",
        from: 4,
        to: 11,
        step: 0.5,
        start: 6,
      },
      {
        id: "hot",
        name: "Highest temperature",
        unit: "K",
        from: 1200,
        to: 2400,
        step: 100,
        start: 1800,
      },
    ],
    goals: [
      {
        ask: "Make the efficiency at least 57%.",
        hint: "Try both sliders. Only one of them changes the efficiency.",
        done: ({ r, hot }) => ottoOf(r, hot).eta >= 0.57,
      },
      {
        ask: "Get at least 650 kJ of work from each kilogram, with a compression ratio of 9 at most.",
        hint: "More heat gives more work. Raise the highest temperature.",
        done: ({ r, hot }) => r <= 9 && ottoOf(r, hot).work >= 650,
      },
      {
        ask: "The cylinder stands 50 bar. Get at least 56% without more pressure than that.",
        hint: "The highest pressure is $p_1 \\cdot r \\cdot T_3/T_1$. Choose $r$ for the efficiency first, then lower $T_3$.",
        done: ({ r, hot }) =>
          ottoOf(r, hot).eta >= 0.56 && ottoOf(r, hot).peak <= 50,
      },
    ],
    show: ({ r, hot }) => {
      const { t2, eta, work, peak } = ottoOf(r, hot);
      return {
        label: `Otto cycle with a compression ratio of ${r} and ${hot} kelvin at the most. Its efficiency is ${percent(eta)}, and its highest pressure ${peak.toFixed(0)} bar.`,
        draw: airCycle(
          fitted(otto(r, hot / t2)),
          {
            1: { pv: [18, -6], ts: [-18, 8] },
            2: { pv: [-12, -2], ts: [-18, -8] },
            3: { pv: [18, -10], ts: [0, -24] },
            4: { pv: [-10, -28], ts: [18, 6] },
          },
          { most: { p: 94, v: 1.12, t: 8.4, s: 1.7 } },
        ),
        read: [
          ["Efficiency", percent(eta)],
          ["Work", `${work.toFixed(0)} kJ/kg`],
          ["Highest pressure", `${peak.toFixed(0)} bar`],
        ],
      };
    },
  },
  "diesel-cycle": {
    knobs: [
      {
        id: "r",
        name: "Compression ratio",
        from: 10,
        to: 22,
        step: 1,
        start: 14,
      },
      {
        id: "cut",
        name: "Cut-off ratio",
        from: 1.2,
        to: 3,
        step: 0.2,
        start: 2.6,
      },
    ],
    goals: [
      {
        ask: "An Otto engine with $r$ = 10 has 60.2%. Beat it with your diesel engine.",
        hint: "Squeeze more, or stop the fuel earlier.",
        done: ({ r, cut }) => dieselEta(r, cut) > 0.602,
      },
      {
        ask: "Now beat it with a cut-off ratio of 2.4 or more, for much work.",
        hint: "A late cut-off costs efficiency. Only a higher compression ratio can pay for it.",
        done: ({ r, cut }) => cut > 2.39 && dieselEta(r, cut) > 0.602,
      },
      {
        ask: "The metal stands air of 2000 K at most. Reach at least 65%.",
        hint: "$T_3 = T_1 r^{\\gamma-1} \\rho$. A small cut-off ratio keeps it low and helps the efficiency too.",
        done: ({ r, cut }) =>
          dieselTop(r, cut) <= 2000 && dieselEta(r, cut) >= 0.65,
      },
    ],
    show: ({ r, cut }) => {
      const eta = dieselEta(r, cut);
      const top = dieselTop(r, cut);
      return {
        label: `Diesel cycle with a compression ratio of ${r} and a cut-off ratio of ${cut.toFixed(1)}. Its efficiency is ${percent(eta)}, and the air gets ${top.toFixed(0)} kelvin hot.`,
        draw: airCycle(
          fitted(diesel(r, cut)),
          {
            1: { pv: [18, -6], ts: [-18, 8] },
            2: { pv: [-34, 0], ts: [-18, -8] },
            3: { pv: [16, -14], ts: [0, -24] },
            4: { pv: [-10, -28], ts: [18, 6] },
          },
          { most: { p: 88, v: 1.12, t: 11, s: 1.6 } },
        ),
        read: [
          ["Efficiency", percent(eta)],
          ["Otto with this r", percent(1 - 1 / r ** 0.4)],
          ["Hottest air", `${top.toFixed(0)} K`],
        ],
      };
    },
  },
  "dual-brayton": {
    knobs: [
      {
        id: "rp",
        name: "Pressure ratio",
        from: 3,
        to: 30,
        step: 1,
        start: 5,
      },
      {
        id: "hot",
        name: "Temperature before the turbine",
        unit: "K",
        from: 1000,
        to: 1600,
        step: 50,
        start: 1100,
      },
    ],
    goals: [
      {
        ask: "A gas turbine takes in air of 300 K. Bring its efficiency to 50%.",
        hint: "Only the pressure ratio counts here: $\\eta = 1 - 1/r_p^{(\\gamma-1)/\\gamma}$.",
        done: ({ rp, hot }) => gasTurbine(rp, hot).eta >= 0.5,
      },
      {
        ask: "Set 1300 K before the turbine, and find the pressure ratio with the most net work.",
        hint: "At a very high ratio, the compressor eats what the turbine makes. The best is where $T_2$ and $T_4$ are equal.",
        done: ({ rp, hot }) => hot === 1300 && Math.abs(rp - 13) <= 1,
      },
      {
        ask: "Reach 44%, and let the compressor take at most 36% of the turbine's work.",
        hint: "Its share is $T_2/T_3$. Make the air before the turbine hotter.",
        done: ({ rp, hot }) => {
          const { eta, pushed, made } = gasTurbine(rp, hot);
          return eta >= 0.44 && pushed / made <= 0.36;
        },
      },
    ],
    show: ({ rp, hot }) => {
      const { eta, pushed, made, net } = gasTurbine(rp, hot);
      return {
        label: `Brayton cycle with a pressure ratio of ${rp} and ${hot} kelvin before the turbine. The efficiency is ${percent(eta)}, and the net work ${net.toFixed(0)} kilojoules per kilogram.`,
        draw: airCycle(
          brayton(rp, hot / 300),
          {
            1: { pv: [0, 26], ts: [0, 24] },
            2: { pv: [8, -24], ts: [-18, -4] },
            3: { pv: [22, -8], ts: [0, -24] },
            4: { pv: [10, -20], ts: [20, 4] },
          },
          { most: { p: 40, v: 4.3, t: 5.8, s: 1.95 } },
        ),
        read: [
          ["Efficiency", percent(eta)],
          ["Net work", `${net.toFixed(0)} kJ/kg`],
          ["Taken by the compressor", percent(pushed / made)],
        ],
      };
    },
  },
  "engine-strokes": {
    knobs: [
      {
        id: "at",
        name: "Crank angle",
        unit: "°",
        from: 0,
        to: 720,
        step: 5,
        start: 100,
      },
    ],
    goals: [
      {
        ask: "Turn the crank until both valves are open at once.",
        hint: "Look near the top, between the exhaust stroke and the suction stroke.",
        done: ({ at }) => inletOpen(at) && exhaustOpen(at),
      },
      {
        ask: "Find a place where the piston rises, but fresh mixture still flows in.",
        hint: "The inlet valve closes late. Look just after the first bottom dead centre, at 180°.",
        done: ({ at }) => at > 180 && at <= 180 + PETROL.ivc,
      },
      {
        ask: "The gas still pushes the piston down, but the exhaust valve is already open. Where?",
        hint: "Go to the end of the power stroke, before 540°.",
        done: ({ at }) => at >= 540 - PETROL.evo && at < 540,
      },
    ],
    show: ({ at }) => {
      const stroke = Math.min(3, Math.floor(at / 180));
      const name = ["suction", "compression", "power", "exhaust"][stroke];
      const [inlet, exhaust] = [inletOpen(at), exhaustOpen(at)];
      const angle = (at * Math.PI) / 180;
      const [cx, cy] = [440, 214];
      const point = (r: number): [number, number] => [
        cx + r * Math.sin(angle),
        cy - r * Math.cos(angle),
      ];
      // On the ring of what the gas does now, not of the stroke.
      const ring =
        at >= 540 - PETROL.evo || (at <= PETROL.evc && !inlet)
          ? 64
          : at >= 360
            ? 82
            : at > 180 + PETROL.ivc
              ? 100
              : 118;
      return {
        label: `A four stroke petrol engine at ${at} degrees, in the ${name} stroke. The inlet valve is ${inlet ? "open" : "closed"}, and the exhaust valve is ${exhaust ? "open" : "closed"}.`,
        draw: [
          engine(110, 76, at, {
            inlet,
            exhaust,
            fire: at >= 360 - PETROL.spark! && at <= 380,
          }),
          text(110, 400, name, teal),
          timing(PETROL, { cx, names: false }),
          line(cx, cy, ...point(128), { tone: "action", dashed: true }),
          circle(...point(ring), 9, [], teal),
        ],
        read: [
          ["Stroke", name],
          ["Inlet", inlet ? "open" : "closed"],
          ["Exhaust", exhaust ? "open" : "closed"],
        ],
      };
    },
  },
  "petrol-diesel-engines": {
    knobs: [
      {
        id: "r",
        name: "Compression ratio",
        from: 6,
        to: 22,
        step: 0.5,
        start: 8,
      },
      {
        id: "start",
        name: "Air that comes in",
        unit: "°C",
        from: -10,
        to: 40,
        step: 5,
        start: 30,
      },
    ],
    goals: [
      {
        ask: "Say diesel oil needs air of 550 °C to light by itself quickly. Make the air hot enough.",
        hint: "Squeeze it more. Nothing else heats the air in this engine.",
        done: ({ r, start }) => squeezed(r, start) >= 550,
      },
      {
        ask: "A winter morning in the mountains: the air has −10 °C. Start the diesel engine.",
        hint: "Colder air ends colder too. It needs a higher ratio than in summer.",
        done: ({ r, start }) => start === -10 && squeezed(r, start) >= 550,
      },
      {
        ask: "Now petrol. Say it knocks above 450 °C. Use air of 30 °C or more and the highest ratio without knock.",
        hint: "Stay just below 450 °C. One step more on the ratio should be too much.",
        done: ({ r, start }) =>
          start >= 30 &&
          squeezed(r, start) <= 450 &&
          squeezed(r + 0.5, start) > 450,
      },
    ],
    show: ({ r, start }) => {
      const end = squeezed(r, start);
      const high = (celsius: number) => 340 - (celsius + 20) * 0.33;
      const top = 360 - 280 / r;
      return {
        label: `Air of ${start} degrees is squeezed ${r} times. It gets ${end.toFixed(0)} degrees hot.`,
        draw: [
          path("M60 40V360H200V40"),
          path(`M64 ${top}h132v-36h-132z`),
          line(130, top - 36, 130, 30),
          path("M64 80H196", { dashed: true, tone: "soft" }),
          path(`M64 ${top + 4}h132V356h-132z`, { ...teal, fill: true }),
          text(130, 392, `r = ${r}`),
          path("M330 340V40H380V340z"),
          path(`M334 336V${high(end)}H376V336z`, { ...teal, fill: true }),
          line(320, high(550), 420, high(550), { dashed: true }),
          text(430, high(550), "diesel lights", { at: "start" }),
          line(320, high(450), 420, high(450), { dashed: true }),
          text(430, high(450), "petrol knocks", { at: "start" }),
          text(355, 392, `${end.toFixed(0)} °C`, teal),
        ],
        read: [["Air after compression", `${end.toFixed(0)} °C`]],
      };
    },
  },
  "engine-performance": {
    knobs: [
      {
        id: "load",
        name: "Load minus spring",
        unit: "N",
        from: 0,
        to: 200,
        step: 10,
        start: 40,
      },
      {
        id: "speed",
        name: "Speed",
        unit: "rpm",
        from: 1000,
        to: 3000,
        step: 100,
        start: 1500,
      },
    ],
    goals: [
      {
        ask: "The friction of this engine needs 11 N m. Bring the mechanical efficiency to 80%.",
        hint: "Friction stays the same. So let the engine do much more useful work next to it, with a bigger load.",
        done: ({ load, speed }) => braked(load, speed).eta >= 0.8,
      },
      {
        ask: "Get 9 kW at the shaft with a load of 100 N at most.",
        hint: "Power is torque times speed. When the torque is limited, turn faster.",
        done: ({ load, speed }) =>
          load <= 100 && braked(load, speed).brake >= 9,
      },
      {
        ask: "Use at most 0.32 kg of fuel for one kWh, and make no more than 8 kW.",
        hint: "Fuel per kWh is lowest where the mechanical efficiency is highest. Take a high load, and turn slowly.",
        done: ({ load, speed }) =>
          load > 0 &&
          braked(load, speed).fuel < 0.325 &&
          braked(load, speed).brake <= 8,
      },
    ],
    show: ({ load, speed }) => {
      const { brake, all, eta, fuel } = braked(load, speed);
      const high = (kw: number) => 330 - kw * 10;
      const size = 24 + load * 0.12;
      return {
        label: `A rope brake with ${load} newtons at ${speed} rpm. The shaft gives ${brake.toFixed(1)} of ${all.toFixed(1)} kilowatts.`,
        draw: [
          circle(150, 180, 74),
          dot(150, 180),
          path("M76 330V180A74 74 0 0 1 224 180V280"),
          arrow(118, 150, 182, 150, teal),
          text(150, 210, `${speed} rpm`, { small: true }),
          path(`M${76 - size / 2} 330h${size}v${size * 0.9}h${-size}z`, {
            fill: true,
            tone: load ? "action" : "soft",
          }),
          path("M224 280l-10 8l20 10l-20 10l20 10l-20 10l10 8V350M200 350h48"),
          text(150, 60, `${load} N`),
          line(340, 330, 650, 330),
          path(`M370 330V${high(all)}H470V330z`),
          brake > 0.05
            ? path(`M530 330V${high(brake)}H630V330z`, { ...teal, fill: true })
            : [],
          text(420, 362, "indicated"),
          text(580, 362, "brake", teal),
          text(420, high(all) - 22, `${all.toFixed(1)} kW`, { small: true }),
          text(580, high(brake) - 22, `${brake.toFixed(1)} kW`, {
            small: true,
          }),
        ],
        read: [
          ["Mechanical efficiency", percent(eta)],
          ["Fuel per kWh", load ? `${fuel.toFixed(2)} kg` : "no work"],
        ],
      };
    },
  },
  "renewable-energy": {
    knobs: [
      {
        id: "wind",
        name: "Wind speed",
        unit: "m/s",
        from: 3,
        to: 12,
        step: 1,
        start: 6,
      },
      {
        id: "blade",
        name: "Length of a blade",
        unit: "m",
        from: 10,
        to: 60,
        step: 5,
        start: 20,
      },
    ],
    goals: [
      {
        ask: "Make 1 MW with this turbine.",
        hint: "Longer blades catch more air. But the speed of the wind counts with its third power.",
        done: ({ wind, blade }) => windPower(wind, blade) >= 1,
      },
      {
        ask: "Your place has wind of 6 m/s. Make at least 0.5 MW there.",
        hint: "Now only the blades can help. Twice the length sweeps four times the area.",
        done: ({ wind, blade }) => wind === 6 && windPower(wind, blade) >= 0.5,
      },
      {
        ask: "Make 0.5 MW with blades of 30 m or less.",
        hint: "Small blades need a windy place. Look for more than 9 m/s.",
        done: ({ wind, blade }) => blade <= 30 && windPower(wind, blade) >= 0.5,
      },
    ],
    show: ({ wind, blade }) => {
      const power = windPower(wind, blade);
      return {
        label: `A wind turbine with blades of ${blade} metres in a wind of ${wind} metres per second. It takes ${power.toFixed(2)} megawatts from the wind.`,
        draw: windTurbine(blade / 60, wind / 12),
        read: [
          ["Swept area", `${(Math.PI * blade ** 2).toFixed(0)} m²`],
          ["Power", `${power.toFixed(2)} MW`],
        ],
      };
    },
  },
};
