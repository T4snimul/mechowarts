import type { ReactNode } from "react";
import {
  Atom,
  Bot,
  BrainCircuit,
  CircuitBoard,
  CodeXml,
  Coins,
  Cpu,
  DraftingCompass,
  Flame,
  FlaskConical,
  GraduationCap,
  Languages,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { courseLook, type PartName } from "@/lib/courses/look";
import { cn } from "@/lib/utils";

const icons: Partial<Record<PartName, LucideIcon>> = {
  atom: Atom,
  brain: BrainCircuit,
  chip: Cpu,
  circuit: CircuitBoard,
  code: CodeXml,
  compass: DraftingCompass,
  flask: FlaskConical,
  fluid: Waves,
  heat: Flame,
  money: Coins,
  people: Users,
  robot: Bot,
  thesis: GraduationCap,
  words: Languages,
};

/** The ones drawn for Mechowarts, on a field of 30 by 30. */
const drawings: Partial<Record<PartName, ReactNode>> = {
  motor: (
    <>
      <rect x="4" y="8" width="17" height="13" rx="2" />
      <path d="M8 8v13M12 8v13M16 8v13M21 14.5h6M9 21v3M16 21v3M6 24h13" />
    </>
  ),
  wave: <path d="M3 15h3l3-9 5 18 4-14 3 5h6" />,
  gear: (
    <>
      <circle cx="15" cy="15" r="7.5" />
      <circle cx="15" cy="15" r="2.6" />
      <path d="M15 3.5v4M15 22.5v4M3.5 15h4M22.5 15h4M6.9 6.9l2.8 2.8M20.3 20.3l2.8 2.8M6.9 23.1l2.8-2.8M20.3 9.7l2.8-2.8" />
    </>
  ),
  sensor: (
    <>
      <path d="M9 26h12M15 26V16" />
      <circle cx="15" cy="13" r="2.8" />
      <path d="M9.5 18.5a8 8 0 0 1 0-11M20.5 7.5a8 8 0 0 1 0 11M6 22a13 13 0 0 1 0-18M24 4a13 13 0 0 1 0 18" />
    </>
  ),
  contour: (
    <>
      <path d="M4 15h22M15 4v22" strokeDasharray="2 2.5" />
      <path d="M15 7c6 0 9 4 8 9s-5 7-10 6-7-6-6-10 4-5 8-5z" />
      <path d="M17.5 11.5l3 3M20.5 11.5l-3 3" />
    </>
  ),
  plot: (
    <>
      <path d="M4 4v22h22" />
      <path d="M6 23c3-22 6-14 8-8s4 4 6 2 3-2 6-2" />
    </>
  ),
  beam: (
    <>
      <path d="M4 12h22v4H4zM8 16l-3 7h6zM22 16l-3 7h6zM15 3v7" />
      <path d="M12.5 7.5L15 10l2.5-2.5" />
    </>
  ),
};

const sizes = {
  xs: "size-6.5 rounded-sm",
  sm: "size-8 rounded-sm",
  md: "size-11 rounded-md",
  lg: "size-14 rounded-md",
  xl: "size-26 rounded-md",
};

/** Puts the hue of a course on what is inside, as `hue` and `tint`. */
export const hueOf = (code: string) => ({ "data-hue": courseLook(code).hue });

/**
 * The part that stands for a course, in its hue. It never stands alone: the
 * name or the code of the course is always beside it.
 */
export default function CoursePart({
  code,
  lab = false,
  size = "md",
  className,
}: {
  code: string;
  /** A sessional is hatched, like something cut open in a drawing. */
  lab?: boolean;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const { part, hue } = courseLook(code);
  const Icon = icons[part];
  return (
    <span
      aria-hidden
      data-hue={hue}
      className={cn(
        "bg-tint text-hue border-hue grid shrink-0 place-items-center border-[1.5px]",
        lab && "hatch",
        sizes[size],
        className,
      )}
    >
      {Icon ? (
        <Icon className="size-3/5" />
      ) : (
        <svg
          viewBox="0 0 30 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-7/10"
        >
          {drawings[part]}
        </svg>
      )}
    </span>
  );
}

/** The code of a course in its hue, where there is no room for its part. */
export function CourseTag({ code }: { code: string }) {
  return (
    <span
      {...hueOf(code)}
      className="bg-tint text-hue inline-flex items-center rounded-sm px-2 py-0.5 text-sm font-semibold whitespace-nowrap"
    >
      {code}
    </span>
  );
}
