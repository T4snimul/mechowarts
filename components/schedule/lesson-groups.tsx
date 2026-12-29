"use client";

import { useState, type ReactNode } from "react";
import FilterPills from "@/components/shared/filter-pills";
import Chapters from "./chapters";

type Card = { id: string; card: ReactNode };

/** The lessons of a course by chapter, or only those for the next class test. */
export default function LessonGroups({
  shelves,
  first,
  forTest,
}: {
  shelves: { title: string; progress: string; lessons: Card[] }[];
  /** The places of the chapters that are open at first. */
  first: number[];
  /** The lessons about the next class test. */
  forTest: string[];
}) {
  const [view, setView] = useState("test");
  const [open, setOpen] = useState(() => new Set(first));
  const all = shelves.flatMap(({ lessons }) => lessons);
  const testOnly = view === "test" && forTest.length > 0;
  return (
    <div className="relative flex flex-col gap-6">
      {forTest.length > 0 && (
        <FilterPills
          label="Which lessons"
          value={testOnly ? "test" : "all"}
          onChange={setView}
          options={[
            {
              value: "test",
              label: "For the class test",
              count: forTest.length,
            },
            { value: "all", label: "All lessons", count: all.length },
          ]}
        />
      )}
      {testOnly ? (
        <section>
          <h2 className="sr-only">For the class test</h2>
          {grid(all.filter(({ id }) => forTest.includes(id)))}
        </section>
      ) : shelves.length > 1 ? (
        <Chapters
          chapters={shelves.map(({ title, progress, lessons }) => ({
            key: title,
            title,
            progress,
            content: grid(lessons),
          }))}
          open={open}
          onOpen={setOpen}
          beside={forTest.length > 0}
          className="pt-3 pb-8"
        />
      ) : (
        <section aria-label={shelves[0].title}>
          {/* One title for all of them would only repeat the tab. */}
          <h2 className="sr-only">
            {shelves[0].title}
            <span>{shelves[0].progress}</span>
          </h2>
          {grid(shelves[0].lessons)}
        </section>
      )}
    </div>
  );
}

const grid = (lessons: Card[]) => (
  <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
    {lessons.map(({ card }) => card)}
  </ul>
);
