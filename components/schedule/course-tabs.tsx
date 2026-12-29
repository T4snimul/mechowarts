"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import StayLink from "@/components/shared/stay-link";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import CourseFound, { findEntries, type CourseEntry } from "./course-found";

const tabs = {
  lessons: "Lessons",
  questions: "Questions",
  materials: "Materials",
  submissions: "Submissions",
  syllabus: "Syllabus",
};
export type CourseTab = keyof typeof tabs;
const every = Object.keys(tabs) as CourseTab[];

/**
 * The parts of a course. All are on the page, so they open at once. A part with
 * nothing in it has no tab, such as the questions of another semester. The
 * search beside them looks through all of them.
 */
export default function CourseTabs({
  href,
  first,
  entries,
  bank,
  ...parts
}: {
  /** The page of the course, which every tab adds its name to. */
  href: string;
  /** The one that opens when the address names none. */
  first: CourseTab;
  /** What the search can find. */
  entries: CourseEntry[];
  /** The course whose questions can be searched in the question bank. */
  bank?: string;
} & Record<CourseTab, ReactNode>) {
  const params = useSearchParams();
  const names = every.filter((name) => parts[name]);
  // A link to a topic, a slide or a submission opens the tab that has it.
  const place =
    params.get("topic") ?? params.get("slide") ?? params.get("submission");
  const open =
    names.find((name) => name === params.get("tab")) ??
    (params.get("topic")
      ? "syllabus"
      : params.get("slide")
        ? "materials"
        : params.get("submission")
          ? "submissions"
          : first);

  // It belongs to the address it was typed at. A link leaves it, and the way
  // back brings it again.
  const here = params.toString();
  const [search, setSearch] = useState({ text: "", at: "" });
  const text = search.at === here ? search.text : "";
  const found = findEntries(entries, text);
  const leave = () => setSearch({ text: "", at: "" });
  const searching = !!found;
  /** The tab, or what was searched for. */
  const shown = searching ? "search " + text.trim() : open;

  const bar = useRef<HTMLElement>(null);
  // The open tab may be past the edge of a phone.
  useLayoutEffect(() => {
    const tab = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (!bar.current || !tab) return;
    bar.current.scrollLeft =
      tab.offsetLeft - (bar.current.clientWidth - tab.offsetWidth) / 2;
  }, [open, shown]);
  const view = useRef<HTMLDivElement>(null);
  const before = useRef({ shown, place });
  /** How far each tab was scrolled, for the way back from a topic. */
  const places = useRef<Record<string, number>>({});
  // Before the next frame, which would tell where the page is now as if it
  // were the place in the tab that just closed.
  useLayoutEffect(() => {
    const page = bar.current?.closest("main");
    if (!page || !bar.current || !view.current) return;
    const last = before.current;
    before.current = { shown, place };
    if (last.shown !== shown) {
      // A new tab starts at its top. A new topic brings itself into view.
      const past =
        bar.current.getBoundingClientRect().bottom -
        view.current.getBoundingClientRect().top;
      if (!place || searching || place === last.place)
        page.scrollTop =
          places.current[shown] ?? page.scrollTop - Math.max(0, past);
    }
    const keep = () => {
      places.current[shown] = page.scrollTop;
    };
    page.addEventListener("scroll", keep, { passive: true });
    return () => page.removeEventListener("scroll", keep);
  }, [shown, place, searching]);

  return (
    <div>
      {/* Over the space at the top of a page, so that it sticks to the edge. */}
      <div className="bg-page border-line sticky -top-6 z-10 flex gap-3 border-b max-lg:-mx-4.5 max-lg:pr-4.5 lg:gap-6">
        <nav
          ref={bar}
          aria-label="Parts of this course"
          // Five names are wider than a small phone, so there they scroll.
          className="relative flex [scrollbar-width:none] max-lg:min-w-0 max-lg:flex-1 max-lg:gap-4 max-lg:overflow-x-auto max-lg:pl-4.5 lg:shrink-0 lg:gap-6"
        >
          {names.map((name) => (
            <StayLink
              key={name}
              href={href + "&tab=" + name}
              // What is found is from all of them, so none is open then.
              aria-current={name === shown ? "page" : undefined}
              onClick={leave}
              className={cn(
                "flex min-h-12 items-center border-b-2 text-base -outline-offset-2 max-lg:flex-auto max-lg:justify-center lg:-mb-px",
                name === shown
                  ? "border-action text-ink font-semibold"
                  : "text-muted-foreground hover:text-ink border-transparent",
              )}
            >
              {tabs[name]}
            </StayLink>
          ))}
        </nav>
        {entries.length > 0 && (
          <div
            role="search"
            // On a phone it is one button, which grows when it is pressed.
            className={cn(
              "relative ml-auto flex items-center max-lg:shrink-0 max-lg:focus-within:w-3/5 lg:w-72 lg:min-w-0",
              text ? "max-lg:w-3/5" : "max-lg:w-11",
            )}
          >
            <Search
              aria-hidden
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            />
            <Input
              type="search"
              aria-label="Search this course"
              placeholder="Search this course"
              title="Search this course"
              maxLength={80}
              className={cn(
                "pl-9",
                !text &&
                  "max-lg:not-focus:pr-0 max-lg:not-focus:placeholder:text-transparent",
              )}
              value={text}
              onChange={(event) =>
                setSearch({ text: event.target.value, at: here })
              }
            />
          </div>
        )}
      </div>
      <div ref={view}>
        {found && (
          <CourseFound
            found={found}
            text={text.trim()}
            tabs={names.map((name) => [name, tabs[name]])}
            bank={bank}
            onLeave={leave}
          />
        )}
        {names.map((name) => (
          <section
            key={name}
            aria-label={tabs[name]}
            hidden={name !== shown}
            className={cn("flex-col gap-8 pt-6", name === shown && "flex")}
          >
            {parts[name]}
          </section>
        ))}
      </div>
    </div>
  );
}
