"use client";

import { useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import FilterPills from "@/components/shared/filter-pills";
import { Input } from "@/components/ui/input";
import { counted } from "@/lib/schedule/names";
import Chapters from "./chapters";

type Card = {
  id: string;
  /** What a search looks through. */
  text: string;
  card: ReactNode;
};

/** "Op-amp" and "op amp" are the same to whoever searches. */
const plain = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/**
 * The lessons of a course by chapter, only those for the next class test, or
 * only those that a search finds.
 */
export default function LessonFinder({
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
  const [search, setSearch] = useState("");
  const [view, setView] = useState("test");
  const [open, setOpen] = useState(() => new Set(first));
  const words = plain(search).split(" ").filter(Boolean);
  const all = shelves.flatMap(({ lessons }) => lessons);
  const found = words.length
    ? all.filter(({ text }) => {
        const whole = plain(text);
        return words.every((word) => whole.includes(word));
      })
    : null;
  const testOnly = view === "test" && forTest.length > 0;
  const some =
    found ?? (testOnly ? all.filter(({ id }) => forTest.includes(id)) : null);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        {/* A search looks through all of them, so the groups step aside. */}
        {found ? (
          <p
            role="status"
            className="flex min-h-10 min-w-0 items-center text-base wrap-anywhere max-lg:min-h-11"
          >
            {found.length
              ? counted(found.length, "lesson") + " found"
              : `No lesson matches “${search.trim()}”.`}
          </p>
        ) : (
          forTest.length > 0 && (
            <div className="min-w-0 max-sm:w-full">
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
            </div>
          )
        )}
        <div className="relative w-full max-sm:order-first sm:ml-auto sm:w-72">
          <Search
            aria-hidden
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          />
          <Input
            type="search"
            aria-label="Search lessons"
            placeholder="Search lessons and topics"
            className="pl-9"
            maxLength={80}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>
      {some ? (
        some.length > 0 && (
          <section>
            <h2 className="sr-only">
              {found ? "Lessons found" : "For the class test"}
            </h2>
            {grid(some)}
          </section>
        )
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
