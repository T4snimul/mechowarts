"use client";

import { useId, useState } from "react";
import Choice from "@/components/shared/choice";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CourseOption } from "@/lib/schedule/curriculum";
import { levels } from "@/lib/schedule/topics";
import { cn } from "@/lib/utils";

// About what fits in the list without scrolling.
const FEW = 6;

/** Things to tick in a form, in a list that scrolls when it is long. */
export function TickList({
  legend,
  search: hint,
  options,
  chosen,
  tall,
  onChange,
}: {
  legend: string;
  /** What the search box says. It only shows above a long list. */
  search: string;
  /** Nothing while they are on their way. */
  options: { value: string; label: string }[] | null;
  chosen: string[];
  /** It has a panel nearly to itself. */
  tall?: boolean;
  onChange: (chosen: string[]) => void;
}) {
  const [search, setSearch] = useState("");
  if (options && !options.length) return null;
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = options?.filter(({ label }) => {
    const text = label.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm font-medium">
        {legend}{" "}
        <span
          className="text-muted-foreground font-normal whitespace-nowrap"
          aria-live="polite"
        >
          {!!chosen.length && chosen.length + " chosen"}
        </span>
      </legend>
      {options && options.length > FEW && (
        <Input
          type="search"
          aria-label={hint}
          placeholder={hint}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            // Enter would send the whole form.
            if (event.key === "Enter") event.preventDefault();
          }}
        />
      )}
      {matches ? (
        <div
          className={cn(
            // Relative, or the hidden inputs of the checkboxes stretch the panel.
            "border-line divide-line relative divide-y overflow-y-auto overscroll-contain border-y",
            tall ? "max-h-[50svh]" : "max-h-60",
          )}
        >
          {!matches.length && (
            <p role="status" className="text-muted-foreground py-3 text-sm">
              Nothing matches “{search.trim()}”.
            </p>
          )}
          {matches.map(({ value, label }) => (
            <label
              key={value}
              className="hover:bg-muted flex min-h-11 cursor-pointer items-center gap-3 py-2 pr-2 text-base"
            >
              <Checkbox
                checked={chosen.includes(value)}
                onCheckedChange={(checked) =>
                  onChange(
                    checked === true
                      ? [...chosen, value]
                      : chosen.filter((other) => other !== value),
                  )
                }
              />
              <span className="min-w-0 wrap-anywhere">{label}</span>
            </label>
          ))}
        </div>
      ) : (
        <p role="status" className="text-muted-foreground text-sm">
          Loading…
        </p>
      )}
    </fieldset>
  );
}

/** Some topics of a course. First the course itself, if it can change. */
export default function CourseTopics({
  courses,
  course,
  onCourse,
  topics,
  chosen,
  onChosen,
}: {
  /** What to choose the course from. Without them it is settled. */
  courses?: CourseOption[];
  course: string;
  onCourse: (code: string) => void;
  /** The topics of the course. Nothing while they are on their way. */
  topics: string[] | null;
  chosen: string[];
  onChosen: (topics: string[]) => void;
}) {
  const field = useId();
  const [level, setLevel] = useState(
    courses?.find((c) => c.code === course)?.level ?? levels[0],
  );
  return (
    <>
      {courses && (
        <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <div className="grid gap-2">
            <Label htmlFor={field + "level"}>Semester</Label>
            <Choice
              id={field + "level"}
              label="Semester"
              className="w-full"
              value={level}
              options={levels.map((l) => [l, l] as const)}
              onChange={(next) => {
                setLevel(next);
                onCourse("");
              }}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={field + "course"}>Course</Label>
            <Choice
              id={field + "course"}
              label="Course"
              placeholder="Choose a course"
              className="w-full"
              value={course}
              options={courses
                .filter((c) => c.level === level)
                .map((c) => [c.code, c.title] as const)}
              onChange={onCourse}
            />
          </div>
        </div>
      )}
      {course && (
        <TickList
          key={course}
          search="Search topics"
          legend="Topics. Choose none for the whole course."
          options={
            topics && topics.map((topic) => ({ value: topic, label: topic }))
          }
          chosen={chosen}
          onChange={onChosen}
        />
      )}
    </>
  );
}
