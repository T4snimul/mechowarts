"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import type { Chapter } from "@/lib/schedule/topics";

export default function SyllabusTopicsPicker({
  chapters,
  others = [],
  value,
  onChange,
}: {
  chapters: Chapter[];
  /** The rest of the syllabus, which another teacher takes. */
  others?: Chapter[];
  value: string[];
  onChange: (keys: string[]) => void;
}) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const selected = new Set(value);
  const total = [...chapters, ...others]
    .flatMap(({ topics }) => topics)
    .filter(({ key }) => selected.has(key)).length;
  const found = (list: Chapter[], rest: boolean) =>
    list.flatMap((chapter) => {
      const topics = chapter.title.toLowerCase().includes(query)
        ? chapter.topics
        : chapter.topics.filter((topic) =>
            topic.text.toLowerCase().includes(query),
          );
      return topics.length ? [{ chapter, topics, rest }] : [];
    });
  const matches = [...found(chapters, false), ...found(others, true)];
  const firstOther = matches.find(({ rest }) => rest);
  if (!chapters.some((chapter) => chapter.topics.length)) {
    return (
      <p className="text-muted-foreground text-sm">
        No syllabus topics are available for this course.
      </p>
    );
  }
  function toggle(keys: string[], checked: boolean) {
    const next = new Set(value);
    for (const key of keys) {
      if (checked) next.add(key);
      else next.delete(key);
    }
    onChange([...next]);
  }
  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-medium">
        Syllabus topics{" "}
        <span className="text-muted-foreground ml-2 text-sm" aria-live="polite">
          {total} selected
        </span>
      </legend>
      <Input
        type="search"
        aria-label="Search topics or chapters"
        placeholder="Search topics or chapters"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.preventDefault();
        }}
      />
      {/* Relative, or the hidden inputs of the checkboxes stretch the panel. */}
      <div className="border-line divide-line relative max-h-52 divide-y overflow-y-auto overscroll-contain border-y">
        {!matches.length && (
          <p role="status" className="text-muted-foreground p-3 text-sm">
            No matching topics or chapters.
          </p>
        )}
        {matches.map((match) => {
          const { chapter, topics } = match;
          const keys = chapter.topics.map((topic) => topic.key);
          const count = keys.filter((key) => selected.has(key)).length;
          return (
            <div key={keys[0]}>
              {match === firstOther && (
                <p className="bg-muted text-muted-foreground px-3 py-2 text-sm">
                  Other topics of this course
                </p>
              )}
              <label className="border-line flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-semibold">
                <Checkbox
                  aria-label={"Select entire chapter: " + chapter.title}
                  checked={
                    count === keys.length || (count > 0 && "indeterminate")
                  }
                  onCheckedChange={(checked) => toggle(keys, checked === true)}
                />
                <span className="min-w-0 flex-1">{chapter.title}</span>
                <span className="text-muted-foreground font-normal">
                  All {keys.length}
                </span>
              </label>
              {topics.map((topic) => (
                <label
                  key={topic.key}
                  className="hover:bg-muted/50 flex cursor-pointer items-center gap-2 py-1.5 pr-3 pl-6 text-sm"
                >
                  <Checkbox
                    checked={selected.has(topic.key)}
                    onCheckedChange={(checked) =>
                      toggle([topic.key], checked === true)
                    }
                  />
                  <span className="min-w-0 flex-1">{topic.text}</span>
                </label>
              ))}
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}
