import { shapesOf, type Shape } from "@/lib/lessons/draw";
import type { RecordedLesson } from "@/lib/lessons/lessons";
import { cn } from "@/lib/utils";
import OpAmpCircuit from "./op-amp-circuit";
import { fills, SIZE, strokes, Words } from "./stage";

/** The drawing that a lesson talks about most, at its fullest moment. */
function mainDrawing({ scenes, stages = {} }: RecordedLesson) {
  const cues = scenes.flatMap(({ lines }) =>
    lines.map(({ cue }) => cue?.split(":") ?? []),
  );
  const [first] = Object.entries(stages)
    .flatMap(([name, stage]) =>
      "draw" in stage
        ? [{ stage, lines: cues.filter(([cue]) => cue === name) }]
        : [],
    )
    .toSorted((a, b) => b.lines.length - a.lines.length);
  if (!first) return;
  const shapes = shapesOf(first.stage.draw);
  // Some parts are only there while a line is about them.
  const moments = [[], ...first.lines.map(([, parts]) => parts?.split(","))];
  return moments
    .map((parts) =>
      shapes.filter(
        ({ only, part }) =>
          !only || part?.split(" ").some((name) => parts?.includes(name)),
      ),
    )
    .reduce((most, one) => (one.length > most.length ? one : most));
}

type Line = Extract<Shape, { d: string }>;
const lookOf = ({ tone = "ink", fill, moves }: Line) =>
  moves
    ? "stroke-action fill-none"
    : fill
      ? fills[tone]
      : cn("fill-none", strokes[tone]);

/** Lines that look the same become one, so that a page of them stays light. */
const joined = (shapes: Shape[]) =>
  shapes.reduce<Shape[]>((all, shape) => {
    const last = all.at(-1);
    if (
      last &&
      "d" in last &&
      "d" in shape &&
      lookOf(last) === lookOf(shape) &&
      !!last.dashed === !!shape.dashed
    )
      all[all.length - 1] = { ...last, d: last.d + shape.d };
    else all.push(shape);
    return all;
  }, []);

/** A lesson as a small still picture. Its title stands beside it. */
export default function LessonPicture({ lesson }: { lesson: RecordedLesson }) {
  const shapes = mainDrawing(lesson);
  if (!shapes)
    // The first lesson has a stage of its own.
    return (
      <div aria-hidden>
        <OpAmpCircuit
          label=""
          circuit={{
            minus: [
              { source: "V_2", name: "R_2" },
              { source: "V_3", name: "R_3" },
            ],
            feedback: { name: "R_f" },
            plus: { kind: "ground" },
          }}
        />
      </div>
    );
  return (
    <svg
      aria-hidden
      viewBox="0 -14 680 434"
      className="lesson-drawing block w-full"
    >
      {joined(shapes).map((shape, i) => {
        if ("d" in shape)
          return (
            <path
              key={i}
              d={shape.d}
              // As thin on a phone as in a large picture.
              vectorEffect="non-scaling-stroke"
              strokeDasharray={shape.dashed ? "5 4" : undefined}
              className={cn(lookOf(shape), !shape.fill && "stroke-[1.5]")}
            />
          );
        const { tone = "ink", x, y, at = "start", small, text } = shape;
        const size = small ? SIZE.small : SIZE.normal;
        return (
          <text
            key={i}
            x={x}
            y={y + size * 0.34}
            textAnchor={at}
            fontSize={size}
            className={cn(fills[tone], "font-medium")}
          >
            <Words words={text} small={size * 0.8} />
          </text>
        );
      })}
    </svg>
  );
}
