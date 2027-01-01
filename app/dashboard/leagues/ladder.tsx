import { TIERS, tierName } from "@/lib/leagues/rules";
import { cn } from "@/lib/utils";

const about = (tier: number, own: number) =>
  tier === own
    ? "You are here"
    : tier === TIERS.length
      ? "The top league"
      : tier === 1
        ? "Where everyone starts"
        : "In between";

/** The leagues above each other, with the student's own one marked. */
export default function Ladder({ tier: own }: { tier: number }) {
  return (
    <ol
      aria-label="The leagues, the highest first"
      className="border-line bg-sheet divide-line divide-y rounded-xl border"
    >
      {TIERS.map((_, i) => TIERS.length - i).map((tier) => {
        const here = tier === own;
        return (
          <li
            key={tier}
            aria-current={here || undefined}
            className={cn(
              "flex items-center gap-4 px-5 py-4 first:rounded-t-xl last:rounded-b-xl",
              here && "bg-selected outline-action outline-2 -outline-offset-1",
            )}
          >
            <svg
              aria-hidden
              viewBox="0 0 40 44"
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              className={cn(
                "w-10 shrink-0",
                here ? "stroke-action" : "stroke-dash",
              )}
            >
              <path
                d="M20 2 37 12v20L20 42 3 32V12z"
                className={here ? "fill-sheet" : undefined}
              />
              <path d="M20 11l9.5 5.5v11L20 33l-9.5-5.5v-11z" />
              <circle
                cx="20"
                cy="22"
                r={here ? 5 : 3.5}
                className={here ? "fill-action" : undefined}
              />
            </svg>
            <span>
              <span className="text-section text-ink block">
                {tierName(tier)}
              </span>
              <span className="text-muted-foreground block text-sm">
                {about(tier, own)}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
