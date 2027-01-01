import { showGpa } from "@/lib/results/grades";
import { levels } from "@/lib/schedule/topics";

/** The distance between two lines of the scale. */
const STEP = 25;

/**
 * The GPA of each semester as a brass square, and the CGPA after it as a line.
 * The table below has the same figures, so this is only for the eyes.
 */
export default function CgpaLine({
  rows,
  current,
}: {
  rows: { level: string; gpa: number; cgpa: number }[];
  /** The semester they are in now. */
  current?: string;
}) {
  const all = rows.flatMap(({ gpa, cgpa }) => [gpa, cgpa]);
  const low = Math.max(
    0,
    Math.floor((Math.min(...all) - 1) / STEP) * STEP - STEP,
  );
  const high = 400;
  // A wide scale has fewer lines, so that their numbers keep apart.
  const step = STEP * Math.ceil((high - low) / STEP / 5);
  const lines = Array.from(
    { length: Math.floor((high - low) / step) + 1 },
    (_, i) => high - i * step,
  );
  const y = (gpa: number) => ((high - gpa) * 100) / (high - low);
  const x = (level: string) =>
    ((levels.indexOf(level) + 0.5) * 100) / levels.length;
  const at = (level: string, gpa: number) => ({
    left: x(level) + "%",
    top: y(gpa) + "%",
  });
  return (
    <div aria-hidden className="text-sm tabular-nums">
      <div className="relative mt-6 ml-11 h-56 sm:h-64">
        {lines.map((line) => (
          <div
            key={line}
            style={{ top: y(line) + "%" }}
            className="border-line absolute inset-x-0 border-t"
          >
            <span className="text-muted-foreground absolute right-full -translate-y-1/2 pr-3">
              {showGpa(line)}
            </span>
          </div>
        ))}
        {current && levels.includes(current) && (
          <div
            style={{
              left: x(current) - 50 / levels.length + "%",
            }}
            className="border-dash absolute inset-y-0 border-l border-dashed"
          >
            <span className="text-muted-foreground absolute -top-6 pl-1.5">
              Now
            </span>
          </div>
        )}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="text-action absolute inset-0 size-full overflow-visible"
        >
          <polyline
            points={rows
              .map(({ level, cgpa }) => `${x(level)},${y(cgpa)}`)
              .join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {rows.map(({ level, gpa, cgpa }) => (
          <div key={level}>
            <span
              style={at(level, gpa)}
              className="bg-earned absolute size-4 -translate-1/2"
            />
            <span
              style={at(level, gpa)}
              className={
                "text-ink absolute -translate-x-1/2 font-semibold " +
                // Away from the line.
                (gpa >= cgpa ? "-mt-8" : "mt-2.5")
              }
            >
              {showGpa(gpa)}
            </span>
            <span
              style={at(level, cgpa)}
              className="border-action bg-sheet absolute size-3 -translate-1/2 rounded-full border-[2.5px]"
            />
          </div>
        ))}
      </div>
      <div className="border-ink ml-11 flex border-t pt-2">
        {levels.map((level) => (
          <span
            key={level}
            className={
              "flex-1 text-center " +
              (level === current
                ? "text-action font-semibold"
                : rows.some((row) => row.level === level)
                  ? "text-ink"
                  : "text-muted-foreground")
            }
          >
            {level}
          </span>
        ))}
      </div>
      <p className="text-muted-foreground mt-4">
        Each square is the GPA of a semester. The line is your CGPA.
        {low > 0 && ` The scale starts at ${showGpa(lines.at(-1)!)}.`}
      </p>
    </div>
  );
}
