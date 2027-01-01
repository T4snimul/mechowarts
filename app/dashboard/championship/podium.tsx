import PersonAvatar from "@/components/schedule/teacher-avatar";
import type { Results } from "@/lib/championship/data";
import { cn } from "@/lib/utils";

const heights = ["h-26", "h-19", "h-13"];

/** The first three of a Friday, the best one in the middle. */
export default function Podium({
  first,
  count,
  roll,
}: {
  first: Results["first"];
  /** How many questions there were. */
  count: number;
  roll: string;
}) {
  const [one, two, three] = first;
  return (
    <ol
      aria-label="First places"
      className="border-line grid grid-cols-3 items-end gap-2 border-b pb-4 tabular-nums"
    >
      {/* Read in their order, and only drawn in another one. */}
      {[one, two, three].map(
        (row, i) =>
          row && (
            <li
              key={row.roll}
              className={cn(
                "flex min-w-0 flex-col items-center gap-1.5 text-center text-sm",
                ["order-2", "order-1", "order-3"][i],
              )}
            >
              <PersonAvatar
                size="md"
                name={row.name}
                photo={row.image ?? undefined}
              />
              <span className="text-ink max-w-full leading-snug font-semibold wrap-anywhere">
                {row.roll === roll ? "You" : row.name}
              </span>
              <span className="text-muted-foreground">
                {row.marks} of {count}
              </span>
              <span
                className={cn(
                  "bg-earned text-page text-title grid w-full place-items-start justify-center rounded-t-xs pt-1.5",
                  heights[row.place - 1],
                )}
              >
                <span>
                  <span className="sr-only">Place </span>
                  {row.place}
                </span>
              </span>
            </li>
          ),
      )}
    </ol>
  );
}
