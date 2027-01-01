"use client";

import { Ellipsis } from "lucide-react";
import CoursePart from "@/components/shared/course-part";
import { cn } from "@/lib/utils";
import type { CourseNames } from "./course-names";

/** What to study, each course by its part. Small screens have a menu instead. */
export default function CourseList({
  courses,
  names,
  value,
  onChange,
  disabled,
  className,
}: {
  courses: { id: string; code: string }[];
  names: CourseNames;
  value: string | null;
  onChange: (id: string | null) => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <section aria-labelledby="working-on" className={cn("min-w-0", className)}>
      <h2 id="working-on" className="text-section mb-3">
        What are you working on?
      </h2>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
        {[...courses, { id: null, code: "" }].map(({ id, code }) => {
          const on = id === value;
          const { title, lab } = names[code] ?? {};
          return (
            <li key={code}>
              <button
                type="button"
                aria-pressed={on}
                disabled={disabled}
                onClick={() => onChange(id)}
                className={cn(
                  "flex min-h-12 w-full items-center gap-3 rounded-md border px-2 py-1 text-left transition-colors",
                  on
                    ? "border-action bg-sheet"
                    : "enabled:hover:bg-sheet border-transparent disabled:opacity-50",
                )}
              >
                {id ? (
                  <CoursePart code={code} lab={lab} size="sm" />
                ) : (
                  <span className="grid size-8 shrink-0 place-items-center">
                    <Ellipsis aria-hidden className="size-5" />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-base leading-tight",
                      on && "font-semibold",
                    )}
                    title={title}
                  >
                    {id ? (title ?? code) : "General study"}
                  </span>
                  {title && (
                    <span className="text-muted-foreground block text-sm leading-tight">
                      {code}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
