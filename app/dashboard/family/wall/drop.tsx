import { cn } from "@/lib/utils";

/** A drop with the blood group in it, so large that nobody misses it. */
export default function Drop({
  group,
  className,
}: {
  group: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 84"
      role="img"
      aria-label={"Blood group " + group}
      className={cn("text-danger shrink-0", className)}
    >
      <path
        fill="currentColor"
        d="M32 2C22 20 4 36 4 53a28 28 0 0 0 56 0C60 36 42 20 32 2z"
      />
      <text
        x="32"
        y="61"
        textAnchor="middle"
        fontSize={group.length > 2 ? 18 : 22}
        fontWeight="700"
        className="fill-sheet"
      >
        {group}
      </text>
    </svg>
  );
}
